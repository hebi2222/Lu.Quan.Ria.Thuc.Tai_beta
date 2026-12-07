"use strict";

// Choices carry forward evidence and promises. Each branch rejoins the story
// at the bell, where the things you learned can open a different way out.
globalThis.InnStory = (() => {
	const items = {
		thread: ["Chỉ đỏ của Liên", "Liên đã buộc nó vào tay em gái để hai người nhận ra nhau trong sương."],
		token: ["Thẻ đò khắc hai vạch", "Một chuyến đò từng chở hai chị em. Hai vạch vẫn còn nguyên."],
		mirror: ["Mảnh giấy than", "Dấu in mặt sau còn giữ nét chữ của người đã bị gạch tên."],
		testimony: ["Lời chứng của bà Túc", "Bà Túc nhớ người ấy đã ký tên bằng tay trái."],
		lamp: ["Đèn giấy của Sương", "Sương gấp nó theo mẫu bà ngoại dạy. Lòng đèn còn trống."],
		wick: ["Bấc đèn cuối hành lang", "Bấc từng soi đường cho người đầu tiên tìm thấy quán."],
	};

	const scenes = {
		threshold: {
			chapter: 1, art: "inn", place: "Bậc cửa", title: "Người khách thứ tư",
			text: [
				"Mưa ngừng giữa chừng. Từng giọt đứng yên ngoài hiên, như thể có ai vừa nhấc kim ra khỏi mặt đồng hồ.",
				"Trên quầy, Diệp Tĩnh tìm thấy một phong thư đề tên mình. Trong thư chỉ có một hàng chữ. “Trước tiếng chuông cuối, hãy quyết định ký ức nào được qua cửa.”",
				"Có tiếng gõ từ người đàn bà áo mưa ngoài hiên. Sau lưng cô, một đứa trẻ ôm khung đèn giấy đã tắt.",
			],
			choices: [
				{ text: "Mời người đàn bà vào trú mưa", detail: "Nghe vị khách đầu tiên kể chuyện.", to: "lien" },
				{ text: "Đọc dòng tên viết sẵn trong sổ", detail: "Tìm xem lá thư thật sự gọi ai.", to: "written" },
				{ text: "Ra hiên gặp đứa trẻ cầm đèn", detail: "Rời quầy trước khi có ai được ghi tên.", to: "suong" },
			],
		},
		lien: {
			chapter: 1, art: "interior", place: "Quầy đón khách", title: "Nút thắt tay trái",
			text: [
				"Người đàn bà tên Liên. Cô hong tay trên một chén trà và để lại hai giọt nước trên bàn. Một giọt trượt xuống sàn. Giọt kia chảy ngược vào tay áo.",
				"“Tôi nhớ có người đi cùng mình trên chuyến đò. Sổ ở đây ghi chỉ có một khách. Nếu sổ đúng, tại sao tôi vẫn buộc hai cái nút?”",
				"Liên đặt sợi chỉ đỏ lên mặt bàn. Hai nút thắt cách nhau đúng một ngón tay.",
			],
			choices: [
				{ text: "Nhận sợi chỉ và hứa tìm người thứ hai", detail: "Một lời hứa với Liên.", to: "lien-after", gain: ["thread"], set: ["promisedLien"] },
				{ text: "Giữ cho Liên một chỗ ngồi bên bếp", detail: "Cho cô một chỗ đợi mà không hỏi thêm.", to: "lien-after", set: ["shelteredLien"] },
				{ text: "Ghi Liên là khách duy nhất", detail: "Giữ lời khai khớp với sổ.", to: "lien-after", set: ["countedOne"] },
			],
		},
		"lien-after": {
			chapter: 1, art: "interior", place: "Quầy đón khách", title: "Một chiếc chén thừa",
			text: [
				"Liên đứng dậy. Cô vẫn đặt chén thứ hai cạnh chén đã uống cạn, rồi xoay quai của cả hai về cùng một phía.",
			],
			variants: [
				{ with: "promisedLien", text: "“Nếu gặp em ấy, anh cứ đưa sợi chỉ. Em tôi sẽ biết đầu nào phải cầm.”" },
				{ with: "shelteredLien", text: "“Tôi ngồi đây được. Anh để cửa hé một chút, phòng khi có ai tìm tôi.”" },
				{ with: "countedOne", text: "Liên đọc dòng vừa ghi, khép sổ lại và đẩy nó về phía anh. “Vậy tôi sẽ đợi ở chỗ sổ không nhìn thấy.”" },
			],
			choices: [{ text: "Đi theo tiếng nước dưới sàn", to: "fork" }],
		},
		written: {
			chapter: 1, art: "interior", place: "Quầy đón khách", title: "Dấu bút ở mặt sau",
			text: [
				"Sổ trực đêm mở đúng trang hôm nay. Một người đã viết tên rồi cạo đi, nhưng nét bút ép xuống tờ giấy than ở dưới.",
				"Diệp Tĩnh chợt nhớ nét gạch ấy. Chính tay anh đã dùng nó để gạch số tiền khách nợ, vào một ngày anh chưa từng sống.",
				"Một người phía sau vách gọi vọng. “Muốn biết cái tên đó, đem tờ giấy tới gặp người đã nhìn thấy lúc ký.”",
			],
			choices: [
				{ text: "Gỡ tờ giấy than ra khỏi gáy sổ", detail: "Giữ dấu mực trước khi nó phai.", to: "ink-after", gain: ["mirror"] },
				{ text: "Chép lại dòng nợ đã gạch", detail: "Giữ món nợ trong hồ sơ.", to: "ink-after", set: ["keptDebt"] },
				{ text: "Để trang ấy mở cho khách tự đọc", detail: "Cho người bị ghi tên cơ hội lên tiếng.", to: "ink-after", set: ["openedBook"] },
			],
		},
		"ink-after": {
			chapter: 1, art: "interior", place: "Quầy đón khách", title: "Ô để trống",
			text: [
				"Dưới cột tiền phòng có thêm một ô vừa hiện lên. Ai đó đã ghi “đã trả đủ”, để trống phần cách thanh toán.",
				"Ngoài sân, ba ngọn đèn lần lượt sáng. Một ở bến đò, một sau vách, một trên hành lang dẫn lên gác.",
			],
			variants: [
				{ with: "keptDebt", text: "Bản anh vừa chép hiện một nét mực mới bên lề. Có người đang cộng dồn khoản nợ ấy vào tên anh." },
				{ with: "openedBook", text: "Có tiếng giấy sột soạt sau lưng. Khi anh ngoảnh lại, người vừa đọc đã đặt một chén trà lên trang sổ để gió khỏi lật." },
			],
			choices: [{ text: "Rời quầy và chọn một ngọn đèn", to: "fork" }],
		},
		suong: {
			chapter: 1, art: "inn", place: "Mái hiên", title: "Người đứng ngoài ánh sáng",
			text: [
				"Đứa trẻ bảo tên mình là Sương. Đêm nào nó cũng gấp một chiếc đèn theo trí nhớ, rồi đi dọc bờ nước tìm người đã dạy mình gấp.",
				"Sương nhớ bàn tay bà có một vết mực ở ngón cái. Nó không nhớ mặt bà. Mỗi lần soi đèn vào sương, nó chỉ thấy chính mình ở bên kia.",
				"Chiếc đèn móp nhẹ ở một góc. Sương mất cả buổi chiều mới gấp xong góc ấy.",
			],
			choices: [
				{ text: "Xin mượn đèn và cho Sương giữ chìa khóa hiên", detail: "Giữ hộ chiếc đèn của Sương.", to: "lamp-after", gain: ["lamp"], set: ["trustedSuong"] },
				{ text: "Dẫn Sương vào chỗ có lửa", detail: "Để chiếc đèn ở lại với người đã gấp nó.", to: "lamp-after", set: ["warmedSuong"] },
				{ text: "Hỏi Sương điều gì đáng nhớ về bà", detail: "Để Sương kể lại bằng lời của mình.", to: "lamp-after", set: ["heardSuong"] },
			],
		},
		"lamp-after": {
			chapter: 1, art: "inn", place: "Mái hiên", title: "Một đường gấp",
			text: [
				"Sương kéo một sợi chỉ từ góc đèn, cuộn lại vào lòng bàn tay.",
				"“Chỗ nào cũng có lửa,” nó nói. “Bấc cũ mới biết phải soi về phía ai.”",
			],
			variants: [
				{ with: "trustedSuong", text: "Sương tra thử chìa khóa. Cánh cửa bật mở để đón anh, rồi nó nghiêm trang nhận đứng trực cho tới sáng." },
				{ with: "warmedSuong", text: "Sương hong chiếc đèn bên bếp. Nó đẩy thêm một khúc củi vào, nhờ anh để lửa cháy cho người đến sau." },
				{ with: "heardSuong", text: "Sương kể bà hay đếm số bước từ bếp đến cửa. Đến bước thứ tư bà luôn dừng lại, dù chẳng có ai gọi." },
			],
			choices: [{ text: "Theo lối đá tới ngã rẽ", to: "fork" }],
		},
		fork: {
			chapter: 2, art: "inn", place: "Lối sau lữ quán", title: "Ba ngọn đèn",
			text: [
				"Tiếng chuông thứ hai nổi lên dưới lòng nước. Ba cánh cửa mở đồng thời, rồi ngọn lửa trên mỗi bậc bắt đầu thấp xuống.",
				"Từ bến, người lái đò gọi chuyến cuối. Sau vách, bà Túc dọn sổ. Trên hành lang, có tiếng ai bóc từng tờ giấy bọc đèn.",
				"Anh chỉ kịp đến một nơi trước khi cầu thang lên gác chuông mở cửa.",
			],
			choices: [
				{ text: "Xuống bến đò", detail: "Tìm dấu vết của những người từng qua nước.", to: "ferry" },
				{ text: "Vào phòng chép sổ", detail: "Hỏi người biết khoản nợ đầu tiên.", to: "scribe" },
				{ text: "Men theo hành lang đèn giấy", detail: "Tìm ngọn đèn cháy bằng ký ức.", to: "gallery" },
			],
		},
		ferry: {
			chapter: 2, art: "pier", place: "Bến Nước Ngược", title: "Hai chỗ trên đò",
			text: [
				"Người lái đò cột mái chèo vào cọc. Trên ván ghế, hai vết lõm nằm sát nhau. Một vết còn đọng nước, vết kia đã mọc rêu.",
				"Ông đặt một tấm thẻ gỗ lên mạn thuyền. “Tôi còn nhớ cháu gái ấy. Phần của cháu đã trả rồi. Chỉ có người trên bờ quên quay đầu lại.”",
			],
			choices: [
				{ text: "Đặt chỉ đỏ qua hai vạch trên thẻ", detail: "Cho người lái đò thấy hai nút thắt của Liên.", need: ["thread"], to: "ferry-proof", gain: ["token"] },
				{ text: "Giữ lại một chỗ trống trên đò", detail: "Để chuyến cuối đợi người chưa có mặt.", to: "ferry-empty", set: ["savedSeat"] },
				{ text: "Hỏi giá để tự mình về nhà", detail: "Mua quyền đi một mình.", to: "ferry-empty", set: ["paidFerry"] },
			],
		},
		"ferry-proof": {
			chapter: 2, art: "pier", place: "Bến Nước Ngược", title: "Mặt bến thứ hai",
			text: [
				"Người lái đò xóa vệt bùn trên thẻ. Hai vạch khắc vừa đủ để sợi chỉ nằm yên. Ông trả thẻ vào tay Diệp Tĩnh rồi chống sào chỉ sang bên kia.",
				"Trong nước có bóng một đứa con gái đang chờ. Nó không gọi tên mình. Nó gọi “chị Liên”, rồi lấy tay che miệng vì sợ tiếng gọi bay mất.",
			],
			choices: [{ text: "Cầm thẻ lên gác chuông", to: "bell" }],
		},
		"ferry-empty": {
			chapter: 2, art: "pier", place: "Bến Nước Ngược", title: "Ván đò chưa ráo",
			text: [
				"Người lái đò nhìn con nước. “Khi chuông ngân, nước sẽ chảy đúng chiều. Ai còn muốn ở lại bờ bên này thì phải nói trước lúc đó.”",
			],
			variants: [
				{ with: "savedSeat", text: "Ông đặt chiếc áo mưa khô lên chỗ trống anh vừa giữ." },
				{ with: "paidFerry", text: "Ông gói tiền anh trả trong giấy dầu. “Nếu đổi ý, tôi trả lại. Tiền đi đò cũng phải theo đúng người.”" },
			],
			choices: [{ text: "Quay lên theo sườn đá", to: "bell" }],
		},
		scribe: {
			chapter: 2, art: "interior", place: "Phòng chép sổ", title: "Người ký tay trái",
			text: [
				"Bà Túc thắp đèn, lật sổ bằng ngón cái dính mực. Bà không nhìn Diệp Tĩnh khi hỏi vì sao anh hẹn bà ở đây.",
				"Anh chưa từng viết thư hẹn. Bà lôi dưới khay ra một mẩu giấy: chữ của anh, lời của anh, nét cuối nhòe như vừa được lau bằng nước sông.",
				"“Hôm đó có một người ký bằng tay trái. Đưa tôi dấu mực, tôi sẽ kể hết.”",
			],
			choices: [
				{ text: "Đặt giấy than dưới nét ký của bà", detail: "Để bà nhận lại dấu bút của người đã bị xóa.", need: ["mirror"], to: "scribe-proof", gain: ["testimony"] },
				{ text: "Hỏi bà cách đóng sổ khi trời sáng", detail: "Biết ai sẽ phải giữ những khoản còn lại.", to: "scribe-debt", set: ["askedToClose"] },
				{ text: "Trao bà tờ hẹn và xin tự quyết", detail: "Để lời hẹn kết thúc trước khi nó thành món nợ.", to: "scribe-debt", set: ["releasedTuc"] },
			],
		},
		"scribe-proof": {
			chapter: 2, art: "interior", place: "Phòng chép sổ", title: "Lời chứng viết chậm",
			text: [
				"Bà Túc đưa bàn tay trái ra. Vết chai ở ngón áp út đúng vào chỗ móp của nét bút trên giấy than.",
				"“Đêm đó người ký là tôi. Tôi dùng tên mình để giữ cho khách được trở về. Họ xóa tên tôi khỏi sổ sau khi nhận tiền.”",
				"Bà viết lại lời chứng. Lần này bà ký tên ngay dưới lời mình kể.",
			],
			choices: [{ text: "Mang lời chứng lên gác", to: "bell" }],
		},
		"scribe-debt": {
			chapter: 2, art: "interior", place: "Phòng chép sổ", title: "Chỗ ký dưới cùng",
			text: [
				"Bà Túc đặt một chiếc chặn giấy lên góc đang cong. Trang sổ nằm yên, dù gió từ mặt nước thổi thẳng vào phòng.",
				"“Anh định đóng quán thì mọi khoản dừng lại ở đây. Anh định giữ quán thì nhớ hỏi người sắp đến xem họ muốn được gọi là gì.”",
			],
			variants: [
				{ with: "askedToClose", text: "Bà lấy con dấu khỏi tay anh và ấn lên chính lòng bàn tay mình. “Cái này chỉ để xác nhận chúng ta đã gặp nhau.”" },
				{ with: "releasedTuc", text: "Bà xé đôi tờ hẹn. Một nửa bà giữ, nửa kia bà gấp thành chiếc thuyền đặt ở mép cửa." },
			],
			choices: [{ text: "Lên gác trước khi mực khô", to: "bell" }],
		},
		gallery: {
			chapter: 2, art: "interior", place: "Hành lang đèn giấy", title: "Cái bấc biết đường",
			text: [
				"Cuối hành lang có ba móc đèn. Trên móc thứ tư, một vết đen nhỏ in trên tường. Người giữ gác đã cất chiếc đèn từ rất lâu.",
				"Diệp Tĩnh chạm vào vết đen. Một đầu bấc rơi xuống, mang theo mùi khói bếp và tiếng gọi trẻ con về ăn cơm.",
			],
			choices: [
				{ text: "Đặt bấc vào đèn giấy của Sương", detail: "Thử đường gấp Sương đã để lại.", need: ["lamp"], to: "gallery-proof", gain: ["wick"] },
				{ text: "Thắp đèn cho cả hành lang", detail: "Để những người chưa muốn đi còn nhìn thấy nhau.", to: "gallery-low", set: ["litHall"] },
				{ text: "Lắng nghe tiếng gọi đến hết", detail: "Ghi nhớ một giọng nói đến từ bên kia cửa.", to: "gallery-low", set: ["keptVoice"] },
			],
		},
		"gallery-proof": {
			chapter: 2, art: "interior", place: "Hành lang đèn giấy", title: "Đèn quay về phía bếp",
			text: [
				"Đèn giấy phồng lên ngay khi bấc chạm đáy. Góc móp Sương không gấp được chợt thẳng lại dưới một bàn tay từ phía trong.",
				"Có giọng người già ở sau lớp giấy. “Trước khi đèn tắt, con buộc nó lên gác chuông. Để người đi sau tìm thấy lối mình đã đi.”",
			],
			choices: [{ text: "Che đèn và mang lên gác", to: "bell" }],
		},
		"gallery-low": {
			chapter: 2, art: "interior", place: "Hành lang đèn giấy", title: "Ánh sáng đi trước",
			text: [
				"Ở đầu cầu thang, một vệt sáng nhích lên hết từng bậc. Diệp Tĩnh đặt chân vào đúng nơi vệt sáng vừa đi qua.",
				"Qua cửa sổ, anh thấy đường chân trời đã ngả màu bạc. Cả gian nhà đang đợi một người chạm tay vào chuông.",
			],
			variants: [
				{ with: "litHall", text: "Khi đèn sáng, anh nghe khách tự gọi tên nhau. Vài người đã sống cùng một mái nhà suốt đêm mới biết mình từng quen." },
				{ with: "keptVoice", text: "Tiếng gọi chỉ nhắc một cái tên. Anh nói lại cái tên ấy với từng người đứng ở hành lang, cho tới khi có một người trả lời." },
			],
			choices: [{ text: "Lên gác theo vệt sáng", to: "bell" }],
		},
		bell: {
			chapter: 3, art: "bell", place: "Gác chuông", title: "Tiếng chuông cuối",
			text: [
				"Dưới gác chuông, lữ quán phản chiếu trên mặt nước thành hai căn nhà. Căn phía trên giữ những người anh đã gặp. Từ căn phía dưới, có người đang giơ tay chào.",
				"Trên chuông có khắc rằng thứ được gọi bằng tên sẽ đi tiếp. Thứ còn bỏ lại sẽ thuộc về người gõ chuông.",
				"Trời sắp sáng. Diệp Tĩnh đặt những gì mình mang theo lên bậu cửa.",
			],
			choices: [
				{ text: "Kéo chuông bằng sợi chỉ của hai chị em", need: ["thread", "token"], to: "sew", special: true },
				{ text: "Đọc lời chứng trước mặt người trong sổ", need: ["mirror", "testimony"], to: "restore", special: true },
				{ text: "Treo chiếc đèn thứ tư dưới chuông", need: ["lamp", "wick"], to: "light", special: true },
				{ text: "Giữ chìa khóa lữ quán", detail: "Ở lại để người đến sau còn có chỗ dừng.", to: "keeper" },
				{ text: "Để chuyến đò chọn người lên trước", detail: "Giao đường về cho người vẫn nhớ bờ bên kia.", to: "drift" },
				{ text: "Bước qua cửa về nhà một mình", detail: "Mang theo những gì anh còn nhớ về chính mình.", to: "home" },
				{ text: "Gõ chuông khép cửa lữ quán", detail: "Chấm dứt những lần đổi ký ức lấy lối về.", to: "closed" },
			],
		},
		sew: {
			chapter: 3, art: "bell", place: "Gác chuông", title: "Hai đầu sợi chỉ",
			text: [
				"Diệp Tĩnh luồn chỉ qua hai vạch trên thẻ đò. Ở bờ bên kia, có bàn tay đang giữ đầu còn lại.",
				"Anh nhường một nhịp chuông cho Liên. Khi cô gọi “Mai”, người con gái quay đầu. Liên thử gọi lần nữa cho đến khi chính cô nghe rõ tên em mình.",
			],
			choices: [{ text: "Để hai chị em tự chọn bờ", ending: "stitch" }],
		},
		restore: {
			chapter: 3, art: "bell", place: "Gác chuông", title: "Một nét mực tồn tại",
			text: [
				"Diệp Tĩnh đọc lời chứng chậm đến mức người dưới chân gác nghe được cả tiếng anh lấy hơi. Bà Túc đặt ngón tay dính mực vào đúng ô còn trắng.",
				"Lần này, bên dưới tên bà không còn một cột đòi ghi số tiền.",
			],
			choices: [{ text: "Trao sổ lại cho bà Túc", ending: "name" }],
		},
		light: {
			chapter: 3, art: "bell", place: "Gác chuông", title: "Ai dạy đèn cháy",
			text: [
				"Khi đèn thứ tư được treo lên, ba cánh cửa bên dưới sáng theo. Mỗi cửa dẫn tới một bậc hiên có người còn thức đợi.",
				"Sương nhận ra một người đứng khuất sau vách giấy. Nó chạy xuống tìm bà rồi dừng lại để mở cửa cho người đi phía sau.",
			],
			choices: [{ text: "Mở cả những cánh cửa còn lại", ending: "lantern" }],
		},
		keeper: {
			chapter: 3, art: "interior", place: "Quầy đón khách", title: "Tên người trực đêm",
			text: [
				"Diệp Tĩnh thử chìa khóa ở cả hai mặt cửa. Mặt hướng ra đường mở dễ. Mặt hướng vào sảnh giữ anh lại bằng sức nặng của một ngôi nhà đã có người ở.",
				"Anh gạch cột thu tiền. Khi đến ô người trực, anh đã biết phải viết tên ai.",
			],
			choices: [{ text: "Ghi tên mình lên trang mới", ending: "watch" }],
		},
		drift: {
			chapter: 3, art: "pier", place: "Bến Nước Ngược", title: "Chỗ ngồi bên mạn",
			text: [
				"Diệp Tĩnh hạ đèn chỉ đường xuống bến. Người lái đò để người nhớ rõ nhất tên bờ bên kia bước lên trước, rồi giữ mái chèo chờ những người còn lại.",
				"Chỗ cuối cùng nằm ngay gần mạn. Chỉ vừa đủ cho một người ngồi nghiêng.",
			],
			variants: [{ with: "savedSeat", text: "Chiếc áo mưa giữ chỗ lúc trước vẫn còn đó. Anh gấp lại và trao cho người lên sau cùng." }],
			choices: [{ text: "Đẩy đò cho khách đi trước", ending: "tide" }],
		},
		home: {
			chapter: 3, art: "inn", place: "Bậc cửa", title: "Lối mòn trở về",
			text: [
				"Phía sau cánh cửa là con dốc về nhà. Có ánh đèn qua cửa sổ, và mùi bánh ai để nguội trên bàn.",
				"Anh thử nói tên người cuối cùng vừa gặp. Nói đến chữ thứ hai, anh đã quên mất chữ thứ nhất.",
			],
			choices: [{ text: "Bước lên con dốc", ending: "road" }],
		},
		closed: {
			chapter: 3, art: "bell", place: "Gác chuông", title: "Một lần ngân đủ dài",
			text: [
				"Diệp Tĩnh kéo chuông. Tiếng đồng chạy qua từng ngõ, tới nơi một người đang chìa cho khách tờ biên nhận đổi tên lấy đường về.",
				"Từng tờ giấy trắng ra. Khách rời quán với những gì còn giữ được. Cánh cửa cuối cùng chỉ khép khi người cuối cùng đã tự bước đi.",
			],
			choices: [{ text: "Đặt chìa khóa xuống bậc cửa", ending: "still" }],
		},
	};

	const endings = {
		watch: {
			kind: "common", title: "Đèn Còn Thức", art: "interior",
			text: ["Từ hôm đó, lữ quán mở cửa mỗi khi có ai đi lạc. Diệp Tĩnh ghi khách muốn được gọi là gì, rồi để họ tự quyết khi nào sẽ đi.", "Sáng nào anh cũng rót thêm một chén trà. Có những hôm người gõ cửa chỉ đến để hỏi liệu có còn ai nhớ mình. Anh kê thêm ghế, rồi lắng nghe."],
			echoes: [
				{ with: "shelteredLien", text: "Liên vẫn dùng chiếc ghế sát bếp. Cô thường kéo ghế thứ hai ra sẵn." },
				{ with: "warmedSuong", text: "Sương nhận làm người nhóm bếp mỗi sáng. Nó để một khúc củi bên ngoài cho người trực đêm." },
			],
		},
		tide: {
			kind: "common", title: "Chuyến Đò Qua Sáng", art: "pier",
			text: ["Những người lên đò tìm lại đường của mình khi trời sáng. Đến lượt Diệp Tĩnh, mặt bến đã rút xa và người lái đò không đến lần thứ hai.", "Anh đi dọc bờ nước cho tới khi thấy lối đá về một ngôi làng xa lạ. Dưới cửa có một đôi guốc, vừa đúng cỡ chân anh."],
			echoes: [{ with: "paidFerry", text: "Gói tiền giấy dầu nằm trên tay vịn. Người lái đò đã giữ lời." }],
		},
		road: {
			kind: "common", title: "Con Đường Một Người", art: "inn",
			text: ["Diệp Tĩnh tỉnh dậy trong nhà mình, bình nước trên bàn còn ấm. Anh không giải thích được vì sao tay áo bên trái ướt lạnh, dù ngoài trời chưa hề mưa.", "Suốt mùa sau, anh đặt hai chén trà lên bàn. Chén bên phải nguội trước. Anh luôn rót thêm vào chén bên trái."],
			echoes: [
				{ with: "promisedLien", text: "Trong túi áo có nút chỉ đỏ. Anh giữ nó ngay cả khi đã quên ai từng đặt vào đó." },
				{ with: "keptVoice", text: "Có một cái tên anh vẫn nhớ. Anh tập viết nó bằng ngón tay lên mặt bàn khi chờ nước sôi." },
			],
		},
		still: {
			kind: "common", title: "Cánh Cửa Im", art: "bell",
			text: ["Ở chỗ lữ quán từng đứng chỉ còn một nền đá rêu. Người đã rời đi giữ được ký ức của mình, kể cả những ký ức họ từng tìm cách bán.", "Diệp Tĩnh quay lại vào mùa mưa. Anh ngồi dưới một mái lá, chỉ đường cho người qua dốc. Khi họ hỏi giá, anh chỉ xin họ nhớ đường mà kể lại cho người kế tiếp."],
			echoes: [{ with: "releasedTuc", text: "Bà Túc tới vào ngày thứ ba. Bà đem giấy trắng để ghi chỉ dẫn cho những người không nghe rõ." }],
		},
		stitch: {
			kind: "secret", title: "Bình Minh Khâu Lại", art: "pier",
			hint: "Một chỗ trống trên đò có thể thuộc về người từng đi cùng ai đó.",
			text: ["Liên và Mai chọn cùng một bờ. Chuyến đò rời bến khi cả hai đã cầm chắc mỗi người một đầu sợi chỉ.", "Lần đầu tiên, sổ lữ quán ghi cùng lúc hai người rời đi mà chẳng giữ lại ký ức nào. Diệp Tĩnh gạch dòng đòi tiền. Ở chỗ trống ấy, anh vẽ hai chỗ ngồi sát nhau."],
		},
		name: {
			kind: "secret", title: "Trang Trắng Có Tên", art: "interior",
			hint: "Mặt sau một trang giấy cũng có thể giữ lời chứng.",
			text: ["Bà Túc đặt sổ mới lên quầy. Trang đầu mang tên bà, ngay dưới tên những người từng sống nhờ một chữ ký bị xóa.", "Từ đó, chữ ký trong sổ chỉ xác nhận rằng một người đã được nghe. Những khoản nợ cũ đem ra phơi nắng. Mực mờ dần, nhưng tên người thì rõ thêm qua từng lời kể."],
		},
		lantern: {
			kind: "secret", title: "Người Giữ Đèn Thứ Tư", art: "bell",
			hint: "Có người gấp được đèn và có thứ nhớ đường về nhà.",
			text: ["Quán không còn đợi người lạc tìm đến. Mỗi khi có ai quên đường, chiếc đèn thứ tư tự sáng ở nơi họ đứng. Bên trong có một mẩu giấy với địa chỉ được viết bằng nét chữ họ nhớ nhất.", "Sương học cách gấp góc đèn từ bà. Diệp Tĩnh nhận phần giữ bấc. Có đêm cả hai phải soi đèn ra ngoài để đón bà về, vì bà cũng có lúc quên đường."],
		},
	};

	const chapters = ["Vị khách ngoài hiên", "Ba ngọn đèn", "Trước bình minh"];
	return { scenes, endings, items, chapters, start: "threshold" };
})();
