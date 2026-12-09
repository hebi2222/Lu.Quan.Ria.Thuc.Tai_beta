"use strict";

globalThis.TuTienAftermath = (() => {
	const scene = (title, paragraphs, discovery) => ({ title, paragraphs, discovery });

	const biographies = {
		lien: {
			origin: "Kiếm tu của một kiếm phái Chính Đạo",
			history: "Liễu Như Yên đã dành nhiều năm ngoài biên giới để hộ tống người qua núi. Nàng tìm đến lữ quán trong đêm chính kiếm phái của mình phát lệnh truy nã.",
		},
		mo: {
			origin: "Y sư từng học ở Ma môn",
			history: "Mộ Yên Nhiên theo một đoàn thầy thuốc qua biên giới Ma vực. Nàng mang theo túi dược cũ, một quyển phương thuốc và hai giấy thông hành ghi hai tên khác nhau.",
		},
		bai: {
			origin: "Hồ yêu nhỏ lớn lên gần cánh đồng linh mễ",
			history: "Tiểu Bạch chỉ nhớ từng ngủ trong căn bếp nhìn ra đồng. Sau khi dấu phong ấn hiện lên, em đi tìm một nơi còn biết gọi mình bằng tên.",
		},
		minh: {
			origin: "Lập trình viên từ hiện đại giới",
			history: "Minh Hiếu từng viết một chương trình mô phỏng nhân quả. Khi một đường đi trong chương trình vẫn hiện sau khi đã bị xóa, cậu lần theo nó đến một khe sáng dẫn vào lữ quán.",
		},
		hebi: {
			origin: "Người khách đi qua Cổng Rìa Thực Tại",
			history: "Hebi tự xưng tên trước mặt Tiểu nhị và biết cách giữ ổn định chiếc chìa khóa cũ. Trong sổ trực chỉ có lời khai tối hôm đó. Mối liên hệ giữa vị khách và chưởng quầy vẫn là ẩn số.",
		},
	};

	const byGuest = {
		lien: [
			scene("Một ngọn đèn sau rèm", [
				"Tiểu nhị đưa Liễu Như Yên lên phòng cuối hành lang rồi kéo rèm. Khi người mang lệnh truy nã ghé sảnh, trong quán chỉ còn nghe tiếng nước sôi.",
				"Đợi họ đi khuất, Liễu Như Yên đặt thẻ trưởng môn cạnh bát thuốc. “Lúc lên đường, ta vẫn mang theo nó. Đến hôm nay mới biết có người đã dùng một con dấu khác để viết tên ta vào sổ truy nã.”",
			], "Liễu Như Yên tự nhận là trưởng môn. Nàng mang thẻ của mình để đối chiếu khi kiếm phái quay lại."),
			scene("Con dấu có vết mẻ", [
				"Trước mặt Tiểu nhị, Liễu Như Yên ấn con dấu lên một góc giấy. Dấu của nàng có một vết mẻ ở cạnh dưới. Dấu trên tờ truy nã còn nguyên.",
				"Nàng cài lại kiếm rồi tự mang ghế xuống cửa. Khi trời còn tối, người đầu tiên đứng gác cho quán đã có mặt.",
			], "Liễu Như Yên là trưởng môn bị người trong phái truy đuổi. Nàng giao mẫu dấu thật và nhận vai trò hộ vệ."),
			scene("Chiếc ghế trống bên cửa", [
				"Khi người của kiếm phái tới, Liễu Như Yên gấp dải vải trắng, đặt lên tựa ghế rồi bước ra hiên. Người đưa tin đặt sáu linh thạch xuống quầy theo đúng lời hẹn.",
				"Tiểu nhị đếm tiền, ghi giờ khách rời đi và giữ lại dải vải. Một góc vải có thêu hiệu trưởng môn, trùng với tên người bị liệt vào sổ truy nã.",
			], "Kiếm phái đã đưa nàng đi. Hiệu thêu trên dải vải gợi ý thân phận trưởng môn. Tiểu nhị ghi lại dấu vết để lần sau đối chiếu."),
		],
		mo: [
			scene("Túi thuốc treo ở bếp", [
				"Mộ Yên Nhiên mở túi thuốc ngay dưới đèn. Nàng sắp từng gói lên bàn theo công dụng rồi nhờ Tiểu nhị giữ riêng phần thuốc dùng cho khách qua đêm.",
				"Khi bạn hỏi về hai cái tên trên giấy thông hành, nàng đưa cho quán tờ mang tên do mình chọn. Còn tờ có dấu Ma môn được cất vào đáy túi.",
			], "Mộ Yên Nhiên nhận làm y sư và chia dược liệu với quán. Nàng xác nhận từng được Ma môn đào tạo."),
			scene("Hai bản khế ước", [
				"Khi nét ký cuối khô, dấu trên bàn lóe sáng rồi phản chiếu xuống tầng hầm. Mộ Yên Nhiên đọc lại dòng ghi quyền đi qua Cổng trước khi trao túi linh thạch.",
				"Nàng giữ một bản khế ước trong túi thuốc và đặt bản thứ hai vào tay Tiểu nhị. “Từ đêm nay, người đến đòi nợ có thể gõ cửa bằng tên của ta.”",
			], "Khế ước của nàng mang ấn Ma vực. Sổ trực đã ghi ai đang giữ từng bản giao kèo."),
			scene("Đường mòn cửa sau", [
				"Tiểu nhị đưa Mộ Yên Nhiên qua cửa sau với một đèn nhỏ. Tới ngã rẽ, nàng tháo nhãn trên lọ thuốc rồi nhờ trao lại cho vị khách kế tiếp.",
				"Khi bóng nàng khuất, Tiểu nhị quay về sảnh. Cuốn sổ chỉ ghi tên nàng tự xưng và giờ cửa sau mở.",
			], "Mộ Yên Nhiên đã rời quán. Một số chi tiết về thân phận của nàng chỉ còn nằm trong lời kể và giấy thông hành."),
		],
		bai: [
			scene("Bếp có thêm một người", [
				"Tiểu Bạch múc cháo vào hai bát rồi đặt bát thứ hai ở bậc cửa. Khi ánh hồ hỏa hiện lên, em giữ hai tay quanh thành bát cho tới khi lửa dịu lại.",
				"“Em nhớ người ở nhà cũng để một bát cho khách đến muộn.” Tiểu nhị kéo ghế thấp tới cạnh bếp và giao cho em trông nồi cháo.",
			], "Tiểu Bạch ở lại phụ bếp. Em nhớ căn bếp cũ từng để phần thức ăn cho những người về muộn."),
			scene("Một chỗ ngủ gần cầu thang", [
				"Tiểu nhị trải một tấm chăn ở gian gần bếp. Tiểu Bạch mang bát của mình theo, đặt dưới gầm giường rồi mới chịu nằm xuống.",
				"Trước khi ngủ, em nhìn ngọn đèn ngoài cửa và nhắc đến cánh đồng linh mễ. Tiểu nhị ghi tên cánh đồng để mai hỏi người từ Yêu giới.",
			], "Tiểu Bạch ở lại dưỡng sức. Tên cánh đồng là manh mối em nhớ rõ nhất về nơi từng sống."),
			scene("Dấu chân ngoài hiên", [
				"Dấu phong ấn sáng lên và hồ hỏa chạy dọc đến Trận nhãn. Khi ánh lửa tắt, một chiếc bát đã nguội còn nằm dưới bàn.",
				"Tiểu nhị cầm đèn đi ra hiên. Dấu chân nhỏ dẫn về bờ ruộng rồi mất hút trong sương.",
			], "Tiểu Bạch rời quán sau khi phong ấn được mở. Sổ giữ tên em và hướng đi cuối cùng."),
		],
		minh: [
			scene("Bản sao ở lại", [
				"Minh Hiếu đặt laptop cạnh đèn dầu và vẽ lại nét trận văn đang chuyển động. Bản đồ đầu tiên cho thấy lữ quán biến mất vào đêm thứ bảy, dù trong sổ còn khách ở lại.",
				"Cậu lưu bản sao rồi nhờ Tiểu nhị ghi thêm thời điểm đo được. Hai người quyết định để một bản ở tầng hầm, một bản ngay tại quầy.",
			], "Minh Hiếu ở lại làm quân sư. Dữ liệu cậu mang theo đã ghi được một lần lữ quán biến mất khỏi giới đồ."),
			scene("Đường về bên kia ánh sáng", [
				"Tiểu nhị đưa Minh Hiếu xuống bậc cuối. Cậu thử gõ ba nhịp vào vách và nhận lại đúng ba nhịp từ phía bên kia.",
				"Trước khi bước qua, cậu gửi một bản đồ tay cho quán. Ở góc bản đồ, cậu đánh dấu chỗ đầu tiên mình trông thấy đèn.",
			], "Minh Hiếu đi tìm đường về hiện đại giới. Bản đồ còn lại ghi hướng cậu đã tới quán."),
			scene("Vệt sáng tắt trên quầy", [
				"Người của sứ giả tới lấy thiết bị khi đèn ngoài hiên vừa hạ thấp. Minh Hiếu đứng nhìn cho tới khi họ đi qua khúc quanh.",
				"Cậu xin một tờ giấy, vẽ lại một nét trận văn rồi rời quán. Tiểu nhị kẹp tờ giấy vào trang đã ghi giờ giao thiết bị.",
			], "Minh Hiếu đã rời lữ quán. Tờ phác trận văn là phần dữ liệu còn lại ở quán."),
		],
		hebi: [
			scene("Nét mực còn giữ được", [
				"Hebi đặt chìa khóa lên mép trang. Dưới ánh trận văn, vài cái tên hiện lại ở phần giấy đã bị cạo.",
				"Tiểu nhị chép được những cái tên ấy trước khi chìa khóa được nhấc lên. Lúc nhìn lại bục đá, chỉ còn thấy ánh sáng từ bên kia Cổng.",
			], "Hebi chỉ cách đọc lớp chữ mờ rồi rời đi cùng chìa khóa."),
			scene("Lá thư nằm lại trong sổ", [
				"Tiểu nhị gấp lá thư và kẹp vào cuốn sổ trực. Hebi thử ổ khóa một lần nữa rồi đặt đèn sát bậc thang để dẫn bạn về.",
				"Chuông trên gác khẽ rung. Tiểu nhị quay lại vừa kịp thấy cửa tầng hầm khép lại.",
			], "Hebi đã rời quán. Cuốn sổ giữ lại lá thư và giờ chiếc chìa khóa xuất hiện."),
			scene("Ấn ký cạnh chiếc chìa khóa", [
				"Khế ước ép xuống mặt đá. Hebi rút chìa khóa ra trước khi dấu mực lan đến nó. Tiểu nhị ghi giờ và vị trí từng nét vừa hiện.",
				"Tới khi dấu khế ước ổn định, vị khách và chiếc chìa khóa đã sang bên kia Cổng.",
			], "Hebi đã rời quán. Tiểu nhị ghi lại quan hệ giữa chiếc chìa khóa và dấu khế ước để theo dõi."),
			scene("Dòng chữ ở mặt sau", [
				"Bản sao trận văn giúp bạn đọc phần nét bút đứt. Hebi nghiêng chìa khóa để giữ đèn rọi đúng mặt sau tờ thư.",
				"Khi Tiểu nhị chép xong dòng cuối, vị khách gõ lên thành Cổng rồi bước qua. Dưới sổ trực vẫn còn mảnh giấy đã làm sáng trở lại dòng chữ.",
			], "Hebi đã giúp đọc một dấu vết cũ rồi rời đi. Bản sao và lá thư được lưu cùng nhau."),
			scene("Chìa khóa nằm lại trên quầy", [
				"Hebi trao chìa khóa cho Tiểu nhị và chỉ vị trí giữ đèn. Khi Cổng rung, cả hai chờ cho vệt sáng trở về đúng nét mới buông tay.",
				"Vị khách xin đợi ở chân cầu thang cho tới đêm cuối. Tiểu nhị để riêng một đèn thấp bên cạnh chỗ trực.",
			], "Hebi đồng ý giúp giữ Cổng và gửi chìa khóa cũ cho Tiểu nhị. Thân phận chưởng quầy vẫn để ngỏ."),
		],
	};

	const byDay = {
		4: [
			scene("Sơ đồ bên sổ trực", ["Tiểu nhị kẹp bản chép dưới chặn giấy. Vệt sáng trong nét mực vẫn nhích từng chút về phía Cổng."]),
			scene("Đèn gác dưới cầu thang", ["Cánh cửa đá được niêm lại. Tiểu nhị đặt đèn ở chiếu nghỉ và thức đến lúc tiếng động im hẳn."]),
			scene("Một bản chép đổi tay", ["Sứ giả đem sơ đồ rời quán. Trước khi đi, người ấy dùng ngón tay miết đúng chỗ vệt sáng còn đang dịch chuyển."]),
		],
		5: [
			scene("Ba lệnh chờ ngoài hiên", ["Các đại diện đọc bằng chứng lần lượt. Đến khi rời sảnh, họ chỉ mang theo bản sao. Chìa khóa phòng vẫn nằm trong tay Tiểu nhị."]),
			scene("Khách tự trả lời", ["Tiểu nhị đặt một chiếc ghế trước quầy cho từng người. Khi khách cuối cùng nói xong, ba phong thư được gấp lại nhưng cửa phòng vẫn mở."]),
			scene("Dấu mực nóng", ["Ấn của Ma vực in đậm trên hợp đồng. Từ sảnh nhìn xuống, Tiểu nhị thấy một vệt sáng mới bám vào mép cầu thang."]),
			scene("Lời rút lệnh được ghi lại", ["Đại diện Chính Đạo Minh ký trước các chủ quán khác. Tiểu nhị đọc to lời rút lệnh rồi chép nó vào sổ trực."]),
			scene("Một người gác cùng quán", ["Đại diện Yêu giới đặt ghế ngoài cửa. Người ấy ở đó tới sáng, trả lời từng tiếng gõ để khách bên trong ngủ yên."]),
			scene("Lời khai sau chén thuốc", ["Người đưa thư tỉnh lại đủ lâu để kể ai trao lệnh. Tiểu nhị ghi lời khai trước mặt ba phe và cất chiếc lọ đan trống vào tủ."]),
			scene("Dấu thật trước ba phe", ["Liễu Như Yên tự mở cửa sảnh. Nàng đặt thẻ trưởng môn cạnh lệnh truy nã để cả ba đại diện nhìn thấy vết mẻ. Người Chính Đạo Minh nhận mang lệnh về xác minh và để nàng tiếp tục trực quán."]),
			scene("Hai ngày ghi trên một tờ lệnh", ["Tiểu nhị mở quyển mục lục từ Tàng thư các. Mục ghi ngày nhận lệnh nằm trước ngày xảy ra vụ việc. Ba đại diện chép lại hai dòng ấy rồi cùng ký vào trang nhận bản sao."]),
			scene("Từ bàn trà ra trước cửa", ["Những vị khách tự xếp ghế thành vòng như buổi chiều ở Trà thất. Mỗi người kể lý do mình tới quán. Khi ghế cuối cùng trống, cả ba phe đồng ý để họ tự giữ chìa khóa phòng."]),
		],
		6: [
			scene("Mực mới trên trang cũ", ["Tiểu nhị đọc từng cái tên vừa hiện dưới trận văn. Đến tên cuối cùng, ánh sáng đã nhạt đi. Trang chép được đem lên sảnh trước khi mực khô."]),
			scene("Cửa sau còn mở", ["Các vị khách thử từng lối thoát. Tiểu nhị kê một viên đá chặn cửa sau rồi treo đèn ở nơi ai cũng có thể nhận ra."]),
			scene("Dấu khế ước ở lại", ["Khế ước khép lên mép Cổng. Tiểu nhị phải chuyển đèn lên phía trên để vệt mực dưới chân cầu thang ngừng lan rộng."]),
			scene("Hai tờ giấy trùng nét", ["Đặt bản sao cạnh lá thư, bạn tìm ra hàng chữ từng bị xóa. Tiểu nhị đọc lại cho mọi người nghe rồi ép cả hai tờ vào sổ."]),
		],
	};

	const roomsByGuest = {
		lien: ["guest", "lobby", "lobby"],
		mo: ["hall", "lobby", "hall"],
		bai: ["hall", "guest", "hall"],
	};

	function storyFor(record) {
		const entries = record.person ? byGuest[record.person] : byDay[record.day];
		return { ...entries[record.index], artwork: roomsByGuest[record.person]?.[record.index] };
	}

	const farewells = {
		lien: [
			"Liễu Như Yên gửi lại thẻ trưởng môn rồi đi tìm người đã ký lệnh. Lần này nàng mang theo tên của những người sẵn lòng làm chứng.",
			"Liễu Như Yên treo thanh kiếm cạnh cửa quán. Người nhận ca gác sau nàng tìm thấy một bản sao con dấu và lời nhắn phải kiểm tra cho kỹ.",
			"Một lá thư từ kiếm phái báo lệnh truy nã đã được xét lại. Tiểu nhị đặt thư lên chiếc ghế Liễu Như Yên từng ngồi, bên cạnh dải vải nàng bỏ lại.",
		],
		mo: [
			"Mộ Yên Nhiên để lại túi dược và tự viết tên mình trên nhãn. Từ hôm ấy ai cần thuốc có thể gọi nàng bằng tên trên túi.",
			"Mộ Yên Nhiên đánh dấu các điều khoản còn hiệu lực trên bản khế ước. Nàng giao bản sao cho quán để mọi người biết mình đã hứa điều gì.",
			"Mộ Yên Nhiên gửi qua cửa sau một lọ thuốc mang tên thật. Lần này trên giấy gói còn ghi đường tới nơi nàng đang chữa bệnh.",
		],
		bai: [
			"Tiểu Bạch đặt một bát cháo ở bậc cửa cho người đến muộn. Em đã nhớ đường về bờ ruộng và hứa mỗi mùa sẽ quay lại trông bếp một hôm.",
			"Tiểu Bạch tự chọn giữ chiếc giường gần cầu thang thêm một đêm. Em để tên mình và tên cánh đồng trong sổ để ngày mai còn có thể đọc lại.",
			"Một người từ Yêu giới nhặt được chiếc bát bên bờ ruộng và mang đến quán. Tiểu nhị ghi nơi tìm thấy nó. Chiếc ghế thấp vẫn chờ Tiểu Bạch.",
		],
		minh: [
			"Minh Hiếu để một bản vẽ Cổng ngay quầy. Ở góc bản vẽ, cậu ghi chú giờ lữ quán vẫn còn đèn, ngoài mọi dự đoán ban đầu.",
			"Từ phía hiện đại vọng lại ba tiếng gõ ngắn. Trên bản đồ Minh Hiếu để lại, Tiểu nhị đánh dấu đó là lời báo đã về đến nơi.",
			"Một tờ phác trận văn mới xuất hiện dưới đèn. Tiểu nhị cất nó cạnh bản cũ Minh Hiếu để lại, để dành cho ngày cậu ghé lại.",
		],
		hebi: [
			"Tiểu nhị đóng một dấu nhỏ bên các tên Hebi từng giúp đọc. Trên chỗ để chìa khóa của chưởng quầy vẫn còn một lớp bụi mỏng.",
			"Trang thư Hebi nhìn thấy được chép lại vào sổ trực. Ở cuối trang, Tiểu nhị ghi giờ vị khách sang bên kia Cổng.",
			"Tới rạng sáng, dấu khế ước đã thôi lan. Tiểu nhị ghi lại vị trí chiếc chìa khóa Hebi đã rút khỏi mặt đá.",
			"Tiểu nhị cất bản sao trận văn cùng bức thư. Dưới ánh đèn, dòng chữ Hebi từng giúp soi vẫn còn đọc được.",
			"Hebi kiểm tra ổ khóa lần cuối rồi trao chìa khóa cho Tiểu nhị. Chỗ trống dành cho chữ ký chưởng quầy trong sổ trực vẫn được để nguyên.",
		],
	};

	function endingSummary(run, ending) {
		const summary = run.flags.includes("safePassage")
			? "Trận nhãn giữ Cổng đứng yên tới rạng sáng. Mỗi vị khách được tự chọn đi qua hay ở lại. Khi người cuối cùng đã chọn xong, bạn đóng Cổng và đưa lữ quán về chân núi. Tiểu nhị đặt lại chìa khóa của chưởng quầy trên quầy."
			: ending.text;
		const resolution = run.flags.includes("lienTestimony")
			? " Sáng hôm sau, kiếm phái gửi về biên nhận đã thu hồi lệnh truy nã mang dấu giả."
			: "";
		return summary + resolution;
	}

	function guestFarewells(run) {
		return Object.values(run.guestFiles).map(({ person, index }) => ({
			person,
			text: farewells[person][index],
		}));
	}

	return { biographies, storyFor, endingSummary, guestFarewells };
})();
