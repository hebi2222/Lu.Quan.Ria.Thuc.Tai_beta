"use strict";

(() => {
	const game = globalThis.TuTien;
	const aftermath = globalThis.TuTienAftermath;
	const clues = globalThis.TuTienClues;
	const saves = globalThis.TuTienSave;
	const artwork = globalThis.TuTienArtwork;
	const $ = (id) => document.getElementById(id);
	const modal = $("dialog");
	const storageKey = "lu-quan-tu-tien-7-ngay";
	const motion = matchMedia("(prefers-reduced-motion: reduce)");
	const phaseNames = { morning: "Sáng", noon: "Trưa", afternoon: "Chiều", night: "Đêm" };
	const icons = { cultivation: "✧", karma: "◇", gold: "✦", reputation: "◎", demon: "◈" };
	const roomArt = { news: "hall", meal: "hall", rooms: "guest", records: "ward", archive: "archive", tea: "guest", ward: "ward" };
	const upgrades = { rooms: "cấp phòng", ward: "cấp Trận nhãn", medicine: "Tụ Khí Đan" };
	let run = game.newRun();
	let discoveries = [];
	let lastHints = {};
	let legacyNewsThrough = 0;
	let savedInBrowser = true;
	let unreadableSave = false;
	let restoreFocus = null;
	let rawSave = null;
	try {
		rawSave = localStorage.getItem(storageKey);
	} catch {
		savedInBrowser = false;
	}
	if (rawSave !== null) {
		try {
			const restored = saves.decode(rawSave);
			if (restored) {
				run = restored.run ?? run;
				discoveries = restored.discoveries;
				lastHints = restored.lastHints;
				legacyNewsThrough = restored.legacyNewsThrough;
			}
			unreadableSave = !restored?.run;
		} catch {
			unreadableSave = true;
		}
	}

	function element(tag, content, className) {
		const node = document.createElement(tag);
		if (content) node.textContent = content;
		if (className) node.className = className;
		return node;
	}

	function button(label, className, onClick) {
		const node = element("button", label, className);
		node.type = "button";
		node.addEventListener("click", onClick);
		return node;
	}

	function save() {
		try {
			localStorage.setItem(storageKey, saves.encode(run, { discoveries, lastHints, legacyNewsThrough }));
			savedInBrowser = true;
			unreadableSave = false;
		} catch {
			savedInBrowser = false;
		}
	}

	function advance(command) {
		const next = game.step(run, command);
		if (!next) return;
		const changedPhase = visiblePhase(next) !== visiblePhase(run) || next.day !== run.day;
		run = next;
		if (run.ending) {
			if (!discoveries.includes(run.ending)) discoveries.push(run.ending);
			lastHints = clues.missedAtEnding(run);
		}
		save();
		render();
		if (changedPhase) {
			window.scrollTo(0, 0);
			$("scene-title").focus({ preventScroll: true });
		} else {
			$("announcement").textContent = run.log.at(-1)?.text;
		}
	}

	function showModal(kicker, title, populate) {
		if (!modal.open) restoreFocus = document.activeElement;
		$("dialog-kicker").textContent = kicker;
		$("dialog-title").textContent = title;
		$("dialog-content").replaceChildren();
		populate($("dialog-content"));
		if (!modal.open) modal.showModal();
		modal.scrollTop = 0;
		$("close-dialog").focus();
	}

	function closeModal() {
		modal.close();
		if (restoreFocus?.isConnected) restoreFocus.focus();
		else $("scene-title").focus({ preventScroll: true });
		restoreFocus = null;
	}

	function effectText(source) {
		const changes = [];
		for (const [key, delta] of Object.entries(source.effect ?? {})) {
			const change = game.statDelta(run, key, delta);
			if (change) changes.push((change > 0 ? "+" : "−") + Math.abs(change) + " " + game.stats[key][0]);
		}
		for (const [key, delta] of Object.entries(source.faction ?? {})) {
			changes.push((delta > 0 ? "+" : "−") + Math.abs(delta) + " " + game.factions[key]);
		}
		for (const [key, delta] of Object.entries(source.levels ?? {})) {
			changes.push((delta > 0 ? "+" : "−") + Math.abs(delta) + " " + upgrades[key]);
		}
		return changes.join(" · ");
	}

	function setScene(title, place, art, lines, person = null) {
		$("scene-title").textContent = title;
		$("scene-place").textContent = place;
		const image = $("scene-background");
		const path = artwork.source(art);
		if (image.getAttribute("src") !== path) {
			image.src = path;
			if (!motion.matches) image.animate([{ opacity: 0.48 }, { opacity: 1 }], { duration: 430 });
		}
		const paragraphs = lines.map((line) => element("p", line));
		$("scene-text").replaceChildren(...paragraphs);
		$("speaker").hidden = !person;
		$("scene-portrait").hidden = !person;
		if (person) {
			const portrait = artwork.source(person.image);
			$("speaker-image").src = portrait;
			$("scene-portrait").src = portrait;
			$("speaker-name").textContent = person.name;
			$("speaker-title").textContent = person.title;
		}
	}

	function visiblePhase(state) {
		return state.phase === "prepare" ? game.daytime(state) : state.phase;
	}

	function renderScene() {
		const options = $("scene-actions");
		options.replaceChildren();
		const file = $("scene-file");
		file.hidden = true;
		file.replaceChildren();
		const event = game.eventFor(run);
		switch (run.phase) {
			case "morning":
				setScene(run.day === 1 ? "Lữ quán ngoài Tam Giới" : "Tin giang hồ", "Sáng · Sổ trực đêm", "lobby", [
					run.aftermath,
					run.income ? "+" + run.income + " linh thạch từ hoạt động của quán sáng nay." : "Tiểu nhị dặn bạn để riêng chìa khóa của chưởng quầy. Chỉ biết người ấy là phàm nhân. Cuốn sổ vẫn dành một dòng trống cho ngày người ấy trở về.",
					event.news,
				], run.day === 1 ? game.people.attendant : null);
				options.append(button("Mở cửa đón ngày mới", "primary", () => advance("prepare")));
				break;
			case "prepare": {
				const noon = game.daytime(run) === "noon";
				const hasGuests = game.allies(run).length > 0;
				const instruction = !run.moves
					? "Bạn đã dùng hết lượt hôm nay. Hãy thắp đèn ở sảnh để đón khách đêm."
					: noon
						? "Dùng lượt buổi trưa để chăm sóc quán. Khi dùng xong, game sẽ chuyển sang buổi chiều."
						: hasGuests
							? "Dùng lượt buổi chiều để nói chuyện riêng với một vị khách hoặc chuẩn bị thêm ở một phòng."
							: "Phòng khách còn trống. Bạn có thể dùng lượt buổi chiều để chuẩn bị trước khi trời tối.";
				setScene(noon ? "Việc trưa ở lữ quán" : "Chuyện trước giờ lên đèn", noon ? "Trưa · Quản lý lữ quán" : "Chiều · Khách trọ", noon ? "hall" : "guest", [
					instruction,
					run.used.length ? run.log.at(-1).text : event.news,
				]);
				if (run.moves) {
					if (!noon && hasGuests) options.append(button("Nói chuyện riêng", "primary", () => roomInfo("tea")));
					options.append(button("Chọn phòng", !noon && hasGuests ? "quiet" : "primary", () => {
						$("floor-panel").scrollIntoView({ behavior: motion.matches ? "auto" : "smooth" });
						const map = $("floor-map");
						const hall = map.querySelector("[data-room='news']");
						const room = run.day === 1 && !run.flags.includes("notice") && hall.classList.contains("ready")
							? hall : map.querySelector(".room.ready") ?? hall;
						room.focus({ preventScroll: true });
					}));
					if (noon) options.append(button("Bỏ qua buổi trưa", "quiet", () => advance("afternoon")));
				}
				const night = button(run.moves ? "Chuyển sang đêm" : "Thắp đèn đón khách", run.moves ? "quiet" : "primary", () => advance("night"));
				night.id = "next-phase";
				options.append(night);
				break;
			}
			case "night": {
				const art = event.person && run.day <= 3 ? "lobby" : event.image;
				setScene(event.title, "Đêm · " + event.place, art, event.lines, game.people[event.person]);
				for (const index of event.options.keys()) {
					const choice = game.choiceInfo(run, index);
					const pick = button("", "choice", () => advance("choose:" + index));
					pick.disabled = Boolean(choice.locked);
					pick.append(element("strong", choice.label));
					const note = choice.locked || effectText(choice);
					if (note) pick.append(element("small", note));
					options.append(pick);
				}
				break;
			}
			case "aftermath": {
				const record = run.followup;
				const scene = aftermath.storyFor(record);
				setScene(scene.title, "Đêm · Sau quyết định", scene.artwork ?? event.image, scene.paragraphs, game.people[record.person]);
				if (record.person) {
					file.append(element("p", "Hồ sơ khách · Đêm " + record.day, "eyebrow"));
					const title = element("h2", game.people[record.person].name);
					title.id = "case-title";
					file.append(title, caseDetails(record));
					file.hidden = false;
				}
				options.append(button("Sang sáng hôm sau", "primary", () => advance("dawn")));
				break;
			}
			case "ending": {
				const ending = game.endings[run.ending];
				setScene(ending.title, "Kết cục · Đã mở", ending.image, [aftermath.endingSummary(run, ending)]);
				const title = element("h2", "Sau đêm thứ bảy");
				title.id = "case-title";
				const farewells = aftermath.guestFarewells(run);
				if (farewells.length) {
					const details = element("dl", "", "case-details");
					for (const { person, text } of farewells) {
						const part = element("div");
						part.append(element("dt", game.people[person].name), element("dd", text));
						details.append(part);
					}
					file.append(title, details);
					file.hidden = false;
				}
				options.append(button("Chơi lại từ ngày 1", "primary", restart), button("Xem sổ kết cục", "quiet", endingBook));
				break;
			}
		}
		const hint = clues.dailyHint(run);
		if (hint) $("scene-text").append(element("p", "Tiểu nhị nhắc · " + hint, "attendant-tip"));
		$("daily-tools").hidden = !["morning", "prepare", "night"].includes(run.phase);
		$("quick-gold").textContent = run.stats.gold;
		$("quick-remaining").hidden = run.phase !== "prepare";
		$("quick-moves").textContent = run.moves + "/2";
	}

	function renderMap() {
		$("floor-panel").hidden = run.phase === "ending";
		$("action-count").textContent = run.moves + "/2 lượt";
		$("floor-hint").textContent = run.phase === "prepare"
			? "Chọn phòng để xem chi phí và tác dụng."
			: "Các phòng đang mở hoạt động vào trưa và chiều.";
		$("floor-map").replaceChildren(...game.floors.map(([floor, rooms]) => {
			const row = element("div", "", "floor");
			const preview = button(floor, "floor-name", () => openArtwork(artwork.byFloor[floor], "Bản đồ lữ quán"));
			preview.setAttribute("aria-label", "Xem tranh " + floor);
			row.append(preview);
			const cells = element("div", "", "floor-cells");
			for (const [label, id] of rooms) {
				const info = id && game.actionInfo(run, id);
				if (!info) {
					const cell = element("div", label, "room sealed");
					cell.append(element("small", "Chưa mở"));
					cells.append(cell);
					continue;
				}
				const canTalk = id === "tea" && game.allies(run).some((guest) => game.conversationInfo(run, guest)?.locked === "");
				const canCollect = id === "news" && !game.actionInfo(run, "notice").locked;
				const canBrew = id === "meal" && !game.actionInfo(run, "alchemy").locked;
				const ready = !info.locked || canTalk || canCollect || canBrew;
				const cell = button(label, "room open" + (ready ? " ready" : ""), () => roomInfo(id));
				cell.dataset.room = id;
				const caption = canTalk ? "Trò chuyện với khách" : canCollect ? "Tin và lệnh truy nã" : canBrew ? "Bếp và tủ thuốc" : info.label;
				cell.append(element("small", caption));
				cells.append(cell);
			}
			row.append(cells);
			return row;
		}));
	}

	function renderSidebar() {
		$("stats").replaceChildren(...Object.entries(game.stats).map(([key, [name, tip]]) => {
			const line = element("div", "", "stat");
			const label = element("dt");
			label.title = tip;
			const icon = element("span", icons[key], "stat-icon");
			icon.setAttribute("aria-hidden", "true");
			label.append(icon, document.createTextNode(name));
			line.append(label, element("dd", String(run.stats[key]), key === "demon" && run.stats.demon >= 5 ? "danger" : ""));
			return line;
		}));
		const guests = Object.entries(run.guests);
		$("guest-count").textContent = String(game.allies(run).length) + " ở lại";
		$("guests").replaceChildren();
		if (!guests.length) $("guests").append(element("p", "Khách đầu tiên sẽ tới sau khi trời tối.", "muted"));
		for (const [id, current] of guests) {
			const person = game.people[id];
			const card = element("div", "", "guest");
			const avatar = element("img");
			avatar.src = artwork.source(person.image);
			avatar.alt = "";
			const label = element("div", "", "guest-label");
			label.append(element("strong", person.name), element("small", game.status[current]));
			card.append(avatar, label);
			if (run.guestFiles[id]) {
				const read = button("Hồ sơ", "quiet guest-file", () => openGuestFile(id));
				read.setAttribute("aria-label", "Đọc hồ sơ " + person.name);
				card.append(read);
			}
			$("guests").append(card);
		}
		$("factions").replaceChildren(...Object.entries(game.factions).map(([id, name]) => {
			const row = element("div", "", "faction");
			const value = run.factions[id];
			row.append(element("dt", name), element("dd", (value > 0 ? "+" : "") + value, value < 0 ? "danger" : ""));
			return row;
		}));
	}

	function caseDetails(record) {
		const bio = aftermath.biographies[record.person];
		const outcome = aftermath.storyFor(record);
		const details = element("dl", "", "case-details");
		for (const [title, value] of [
			["Xuất thân", bio.origin],
			["Tiểu sử", bio.history],
			["Quyết định của bạn", record.choice],
			["Ghi chú của Tiểu nhị", outcome.discovery],
		]) {
			const part = element("div");
			part.append(element("dt", title), element("dd", value));
			details.append(part);
		}
		return details;
	}

	function openGuestFile(id) {
		const record = run.guestFiles[id];
		showModal("Hồ sơ khách · Đêm " + record.day, game.people[id].name, (box) => {
			box.append(caseDetails(record));
		});
	}

	function roomInfo(id) {
		const info = game.actionInfo(run, id);
		showModal("Bản đồ lữ quán", info.room, (box) => {
			const image = element("img", "", "dialog-art");
			image.src = artwork.source(roomArt[id]);
			image.alt = "";
			box.append(image);
			if (id === "meal") box.append(element("p", "Tủ thuốc · " + run.levels.medicine + " / 2 Tụ Khí Đan", "muted"));
			renderRoomAction(box, id, info);
			if (id === "news") renderRoomAction(box, "notice", game.actionInfo(run, "notice"));
			if (id === "meal") renderRoomAction(box, "alchemy", game.actionInfo(run, "alchemy"));
			if (id === "tea" && game.allies(run).length) renderGuestTalks(box);
		});
	}

	function renderRoomAction(box, id, info) {
		const task = element("section", "", "room-task");
		task.append(element("h3", info.label), element("p", info.detail));
		if (id === "ward" || id === "rooms") {
			task.append(element("p", "Cấp hiện tại · " + (id === "ward" ? run.levels.ward + " / 3" : run.levels.rooms + " / 2"), "muted"));
		}
		const effects = effectText(info);
		if (effects) task.append(element("p", effects, "effect"));
		if (info.effect.gold < 0) task.append(element("p", "Trong quỹ hiện có " + run.stats.gold + " linh thạch.", "muted"));
		const use = button("Dùng 1 lượt", "primary", () => chooseDayAction("action:" + id));
		use.setAttribute("aria-label", "Dùng 1 lượt · " + info.label);
		use.disabled = Boolean(info.locked);
		if (info.locked) task.append(element("p", info.locked, "muted"));
		task.append(use);
		box.append(task);
	}

	function chooseDayAction(command) {
		closeModal();
		advance(command);
		$("scene-title").focus({ preventScroll: true });
	}

	function renderGuestTalks(box) {
		const section = element("section", "", "room-task");
		const guests = element("div", "", "ending-list");
		for (const id of game.allies(run)) {
			const info = game.conversationInfo(run, id);
			const row = element("section", "", "ending-card");
			row.append(element("h3", game.people[id].name), element("p", info.locked || info.label));
			if (!info.locked) row.append(button("Gặp khách", "quiet", () => showConversation(id)));
			guests.append(row);
		}
		section.append(element("h3", "Nói chuyện riêng"), guests);
		box.append(section);
	}

	function showConversation(id) {
		const info = game.conversationInfo(run, id);
		showModal("Buổi chiều", game.people[id].name, (box) => {
			box.append(element("h3", info.label));
			const talk = button("Nói chuyện · 1 lượt", "primary", () => {
				advance("talk:" + id);
				showModal("Buổi chiều", game.people[id].name, (result) => {
					result.append(element("p", info.text), element("p", info.report, "effect"));
					result.append(button("Trở lại lữ quán", "quiet", () => {
						closeModal();
						$("scene-title").focus({ preventScroll: true });
					}));
				});
			});
			talk.disabled = Boolean(info.locked);
			if (info.locked) box.append(element("p", info.locked, "muted"));
			box.append(talk);
		});
	}

	function renderClues(box) {
		const hint = clues.dailyHint(run);
		if (hint) {
			box.append(element("h3", "Tiểu nhị nhắc"), element("p", hint));
		}
		box.append(element("h3", "Đã ghi vào sổ"));
		const collected = clues.collected(run);
		if (!collected.length) {
			box.append(element("p", "Các manh mối tìm được trong quán sẽ xuất hiện ở đây.", "muted"));
			return;
		}
		const list = element("ul", "", "clue-list");
		for (const [title, detail] of collected) {
			const row = element("li");
			row.append(element("strong", title), element("p", detail));
			list.append(row);
		}
		box.append(list);
	}

	function renderLog(box) {
		const entries = [...run.log].reverse();
		if (!entries.length) {
			box.append(element("p", "Ngày đầu tiên vừa bắt đầu."));
			return;
		}
		const list = element("ol", "", "log-list");
		for (const entry of entries) {
			const row = element("li");
			row.append(element("strong", "Ngày " + entry.day), element("p", entry.text));
			list.append(row);
		}
		box.append(list);
	}

	function openArtwork(item, kicker, back) {
		showModal(kicker, item.title, (box) => {
			const image = element("img", "", "art-full");
			image.src = artwork.source(item.image);
			image.alt = item.title;
			box.append(image);
			if (item.detail) box.append(element("p", item.detail));
			const actions = element("div", "", "art-actions");
			if (back) actions.append(button("Về Tập tranh", "quiet", back));
			const fullSize = element("a", "Mở ảnh riêng", "quiet");
			fullSize.href = image.src;
			fullSize.target = "_blank";
			fullSize.rel = "noopener";
			actions.append(fullSize);
			box.append(actions);
		});
	}

	function renderArtwork(box) {
		for (const { title, items } of artwork.groups(run)) {
			const group = element("section", "", "art-section");
			const tiles = element("div", "", "art-grid");
			group.append(element("h3", title), tiles);
			for (const item of items) {
				const tile = button("", "art-tile", () => openArtwork(item, "Tập tranh", () => journal("art")));
				const image = element("img");
				image.src = artwork.source(item.image);
				image.alt = "";
				image.loading = "lazy";
				tile.append(image, element("span", item.title));
				tiles.append(tile);
			}
			box.append(group);
		}
	}

	function journal(initial = "log") {
		showModal("Sổ trực đêm", "Nhật ký", (box) => {
			const nav = element("div", "", "journal-nav");
			const view = element("div");
			const tabs = {
				log: button("Diễn biến", "quiet", () => showTab("log")),
				clues: button("Manh mối", "quiet", () => showTab("clues")),
				art: button("Tập tranh", "quiet", () => showTab("art")),
			};
			const views = { log: renderLog, clues: renderClues, art: renderArtwork };
			function showTab(id) {
				for (const [key, control] of Object.entries(tabs)) control.setAttribute("aria-pressed", String(key === id));
				view.replaceChildren();
				views[id](view);
			}
			nav.append(...Object.values(tabs));
			box.append(nav, view);
			showTab(initial);
		});
	}

	function endingBook() {
		showModal("Đã mở " + discoveries.length + " / 3", "Sổ kết cục", (box) => {
			const list = element("div", "", "ending-list");
			for (const [id, ending] of Object.entries(game.endings)) {
				const card = element("article", "", "ending-card");
				if (discoveries.includes(id)) {
					card.append(element("h3", ending.title), element("p", ending.text));
				} else {
					card.append(element("h3", "Chưa khám phá"));
					const hints = clues.endingHints(id, lastHints);
					if (hints.length) {
						const details = element("details");
						details.append(element("summary", "Manh mối còn thiếu ở lượt vừa rồi"));
						const list = element("ul", "", "clue-list");
						for (const [title, text] of hints) {
							const row = element("li");
							row.append(element("strong", title), element("p", text));
							list.append(row);
						}
						details.append(list);
						card.append(details);
					} else {
						card.append(element("p", discoveries.length
							? "Thử chọn một cách xử lý Cổng khác ở đêm thứ bảy."
							: "Hoàn thành một lượt chơi để nhận gợi ý cho lượt sau.", "muted"));
					}
				}
				list.append(card);
			}
			box.append(list);
		});
	}

	function restart() {
		if (modal.open) closeModal();
		run = game.newRun();
		legacyNewsThrough = 0;
		save();
		render();
		window.scrollTo(0, 0);
		$("scene-title").focus({ preventScroll: true });
	}

	function help() {
		showModal("Sổ trực quán", "Cách chơi", (box) => {
			box.append(
				element("p", "Trong lúc chưởng quầy đi vắng, bạn tạm trông quán. Tiểu nhị là phụ chưởng quầy và sẽ giúp bạn đọc sổ trực."),
				element("p", "Sáng xem tin và hậu quả từ đêm trước. Trưa có một lượt chuẩn bị quán. Chiều có một lượt để nói chuyện riêng với khách hoặc làm tiếp việc đang dở. Đêm xuống, chọn cách tiếp khách hoặc xử lý biến cố."),
				element("p", "Xem lời nhắc của Tiểu nhị và các bằng chứng trong mục Manh mối. Có thể dành buổi chiều ở Trà thất để nói chuyện riêng hoặc mời khách cùng uống trà."),
				element("p", "Sau quyết định ban đêm, đọc tiếp diễn biến và hồ sơ khách. Bạn có thể mở lại hồ sơ trong Sổ khách trọ."),
				element("p", "Tiến độ lưu trên trình duyệt. Đêm thứ bảy có ba kết cục, với lựa chọn mở theo những gì bạn đã làm trong tuần."),
			);
			if (run.trace.length) box.append(button("Bắt đầu lượt chơi mới", "quiet", () => {
				showModal("Lượt chơi mới", "Bắt đầu lại?", (inner) => {
					inner.append(element("p", "Bạn sẽ trở lại ngày 1. Sổ kết cục vẫn giữ các kết đã mở."));
					inner.append(button("Chơi lại từ ngày 1", "primary", restart));
				});
			}));
		});
	}

	function render() {
		document.body.dataset.phase = visiblePhase(run);
		$("day-number").textContent = "Ngày " + run.day + " / 7";
		$("day-progress").value = run.day;
		$("save-status").textContent = unreadableSave ? "Bản lưu cũ không đọc được" : savedInBrowser ? "Tự động lưu" : "Lưu trong phiên này";
		$("ending-count").textContent = discoveries.length + "/3";
		$("phases").replaceChildren(...Object.entries(phaseNames).map(([id, phase]) => {
			const current = visiblePhase(run) === id || (id === "night" && ["aftermath", "ending"].includes(run.phase));
			const tag = element("li", phase, current ? "active" : "");
			if (current) tag.setAttribute("aria-current", "step");
			return tag;
		}));
		renderScene();
		renderMap();
		renderSidebar();
	}

	$("open-log").addEventListener("click", () => journal());
	$("open-clues").addEventListener("click", () => journal("clues"));
	$("open-endings").addEventListener("click", endingBook);
	$("open-help").addEventListener("click", help);
	$("close-dialog").addEventListener("click", closeModal);
	modal.addEventListener("cancel", (event) => { event.preventDefault(); closeModal(); });
	render();
})();
