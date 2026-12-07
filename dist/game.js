"use strict";

const shell = document.querySelector("#game-shell");
const intro = document.querySelector("#intro");
const gameView = document.querySelector("#game-view");
const canvas = document.querySelector("#canvas");
const play = document.querySelector("#play-button");
const message = document.querySelector("#load-message");
const progress = document.querySelector("#progress");
const help = document.querySelector("#help-dialog");
const fullscreen = document.querySelector("#fullscreen-button");
const heldControls = new Map();
let sendControl;
let files;
let totalSize = 0;
const downloaded = new Map();

window.setInnControlCallback = (callback) => { sendControl = callback; };
window.setInnMode = (mode) => {
	releaseControls();
	shell.dataset.mode = mode;
};

function releaseControl(button) {
	if (!heldControls.has(button)) return;
	heldControls.delete(button);
	button.classList.remove("is-held");
	sendControl?.(button.dataset.action, false);
}

function releaseControls() {
	for (const button of heldControls.keys()) releaseControl(button);
}

window.addEventListener("blur", releaseControls);
document.addEventListener("visibilitychange", () => {
	if (document.hidden) releaseControls();
});

for (const button of document.querySelectorAll("[data-action]")) {
	button.addEventListener("pointerdown", (event) => {
		if (event.button !== 0 || heldControls.has(button)) return;
		event.preventDefault();
		button.setPointerCapture(event.pointerId);
		button.classList.add("is-held");
		heldControls.set(button, event.pointerId);
		sendControl?.(button.dataset.action, true);
	});
	for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
		button.addEventListener(type, (event) => {
			if (heldControls.get(button) === event.pointerId) releaseControl(button);
		});
	}
}

document.querySelector("#help-button").addEventListener("click", () => {
	releaseControls();
	help.showModal();
});
help.addEventListener("close", () => {
	if (!gameView.hidden) canvas.focus({ preventScroll: true });
});

fullscreen.hidden = !document.fullscreenEnabled || !shell.requestFullscreen;
fullscreen.addEventListener("click", async () => {
	try {
		if (document.fullscreenElement) await document.exitFullscreen();
		else await shell.requestFullscreen();
	} catch {
		fullscreen.textContent = "Không thể mở toàn màn hình";
	}
});
document.addEventListener("fullscreenchange", () => {
	fullscreen.textContent = document.fullscreenElement ? "Thoát toàn màn hình" : "Toàn màn hình";
	if (!gameView.hidden) canvas.focus({ preventScroll: true });
});

function updateProgress(path, size) {
	downloaded.set(path, size);
	const loaded = [...downloaded.values()].reduce((sum, bytes) => sum + bytes, 0);
	progress.value = loaded;
	if (loaded >= totalSize) message.textContent = "Đang mở lữ quán…";
}

async function fetchPart(part, output, offset) {
	const response = await fetch(part.path);
	if (!response.ok || !response.body) throw new Error("Không tải được " + part.path);
	const reader = response.body.getReader();
	let received = 0;
	updateProgress(part.path, 0);
	try {
		for (;;) {
			const { value, done } = await reader.read();
			if (done) break;
			if (received + value.length > part.size) throw new Error("Tệp game vượt kích thước dự kiến");
			output.set(value, offset + received);
			received += value.length;
			updateProgress(part.path, received);
		}
	} finally {
		reader.releaseLock();
	}
	if (received !== part.size) throw new Error("Tệp game tải chưa đầy đủ");
}

// The exported Godot loader delegates the two large binary downloads here.
window.fetchInnAsset = async (file) => {
	const filename = new URL(file, location.href).pathname.split("/").pop();
	const asset = Object.hasOwn(files, filename) ? files[filename] : null;
	if (!asset) return fetch(file);
	const bytes = new Uint8Array(asset.parts.reduce((sum, part) => sum + part.size, 0));
	let offset = 0;
	for (const part of asset.parts) {
		await fetchPart(part, bytes, offset);
		offset += part.size;
	}
	const stream = new Blob([bytes]).stream();
	const body = asset.gzip ? stream.pipeThrough(new DecompressionStream("gzip")) : stream;
	return new Response(body, { headers: { "Content-Type": asset.type } });
};

play.addEventListener("click", async () => {
	if (play.dataset.retry) {
		location.reload();
		return;
	}
	play.disabled = true;
	play.textContent = "Đang tải…";
	message.hidden = false;
	progress.hidden = false;
	message.textContent = "Đang tải dữ liệu game…";
	try {
		if (Engine.getMissingFeatures({ threads: false }).length || !window.DecompressionStream) {
			throw new Error("Hãy mở game bằng trình duyệt có WebGL 2 và WebAssembly.");
		}
		const manifest = await fetch("game-files.json");
		if (!manifest.ok) throw new Error("Không tải được danh sách tệp game.");
		files = await manifest.json();
		totalSize = Object.values(files).flatMap((asset) => asset.parts).reduce((sum, part) => sum + part.size, 0);
		progress.max = totalSize;
		const engine = new Engine(GODOT_CONFIG);
		await engine.startGame({
			canvas,
			onExit: () => location.reload(),
		});
		intro.hidden = true;
		gameView.hidden = false;
		shell.dataset.screen = "game";
		canvas.focus({ preventScroll: true });
	} catch (error) {
		console.error(error);
		progress.hidden = true;
		message.textContent = error.message || "Không thể mở game.";
		play.textContent = "Tải lại";
		play.dataset.retry = "true";
		play.disabled = false;
	}
});
