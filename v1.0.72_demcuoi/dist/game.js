"use strict";

(() => {
	const story = globalThis.InnStory;
	const engine = globalThis.InnEngine;
	const $ = (id) => document.getElementById(id);
	const storageKey = "lu-quan-dem-cuoi-v1";
	const modal = $("modal");
	const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
	const roman = ["I", "II", "III"];
	let saveAvailable = true;
	let save;
	try {
		save = engine.load(JSON.parse(localStorage.getItem(storageKey)));
	} catch {
		save = engine.load(null);
	}
	let playing = false;
	let art = "inn";
	let audioContext;
	let ambientGain;
	let modalSource;

	function element(tag, text, css) {
		const node = document.createElement(tag);
		if (text) node.textContent = text;
		if (css) node.className = css;
		return node;
	}

	function button(text, css, action) {
		const node = element("button", text, css);
		node.type = "button";
		node.addEventListener("click", action);
		return node;
	}

	function store() {
		try {
			localStorage.setItem(storageKey, JSON.stringify({
				version: 1,
				trace: save.run ? engine.trace(save.run) : null,
				discoveries: save.discoveries,
				audio: save.audio,
				hints: save.hints,
			}));
		} catch {
			if (saveAvailable) $("status").textContent = "Trình duyệt chỉ giữ tiến độ trong phiên hiện tại.";
			saveAvailable = false;
		}
	}

	function updateArt(next) {
		if (art === next) return;
		art = next;
		const image = $("backdrop");
		image.src = "assets/" + next + ".webp";
		if (!reduceMotion.matches) image.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 650, easing: "ease-out" });
	}

	function syncNavigation() {
		$("nav-count").textContent = save.discoveries.length + "/7";
		$("collection").setAttribute("aria-label", "Sổ kết cục, đã mở " + save.discoveries.length + " trong 7");
		$("sound").setAttribute("aria-pressed", String(save.audio));
		$("sound-label").textContent = save.audio ? "Âm thanh bật" : "Âm thanh tắt";
	}

	function cover(focus = false) {
		playing = false;
		document.body.dataset.view = "cover";
		$("play-view").hidden = true;
		$("cover").hidden = false;
		updateArt("inn");
		const segment = save.run && engine.selected(save.run);
		$("play").textContent = save.run?.ending ? "Đọc kết cục vừa mở" : segment ? "Tiếp tục câu chuyện" : "Bước vào lữ quán";
		$("new-cover").hidden = !save.run;
		$("resume-summary").hidden = !segment;
		$("resume-summary").textContent = save.run?.ending
			? segment.title
			: segment ? "Chương " + roman[segment.chapter - 1] + " · " + segment.title : "";
		$("footer-tip").textContent = "3 chương · 4 kết thường · 3 kết ẩn";
		syncNavigation();
		if (focus) $("play").focus();
	}

	function showScene() {
		const run = save.run;
		const frame = engine.selected(run);
		playing = true;
		document.body.dataset.view = run.ending ? "ending" : "game";
		$("cover").hidden = true;
		$("play-view").hidden = false;
		updateArt(frame.art);
		syncNavigation();
		$("footer-tip").textContent = saveAvailable
			? "Tiến độ lưu trên trình duyệt này"
			: "Tiến độ chỉ giữ trong phiên này";

		const chapter = run.ending ? 3 : frame.chapter;
		$("chapters").replaceChildren(...story.chapters.map((title, index) => {
			const step = element("li", "", index < chapter - 1 ? "done" : index === chapter - 1 ? "current" : "");
			step.append(element("span", roman[index], "chapter-number"), element("span", title, "chapter-title"));
			if (index === chapter - 1) step.setAttribute("aria-current", "step");
			return step;
		}));

		$("scene-place").textContent = run.ending
			? "Kết " + (frame.kind === "secret" ? "ẩn" : "thường") + " đã mở"
			: frame.place;
		$("scene-title").textContent = frame.title;
		$("scene-text").replaceChildren(...frame.paragraphs.map((line) => element("p", line)));
		const choices = engine.available(run);
		$("choices").replaceChildren(...choices.map((choice, slot) => {
			const pick = button("", "choice" + (choice.special ? " special" : ""), () => choose(choice.index));
			pick.setAttribute("aria-keyshortcuts", String(slot + 1));
			const index = element("span", String(slot + 1), "choice-key");
			index.setAttribute("aria-hidden", "true");
			const content = element("span", "", "choice-content");
			content.append(element("strong", choice.text));
			if (choice.detail) content.append(element("small", choice.detail));
			pick.append(index, content, element("span", "", "choice-mark"));
			return pick;
		}));
		$("choices").hidden = Boolean(run.ending);
		$("ending-actions").hidden = !run.ending;
		renderNotes();
		window.scrollTo(0, 0);
		$("scene-title").focus({ preventScroll: true });
		if (!reduceMotion.matches) $("story-panel").animate(
			[{ opacity: 0.55, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }],
			{ duration: 300, easing: "ease-out" },
		);
	}

	function choose(index) {
		const next = engine.take(save.run, index);
		if (!next) return;
		const found = next.clues.filter((id) => !save.run.clues.includes(id));
		save.run = next;
		if (next.ending && !save.discoveries.includes(next.ending)) save.discoveries.push(next.ending);
		store();
		showScene();
		if (found.length) $("status").textContent = "Dấu vết mới · " + found.map((id) => story.items[id][0]).join(", ");
		if (save.audio) chime(next.ending ? [220, 329.63, 440] : [293.66, 440]);
	}

	function startNew() {
		if (modal.open) closeDialog(false);
		save.run = engine.replay();
		store();
		showScene();
		if (save.audio) syncAudio();
	}

	function requestNew() {
		if (!save.run || save.run.ending || !save.run.history.length) {
			startNew();
			return;
		}
		dialog("Đêm mới", "Bắt đầu lại?", (box) => {
			box.append(element("p", "Lựa chọn của đêm đang chơi sẽ được làm lại. Những kết cục đã tìm thấy vẫn nằm trong sổ."));
			box.append(button("Bắt đầu đêm mới", "button primary", startNew));
		});
	}

	function undo() {
		if (!save.run.history.length) return;
		rewind(save.run.history.length - 1);
	}

	function rewind(index) {
		if (index < 0) return;
		save.run = engine.replay(engine.trace(save.run).slice(0, index));
		store();
		if (modal.open) closeDialog(false);
		showScene();
	}

	function renderInventory(container) {
		const clues = save.run?.clues ?? [];
		container.replaceChildren();
		if (!clues.length) {
			container.append(element("p", "Chưa có dấu vết.", "muted"));
			return;
		}
		for (const id of clues) {
			const [title, summary] = story.items[id];
			const item = element("div", "", "clue");
			item.append(element("span", "", "clue-dot"), element("strong", title), element("p", summary));
			container.append(item);
		}
	}

	function renderNotes() {
		renderInventory($("inventory"));
		const last = save.run.history.at(-1);
		$("latest-choice").textContent = last ? "Vừa chọn · " + last.text : "Các lựa chọn của đêm nay được ghi trong nhật ký.";
		$("undo").disabled = !last;
	}

	function dialog(kicker, title, render) {
		if (!modal.open) modalSource = document.activeElement;
		$("modal-kicker").textContent = kicker;
		$("modal-title").textContent = title;
		$("modal-content").replaceChildren();
		render($("modal-content"));
		if (!modal.open) modal.showModal();
		modal.scrollTop = 0;
		$("close-modal").focus();
	}

	function closeDialog(restore = true) {
		const returnTo = modalSource;
		modal.close();
		modalSource = null;
		if (restore) returnTo?.focus();
	}

	function journal() {
		dialog("Đêm nay", "Nhật ký", (container) => {
			container.append(element("h3", "Dấu vết"));
			const clues = element("div", "", "inventory journal-clues");
			renderInventory(clues);
			container.append(clues, element("h3", "Những lựa chọn đã đi qua"));
			const history = save.run?.history ?? [];
			if (!history.length) {
				container.append(element("p", "Đêm vừa bắt đầu."));
				return;
			}
			const list = element("ol", "", "history");
			for (const entry of history) {
				const row = element("li");
				row.append(element("strong", story.scenes[entry.scene].title), element("p", entry.text));
				list.append(row);
			}
			container.append(list, button("Lùi một bước", "button quiet", undo));
		});
	}

	function collection() {
		dialog("Đã mở " + save.discoveries.length + " / 7", "Sổ kết cục", (container) => {
			const groups = [["common", "Kết thường"], ["secret", "Kết ẩn"]];
			for (const [kind, label] of groups) {
				const grid = element("div", "", "ending-grid");
				container.append(element("h3", label), grid);
				const endings = Object.entries(story.endings).filter(([, ending]) => ending.kind === kind);
				for (const [id, ending] of endings) {
					const unlocked = save.discoveries.includes(id);
					const card = element("article", "", "ending-card " + (unlocked ? "unlocked" : "locked"));
					if (unlocked) {
						const artwork = element("img");
						artwork.src = "assets/" + ending.art + ".webp";
						artwork.alt = "";
						artwork.loading = "lazy";
						card.append(artwork, button(ending.title, "ending-link", () => endingEntry(id)));
					} else {
						card.append(element("span", "", "sealed-mark"), element("p", "Chưa khám phá"));
						if (kind === "secret") {
							const hintOpen = save.hints.includes(id);
							const hint = element("p", ending.hint, "end-hint");
							hint.id = "hint-" + id;
							hint.hidden = !hintOpen;
							const toggle = button(hintOpen ? "Ẩn gợi ý" : "Xem gợi ý", "plain hint-toggle", () => {
								hint.hidden = !hint.hidden;
								toggle.textContent = hint.hidden ? "Xem gợi ý" : "Ẩn gợi ý";
								toggle.setAttribute("aria-expanded", String(!hint.hidden));
								save.hints = hint.hidden ? save.hints.filter((value) => value !== id) : [...save.hints, id];
								store();
							});
							toggle.setAttribute("aria-controls", hint.id);
							toggle.setAttribute("aria-expanded", String(hintOpen));
							card.append(toggle, hint);
						}
					}
					grid.append(card);
				}
			}
		});
	}

	function endingEntry(id) {
		const ending = story.endings[id];
		dialog(ending.kind === "secret" ? "Kết ẩn" : "Kết thường", ending.title, (container) => {
			const image = element("img", "", "ending-art");
			image.src = "assets/" + ending.art + ".webp";
			image.alt = "";
			container.append(image, ...ending.text.map((paragraph) => element("p", paragraph)));
			container.append(button("Về sổ kết cục", "button quiet", collection));
		});
	}

	function showHelp() {
		dialog("Hướng dẫn", "Cách chơi", (box) => {
			box.append(
				element("p", "Chọn bằng chuột, chạm màn hình hoặc nhấn phím số hiện bên cạnh phương án. Một số dấu vết chỉ xuất hiện nếu bạn đã nghe đúng người ở đoạn trước."),
				element("p", "Nhật ký ghi lại những gì bạn đã chọn và cho phép lùi một bước. Dùng Sổ kết cục để đọc lại các kết đã mở hoặc xem gợi ý cho kết ẩn."),
				element("p", "Bạn có thể đóng trang và tiếp tục trên cùng trình duyệt. Tiến độ lưu riêng cho bản mở từ ZIP và bản chơi online."),
			);
		});
	}

	async function syncAudio() {
		try {
			if (!save.audio) {
				if (audioContext && ambientGain) ambientGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.2);
				return;
			}
			if (!audioContext) {
				const Audio = window.AudioContext || window.webkitAudioContext;
				audioContext = new Audio();
				ambientGain = audioContext.createGain();
				ambientGain.gain.value = 0;
				ambientGain.connect(audioContext.destination);
				const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 4, audioContext.sampleRate);
				const wave = buffer.getChannelData(0);
				for (let i = 0; i < wave.length; i++) wave[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / wave.length) ** 2;
				const wind = audioContext.createBufferSource();
				wind.loop = true;
				wind.buffer = buffer;
				const filter = audioContext.createBiquadFilter();
				filter.type = "lowpass";
				filter.frequency.value = 330;
				wind.connect(filter).connect(ambientGain);
				wind.start();
			}
			await audioContext.resume();
			ambientGain.gain.setTargetAtTime(save.audio ? 0.075 : 0, audioContext.currentTime, 0.25);
		} catch {
			save.audio = false;
			store();
			syncNavigation();
		}
	}

	function chime(notes) {
		if (audioContext?.state !== "running") return;
		const now = audioContext.currentTime;
		for (const [index, pitch] of notes.entries()) {
			const oscillator = audioContext.createOscillator();
			const attack = now + index * 0.065;
			const gain = audioContext.createGain();
			oscillator.frequency.value = pitch;
			oscillator.connect(gain).connect(audioContext.destination);
			gain.gain.setValueAtTime(0.001, attack);
			gain.gain.exponentialRampToValueAtTime(0.035, attack + 0.04);
			gain.gain.exponentialRampToValueAtTime(0.001, attack + 0.8);
			oscillator.start(attack);
			oscillator.stop(attack + 0.83);
		}
	}

	$("home").addEventListener("click", () => cover(true));
	$("play").addEventListener("click", () => {
		if (save.run) showScene();
		else startNew();
		if (save.audio) syncAudio();
	});
	$("new-cover").addEventListener("click", requestNew);
	$("replay").addEventListener("click", startNew);
	$("return-bell").addEventListener("click", () => rewind(save.run.history.findIndex((entry) => entry.scene === "bell")));
	$("undo").addEventListener("click", undo);
	$("open-journal").addEventListener("click", journal);
	$("help").addEventListener("click", showHelp);
	for (const id of ["collection", "cover-collection", "ending-collection"]) $(id).addEventListener("click", collection);
	$("close-modal").addEventListener("click", () => closeDialog());
	modal.addEventListener("cancel", (event) => {
		event.preventDefault();
		closeDialog();
	});
	$("sound").addEventListener("click", async () => {
		save.audio = !save.audio;
		store();
		syncNavigation();
		await syncAudio();
		if (save.audio) chime([261.63, 392]);
	});
	document.addEventListener("keydown", (event) => {
		if (!playing || modal.open || event.altKey || event.ctrlKey || event.metaKey || event.repeat || !/^[1-7]$/.test(event.key)) return;
		const choice = engine.available(save.run)[Number(event.key) - 1];
		if (choice) {
			event.preventDefault();
			choose(choice.index);
		}
	});
	cover();
	for (const next of ["interior", "pier", "bell"]) {
		const preload = new Image();
		preload.fetchPriority = "low";
		preload.src = "assets/" + next + ".webp";
	}
})();
