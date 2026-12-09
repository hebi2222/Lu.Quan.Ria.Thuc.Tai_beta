"use strict";

globalThis.TuTien = (() => {
	const stats = {
		cultivation: ["Tu vi", "Mức tu luyện của bạn."],
		karma: ["Nhân quả", "Thiện duyên giúp khách đứng về phía lữ quán."],
		gold: ["Linh thạch", "Dùng để nấu ăn, chữa thương và nâng cấp."],
		reputation: ["Danh vọng", "Uy tín của lữ quán trước các phe."],
		demon: ["Tâm ma", "Cái giá của khế ước và những lần phản bội."],
	};
	const factions = { order: "Chính Đạo Minh", abyss: "Ma vực", fox: "Yêu giới" };
	const people = {
		attendant: { name: "Tiểu nhị", title: "Phụ chưởng quầy", image: "attendant" },
		lien: { name: "Liễu Như Yên", title: "Kiếm tu bị truy sát", image: "lien" },
		mo: { name: "Mộ Yên Nhiên", title: "Lữ khách biết y thuật", image: "mo" },
		bai: { name: "Tiểu Bạch", title: "Hồ yêu mất ký ức", image: "bai" },
		minh: { name: "Minh Hiếu", title: "Lập trình viên ngoại giới", image: "minh" },
		hebi: { name: "Hebi", title: "Người mang chìa khóa cũ", image: "hebi" },
	};
	const status = {
		protected: "Dưỡng thương", guard: "Hộ vệ", healer: "Y sư", pact: "Khách kết khế ước",
		kitchen: "Phụ bếp", guest: "Khách trọ", advisor: "Quân sư", contact: "Hỗ trợ giữ Cổng", left: "Đã rời quán",
	};
	const actions = {
		news: {
			room: "Sảnh chính", label: "Ghi tin giang hồ hôm nay", detail: "Chép tin mới lên bảng ở sảnh để khách biết chuyện đang xảy ra ngoài quán.",
			effect: { reputation: 1 },
		},
		notice: {
			room: "Sảnh chính", label: "Lưu bản sao lệnh truy nã", detail: "Giữ bản sao để đối chiếu con dấu của kiếm phái. Tiểu nhị chỉ cần lưu một bản.",
			flags: ["notice"], report: "Bạn đã giữ bản sao sổ truy nã.",
		},
		meal: {
			room: "Bếp linh thiện", label: "Nấu cháo linh mễ", detail: "Một nồi cháo cho khách. Nếu Tiểu Bạch phụ bếp, nguyên liệu tốn ít hơn.",
			effect: { gold: -2, karma: 1, demon: -1 }, flags: ["meal"], report: "Mùi cháo linh mễ lan ra tận cửa. Khách bớt đề phòng.",
		},
		alchemy: {
			room: "Bếp linh thiện", label: "Luyện Tụ Khí Đan", detail: "Dùng phương thuốc của Mộ Yên Nhiên để luyện một viên đan và cất vào tủ thuốc.",
			effect: { gold: -2, cultivation: 1 }, levels: { medicine: 1 }, max: { medicine: 2 },
			report: "Một viên Tụ Khí Đan đã được cất ở bếp. Có thể dùng nó để chữa cho người bị thương.",
		},
		rooms: {
			room: "Phòng khách thường", label: "Dọn phòng và sửa cửa", detail: "Tăng tiền phòng mỗi sáng và để khách ở lại kín đáo.",
			effect: { gold: -3, reputation: 1 }, levels: { rooms: 1 }, max: { rooms: 2 }, report: "Cửa phòng đã sửa xong. Tiền phòng tăng từ sáng hôm sau.",
		},
		records: {
			room: "Mật thất", label: "Đối chiếu sổ cũ", detail: "Tra hồ sơ kín và học một nét trận văn. Có thể dùng bằng chứng trong đêm bị kiểm tra.",
			effect: { cultivation: 1 }, flags: ["records"], report: "Sổ cũ chỉ ra cả hai phe từng sửa tên người trong danh sách.",
		},
		archive: {
			room: "Tàng thư các", label: "Đối chiếu bản lưu", detail: "So lệnh truy nã hoặc ghi chép cũ với hồ sơ do lữ quán giữ. Bản đối chiếu có thể mang ra khi ba phe đến.",
			effect: { reputation: 1 }, flags: ["archiveProof"], report: "Tiểu nhị tìm thấy bản lưu có ngày ghi lệnh trước ngày đóng dấu. Bản đối chiếu đã cất trong sổ trực.",
		},
		tea: {
			room: "Trà thất", label: "Mời khách cùng uống trà", detail: "Dành một chiều để khách đang ở quán nghe lời nhau và thống nhất cách lên tiếng khi bị hỏi.",
			effect: { gold: -1, karma: 1 }, flags: ["guestTrust"], report: "Bên ấm trà, các vị khách thống nhất sẽ tự kể vì sao họ tìm đến lữ quán.",
		},
		ward: {
			room: "Trận nhãn", label: "Gia cố trận pháp", detail: "Cấp 2 giữ Cổng ổn định. Cấp 3 có thể giữ Cổng đủ lâu để khách tự chọn đường đi vào đêm cuối.",
			effect: { gold: -4, cultivation: 1 }, levels: { ward: 1 }, max: { ward: 3 }, report: "Một vòng trận văn mới đã khép kín quanh lữ quán.",
		},
	};
	const conversations = {
		lien: {
			label: "Hỏi về con dấu trưởng môn",
			text: "“Góc con dấu thật có vết mẻ. Ta lại thấy dấu nguyên vẹn trên lệnh truy nã.” Liễu Như Yên miết tay lên vết mẻ. “Ta từng thấy vết tương tự trên một chìa khóa dưới tầng hầm. Nếu muốn dò vết đó, hãy giữ Trận nhãn ổn định trước.”",
			effect: { reputation: 1 }, flags: ["swordEvidence"],
			report: "Liễu Như Yên chỉ cách nhận ra dấu giả. Bạn có bằng chứng để đối chất và thêm một manh mối về chiếc chìa khóa dưới tầng hầm.",
		},
		mo: {
			label: "Học cách luyện Tụ Khí Đan",
			text: "“Bếp quán giữ lửa đều hơn lò của ta. Hôm nào rảnh lúc trưa, cứ mang linh thạch tới bếp. Ta để lại phương thuốc cho người có kinh mạch bị lạnh.”",
			effect: { karma: 1 }, flags: ["medicineRecipe"],
			report: "Mộ Yên Nhiên để lại phương thuốc. Từ buổi trưa sau, có thể luyện Tụ Khí Đan ở Bếp linh thiện.",
		},
		bai: {
			label: "Nghe Tiểu Bạch kể về bờ ruộng",
			text: "“Em nhớ ở bờ ruộng có người đợi. Mỗi lần em làm cháy bát, họ lại mang đến cái khác. Nếu họ tìm tới, chưởng quầy bảo em vẫn còn cái bát cuối cùng nhé.”",
			effect: { karma: 1 }, faction: { fox: 1 },
			report: "Lời nhắn của Tiểu Bạch được gửi về Yêu giới. Người ở bờ ruộng biết em đang yên ổn.",
		},
		minh: {
			label: "Xem bản sao dữ liệu Thiên Cơ",
			text: "“Mình chụp lại đoạn trận văn bị thay vào lúc rạng sáng. Thử đặt bức thư ở tầng hầm cạnh bản sao này. Chỗ sai khác có thể là một dấu vết từng bị xóa.”",
			effect: { cultivation: 1 }, flags: ["dataCopy"],
			report: "Minh Hiếu giao bản sao trận văn. Bạn có thể dùng nó khi đọc bức thư ở tầng hầm.",
		},
		hebi: {
			label: "Hỏi Hebi về chiếc chìa khóa cũ",
			text: "“Cứ giữ nó dưới ánh đèn đến hết đêm nay. Khi nghe tiếng gõ từ trong Cổng, hãy để Tiểu nhị trả lời.”",
			effect: { cultivation: 1 },
			report: "Hebi chỉ cách giữ chìa khóa ổn định. Tiểu nhị nhận phần trực bên ngoài khi Cổng mở.",
		},
	};
	const floors = [
		["Tầng 4", [["Phòng Thiên Tự"], ["Phòng bế quan"], ["Đài ngắm trăng"]], "upper"],
		["Tầng 3", [["Phòng Địa Tự"], ["Phòng luyện đan"], ["Tàng thư các", "archive"]], "archive"],
		["Tầng 2", [["Phòng Nhân Tự"], ["Phòng khách thường", "rooms"], ["Trà thất", "tea"]], "guest"],
		["Tầng 1", [["Sảnh chính", "news"], ["Quầy rượu"], ["Bếp linh thiện", "meal"]], "hall"],
		["Tầng hầm", [["Mật thất", "records"], ["Trận nhãn", "ward"], ["Cổng Rìa Thực Tại"]], "ward"],
	];

	const nights = [
		{
			title: "Kiếm khách dưới mái hiên", image: "lien", place: "Sảnh chính", person: "lien",
			news: "Kiếm phái treo thưởng cho người báo tin về một khách mặc áo trắng. Tờ truy nã lạ ở chỗ thiếu dấu của chính trưởng môn.",
			lines: ["Liễu Như Yên đặt kiếm lên bàn trước khi xin một chén nước. Vết mực trên thư truy nã còn mới hơn vết bùn ở gấu áo nàng.", "“Người ký lệnh đang chiếm chỗ của ta. Chưởng quầy cho ta ở đến sáng, ta sẽ chỉ cho ngươi chữ ký nào bị làm giả.”"],
			options: [
				{ label: "Cho nàng dưỡng thương", effect: { gold: -2, karma: 2 }, guests: { lien: "protected" }, report: "Liễu Như Yên ở lại và hứa trấn cửa khi kiếm phái tìm đến." },
				{ label: "Đối chiếu dấu lệnh rồi mời nàng làm hộ vệ", need: (s) => s.flags.includes("notice"), locked: "Cần lưu bản sao lệnh truy nã ở Sảnh chính.", effect: { karma: 2, reputation: 1 }, guests: { lien: "guard" }, report: "Liễu Như Yên chỉ ra dấu giả và nhận lời làm hộ vệ." },
				{ label: "Báo vị trí cho người treo thưởng", effect: { gold: 6, demon: 2, karma: -2 }, faction: { order: 2 }, guests: { lien: "left" }, report: "Người đưa tin để lại sáu linh thạch. Phòng Liễu Như Yên sáng đèn tới rạng đông rồi tắt." },
			],
		},
		{
			title: "Y sư mang tay áo Ma môn", image: "mo", place: "Phòng khách thường", person: "mo",
			news: "Ma vực và Chính Đạo Minh cùng tìm một người biết thuật cầm máu. Hai lệnh bắt ghi hai cái tên khác nhau.",
			lines: ["Mộ Yên Nhiên đặt túi dược lên quầy. Dưới lớp áo ngoài nhạt màu là một đường chỉ thêu chỉ người Ma môn mới nhận ra.", "“Ta có thể chữa cho khách của quán. Đổi lại, lúc họ đến, xin đừng gọi ta bằng tên trên tờ lệnh.”"],
			options: [
				{ label: "Mua dược liệu và mời nàng làm y sư", effect: { gold: -3, karma: 2 }, faction: { abyss: 1 }, guests: { mo: "healer" }, report: "Mộ Yên Nhiên nhận chữa cho khách và chia thuốc sát trùng. Việc chuẩn bị phòng tốn ít linh thạch hơn." },
				{ label: "Nhận khế ước của Ma vực", effect: { gold: 4, cultivation: 1, demon: 3 }, faction: { abyss: 3 }, guests: { mo: "pact" }, report: "Khế ước trả tiền trước. Trận nhãn bắt đầu đập theo nhịp tim của người ký." },
				{ label: "Chỉ đường rời quán bằng cửa sau", effect: { karma: 1 }, guests: { mo: "left" }, report: "Mộ Yên Nhiên rời đi trước sáng. Nàng để lại một túi thuốc nhỏ cho người đến sau." },
			],
		},
		{
			title: "Một bát cháo cho Tiểu Bạch", image: "bai", place: "Bếp linh thiện", person: "bai",
			news: "Người trong làng thấy ánh hồ hỏa ở bờ ruộng. Từ Yêu giới gửi sang một mảnh giấy chỉ hỏi đứa trẻ có được ăn no không.",
			lines: ["Tiểu Bạch trốn dưới bàn bếp. Em gọi đúng tên từng cái bát, nhưng cần rất lâu mới nhớ mình tên gì.", "Khi bạn đặt nắp nồi xuống, trên tường hiện chín chiếc bóng. Tiểu Bạch kéo tay áo bạn. “Đừng bắt em nhớ hết một lần.”"],
			options: [
				{ label: "Cho Tiểu Bạch phụ bếp và tập giữ hồ hỏa", need: (s) => s.flags.includes("meal"), locked: "Cần nấu cháo linh mễ trước.", effect: { karma: 2, demon: -1 }, faction: { fox: 2 }, guests: { bai: "kitchen" }, report: "Tiểu Bạch biết nấu cháo. Từ nay Bếp linh thiện tốn ít nguyên liệu hơn." },
				{ label: "Dọn một giường và để em nhớ dần", effect: { gold: -2, karma: 2 }, faction: { fox: 1 }, guests: { bai: "guest" }, report: "Tiểu Bạch đặt bát cháo ngoài cửa. Một phái viên Yêu giới thấy vậy và chọn quay về tay không." },
				{ label: "Gỡ phong ấn để mượn yêu lực", effect: { cultivation: 2, demon: 3, karma: -2 }, faction: { fox: -2 }, guests: { bai: "left" }, report: "Hồ hỏa nhập vào trận nhãn. Khi ánh lửa tắt, chiếc giường của Tiểu Bạch đã trống." },
			],
		},
		{
			title: "Tiếng động sau vách", image: "ward", place: "Trận nhãn",
			news: "Tiểu nhị nghe tiếng gõ đều dưới tầng hầm. Trong sổ cũ có sơ đồ trận văn. Muốn đọc được nét chìm thì Trận nhãn phải sáng.",
			lines: ["Tiểu nhị cầm đèn xuống tầng hầm cùng bạn. Sau vách đá có tiếng gõ đúng ba nhịp rồi im bặt.", "Trên mặt trận văn chỉ còn một vệt sáng hình vòng cung. Nó chỉ từ cửa chính về phía Cổng."],
			options: [
				{ label: "Chép lại vệt sáng vào sổ trực", effect: { karma: 1, cultivation: 1 }, report: "Tiểu nhị giữ sơ đồ vệt sáng cạnh sổ trực quán." },
				{ label: "Niêm cửa để khách ngủ yên", effect: { karma: 2 }, report: "Tiểu nhị giữ đèn ở bậc thang. Tiếng gõ nhỏ dần trước sáng." },
				{ label: "Đổi sơ đồ lấy linh thạch", effect: { gold: 6, demon: 2, karma: -2 }, faction: { order: 2 }, report: "Sứ giả mang sơ đồ đi cùng lời hẹn quay lại khi Cổng mở." },
			],
		},
		{
			title: "Ba lời đòi dưới một mái nhà", image: "lobby", place: "Cửa chính",
			news: "Chính Đạo Minh, Ma vực và Yêu giới hẹn gặp tại lữ quán. Mỗi thư đều gọi người mình muốn đưa đi là khách tự nguyện.",
			lines: ["Ba phong thư nằm cạnh nhau trên quầy. Mỗi thư yêu cầu một bộ chìa khóa phòng và quyền hỏi riêng người đang trú.", "Bạn mở sổ trực đêm. Bên dưới chỗ ký có một vệt mực cũ, đúng hình con dấu của ba phe khi xếp chồng."],
			options: [
				{ label: "Công bố bằng chứng trước ba phe", need: (s) => s.flags.includes("records") || s.flags.includes("swordEvidence"), locked: "Cần đối chiếu sổ cũ hoặc hỏi Liễu Như Yên về con dấu.", effect: { karma: 2, reputation: 2 }, faction: { order: -1, fox: 1 }, report: "Ba phe rút lại yêu cầu. Các vị khách còn ở quán đồng ý làm chứng." },
				{ label: "Để khách tự lựa chọn trước mọi người", effect: { karma: 1 }, report: "Bạn mời cả ba phe xuống sảnh và để khách tự trả lời. Ngọn đèn ở cửa tiếp tục sáng." },
				{ label: "Ký quyền sử dụng Cổng cho Ma vực", effect: { gold: 5, demon: 3, karma: -2 }, faction: { abyss: 3 }, report: "Đại diện Ma vực đặt con dấu lên hợp đồng. Khoảnh đất dưới gác bắt đầu nóng lên." },
				{ label: "Dùng uy tín để Chính Đạo Minh rút lệnh", need: (s) => s.stats.reputation >= 4 && s.factions.order >= 1, locked: "Cần Danh vọng từ 4 và quan hệ Chính Đạo Minh từ 1.", effect: { reputation: 2 }, faction: { order: 1 }, report: "Chính Đạo Minh nhận rút lệnh để đổi lấy một bản ghi công khai trước các chủ quán khác." },
				{ label: "Mời đại diện Yêu giới bảo lãnh khách", need: (s) => s.factions.fox >= 2, locked: "Cần quan hệ Yêu giới từ 2.", effect: { karma: 2 }, faction: { fox: 1 }, report: "Đại diện Yêu giới ở lại canh cửa tới sáng. Những người cầm lệnh không còn đòi giữ chìa khóa." },
				{ label: "Dùng Tụ Khí Đan cứu người đưa thư", need: (s) => s.levels.medicine > 0, locked: "Cần 1 viên Tụ Khí Đan trong tủ thuốc.", effect: { karma: 2, reputation: 1 }, levels: { medicine: -1 }, report: "Người đưa thư bình phục và kể ai đã ép mình mang lệnh. Cả ba phe đồng ý hoãn việc khám phòng." },
				{ label: "Mời Liễu Như Yên ra đối chất", need: (s) => s.guests.lien === "guard", locked: "Cần Liễu Như Yên đang làm hộ vệ cho quán.", effect: { karma: 1, reputation: 2 }, faction: { order: 1 }, flags: ["lienTestimony"], report: "Liễu Như Yên tự mang thẻ trưởng môn ra sảnh và yêu cầu trả lệnh về kiếm phái để xác minh." },
				{ label: "Trình hồ sơ từ Tàng thư các", need: (s) => s.flags.includes("archiveProof"), locked: "Cần đối chiếu bản lưu ở Tàng thư các.", effect: { reputation: 2 }, faction: { order: 1, fox: 1 }, report: "Bản lưu chỉ ra lệnh đã được viết trước khi lời tố cáo xuất hiện. Ba phe nhận bản sao và để sổ gốc lại quán." },
				{ label: "Để những vị khách cùng làm chứng", need: (s) => s.flags.includes("guestTrust"), locked: "Cần mời khách cùng uống trà ở Trà thất.", effect: { karma: 2, reputation: 1 }, faction: { fox: 1 }, report: "Những người từng ngồi cùng bàn trà bây giờ đứng cạnh nhau. Ba phe nghe lời chứng và để khách tự quyết định." },
			],
		},
		{
			title: "Bức thư dưới Trận nhãn", image: "ward", place: "Mật thất",
			news: "Cánh Cổng đã tự mở hé. Tiểu nhị thấy một lá thư kẹp bên dưới Trận nhãn. Góc thư có vết mẻ hình răng chìa khóa.",
			lines: ["Tiểu nhị đặt lá thư lên bục đá. Phía dưới dòng chữ là một khoảng giấy trống vừa đủ để ký tên.", "“Khi Thiên Đạo đến lấy sổ, hãy hỏi từng người còn ở lại muốn giữ trang nào.” Tiểu nhị tìm thấy bên cạnh thư một nét trận văn đang mờ dần."],
			options: [
				{ label: "Giữ lại ký ức trong trận văn còn nguyên", need: (s) => s.levels.ward >= 1 || s.flags.includes("analysis"), locked: "Cần gia cố Trận nhãn hoặc có bản phân tích trận văn.", effect: { cultivation: 2, karma: 1 }, flags: ["memory"], report: "Trận văn hiện lại từng cái tên mà Thiên Đạo từng xóa. Tiểu nhị chép chúng vào một trang rời." },
				{ label: "Gấp thư lại và bảo vệ ký ức của khách", effect: { karma: 1, demon: -2 }, report: "Bạn gấp thư vào sổ trực. Những người đang ở quán dành phần đêm còn lại kiểm tra các lối thoát." },
				{ label: "Dùng khế ước để giành quyền mở Cổng", effect: { cultivation: 2, demon: 3 }, faction: { abyss: 1 }, report: "Cánh Cổng nhận khế ước mới. Những người đòi quyền kiểm soát bắt đầu tìm tới." },
				{ label: "Đặt bức thư cạnh bản sao trận văn", need: (s) => s.flags.includes("dataCopy"), locked: "Cần bản sao dữ liệu Thiên Cơ.", effect: { cultivation: 2, karma: 2 }, flags: ["memory"], report: "Bản sao cho thấy tên người bị xóa từng được viết ở mặt sau. Bạn giữ lại bản ghi để dùng khi Cổng mở." },
			],
		},
		{
			title: "Thiên Đạo gõ cửa", image: "ward", place: "Cổng Rìa Thực Tại",
			news: "Lữ quán biến mất khỏi mọi giới đồ. Ai đang đứng trong quán vẫn còn thấy đèn ở sảnh.",
			lines: ["Thiên Đạo mở trước mặt bạn một trang sổ kín chữ. Trên đó có nơi Liễu Như Yên phải ngã xuống, ngày Tiểu Bạch phải quên tên mình, và dòng bỏ trống nơi lữ quán từng đứng.", "Tiểu nhị đứng bên quầy với những người còn ở lại. Mỗi người đặt một chiếc chìa khóa lên bàn. Chỉ còn một lần xoay khóa trước bình minh."],
			options: [
				{ label: "Đóng Cổng và giữ lữ quán trung lập", ending: "keeper", report: "Bạn đóng Cổng từ bên trong, Tiểu nhị giữ đèn ở sảnh." },
				{ label: "Nhận khế ước và đứng về Ma vực", need: (s) => s.stats.demon >= 5 || s.factions.abyss >= 4, locked: "Cần Tâm ma từ 5 hoặc quan hệ Ma vực từ 4.", ending: "ma", report: "Bạn đặt khế ước lên phía trước trang sổ." },
				{ label: "Cùng khách phá kịch bản của Thiên Đạo", need: (s) => s.levels.ward >= 2 && (s.guests.minh === "advisor" || s.flags.includes("oldKey")) && allies(s).length >= 2 && s.stats.karma >= 3 && s.flags.includes("memory"), locked: "Cần Trận nhãn cấp 2, ít nhất 2 khách ở lại, Nhân quả từ 3, ký ức cũ và giúp sức từ một tuyến ẩn.", ending: "heaven", report: "Bạn cùng các vị khách giữ Cổng khi bản ghi Thiên Đạo đổi dòng." },
				{ label: "Giữ Cổng mở để khách tự chọn đường về", need: (s) => s.levels.ward >= 3, locked: "Cần Trận nhãn cấp 3 để giữ Cổng mở ổn định.", flags: ["safePassage"], ending: "keeper", report: "Bạn giữ Cổng mở đến khi vị khách cuối cùng đã chọn đường đi, rồi đưa quán về chân núi." },
			],
		},
	];

	const hiddenMinh = {
		title: "Người đọc được Thiên Cơ", image: "ward", place: "Trận nhãn", person: "minh",
		lines: ["Đặt sơ đồ trong sổ cũ cạnh vòng sáng của Trận nhãn, bạn thấy một nét trận văn còn thiếu. Tiểu nhị chỉ vào nét ấy. Sau vách, tiếng gõ chợt ngừng.", "Một người mang chiếc laptop sắp cạn pin bước qua khe sáng. “Mình là Minh Hiếu. Mình tìm thấy một đường số mệnh mà lữ quán bị gạch khỏi bản đồ trước cả khi mở cửa.”"],
		options: [
			{ label: "Mời Minh Hiếu cùng phân tích Trận nhãn", effect: { karma: 1, cultivation: 1 }, flags: ["analysis"], guests: { minh: "advisor" }, report: "Minh Hiếu giữ bản dữ liệu về Thiên Đạo và ở lại làm quân sư." },
			{ label: "Chỉ cho cậu lối tìm đường về hiện đại", effect: { karma: 2 }, guests: { minh: "left" }, report: "Minh Hiếu đi tìm đường về và để lại bản đồ phần Cổng đã dò được." },
			{ label: "Giao thiết bị cho sứ giả đổi tài nguyên", effect: { gold: 6, demon: 2, karma: -2 }, faction: { order: 2 }, guests: { minh: "left" }, report: "Sứ giả mang thiết bị đi. Tới sáng, Minh Hiếu đã rời khỏi quán." },
		],
	};

	const hiddenHebi = {
		title: "Người mang chìa khóa cũ", image: "ward", place: "Cổng Rìa Thực Tại", person: "hebi",
		lines: ["Vết mẻ trên góc thư trùng với nét khuyết Liễu Như Yên đã chỉ. Trận nhãn giữ ánh sáng ổn định đủ lâu để một người bước từ bên kia Cổng tới.", "Người khách xưng tên Hebi. Khi Tiểu nhị nhắc tới chưởng quầy đang vắng mặt, vị khách dừng tay một nhịp rồi đặt chìa khóa xuống bàn. “Giữ nó tới lúc Thiên Đạo gõ cửa.”"],
		options: [
			...nights[5].options.map((option) => ({ ...option, guests: { hebi: "left" }, report: option.report + " Hebi bước trở lại qua Cổng." })),
			{ label: "Nhận chìa khóa và nhờ Hebi giữ Cổng", effect: { cultivation: 1, karma: 1 }, flags: ["oldKey", "memory"], guests: { hebi: "contact" }, report: "Hebi đồng ý giữ Cổng. Tiểu nhị giữ chìa khóa cũ tới đêm cuối." },
		],
	};

	function eventFor(run) {
		const event = nights[run.day - 1];
		if (run.day === 4 && (run.legacyMinh || (run.flags.includes("records") && run.levels.ward >= 1))) {
			return { ...event, ...hiddenMinh };
		}
		if (run.day === 6 && run.flags.includes("swordEvidence") && run.levels.ward >= 2) {
			return { ...event, ...hiddenHebi };
		}
		return event;
	}

	const endings = {
		keeper: {
			title: "Chưởng Quầy Phàm Trần", image: "lobby",
			text: "Cổng đóng lại. Lữ quán trở về dưới chân núi. Tiểu nhị mở cửa cho khách qua đường và cùng bạn dẫn họ lên phòng. Trên quầy, cạnh cuốn sổ trực, vẫn có một chiếc chìa khóa được để riêng cho người vắng mặt.",
		},
		ma: {
			title: "Ma Quân Lữ Quán", image: "ward",
			text: "Các sứ giả tới chào người đang giữ Cổng. Mỗi cánh cửa mở theo một nét bút của bạn, và mọi lời hứa đều được ghi lại. Khi Tiểu nhị đặt bữa tối lên bàn, bạn lật mãi cuốn sổ để tìm tên một người từng tới thăm chỉ vì muốn gặp mình.",
		},
		heaven: {
			title: "Phá Thiên Đạo", image: "ward",
			text: "Trận nhãn giữ được Cổng trong lúc các vị khách ghi lại điều họ đã chọn. Bảy ngày thử nghiệm trở thành bảy ngày mà họ thực sự đã sống. Khi chữ cuối cùng biến mất, Tiểu nhị bắc thêm một chiếc ghế ngoài hiên. Bạn để cửa mở cho người đến sau tự chọn đường đi.",
		},
	};

	function newRun(legacyMinh = false) {
		return {
			day: 1, phase: "morning", moves: 2, used: [], flags: [], guests: {}, levels: { rooms: 0, ward: 0, medicine: 0 },
			stats: { cultivation: 0, karma: 0, gold: 15, reputation: 0, demon: 0 },
			factions: { order: 0, abyss: 0, fox: 0 }, log: [], trace: [], ending: null,
			income: 0, legacyMinh, aftermath: "Chưởng quầy đang đi vắng. Tiểu nhị đặt sổ trực lên bàn và gửi bạn chìa khóa để trông quán trong bảy ngày.",
			followup: null, guestFiles: {},
		};
	}

	function allies(run) {
		return Object.keys(run.guests).filter((id) => run.guests[id] !== "left");
	}

	function daytime(run) {
		return run.moves === 2 ? "noon" : "afternoon";
	}

	function actionInfo(run, id, { legacyNews = false } = {}) {
		const action = Object.hasOwn(actions, id) ? actions[id] : null;
		if (!action) return null;
		const effect = { ...action.effect };
		if (id === "meal" && run.guests.bai === "kitchen") effect.gold = -1;
		if (id === "rooms" && run.guests.mo === "healer") effect.gold = -2;
		let locked = "";
		if (run.phase !== "prepare") locked = "Thực hiện vào trưa hoặc chiều.";
		else if (!run.moves) locked = "Hôm nay đã hết lượt.";
		else if (run.used.includes(id)) locked = "Đã thực hiện hôm nay.";
		else if (id === "notice" && run.flags.includes("notice")) locked = "Bản sao đã nằm trong Sổ manh mối.";
		else if (id === "notice" && run.day > 5) locked = "Buổi đối chất ba phe đã qua.";
		else if (id === "archive" && run.flags.includes("archiveProof")) locked = "Hồ sơ đã được đối chiếu.";
		else if (id === "archive" && run.day === 1) locked = "Tiểu nhị mở Tàng thư các từ ngày 2.";
		else if (id === "archive" && !["notice", "records", "swordEvidence"].some((flag) => run.flags.includes(flag))) locked = "Cần bản sao lệnh truy nã, ghi chép từ Mật thất hoặc lời Liễu Như Yên.";
		else if (id === "archive" && run.day > 5) locked = "Buổi đối chất ba phe đã qua.";
		else if (id === "tea" && daytime(run) !== "afternoon") locked = "Mời khách uống trà vào buổi chiều.";
		else if (id === "tea" && !allies(run).length) locked = "Cần có khách đang ở lại quán.";
		else if (id === "tea" && run.flags.includes("guestTrust")) locked = "Khách đã thống nhất lời chứng bên bàn trà.";
		else if (id === "tea" && run.day > 5) locked = "Buổi đối chất ba phe đã qua.";
		else if (id === "alchemy" && daytime(run) !== "noon") locked = "Luyện đan vào buổi trưa.";
		else if (id === "alchemy" && !run.flags.includes("medicineRecipe")) locked = "Cần học phương thuốc khi nói chuyện với Mộ Yên Nhiên.";
		else if (Object.entries(action.max ?? {}).some(([key, max]) => run.levels[key] >= max)) locked = id === "alchemy" ? "Tủ thuốc đã có đủ 2 viên." : "Đã đạt cấp tối đa.";
		else if (id === "ward" && run.levels.ward === 2 && run.stats.cultivation < 3) locked = "Cần Tu vi từ 3 để gia cố lên cấp 3.";
		else if (run.stats.gold + (effect.gold ?? 0) < 0) locked = "Chưa đủ linh thạch.";
		if (id === "news") {
			const report = legacyNews ? actions.notice.report : "Đã ghi tin ngày " + run.day + ". " + eventFor(run).news;
			return { ...action, effect, flags: legacyNews ? actions.notice.flags : [], report, locked };
		}
		return { ...action, effect, locked };
	}

	function conversationInfo(run, id) {
		if (!Object.hasOwn(conversations, id) || !allies(run).includes(id)) return null;
		const flag = "talked:" + id;
		const conversation = conversations[id];
		let locked = "";
		if (run.phase !== "prepare" || daytime(run) !== "afternoon") locked = "Nói chuyện riêng vào buổi chiều.";
		else if (!run.moves) locked = "Hôm nay đã hết lượt.";
		else if (run.flags.includes(flag)) locked = "Bạn đã nghe câu chuyện này.";
		return { ...conversation, flags: [...(conversation.flags ?? []), flag], locked };
	}

	function choiceInfo(run, index) {
		const option = eventFor(run)?.options[index];
		if (!option) return null;
		let locked = option.need && !option.need(run) ? option.locked : "";
		if (run.stats.gold + (option.effect?.gold ?? 0) < 0) locked ||= "Chưa đủ linh thạch.";
		return { ...option, locked };
	}

	function statDelta(run, name, delta) {
		return Math.max(name === "karma" ? -20 : 0, run.stats[name] + delta) - run.stats[name];
	}

	function apply(run, source) {
		const statsDelta = source.effect ?? {};
		for (const [name, delta] of Object.entries(statsDelta)) {
			run.stats[name] += statDelta(run, name, delta);
		}
		for (const [name, delta] of Object.entries(source.faction ?? {})) run.factions[name] += delta;
		for (const [name, delta] of Object.entries(source.levels ?? {})) run.levels[name] += delta;
		run.flags = [...new Set([...run.flags, ...(source.flags ?? [])])];
		Object.assign(run.guests, source.guests ?? {});
		run.log.push({ day: run.day, text: source.report });
	}

	function step(run, command, options) {
		if (typeof command !== "string" || run.ending) return null;
		const next = structuredClone(run);
		if (command === "prepare" && run.phase === "morning") {
			next.phase = "prepare";
		} else if (command === "afternoon" && run.phase === "prepare" && daytime(run) === "noon") {
			next.moves -= 1;
		} else if (command === "night" && run.phase === "prepare") {
			next.phase = "night";
		} else if (command === "dawn" && run.phase === "aftermath") {
			next.day += 1;
			next.phase = "morning";
			next.income = 2 + next.levels.rooms + Math.min(allies(next).length, 3);
			next.stats.gold += next.income;
			next.moves = 2;
			next.used = [];
			next.followup = null;
		} else if (command.startsWith("action:")) {
			const id = command.slice(7);
			const action = actionInfo(run, id, options);
			if (!action || action.locked) return null;
			apply(next, action);
			next.used.push(id);
			next.moves -= 1;
		} else if (command.startsWith("talk:")) {
			const conversation = conversationInfo(run, command.slice(5));
			if (!conversation || conversation.locked) return null;
			apply(next, conversation);
			next.used.push(command);
			next.moves -= 1;
		} else if (command.startsWith("choose:") && run.phase === "night") {
			const index = Number(command.slice(7));
			if (!Number.isInteger(index) || String(index) !== command.slice(7)) return null;
			const choice = choiceInfo(run, index);
			if (!choice || choice.locked) return null;
			apply(next, choice);
			next.aftermath = choice.report;
			if (choice.ending) {
				next.ending = choice.ending;
				next.phase = "ending";
			} else {
				const person = eventFor(run).person ?? null;
				const followup = { day: run.day, index, person, choice: choice.label };
				next.phase = "aftermath";
				next.followup = followup;
				if (person) next.guestFiles[person] = followup;
			}
		} else {
			return null;
		}
		next.trace.push(command);
		return next;
	}

	function replay(commands, { legacyMinh = false, legacyDawn = false, legacyNewsThrough = 0 } = {}) {
		const maxCommands = (nights.length - 1) * 6 + 5;
		if (!Array.isArray(commands) || commands.length > maxCommands) return null;
		let run = newRun(legacyMinh);
		for (const [index, command] of commands.entries()) {
			run = step(run, command, { legacyNews: index < legacyNewsThrough });
			if (!run) return null;
			if (legacyDawn && run.phase === "aftermath") run = step(run, "dawn");
		}
		return run;
	}

	return { stats, factions, people, status, floors, eventFor, endings, newRun, step, replay, allies, daytime, actionInfo, conversationInfo, choiceInfo, statDelta };
})();
