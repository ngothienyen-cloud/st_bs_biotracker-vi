# Hiển thị và bản đồ mã nguồn

[Về mục lục cơ chế](README.md)

## Màn hình đọc được gì

PDA đọc dữ liệu từ trạng thái trò chuyện; một phần trường đi qua bước diễn giải, cắt bớt hoặc trực quan hóa. Trình theo dõi còn tạo bản chiếu rút gọn của `existing_state` cho mô hình bất đồng bộ, [buildTrackerPayload](../../scripts/tracker.js); prompt của luồng chính dùng [buildMainFlowStatePrompt](../../scripts/prompts/rules.js) để chuyển trạng thái thành văn bản cho mô hình trò chuyện đọc. Cả hai không phải bản lưu đầy đủ, cũng không bảo đảm hiển thị mọi trường nội bộ. Prompt nền về chủng tộc và phôi thai lần lượt do [thiết lập chủng tộc](../../scripts/prompts/rules.js) và [thiết lập kiểu phôi thai](../../scripts/prompts/rules.js) ghép thành; toàn bộ chữ gửi cho mô hình tập trung ở [prompts/rules.js](../../scripts/prompts/rules.js), phần giải thích công cụ ở [prompts/tool_definitions.js](../../scripts/prompts/tool_definitions.js).

Bảng vẽ tử cung pixel trước hết do [computeUterusLayout](../../scripts/uterus_layout.js) tính vị trí theo các thai nhi đã biết và hiển thị được, ngôi thai, áp lực tử cung v.v.; một màn hình vẽ tối đa năm thai. Tiếp theo [fetus_sprite.js](../../scripts/fetus_sprite.js) tạo lưới điểm thai nhi, [uterus_render.js](../../scripts/uterus_render.js) phụ trách bảng màu, pixel, chuyển động và biểu cảm thân thiết. Bảng vẽ là một góc nhìn của trạng thái, bản thân việc vẽ không đẩy thai kỳ. Mực tinh dịch trong khoang tử cung vẽ theo “lượng hiện tại ÷ dung tích”, dung tích lấy kỳ rụng trứng chưa mang thai của Nhân tộc làm 100, rồi nhân hệ số thể tích tử cung của phía nữ (mỗi cấp thể hình gấp đôi), nên cùng một lượng thì ở thể hình nhỏ sẽ đầy hơn. Giữa vòng biểu đồ nguồn tinh dịch ở trang theo dõi hiện “lượng hiện tại / dung tích”; động cơ cũng dùng cùng dung tích này để tinh dịch dư chảy ra. [Dung tích tinh dịch](../../scripts/semen_capacity.js).

Khoang tử cung trong hình hiển thị hàng trước (Z0), xếp trái phải theo ô, một màn hình tối đa năm thai. Eo vào khung chậu ở giữa và đường sinh được chiếu riêng, có thể hiện thai từ hàng khác đang vào khung chậu. Khi mở trang thai kỳ, màn hình cuộn tới chỗ thấy được cảnh báo khóa nhau, vẽ lại nền thì giữ vị trí đang đọc. Noãn kèm chỉ hiện số còn lại trong chi tiết thai nhi. Từ sáu thai trở lên có hàng sau, dòng tiêu đề chi tiết liệt kê số lượng hàng trước, hàng sau, thẻ thai nhi ghi hàng sau (nhiều hàng hơn thì ghi hàng thứ mấy); cùng vỏ hoặc cùng túi mà khác hàng sẽ gợi ý hướng. Dưới hình tử cung còn có thanh cảnh báo bồn chồn vì thiếu sữa, chỉ nhắc chăm sóc, không cho biết khủng hoảng liên quan thai nào hay mấy thai. [Xếp vị trí tử cung](../../scripts/womb_space.js), [lớp nổi và cảnh báo](../../index.js).

Lớp nổi chi tiết thai nhi trải hết chiều rộng dùng được, cha mẹ, huyết mạch, ngôi thai và nuôi dưỡng v.v. xếp theo nhãn ngắn bên trái với giá trị bên phải. Dòng nuôi dưỡng tóm tắt loại cơ quan, vị trí, dùng chung và các tình trạng vôi hóa, nứt nhẹ, bị ép. Kích thước, phát dục, nuôi dưỡng v.v. hiện bằng viên trạng thái không xuống dòng, thiếu sữa sẽ đảo màu. Vùng kích hoạt của thanh sức khỏe và bong bóng di truyền phái sinh được nới rộng, chữ gợi ý gọn lại, thai có độ dẻo dai bình thường chỉ hiện một dòng sức khỏe. [Thẻ thai nhi](../../index.js), [kiểu lớp nổi](../../style.css), [ngưỡng nhãn](pregnancy-and-labor.md#nhãn-theo-dõi).

Gia phả do [lineage.js](../../scripts/lineage.js) ghép con cái và nguồn cha mẹ thành đồ thị, rồi [lineage_view.js](../../scripts/lineage_view.js) dựng góc nhìn tập trung. Nếu trường nguồn không đầy đủ thì hình dĩ nhiên chỉ thể hiện được quan hệ đã ghi.

Chân dung trên thẻ gia phả hiện biểu tượng chủng tộc (phong cách tangram, xem [race_icons.js](../../scripts/race_icons.js)): mỗi chủng tộc dựng sẵn có một vật tượng trưng, loại phái sinh thêm khung ngoài riêng (hào bát quái của Tu Luyện, pháp trận và rune của Ma Đạo, câu ngọc của Yêu Quái, tế đàn hào quang của Thần Kỳ, quan tài gỗ của Bất Tử, dơi và giọt máu của Huyết Tộc, hành tinh của Tinh Tế, bánh răng của Cơ Giới, kiếm hồn của Khí Linh, phóng xạ của Biến Dị, bậc thềm của Tự Liệt, vết cào của Thú Hóa, xích và khóa khế ước của Chú Phược). Với con lai, biểu tượng lấy thành phần chiếm huyết thống cao nhất trong số có biểu tượng; hòa thì theo [quy tắc hòa của con lai](cycles-and-conception.md#chủng-tộc-và-di-truyền): bình thường lấy bên chiếm tỷ lệ cao hơn ở phía mẹ (mẹ di truyền, khi mang thai hộ là nguồn trứng), phía mẹ cũng hòa thì lấy bên đứng sau trong chữ chủng tộc (mẫu hệ của “cha x mẹ”); đứa trẻ mà lúc thụ thai mẹ có vạn tộc tương dung thì đổi sang xét phía cha, vẫn hòa thì lấy bên đứng trước. Bản thân tỷ lệ huyết thống vẫn là cha mẹ mỗi bên một nửa, mẫu hệ chỉ hơi chiếm ưu thế khi chọn biểu tượng, phía dưới có nền ghép màu cắt chéo theo tỷ lệ huyết thống; chủng tộc tự định hoặc chưa biết thì không có biểu tượng, chân dung lùi về chữ đầu của tên. Hình tô bằng `currentColor`, đổi màu theo chủ đề.

Thế giới tả thực toàn là Nhân tộc, biểu tượng chủng tộc và dòng “Nhân tộc” không mang thông tin, nên chân dung đổi sang bộ biểu tượng chặng đời theo sự lớn lên của cây, phụ đề đổi thành tên chặng, dòng huyết mạch và mục chủng tộc, huyết mạch trong chi tiết đổi thành “chặng đời”: người chưa đăng ký và chỉ từng làm cha (gồm tiền thân của thai nội hồi quy) là **Tinh phương** (nhị hoa và phấn hoa), chỉ từng làm mẹ di truyền (như nguồn trứng khi mang thai hộ) là **Noãn phương** (hoa nở rộ); người có tuổi thì chia theo số tuổi nguyên hiển thị, **trẻ sơ sinh** 0–2 (mầm nhú khỏi đất), **trẻ em** 3–11 (cây non), **thiếu niên** 12–17 (từ kỳ kinh đầu, ngậm nụ), **người lớn** 18–44 (cây xum xuê), **trung niên** 45–59 (từ thời mãn kinh, cây thu lá thưa dần), **người già** từ 60 (cành đông trơ trụi). Tinh phương, Noãn phương không vẽ đường mặt đất để phân biệt với người có tuổi; người chưa đăng ký từng mang cả hai thân phận, hoặc nhân vật đã đăng ký không có tuổi, thì lùi về chữ đầu của tên. [Phán định chặng đời](../../scripts/lineage_view.js).

Danh sách chờ ấp hiển thị tiến độ theo từng trứng. Thành viên thuộc diện nhiệt độ quyết định giới tính thì trước khi rời vỏ hiển thị “Chưa định”, con ấp sớm thì trước khi đuổi kịp tiến độ hiển thị thể nhược. [Ấp trứng ngoài cơ thể](pregnancy-and-labor.md#ấp-trứng-ngoài-cơ-thể)

Từ 1.8.2, trang Tổng quan và trang Tinh phương có hàng “Túi ấp” ghi số con non, số khối con non và số trứng chờ nở. Mở ra thì từng đứa hiện tiến độ rời túi, có phải nuôi hộ hay không và đã chăm mấy ngày; có thể giao một đứa, giao tất cả, trả lại mẹ sinh hoặc xem trứng chờ nở. Mẹ sinh không có túi thì nhờ nuôi hộ ở mục “Nuôi con trong túi” của tab Trải nghiệm. Gia phả hiện người chăm hiện tại hoặc trước đây. [Nuôi con trong túi](pregnancy-and-labor.md#nuôi-con-trong-túi)

Mỗi thẻ trứng có ba nút “Tự ấp”, “Giao cho người khác”, “Đặt xuống”. Tự ấp là nhân vật người dùng hiện tại; nhân vật đó chưa đăng ký thì phải chọn người trước, có túi ấp thì chọn ấp ôm hay ấp túi trước. Vị trí, nhiệt độ, giai đoạn cảm nhiệt, thời gian chăm, vá vỏ và dời tổ nằm trong “Quản lý nâng cao”; cảnh báo vỡ màng và nút bảo dưỡng thì không gập lại. Khi bảng làm mới, phần đang điền dở được giữ; nếu cách chăm quả trứng đã đổi thì thay bằng biểu mẫu mới. Túi trữ tinh vẽ đối xứng hai bên và dùng chung một kho; chủng tộc chỉ có một buồng trứng phát triển thì chỉ vẽ ở bên đó. [Trang theo dõi](../../index.js), [hình tử cung](../../scripts/uterus_render.js)

Từ 1.8.1, hàng triệu chứng ở trang trạng thái Noãn phương có thể hiện nhãn nhỏ “Trĩ”, “Sa hậu môn”, “Nứt hậu môn”. Hình âm hộ vẽ thay đổi của hậu môn theo phân cấp sa hậu môn (độ I～IV) và nứt hậu môn, đi theo hoạt ảnh của nhu cầu đại tiện và giãn mở; cơ thể dùng chung lỗ mở thì không vẽ riêng sa hậu môn. Thẻ Tinh phương liệt kê trải nghiệm ở “Kinh nghiệm & quan hệ”, đoạn Tinh phương của futanari có thêm “Lần đầu bên đưa vào”, trang trải nghiệm Noãn phương khi bật chi tiết và có hậu môn độc lập thì hiển thị “Lần đầu hậu môn”. [Trang theo dõi và biểu mẫu gỡ lỗi](../../index.js).

Từ 1.8.3, trang Theo dõi chỉ có một danh sách, thuần Tinh phương và Noãn phương dùng cùng một khung ngoài. Thuần Tinh phương có bốn thẻ Tổng quan, Mô tả, Trải nghiệm, Tâm trạng; hai thân phận thì trang Noãn phương có thêm một đoạn dữ liệu Tinh phương. [Trang Theo dõi](../../index.js)

Cận cảnh thân thể mang thai đổi đường viền theo khung cơ sở vóc nam hay vóc nữ, khung xương và lượng cơ; đường cơ đổi theo lượng cơ và cân nặng, bụng bầu căng ra thì cơ bụng mờ đi. Biên độ và nhịp rung của ngực xét cỡ cúp và lượng cơ hiện tại, bằng 0 thì không rung, có áo ngực hoặc được bụng bầu đỡ thì nhỏ hơn. [Hình vẽ vóc dáng](../../scripts/belly_physique.js), [hoạt ảnh](../../scripts/belly_anim.js)

Phía trên thẻ Tâm trạng là biểu đồ radar của tâm trạng thường trực, phía dưới mỗi lần hiện một nhóm tâm trạng thai này hoặc tâm trạng làm cha mẹ, chuyển bằng menu. Trục chưa biết thì ghi là chưa rõ, không vẽ thành 0. [Màn hình tâm trạng](../../scripts/ui_v183_mood.js)

## Chỉ mục module

| Module | Trách nhiệm |
| --- | --- |
| [index.js](../../index.js) | Lối vào của tiện ích, nối cài đặt với giao diện PDA. |
| [host.js](../../scripts/host.js) | Giao diện trò chuyện, cài đặt, World Info và lưu trữ của SillyTavern, TauriTavern, Luker. |
| [anal_prolapse.js](../../scripts/anal_prolapse.js) | Sa hậu môn, nứt hậu môn, hồi phục và xử trí của hậu môn độc lập, cùng chiết khấu đại tiện, sức nhịn và nhãn triệu chứng. |
| [pouch_care.js](../../scripts/pouch_care.js) | Số ngày nuôi con trong túi, ngày rời túi, cộng dồn thời gian chăm, bù giờ cho bản lưu cũ và tóm tắt trong túi. |
| [egg_incubation.js](../../scripts/egg_incubation.js) | Kỳ ấp, tập tính ấp, ấp thay, nhiệt độ trong và ngoài cơ thể quyết định giới tính, hao mòn màng trong, vá vỏ, bảo dưỡng và thể nhược do ấp sớm. |
| [environment.js](../../scripts/environment.js) | Nóng lạnh quanh nhân vật và Tinh phương, tổ có tên, thiết bị điều nhiệt và vị trí trứng. |
| [self_test.js](../../scripts/self_test.js) | Mức tự thử thai, từ khóa trong tin nhắn và thời điểm thử ra. |
| [state.js](../../scripts/state.js) | Giá trị mặc định, chuẩn hóa, trạng thái nhân vật và trò chuyện, chữ ký tin nhắn và bản chụp. |
| [save_sync.js](../../scripts/save_sync.js) | Số phiên bản bản lưu, dấu chờ ghi và đồng bộ giữa các tab của cùng trình duyệt. |
| [tracker.js](../../scripts/tracker.js) | Cổng thăm dò, phân tích từng tầng, chiếu ngữ cảnh và đối soát bản chụp. |
| [api.js](../../scripts/api.js) | API tương thích OpenAI, endpoint, kiểm tra an toàn, quá hạn và phân tích phản hồi. |
| [own_requests.js](../../scripts/own_requests.js) | Ghi lại yêu cầu do chính tiện ích gửi, để phần chặn fetch chỉ bỏ qua chúng. |
| [mainflow_capture_gate.js](../../scripts/mainflow_capture_gate.js) | Bản chụp tuyến chính chỉ thu yêu cầu đầu tiên trong lúc SillyTavern sinh chính thức, không thu yêu cầu của tiện ích khác. |
| [variable_isolation.js](../../scripts/variable_isolation.js) | Cách ly với hệ biến của thẻ: khi MVU phân tích thêm thì bỏ đoạn trạng thái của tiện ích, trước khi theo dõi thì bỏ khối cập nhật biến. |
| [worldinfo_resolve.js](../../scripts/worldinfo_resolve.js) | World Info ở chế độ tuyến chính: host tính thử, danh sách loại trừ, bù chỗ thiếu của bản chụp và xóa mục bị loại trừ. |
| [worldbook_match.js](../../scripts/worldbook_match.js) | So khớp từ khóa dự phòng khi host không tính thử được. |
| [character_library.js](../../scripts/character_library.js) | Kho nhân vật toàn cục: lưu, mang vào và xóa tư liệu cơ bản của Noãn phương và Tinh phương. |
| [record_notes.js](../../scripts/record_notes.js) | Yêu cầu chỉnh lý điểm chính khi theo dõi kết thúc, sau khi đống sự kiện thai nhi và ghi nhận nhận thức bị nén. |
| [registry.js](../../scripts/registry.js) | Yêu cầu và áp dụng kết quả cho việc khởi tạo nhân vật cùng tủ đồ, nhật ký, kỹ năng. Từ 1.8.3, ba thân phận dùng chung `runPersonRegistry`. |
| [registry_psy_config.js](../../scripts/registry_psy_config.js) | Tên và định nghĩa của các trục tâm lý cũ, để hiển thị ghi chép nhận thức có từ trước khi nâng cấp. |
| [person.js](../../scripts/person.js) | Đọc ghi theo từng người: Noãn phương, thuần Tinh phương, hai thân phận đi cùng một lối vào. |
| [sire_profile.js](../../scripts/sire_profile.js) | Mặc định, chuẩn hóa và gộp dữ liệu hằng ngày của thuần Tinh phương. |
| [mood_axes.js](../../scripts/mood_axes.js) | Trục tâm trạng sinh sản, chữ phân cấp, mặc định của công tắc, thay đổi, lưu trữ và quy đổi hồ sơ cũ. |
| [mood.js](../../scripts/mood.js) | Giao tiếp để trang Tâm trạng và trang Gỡ lỗi đọc ghi tâm trạng. |
| [appearance.js](../../scripts/appearance.js) | Bản nháp, xem trước và áp dụng của thẻ Ngoại hình. |
| [growth_season.js](../../scripts/growth_season.js) | Phán theo mùa cho thay đổi dáng người dài hạn. |
| [level_caps.js](../../scripts/level_caps.js) | Giới hạn ứng với cấp sinh lực và cấp áp lực tinh thần. |
| [maternal_body.js](../../scripts/maternal_body.js) | Trị số và chữ của vóc dáng, phần tăng dáng người trong thai kỳ, hệ số lộ bụng. |
| [pace_panel.js](../../scripts/pace_panel.js) | Đọc ghi biến tốc nhu cầu, thai kỳ và sinh nở. |
| [edit_gate.js](../../scripts/edit_gate.js) | Phán đoán theo dõi lại sau khi sửa tầng mới nhất và nguồn quyết định. |
| [ui_v183_adapter.js](../../scripts/ui_v183_adapter.js) | Giao tiếp dùng chung để giao diện đọc ghi ba thân phận. |
| [ui_v183_register.js](../../scripts/ui_v183_register.js) | Bản nháp, kiểm tra và bổ sung thân phận của trang Đăng ký dùng chung. |
| [ui_v183_appearance.js](../../scripts/ui_v183_appearance.js) | Thẻ Ngoại hình và xem trước tức thời. |
| [ui_v183_mood.js](../../scripts/ui_v183_mood.js) | Biểu đồ radar và công tắc của tâm trạng sinh sản. |
| [tools.js](../../scripts/tools.js) | Phân phối công cụ, chuyển trạng thái sinh lý, thời gian, trao đổi chất và sinh nở. |
| [nourishment.js](../../scripts/nourishment.js) | Cơ quan nuôi dưỡng, vị trí làm tổ, gom nhóm cùng trứng, chuyển cơ quan, hệ số cung cấp và tóm tắt cơ quan. |
| [womb_space.js](../../scripts/womb_space.js) | Ô ba chiều, liền kề và đổi chỗ, bù chỗ khi thai ra, tranh vào khung chậu. |
| [ovovivi.js](../../scripts/ovovivi.js) | Tiêu hao noãn hoàng, gõ màng chờ vỡ, cung cầu sữa tử cung, hạn mức gõ vách, tín hiệu chín và công thức chuyển dạ của trứng màng mỏng. |
| [sibling_feed.js](../../scripts/sibling_feed.js) | Phân bổ tài nguyên khi anh em nhường và giành ăn, chia sẻ và tranh giành noãn kèm. |
| [fetal_size.js](../../scripts/fetal_size.js) | Phân cấp cân nặng thai, và nhãn chậm phát triển so với tiềm năng lúc thụ thai. |
| [calculator.js](../../scripts/calculator.js) | Tính phơi nhiễm nguồn tinh, xem trước thụ tinh / làm tổ, hậu duệ và loại phái sinh. |
| [calendar.js](../../scripts/calendar.js) | Lịch pháp hội thoại: dương lịch và lịch tự định, đọc ngày tháng từ số phút truyện đã qua, tuổi bản địa và độ dài tháng năm. |
| [story_calendar.js](../../scripts/story_calendar.js) | Trang lịch: xếp giai đoạn sinh lý lên trục thời gian truyện (suy ngược từ bản chụp và tính tới). |
| [stage_config.js](../../scripts/stage_config.js) | Hằng số chuẩn của kinh nguyệt, thai kỳ, chuyển dạ. |
| [race_config.js](../../scripts/race_config.js) | Tổng hợp sinh lý chủng tộc, di truyền, kiểu phôi thai và noãn kèm. |
| [skill_config.js](../../scripts/skill_config.js) | Định nghĩa, cấp, kinh nghiệm, thiên phú và lịch sử kỹ năng. |
| [wardrobe_config.js](../../scripts/wardrobe_config.js) | Trường, kích thước, phụ kiện của quần áo và chuẩn hóa. |
| [prompts/rules.js](../../scripts/prompts/rules.js) | Quy tắc viết và chữ prompt gửi mô hình: prompt hệ thống theo dõi và giải thích biến, prompt trạng thái luồng chính, thiết lập chủng tộc và phôi thai, đăng ký, tủ đồ, mặc định cho mẫu mô tả và cách viết nhật ký, chỉnh lý tóm tắt ghi chép. |
| [prompts/tool_definitions.js](../../scripts/prompts/tool_definitions.js) | Giải thích công cụ gửi mô hình: công cụ theo dõi, cùng danh sách kiểm tra, công cụ nộp chuẩn bị trang phục và đồ mặc khởi đầu khi gọi công cụ nguyên bản. |
| [fetus_tags.js](../../scripts/fetus_tags.js) | Dấu đặc biệt và nhãn của thai nhi. |
| [fetus_sprite.js](../../scripts/fetus_sprite.js) | Lưới điểm pixel của thai nhi. |
| [uterus_layout.js](../../scripts/uterus_layout.js) | Vị trí và tỷ lệ của bảng vẽ tử cung. |
| [semen_capacity.js](../../scripts/semen_capacity.js) | Dung tích tinh dịch hiện thời của tử cung; hình tử cung, vòng tinh dịch và phần tràn của động cơ dùng chung. |
| [uterus_render.js](../../scripts/uterus_render.js) | Vẽ bảng tử cung. |
| [belly_data.js](../../scripts/belly_data.js) | Mã hóa, giải mã và nạp tệp dữ liệu đường viền của cận cảnh cơ thể mang thai (`assets/belly/closeup-data.bin`). Dữ liệu được `tools/build-belly-data.mjs` kết xuất từ đường viền của tác giả. |
| [belly_layout.js](../../scripts/belly_layout.js) | Lấy hình và dựng ảnh của cận cảnh cơ thể mang thai: hòa trộn giữa thể hình, cúp ngực, độ lớn bụng bầu, quy tắc vá và các điểm sửa tay. |
| [belly_render.js](../../scripts/belly_render.js) | Bảng màu (đơn sắc, nửa màu, đủ màu của từng chủ đề) và tô màu của cận cảnh cơ thể mang thai. |
| [belly_anim.js](../../scripts/belly_anim.js) | Hoạt ảnh của cận cảnh cơ thể mang thai: dời điểm ảnh của hình tĩnh, thai máy, co thắt tử cung, hiệu ứng loại nhu cầu và sự kiện. |
| [belly_physique.js](../../scripts/belly_physique.js) | Vóc dáng, khung xương và đường cơ của cận cảnh thân thể mang thai. |
| [belly_reference.js](../../scripts/belly_reference.js) | Dữ liệu đường viền của khung cơ sở vóc dáng, do `tools/build-physique.mjs` tạo ra. |
| [belly_state.js](../../scripts/belly_state.js) | Đổi trạng thái của trình theo dõi thành trạng thái của cận cảnh cơ thể mang thai. |
| [lineage.js](../../scripts/lineage.js) | Đồ thị dữ liệu gia phả. |
| [lineage_view.js](../../scripts/lineage_view.js) | Góc nhìn tập trung của gia phả và phán định chặng đời của thế giới tả thực. |
| [race_icons.js](../../scripts/race_icons.js) | SVG của biểu tượng chủng tộc, khung ngoài phái sinh, nền ghép màu con lai và biểu tượng chặng đời của thế giới tả thực. |
| [calculator_ui.js](../../scripts/calculator_ui.js) | Đầu vào và kết quả của màn hình công cụ tính toán. |
| [doc_viewer.js](../../scripts/doc_viewer.js) | Trình đọc hướng dẫn trong tiện ích, đọc docs được cài kèm. |

## Lộ trình tra một trị số

Trước hết xác nhận giá trị mặc định của trường ở [state.js](../../scripts/state.js), rồi tới [tools.js](../../scripts/tools.js) tìm công cụ nào sẽ đổi nó; nếu liên quan thời gian thì lần từ [applyTimeToCharacter](../../scripts/tools.js) tới nhánh của giai đoạn đó. Xác suất và xem trước thì xem [calculator.js](../../scripts/calculator.js), hệ số chủng tộc xem [race_config.js](../../scripts/race_config.js), diễn giải trên màn hình thì xem `index.js` và module render tương ứng. Cuối cùng kiểm tra [tracker.js](../../scripts/tracker.js) có cung cấp trường đó cho mô hình không; có những trị số nội bộ chỉ tham gia phép tính của chương trình.
