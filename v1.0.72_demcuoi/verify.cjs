const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = process.argv[2] ?? path.join(__dirname, "dist");
require(path.resolve(root, "story.js"));
require(path.resolve(root, "engine.js"));
const { scenes, endings, items } = globalThis.InnStory;
const engine = globalThis.InnEngine;
const counts = {};
const visited = new Set();
const examples = {};
const narrativeFlags = new Set(Object.values({ ...scenes, ...endings })
	.flatMap((segment) => segment.variants ?? segment.echoes ?? [])
	.map((variant) => variant.with));

for (const segment of [...Object.values(scenes), ...Object.values(endings)]) {
	assert.ok(fs.existsSync(path.join(root, "assets", segment.art + ".webp")), segment.art);
	for (const choice of segment.choices ?? []) {
		for (const flag of choice.set ?? []) assert.ok(narrativeFlags.has(flag), "Unused story flag: " + flag);
	}
}

function explore(run) {
	const trace = engine.trace(run);
	assert.deepEqual(engine.replay(trace), run);
	assert.ok(trace.length <= Object.keys(scenes).length, "The story graph cannot cycle");
	const frame = engine.selected(run);
	assert.ok(frame.paragraphs.length > 0);
	if (run.ending) {
		counts[run.ending] = (counts[run.ending] ?? 0) + 1;
		examples[run.ending] ??= trace;
		assert.equal(engine.take(run, 0), null);
		assert.ok(run.history.some((entry) => entry.scene === "bell"));
		if (endings[run.ending].kind === "secret") assert.equal(run.clues.length, 2);
		return;
	}
	visited.add(run.scene);
	assert.ok(run.clues.every((id) => Object.hasOwn(items, id)));
	const choices = engine.available(run);
	assert.ok(choices.length > 0, "A branch got stuck");
	for (const [index, choice] of scenes[run.scene].choices.entries()) {
		if (choice.need?.some((id) => !run.clues.includes(id))) assert.equal(engine.take(run, index), null);
	}
	for (const choice of choices) {
		const next = engine.take(run, choice.index);
		assert.ok(next);
		if (next.scene) assert.ok(scenes[next.scene].chapter >= scenes[run.scene].chapter);
		explore(next);
	}
}

explore(engine.replay());
assert.deepEqual(visited, new Set(Object.keys(scenes)));
assert.deepEqual(new Set(Object.keys(counts)), new Set(Object.keys(endings)));
assert.equal(Object.values(endings).filter((ending) => ending.kind === "common").length, 4);
assert.equal(Object.values(endings).filter((ending) => ending.kind === "secret").length, 3);
assert.equal(engine.replay([999]), null);
assert.equal(engine.load({ version: 1, trace: [999], discoveries: ["road", "fake"] }).run, null);
assert.deepEqual(engine.load({ version: 1, trace: examples.stitch, discoveries: ["road", "fake"] }).discoveries, ["road", "stitch"]);
const saved = engine.load(JSON.parse(JSON.stringify({ version: 1, trace: examples.name.slice(0, -1), discoveries: ["road"] })));
assert.equal(saved.run.scene, "restore");
assert.deepEqual(saved.run.clues, ["mirror", "testimony"]);
console.log("PASS", visited.size, "scenes,", Object.values(counts).reduce((sum, count) => sum + count, 0), "routes,", counts);
console.log("Example traces", examples);
