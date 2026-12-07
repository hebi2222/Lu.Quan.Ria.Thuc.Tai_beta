"use strict";

globalThis.InnEngine = (() => {
	const { scenes, endings, items, start } = globalThis.InnStory;

	function available(run) {
		return scenes[run.scene]?.choices
			.map((choice, index) => ({ ...choice, index }))
			.filter((choice) => (choice.need ?? []).every((item) => run.clues.includes(item))) ?? [];
	}

	function take(run, index) {
		const choice = available(run).find((entry) => entry.index === index);
		if (!choice) return null;
		return {
			scene: choice.to ?? null,
			ending: choice.ending ?? null,
			clues: [...new Set([...run.clues, ...(choice.gain ?? [])])],
			flags: [...new Set([...run.flags, ...(choice.set ?? [])])],
			history: [...run.history, { scene: run.scene, index, text: choice.text }],
		};
	}

	function replay(trace = []) {
		if (!Array.isArray(trace) || trace.length > Object.keys(scenes).length) return null;
		let run = { scene: start, ending: null, clues: [], flags: [], history: [] };
		for (const index of trace) {
			run = take(run, index);
			if (!run) return null;
		}
		return run;
	}

	function selected(run) {
		const segment = run.ending ? endings[run.ending] : scenes[run.scene];
		const extras = (segment.variants ?? segment.echoes ?? [])
			.filter((line) => run.flags.includes(line.with))
			.map((line) => line.text);
		return { ...segment, paragraphs: [...segment.text, ...extras] };
	}

	function trace(run) {
		return run.history.map((entry) => entry.index);
	}

	function load(raw) {
		if (!raw || raw.version !== 1) return { run: null, discoveries: [], audio: false, hints: [] };
		const run = Array.isArray(raw.trace) ? replay(raw.trace) : null;
		const discoveries = Array.isArray(raw.discoveries)
			? [...new Set(raw.discoveries.filter((id) => Object.hasOwn(endings, id)))]
			: [];
		if (run?.ending && !discoveries.includes(run.ending)) discoveries.push(run.ending);
		const hints = Array.isArray(raw.hints)
			? [...new Set(raw.hints.filter((id) => endings[id]?.kind === "secret"))]
			: [];
		return { run, discoveries, audio: raw.audio === true, hints };
	}

	return { available, take, replay, selected, trace, load, items };
})();
