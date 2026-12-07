import { gzipSync } from "node:zlib";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const exportDir = resolve(root, "build");
const dist = resolve(root, "dist");
const partLimit = 20 * 1024 * 1024;
const files = {};

mkdirSync(dist, { recursive: true });

for (const name of ["index.html", "index.icon.png", "index.apple-touch-icon.png"]) {
	copyFileSync(resolve(exportDir, name), resolve(dist, name));
}
for (const name of readdirSync(exportDir).filter((name) => name.endsWith(".worklet.js"))) {
	copyFileSync(resolve(exportDir, name), resolve(dist, name));
}
for (const name of ["game.js", "game.css"]) {
	copyFileSync(resolve(root, "web", name), resolve(dist, name));
}
copyFileSync(resolve(root, "godot", "assets", "backgrounds", "sanh_chinh.png"), resolve(dist, "sanh-chinh.png"));

const enginePath = resolve(exportDir, "index.js");
const engine = readFileSync(enginePath, "utf8");
const originalFetch = "return fetch(file).then";
if (engine.split(originalFetch).length !== 2) throw new Error("Godot's Web preloader layout has changed.");
writeFileSync(resolve(dist, "index.js"), engine.replace(originalFetch, "return window.fetchInnAsset(file).then"));

for (const [name, type, gzip] of [
	["index.wasm", "application/wasm", true],
	["index.pck", "application/octet-stream", false],
]) {
	const source = readFileSync(resolve(exportDir, name));
	const payload = gzip ? gzipSync(source, { level: 9 }) : source;
	const parts = [];
	for (let start = 0; start < payload.length; start += partLimit) {
		const part = payload.subarray(start, start + partLimit);
		const path = name + "." + (parts.length + 1) + ".bin";
		writeFileSync(resolve(dist, path), part);
		parts.push({ path, size: part.length });
	}
	files[name] = { type, gzip, parts };
}

writeFileSync(resolve(dist, "game-files.json"), JSON.stringify(files, null, 2) + "\n");
