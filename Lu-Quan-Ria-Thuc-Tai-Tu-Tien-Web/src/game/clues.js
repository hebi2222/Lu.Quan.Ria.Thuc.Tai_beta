"use strict";

globalThis.TuTienClues = (() => {
	const game = globalThis.TuTien;
	const evidence = {
		notice: ["Lệnh truy nã", "Bản sao lệnh đã được lưu tại Sảnh chính."],
		swordEvidence: ["Con dấu trưởng môn", "Liễu Như Yên chỉ ra vết mẻ trên dấu thật và nhắc tới chiếc chìa khóa dưới hầm."],
		medicineRecipe: ["Phương thuốc của Mộ Yên Nhiên", "Có thể luyện Tụ Khí Đan ở Bếp linh thiện vào buổi trưa."],
		records: ["Sổ cũ trong Mật thất", "Những dòng từng bị sửa có thể dùng để đối chiếu lời các phe."],
		archiveProof: ["Bản đối chiếu từ Tàng thư các", "Ngày ghi lệnh và ngày đóng dấu không khớp. Có thể đưa hồ sơ ra làm chứng."],
		guestTrust: ["Lời hẹn ở Trà thất", "Những vị khách đồng ý đứng cạnh nhau khi ba phe đến hỏi."],
		analysis: ["Bản phân tích của Minh Hiếu", "Bản phân tích đã chỉ ra phần Trận nhãn bị sửa."],
		dataCopy: ["Bản sao dữ liệu Thiên Cơ", "Có thể đặt cạnh lá thư để đọc những nét bị xóa."],
		oldKey: ["Chìa khóa Hebi để lại", "Tiểu nhị giữ chìa khóa cũ để dùng khi Thiên Đạo đến."],
		memory: ["Ký ức cũ", "Những cái tên từng bị xóa đã được ghi lại trong sổ trực."],
	};

	function collected(run) {
		return Object.entries(evidence).filter(([flag]) => run.flags.includes(flag)).map(([, clue]) => clue);
	}

	function dailyHint(run) {
		if (run.phase !== "morning" && (run.phase !== "prepare" || !run.moves)) return "";
		const has = (flag) => run.flags.includes(flag);
		const ally = (id) => game.allies(run).includes(id);
		const afternoon = run.phase === "prepare" && game.daytime(run) === "afternoon";
		switch (run.day) {
			case 1:
				return has("notice") ? "" : "Trong Sảnh chính có bản sao lệnh truy nã. Giữ lại để xem con dấu khi khách đêm đến.";
			case 2:
				return ally("lien") && !has("swordEvidence")
					? "Chiều nay có thể mời Liễu Như Yên vào Trà thất để hỏi về con dấu."
					: "Tàng thư các đã mở. Mang một ghi chép tới đó để đối chiếu trước khi các phe tìm đến.";
			case 3:
				if (!has("meal")) return "Nấu một nồi cháo linh mễ ở bếp. Đêm nay có thể có khách nhớ mùi cháo.";
				return ally("mo") && !has("medicineRecipe") ? "Chiều nay hỏi Mộ Yên Nhiên về phương thuốc ở Trà thất." : "";
			case 4:
				if (!has("records")) return "Tìm sơ đồ trong sổ cũ ở Mật thất. Một nét chìm cần ánh sáng từ Trận nhãn.";
				if (!run.levels.ward) return "Gia cố Trận nhãn để soi nét chìm trong sơ đồ tìm được ở Mật thất.";
				return "Đặt sổ cũ cạnh ngọn đèn tầng hầm. Tiểu nhị sẽ xuống nghe tiếng gõ đêm nay.";
			case 5:
				if (afternoon && !has("guestTrust") && game.allies(run).length) return "Mời khách cùng uống trà chiều nay để họ có thể đứng ra làm chứng.";
				if (has("medicineRecipe") && !run.levels.medicine && !afternoon) return "Có thể luyện một viên Tụ Khí Đan ở Bếp linh thiện trước khi người đưa thư đến.";
				if (!has("archiveProof")) return "Đây là ngày cuối để đối chiếu hồ sơ ở Tàng thư các trước khi ba phe đến.";
				return "";
			case 6:
				if (has("swordEvidence") && run.levels.ward < 2) return "Liễu Như Yên đã chỉ vết mẻ trên chìa khóa. Nâng Trận nhãn lên cấp 2 để soi rõ vết đó.";
				if (ally("minh") && !has("dataCopy")) return "Chiều nay có thể xin bản sao trận văn của Minh Hiếu để đối chiếu với lá thư.";
				return "Đêm nay hãy để ý phần chữ mờ trên lá thư. Trận nhãn đã gia cố có thể giúp đọc lại.";
			case 7:
				return run.levels.ward === 2 ? "Cấp 3 giúp giữ Cổng mở lâu hơn. Có thể gia cố hôm nay nếu đã đủ Tu vi và linh thạch." : "";
			default:
				return "";
		}
	}

	const endingTips = {
		ma: [
			["contract", "Khế ước Ma vực", "Những giao kèo với Ma vực hoặc lựa chọn làm tăng Tâm ma có thể mở hướng kết cục này.", (run) => run.stats.demon < 5 && run.factions.abyss < 4],
		],
		heaven: [
			["ward", "Trận nhãn", "Gia cố Trận nhãn lên ít nhất cấp 2 trước đêm cuối.", (run) => run.levels.ward < 2],
			["allies", "Người ở lại", "Giữ ít nhất hai khách ở lại và tích lũy ít nhất 3 Nhân quả.", (run) => game.allies(run).length < 2 || run.stats.karma < 3],
			["memory", "Ký ức dưới Cổng", "Tìm cách khôi phục những cái tên đã bị xóa khỏi lá thư vào đêm 6.", (run) => !run.flags.includes("memory")],
			["helper", "Người biết về Cổng", "Soi sổ cũ dưới Trận nhãn trước đêm 4, hoặc hỏi về con dấu và gia cố Trận nhãn trước đêm 6.", (run) => run.guests.minh !== "advisor" && !run.flags.includes("oldKey")],
		],
	};

	function missedAtEnding(run) {
		return Object.fromEntries(Object.entries(endingTips).map(([ending, tips]) => [
			ending, tips.filter(([, , , missing]) => missing(run)).map(([id]) => id),
		]));
	}

	function endingHints(ending, missed) {
		return (endingTips[ending] ?? []).filter(([id]) => missed?.[ending]?.includes(id)).map(([, title, text]) => [title, text]);
	}

	return { collected, dailyHint, missedAtEnding, endingHints };
})();
