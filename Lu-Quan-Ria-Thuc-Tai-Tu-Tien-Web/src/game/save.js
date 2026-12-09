"use strict";

globalThis.TuTienSave = (() => {
	const game = globalThis.TuTien;
	const clues = globalThis.TuTienClues;

	function decode(raw) {
		const data = JSON.parse(raw);
		if (![1, 2, 3, 4].includes(data?.version)) return null;
		const pastFourthNight = Array.isArray(data.trace) &&
			data.trace.filter((command) => typeof command === "string" && command.startsWith("choose:")).length >= 4;
		const legacyMinh = data.version === 1 ? pastFourthNight : data.legacyMinh === true;
		const legacyNewsThrough = data.version < 4 ? data.trace?.length :
			Number.isSafeInteger(data.legacyNewsThrough) && data.legacyNewsThrough > 0
				? Math.min(data.legacyNewsThrough, data.trace?.length ?? 0)
				: 0;
		const run = game.replay(data.trace, { legacyMinh, legacyDawn: data.version < 3, legacyNewsThrough });
		const discoveries = Array.isArray(data.discoveries)
			? [...new Set(data.discoveries.filter((id) => Object.hasOwn(game.endings, id)))]
			: [];
		if (run?.ending && !discoveries.includes(run.ending)) discoveries.push(run.ending);
		const lastHints = run?.ending
			? clues.missedAtEnding(run)
			: Object.fromEntries(["ma", "heaven"].map((id) => [
				id, Array.isArray(data.lastHints?.[id]) ? data.lastHints[id].filter((hint) => typeof hint === "string") : [],
			]));
		return {
			run, discoveries, lastHints,
			// Legacy saves can gain explicit dawn commands while being replayed.
			legacyNewsThrough: data.version < 4 ? run?.trace.length ?? 0 : legacyNewsThrough,
		};
	}

	function encode(run, { discoveries, lastHints, legacyNewsThrough }) {
		return JSON.stringify({
			version: 4, trace: run.trace, legacyMinh: run.legacyMinh, legacyNewsThrough, discoveries, lastHints,
		});
	}

	return { decode, encode };
})();
