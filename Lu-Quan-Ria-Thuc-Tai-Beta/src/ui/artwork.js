"use strict";

globalThis.TuTienArtwork = (() => {
	const game = globalThis.TuTien;
	const byFloor = Object.fromEntries(game.floors.map(([title, rooms, image]) => [
		title, { title, image, detail: rooms.map(([room]) => room).join(" · ") },
	]));
	const inn = [
		{ title: "Sảnh chính", image: "lobby" },
		...Object.values(byFloor),
	];
	const sketches = [
		{ title: "Tạo hình ban đầu của người chơi", image: "concepts/player-study" },
		{ title: "Hạ Vy", image: "concepts/ha-vy" },
		{ title: "Tần Dạ", image: "concepts/tan-da" },
		{ title: "Lão Ăn Mày Không Tên", image: "concepts/lost-traveler" },
		{ title: "Bản nghiên cứu tạo hình Lão Ăn Mày Không Tên", image: "concepts/lost-traveler-study" },
		{ title: "Logo đang dùng", image: "brand-logo" },
		{ title: "Logo chữ", image: "concepts/wordmark" },
		{ title: "Mẫu màn hình tựa game", image: "concepts/title-screen" },
	];

	function groups(run) {
		const seen = new Set(["attendant", ...Object.keys(run.guestFiles)]);
		const visitor = run.phase === "night" ? game.eventFor(run)?.person : null;
		if (visitor) seen.add(visitor);
		const portraits = [
			{ title: "Người trông quán", image: "player" },
			...Array.from(seen, (id) => ({ title: game.people[id].name, image: game.people[id].image })),
		];
		const studies = seen.has("minh")
			? [...sketches, { title: "Bản nghiên cứu tạo hình Minh Hiếu", image: "concepts/minh-study" }]
			: sketches;
		return [
			{ title: "Lữ quán", items: inn },
			{ title: "Chân dung đã thấy", items: portraits },
			{ title: "Phác thảo và thiết kế", items: studies },
		];
	}

	function source(image) {
		return "assets/art/" + image + ".webp";
	}

	return { byFloor, groups, source };
})();
