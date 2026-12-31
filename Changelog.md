# Changelog

## v1.8.3

### Thêm mới

- **Tinh phương là nhân vật đầy đủ**: thuần Tinh phương cũng có sinh lực, áp lực tinh thần, ham muốn, nhu cầu, tủ đồ, nhật ký, ghi chép nhận thức, tâm trạng và kỹ năng phát triển, cập nhật theo truyện. Không có áp lực tử cung, kinh nguyệt và thai kỳ.
  - Nhu cầu trao đổi chất mặc định miễn nhiễm, gỡ được ở `Gỡ lỗi` trong Biến đầy đủ.
  - Nhân vật hai thân phận chỉ có một cơ thể, hai thân phận dùng chung cùng một phần dữ liệu hằng ngày.
- **Trang Đăng ký dùng chung**: bốn trang `Đăng ký`, `Trang phục`, `Nhật ký`, `Kỹ năng`, thân phận chọn Noãn phương, Tinh phương hoặc hai thân phận.
  - Nhân vật đã có một thân phận thì bổ sung được thân phận kia, tủ đồ, nhật ký và tâm trạng đều giữ.
- **Vóc dáng, khung xương và lượng cơ**: vóc nam hay vóc nữ không liên quan thân phận sinh sản, phối tự do được. Khung xương và lượng cơ mỗi thứ 0～100, không đánh dấu `Chỉ định thủ công` thì do mô hình phán.
  - Cận cảnh thân thể mang thai vẽ đường viền và đường cơ khác nhau theo vóc dáng, khung xương và cơ bắp. Độ rung của ngực đổi theo cỡ cúp và lượng cơ.
- **Thẻ Ngoại hình**: Biến đầy đủ thêm `Ngoại hình`, chỉnh được vóc dáng, khung xương, cơ bắp, cân nặng, ngực, mông và màu da, vừa chỉnh vừa xem trước, bấm áp dụng mới ghi vào.
- **Tâm trạng sinh sản**: năm mục thường trực là làm chủ sinh lý, ý muốn thụ thai, ý muốn gieo thai, tự chủ và tự tin nuôi con, khi mang thai có thêm năm mục của thai này.
  - Mỗi người có công tắc riêng, người chơi mặc định tắt, nhân vật khác mặc định bật.
  - Tâm trạng của bạn đời với đứa con ghi riêng, phải tự cho mình là người thân, được đối phương chỉ nhận, tự nhận hoặc hẹn cùng nuôi thì mới lập. Chỉ biết đối phương mang thai thì không tính.
  - Cái chưa biết hiện là chưa rõ, không coi là 0. Trang Tâm trạng dùng hai biểu đồ radar để hiện tâm trạng thường trực và thai kỳ hiện tại.
- **Xuất tinh ngoài cơ thể**: Tinh phương xuất tinh ngoài thì chỉ trừ trữ lượng, không thụ thai, cũng không để lại tinh dịch tồn.
- **Theo dõi lại sau khi sửa**
  - `Theo dõi lại sau khi sửa tầng mới nhất` tắt được, mặc định bật.
  - Nguồn quyết định thêm Google Decisions, OpenAI Decisions, API tương thích OpenAI và dùng luôn mô hình theo dõi, SystemOne sẵn có vẫn giữ. Tên mô hình quyết định điền tay được, mỗi nguồn lưu cài đặt riêng. Có thể thử trước bằng ví dụ có sẵn.

### Điều chỉnh

- **Bỏ suy diễn sinh sản**: trang Đăng ký không còn thẻ `Suy diễn`, cũng không gửi yêu cầu riêng nữa. Chữ sáu giai đoạn của suy diễn cũ để lại trong bản lưu, không hiển thị cũng không gửi mô hình.
- **Thay đổi dáng người dài hạn**: từ mỗi sinh nhật một lần đổi thành mỗi người mỗi mùa tối đa một lần, lượt chưa dùng không cộng dồn. Tinh phương cũng dùng được, và sửa được khung xương cùng lượng cơ.
- **Cơ bắp không còn xét sinh lực**: săn chắc hay vạm vỡ nay xét lượng cơ, sinh lực chỉ đại diện thể lực. Người nhiều cơ thì lộ bụng muộn hơn.
- **Phẩm chất tinh dịch**: Tinh phương có sinh lực dưới ba phần mười hoặc áp lực tinh thần trên tám phần mười thì phẩm chất giảm, trữ lượng hồi nhanh hay chậm cũng chịu ảnh hưởng của cả hai.
- **Chuyển hóa cơ thể** viết rõ được cùng lúc vóc dáng, khung xương, thể hình, cân nặng, cơ bắp, ngực và mông sau chuyển hóa.
- **Danh sách theo dõi** gộp thành một, không còn chia hai trang Noãn phương và Tinh phương.
- **Nhận thức và sự kiện thai nhi** đổi thành đủ 10 mục mới chỉnh lý một lần. Nguyên văn chưa chỉnh lý thành tóm tắt thì luôn gửi.
- **Bội số nhu cầu** đặt được cho cả ba thân phận.
- Trang Gỡ lỗi bỏ chức năng nhập tay câu kể thai máy, việc theo dõi bình thường của sự kiện thai nhi không bị ảnh hưởng.
- Cấu trúc bản lưu lên từ `v28` tới `v29`, bản chụp tầng chuyển đổi cùng lúc. Bản lưu sau khi nâng cấp đừng mở lại bằng 1.8.2. Hãy sao lưu trước.

### Sửa lỗi

- Khi việc chỉnh lý nhận thức và sự kiện thai nhi thất bại liên tục, nguyên văn cũ hơn bị mất. Nay giữ lại cho tới khi chỉnh lý thành công.
- Khi chưa lộ bụng cũng cung cấp gánh nặng di chuyển cho tuyến chính, tránh việc chỉ vì mang thai mà tả đứng dậy khó khăn. Góc nhìn nhân vật vẫn giữ lời tả bụng nhô lên nhưng đi lại như thường.
- Trên một số điện thoại, cửa sổ Nhật ký API sai vị trí và chiều cao, bàn phím hiện lên thì nội dung bị che.

## v1.8.2

### Thêm mới

- **Nóng lạnh quanh nhân vật**: Noãn phương và Tinh phương đều chỉ định được nơi đang ở là hơi lạnh, vừa phải hay hơi nóng, ví dụ kho đông lạnh hoặc suối nước nóng.
  - Viết trong truyện hoặc đổi ở trang theo dõi đều được, hiệu lực tới nửa đêm hôm đó trong truyện. Không chỉ định thì theo mùa của lịch pháp.
  - Ảnh hưởng tới trứng nhân vật đang ấp ôm hoặc ấp túi, và cả thai nhi trong bụng có giới tính chịu ảnh hưởng của nhiệt độ.
- **Cảm nhiệt trong cơ thể**: giới tính thai nhi của Uyên Giao tộc, Tị Dịch tộc, Ngư Nhân, Nhân Ngư, Giao Nhân, Vinh Nguyên tộc, Oa tộc, Hà Đồng, Bunyip và Bảo Thạch Nhân chịu ảnh hưởng của nóng lạnh ở giữa thai kỳ, trước khi ra đời hiện “Chưa định”.
- **Tổ và thiết bị điều nhiệt**: trứng dời được vào tổ có tên, cả tổ bật được thiết bị sưởi hoặc làm lạnh. Cũng có thể do người khác mang theo, hoặc không rõ tung tích.
  - Trứng có thể bị lén chuyển đi hoặc đánh tráo. Khi chủ trứng còn chưa biết, tuyến chính theo góc nhìn nhân vật sẽ không nhắc tới.
  - Vỏ trứng vỡ thì vá được, màng trong đã vỡ thì không vá được.
- **Túi ấp**: số tộc gốc mặc định có túi tăng lên 28, gồm Dương Loa, Thái Tuế, Nano Tùng tộc, Slime, Shoggoth, Dark Young, Decarabia tộc, Flying Polyp, Ký Mộc tộc, Cảnh Thiên tộc và Bảo Tương Quái. Nhân vật đã chỉ định có túi hay không túi thì ưu tiên theo đó.
- **Nuôi con trong túi**: con non sinh ra trực tiếp sẽ ở trong túi ấp của mẹ sinh, mỗi đứa tự tính từ lúc ra đời tới ngày rời túi, ví dụ Đại Thú tộc 168 ngày, Slime 7 ngày. Sinh non không cộng thêm ngày, con nở từ trứng không vào quy trình này.
- **Nuôi hộ**: con non giao được cho một nhân vật hoặc Tinh phương khác có túi ấp, cũng trả lại được cho mẹ sinh; mẹ sinh không có túi thì nhờ người khác trong thời hạn. Đổi người không tính lại ngày rời túi, gia phả của đứa con sẽ ghi ai đã chăm mấy ngày.
  - Trang Tổng quan, trang Tinh phương và trang Trải nghiệm đều giao được, truyện viết rõ thì cũng ghi theo. Không có trứng chờ nở vẫn dùng được.
  - Người chăm bị hủy đăng ký thì con non trả lại mẹ sinh có túi; không ai nhận được thì kết thúc nuôi trong túi. Rời cảnh bình thường không bị ảnh hưởng.
  - Cửa sổ xác nhận hủy đăng ký nhân vật sẽ liệt kê số con, trứng chờ nở và thai nhi bị xóa theo.
- **Hạt giống ngủ say** thêm 8 tộc, tổng cộng 52 tộc: Giao Nhân, Kiêu Hùng, Mi-go, Quy tộc, Tị Dịch tộc và Độc Cư Trùng Nhân chắc chắn ngủ, Gặm Nhấm tộc và Shoggoth tùy hoàn cảnh.
- **Trứng mới tự có người chăm**: quyết định một lần theo chủng tộc của người đẻ trứng. Xí Nga tộc và Lục Hành Điểu ưu tiên giao cho người cha được người đẻ trứng nhận định và biết chuyện ấp ôm, không nhìn ra là ai thì người đẻ trứng ấp trước; 13 tộc do người đẻ trứng ấp ôm; Hà Giải tộc và Túc Cụ Trùng tộc dùng túi ấp của mình; còn lại để tại chỗ. Truyện viết rõ thì ưu tiên theo truyện, trứng có từ trước khi nâng cấp không phân lại.
- **Thao tác nhanh trên thẻ trứng**: ba nút `Tự ấp`, `Giao cho người khác`, `Đặt xuống`. Điều nhiệt, vá vỏ và dời tổ nằm trong `Quản lý nâng cao`, cảnh báo vỡ màng và nút bảo dưỡng vẫn luôn hiện.
- **Ghi chép ấp nuôi**: đứa con sẽ nhớ ai đã ấp ôm, ấp túi bao lâu, và phá vỏ lúc đang ở chỗ ai.
- **Bách khoa chủng tộc** thêm 19 tộc, tổng cộng 199 tộc:
  - Thai sinh: Độc Nhãn tộc, A Tu La, Chu Nho, Thụ Lại tộc, Xú Dứu tộc.
  - Noãn sinh: Thụ Yêu, Hoàng Ma, Trường Sinh Dân, Ngạc tộc, Hấu tộc.
  - Noãn thai sinh: Ký Mộc tộc, Hải Điệp tộc, Mandrake.
  - Thai chuyển noãn sinh: Nephalem, Giải Trãi, Ammit.
  - Bất định hình: U Hồn, Tinh Chi Thải, Bố Yêu.

### Điều chỉnh

- **Bốn chiều của quần áo** đổi thành giấu bụng, độ rộng, giữ ấm, dễ cởi, thay cho che chắn, nâng đỡ, sức chứa và thuận tiện trước đây.
  - Trang trạng thái hiện lúc này có đủ ấm không, có dễ vén cởi không. Bụng làm căng vạt áo hoặc quần áo để mở thì lọt gió.
  - Người ấp ôm hoặc ấp túi mặc ấm thì trứng ít bị lạnh hơn.
  - Quần áo cũ tự quy đổi, không ghi độ giữ ấm thì đoán theo tên đồ. Mục nâng đỡ không dùng nữa.
- **Ấp túi** từ 1.5 lần tốc độ đổi thành 2 lần, màng trong cũng hao ít hơn. Phần đã ấp trước khi nâng cấp thì kết toán theo quy tắc cũ.
- **Trữ tinh**: Hải Quát Du tộc, Scylla, Nhung Trùng tộc, Vũ Xà, Hydra, Tây Phương Long, Uyên Giao tộc và Đông Phương Long có thêm khả năng trữ tinh, bán rã từ 30 ngày tới 5 năm.
- **Đổi chéo phôi hình**: Shoggoth đổi thành bất định hình, Yith tộc đổi thành noãn sinh. Thai đã mang thì cứ mang hết như cũ, thai sau mới dùng thiết lập mới.
- **Đổi tên**: Giáp Xác tộc đổi thành Hà Giải tộc, Văn tộc đổi thành Văn Ma, dữ liệu cũ tự cập nhật.
- Thai nhi của Oa tộc đổi thành nam nữ mỗi bên một nửa, rồi chịu ảnh hưởng của nhiệt độ.
- **Hình tử cung**: túi trữ tinh vẽ đối xứng hai bên, chủng tộc chỉ có một buồng trứng thì chỉ vẽ bên phát triển. Vẽ lại biểu tượng và phối màu âm hộ của nhiều tộc.
- Viết lại phần giới thiệu của một số tộc như Tiểu Nhân Bình Thí Nghiệm.
- Cấu trúc bản lưu từ `v27` lên `v28`, bản chụp tầng cũng chuyển theo. Bản lưu sau khi nâng cấp đừng mở lại bằng 1.8.1, nếu không thiết lập quần áo sẽ mất. Hãy sao lưu trước.

### Sửa lỗi

- Yêu cầu API gửi qua proxy của SillyTavern không kèm token xác thực, nên bị SillyTavern từ chối bằng 403 trước rồi mới chuyển sang kết nối thẳng; dịch vụ không kết nối thẳng được thì thất bại vì vậy.
- Bấm “Phân tích hội thoại hiện tại ngay” nhiều lần trên cùng một tầng thì hiệu ứng bị cộng dồn, nhân vật đăng ký sau lần phân tích cũng có thể biến mất.
- Nhận thức về thai của nhân vật dừng ở “nghi ngờ”, không lên được “tin chắc”.
- Ở một số chủ đề, khi mở nhãn triệu chứng thì bong bóng bị đẩy xuống đáy bảng và làm thân máy cao thêm, nay nổi bình thường trên màn hình.

## v1.8.1

### Thêm mới

- **Sa hậu môn, trĩ và nứt hậu môn**: tương ứng với sa tử cung, cũng chia độ I～IV.
  - Táo bón thai kỳ, rặn ở Giai đoạn chuyển dạ 2, sinh tự nhiên, và giao hợp hậu môn với kiếm quá to đều làm nặng thêm. Chênh thể hình từ 2.5 cấp trở lên, hoặc rút cưỡng khi đang khóa, còn gây nứt hậu môn.
  - Từ độ II thì đại tiện không hết, từ độ III thì cũng không nhịn được lâu. Nứt hậu môn hoặc từ độ III trở lên thì đại tiện bị đau và tăng áp lực tinh thần.
  - Độ nhẹ sẽ từ từ hồi phục, từ độ III phải đẩy vào trước hoặc chăm sóc nâng đỡ. Khi táo bón hoặc tiêu chảy thì vết nứt không lành.
  - Hình âm hộ vẽ theo mức độ, trang trạng thái cũng có nhãn “Trĩ”, “Sa hậu môn”, “Nứt hậu môn”.
  - Nhân vật có hậu môn và đường sinh dùng chung lỗ mở thì đều tính là sa tử cung.
  - Trang Hệ thống có công tắc riêng, mặc định bật, không ảnh hưởng qua lại với sa tử cung. Mục “Miễn sa tử cung” ở trang gỡ lỗi dùng chung cho cả hai.
- **Trải nghiệm và quan hệ của Tinh phương**: hồ sơ Tinh phương thêm lần đầu, đối tượng gần nhất, người đang hẹn hò và bạn đời, cập nhật theo truyện, cũng sửa được ở trang Biến số. Hồ sơ cũ chưa ghi lần đầu mà tra được kinh nghiệm tình dục thì bù “không rõ”, không tra được thì hiện “Chưa ghi nhận”, không coi là còn trinh.
- **Lần đầu của hậu môn**: ghi riêng với lần đầu của đường sinh. Phải bật chi tiết cơ quan sinh dục, và hậu môn của nhân vật tách riêng với đường sinh thì mới hiện.
- **Chu kỳ sinh nhật của Tinh phương**: Thần Kỳ, Khí Linh, Chú Phược mạnh tinh lực hơn trong tổng cộng 3 ngày quanh sinh nhật, Bất Tử thì yếu đi. Cần có tuổi và lịch pháp. Bách khoa chỉnh được biên độ, số ngày và mô tả, cũng cho loại phái sinh khác dùng chu kỳ sinh nhật được.
- **Triệu chứng thai kỳ** thêm “tiêu chảy” và “uống rồi vẫn khát”. Tiêu chảy hay gặp hơn quanh lúc sinh, nguyên do để mô hình giải thích theo truyện, không có nghĩa là chắc chắn sắp sinh.
- **Hình cơ thể và hình bên trong giữ màu gốc**: trang Hệ thống thêm công tắc, mặc định tắt. Bật lên thì đặc tả thân thể mang thai, hình âm hộ và hình tử cung không đổi màu theo chủ đề nữa, chỉ nền theo chủ đề.

### Điều chỉnh

- **Cực tính phái sinh** có nhịp riêng theo loại phái sinh, không còn chịu ảnh hưởng trao đổi chất của chủng tộc gốc:
  - Huyết Tộc, Cơ giới, Thú Hóa nhanh nhất, khoảng 1.1～1.3 ngày là đầy; Tự Liệt, Biến Dị, Ma Đạo, Tinh Tế khoảng 2 ngày; Tu Luyện, Bất Tử, Chú Phược, Yêu Quái khoảng 3～4 ngày; Khí Linh khoảng 1 tuần, Thần Kỳ khoảng 10 ngày. Chỉnh được ở Bách khoa.
  - Khi mang thai không còn vừa làm tổ là tăng gấp đôi, mà tăng dần theo khẩu vị của thai. Thai mang huyết mạch phái sinh thì nhanh hơn.
  - Trong thời gian bài xích huyết mạch, cực tính tích nhanh hơn 10～40%. Vừa chuyển hóa thành loại phái sinh thì cực tính nghiêng về dương trước.
  - Một lần nhảy thời gian không đủ dài thì chỉ tích thêm, không coi luôn là đã giải tỏa.
- **Hẹn hò, chia tay, kết hôn, ly hôn** đổi thành đồng bộ hai bên. Bên kia cũng có hồ sơ thì ghi một lần là cập nhật cả hai, không còn cảnh một bên đã ly hôn mà bên kia vẫn đang có gia đình.
- **Sa tử cung từ độ III trở lên** làm tiểu tiện không hết. Từ thai kỳ giữa tới Giai đoạn chuyển dạ 2, lúc tử cung được đỡ căng thì không bị ảnh hưởng.
- **Chủ đề nửa màu** pha nhạt màu thân thể mang thai và âm hộ, dễ nhận ra màu da tự định hơn.
- **Thiết lập chủng tộc**:
  - Dương Loa đổi thành đời sau theo tộc mẹ; Bunyip, Charybdis, Kelpie và Săn Khuyển Tindalos đổi thành đời sau theo tộc cha.
  - Bunyip đổi thành bán nhân hình. Thái Tuế, Dark Young, Flying Polyp và Săn Khuyển Tindalos đổi thành phi nhân hình, thể hình thường trạng của Dark Young đổi thành cấp 7.

### Sửa lỗi

- Khi xử lý sa tử cung mà mô hình điền thừa tham số không dùng tới, trước đây cả lần xử trí bị bỏ qua, nay vẫn kết toán bình thường.

## v1.8.0

### Thêm mới

- **Ấp trứng ngoài cơ thể**: mỗi quả trứng tự tính giờ, không còn chờ mẹ hồi phục xong mới cùng phá vỏ.
  - Có thể ấp môi trường, ấp ôm hoặc đặt vào túi ấp, cũng giao được cho người khác ấp thay. Ấp túi nhanh gấp 1.5 lần, người ấp thay phải có túi ấp.
  - Giới tính của Quy tộc, Trủng Trĩ tộc, Quái Bò Sát loại, Tích Dịch Nhân và Quái Ngư loại chịu ảnh hưởng của nhiệt độ ấp, trước khi phá vỏ hiện “Chưa định”. Không chỉ định nhiệt độ thì theo mùa của lịch pháp.
  - Trứng có thể bị thương. Khi màng trong vỡ, ấu thể ấp đủ lâu thì rời vỏ sớm, chưa đủ thì phải quyết định bảo dưỡng hay từ bỏ, viết trong truyện hoặc bấm nút ở danh sách ấp trứng đều được.
  - Trứng sinh non phải ấp lâu hơn. Ấu thể rời vỏ sớm sẽ thể nhược một thời gian.
- **Bách khoa chủng tộc** thêm 17 tộc, tổng cộng 180 tộc:
  - Thai sinh: Tam Mục tộc, Dực Nhân, Sa Phiên tộc, Hà Ly tộc.
  - Noãn sinh: Văn tộc, Túc Cụ Trùng tộc, Khâu Dẫn tộc, Trủng Trĩ tộc.
  - Noãn thai sinh: Bunyip, Decarabia tộc, Charybdis.
  - Thai chuyển noãn sinh: Kelpie, Độc Giác Thố, Bát Chỉ Ô.
  - Bất định hình: Thái Tuế, Dark Young, Flying Polyp.
- **Tự thử thai**: nhân vật tự thử được bằng que thử, thảo dược hoặc phép thuật, chỉ biết có thai hay không, thử sớm quá thì không ra. Mục “Chuẩn mực” của Bách khoa đặt được thế giới này có cách thử đó hay không, có chuẩn hay không.
- **Độ tin cậy của thuốc**: đặt riêng cho từng loại thuốc. Mô hình chỉ thấy cách nói kiểu “đa số người dùng có hiệu quả, không bảo đảm”, thành bại do hệ thống quyết định.
- **Đưa đẩy làm nặng sa tử cung**: kiếm to hơn bao từ 1.5 cấp trở lên thì làm càng lâu, càng mạnh, sa tử cung càng nặng. Mỗi lần đưa vào tính tối đa 3 giờ, thỉnh thoảng một lần thì thường tự hồi phục.
- **Công tắc sa tử cung**: ở mục “Công tắc chức năng và hình ảnh” của trang Hệ thống, mặc định bật. Tắt rồi thì không xảy ra nữa, hình ảnh và lời nhắc cũng không nhắc tới. Mức độ đã có vẫn giữ, bật lại thì tính tiếp.

### Điều chỉnh

- **Chuyển dạ tự rặn tự nghỉ**: khi thai xuống và lúc đẻ ra, mệt thì nghỉ, lại sức rồi rặn tiếp, bị kẹt thì nghỉ trước. Truyện viết rõ là cố rặn hoặc cố ý dừng thì theo truyện.
- **Thống nhất ảnh hưởng của ngôi thai**: năm phôi hình dùng chung một cách tính, ngôi thai càng lệch thì chuyển dạ càng lâu, càng đau, càng mệt, cũng càng dễ sa tử cung. Bất định hình không có phương vị cố định nên không bị ảnh hưởng. Ở chế độ sinh thật, thai bị khóa thai sinh trong thai chuyển noãn sinh khi nằm ngang cũng sẽ bị kẹt.
- **Sa tử cung do sinh nở** chỉ tính thời gian thật sự rặn, tổng thể nhẹ hơn trước.
- **Trứng chịu được chuyển dạ hơn**: vỏ trứng gánh bớt hao mòn của chuyển dạ lên màng trong.
- 41 tộc noãn sinh vốn có tăng gấp đôi tốc độ thai, đẻ trứng sớm hơn, sau đó ấp ngoài cơ thể. Thai đã mang trước khi nâng cấp thì không đổi.
- **Preset thế giới quan** tăng từ 9 lên 13 bộ, khi áp dụng thì kèm luôn thiết lập bao cao su, thử thai và thuốc sinh sản.
- **13 chủ đề** được thiết kế lại, mỗi chủ đề có phông chữ và hiệu ứng thao tác riêng.
- **Đặc tả thân thể mang thai** vẽ chất da theo chủng tộc, loại phái sinh còn có quầng sáng. Biểu tượng của Cức Bì tộc cũng được vẽ lại.
- **Phong vị triệu chứng** xét phôi hình của thai, chủng tộc không có cơ quan của Nhân tộc thì viết thành cảm giác tương ứng của tộc đó. Triệu chứng đã đặt tên thì dùng tiếp như cũ.
- Độ tin cậy của thuốc tránh thai và tránh thai khẩn cấp dời từ chuẩn mực thế giới sang danh sách thuốc, giá trị tự định tự chuyển qua.
- Cấu trúc bản lưu từ `v26` lên `v27`. Trứng cũ được bù tiến độ ấp, bản chụp tầng cũng chuyển theo. Bản lưu sau khi nâng cấp không nên mở lại bằng 1.7.6, hãy sao lưu trước.

### Sửa lỗi

- Đẩy chuyển dạ một lần nhiều giờ và chia ra đẩy nhiều lần, nay kết quả như nhau.
- Tổn thương thai do chuyển dạ kéo dài chỉ tính thời gian thật sự dùng để xuống.
- Có mô hình viết tham số công cụ ngay cạnh tên công cụ, trước đây bị bỏ qua, nay đọc được.
- Sửa bố cục nút xóa thuốc trên màn hình hẹp.

## v1.7.6

### Thêm mới

- **Bách khoa chủng tộc** thêm Nhân Đà, Bạc Khuyển, Thỉ tộc, Phi Côn, Phong Điểu, Xoang Cức Ngư, Dương Loa, Quả Niêm tộc, Barometz, Ma Kết, Yith tộc và Săn Khuyển Tindalos, tổng cộng 163 tộc. Quái Ngư loại chuyển từ noãn thai sinh sang noãn sinh.
- **Niệu - sinh dục chung đường** là kiểu ngoại khẩu thứ sáu. Hoạt ảnh rỉ tiểu đi theo lỗ mở thật, khi sa tử cung hoặc sinh nở cũng dời theo lỗ mở.
- **Nhận thức nhân vật và góc nhìn trần thuật**: ở trang Tâm trạng xem riêng được nhận thức của bản thân, cách nhìn về người khác, kết quả kiểm tra và lịch sử. Mặc định dùng GM toàn tri, cũng đổi được sang góc nhìn nhân vật. Cách nhìn về người khác chỉ gửi cho mô hình khi hai bên cùng có mặt, mỗi lần tối đa 20 mục, người chơi vẫn xem được toàn bộ ghi chép.
- **Khám thai độc lập** ghi riêng quá trình kiểm tra, lời nói tại chỗ và kết quả khách quan. Nhân vật có thể hiểu sai, cũng có thể hoàn toàn không nghe thấy chẩn đoán. Chỉ kiểm tra thì không làm tăng sức khỏe thai.
- **Cưỡng chế giả thai**: chỉ định được 1～84 ngày truyện qua can thiệp sinh sản. Trang Hệ thống thêm công tắc “Phản ứng giả thai”, tắt rồi thì không kích hoạt giả thai tự nhiên hay cưỡng chế nữa, giả thai đã bắt đầu thì kết thúc như thường.
- **Tăng ích thai kỳ** thay cho triệu chứng “nới dung lượng” trước đây, chăm tốt mới có cơ hội nhận, thai kỳ giữa hay gặp nhất, kéo dài 3～5 ngày, chăm không tốt thì kết thúc sớm:
  - Nhu cầu tích chậm: tinh lực dồi dào (buồn ngủ), hương thơm thai kỳ (mùi), bạn đồng hành trong thai (bầu bạn), bầu ngực dễ chịu (sữa), cực tính ổn định (tộc phái sinh), phần tích theo thời gian của mục đó ×0.7. Điểm cộng chăm thai khi xử lý mục đó được bù lại, không vì ít cơ hội xử lý mà chịu thiệt.
  - Chịu đau: đau do thai máy và cơn gò giả ×0.8.
  - Hào quang thai kỳ: kích hoạt khi có người cha được nhận định ở bên, giao hợp với người đó thì tương hợp tích ×1.25. Chữ hào quang trong lời nhắc không viết đối tượng là ai.
- **Phản ứng bạn thai**: bạn đời biết đối phương mang thai có thể cũng buồn nôn, mỏi lưng, thậm chí đau theo trong lúc chuyển dạ.
  - Không phân biệt Tinh phương hay Noãn phương, chính mình đang mang thai cũng có; cả hai đều mang thai thì mỗi bên tính riêng.
  - Phải có quan hệ hẹn hò hoặc hôn nhân, và truyện viết rõ bạn đời biết chuyện. Sống chung và chăm sóc tích cực làm tăng xác suất, cao nhất 45%; khế ước cộng cảm thì chắc chắn kích hoạt.
  - Chỉ ảnh hưởng miêu tả trong truyện, không đổi trị số nào. Cách viết theo chủng tộc của chính bạn đời.
  - Khi bạn đời phản ứng còn nhiều hơn người mang thai, thỉnh thoảng sẽ nhắc một câu tương phản.
  - Tắt được ở mục “Công tắc chức năng và hình ảnh” của trang Hệ thống, mặc định bật.
- **Biến tốc cơ thể** chia ba nhánh: thai kỳ, sinh nở và hồi phục, nhu cầu, không ảnh hưởng nhau, cũng không đổi thiết lập chủng tộc:
  - Viết thẳng được cả thai kỳ mấy ngày, nhanh nhất một ngày là đủ tháng, cũng có thể mang thai nhiều năm. Nhánh nào cũng đặt 0 để dừng lại được.
  - Thần linh gia hộ, lời nguyền, dị cảnh, ẩn mình và các tình huống tương tự được ghi thành trạng thái có tên, nguyên nhân và thời hạn; loại có hạn giờ và loại theo thai này tới hạn thì tự kết thúc.
  - Tổng quan của trang theo dõi thêm “Điều chỉnh nhịp”, chỉnh được bội số, thêm, ghi đè hoặc gỡ trạng thái. Trạng thái do người chơi đặt thì mô hình theo dõi không sửa được. Trang Đăng ký cũng điền trước được.
- **Xử trí sinh sản** ghi được tổn thương hoặc sửa chữa của chức năng nhau thai, nhân cộng sinh và vỏ trứng. Màng ối và cổ tử cung chỉ chủ động sửa được, hao mòn do hệ thống kết toán. Xử trí sa tử cung, tăng giảm nước ối và phương châm chăm sóc trước sinh cũng gộp vào đây.
- **Chuyển giới thai nhi**: khi truyện đổi giới tính của thai trong bụng, chỉ định được là thai nào.

### Điều chỉnh

- Đổi nhân vật hoặc cuộc trò chuyện thì xóa đặc tả hoạt ảnh của nhân vật trước. Đổi kích thước máy tính bảng thì định vị lại bảng để khỏi tràn cửa sổ.
- Ở bố cục hẹp chữ lớn, tiêu đề thanh trượt đăng ký xuống dòng được, nhãn nguồn sách thế giới theo màu chữ của chủ đề, khoảng cách giữa các công tắc hệ thống cũng rộng hơn.
- Nhân vật chưa ghi tuổi thì mặc định là `null`, không tự bù tuổi hay sinh ngẫu nhiên ngày sinh theo thời gian. Tuổi đã ghi thì cộng dồn như thường. Khi đăng ký thì theo thiết lập nhân vật mà xét đã trưởng thành hay chưa.
- Quần Cư Trùng Nhân và Quả Niêm tộc đổi sang bóng nghiêng của kiến chúa và ong ký sinh. Vân cuộn và hình thoi ở bụng Quả Niêm tộc lần lượt tượng trưng cho côn trùng cánh vặn và khuẩn linh.
- **Giả thai tự nhiên** được phán khi Giai đoạn hoàng thể kết thúc. Nhân vật phải bắt đầu nghi hoặc tin mình có thai trong chu kỳ đó, hoặc xác nhận lại ý nghĩ này, và nhận thức lúc đó vẫn còn hiệu lực. Xác suất kích hoạt cao nhất 30%, kéo dài 7～84 ngày truyện. Giả thai cũng có thể gây phản ứng bạn thai.
- Lời nhắc theo dõi nạp phần giải thích theo giai đoạn của nhân vật và công tắc chức năng. Khi sao chép tuyến chính, bài dài đã kết toán và trùng với tin nhắn gần đây chỉ gửi một lần, giữ bản có đánh dấu trạng thái tầng.
- Giới hạn trên của mọi nhu cầu đều là 150, không còn trường hợp lên tới 200.
- Khẩu vị lạ thai kỳ, thèm uống thứ lạ, đầy hơi đổi thành triệu chứng cơ thể, chỉ có thể cảm, không ảnh hưởng trị số.
- Giới hạn tốc độ thai tăng từ 30 lần lên 280 lần. Hồ sơ cũ từng bị kẹp ở 30 lần thì về sau sẽ nhanh hơn trước.
- Mỗi lần diên sản, độ khép cổ tử cung đều đầy trở lại.
- Thai Quái Ngư loại đang mang trong bản lưu cũ giữ nguyên phôi hình và cách sinh trưởng, thai mới mang mới theo thiết lập mới.
- **Hải Mã tộc** và **Ma Kết** được đưa vào nhóm tộc mặc định có túi ấp, đồng thời cập nhật giới thiệu trong Bách khoa và phần giải thích túi ấp của cơ quan sinh dục (Hải Mã tộc ghi rõ con đực mang thai trong túi bụng).
- Cấu trúc bản lưu từ `v25` lên `v26`: dọn phần nới dung lượng cũ, nhu cầu vượt 150 hạ về 150, phong vị triệu chứng cùng ý nghĩa vẫn dùng tiếp. Bản chụp tầng cũng chuyển theo.

### Sửa lỗi

- Khi nâng cấp từ bản cũ, hệ thống cập nhật lời nhắc theo dõi gốc nhận ra được, giữ bản người chơi đã sửa. Nếu từng tự sửa lời nhắc, hãy kiểm tra: chỉ khám thai thì dùng `bsReproductiveExam`, điều trị thật mới dùng `treatment` của `bsFetalEvent`.
- Tắt mang thai hộ, thai quy hoặc diên sản rồi thì mô hình theo dõi có trả về lệnh cũ cũng không thực hiện.
- Sau khi thứ tự thai đổi trong cùng lượt, cấy thai trong thai vẫn trỏ tới vật chủ đã chỉ định ban đầu. Thai trong đã tách riêng thì không biến mất vì vật chủ bị gỡ.
- Nhịn được điềm báo sinh trở lại rồi thì cổ tử cung không còn dừng ở trạng thái đã mềm, mà bù lại phần tự nhiên mất đi trong lần tiền triệu này.
- Trứng ở thai kỳ cuối ít nhất giữ 1% vỏ, không vì va đập mạnh hay hao mòn đường sinh mà thành không vỏ.
- Cuộc trò chuyện trùng tên của các thẻ nhân vật khác nhau không còn dùng chung dữ liệu theo dõi. Trước đây chỉ nhận tên tệp trò chuyện, hai thẻ cùng có cuộc trò chuyện tên “Chương 1” thì ghi đè nhau, xóa một bên cũng xóa luôn bên kia. Dữ liệu cũ tự nối lại khi mở cuộc trò chuyện lần sau. Nếu dữ liệu các cuộc trò chuyện trùng tên đã lẫn vào nhau thì không tự tách được, xin tự kiểm tra.
- Đổi tên cuộc trò chuyện rồi thì dữ liệu theo dõi của tên tệp cũ không còn nằm lại trong `settings.json` của SillyTavern. Đổi tên thẻ nhân vật thì dữ liệu theo dõi cũng đi theo.
- Khi cùng một cuộc trò chuyện mở ở hai thẻ trình duyệt, thẻ cũ để không không còn ghi đè nhân vật vừa đăng ký hay kết quả theo dõi của thẻ kia. Trước đây chỉ cần mở cuộc trò chuyện là bị coi là “thẻ này đã sửa”, lần lưu sau sẽ ghi cưỡng dữ liệu cũ trở lại.

## v1.7.5

### Thêm mới

- **Dịch thai của năm phôi hình** thay đổi theo tuổi thai, nuôi dưỡng và phôi hình. Thai chung túi dùng chung nước ối, noãn sinh giữ dịch trong trứng, noãn thai sinh nở trong tử cung rồi thì sữa tử cung bù vào dịch buồng tử cung, thai chuyển noãn sinh khi kết vỏ thì lượng dịch hạ xuống, bất định hình thì dùng môi chất cộng sinh. Lượng dịch ảnh hưởng tới bụng bầu, thai máy, chuyển ngôi và va đập mà mẹ cảm nhận.
- **Vỡ ối và ra máu báo** phán riêng. Khi vỡ ối thì trào ra một phần nước ối trước, sau đó rỉ liên tục. Ra máu báo và vỡ ối trong cùng một lượt thì gộp thành vỡ ối lẫn máu. Nở trong tử cung không bị coi là mẹ vỡ ối.
- **Độ khép cổ tử cung** giảm theo thai trình. Gánh nặng vượt mức ở thai kỳ giữa và cuối, thai to nằm thấp và nước ối nhiều đều làm hao nhanh hơn, và được hiệu chỉnh theo số thai thường trạng và phần của một thai ở chủng tộc mẹ. Góc dưới trái hình tử cung phóng to xem được nút nhầy và phần niêm phong diên sản.
- **Cổ tử cung khép không kín và khởi phát sớm**. Sau khi đồng hồ sinh nở mở, độ khép dưới 40 làm hạ ngưỡng cảnh báo và ngưỡng khởi phát của áp lực tử cung, hạ tối đa 20 điểm phần trăm. Ở thai kỳ cuối khi đồng hồ chưa mở, độ khép dưới 20 cũng có thể vào Tiền triệu chuyển dạ sớm. Tiền triệu vẫn mặc định 48 giờ, nút nhầy rơi ra không ép vỡ ối hay sinh ngay.
- **Suy cổ tử cung ở thai kỳ giữa**. Thai kỳ giữa mà độ khép dưới 20 cũng có tỷ lệ nguy hiểm như vậy, kích hoạt thì cổ tử cung mềm ra không đau rồi sẩy thai; miễn sẩy thai thì chặn được. Ở thai kỳ giữa và thai kỳ cuối trước khi đồng hồ mở, khi độ khép vượt qua mốc 40, 20 thì hiện trước các thể cảm như trằn bụng dưới, dịch tiết nhiều hơn và nhắc rủi ro. Với số thai và cân nặng thai thường trạng thì không tộc nào kích hoạt, chỉ đa thai hoặc thai to có gánh nặng cực đoan mới có rủi ro.
- **Dưỡng thai và giục sinh nối vào cổ tử cung**. Dưỡng thai làm chậm việc cổ tử cung mềm đi trong thai kỳ, nhưng phần đã mềm thì không hồi lại. Thuốc giục sinh lần nào cũng làm cổ tử cung mềm hơn, càng mềm càng dễ khởi phát, chưa khởi phát thì dùng thêm được; khi chuyển dạ mà cơn gò yếu thì thuốc giục sinh chuyển sang tăng cơn gò, đổi lại là đau hơn.
- **Giai đoạn chuyển dạ 3 thải mô từng phần**. Nhau thai, nhân cộng sinh, tàn thể chuyển hóa, mảnh vỏ trứng và màng trứng sót xếp hàng theo mức sót lại. Khi bật sinh thật và nhân vật có mặt, phần sót cấp ba tới lượt thải thì bị tắc. Điện thoại nhỏ sẽ nhắc phải lấy ra bằng phẫu thuật, chờ hay rặn đều vô hiệu. Chỉ xử trí mô hậu sản thì không cộng kinh nghiệm sinh hay phẫu thuật, cũng không để lại sẹo mới.
- **Danh sách tử cung trên điện thoại nhỏ** chia hai trang “thai nhi” và “cơ quan nuôi dưỡng”. Thẻ thai nhi hiện màng vỏ, mức lượng dịch và quan hệ chung túi. Trang cơ quan liệt kê đối tượng được nuôi, hiện riêng lượng sữa trong buồng tử cung và tình hình cấp sữa của từng thai, vào Giai đoạn chuyển dạ 3 thì tự chuyển sang danh sách chờ thải.
- Thêm sự kiện tăng giảm nước ối một lần, chỉnh được lượng dịch thực tế của túi thai chỉ định theo truyện. Cùng một bể dịch trong cùng ngày truyện, cùng một chiều chỉ có hiệu lực một lần. Trang gỡ lỗi cũng chỉnh được lượng dịch, độ khép cổ tử cung và tiến độ thải mô hậu sản.

### Điều chỉnh

- **Tăng sức chịu tải của các tộc sống dưới nước nhiều trứng**: Hải Quát Du tộc 0.25 → 0.65, Thủy Mẫu tộc 0.5 → 0.65, Scylla 0.3 → 0.45, Hải Mã tộc 0.4 → 0.8. Một lần cực khoái mang đầy lứa trứng, thêm một cặp song thai cùng trứng, sẽ không còn sẩy thai vì suy cổ tử cung; số thai cực đoan vẫn có rủi ro. Tăng sức chịu cũng làm Nhân tộc và các tộc khác mang thai của bốn tộc này đỡ vất vả hơn. Giới thiệu của Đại Thú tộc bổ sung: song thai thường khởi phát sớm để vào túi, từ tam thai trở lên dễ vượt sức chịu của tử cung.
- Tính riêng bất thường nuôi dưỡng của nhau thai và cạnh tranh đa thai. Cạnh tranh đa thai chỉ chiếm ba phần mười trọng số trong công thức nước ối của nuôi dưỡng nhau thai, công thức nuôi dưỡng của sinh trưởng thai giữ nguyên.
- Chữ của bảy cấp sinh lực và áp lực tinh thần đổi sang nền thể lực và cường độ phản ứng cảm xúc, mô tả khuynh hướng lâu dài của nhân vật, công thức cấp bậc không đổi.
- Preset mô tả trạng thái mang thai (`pregnantDescription`) giữ cấu trúc năm cột, thu gọn hướng dẫn “Nuôi dưỡng” và “Rủi ro” thành chi tiết cảm quan, đặc trưng phi nhân và mạch truyện, không còn ghi đè trị số dịch thai, vỡ màng, cổ tử cung và sức khỏe mà hệ thống đã theo dõi (preset cũ chưa sửa tay thì tự nâng cấp).
- Ba cự thú được thống nhất tên và phân lại phôi hình, thể hình thường trạng đều chỉnh thành cấp 7 (trạng thái biến hóa cấp 6), noãn kèm đều là 0, và tên cũ tự chuyển theo cấu trúc bản lưu `v23 → v24` (gồm bản chụp và Tinh phương):
  - **Hồng Thú tộc** (trước là `比蒙族`, trên cạn, thai sinh)
  - **Khung Bằng tộc** (trước là `雷鸟`, trên trời, đổi thành **noãn sinh**, vẽ lại biểu tượng bảy mảnh chim bằng xòe cánh và chỉnh lại tốc độ thai, sức chịu của noãn sinh)
  - **Uyên Giao tộc** (trước là `利维亚桑族`, dưới biển, đổi thành **noãn thai sinh**, chỉnh lại tốc độ thai và sức chịu của noãn thai sinh, nở trong cơ thể rồi hoàn toàn do sữa tử cung của mẹ nuôi)
- **Cảnh Thiên tộc** (noãn thai sinh → **thai chuyển noãn sinh**): giữ di truyền Thư hạch, cùng trứng 60% và đình dục 90 ngày, chỉnh tốc độ thai, hệ số hồi phục và đường cong sinh trưởng `peak`, có cả hai đường: cây mẹ ra hoa kết quả và lá rụng về cội khi rời thành.
- **Yêu Tinh** (noãn sinh → **thai chuyển noãn sinh**): giữ hình tinh quái nhỏ nhắn có cánh và đường cong sinh trưởng `peak`, có cả hai đường hợp lý là thai sinh và rời thành kết trứng, hệ số hồi phục chỉnh thành `1.8` (vẫn để Hydra hồi phục nhanh nhất trong nhóm thai chuyển noãn sinh); **Kê Xà tộc** vẫn là **noãn sinh** và không có túi ấp; số suất của năm nhóm phôi giữ cân bằng `38 / 38 / 25 / 25 / 25`.
- Bảng đối chiếu phồn thể - giản thể bổ sung `鹏鵬渊淵`, cập nhật đồng bộ tên tương ứng trong preset âm hộ và preset thế giới quan.
- Cấu trúc bản lưu từ `v24` lên `v25`, bản lưu cũ tự bù dịch thai và độ khép cổ tử cung còn thiếu, giữ giá trị không vốn có, khi nạp thì không phát bù sự kiện.

### Sửa lỗi

- Khi nhảy thời gian mà giữa chừng có vỡ màng, nở, chuyển vỏ hoặc sinh ra, dịch thai được kết toán theo từng đoạn thời điểm sự kiện. Phần hao cổ tử cung do nước ối quá nhiều cũng chỉnh từng giờ khi lượng dịch hạ xuống.
- Tránh ghi lặp phần mất do vỡ ối thành sự kiện giảm nước ối. Thai kỳ hỗn hợp thì phán vỡ ối và rò rỉ theo từng túi, lời nhắc chỉ đánh dấu thai mà nhân vật đã nhận ra.
- Giảm việc nhắc rò rỉ lặp lại khi đẩy liên tục trong thời gian ngắn, và phân biệt trào ra lần đầu, rỉ liên tục và sữa buồng tử cung rỉ ra.

## v1.7.4

### Thêm mới

- Chủng tộc dựng sẵn tăng từ 129 lên 151 loại (thai sinh 38, noãn sinh 38, noãn thai sinh 25, thai chuyển noãn sinh 25, bất định hình 25; di truyền Thư hạch và Hùng hạch cân bằng 18／18), bổ sung đủ biểu tượng bảy mảnh và preset điểm ảnh âm hộ cho cả 151 loại; Tỳ Hưu được đưa vào nhóm mặc định có túi ấp.
- Bách khoa thêm “ghi đè tên tộc” (`displayName`): tự đặt được tên dịch và giới thiệu cho bất kỳ chủng tộc dựng sẵn hay loại phái sinh nào, danh mục trong lời nhắc và kết quả đăng ký, theo dõi trả về đều đối chiếu được hai chiều.
- Trang chuẩn mực và danh sách thuốc của Bách khoa thêm 9 preset thế giới quan (Tây huyễn vương đạo, nữ quái Nhật Bản / dị giới, tiên hiệp Đông phương / yêu quái, Furry / thế giới thú nhân, đô thị hiện đại / chuyện linh dị, khoa học viễn tưởng / hành tinh lạ, đại dương / kỳ ảo quần đảo, sinh thái trùng thực vật / hầm ngục, chỉ Nhân tộc + phái sinh (hiện đại / ABO)), có “Áp dụng / + Thêm / Xóa hết” và mặc định kéo theo danh sách thuốc tương ứng.

### Điều chỉnh

- Dọn tên cũ và tự chuyển theo cấu trúc bản lưu `v22 → v23`: Tâm Yểm → Tulpa, Hoa Căn Uẩn Đào → Hoa Căn Uẩn Quả, Hùng Nhân tộc → Ursa, Thử Nhân → Gặm Nhấm tộc, Đoạt Tâm Ma → Xúc Tu Quái (chỗ cũ do Thanh Linh tộc thay vào); chỉnh toàn diện đường cong sinh trưởng thai của năm hệ và tham số phát tình của Thú Nhĩ tộc.
- Trang Hệ thống và trang Bách khoa đổi sang chia nhóm bằng ngăn gập thống nhất, và dời 5 giới hạn sự kiện thai nhi / ghi chép nhận thức / lời nhắc ghim từ “chuẩn mực sinh sản của thế giới” về trang Hệ thống.
- Phần đáy của chủ đề Hơi nước đổi thành đế bánh răng đồng thau 12 răng khóa đúng tâm nút Home và lỗ lá sách xả hơi bằng đồng hai bên, chỉ khi bấm Home mới phun một luồng hơi trắng ấm, và đồng bộ ngay với chế độ tĩnh của “hoạt ảnh chờ hình tử cung”.
- Đặc tả thân thể mang thai từ lúc bụng trống tới thai kỳ sớm thu nhẹ số hàng ở đoạn eo từ dưới ngực tới xương chậu (tránh rốn, giữ dáng ngực và điểm ảnh vuông, bụng lớn dần thì trở về tỷ lệ cũ một cách mượt), và tăng nhẹ tương phản của chỗ lõm rốn khi bụng trống.

### Sửa lỗi

- Sửa lỗi nhãn `[Ghi đè toàn cục]` trong “chuẩn mực sinh sản của thế giới” bị gãy thành hai dòng làm vỡ bố cục trên màn hình hẹp.
- Sửa lỗi trang Hệ thống đổi sang chế độ tĩnh mà không áp dụng ngay cho thân máy chính và hiệu ứng quả cầu nổi; sửa chữ ghi trên danh sách thuốc mặc định (chín loại thông dụng).

## v1.7.3

### Thêm mới

- Thai sinh, noãn sinh, noãn thai sinh, thai chuyển noãn sinh và bất định hình dùng chung ngân sách nuôi dưỡng của mẹ. Thai kỳ hỗn hợp phân bổ theo nhu cầu của từng thai và cơ quan, tua nhanh cũng xử lý những thay đổi nuôi dưỡng xảy ra trong khoảng đó.
- Noãn sinh tích dần noãn hoàng và kết vỏ. Thai chuyển noãn sinh có thể giữ nuôi dưỡng qua nhau thai hoặc rời thành chuyển trứng, chuyển rồi thì thừa kế phần dự trữ. Trứng chung vỏ qua đường sinh theo tổng trọng lượng, trứng đạt chuẩn ra đủ thì vào danh sách chờ nở, kết thúc hồi phục hậu sản thì nở.
- Bất định hình lấy dưỡng chất bằng nhân cộng sinh, có thể trôi dạt, bám rễ, ký gửi, hợp dòng, phân tách, tan rã và ngưng tụ lại. Gõ có thể cầu viện hoặc nuôi ngược lại.
- Cửa vào khung chậu dời tới độ sâu trung tâm, vị trí thấp của mọi hàng đều tranh được. Hình tử cung hỗ trợ khóa nhau giữa các hàng và phối màu theo chủ đề cho cơ quan nuôi dưỡng.

### Điều chỉnh

- Tuyến chính và theo dõi dùng chung quy tắc thai kỳ, bổ sung giải thích theo phôi hình thấy được và tình huống của lượt đó. Thai kỳ lớn thì gộp trường trùng lặp, giữ dữ liệu của từng thai.
- Ngân sách tiêm vào tuyến chính của biểu tượng pin đổi mặc định thành 8,192 token, thiết lập đã lưu vẫn dùng tiếp. Chỉ ảnh hưởng phần hiển thị mức dùng, không cắt lời nhắc hay đổi giới hạn đầu ra của mô hình.

### Sửa lỗi

- Sửa giới hạn khi trợ sinh phá màng, tắc do nhau tiền đạo hoàn toàn và dùng thuốc dưỡng thai, thống nhất quy đổi thai trình và bàn giao đơn vị sinh nở.
- Ngăn tuyến chính lấy dữ liệu ẩn qua tóm tắt sinh lý hoặc lẫn vào ký ức theo dõi, tránh khi nhiều người cùng cảnh thì kích hoạt nhầm quy tắc tình huống của nhân vật khác.
- Sửa các lỗi: chữ cảnh báo khóa nhau bị cắt trên màn hình hẹp, số đếm của yêu cầu cũ ghi đè mức dùng mới.

- Trong thời gian mang thai do thụ thai từ bể hỗn hợp, đẩy thời gian đôi khi báo “điều phối bể hỗn hợp không đẩy được thời gian hoặc không sinh sự kiện”, sau đó lần đẩy nào cũng kẹt, quay lui cũng vô ích. Tuổi thai cộng dồn từng đoạn thiếu một phần lẻ cực nhỏ nên không tới được ranh giới giai đoạn (các giai đoạn thai kỳ, điểm gãy của đường cong dị kỳ, cửa sổ dị kỳ, diên sản tới hạn); khi số phút của đồng hồ truyện lớn (ví dụ đã chuyển bản lưu), phần thiếu này còn nhỏ hơn vạch chia mà đồng hồ phân biệt được, nên lịch trình không đẩy được. Nay ranh giới kiểu này được coi là đã tới, tuổi thai căn thẳng rồi đẩy tiếp như thường; phép kiểm dung hợp khi thụ tinh đủ một ngày cũng đổi sang xét theo phút, bịt luôn lỗ hổng cùng loại.

## v1.7.2

### Thêm mới

- Không gian tử cung ba chiều: mỗi hàng bảy ô (đỉnh A, B; giữa C, D, E; thấp F, G), mỗi hàng nhiều nhất năm thai, số hàng dài ra phía sau theo `ceil(số thai / 5)`; cả tử cung chỉ có một cửa vào khung chậu H, chỉ nối với F, G của hàng trước nhất.
  - Thai nhi lưu hàng của mình (`row`) và ô trong tầng (`lane`), độ cao vẫn là `descentStage`. Tương tác anh chị em, chèn ép, gõ cơ quan, cảnh anh chị em ngoài ống kính và hình tử cung dùng chung một bản vị trí.
  - Liền kề chỉ tính ô kề trong cùng hàng, hoặc cùng ô ở hàng trước sau; cách một thai khác thì không đạp, đẩy hay giành ăn của nhau được.
  - Đổi chỗ đi từng hàng một: hàng sau chỉ đổi một tiến một lùi với thai cùng ô ở hàng trước, ô bên kia để trống cũng không được tiến thẳng. Cùng túi (mềm) đổi xong thì cả nhóm vẫn phải liền nhau, cùng vỏ (cứng) thì cả quả dời song song hoặc lật, vi phạm thì hủy cả lần đổi.
  - Chỉ khi thật sự sinh ra mới bù từng hàng (mỗi lần một thai tiến nhiều nhất một hàng), hàng trống mới bị rút. Bản lưu cũ được bù ô theo độ cao và thứ tự gốc ở lần đẩy đầu tiên; sau đó vẽ lại, đọc bản lưu, đảo thứ tự mảng đều không đổi vị trí.
  - Hình tử cung chỉ vẽ hàng trước nhất (Z0), trái phải xếp theo ô; noãn kèm không bao giờ vẽ.
- Đa thai giành vào khung chậu: hai thai ở F, G cùng muốn xuống thì phán thắng thua theo sức cạnh tranh `E = thể hình × hoạt động × sức khỏe × độ khớp ngôi thai × ra tay trước`, cơn gò càng mạnh thì bên trội càng lợi (tỷ lệ thắng kẹp trong 15%～85%). Chỉ Tiền triệu chuyển dạ mới giằng co: khi giằng co trừ sinh lực của mẹ (2 × hệ số chịu lực), hai thai mỗi bên ghi một ký ức xô đẩy; chọn bổ sung ở Giai đoạn chuyển dạ 1 và khoảng nghỉ của đa thai thì quyết ngay trong lượt. Tính lại cùng lượt hay đọc bản lưu thì không gieo lại, không xét thứ tự mảng hay ô trái phải.
- Trứng hai lòng đỏ khác trứng: hai quả trứng riêng của noãn sinh hoặc noãn thai sinh cùng kỳ có cơ hội gộp thành một trứng hai lòng đỏ (`clamp(0.04 × √số trứng mỗi lứa thường trạng, 0.04, 0.12)`, thuốc thúc thể khảm nhân thêm 1.5／2／3, chặn ở 35%).
- Noãn thai sinh đổi thành ăn hết noãn hoàng mới nở:
  - Bỏ việc phá vỏ theo giờ định sẵn ở thai kỳ cuối. Mỗi thai tiêu noãn hoàng theo ngày thai hữu hiệu, bội số tuổi thai, kiểu sinh trưởng, cân nặng thai và hoạt động trong ngày của chính nó; thai chuẩn kiểu đều đặn ăn hết vào khoảng ngày 196.
  - Mỗi noãn hoàng khi lập ra mang chênh lệch cá thể cố định ±12% (tính lại cùng một noãn thì kết quả không đổi), nhiều lòng đỏ chung vỏ tự nhiên có trước sau, mạnh yếu.
  - Trứng riêng ăn hết thì nở; nhiều lòng đỏ chung vỏ thì phải đợi quả cuối ăn hết mới nở cả vỏ. Thai ăn hết trước chờ trong màng trứng, mỗi ngày thai hữu hiệu trừ 1.5 sức khỏe; lúc này gõ knock đổi thành “gõ màng trứng” (cả vỏ −0.05, không bù), sức khỏe tụt dưới 40 thì không giữ vạch dừng 0.4 nữa, xác suất gõ màng ngoài ống kính tăng gấp đôi và có mức sàn (sức khỏe dưới 25 ít nhất 40%, còn lại ít nhất 25%, chặn ở 50%; mẹ rời cảnh vẫn giảm như cũ), ngày yên tĩnh cũng gõ, mòn thủng thì cả quả nở sớm.
  - Khi nở, các thành viên chung vỏ ghi cho nhau “lớn lên trong cùng một màng trứng”; không tính là mẹ vỡ ối.
  - Khi dưỡng thai / cố màng loại mạnh còn hiệu lực và độ nguyên vẹn màng trứng còn từ một nửa trở lên, noãn hoàng ăn hết cũng không tự nở mà chờ trong màng trứng (như trên: mỗi ngày −1.5, gõ màng trứng); sức khỏe tụt dưới 40 thì mỗi lần gõ mất 0.08 (bình thường 0.05), đói quá thì dễ phá màng thuốc hơn (hiệu chỉnh vòng hai: đơn thai dùng cố màng mạnh trọn kỳ có sức khỏe thấp nhất khoảng 24, song thai khoảng 16, đa phần tự phá màng nở ra trước khi sinh). Không kịp phá màng thì chờ tới lúc sinh rồi ra đời kèm màng. Ngừng thuốc hoặc hết tác dụng thì lần đẩy sau nở như thường. Mức nhẹ và vừa không chặn.
- Sữa tử cung: noãn thai sinh nở trong tử cung thì chuyển sang ăn sữa tử cung do mẹ tiết ra (mẹ không cần phải là noãn thai sinh).
  - Cung = bể nền × bội số dinh dưỡng, sinh lực, diên sản (0.25～1.35). Số thai không vượt lứa thường trạng của chủng tộc mẹ thì bể nền chính là số lứa thường trạng; vượt thì kích thích đa thai bù thành `√(số lứa thường trạng × số thai)`, nhiều nhất 2.5 lần lứa thường trạng.
  - Các thai chia theo 70% nhu cầu, 30% cạnh tranh, mỗi thai ăn tới 1.35 lần là nhiều nhất.
  - Độ thích ứng hấp thu của mẹ với từng thai chia năm bậc: thuần chủng (mẹ vốn noãn thai sinh, mẹ và thai cùng một tộc thuần) 1.10, lai cùng phôi hình (mẹ noãn thai sinh, thai có máu tộc khác) 1.00, lai khác phôi hình (mẹ không phải noãn thai sinh) 0.85, mang thai hộ cùng phôi hình 0.78, mang thai hộ khác phôi hình 0.68. Tỷ lệ cung cầu quy theo độ thích ứng, sữa xin thêm bằng cách gõ thành tử cung cũng vậy. Không lưu trường riêng, mỗi lần đều xét ngay theo chủng tộc và thân phận mang thai hộ.
  - Sức khỏe tăng giảm mỗi ngày thai hữu hiệu theo tỷ lệ cung cầu (ăn một nửa −1.5, ăn đủ 1.35 lần +0.7), chăm sóc ăn uống không còn trực tiếp cộng trừ sức khỏe của các ấu thể này.
  - Chăm sóc thường thì mẹ Nhân tộc mang thai noãn thai sinh có huyết thống Nhân tộc: tỷ lệ cung cầu của đơn thai khoảng 86%, song thai khoảng 67%, tam thai khoảng 57%, mười thai khoảng 38% (hiệu chỉnh vòng hai).
- Ăn bù bằng noãn kèm: thiếu sữa thì ăn noãn kèm của mình trước, rồi xin anh chị em nằm kề (tìm đứa vốn chung vỏ trước), bị từ chối và sức khỏe dưới 40 mới giành; mỗi thai mỗi ngày thai hữu hiệu nhiều nhất một quả. Đứa đang giữ mà sức khỏe dưới 40 thì quả cuối không chia, cũng không giành được.
  - Một quả hồi `clamp(lượng noãn gốc × 100, 4, 18)` điểm sức khỏe, chặn ở 100; lượng noãn ăn vào chỉ đổi 25% thành cân nặng thai, tránh ăn noãn lớn quá nhanh lại cần nhiều sữa hơn.
  - Thiếu sữa và sức khỏe ≤ 40 thì ăn được; cao hơn 40 thì khoảng thiếu tới 50 phải chứa đủ phần lợi của cả quả mới ăn.
- Gõ thành tử cung: ấu thể đã nở ở hàng trước nhất gõ thành trước, ở hàng sâu nhất gõ thành sau (hàng giữa không với tới). Khi thiếu sữa thì khiến mẹ tiết thêm một chút (60% bù cho thai gõ trước, 40% cho cả lứa, chỉ bù tới no), mẹ cũng đói và khát theo; tuần thai đủ lớn thì tiện thể đẩy áp lực tử cung lên, giục sinh. Nhiều thai cùng gõ trong một lượt thì cộng hưởng theo 1/√n, mỗi sáu giờ lượng sữa thêm nhiều nhất 0.2 lứa thường trạng, áp lực tử cung thêm nhiều nhất 6%.
- Đồng hồ sinh nở của noãn thai sinh: mỗi ấu thể tính 1 phần tín hiệu; áp lực tử cung tự nhiên nhân với bội số trưởng thành của đàn ấu thể (trước ngày thai 196 là 0, nở càng nhiều càng gần 1), quá hạn thì có mức sàn. Thai kỳ hỗn hợp thì tính trọng số theo tỷ lệ tín hiệu.
- Ra đời kèm màng: trứng màng mỏng sinh ra khi chưa nở, gánh nặng lên đường sinh = tổng cân nặng thai chung vỏ × (0.70 + 0.15 × độ nguyên vẹn màng trứng); mỗi mốc chuyển dạ (vào khung chậu, xong Giai đoạn chuyển dạ 1, vào đường sinh, phần ngôi ló ra) mài màng một lần, hao mòn = trị số nền của mốc × hiệu chỉnh cân nặng thai × hiệu chỉnh cơn gò (áp lực tử cung càng sát giới hạn thì mài càng nhiều, 0.85～1.15 lần), mòn thủng thì vỡ màng ngay tại vị trí đó (đã vào đường sinh thì cả nhóm bị khóa, cùng sinh ra, ghi “vỡ màng trong lúc chuyển dạ”). Con ra đời kèm màng được bù `min(10, noãn hoàng còn lại × 10)` sức khỏe, hồ sơ ra đời ghi “ra đời kèm màng”. Sinh phẫu thuật thì không trừ bù hao mòn đường sinh.
- Cân nặng qua đường sinh của cả quả trứng: trứng chung vỏ tính giờ chuyển dạ, đau và mệt do rặn theo tổng cân nặng các thai, không cắt về giới hạn 3 của đơn thai, không ghi ngược vào cân nặng từng thai.
- Đồng bào tương tàn (chỉ với noãn thai sinh đã nở): ấu thể chạm đáy vẫn thiếu sữa, không lấy được noãn kèm, bên cạnh lại có anh chị em khỏe hơn rõ rệt (sức khỏe ≥ 25 và cao hơn đứa chạm đáy ít nhất 15 điểm) thì lần đẩy chỉ ghi lại nguy cơ, giữ nguyên tại chỗ, trang theo dõi nhắc trong bụng xao động. Chỉ khi sau đó tuyến chính dùng `bsAssistFetalPosition action=devour` và qua được phép kiểm lại thì mới thực hiện; trong Tiền triệu chuyển dạ và chuyển dạ thì không phán, điều kiện mất đi thì tự gỡ.
- Anh chị em tranh đấu trong tử cung (ngoài ống kính): cả lượt dùng chung bản chụp trước tương tác, bên khởi xướng và hàng xóm đều xáo ngẫu nhiên; thiếu dưỡng thì lo sống trước (giành sữa cùng bể hoặc phần nhau thai dùng chung, không có gì để giành mới xô đẩy), đứa dư sức thì nhường ăn hoặc giúp đứa bị đè đẩy ra; cả lứa mỗi ngày nhiều nhất `min(4, ceil(số thai / 5))` cặp, mỗi thai một lượt chỉ tham gia một cặp. Nuôi dưỡng riêng thì không chuyển khoản giữa các cơ quan. Chuyện anh chị em “giành sủng ái” để mô hình tự diễn tại chỗ, chương trình không đặt quy tắc thiên vị.
- Mở rộng ký ức thai nhi: nhường ăn / được nhường, giành ăn / bị giành, bảo vệ / được bảo vệ, xin ăn bị từ chối, chung vỏ, được cứu, gõ thành tử cung. Mô hình theo dõi nhận ký ức bằng lời thường (anh chị em viết là “thai thứ N” mà nhân vật đã biết, mỗi thai nhiều nhất năm điều; lứa lớn từ năm thai trở lên chỉ gửi ba điều mạnh nhất, bản lưu không cắt) để chọn đối tượng tương tác; ghi chép thai kỳ gộp thêm hai ba trải nghiệm nổi bật nhất; khi đăng ký thì tên anh chị em chỉ dùng nếu khớp duy nhất trong cùng một lần mang thai và đã đặt tên, còn lại viết “anh chị em cùng lứa”.

### Điều chỉnh

- `bsAssistFetalPosition action=sibling`: hai thai phải trực tiếp liền kề trong tử cung; xô đẩy có thể đổi trái phải hoặc trước sau.
- Lượng noãn hoàng tồn giữ nguyên độ chính xác, không còn làm tròn ba chữ số thập phân ở mỗi lần.
- Lớp nổi chi tiết thai nhi giãn hết bề rộng dùng được, xếp nhãn ngắn bên trái và giá trị bên phải; viên trạng thái không gãy dòng, thiếu sữa thì đảo màu. Từ sáu thai trở lên có hàng sau thì thanh tiêu đề liệt kê hàng trước / sau mỗi hàng mấy thai, thẻ ghi “hàng sau” hoặc số hàng, và hướng của nhóm chung vỏ / chung túi nằm vắt qua hàng.
- Thẻ thai nhi trong thai kỳ hiện số noãn kèm còn lại. Dưới hình tử cung thêm dải cảnh báo nguy cơ tương tàn, nhắc ấu thể thiếu sữa xao động và việc chăm sóc.
- Dải sức khỏe và bong bóng di truyền phái sinh được nới vùng chạm và rút gọn chữ, thai có sức bền bình thường chỉ hiện một dòng sức khỏe.

## v1.7.1

### Thêm mới

- Đăng ký futa và nam mang thai: khi thiết lập nhân vật viết rõ mang thai được và có dương vật, mô hình lập được cả hồ sơ Noãn phương và Tinh phương cùng tên trong một lần đăng ký. Mục “bố cục ngoại khẩu” của trang Đăng ký cũng chọn thẳng được “sinh qua dương vật (nam mang thai)” hoặc “sinh qua hậu môn (nam mang thai)”, chọn tay thì ưu tiên, và lập luôn hồ sơ Tinh phương cùng tên. Hồ sơ Tinh phương đã có thì giữ lại.
- Phần chính của nuôi dưỡng: cơ quan nuôi dưỡng bắt đầu thật sự quyết định thai ăn tốt hay không. Phần mỗi thai được chia nhân với bội số cung cấp của cơ quan của nó, gồm:
  - hiệu suất, độ nguyên vẹn;
  - vị trí làm tổ: đỉnh và giữa tử cung thì bình thường, bám thấp còn 85%, tiền đạo còn 70～80%;
  - độ chen chúc của các nhau thai kề nhau trên cùng một thành tử cung;
  - quá tải khi cả lứa vượt số lứa thường trạng của chủng tộc;
  - bị thai khác đè (còn 80%).
  - Bội số thấp nhất 0.3.
  - Phần thiếu đi không chia cho thai khác. Dùng chung nhau thai thì phần chia là tổng bằng không, song thai mỗi thai ít nhất hai phần mười, từ tam thai trở lên ít nhất một phần mười. Thai trong của thai trong thai ăn phần của vật chủ.
- Cân nặng thai còn lớn theo mức cung cấp: mỗi tuần kết toán cộng thêm ln(cung cấp) × 0.018. Đơn thai Nhân tộc ở vị trí lý tưởng khoảng 1.02, tiền đạo hoàn toàn khoảng 0.81; song thai khoảng 0.82, tam thai khoảng 0.72.
- Nhau thai lão hóa: từ tuần 37 độ nguyên vẹn nhau thai mỗi tuần giảm 1%, sau tuần 40 mỗi tuần giảm 3%. Quá ngày dự sinh càng lâu thì cung cấp càng kém. Trong diên sản thì đóng băng hoàn toàn, không lão hóa.
- Đồng hồ sinh nở: đa thai tự khởi phát sớm.
  - Tín hiệu đủ tháng tính theo cơ quan nuôi dưỡng. Nhau thai và cơ quan bất định hình tính bằng “hiệu suất × độ nguyên vẹn”, cơ quan noãn hoàng tính là 1; cơ quan dùng chung nhân với căn bậc hai số thai của cơ quan đó. Tổng chia cho số lứa thường trạng của chủng tộc mẹ.
  - Đơn thai Nhân tộc khoảng 39 tuần rưỡi, song thai khoảng 36 tuần, tam thai khoảng 34 tuần, tứ thai khoảng 32 tuần rưỡi.
  - Số lứa thường trạng là chuẩn tín hiệu đủ tháng của tộc đó. Tín hiệu thấp thì đồng hồ lùi lại. Toàn bộ là noãn sinh thì chỉ số đồng hồ cố định 0.05; chung vỏ mà mỗi thai có noãn hoàng riêng thì từng noãn hoàng tính riêng vào tín hiệu.
  - Đồng hồ tới thì thai kỳ cuối cũng khởi phát theo cách của đủ tháng, tính là sinh non; bảo vệ chống sẩy thai chặn được.
- Nhãn kích cỡ thai: một thước đo đối xứng theo bội số, ghi ở thẻ thai nhi trên trang theo dõi và trong lời nhắc.
  - Hơi to ≥ 1.25, thai to ≥ 1.5, thai cực to ≥ 2.0;
  - hơi nhỏ ≤ 0.8, rất nhỏ ≤ 0.67, cực nhỏ ≤ 0.5.
  - Ngoài ra còn so với tiềm năng lúc thụ thai của chính thai đó: nhỏ hơn tiềm năng ÷ 1.25 thì ghi “phát triển hơi chậm”, nhỏ hơn ÷ 1.5 thì ghi “chậm rõ rệt”. Vốn sinh ra đã nhỏ thì không tính.
  - Tuyến chính chỉ viết cảm giác nặng nhẹ, không viết số cân và danh từ y học.
- Đẻ khó do cân nặng thai (chỉ ở chế độ sinh thật):
  - Thai cực to thì khi vào khung chậu phán một lần có kẹt ở cửa vào hay không: 2.0 khoảng 8%, 3.0 khoảng 32%. Kẹt rồi chỉ có thể sinh phẫu thuật bằng bsChildbirth, xoay ngôi, nâng lên, kéo ra đều vô ích.
  - Từ thai to trở lên, khi phần ngôi ló ra thì phán thêm một lần kẹt vai: 1.5 khoảng 5%, 3.0 khoảng 26%.
  - Sức chịu tải cao (lớn hơn 1 thì giảm theo tỷ lệ) và con rạ (mỗi lần sinh tự nhiên giảm 15%, nhiều nhất giảm 45%) đều bù bớt được hai xác suất này; thể hình của mẹ thì không.
  - Hơi to thì không có đẻ khó cứng, chỉ là chuyển dạ lâu hơn, mệt hơn, đau hơn.
  - Tuyến chính ở chế độ thật, từ thai to trở lên, sẽ bổ sung một câu “khi sinh có thể bị kẹt”.
- Thai nhỏ sinh gấp (cả hai chế độ đều có): thai dẫn đầu rất nhỏ mà cơn gò đủ mạnh thì mỗi giờ có thể một hơi vượt hết một giai đoạn (0.67 khoảng 4%, 0.5 khoảng 10%, 0.33 khoảng 18%).
- Cân nặng thai nhỏ hơn 1 thì Giai đoạn chuyển dạ 1 nhanh hơn (số giờ × cân nặng^0.5). Sinh thai to, thai cực to thì hồi phục hậu sản lâu thêm lần lượt 10%, 20%.
- Anh chị em giành ăn:
  - Dùng chung một nhau thai thì khi đạp, xô đẩy thành công, thai đó được +0.02 phần, bên kia giảm bằng ngần ấy. Một thai nhiều nhất 0.7, càng gần mức đó càng khó thành công; nép vào nhau thì kéo về mức trung bình.
  - Mỗi thai một nhau thì xô đẩy kề nhau sẽ đè nhau thai của bên kia, cung cấp của bên kia còn 80%. Sau 24～48 giờ tự nới ra; bên bị đè đẩy lại, hai thai nép vào nhau, hoặc vào Tiền triệu chuyển dạ thì cũng nới ra.
  - Thai đang đè đổi chỗ nên không còn kề, hoặc đã vào khung chậu, cũng nới ra; mẹ ngủ một giấc trở mình thì mỗi chỗ bị đè có một nửa cơ hội nới ra.
  - Từ Tiền triệu chuyển dạ trở đi thì không giành nữa.
- Gõ cơ quan (`action=knock` của `bsAssistFetalPosition`): thai húc vào cơ quan nuôi dưỡng của mình để xin thêm một phần dưỡng chất.
  - Nhau thai và bất định hình: sức khỏe thai đó tăng nhẹ, mẹ vừa đói vừa khát, có đau thai máy. Loại phái sinh được miễn ăn uống (Huyết Tộc, Tu Luyện, Yêu Quái, Cơ giới, Khí Linh) thì đổi sang đẩy nhu cầu cực tính flux, chiều theo trao đổi chất thai kỳ (dương thì đẩy dương hơn, âm thì đẩy âm hơn, bằng 0 thì về phía dương), thông báo viết theo tên nhu cầu của tộc đó (“cơn khát máu cũng dâng lên theo”).
  - Noãn hoàng của noãn thai sinh: sức khỏe tăng nhẹ, lượng noãn hoàng tồn hao thêm một chút, mẹ không vì vậy mà đói; noãn hoàng sắp cạn thì gõ không ra gì.
  - Vỏ trứng của noãn sinh: chỉ gõ trong vỏ, không được lợi gì.
  - Mỗi lần gõ cơ quan mòn một chút. Cùng một thai 6～12 giờ mới gõ lại được; cơ quan mòn còn dưới bốn phần mười thì không gõ; nhau thai cách thai quá xa (lệch trái phải từ hai ô) thì không với tới; ba tháng đầu và từ Tiền triệu chuyển dạ trở đi không dùng được.
- Cảnh anh chị em ngoài ống kính: mỗi ngày truyện hệ thống gieo một lần theo sinh lực trong ngày của thai, thai hiếu động tự đi gõ cơ quan, đạp, đẩy, nép với anh chị em nằm kề, trị số và ký ức vẫn tính, không gửi thông báo.
  - Gõ làm mòn cơ quan vĩnh viễn, nên bình thường một thai cả thai kỳ chỉ gõ vài lần; phía nuôi dưỡng của mẹ thiếu (đói, khát, nhu cầu phái sinh) hoặc thai đó được cung cấp kém thì mới gõ nhiều.
  - Mẹ rời cảnh thì giảm một nửa, noãn sinh gõ vỏ trứng giảm thêm một nửa; cả tử cung mỗi ngày nhiều nhất một cảnh anh chị em.
- Ký ức thai nhi: hệ thống tự ghi những gì thai trải qua ở bên trong, khi ra đời thì viết vào hồ sơ con (`fetalMemories`). Trong thai kỳ và sau khi sinh đều không gửi vào lời nhắc; chỉ khi đứa con này được đăng ký thành nhân vật mới viết thành lời thường (“từng bị chị em cùng lứa đạp (khoảng 3 ngày)”, “nhận ra sự hiện diện của ai đó”) để mô hình đăng ký dùng làm bối cảnh trưởng thành.
  - Chia hai bể: về người 3 ô (anh chị em, người quen thuộc), về bản thân và môi trường trong tử cung 2 ô. Đa thai đánh nhau không xóa được trải nghiệm của mình, đơn thai cũng có cái để ghi.
  - Anh chị em: đạp, đẩy, đè, nép. Bản thân: gõ cơ quan, trở mình mạnh (từ 90° trở lên). Trong tử cung: thiếu dưỡng (mẹ đói, khát tới đầy, chủng tộc phái sinh thì xét nhu cầu phái sinh, hoặc thai đó được cung cấp rất kém), bị tổn hại (sức khỏe rất thấp hoặc cơ quan mòn quá nửa), căng thẳng (áp lực tinh thần của mẹ cao), chật ép (cuối thai kỳ áp lực tử cung cao, rất chật hoặc đã vào khung chậu, hoặc mẹ nhịn tiểu, nhịn đại tiện tới đầy).
  - Sự hiện diện quen thuộc: khi mẹ có mặt, người ở cùng chỗ cứ tích đủ 12 giờ thì ghi một lần; phải quá nửa thai kỳ (20 tuần, đã quy đổi theo chủng tộc) mới nhận ra, chính người mẹ thì không ghi. Chỉ ghi “nhận ra người này”, không phân giác quan: thai Nhân tộc nghe giọng, phi nhân có thể là mùi, ma lực, thân nhiệt hoặc rung động, để 1.7.2 diễn giải theo chủng tộc và phôi hình.
  - Cùng một việc mỗi ngày truyện ghi nhiều nhất một lần, số lần chính là “số ngày có ấn tượng”. Thai kỳ đầu chỉ ghi thiếu dưỡng và bị tổn hại.
  - Mẹ vuốt ve, nói chuyện, thai giáo thì không vào ký ức, vẫn ghi trong sự kiện thai nhi như cũ, khi sinh thì gom vào ghi chép thai kỳ.
- Thẻ thai nhi ở trang theo dõi thêm một dòng về phần lượng, phát triển hơi chậm, trạng thái nuôi dưỡng, không hiện con số. Lời nhắc theo dõi thì mỗi thai có thêm `size`, `growth`, `supply`.
- Thuốc thể trọng: can thiệp sinh sản thêm hai tác dụng tăng cân (`gain`) và giảm cân (`lose`), danh mục thông dụng cũng thêm thuốc tăng cân, thuốc giảm cân (mặc định 30 ngày), thế giới tả thực cũng dùng được.
  - Trong thời gian có tác dụng, mỗi ngày đổi thể trọng từ từ, mức nhẹ, vừa, mạnh mỗi ngày 0.1, 0.2, 0.4 (cả thai kỳ tăng cân tự nhiên khoảng 8).
  - Khi mang thai thì chia cho mẹ và thai theo hệ số phân phối mẹ con α: tăng cân thì mẹ nhận `getMaternalShare(α) / 2`, thể chất cân bằng thì chia đôi, cực đoan thiên về nuôi con thì mẹ chỉ nhận 12.5%, phần còn lại làm thai nặng thêm; giảm cân thì ngược lại, thiên nuôi con thì cơ thể mẹ gánh trước, thiên nuôi mẹ thì thai mất nhiều.
  - Phần của thai nhân thẳng vào cân nặng thai (giới hạn 3), bụng bầu, gánh nặng thai, rủi ro đẻ khó đều đổi theo.
  - Uống lặp cùng một loại thuốc thì không cộng dồn, mỗi thời điểm chỉ tính liều mạnh nhất; chỉ tính đoạn thuốc còn tác dụng.

### Điều chỉnh

- “Cố màng” đổi tên thành “dưỡng thai”, thế giới tả thực cũng dùng được, danh sách thuốc thông dụng thêm một vị “thuốc dưỡng thai”. Ngoài tác dụng bảo vệ màng vốn có, thêm ba mục:
  - nhau thai lão hóa chậm hơn (× 0.75／0.5／0.25);
  - nhau thai mỗi ngày tự sửa (+0.01／0.02／0.03);
  - lùi khởi phát: giảm phần đến sớm hơn đủ tháng, xác suất sinh non do tích áp lực tử cung và căng giãn cũng giảm theo. Mức mạnh thì song thai khoảng 38 tuần, tam thai khoảng 36 tuần rưỡi.
  - Chỉ giữ được tới tuần 42: dưỡng thai để ngừa sinh non, không phải diên sản. Uống nhiều loại cùng lúc thì chỉ lấy mức mạnh nhất.
  - Khóa tác dụng trong bản lưu và danh sách thuốc tự định vẫn là `amnion`.
- Hiệu chỉnh lại các mức an thai (cân nặng đủ tháng của đơn thai Nhân tộc): hành hạ thai 0.59, bỏ bê 0.78, chưa nhận ra 0.92, bình thường 0.99, chu đáo 1.10, tận tâm an thai 1.34 (trước khoảng 1.7). Tận tâm an thai không còn khiến thai nào cũng thành thai to; muốn nuôi lớn thì phải đi đường rõ ràng như thể hình bên cha, vật chủ của thai trong thai.
- Độ dốc cân nặng thai lớn lên khi sức khỏe cao giảm từ 0.06 xuống 0.034, phía nhỏ đi vẫn là 0.06.
- Thời điểm thụ thai (kỳ nghỉ tình, kinh nguyệt, nang noãn, rụng trứng, hoàng thể) đổi thành nhân vào hiệu suất nhau thai: ảnh hưởng cung cấp cả thai kỳ, không còn chỉ là sức khỏe xuất phát kém một chút, cũng không bị phép hồi quy hằng tuần làm nhạt đi. Hệ noãn hoàng giữ như cũ tới 1.7.2.
- Ngưỡng làm vật chủ của thai trong thai giảm từ cân nặng 1.5 xuống 1.25.
- Bỏ hệ số dinh dưỡng theo vị trí trái phải của thai: vị trí chỉ thể hiện qua nhau thai.
- Sức chịu tải đổi thành “cơ thể mẹ có gánh nổi không”: ngoại lực như chấn thương bụng, làm việc quá sức do cơ thể mẹ hấp thu trước, phần còn lại mới đánh vào thai và nhau thai.
  - Hệ số chịu lực ＝ 1 ÷ sức chịu, thấp nhất 0.2: sức chịu từ 1 trở xuống giữ như cũ, sức chịu 2 thì thương thai và áp lực tử cung do sự kiện cộng thêm đều giảm một nửa, từ 5 trở lên còn hai phần mười. Chủng tộc sức chịu cao vác bụng bầu đánh nhau thì thai đa phần chịu nổi.
  - Ngoại lực làm tổn thương nhau thai (cơ quan bất định hình cũng vậy): chỉ trừ độ nguyên vẹn, ngoại thương nhẹ 0.01／vừa 0.04／nặng 0.12, quá sức thì giảm một nửa, rồi nhân độ nhạy của thai kỳ và hệ số chịu lực. Dùng chung nhau thai thì một sự việc chỉ trừ một lần, thai trong của thai trong thai tính vào nhau thai của vật chủ; cùng ngày cùng loại vẫn chỉ tính một lần. Vỏ và màng của hệ noãn hoàng chờ 1.7.2, 1.7.3.
  - Quá sức thường ngày ngoài ống kính cũng do cơ thể mẹ hấp thu trước, nhưng không trừ nhau thai.
  - Các cấp cứu như nhau bong non và xuất huyết để dành cho hệ thống xuất huyết sau này.
  - Việc thai kỳ kéo lùi vận động và thể lực được viết vào lời nhắc (`pregnant.burden`, gửi cả theo dõi và tuyến chính): gánh nặng thai ở hậu trường (`fetalEnergyDrain`: phụ tải từng thai × mức đòi hỏi ÷ sức chịu tải, cùng một số với triệu chứng và tăng nhu cầu) chia năm cấp viết thành lời thường, từ “gần như không vướng” tới “cực kỳ nặng nề”. Đơn thai Nhân tộc ở thai kỳ giữa là “hơi có” tới “rõ rệt”, đủ tháng “nặng nề”, song thai đủ tháng “cực kỳ nặng nề”; đơn thai đủ tháng của tộc sức chịu 5 là “bụng tuy to, cơ thể gánh nổi: đi lại như thường”. Bốn chiều của đồ bầu (quần áo) và sinh lực (tăng giảm theo truyện) mỗi thứ một việc, không bị ảnh hưởng.
  - Sửa ba chỗ của gánh nặng thai (`fetalEnergyDrain`), cùng ảnh hưởng tới triệu chứng, tăng nhu cầu và hao mòn màng ối:
    - Mỗi thai nhân bội số phần lượng của chủng tộc (cùng thước đo với bụng bầu): tộc đẻ theo lứa thì mỗi con nhỏ hơn, Xúc Tu Quái, Bảo Tương Quái, Khuẩn Độc tộc mang đúng số lứa thường trạng của mình không còn nặng hơn song thai Nhân tộc (khoảng 1.8～3.6 → 1.2～1.4). Lứa lớn vẫn dễ đói hơn đơn thai.
    - Phần giảm sức chịu tải theo số thai chỉ tính phần vượt lứa thường trạng của tộc mẹ: Nhân tộc vẫn trừ từ thai thứ 2; Tây Phương Long có lứa thường trạng 2 thì đủ tháng giảm từ 0.94 xuống 0.70, không còn nặng hơn đơn thai Nhân tộc (0.90).
    - Gánh nặng còn lấy “phần đã lớn × 0.9” làm mức sàn: tộc lớn nhanh ở giai đoạn đầu như Điểu tộc, Quần Cư Trùng Nhân không còn cảnh đủ tháng bụng to nhất mà lại nhẹ nhất (hai thai Điểu tộc đủ tháng 0.42 → 1.31). Đường cong của Nhân tộc gần như không đổi.
  - Sức chịu tải của Tây Phương Long chỉnh từ 2 lên 3: mang hai trứng rồng thường trạng tới đủ tháng là “hơi có gánh nặng”, vác bụng bầu vẫn đánh nhau như thường. Nhân vật Tây Phương Long đã đăng ký giữ trị số cũ, phải đăng ký lại hoặc chỉnh ở trang Biến số mới áp dụng.
- Hồ sơ con chia thành “thường trú” và “tư liệu đăng ký”: giống như thẻ nhân vật thường viết về con gái của một người vợ, lời nhắc chỉ giữ những điều người mẹ vốn biết (tên, giới tính, tuổi, chủng tộc và huyết thống, loại phái sinh, cha và người cha được nhận định, thai bách hợp, chuyển giao mang thai hộ, nhãn cùng trứng và lai lịch, đã đăng ký thành ai), hồ sơ ra đời chỉ thường trú một câu lời thường (ví dụ “sinh non, sinh phẫu thuật, đứa thứ 2 trong 2 thai”).
  - Tuần thai, đẻ khó, tổn thương khi sinh, sức khỏe lúc sinh, tỷ lệ cân nặng lúc sinh, độ thân thiết lúc sinh, số noãn kèm, nhật ký thai kỳ, ký ức thai nhi, thiên phú, chi tiết huyết thống bên cha, nguồn thể khảm, được thai nào bọc trong thai trong thai, đều chỉ gửi cho mô hình đăng ký khi đăng ký đứa con này từ hồ sơ con cái.
  - Khi đăng ký còn gửi thêm trích đoạn nhật ký của mẹ trong thời gian mang thai đứa này (suy ngược theo tuổi đứa con và tuần thai lúc sinh), nhiều nhất 8 bài, mỗi bài 500 chữ, tổng cộng 3000 chữ; nhật ký thai kỳ nhiều nhất 1500 chữ, ký ức thai nhi nhiều nhất 5 dòng, không làm yêu cầu đăng ký phình quá mức. Đứa con đã có sẵn tuổi khi đăng ký mở màn thì không có nhật ký thai kỳ.
  - Mã số nội bộ và phần kiểm toán thụ thai (`birthEmbryoId`, `pooledConception`, v.v.) không còn gửi vào lời nhắc.
- Yêu cầu đăng ký nhân vật cũng chịu “giới hạn số chữ sao chép tuyến chính” của trang Hệ thống (cùng một API theo dõi): lời nhắc hệ thống chừa trước 4 vạn chữ, vượt thì lược bỏ hội thoại từ cũ tới mới (giữ ít nhất 2 tin cuối), rồi lược từ đuôi các mục sách thế giới toàn cục, đính kèm, sau cùng là mục sách thế giới của nhân vật, và có hiện thông báo. Tư liệu đăng ký của đứa con có giới hạn riêng, không cắt ở đây.

### Sửa lỗi

- Đẩy một hơi nhiều ngày sẽ không còn kéo qua lúc khởi phát: trước đây khởi phát chỉ phán một lần ở cuối mỗi lần đẩy, nhảy mấy chục ngày là được diên sản miễn phí (ví dụ đơn thai từ tuần 37 nhảy 80 ngày thì tới tuần 48 mới sinh). Nay chỉ cần có người mang thai tới thai kỳ cuối thì lần đẩy bị cắt thành từng đoạn nhiều nhất một ngày: giữa đường khởi phát theo đồng hồ, thời gian còn lại đi theo chuyển dạ. Thông báo của các đoạn được nối lại.
- Công cụ hiệu chỉnh chăm sóc trước sinh chạy sót Tiền phôi kỳ nên cân nặng thai tính ra luôn là 1, đã sửa.

### Bản lưu

- Phiên bản bản lưu không đổi. Trường mới (`compressedUntil` của nhau thai; `memories`, `knockReadyAt`, `angleSeen`, `cephalopelvic` của thai nhi; `familiarMinutes` của thai kỳ; `organs` của sự kiện thai nhi; `fetalMemories` của con) đều là tùy chọn, bản lưu cũ không cần chuyển đổi; thai đang mang dở thì áp dụng thẳng đồng hồ sinh nở.

## v1.7.0

### Thêm mới

- Cơ quan nuôi dưỡng: mỗi thai (hoặc mỗi nhóm cùng trứng) nay có cơ quan nuôi dưỡng riêng, chia ba loại theo phôi hình. Bản này chỉ mới “nhìn thấy”, không đổi trị số sức khỏe hay chuyển dạ nào.
  - Thai sinh, thai chuyển noãn sinh (trước khi chuyển vỏ): nhau thai, bám thành trước hoặc thành sau.
  - Noãn sinh, noãn thai sinh: noãn hoàng, ở trong trứng hoặc treo trước bụng thai (noãn thai sinh từ thai kỳ giữa vẽ thành túi noãn hoàng hình quả lê).
  - Bất định hình: mô giống nhau thai, có thể dính vào thành tử cung, cũng có thể trôi tự do trong khoang.
- Vị trí nhau thai: lúc làm tổ quyết định ở mặt thành nào, lệch trái hay phải, cao hay thấp; loại bám thấp đa phần dời lên ở thai kỳ giữa và cuối, đủ tháng vẫn tiền đạo hoàn toàn khoảng 0.5%.
  - Bám thấp, tiền đạo (mép, một phần, hoàn toàn) được viết vào lời nhắc; tiền đạo hoàn toàn ghi rõ là không sinh thường được. Bản này chỉ hiển thị, chưa chặn chuyển dạ.
- Phân tách cùng trứng đổi thành quyết định dùng chung cái gì theo thời điểm phân tách: giai đoạn sớm mỗi thai một bộ riêng, giai đoạn giữa chung nhau thai (hệ noãn sinh chung vỏ trứng) nhưng túi ối riêng (noãn hoàng riêng), giai đoạn muộn chung cả túi ối (noãn hoàng). Tỷ lệ khoảng sớm 30%／giữa 66%／muộn 4%, lần phân tách sau không sớm hơn lần trước.
- Giới hạn phân tách cùng trứng nới từ 4 thai lên 5 thai (cả phân tách tự nhiên và tiêm khi gỡ lỗi).
- Khi đăng ký chỉ định được cùng trứng tách thế nào (`identicalSplit`, bỏ trống thì theo xác suất): `separate` mỗi thai một nhau, `placenta` chung nhau thai nhưng túi ối riêng, `sac` chung nhau thai và cùng một túi ối; hệ noãn sinh thì nhau thai đổi thành trứng, túi ối đổi thành noãn hoàng. Ví dụ “một cặp bé trai song sinh cùng túi ối và một bé gái”, hai thai đầu ghi `identical` kèm `identicalSplit: "sac"` là được.
- Mục “cưỡng chế phân tách cùng trứng” của phần tiêm khi gỡ lỗi thêm danh sách chọn “cùng trứng tách thế nào” (theo xác suất / mỗi thai một bộ / chung nhau thai túi ối riêng / chung nhau thai cùng túi ối), nhóm nào cũng theo đó.
- Thể khảm có thể dung hợp nhiều lần (đối xứng với phân tách cùng trứng): phôi khảm đã dung hợp còn dung hợp được với phôi khác của cùng lần thụ thai, nhiều nhất 5 trứng thụ tinh hợp thành một. Hợp n trứng phải qua q mũ n−1 (q là xác suất dung hợp thường ngày của cặp đó), càng lên càng khó, mỗi bước nhiều nhất 90%: Nhân tộc dù uống thuốc thúc thể khảm loại mạnh thì ba nguồn cũng chỉ khoảng 0.25%; phải là tộc có khuynh hướng đa thai cao kèm thuốc thúc thể khảm mới làm được, Xúc Tu Quái uống thuốc cũng không chắc chắn dung hợp. Nguồn cha, mẹ di truyền, chủng tộc và giới tính được trải phẳng rồi gộp suốt dọc đường (ví dụ cha của thai “Giáp × Ất × Bính”), có nam có nữ thì vẫn để lúc làm tổ mới định.
- Thuốc thúc phân tách và thúc thể khảm mỗi loại thêm một tác dụng phụ (ba mức nhẹ / vừa / mạnh; phôi thụ thai rồi thuốc hết hiệu lực trước khi làm tổ vẫn tính):
  - Thúc phân tách: thai cùng trứng làm tổ trong thời gian thuốc có tác dụng hay dùng chung nhau thai, chung túi ối hơn (hệ noãn sinh là cùng một quả trứng, cùng ăn một noãn hoàng). Mức mạnh thì song thai cùng trứng chung nhau thai khoảng 95%, cùng túi ối khoảng 30% (thường ngày khoảng 70% và 4%).
  - Thúc thể khảm: nhau thai và mô bất định hình làm tổ trong thời gian thuốc có tác dụng dễ mọc thấp, bám thấp và tiền đạo nhiều hơn (mức mạnh khoảng gấp ba thường ngày).
- Hình tử cung vẽ cơ quan nuôi dưỡng: ở thành sau thì nằm sau thai, ở thành trước thì bán trong suốt phủ phía trước, noãn hoàng và mô trôi tự do cùng lớp với thai.
  - Bỏ dây rốn cố định trong hình thai, đổi thành vẽ dây rốn, cuống noãn hoàng hoặc sợi mô linh động nối tới cơ quan của chính nó.
  - Nhau thai dùng chung và trứng khổng lồ chung vỏ phóng to theo số thai; chia nhiều hay ít thể hiện bằng diện tích, độ to dây rốn hoặc độ đậm noãn hoàng.
  - Thai đã sinh hết mà nhau thai chưa thải ra thì nhau thai vẫn nằm trên thành tử cung.
- Thẻ thai nhi ở trang theo dõi thêm một dòng “Nuôi dưỡng:”, viết cơ quan ở đâu, dùng chung với ai, và các trạng thái như vôi hóa, vỏ trứng nứt nhẹ, bị đè (không hiện con số).
- Lời nhắc theo dõi: đa thai luôn kèm vị trí nhau thai và tình hình dùng chung của từng thai (được chia nhiều / xấp xỉ / được chia ít, có cùng túi ối không); đơn thai chỉ kèm khi ở thành trước, bám thấp, tiền đạo.
- Lời nhắc tuyến chính chỉ đưa hệ quả ảnh hưởng tới miêu tả, ví dụ thai máy hơi trầm, nhau tiền đạo không sinh thường được, được chia ít dưỡng chất, noãn hoàng đã cạn.
- Nhau thai ở thành trước như tấm đệm ngăn giữa thai và da bụng (mô bất định hình dính ở thành trước cũng vậy, rơi ra thì hết): ngưỡng cảm nhận thai máy của thai đó ×1.3, muộn khoảng một tới hai tuần mới thấy; trong đặc tả thân thể mang thai, chỗ gồ do thai máy rơi vào vùng có nhau thai còn khoảng một nửa, ở xa thì không ảnh hưởng.

### Điều chỉnh

- Cùng một quả trứng thì sinh cả quả: các thai chung vỏ của noãn sinh, thai chuyển noãn sinh cùng xuống, cùng vào khung chậu trong tử cung, khi sinh thì ra một lần, thông báo viết “trong cùng quả trứng còn có… cả quả cùng ra”. Thai sinh cùng túi ối thì vẫn sinh từng thai.
- Noãn thai sinh ở thai kỳ cuối đồng loạt cạn noãn hoàng, phá vỏ, nhóm chung vỏ được gỡ ràng buộc, sau đó sinh từng thai. Khi phá vỏ thì màng thai cũng vỡ theo (ấu thể nở ra mới ăn được chất tiết của thành tử cung), nhưng đây là nở trong tử cung, miệng tử cung còn bịt, không tính là mẹ vỡ ối: không phát hoạt ảnh vỡ màng, không khởi phát chuyển dạ, sau đó không vỡ lại được, không cản diên sản; khi trong tử cung toàn là noãn thai sinh đã nở, lời nhắc viết “lần này sẽ không vỡ ối”, trang theo dõi không vẽ dải màng ối.
- Thai chuyển noãn sinh ở thai kỳ cuối đồng loạt chuyển vỏ: cả nhau thai cùng chuyển thành noãn hoàng, lượng noãn hoàng tồn quy đổi theo trạng thái nhau thai lúc đó; cùng túi ối thì cứng lại thành một quả trứng, túi ối riêng thì mỗi thai thành một quả.
- Cùng một túi ối đổi sang xét mã túi thai độc lập, không còn gộp hết cùng trứng vào cùng túi; thai cùng túi (cùng vỏ) nhất định liền nhau trong tử cung, thai khác trứng không chen vào giữa được.
- Vị trí thai “tự do trong tử cung” đổi tên thành “giữa tử cung”.
- Phân bổ dinh dưỡng thai bỏ hệ số theo vị trí trên dưới (trước đây đỉnh 1.5, giữa 1.0, thấp 0.8, vào khung chậu rồi thì không phân): nuôi dưỡng dựa vào nhau thai và dây rốn, thai xuống không ảnh hưởng; chỉ giữ việc từ tam thai trở lên thì thai giữa chật nhất. Các tầng tử cung có sức chứa rồi thì đa thai cuối thai kỳ trải ra cố định, giữ hệ số này sẽ khiến mấy thai ở đỉnh luôn được nhiều hơn.
- Không gian tử cung của đa thai có hạn, thu lại theo tổng lượng thai chứ không xét giai đoạn thai kỳ: tổng lượng trong mức một thai đủ tháng thì không giới hạn, sau đó thu dần, tới song thai đủ tháng thì thu hết mức. Thu hết mức thì đỉnh, giữa, thấp mỗi tầng chứa nhiều nhất 40%／50%／40% tổng lượng thai, mỗi tầng ít nhất chứa được một thai (cả nhóm cùng một quả trứng tính là một thai). Không đủ chỗ thì dời sang tầng kề (thai nhỏ, tới sau dời trước), thai máy cũng không được dời vào tầng đã đầy; thai ngôi và thai dẫn đầu ở Tiền triệu chuyển dạ thì không bị dời. Kết quả là song thai từ khoảng tuần 28 một cao một thấp, tam thai đầu thai kỳ cuối mỗi thai một tầng, ngũ thai từ thai kỳ giữa đã bắt đầu trải ra, đủ tháng là 2／2／1, quá hạn lớn hơn nữa cũng dừng ở tỷ lệ thu hết mức.
- Sửa tay biến số xong thì đồng bộ cơ quan nuôi dưỡng ngay: dọn trường hỏng, cơ quan chỉ giữ thai hiện có, thiếu thì bù, hình tử cung không đọc phải nửa bộ dữ liệu.
- Vẽ lại tạo hình Slime của thai bất định hình: thai kỳ đầu là một giọt mochi tròn trịa, thai kỳ giữa lớn hơn, bên cạnh tách ra một giọt nước nhỏ không dính liền, thai kỳ cuối mọc đôi tai thỏ ngắn, đáy trải thành vạt váy thạch gợn sóng ba cánh mềm oặt (thay hai dải nhớt rủ xuống trước đây); nhân sáng và đôi mắt đặt giữa.

### Sửa lỗi

- Nhau tiền đạo hoàn toàn (hoặc mô bất định hình dính bịt miệng cổ tử cung) chặn sinh tự nhiên: chuyển dạ vẫn đi, nhưng thai ngôi không qua được cửa vào, dừng ở vị trí thấp của tử cung, Giai đoạn chuyển dạ 2 bị kẹt, chỉ sinh phẫu thuật bằng bsChildbirth được; chế độ sinh thật bật hay tắt đều chặn, khi rời cảnh thì cho qua như các ca đẻ khó khác. Hồ sơ ra đời ghi “nhau tiền đạo (kẹt khoảng N giờ)”. Bản này không trừ sức khỏe thai, hậu quả như xuất huyết để ở 1.7.1. Trước đây lời nhắc viết “không sinh thường được” mà hệ thống vẫn cho sinh tự nhiên.
- Trong hình tử cung, thai ở giữa và ở thấp đôi khi vẽ cùng độ cao, thậm chí đảo trên dưới: việc xếp so le trong cùng tầng vốn luân phiên theo thứ tự mảng, triệt tiêu khoảng cách giữa hai tầng, xô đẩy cũng không phân tầng. Nay chỉ so le trong cùng tầng, đẩy ra theo tầng, các tầng không vượt qua đường giữa của tầng kề.
- Vị trí thai máy của đặc tả thân thể mang thai đổi theo hình tử cung: trước đây đặc tả không lấy được hình tử cung, thai máy chỉ chia đoạn từ trên xuống theo thứ tự thai, không khớp với ai cao ai thấp trong hình tử cung.
- Từ sáu thai trở lên: từ thai thứ 6 mà hình tử cung không vẽ hết, trong đặc tả thân thể mang thai và vị trí noãn hoàng không còn lấy mod 5 chồng lên một thai nào đó ở hàng trước, mà xếp như kim tự tháp sau năm thai hàng trước: hàng hai 4 ô nằm giữa từng cặp hàng trước, hàng ba 3 ô, hàng bốn 2 ô, hàng năm 1 ô, mỗi hàng một lùi về phía lưng, mỗi hàng xếp từ giữa ra hai bên; cao thấp trong đặc tả theo tầng của chính thai đó. Hình tử cung vẫn chỉ vẽ 5 thai kèm “+N”.
- Vỏ trứng chỉ tính một phần: trong cùng một quả mà mỗi thai một noãn hoàng thì độ nguyên vẹn vỏ của các noãn hoàng đồng bộ theo cái vỡ nhất (trước đây một quả có mấy mức “vỏ trứng nứt nhẹ” khác nhau); khi đẻ trứng, chuyển dạ kéo dài, bị kẹt, sinh gấp đổi thành trừ vào vỏ của quả đó (trước đây chỉ ghi một dòng trong hồ sơ ra đời, bản thân vỏ không đổi); noãn thai sinh cạn noãn hoàng (đã phá vỏ) thì không còn ghi vết nứt vỏ.
- Noãn sinh, thai chuyển noãn sinh, noãn thai sinh sinh xong không còn kẹt ở “Cơ quan dinh dưỡng ra ngoài”: Giai đoạn chuyển dạ 3 đổi thành xét còn mấy khối nhau thai hoặc mô giống nhau thai nằm lại trên thành tử cung (nhau thai dùng chung chỉ thải một lần), không có thì vào thẳng theo dõi hậu sản.

### Bản lưu

- Phiên bản bản lưu lên 22. Khi đọc bản lưu cũ, thai hiện có được bù cơ quan theo phôi hình; nhóm cùng trứng được bù một lần theo quy tắc phân tách. Cùng một thai trong bản chụp ở các tầng khác nhau sẽ bù ra cùng một cơ quan.

## v1.6.7

### Thêm mới

- Triệu chứng tiền kinh: từ 3 ngày cuối của Giai đoạn hoàng thể tới hai ngày đầu kỳ kinh nguyệt, mỗi chu kỳ gieo một lần, khoảng 60% sẽ có một mục (thỉnh thoảng hai mục).
  - Căng đau bầu ngực (căng sữa tích nhanh), thèm ăn (dễ đói), chướng bụng phù nề (đại tiện không thông), mệt mỏi buồn ngủ (dễ buồn ngủ), bực bội dễ cáu (áp lực tinh thần tăng).
  - Trong trạng thái thì gửi cho mô hình bằng chữ; ở tầng đầu tiên có mặt sau khi vào cửa sổ này, đạo diễn trần thuật cho một dòng “Tiền kinh:”, chế độ Ưu tiên cốt truyện thì không cho.
- Phong vị triệu chứng: triệu chứng thai kỳ hoặc tiền kinh vừa xuất hiện trên nhân vật sẽ được viết một câu “trông ra sao” theo việc nhân vật là ai, sau đó dùng tiếp trong bậc giai đoạn này.
  - Không phải Nhân tộc thì theo đặc điểm của tộc đó (giới thiệu chủng tộc, loại phái sinh, ma lực, nguyên tố, cơ quan đặc biệt, thiết lập của chính nhân vật), ví dụ ốm nghén của Tinh Linh viết thành ma lực bị thai kéo vào trong, lúc thi pháp ánh sáng đầu ngón tay tan đi, ngửi vị ngọt là buồn nôn.
  - Nhân tộc cũng đặt tên: chuẩn mực thế giới hoặc thiết lập của nhân vật có ma lực, tín ngưỡng thì viết theo đó, không có thì viết thành thói quen và khẩu vị của chính người này.
  - Khi mang thai chủng tộc khác, triệu chứng thai kỳ viết theo phản ứng mà thai tộc đó gây ra trên người mang, ví dụ Nhân tộc mang thai rồng thì ốm nghén viết thành dạ dày nóng ran, ợ ra mùi lưu huỳnh; triệu chứng tiền kinh chỉ xét chính nhân vật. Lần sau mang thai tộc khác thì triệu chứng thai kỳ được đặt tên lại.
  - Triệu chứng thai kỳ và hậu sản chia 5 bậc giai đoạn, cuốn chiếu ghi đè: thai kỳ đầu (dùng chung với giả thai), thai kỳ giữa, thai kỳ cuối～chuyển dạ, quá hạn／diên sản, hồi phục hậu sản. Sang bậc mới thì xóa tên thai kỳ của bậc trước và giữ nhiều nhất 3 mục để nối giọng, không làm phình lời nhắc hay bản lưu.
  - Chỉ đổi dáng vẻ, không đổi tác dụng; mô hình đọc được dạng “phong vị (nguyên văn)”.
  - Theo dõi xong thì gửi thêm một yêu cầu nhỏ để đặt tên, đạo diễn trần thuật đợi đặt tên xong mới nhắc triệu chứng này, nên lần đầu chính văn viết tới đã là bản theo chủng tộc; đặt tên thất bại thì nhắc theo nguyên văn, không bị kẹt.
  - Thế giới tả thực thì không đặt tên, dùng nguyên văn.
  - Khi chủng tộc, loại phái sinh đổi, hoặc mọc ra, mất đi dương vật (futa), tên cũ hết hiệu lực; triệu chứng đang có trên người sẽ được đặt tên lại theo thân phận mới và nhắc lại một lần.
- Triệu chứng cơ thể (`somatic`): triệu chứng thuần thể cảm nằm ngoài bể chuyển hóa tám nhu cầu, không đổi trị số nào, bật miễn nhu cầu thì vẫn có hiệu lực như thường.
  - Thế giới tả thực: rút từ bể thông lệ của Nhân tộc theo 5 bậc giai đoạn (chóng mặt, đau mỏi lưng, chuột rút bắp chân, ợ nóng, phù nề, tức ngực khó thở, đau căng xương mu, căng da bụng, đau co tử cung hậu sản, đổ mồ hôi trộm hậu sản, v.v.), không gửi yêu cầu đặt tên.
  - Thế giới không tả thực: lần đầu rút ở mỗi bậc giai đoạn, yêu cầu đặt tên tự soạn một lần 3 triệu chứng nguyên bản riêng của chủng tộc, loại phái sinh, chủng tộc thai nhi và giai đoạn hiện tại (gồm tiêu đề, thể cảm và loại biểu tượng), không áp cứng giải phẫu Nhân tộc, dùng tiếp trong cả bậc, sang bậc mới thì soạn lại.
  - Triệu chứng mới xuất hiện trong hồi phục hậu sản cũng vào đạo diễn trần thuật (“khó chịu hậu sản mới xuất hiện”), không kích hoạt lời nhắc bụng bầu / vóc dáng to ra.
- Hàng nhãn triệu chứng ở Tổng quan theo dõi: gộp vào cuối khối “Trị số trạng thái” (tách khỏi “Nhu cầu chuyển hóa”, bật miễn nhu cầu vẫn thấy), thống nhất dùng nhãn nhỏ SVG nét đơn sắc để hiện tắc nghẽn, tích nhanh, nới dung lượng, triệu chứng cơ thể và tiền kinh; tắc nghẽn / tích nhanh / nới dung lượng / tiền kinh dùng biểu tượng riêng của tám nhu cầu, triệu chứng cơ thể dùng 17 biểu tượng ngữ nghĩa phủ 129 tộc＋13 loại phái sinh (tiền kinh phân biệt bằng khung tròn nét đứt). Rê chuột hoặc bấm thì hiện một bong bóng theo chủ đề, ghi loại, phong vị và tác dụng.
- Văn phong đạo diễn: dưới mục “Mật độ miêu tả sinh lý” của trang Hệ thống thêm một ô chữ, ghi gợi ý sinh lý nên “viết thế nào” (ví dụ ướt át thẳng thừng, viết nhiều mùi và xúc giác, hoặc chỉ ám chỉ), gửi cho tuyến chính cùng gợi ý sinh lý của tầng này; tầng nào không có gợi ý thì không gửi. Nhiều nhất 500 chữ. Chỉ quản cách viết, những việc hệ thống quy định phải viết tới thì vẫn ưu tiên.

### Điều chỉnh

- Thai máy đổi sang do đạo diễn trần thuật nhắc: `pregnant.movementCue` trong trạng thái tuyến chính chỉ để tham khảo, câu “lượt này đưa vào một nét thai máy” chuyển vào gợi ý sinh lý của tầng, đi theo mật độ miêu tả.
  - Ưu tiên cốt truyện: không nhắc.
  - Cân bằng: khi có thai từ mức hiếu động trở lên, mỗi ngày truyện nhiều nhất một lần (như trước).
  - Nhập tâm: hễ không phải ngày yên tĩnh cả ngày thì nhắc, cách nhau ít nhất sáu giờ truyện và ít nhất 5 tầng (truyện nhảy thời gian cũng không đẩy ở mọi tầng).
  - Nhiều người thì mỗi tầng nhiều nhất một dòng: thai hiếu động nhất trước, hiếu động bằng nhau thì cho người lâu nhất chưa được nhắc, những người khác để dành cho tầng sau.
  - Nhân vật không có mặt thì không nhắc. Khi nhân vật chưa biết mình mang thai, gợi ý ghi thẳng là viết thành đầy hơi, nhu động ruột.
- Phần giải thích mở đầu của gợi ý sinh lý đổi thành “nhu cầu” không đòi xử lý trong lượt này, tránh mô hình tưởng cả đoạn đều có thể không viết.
- Những việc hệ thống tự kết toán đổi sang do đạo diễn trần thuật yêu cầu chính văn viết tới (“Vừa xảy ra:”, chỉ cho một lần, có mặt mới cho). Trước đây chỉ để ở ô thông báo của trạng thái, mô hình chính thường coi như không có.
  - Gồm: vỡ ối tự nhiên, sinh con trong lúc chuyển dạ, sẩy thai và tiêu biến do kiệt sức khỏe, xuất hiện điềm báo trước khi sinh (kể cả sinh non), chính thức vào cuộc sinh, kinh nguyệt tới theo chu kỳ.
  - Lời nhắc không nêu tên cha của thai. Khi nhân vật chưa biết mình mang thai thì viết theo cách nhân vật hiểu: sẩy ở Tiền phôi kỳ viết thành kinh nguyệt tới muộn, ra nhiều; điềm báo sinh viết thành bụng từng cơn thắt lại mà không hiểu vì sao.
  - Việc truyện viết trước, theo dõi ghi sau (sinh phẫu thuật, phá thai, trợ sinh phá ối) thì không cho, tránh mô hình chính viết lại lần nữa.
  - Ngoài ra còn cho: chuyển dạ bị kẹt (ngôi thai không thuận, song thai khóa nhau, kẹt vai, cùng một kiểu kẹt cho một lần), cơn gò yếu làm chuyển dạ dừng (sinh thật, mỗi lần dừng cho một lần), sổ nhau thai, áp lực tử cung quá cao (mỗi đợt cho một lần cảm giác cơ thể, không nói hậu quả), kết quả uống thuốc (thuốc phá thai đã ra thai, chưa ra mà giống như đã ra, không phản ứng; thuốc giục sinh chưa khởi phát), chuyển hóa tới giờ mới hoàn thành.
- Tuyến chính không còn đọc ô thông báo (`notify`), đó là lời nhắc công cụ viết cho mô hình theo dõi; điều tuyến chính cần biết đổi sang do đạo diễn trần thuật cho.
  - Điều cấm về vỡ ối, sinh con đổi thành một dòng “Giới hạn:”, có mặt thì tầng nào cũng cho, không xét mật độ miêu tả: chưa vỡ ối thì đừng viết vỡ ối, chưa tới Giai đoạn chuyển dạ 2 thì đừng viết sinh con qua đường sinh (sinh phẫu thuật thì viết theo truyện), trong diên sản thì không vỡ ối cũng không khởi phát.
  - Nhắc nhu cầu ở mật độ “Nhập tâm” đổi sang do đạo diễn cho: người có mặt mỗi tầng một dòng, liệt kê nhu cầu từ “cao” trở lên và mức độ (ví dụ “Nhu cầu: Giáp muốn đi vệ sinh (gần tới cực hạn), đói (rất khó chịu)”).
  - Thông báo đổi giai đoạn không nhắc riêng (cơn gò, thay đổi cơ thể, “Vừa xảy ra” đã bao gồm); điều nhân vật không biết thì vẫn không cho.
- Trong Tiền triệu chuyển dạ và chuyển dạ, đạo diễn trần thuật cho một dòng nhịp cơn gò: viết khoảng cách, mỗi cơn bao lâu, và lúc nghỉ thì vẫn nói chuyện đi lại như thường, không chỉ viết đau.
  - Mỗi giai đoạn dùng cảm giác khác nhau: thắt lại, trĩu xuống, mỏi lưng, muốn rặn, nóng rát khi bị căng ra; nhân vật có “Đau chính là sướng” thì viết theo khoái cảm.
  - Đổi giai đoạn là cho; Cân bằng cứ 4 tầng, Nhập tâm cứ 2 tầng thì cho lại một lần, Ưu tiên cốt truyện chỉ cho khi đổi giai đoạn.
- Thay đổi vóc dáng và ăn mặc trong thai kỳ do đạo diễn trần thuật nhắc: bụng bầu, cỡ ngực, mông, thể trọng tăng một cấp, một chiều của quần áo (che chắn, nâng đỡ, độ rộng, thuận tiện) vừa bị bụng bầu ép, hoặc vừa có triệu chứng thai kỳ mới, thì cho một dòng để nhân vật nhận ra một chỗ.
  - Chỉ cho chiều to ra, chật đi, cùng một cấp không lặp lại; nhân vật chưa biết mang thai thì viết thành béo lên, quần áo co lại, dạ dày ruột không khỏe.
  - Cân bằng, Nhập tâm mới cho, Ưu tiên cốt truyện thì không.
  - Triệu chứng thai kỳ gieo lại mỗi ngày: cùng một triệu chứng chỉ nhắc ở lần xuất hiện đầu của thai này, sau đó xuất hiện lại thì không nhắc.
- Bỏ biểu tượng nhỏ tắc nghẽn / tích nhanh / nới dung lượng ở góc trên trái ô nhu cầu, gom hết vào hàng nhãn triệu chứng ở cuối “Trị số trạng thái”.
- Quy tắc mặc định của phần mô tả cơ bản Noãn phương bỏ cột “triệu chứng | ảnh hưởng của kinh nguyệt, thai nghén, sinh nở lên nhân vật” (triệu chứng đổi sang do hệ thống và lời nhắc riêng quản); thiết lập chưa sửa preset cũ thì tự cập nhật, bản tự định thì không động tới.

### Sửa lỗi

- Tắt hệ thống nhật ký thì ngừng đọc và ghi. Khi mục “số nhật ký gần đây của một nhân vật gửi vào phân tích” ở trang Hệ thống đặt thành `0`, theo dõi không còn mang nhật ký cũ hay nhắc viết qua ngày, tầng thực thi từ chối lệnh ghi do mô hình gửi, trang Đăng ký cũng ẩn thẻ nhật ký và bỏ qua nhật ký đầu tiên. Nhật ký đã có vẫn giữ, bật lại thì viết tiếp được.
  - Đã kiểm chứng trong cuộc trò chuyện cách ly của SillyTavern `1.19.0`: tắt, khởi động lại rồi đọc bản lưu, và bật lại rồi viết thêm nhật ký.

- Đồng bộ đặt tên trẻ sơ sinh: khi nhân vật có con chưa đặt tên, lời nhắc theo dõi kèm động danh sách `[待命名孩子]` (ghi rõ `childIndex`, đặt tên hết thì tự mất); `bsRecordExperience(action='child')` nới dung sai khi thiếu `time` và khi kèm luôn `content`; đăng ký đứa con chưa tên thành Noãn phương hoặc Tinh phương thì bù luôn `child.name`, gia phả cũng không còn hiện “Chưa đặt tên” với `registeredAs` của bản lưu cũ.

- Khi giai đoạn còn thiếu một phần lẻ cực nhỏ (nhỏ hơn độ chính xác của đồng hồ) nên chưa tới hạn, đẩy thời gian sẽ báo “điều phối bể hỗn hợp không đẩy được thời gian hoặc không sinh sự kiện” rồi kẹt. Thỉnh thoảng gặp khi độ dài chu kỳ bị áp lực tinh thần chỉnh thành số lẻ.
- Thanh kéo, ô đánh dấu, danh sách thả xuống, thanh cuộn đổi dáng theo chủ đề, mười ba chủ đề mỗi cái một bộ. Trước đây đều là khung trắng, thanh kéo xanh và thanh cuộn xám gốc của trình duyệt.
  - Thanh kéo: rãnh, đoạn đã kéo, nút kéo đều vẽ theo chủ đề (khối vuông của Cổ điển, hình thoi của Cyber Ai Cập và Gothic, cánh hoa của Anh Đào, nút tròn trắng lớn của iPhone); cỡ điện thoại thì nút kéo to hơn, dễ kéo bằng ngón tay.
  - Ô đánh dấu: khung ngoài và dấu chọn vẽ theo chủ đề; chủ đề iPhone là công tắc iOS.
  - Thanh cuộn (cửa sổ gia phả, danh sách, phần giải thích): màu, độ dày, góc bo theo chủ đề, bỏ mũi tên hai đầu; iPhone là thanh mảnh bán trong suốt, Cyber là thanh vuông vàng nằm trong rãnh.
  - Danh sách thả xuống: khung và mũi tên lúc thu gọn vẽ theo chủ đề; danh sách mở ra chỉ đổi được màu nền và màu chữ của lựa chọn, trên điện thoại mở ra là bảng chọn của chính hệ thống, không đổi được.
- Màu ô nhu cầu của tám nhu cầu theo chủ đề: đầy thì dùng màu cảnh báo của chủ đề, cực dương và cực âm của loại phái sinh dùng hai màu của chính chủ đề (phần lớn lấy màu thai kỳ và màu quá hạn của lịch). Trước đây ba loại đều cố định đỏ, xanh lơ, hồng cánh sen neon, rất chói trên các chủ đề như Thủy mặc, Hơi nước, Gothic.
  - Chủ đề đơn sắc như Cổ điển, Phế thổ không có màu thứ hai để dùng: ô đầy đổi thành nền sọc chéo kèm khung đậm, cực âm dùng mực nhạt hơn một bậc.
- Chủ đề Cổ điển đổi được màu đèn nền: xanh lục (mặc định), xanh lam, hổ phách, chọn ở trang chủ đề. Xanh lam chính là màn tinh thể lỏng xanh sáng của chủ đề Ai Cập cũ.
- Chủ đề Phế thổ đổi được màu lân quang: xanh lục (mặc định), hổ phách, trắng.
- Đổi màu xong thì lịch, ô nhu cầu, nút điều khiển, nút bấm và hình tử cung đều đổi theo.
- Danh sách chủ đề bỏ phụ đề tiếng Anh, chỉ giữ tên tiếng Trung (ví dụ “5. Phế thổ”).
- Chủ đề “Ai Cập (Cyber)” đổi tên thành “Cyber” và làm lại, nghiêng về HUD cyberpunk: nền đen vàng neon làm chủ, xanh lơ làm tín hiệu (đánh dấu, đoạn đã đầy, rê qua), hồng đào làm cảnh báo.
  - Vỏ ngoài cắt góc trên trái, dưới phải, đáy có một dải sọc chéo vàng đen cảnh báo; bốn góc màn hình có ngoặc xanh lơ, bên dưới phủ lưới và vạch quét rất nhạt.
  - Nút bấm, biểu tượng trang chủ, thẻ nhân vật, thẻ phân trang đều đổi thành góc vuông hoặc cắt góc; rê qua nút thì thành nền vàng chữ đen, lóe lệch đỏ và xanh lơ trong tích tắc (không lóe ở chế độ tĩnh và khi hệ thống bật “giảm chuyển động”).
  - Phím Home đổi thành khối chữ nhật cắt góc, đầu phải có tam giác nhỏ xanh lơ; phông chữ đổi sang Chakra Petch, chữ Trung giữ như cũ.
  - Bảng màu lịch đổi sang màu neon: kinh nguyệt hồng đào, rụng trứng vàng, thai kỳ xanh lơ, quá hạn tím, hậu sản xanh lục huỳnh quang, giả thai xanh tím. Hình tử cung vốn đã là neon vàng lam nên không đổi.

## v1.6.6

### Thêm mới

- Tiền phôi kỳ: cắt ra tuần 0～5 của thai (35 ngày, đối xứng với lâm bồn kỳ) ở phía trước thai kỳ đầu, làm tổ luôn rơi vào kỳ này. Trước đây vừa làm tổ là vào thai kỳ đầu, có người chê vừa có thai đã ốm nghén.
  - Kỳ này hoàn toàn không có triệu chứng (ốm nghén, căng ngực, tiểu nhiều đều bắt đầu từ thai kỳ đầu), không có thai máy, bụng không lớn; sự kiện chăm sóc ngoài ống kính cũng không rút, vì đa phần còn chưa biết mình mang thai.
  - Chưa nhìn ra giới tính thai: kỳ này mô hình chính không nhận được giới tính, thẻ thai nhi ở trang theo dõi hiện “Chưa phân hóa” khi tuổi thai của chính nó trong vòng 5 tuần, vào thai kỳ đầu mới hiện.
  - Độc chất, bệnh tật, lời nguyền trong kỳ này là “được cả hoặc mất cả”: mỗi thai gieo riêng một lần, nhẹ 10%, rõ rệt 35%, nặng 70% ngừng phát triển (đa thai thì thai đó tiêu biến, đơn thai thì sẩy, miễn sẩy thai thì chặn được), thai sống sót hoàn toàn không bị ảnh hưởng; sự kiện thai nhi ở trang theo dõi viết thành mấy thai ngừng phát triển, mấy thai không bị ảnh hưởng. Ngoại thương, quá sức thì trừ sức khỏe như thường.
  - Cửa sổ của dị kỳ phục thai, thai trong thai, túi trữ tinh, phôi ngủ tỉnh dậy vẫn tính tới 14 tuần, gồm cả Tiền phôi kỳ; thời điểm hé lộ thai dị kỳ và thai trong thai không đổi.
  - Đường cong sinh trưởng thai: Tiền phôi kỳ lượng thai là 0, thai kỳ đầu lớn lên trơn tru, từ tuần 14 giống như cũ; bụng bầu bù phần 5 tuần đầu trong thai kỳ đầu. Đồ thị sinh trưởng ở Bách khoa thêm một đoạn “tiền phôi”.
  - Thể trọng, ngực, mông và bụng bầu cũng vậy: Tiền phôi kỳ hoàn toàn không đổi, thai kỳ đầu nối vào trơn tru, từ tuần 14 giống như cũ. Vì vậy sẩy ở Tiền phôi kỳ không có phần sụt lại hậu sản.
  - Cả thai kỳ kết thúc trong Tiền phôi kỳ (sẩy thai, phá thai) thì không vào hồi phục hậu sản, bắt đầu vòng mới thẳng từ ngày 0 của kỳ kinh nguyệt, lần ra máu đó coi như kinh nguyệt tới muộn; không căng sữa, tộc có túi ấp cũng không phải chờ suông thời gian trong túi. Kinh nghiệm sẩy thai hoặc phá thai vẫn ghi.
  - Thuốc phá thai trong Tiền phôi kỳ cũng là được cả hoặc mất cả: thai không bị ra thì không trừ sức khỏe.
  - Gánh nặng lên mẹ và phân bổ chăm sóc không được bù: Tiền phôi kỳ không ăn vào cơ thể mẹ, chăm sóc hay lơ là đều chưa ảnh hưởng tới thai; thai kỳ đầu nối vào từ từ, noãn sinh, noãn thai sinh, thai chuyển noãn sinh vốn lớn nhanh ở đoạn đầu sẽ không quá mệt ở tuần 10～13. Vì vậy tổng gánh nặng cả thai kỳ mất phần đầu, loại chín sớm giảm khoảng 40%, loại Nhân tộc gần như không đổi.
  - Điểm làm tổ vượt ngày 34 (nhân vật ghi chu kỳ cũ lúc đăng ký, chủng tộc tự định) thì kẹp về 34.
  - Hồi quy vào thai kết thúc, tiêm mang thai khi gỡ lỗi đều bắt đầu từ ngày 1 của Tiền phôi kỳ.
  - Bản lưu cũ không cần xử lý: giai đoạn tính lại theo ngày thai, phần trong 5 tuần của thai kỳ đầu sẽ hiện thành Tiền phôi kỳ.

### Điều chỉnh

- Bảy chủng tộc làm tổ quá muộn được đổi chu kỳ hoặc tốc độ thai, để làm tổ đều rơi vào trước tuần thứ 5. Trước đây tộc có tốc độ thai nhanh, chu kỳ dài thì vừa làm tổ đã là tuần 5 rưỡi tới tuần 8.
  - Quái Điểu loại: chu kỳ 7.5 → khoảng 5 ngày, tốc độ thai 20 → 10 lần (đủ tháng từ 14 ngày thành 28 ngày).
  - Nguyên Thú tộc: chu kỳ 28 → khoảng 11 ngày, kỳ nghỉ tình 253 → 270 ngày, tổng độ dài một mùa không đổi.
  - Đại Thú tộc: chu kỳ 21 → khoảng 11 ngày.
  - Quái Khuẩn loại: chu kỳ 28 → khoảng 18 ngày, tốc độ thai 3.3 → 3 lần (đủ tháng khoảng 85 → 93 ngày).
  - Quái Trùng loại: chu kỳ 7.5 → khoảng 5 ngày.
  - Quái Thực loại: chu kỳ 28 → khoảng 22 ngày.
  - Dăng Ma: chu kỳ 14 → khoảng 11 ngày.
  - Chu kỳ của nhân vật đã đăng ký là trị số ghi lúc đăng ký, giữ như cũ; đăng ký mới mới dùng trị số mới.
- Đại Thú tộc, Khuẩn Độc tộc có túi ấp thì hồi phục hậu sản kéo dài hơn, ấu thể ở trong túi lâu hơn:
  - Đại Thú tộc khoảng 14 ngày → khoảng nửa năm (168 ngày), nằm giữa chồn túi và kangaroo;
  - Khuẩn Độc tộc khoảng 14 ngày → 28 ngày.
  - Hết kỳ hồi phục mới trở lại chu kỳ kinh nguyệt, nên khoảng cách giữa hai lần sinh cũng dài theo.

### Sửa lỗi

- Tiết sữa sau sẩy thai, phá thai tính theo đã mang tới đâu: phụ tải căng sữa của hồi phục hậu sản nhân tỷ lệ thai trình (ngày thai hữu hiệu ÷ 280), trước đây sẩy ở thai kỳ đầu cũng căng sữa như vừa sinh xong.
- Diên sản mỗi lần đều kéo 4 tuần: trước đây lần đầu kéo một hơi tới tuần 52, sau đó mỗi lần 4 tuần, hai đoạn không nhất quán. Đờ tử cung vẫn là kéo qua tuần 52 mới bị: những lần mà điểm cuối của diên sản vượt tuần 52 thì mỗi lần đờ tử cung +1.
- Mổ lấy thai: từ lâm bồn kỳ tới Giai đoạn chuyển dạ 1, câu “cấm miêu tả thai ra đời” mà mô hình chính nhận được theo mặt chữ chặn luôn cả mổ, nay chỉ cấm sinh qua đường sinh, ghi rõ sinh phẫu thuật như mổ thì viết theo truyện; quy tắc của mô hình theo dõi và phần giải thích `bsChildbirth` cũng ghi rõ mổ theo lịch ở thai kỳ cuối và mổ khẩn cấp trong chuyển dạ đều dùng nó để ghi thành sinh phẫu thuật.
- Trên TauriTavern 2.5, mở cuộc trò chuyện mới rồi đăng ký ngay thì có thể hiện “đăng ký xong” mà trang theo dõi lại nói không có nhân vật đã đăng ký: trong lúc chờ API, key của cuộc trò chuyện đổi từ tên tệp sang ID ổn định của TT, kết quả ghi vào chỗ cũ không ai đọc. Nay đăng ký trả về thì ghi vào trạng thái của cuộc trò chuyện lúc đó, key đổi thì dữ liệu đã ghi cũng dời theo; trong lúc chờ mà chuyển sang cuộc trò chuyện khác thì không ghi, nhắc quay lại cuộc trò chuyện gốc để đăng ký lại.
- Đặc tả thân thể mang thai không còn vẽ vết ướt trên quần khi buồn tiểu quá mức: chủng tộc nào cũng rỉ, hình âm hộ đã vẽ rỉ tiểu rồi.

## v1.6.5

### Thêm mới

- Chuyển tinh dịch: `bsDrainSperm` thêm `mode=transfer`, kèm `to` để chỉ định một Noãn phương khác đã đăng ký, dời tinh dịch trong tử cung nhân vật này sang cơ thể đối phương (chuyển bằng miệng, chảy sang khi cọ xát, dùng dụng cụ hút ra rồi bơm vào, xúc tu vận chuyển…).
  - `amount` chính là lượng dời sang, không tính hao hụt thêm; bên này bị trừ đúng lượng đó. Cho `male` thì chỉ dời phần của Tinh phương đó; trong cơ thể không có phần của người này thì từ chối, câu trả lời liệt kê đang có của ai.
  - Mỗi phần dời sang giữ nguyên Tinh phương, chủng tộc, huyết thống và chất lượng gốc, thụ thai theo điều kiện của đối phương, cha vẫn là Tinh phương gốc. Đối phương có túi trữ tinh và đang mở thì cũng tự thu trước một phần nhỏ như khi xuất vào.
  - Thai có được theo cách này ghi lại là qua ai chuyển tới, thông báo cũng viết rõ.
  - Đối phương từ thai kỳ giữa trở đi vẫn bơm vào được, chỉ là không thụ thai; trong Tiền triệu chuyển dạ thì cũng làm chín cổ tử cung như khi xuất vào.
  - Trong cơ thể nhân vật không có tinh dịch thì không ghi (chỉ trao đổi ái dịch thì không tính); không động tới túi trữ tinh của nhân vật, muốn dời phần trong túi thì phải `release` trước. Bên nào đang bị kiếm khóa, hoặc đối phương là bên được thu vào tử cung, thì từ chối.

- Đình dục kiểu khế ước: `bsImplantEmbryo` thêm `wakeOnTransform`, dành cho cốt truyện “gieo trước, đợi nhân vật biến thành gì đó mới thai nghén” (chủ khế ước gieo lúc lập ước thành Chú Phược, gieo lúc sơ ủng, gieo lúc kết đan…).
  - Thứ được gieo có thể là trứng của chính nhân vật (`provider` là bản thân nhân vật, giống của chủ khế ước làm trứng thụ tinh, con thuộc về nhân vật), cũng có thể là trứng thụ tinh của người khác (mang thai hộ).
  - Nhân vật phải đang chuyển hóa phái sinh: trong cùng một lượt ghi chuyển hóa trước (cho `hours`) rồi mới cấy. Phôi ngủ tới đúng khoảnh khắc chuyển hóa hoàn thành mới làm tổ, một lần đẩy vượt qua cũng tỉnh đúng khoảnh khắc đó; khi tỉnh thì nhân vật đã là loại phái sinh mới, không bị bài xích huyết mạch.
  - Chuyển giới thì không tính; chọn một trong hai với `sleepDays`; thế giới tắt đình dục thì không dùng được. Phần thường thức phái sinh của Chú Phược thêm một câu là chủ khế ước có thể làm vậy.
  - Khi tỉnh mà nhân vật còn mang thai khác và đã qua cửa sổ dị kỳ thì phôi khế ước không biến mất, đợi sinh xong thai này, hồi phục về chu kỳ rồi mới làm tổ.
  - Thuốc trợ thai không đánh thức được phôi khế ước; phôi bị thuốc phá thai hoặc tránh thai khẩn cấp cuốn đi thì chuyển hóa vẫn hoàn thành. Trong lúc ngủ mà nhân vật lại có thai khác: thai còn chờ làm tổ thì cùng làm tổ, đã làm tổ mà còn trong cửa sổ dị kỳ thì thành thai dị kỳ.

- Thai bách hợp: danh mục thuốc thêm một tác dụng “Dung noãn” (phải định nghĩa thành thuốc mới có, thế giới tả thực không cung cấp). Noãn phương uống vào thì tạm thời “xuất” được như Tinh phương, khiến một Noãn phương khác mang thai con gái của hai người.
  - `male` của `bsAddSperm` điền nhân vật này: không có kiếm thì là áp sát, không xét thể hình, không tính phá trinh, không kéo sa tử cung, không khóa, không đeo bao. Noãn phương chưa uống thuốc và cũng không có hồ sơ Tinh phương cùng tên (không phải futa) mà làm Tinh phương thì bị từ chối: hai Noãn phương cọ xát, trao đổi ái dịch thì không ghi.
  - Thứ xuất ra là dịch noãn mang một trứng của nhân vật, lượng theo thể hình và mức thuốc (nhẹ 0.5, vừa 1, mạnh 2 lần; mức vừa của Nhân tộc khoảng một lần xuất tinh), chất lượng là chất lượng trứng của lượt này; sau rụng trứng có mấy trứng thì xuất được mấy lần, không có trứng thì không xuất được.
  - Dịch noãn cũng như tinh dịch: phải đợi đối phương rụng trứng, có suy giảm, có tranh trứng với tinh dịch khác, khác chủng thì theo quy tắc chung; một phần chỉ thụ tinh được một lần, không thu vào túi trữ tinh hay chuyển cho người khác được. Tinh dịch của người khác trong tử cung nhân vật không xuất theo, muốn dời thì dùng chuyển tinh dịch.
  - Futa uống cũng được: cùng một lần xuất tinh mang thêm một phần dịch noãn. Hai người đều uống, mỗi bên chỉ có một trứng mà xuất cho nhau thì trứng đều đưa cho đối phương, cả hai bên đều không mang thai.
  - Con thụ thai bằng dịch noãn luôn là con gái (chủng tộc vô tính, lưỡng tính thì theo chủng tộc), trên gia phả có hai “mẹ”, không có cha, thẻ thai nhi viết “người mẹ còn lại”, thông báo viết rõ là dịch noãn của ai.

### Sửa lỗi

- Nhân vật chuyển hóa phái sinh trong lúc phôi ngủ, thì thai tỉnh dậy tính khuynh hướng phái sinh theo loại phái sinh hiện tại của nhân vật, tương đương thụ thai trong cơ thể mới; trước đây dùng loại phái sinh cũ lúc thụ tinh.
- Khi chính văn chỉ nói chuyển hóa “phải mất cả ngày mới xong”, mô hình theo dõi đẩy luôn cả ngày đó, chuyển hóa hoàn thành ngay tại chỗ. Nay chỉ đẩy khoảng thời gian thật sự trôi qua trong truyện, chưa hết thì chỉ ghi chuyển hóa.

## v1.6.4

### Thêm mới

- Trang theo dõi thêm “Không theo dõi tầng mới nhất” (mặc định tắt): câu trả lời AI mới nhất chưa theo dõi vội, đợi câu sau ra mới theo dõi nó, roll lại hay dùng bút chì sửa tầng mới nhất đều không tốn yêu cầu. Đổi lại trạng thái mà tuyến chính thấy sẽ chậm một tầng; phân tích tay vẫn theo tới tầng mới nhất.

- Đình dục của phôi: một số chủng tộc Tinh phương mang “Hạt giống ngủ say”, khiến phôi sau thụ tinh ngủ một thời gian rồi mới làm tổ. Do Tinh phương quyết định, người mang là tộc nào cũng vậy, Nhân tộc cũng dính.
  - Chắc chắn ngủ: Hùng Nhân tộc, Selkie, Liêm Dữu, Nhân Lộc, Tuyết tộc, Cự Ma, Matango, Quái Khuẩn loại, Quái Thực loại, Sa Trùng tộc, Quái Trùng loại, Quái Ngư loại, Khuẩn Độc tộc. Thai nào cũng ngủ, ngủ tới mùa tỉnh của tộc đó. Trang lịch pháp thêm một nhóm “Mùa tỉnh đình dục” để định ngày, khi soạn lịch pháp từ thẻ nhân vật thì mô hình chọn luôn theo thiên tính từng tộc (hệ ngủ đông chọn mùa xuân, hệ bào tử và sa mạc chọn mùa mưa…); chưa định thì ngủ 60～180 ngày, tộc có thai kỳ nhanh thì ngủ ngắn.
  - Tùy hoàn cảnh: Camazotz, Đại Thú tộc, Goblin, Thâm Tiềm Giả, Quái Thú loại, Quái Bò Sát loại, Nhung Trùng tộc. Ngủ khi trong truyện của lượt thụ tinh người mang suy nhược, áp lực tinh thần cao, đói hoặc khát, thêm mỗi mục thì ngủ thêm một chu kỳ (nhiều nhất 4); tình trạng tốt thì làm tổ như thường. Kinh hãi và đói khát trong cùng đoạn truyện như bị làm nhục, bị giam cũng tính: xét hoàn cảnh lúc lượt theo dõi đó kết thúc, khi phôi chưa làm tổ.
  - Ngủ tới ngày nào đã định ngay lúc thụ tinh, sau đó người mang bồi bổ khỏe lại cũng không tỉnh sớm; tỉnh rồi thì làm tổ luôn, không ngủ lại. Một lần đẩy nhiều tháng thì quyết định nơi đi theo giai đoạn của người mang vào ngày tỉnh.
  - Lúc ngủ không tính là mang thai, chu kỳ vẫn chạy, kinh nguyệt hay thải tinh đều không cuốn đi được. Cùng lúc nhiều nhất ngủ 3 phôi.
  - Tránh thai khẩn cấp dùng cùng cửa sổ với phôi thường: uống trong vài ngày sau thụ tinh thì vẫn cuốn đi được, qua thời điểm đáng lẽ làm tổ thì vô dụng.
  - Thuốc phá thai cũng tác dụng lên phôi ngủ, mỗi phôi gieo riêng một lần theo độ mạnh của thuốc, uống lúc không mang thai cũng vậy; uống thuốc trợ thai sẽ đánh thức phôi ngủ, lần đẩy thời gian sau thì làm tổ.
  - Khi tỉnh mà người mang đang ở chu kỳ kinh nguyệt thì làm tổ; ở thai kỳ đầu còn dị kỳ phục thai được thì thành thai dị kỳ, đủ điều kiện thì thành thai trong thai; đang hồi phục hậu sản thì đợi hết hồi phục; tỉnh trong giả thai thì làm tổ luôn, giả thai thành thật; các thai trình khác thì không làm tổ được, phôi mất.
  - Thai tỉnh dậy rồi làm tổ có thêm nhãn “Đình dục”.
  - Cấy ký sinh: `bsImplantEmbryo` thêm `sleepDays`, dùng cho cốt truyện “cấy vào rồi ẩn nấp trước” như Xúc Tu Quái, Hoạt Thể Khải Giáp, Đoạt Tâm Ma, giai đoạn nào cũng gieo được, kể cả hồi phục hậu sản và giả thai kỳ.
  - Tham số trò chơi sinh sản thêm “xác suất Tinh phương gây đình dục”, mặc định 1, đặt 0 thì tắt (phần ẩn nấp của cấy ghép cũng tắt theo).
  - Thường thức chủng tộc: tộc mang hạt giống ngủ say có thêm một dòng “Hạt giống ngủ say” trong thiết lập bổ sung sinh lý chủng tộc, mô hình viết truyện và mô hình theo dõi đều biết phôi của tộc này sẽ ngủ trước (loại chắc chắn ngủ thì ghi mùa tỉnh); đó là thiên tính, không do ai quyết định, người mang không cảm thấy, cũng không biết lần này có hay không.
  - Bách khoa: tộc có hạt giống ngủ say thêm nhãn “Hạt giống ngủ say”, dưới “Chu kỳ và thụ thai” thêm một dòng ghi rõ là loại nào, khi nào sẽ ngủ. Trình biên tập thêm danh sách chọn “Hạt giống ngủ say” (không có / chắc chắn ngủ / tùy hoàn cảnh), chủng tộc dựng sẵn đổi loại hoặc tắt được, chủng tộc tự định cũng đặt được, Bách khoa lưu trong thẻ nhân vật cũng mang theo.
  - Giấu đi giống như thai dị kỳ trước khi hé lộ: trang theo dõi không liệt kê, mô hình viết truyện cũng không thấy, chỉ tra được trong dữ liệu gốc ở trang Biến số; tỉnh dậy làm tổ rồi mới hiện như thai kỳ thường; người mang không biết thai này từng ngủ, lai lịch “đình dục” cũng không gửi cho mô hình viết truyện, trang theo dõi thì vẫn ghi nhãn.

### Sửa lỗi

- Khi “Chi tiết cơ quan sinh dục” đang tắt, mô hình theo dõi không thấy nhân vật có túi, trong túi có của ai, truyện viết thả phần đã trữ ra cũng không ghi. Túi trữ tinh là chức năng sinh sản, không phải ngoại hình, nay bật hay tắt đều gửi.
- Phần giải thích “Thuốc phá thai” trong danh mục thuốc thông dụng không còn viết “chỉ dùng cho thai đã làm tổ”: nhân vật sợ mình có thai là uống, trông như chưa mang thai cũng ghi lại như thường.
- Phần tự rỉ từ túi trữ tinh lúc rụng trứng gần như không thụ thai: lượng rỉ ra ít, lại bị dọn cùng tinh dịch sót ở âm đạo. Nay sức thụ thai của phần rỉ ra nhân 10 lần, cố ý trữ đầy một phần để nó tự rỉ lúc rụng trứng thì cơ hội có thai tương đương giao phối đúng ngày rụng trứng; chỉ dựa vào phần nhỏ tự thu khi xuất vào thì vẫn là chuyện ngoài ý muốn hiếm gặp. Phần nhân vật chủ động thả ra thì không được nhân.
- Phôi ngủ tỉnh dậy khi đã qua cửa sổ thụ thai trong thai kỳ nên không làm tổ được, nay theo dõi nhận được thông báo kết toán này (trước đây bị lời nhắc của cùng lần đẩy ghi đè).
- Đặc trưng con lai “lấy tộc có tỷ lệ lớn nhất”, quy tắc khi bằng nhau thống nhất thành một bộ: bình thường theo mẹ (không biết mẹ là ai thì theo cách viết “cha x mẹ” lấy tộc viết sau), con được thụ thai khi mẹ đang bật vạn tộc tương dung thì đảo lại theo cha (không biết cha thì lấy tộc viết trước). Bố cục ngoại khẩu, dáng âm hộ, tử cung buồng trứng, gợi ý kiếm, chất liệu đường sinh, túi ấp, trữ tinh, sống dưới nước, sống đơn độc, phôi hình, noãn kèm, kiểu sinh trưởng thai và biểu tượng gia phả đều theo điều này. Trước đây vạn tộc tương dung chỉ đổi phôi hình, noãn kèm và biểu tượng, còn lại vẫn theo mẹ; phôi hình và biểu tượng khi không biết mẹ thì lấy tộc viết trước, tức là theo cha. Khi đứa con như vậy được đăng ký thành nhân vật hoặc Tinh phương thì “theo cha” cũng mang theo.
- Sau khi yêu cầu thất bại, bấm vạch sóng góc trên phải lần nào cũng nhảy tới nhật ký API, phải đợi yêu cầu sau thành công mới vào được trang Hệ thống, nên khi cài đặt API hỏng thì mãi không sửa được. Nay cùng một lần thất bại chỉ tự mở nhật ký một lần, bấm nữa thì vào trang Hệ thống.

## v1.6.3

### Thêm mới

- Túi trữ tinh: Noãn phương có thể cất tinh trùng lại, sau này thả ra để thụ tinh.
  - Chủng tộc trữ được tinh: chim (Điểu tộc, Quái Điểu loại, Tiên Hạc, Dạ Kiêu, Thiên Cẩu, Siren khoảng 7 ngày giảm nửa, Lôi Điểu, Kê Xà tộc 14 ngày), bò sát (Tích Dịch Nhân, Quái Bò Sát loại 60 ngày, Khủng Long tộc 30 ngày, Xà Nhân, Medusa 120 ngày, Quy tộc 240 ngày), hệ côn trùng (Quần Cư Trùng Nhân 730 ngày, Lô Nha 180 ngày, còn lại 14–120 ngày), Giao Nhân, Vinh Nguyên tộc, Camazotz, Mị Ma (30 ngày), Tinh Kiển tộc (365 ngày). Nhân tộc và chủng tộc khác thì không. Bách khoa thêm cột “Bán rã trữ tinh (ngày)”, ghi đè được, gắn vào thẻ được. Con lai không tính trọng số, xét tộc có tỷ lệ huyết thống lớn nhất: huyết thống chính trữ được tinh thì có túi hoàn chỉnh, không thì không có; thẻ nhân vật viết rõ là trữ được (hoặc không) thì khi đăng ký ghi trị số cá nhân theo thẻ (`base.spermStorageDays`). Trang Đăng ký cũng thêm danh sách chọn “Túi trữ tinh” giống túi ấp: để mô hình (theo thẻ nhân vật, không viết thì theo chủng tộc), có (theo tốc độ giảm nửa của chủng tộc, chủng tộc vốn không có thì khoảng 30 ngày), không có.
  - Túi nhỏ hơn tử cung: dung lượng khoảng một phần năm tử cung chưa mang thai (thể hình Nhân tộc là 20, tăng giảm theo bội số dung tích của thể hình), không lớn theo tử cung thai kỳ.
  - Cất vào: khi xuất vào đường sinh, cơ thể tự thu 15%, phần này không vào tử cung; nhân vật cũng dùng được `mode=store` của `bsDrainSperm` để thu phần trong tử cung vào theo tỷ lệ. Túi đầy thì chỉ thu được phần còn trống, đầy hẳn thì `store` bị từ chối, phần tự thu vẫn vào tử cung như thường.
  - Thả ra: `mode=release` của `bsDrainSperm` thả phần trong túi về ống dẫn trứng theo tỷ lệ, sau đó đẩy thời gian thì tham gia thụ tinh như thường (ví dụ chọn thả lúc rụng trứng). `store` và `release` thêm `male` được để chỉ thu, chỉ thả phần của một Tinh phương (chọn ai làm cha đứa con); trong túi không có phần của người này thì bị từ chối và liệt kê trong túi có của ai.
  - Tự rỉ lúc rụng trứng: mỗi lần rụng trứng tự nhiên, các phần trong túi rỉ hai phần mười theo tỷ lệ về ống dẫn trứng, truyện không viết tới cũng xảy ra, nên phần tự thu dùng được. Rụng trứng do cực khoái kích thích thì không tính. Thụ thai bằng tinh trùng trong túi thì thông báo viết rõ “dùng tinh trùng của ai đó, cất vào túi trữ tinh N ngày trước”, thai ghi lại thời điểm cất.
  - Thu thả do nhân vật điều khiển: phần cất trong túi không thụ thai, không tính vào dung lượng tử cung, kinh nguyệt và thải tinh (`mode=drain`, mặc định) đều không cuốn đi được; thả về tử cung rồi thì như tinh dịch thường, thụ thai được, cũng bị kinh nguyệt hay thải tinh cuốn đi. Trong túi chỉ suy giảm theo bán rã, không liên quan chất lượng tinh trùng, chia lần đẩy thế nào cũng như nhau. Mỗi phần vẫn mang bản chụp Tinh phương, chủng tộc, huyết thống và chất lượng.
  - Mang thai: thai kỳ đầu trong cửa sổ dị kỳ phục thai thì thu, thả như thường; từ thai kỳ giữa nút nhầy cổ tử cung bịt lại, xuất vào không tự thu, cũng không thu hay thả được, phần trong túi vẫn giữ và vẫn suy giảm, đợi sau sinh trở lại chu kỳ kinh nguyệt.
  - Nhân vật không trữ được tinh mà dùng `store`, `release` thì bị từ chối.
  - Hình tử cung: nhân vật trữ được tinh có một túi tròn có mặt bóng vẽ phía trên ống dẫn trứng trái, ống dẫn rủ xuống nối vào ống dẫn trứng; tìm chỗ trống theo hình đã vẽ xong, không đè tử cung, dáng buồng trứng nào hay thước đo bên trái, ống dẫn cũng chỉ đi chỗ trống. Thai kỳ cuối tử cung căng tới mép khung, ống dẫn trứng bị buồng trứng lớn che thì ống dẫn đổi sang nối vào sừng tử cung trái, không đủ chỗ thì đổi sang túi nhỏ hơn một cỡ. Mức đầy là tỷ lệ lượng trong túi trên dung lượng túi, mỗi Tinh phương một lớp (cất trước nằm dưới), di chuyển theo thai trình. Khi thu vào, tinh dịch đi dọc buồng tử cung, sừng tử cung, ống dẫn trứng lên trên; khi thả ra thì từ túi qua ống dẫn trứng về phía buồng trứng; lúc xuất tinh cũng thấy phần nhỏ tự thu.
  - Trang theo dõi thêm nhóm “Túi trữ tinh”: giữa biểu đồ vành là lượng trong túi / dung lượng, hàng của mỗi Tinh phương dưới dòng chủng tộc thêm một dòng ghi cất từ bao lâu trước; bao lâu giảm nửa và quy tắc thu thả gom vào bong bóng dấu hỏi cạnh tiêu đề, khi đang bịt thì ghi “Đang bịt kín”. Phần giải thích xem trước tĩnh của “Nguồn tinh dịch” cũng gom vào dấu hỏi, không chiếm thêm một đoạn.
  - Lời nhắc: trạng thái nhân vật thêm một câu `spermStore` (có khả năng trữ tinh mới gửi, gồm lượng trong túi và dung lượng), tư liệu chủng tộc và trang Bách khoa thêm một dòng giải thích trữ tinh.

### Điều chỉnh

- Ma Tượng đổi thành tên chung của chủng tộc thân đá: ngoài tạo vật nặn bằng đất sét, đá, kim loại, còn gồm người đá sinh tự nhiên từ mạch núi quặng (chủng tộc chất đá do người tạo thì có riêng Thạch Tượng Quỷ). Vẫn vô tính, thai kỳ dài, độ khó thụ thai giảm từ 6 xuống 3, lai được với tộc khác nhưng hơi khó. Nhân vật Ma Tượng hiện có theo ngay trị số mới.

### Sửa lỗi

- Trên điện thoại, cửa sổ nhật ký API cao hơn màn hình, thanh tiêu đề và nút đóng bị đẩy ra ngoài mép trên, không bấm được. Nay cửa sổ định chiều cao theo phạm vi thật sự nhìn thấy, nút đóng luôn nằm trong màn hình.

## v1.6.2

### Thêm mới

- Đạo diễn trần thuật: mô phỏng sinh lý vẫn tinh vi như cũ, nhưng ăn uống bài tiết thường ngày không còn cứ vài tầng lại phải viết một lần.
  - Trang Hệ thống thêm “Mật độ miêu tả sinh lý”: Ưu tiên cốt truyện, Cân bằng (mặc định), Nhập tâm. Chỉ chỉnh có viết vào truyện hay không, không đổi tốc độ tích. Ưu tiên cốt truyện và Cân bằng để nhân vật tự xử lý nhu cầu thường ngày ngoài ống kính, chính văn chỉ viết nhu cầu đang nhịn hoặc đã tới cực hạn; Cân bằng ngoài ra cứ 15 tầng có nhiều nhất một gợi ý thường ngày (dùng chung cả cuộc trò chuyện, có mặt bao nhiêu người cũng vậy, nhu cầu cùng loại gộp thành một, ví dụ “Giáp, Ất đều buồn ngủ”). Nhập tâm là cách làm trước 1.6.1.
  - Bậc tự lo (`base.selfCareLevel`): Chăm chỉ thì tới “vừa”, Thường (mặc định) tới “cao”, Trì hoãn tới “đầy”, Nhẫn nhịn thì nhịn tới “bùng” mới đi. Khi đăng ký thì xét theo tính cách trong thẻ nhân vật, sau đó sửa được ở trang Biến số đầy đủ. Tự lo ngoài ống kính gồm tiểu, đại tiện, đói, khát và cực tính phái sinh; một chuyến đi vệ sinh giải quyết cả tiểu lẫn đại, một bữa cơm giải quyết cả ăn lẫn uống. Buồn ngủ, sữa, mùi, bầu bạn thì không tự lo.
  - Đang nhịn: có nhu cầu mà không thể hoặc không được phép giải quyết (không tìm được nhà vệ sinh, bị ra lệnh không được đi, buồn ngủ giữa giờ thi, trai giới, bị phong ấn…), tám nhu cầu và cực tính phái sinh đều nhịn được. Mô hình theo dõi đánh dấu theo truyện bằng `options.hold` của `bsAdjustMetabolism`; mô hình xét sót thì đánh dấu tay ở thẻ gỡ lỗi của trang Biến số; truyện thật sự giải quyết mục đó thì tự nhả (lén giải tỏa một chút thì không tính); phần nhịn do mô hình đánh dấu phải gia hạn mỗi lượt, đã đẩy thời gian mà không đánh dấu lại thì coi như trở ngại đã hết. Nhu cầu đang nhịn thì không tự lo, vẫn tích như thường, rời cảnh cũng tính.
  - Chịu tới cực hạn: nhu cầu đang nhịn dừng ở “bùng” một thời gian thì hệ thống tự cho xảy ra, viết thành phản ứng cơ thể không tự chủ: tiểu không tự chủ, ngủ thiếp, chóng mặt suy nhược, trào sữa, cực tính phái sinh bạo tẩu hoặc cạn kiệt. Chịu được bao lâu tùy nhịp chủng tộc, sinh lực, bậc tự lo (Nhẫn nhịn chịu lâu), áp lực tử cung thai kỳ (áp lực đầy còn sáu phần mười, tiền triệu và chuyển dạ giảm thêm một nửa), triệu chứng như tiểu nhiều và sa tử cung; buồn tiểu của Nhân tộc chưa mang thai khoảng một giờ, thai kỳ cuối lại tiểu nhiều thì khoảng 20 phút. Tiểu, đại tiện, buồn ngủ, sữa, cực tính phái sinh khi không chịu nổi thì tự nhả nhịn, đói, khát thì vẫn nhịn. Nhân vật do người chơi điều khiển cũng như NPC, truyện cố chịu không kéo dài thời hạn.
  - Mô hình viết truyện có thêm một đoạn “gợi ý sinh lý của tầng này”: nhu cầu đang nhịn lên mỗi cấp (cao, đầy, bùng) thì cho một mục, cùng cấp không lặp lại, cùng người cùng nguyên nhân thì gộp mấy mục thành một; sự kiện không chịu nổi viết thành “Vừa xảy ra: …”, yêu cầu chính văn lượt này viết tới; gợi ý được tiêm riêng trước tin nhắn gần nhất, đi theo bản chụp tầng, xóa tầng hay roll lại đều khôi phục; rời cảnh thì không gợi ý, lượt trở lại cảnh thì bù một mục. Mô hình chính có viết hay không vẫn tùy preset: có preset cấm quyết định hành động thay user, nhân vật do người chơi đóng khi không chịu nổi có thể bị bỏ qua.
- Sự kiện thai nhi ngoài ống kính: chăm sóc trước sinh đổi sang quản sự kiện sức khỏe thai xảy ra ngẫu nhiên khi đẩy thời gian; Tận tâm an thai và Chu đáo chủ yếu là nghỉ dưỡng, tẩm bổ; Chưa nhận ra là quá sức vô tình, uống thứ không nên uống, sinh hoạt đảo lộn khi chưa biết mình mang thai; Bỏ bê, Hành hạ thai thì toàn điều bất lợi. Mỗi tuần thai rút theo hạt giống nhân vật, chia lần đẩy thế nào cũng như nhau. Sự kiện của một lần đẩy gộp thành một mục, mô hình theo dõi bổ sung một câu nội dung theo hoàn cảnh (`routineId` của `bsFetalEvent`), hai lượt không bổ sung thì đổi thành câu chung; trị số kết toán ngay lúc đó, mô hình không sửa cũng không phủ quyết được.
- Độ tương hợp ban đầu: khi đăng ký thì xét theo thẻ nhân vật xem cơ thể đã quen với ai (Mới quen, Quen thuộc, Ăn ý, Khắc cốt), ví dụ vợ chồng nhiều năm thì vào là Ăn ý, không còn bắt đầu từ xa lạ; xét đời sống tình dục thật, không xét danh phận, vợ chồng hờ, thanh mai trúc mã chưa làm, vợ chồng lâu không làm đều không cho. Đăng ký Noãn phương thì ghi đối tượng theo thẻ (không cần đã lập hồ sơ), đăng ký Tinh phương thì theo thiết lập mà chọn Noãn phương đã đăng ký; đã quen hơn thì không hạ, sau đó suy giảm, tích lũy như thường. Thẻ gỡ lỗi của trang Biến số đặt tay được.
- Nhật ký API: liệt kê 20 lần gọi API gần nhất, thấy được mô hình thật sự trả về gì.
  - Chỗ mở: “Bấm vào đây để xem nhật ký API” ở cuối lời báo lỗi (khi các quy trình theo dõi, đăng ký, kỹ năng, mặc đồ thất bại), nút “Nhật ký API” cạnh “Lần gọi công cụ mới nhất” của trang theo dõi (đỏ lên khi lần theo dõi trước thất bại), bấm vạch sóng góc trên phải thân máy khi yêu cầu gần nhất thất bại, và nút “Nhật ký API” của trang Hệ thống. “Cài đặt API” trong nhật ký thì về trang Hệ thống.
  - Trên cùng mỗi mục là chẩn đoán bằng lời thường: sai tên mô hình, API Key không hợp lệ, hết hạn mức, bị giới hạn lưu lượng, bị kiểm duyệt, endpoint 404, phía trên gặp lỗi, không kết nối được, quá giờ, dùng hết hạn mức đầu ra, trả về chữ nhưng không phải JSON, v.v., kèm nguyên văn của phía trên và cách sửa.
  - Bên dưới mở ra yêu cầu cuối cùng quyết định thành bại (phản hồi gốc, lỗi, nội dung yêu cầu), các lần thử lại và đổi đường trước đó gom thành tóm tắt mỗi cái một dòng, cần xem mới mở. Đường kết nối và việc gửi lại viết bằng tiếng Trung (ví dụ “proxy SillyTavern trả HTTP 403, đổi sang nối thẳng phía trên”, “bỏ đầu ra định dạng rồi gửi lại”), trạm thất bại khi đi qua proxy trước đó liệt kê riêng là “chặng trước”, không lẫn vào lỗi lần này.
  - Sao chép được từng khối, hoặc xuất một mục / tất cả thành JSON.
  - Nhật ký chỉ để trong bộ nhớ, không ghi vào bản lưu, tải lại trang là trống; một yêu cầu hoặc phản hồi vượt 20 vạn chữ thì chỉ giữ đầu và đuôi.
  - API Key (kể cả `proxy_password` khi backend SillyTavern gửi thay) được đổi thành `***` ngay lúc ghi; trước khi xuất sẽ nhắc trong tệp có nguyên văn truyện.
  - “Theo cài đặt SillyTavern” do SillyTavern tự gửi yêu cầu, chỉ ghi được lời nhắc đã gửi và chính văn trả về.

### Điều chỉnh

- Thai kỳ không còn nén dung lượng bể tiểu (từ 1.5.4 áp lực tử cung đầy thì chỉ còn sáu phần mười): hết cảnh uống một cốc nước là “đầy”, thai kỳ đổi thành chịu tới cực hạn nhanh hơn. Sa tử cung từ độ II cũng đổi thành thời gian nhịn tiểu mỗi cấp giảm một phần mười, không co dung lượng nữa.
- Điểm chăm sóc: giải quyết trước khi “bùng” đều tính, trước khi giải quyết ở “cao” thì một phần, ở “vừa” thì nửa phần (trước đây chỉ “cao” mới tính).
- Sáu bậc hồi quy hằng tuần của chăm sóc trước sinh đều kéo về 50, khác biệt giữa các bậc đổi sang do sự kiện thai nhi ngoài ống kính tạo ra; hiệu chỉnh lại bằng động cơ thật, cân nặng thai đủ tháng lệch với 1.6.1 chưa tới 1.5% (đơn thai Nhân tộc: Hành hạ thai khoảng 0.59, Bỏ bê 0.77, Chưa nhận ra 0.92, Thường 1, Chu đáo 1.19, Tận tâm an thai 1.71).
- Nhắc nhu cầu không còn viết “nên ưu tiên xử lý”: Cân bằng và Ưu tiên cốt truyện chỉ nhắc nhu cầu đang nhịn và nhu cầu đã tới “bùng”; Nhập tâm giữ cách viết cũ.
- Cấu trúc bản lưu v21: nhân vật cũ được bù bậc tự lo “Thường”.

### Sửa lỗi

- Khi chính văn của phản hồi yêu cầu văn bản trống mà đáp án lại nằm trong `tool_calls` (thông báo lỗi ghi `finish_reason: tool_calls`), nay đọc lại theo lệnh gọi công cụ, không còn thử lại bốn vòng rồi báo “mô hình không trả về JSON đọc được”. Có trạm trung chuyển đổi định dạng gọi do mô hình viết ra thành `tool_calls` có cấu trúc, đổi mô hình vẫn thất bại chính là vì vậy. Điều này chỉ dùng cho theo dõi, chuẩn bị trang phục và mặc đồ ban đầu (quy trình có định nghĩa công cụ).

## v1.6.1

### Điều chỉnh

- Bể hỗn hợp trở thành mô hình thụ thai duy nhất (vốn là bể hỗn hợp thử nghiệm bật theo từng nhân vật, do licy18 đóng góp ở #15): mọi nhân vật đều dùng trữ tinh chung bể và thụ tinh theo tích phân sự kiện, bỏ nút “bật bể hỗn hợp thử nghiệm” ở trang Biến số đầy đủ. Bản lưu cũ khi nạp thì tự chuyển đổi, mỗi nhân vật từ lúc đó nối vào bể chung, tinh dịch sót và trứng hiện có vẫn giữ, thai đã có không động tới; nhân vật mới đăng ký thì nối vào ở lần theo dõi đầu tiên.
- Cảm giác thụ thai đổi theo:
  - Lượng ít thì khó mang thai hơn, lượng lớn nhanh nhiều nhất gấp hai lần.
  - Vận may của mỗi trứng đã định lúc rụng: có trứng trúng rất nhanh, có trứng cả kỳ rụng trứng rót đầy vẫn trượt; chia thời gian đẩy thế nào cũng như nhau, thụ tinh rơi đúng vào phút chính xác.
  - Tử cung đầy rồi mà xuất nữa thì trộn đều rồi chảy ra lượng tương đương, bên lượng lớn thì trước hay sau đều có lợi; cả hai đều rất nhiều thì bên rót đầy sau chiếm nhiều hơn.
  - Cùng một bể thì mất đi cùng nhau, phần có chất lượng cao giữ được lâu hơn.
  - Một lần đẩy vắt qua kỳ rụng trứng và Giai đoạn hoàng thể thì trứng hết hạn theo đúng ranh giới giai đoạn thật (trước đây sống thêm tới hết lần đẩy đó).
- Ngẫu nhiên của làm tổ, phân tách cùng trứng, dung hợp khảm và đặc điểm ban đầu của thai đổi sang do hạt giống của từng nhân vật quyết định, nạp lại bản lưu hay chia thời gian đẩy thế nào cũng không đổi kết quả.
- Một lần đẩy khoảng thời gian rất dài (ví dụ mấy chục năm) thì đẩy từng chu kỳ một, mỗi năm đẩy thêm khoảng 3.5 mili giây.

## v1.6.0

### Thêm mới

- Công tắc chi tiết cơ quan sinh dục: trang Hệ thống thêm “Chi tiết cơ quan sinh dục”, **mặc định tắt**. Bật lên mới có thẻ âm hộ và màng trinh, cảnh phá trinh, bố cục ngoại khẩu và dáng vẻ, lời nhắc về thành trong đường sinh và hình dạng kiếm, giao hợp hậu môn / hai lỗ / 3P và khóa lại sau xuất tinh; khi tắt thì đưa vào chỉ ghi đường sinh, lời nhắc chỉ gửi cỡ kiếm và lượng tinh, hình ảnh và lời nhắc đều không nhắc dáng vẻ cơ quan sinh dục. Các mục của 1.6.0 dưới đây về âm hộ, màng trinh, ngoại khẩu và hình dạng kiếm, giao hợp hậu môn và 3P đều phải bật công tắc này trước.
- Sa tử cung: `base.prolapse` 0–4, phần nguyên là phân độ (độ I–IV). Chỉ áp lực tử cung cao thì không sa, chỉ mấy việc này làm nặng thêm:
  - Rặn ở Giai đoạn chuyển dạ 2 khi áp lực tử cung ≥ 66%: mỗi giờ 0.05 × tỷ lệ áp lực tử cung ×（1 ＋ mệt do rặn／100）.
  - Sinh qua âm đạo: mỗi thai 0.2 × cân nặng thai (ít nhất 1), cân nặng vượt 1.3 thì cộng thêm 0.3; bị kẹt cộng 0.5, sinh gấp cộng 0.3.
  - Kiếm to hơn bao: không vừa rõ rệt 0.1, rất không vừa 0.3, không vừa nghiêm trọng 0.6, mỗi cuộc chỉ tính một lần, cùng một cuộc rút ra đưa lại không cộng thêm.
  - Nặng thêm do truyện viết tới: mô hình theo dõi dùng `prolapse` của `bsRecordExperience` (nhẹ／rõ rệt／nghiêm trọng, 0.25／0.6／1.2).
  - Trước khi cộng thì nhân độ dễ mắc: con rạ mỗi lần ＋10% (nhiều nhất gấp đôi), từng đờ cơn gò mỗi lần ＋10%, kỳ hồi phục hậu sản ×1.5, đang nâng đỡ thì giảm nửa, kỳ nghỉ dưỡng sau sửa chữa thì gấp đôi.
- Hồi phục sa tử cung: mỗi ngày tự hồi 0.15 × hệ số mông (khuynh hướng nở mông càng cao càng nhanh) ÷ hệ số hồi phục hậu sản của chủng tộc, đang nâng đỡ thì gấp đôi; lúc rặn không hồi, từ độ III trở lên không nâng đỡ thì không hồi. Xử trí theo `prolapse` của `bsRecordExperience`: đẩy vào (reduce, về độ II), nâng đỡ (support, mặc định 14 ngày, cho số giờ được), sửa chữa (repair, về 0 và nghỉ dưỡng 28 ngày).
- Ảnh hưởng của sa tử cung: từ thai kỳ giữa tử cung lên trên khung chậu, hiện nhiều nhất độ II, sinh xong mới sa ra; thai kỳ đầu từ độ III trở lên mỗi ngày trừ mỗi thai khoảng 2 điểm sức khỏe (không dưới mức sàn sức khỏe) và nhắc nhở; khi khởi phát, độ III làm Giai đoạn chuyển dạ 1 chậm 15%, độ IV chậm 20%; từ độ II mỗi cấp giảm một phần mười bể tiểu. Mô hình chính viết truyện nhận được phân độ, miêu tả và có đang nâng đỡ hay không.
- Gỡ lỗi nhanh thêm “Miễn sa tử cung”, bật lên thì không nặng thêm.
- Giao hợp hậu môn: `bsAddSperm` thêm `channel` (đường sinh / hậu môn), trước đây giao hợp hậu môn không được gọi công cụ này. Xuất vào trực tràng không thụ thai, chỉ khoảng 1% từ ngoài cơ thể chảy vào đường sinh (đeo bao thì vẫn chặn); tinh dịch sót trong hậu môn khoảng 3 giờ giảm nửa, đại tiện thì thải ra cùng, có thì mới gửi cho mô hình. Giao hợp hậu môn không tính phá trinh, kiếm quá to không tính sa tử cung, trong chuyển dạ không húc vào thai; ghi chép giao hợp vẫn tính. Hậu môn của lỗ huyệt và nam mang thai (sinh qua hậu môn) chính là đường sinh, giao hợp hậu môn tính theo đường sinh.
- 3P: nhân vật có hậu môn tách riêng (mở tách biệt, dạng ống, sinh qua dương vật) có thêm một ô hậu môn độc lập, đường sinh và hậu môn có thể cùng lúc là hai người, mỗi bên tự đưa vào, xuất tinh, rút ra (phía hậu môn cho `channel=anal`), tinh dịch tính riêng; kiếm khóa thì chỉ khóa ô đang đưa vào, đường sinh bị nút thắt khóa thì hậu môn vẫn đưa vào được. Thẻ âm hộ căng ra cả hai bên, ô hậu môn khi rút ra thì phát cảnh giãn hậu môn. Một Tinh phương cùng lúc đưa vào nhiều người thì vẫn ghi riêng, tin trả về nhắc cơ thể có làm được không: kiếm đơn một chỗ, kiếm đôi hai chỗ, xúc tu không giới hạn; kiếm của nam mang thai sinh qua dương vật chính là đường sinh, miệng niệu đạo đang bị đưa vào thì không đưa vào người khác được.
- Bố cục ngoại khẩu: `base.outletLayout` ghi đường sinh mở ra từ lỗ nào, gồm năm loại mở tách biệt, lỗ huyệt (một ngoại khẩu), dạng ống, sinh qua dương vật, sinh qua hậu môn, tùy chọn, không điền thì theo chủng tộc (tách biệt 60 tộc, lỗ huyệt 56 tộc, dạng ống 13 tộc, hệ Chimera theo ngoại khẩu kiểu kangaroo xếp vào lỗ huyệt, viền miệng là nếp mềm ngắn của thú có túi; Kê Xà tộc theo lỗ huyệt của chim và rắn, viền miệng bình thường). Ngoại khẩu, dáng âm hộ, tử cung buồng trứng, gợi ý kiếm và túi ấp của con lai đều lấy tộc có tỷ lệ huyết thống lớn nhất, bằng nhau thì theo mẹ; không biết mẹ là ai thì cách viết con lai là “cha x mẹ”, lấy tộc viết sau (trước đây lấy tộc viết trước, tức là theo cha). Sống dưới nước, sống đơn độc khi bằng nhau cũng theo điều này. Tinh phương thuần mọc tử cung thì tộc mở tách biệt mặc định sinh qua hậu môn. Kiếm của người có lỗ huyệt kiêm Tinh phương được thu trong bao, đang bị đưa vào mà lại đưa vào người khác thì tin trả về nhắc lỗ đơn chỉ dùng được một phía. Lời nhắc chỉ gửi một câu bố cục khi không phải mở tách biệt; 20 tộc có thành trong đường sinh không phải máu thịt (mặt tinh thể, giọt sáp, điểm ảnh, v.v.) gửi thêm một câu chất liệu.
- Hình dạng kiếm và khóa: hồ sơ Tinh phương thêm mũi kiếm (tròn tù, viền quy đầu rõ, bao quy đầu phủ, chóp nhọn, đầu loa), thân kiếm (trơn nhẵn, gân xanh, vòng gờ, xoắn ốc, xúc tu), nút thắt ở gốc, gai ngược dưới viền, kiếm đôi, có bìu hay không và khóa sau xuất tinh, không giới hạn chủng tộc, futa và nam mang thai cũng dùng được; Tinh phương kiếm đôi có thể một thanh vào đường sinh, một thanh vào hậu môn (`channel=both`, tinh dịch mỗi bên một nửa); khi đăng ký mô hình xét theo thiết lập, thiết lập không viết thì bù theo gợi ý chủng tộc (hệ chó nút thắt khóa, hệ ngựa đầu loa, bò sát kiếm đôi, rồng vòng gờ, Xúc Tu Quái xúc tu, v.v.), kiếm của chủng tộc không phải máu thịt mang cùng chất liệu, kho nhân vật cũng lưu theo. Hình dạng chỉ ảnh hưởng hình ảnh và lời nhắc, khóa không gắn với hình dạng (phép thuật cũng khóa được): trong lúc khóa sau xuất tinh thì tinh dịch không thải ra được, người khác không đưa vào được, chưa xẹp mà rút cưỡng (`bsAddSperm` withdraw cho `forced=true`) thì làm nặng sa tử cung, hậu môn chỉ tính là rách căng.
- Thẻ âm hộ: hình tử cung ở trang Thai kỳ thêm một nút chuyển ở góc trên phải, chuyển được sang hình điểm ảnh chính diện âm hộ. Hình theo trạng thái hiện tại của nhân vật: bố cục ngoại khẩu và dáng vẻ chủng tộc (129 tộc đều có preset, màu da tự định ở trang con Ngoại quan được ưu tiên), kiếm của futa và nam mang thai (mũi kiếm, thân kiếm, nút thắt, gai ngược, kiếm đôi, bìu, cỡ bìu theo chất lượng tinh trùng, độ căng theo lượng trữ), kiếm trong bao của lỗ huyệt (thu lại khi bị đưa vào, lộn ra khi đưa vào người khác), thai kỳ, ham muốn, buồn tiểu và buồn đại tiện, phân độ sa tử cung, số lần sinh tự nhiên và co lại hậu sản, phần ngôi ở Giai đoạn chuyển dạ 2. Khi đưa vào thì phát cảnh kiếm bao tương hợp (hai lỗ thì miệng âm đạo và hậu môn cùng căng ra), khi xuất tinh thì phát nhịp xuất tinh; công tắc hoạt ảnh dùng chung thiết lập của hình tử cung, chuyển tới trang nào thì được nhớ. Phối màu theo chủ đề, cùng một bộ với đặc tả thân thể mang thai: chủ đề đủ màu giữ màu chủng tộc và màu da tự định, chỉ đổi nền; chủ đề nửa màu thì phủ ánh màu chủ đề; chủ đề đơn sắc thì đổi cả hình sang dải màu của hình tử cung (Thủy mặc có thêm nét bút). Máu kinh, tinh dịch, nước ối, máu phá trinh và giọt nước tiểu cũng theo chủ đề: nửa màu và đơn sắc dùng cùng bộ màu chất lỏng với hình tử cung.
- Dáng vẻ chủng tộc và khóa trong mặt cắt tử cung: buồng trứng vẽ theo chủng tộc (cụm tinh thể, giọt lỏng, nụ hoa, v.v., nam mang thai sinh qua hậu môn thì không vẽ), chủng tộc có thành trong đường sinh không phải máu thịt thì đổi sang chất liệu tương ứng, màu thịt tử cung của chủng tộc không phải máu thịt như Bảo Thạch Nhân, Hạch Diễm tộc pha khoảng 30% màu chủng tộc (chủ đề Thủy mặc không pha); buồng trứng ở chủ đề đơn sắc theo dải màu chủ đề. Khi khóa sau xuất tinh thì kiếm dừng ở chỗ sâu nhất, Tinh phương có nút thắt thì ở cửa vào kẹt một khối cầu bóng đen, không có nút thắt thì hai bên cửa vào siết lại. Trong lúc khóa tinh dịch không thải ra được, thẻ âm hộ không nhỏ ra ngoài, phần rỉ trong mặt cắt cũng dừng ở phía trong cửa vào.
- Dịch chảy ra ở thẻ âm hộ: nhỏ liên tục theo trạng thái thì có máu kinh, tinh dịch rót đầy, ướt đẫm khi mang thai, nước ối tiếp tục chảy sau vỡ ối; một lần thì có vỡ ối, phần tràn khi xuất tinh vượt dung lượng, tinh dịch chảy ra sau khi rút (rút khỏi hậu môn thì là hậu môn giãn ra rồi co lại). Khi trong hậu môn còn tinh dịch sót, mép dưới hậu môn để lại một vệt (hậu môn của lỗ huyệt và nam mang thai chính là đường sinh, không vẽ riêng).
- Túi ấp: khi đăng ký thì theo thẻ nhân vật quyết định có hay không, không viết thì theo chủng tộc (Đại Thú tộc, Giáp Xác tộc và 7 tộc thai chuyển noãn sinh trong hệ Chimera: Chimera, Dạ, Sư Thứu, Sphinx, Bạch Trạch, Kỳ Lân, Kiêu Hùng có, ngoài ra Đế Giang (cơ thể vốn là một cái túi) và Khuẩn Độc tộc (tiểu quần thể tách ra lớn lên trong túi màng sinh học) cũng có; Kê Xà tộc là noãn sinh, ấp trứng tại chỗ, không mặc định), nhân vật nào cũng có thể có. Có túi thì đặc tả thân thể mang thai thêm một miệng túi hình trăng khuyết ở bụng dưới, tâm thẳng với háng, không vẽ vào bóng hông, cũng không vẽ rốn; túi trống mà lại mang thai thì miệng túi mở theo đường cong bụng bầu, bụng càng lớn càng ngắn càng nông. Trong hồi phục hậu sản, lần này có con sống thì cả vùng bụng dưới phía dưới miệng túi phồng lên, lớn dần theo hồi phục, ấu thể dạng thai thỉnh thoảng thò một đoạn bóng đen khỏi miệng túi rồi rụt lại, trứng và bất định hình thì không thò đầu; sẩy thai, phá thai thì không phồng. Lời nhắc gửi một câu: có túi, không có rốn, trong hồi phục hậu sản thì viết thêm trong túi có mấy ấu thể hoặc trứng.
- Khóa sau khi đăng ký: bố cục ngoại khẩu, túi ấp, cỡ và hình dạng kiếm ảnh hưởng tới miêu tả trong chính văn, khi đăng ký quyết định theo thẻ nhân vật (không viết thì theo chủng tộc), sau đó sửa tay ở trang Biến số không có giá trị, sẽ đổi về như cũ; chỉ đăng ký lại, chuyển hóa cơ thể trong truyện và `bsGrowBody` mới đổi.
  - Bố cục ngoại khẩu có thể chọn khác biệt cá thể trong phạm vi chủng tộc theo thẻ nhân vật: tộc nào cũng chọn được mở tách biệt (ví dụ Lamia hóa ra chân người), rồng, Phượng Hoàng, Lôi Điểu, Vũ Xà, Hydra và hệ côn trùng chọn thêm được lỗ huyệt hoặc dạng ống; ngoài phạm vi thì không nhận.
  - Chuyển giới: khi Tinh phương mọc tử cung, chủng tộc mở tách biệt vẫn sinh qua hậu môn (nam mang thai), truyện viết rõ thì chỉ định khác được; sau đó mất luôn dương vật (thành nữ hoàn toàn) thì trở về ngoại khẩu mặc định của chủng tộc.
  - Khi futa lập hồ sơ Tinh phương lần đầu, hình dạng kiếm bù theo gợi ý của chủng tộc.
  - Mục “vóc dáng và bao” của trang đăng ký Noãn phương thêm hai danh sách chọn “Bố cục ngoại khẩu” (chỉ liệt kê phạm vi chọn được của chủng tộc này, chỉ có một loại thì không hiện) và “Túi ấp”, mặc định để mô hình quyết. Hình dạng kiếm không cho chọn: thẻ nhân vật viết rõ thì theo thẻ, không viết thì theo gợi ý chủng tộc. Dưới trang con Ngoại quan liệt kê các cấu tạo cơ thể bị khóa này (bố cục ngoại khẩu, túi ấp, kiếm), chỉ hiện, không cho sửa.
- Trang con Ngoại hình thêm thiết lập hình ảnh của âm hộ, chỉ ảnh hưởng thẻ âm hộ, không gửi vào lời nhắc, lúc nào cũng sửa được: hai thanh kéo “Độ trưởng thành” và “Dấu vết ngoại quan” (dấu vết ngoại quan qua 70 thì màu nền của môi bé và viền miệng cũng ngả sang nâu sẫm, tới 100 là thâm đen hẳn), cùng kiểu hậu môn (Cỡ nhỏ, Cỡ lớn · viền dày, Nếp tỏa tia, Nếp vòng 6 múi, Nếp 4 cánh; tự chọn, không gắn với bố cục, mặc định Cỡ nhỏ, đường sinh qua hậu môn của nam mang thai cũng không tự thành cỡ lớn).
- Màng trinh: nhân vật mở tách biệt, lỗ huyệt và dạng ống đều có (kể cả nữ phi nhân; nam mang thai sinh qua hậu môn, sinh qua dương vật thì không, miệng ống dạng cánh và nhụy hoa vốn khép kín nên không vẽ), khi còn trinh thì lỗ mở ở thẻ âm hộ có một lớp màng mỏng có lỗ nhỏ ở giữa, cửa vào đường sinh trong mặt cắt tử cung cũng có một lớp màng nằm ngang; có đối tượng lần đầu rồi thì chỉ còn vết tích nhỏ hai bên cửa vào. Lần đầu đưa vào đường sinh thì đổi sang phát cảnh phá trinh: màng căng ra rồi rách, trong mặt cắt kiếm đi thẳng tới đáy, cửa vào nhỏ hai ba giọt máu; đặc tả thân thể mang thai thì rung như đưa vào bình thường. Chỉ là hình ảnh, không tính đau, không ghi ra máu, giao hợp hậu môn không tính.
- Thẻ gỡ lỗi của Tinh phương chuyển thẳng được năm mức lượng tinh (futa thì ở phần gỡ lỗi nhanh của Noãn phương).
- Nhãn chủng tộc ở Bách khoa thêm đặc trưng cơ thể, chỉ ghi điểm khác Nhân tộc: ngoại khẩu lỗ huyệt / dạng ống, túi ấp, đường sinh không phải máu thịt (mặt tinh thể, lót vảy, v.v.), kiểu chuyển hóa, sống dưới nước, sống đơn độc, có kỳ nghỉ tình / mùa sinh sản, lưỡng tính / vô tính / toàn cái / toàn đực, thể hình lớn / nhỏ / biến đổi được.
- Thẻ tư liệu chủng tộc ở Bách khoa thêm khối “cơ quan sinh dục”, viết ngoại khẩu của tộc (gồm khác biệt cá thể, ví dụ nửa dưới hóa thành hình người), dáng vẻ, thành trong đường sinh, kiếm của giống đực và túi ấp, dùng cùng một bảng chủng tộc với thẻ âm hộ, mặt cắt tử cung và lời nhắc.
- Lời nhắc bổ sung dáng vẻ của ngoại khẩu: viền miệng lỗ huyệt (nếp mềm ngắn của thú có túi, môi mảnh của nguyên thú), vảy hoặc lông phía trên miệng, mép vảy, vân lông, mặt cắt ở rìa ngoài, v.v., khớp với hình vẽ ở thẻ âm hộ; gần giống Nhân tộc thì không gửi.
- Lượng tinh: hồ sơ Tinh phương thêm bội số lượng xuất mỗi lần, Ít ×0.5, Thường, Nhiều ×2, Rất nhiều ×4, Khoa trương ×8, chồng lên lượng chuẩn của thể hình (thể hình càng lớn vốn đã xuất càng nhiều). Khi đăng ký thì xét theo thẻ nhân vật hoặc chọn ở trang đăng ký Tinh phương, sau đó sửa được ở thẻ gỡ lỗi hoặc trang Biến số. Mô hình cho lượng như thường, hệ thống nhân bội số và ghi lượng thật trong tin trả về; lời nhắc gửi một câu “lượng tinh rất nhiều” để mô hình miêu tả.
- Chủng tộc dựng sẵn tăng từ 121 lên 129 tộc (gồm Nhân tộc), thai sinh 32 tộc, noãn sinh 33 tộc, noãn thai sinh, thai chuyển noãn sinh, bất định hình mỗi loại 21 tộc.
  - Thai sinh: Thử Nhân. Á nhân hệ chuột đứng thẳng, đầu chuột phủ lông, chu kỳ ngắn nhất, không có kỳ nghỉ tình, thai kỳ khoảng 93 ngày, hồi phục hậu sản nhanh nhất, là tộc xoay vòng nhanh nhất trong thai sinh; số con mỗi lứa vẫn là Nguyệt Thố nhiều nhất. Mặt người chỉ có tai và đuôi chuột thì vẫn viết là Thú Nhĩ tộc-chuột.
  - Noãn sinh: Nguyên Thú tộc (á nhân đơn huyệt đẻ trứng mà nuôi bằng sữa, lỗ huyệt một ngoại khẩu, một năm một mùa, mỗi lứa một hai trứng, sống đơn độc; mục con viết là Nguyên Thú tộc-thú mỏ vịt, Nguyên Thú tộc-thú lông nhím), Tiên Hạc (một năm một mùa, một mùa một hai trứng, linh dưỡng, chân thân chở được người), Dạ Kiêu (á nhân lông cú sống đơn độc về đêm, mỗi lứa vài trứng), Khủng Long tộc (á nhân có vảy hằng nhiệt, có thể mọc lông, một năm hai lứa, chân thân là khủng long khổng lồ). Hạc, cú đã có chủng tộc riêng, không viết là Điểu tộc-hạc, Điểu tộc-cú; Khủng Long tộc không có máu rồng, á nhân có vảy máu lạnh cỡ nhỏ vẫn thuộc Tích Dịch Nhân.
  - Noãn thai sinh: Phỉ Liêm tộc. Bọc trứng giữ trong cơ thể mà ấp nở, một lứa kèm nhiều noãn nền, máu lạnh.
  - Thai chuyển noãn sinh: Kiêu Hùng. Mang thai bằng thân gấu, sinh ra trứng cú, kỳ nghỉ tình dài, đẻ khó, sống đơn độc.
  - Bất định hình: U Linh Điện Tử. Ý thức điện tử trú trong mạng và thiết bị, thể hình biến đổi được, dáng vẻ tùy ý, chuyển hóa phi sinh vật; cực khó thụ thai, đã thành thai thì xác suất cùng trứng năm phần mười; đời sau giống đực khoảng một phần tư (theo tỷ lệ giới tính của VTuber).
- Địa Ngục Khuyển từ thai chuyển noãn sinh đổi thành thai sinh (họ chó một lứa nhiều con, dễ sinh: tốc độ thai 2, độ khó sinh nở 1, hồi phục hậu sản 1), Lôi Điểu từ noãn sinh đổi thành thai chuyển noãn sinh, chuyển hóa đổi thành linh dưỡng, cùng bậc với Phượng Hoàng, Sư Thứu (thai kỳ dài, đẻ khó, hồi phục hậu sản chậm, không còn noãn kèm). Tiết sữa, kiểu sinh trưởng thai và quy tắc vỏ trứng theo phôi hình mới; thai đã mang thì đi hết theo phôi hình ghi lúc thụ thai, lần thụ thai sau mới dùng tham số mới.
- Biểu tượng chủng tộc: Thử Nhân nhận con chuột vốn của Thú Nhĩ tộc, Thú Nhĩ tộc đổi thành đỉnh tóc với một đôi tai thú; Phỉ Liêm tộc nhận con gián vốn của Quái Trùng loại, Quái Trùng loại đổi thành dế nhìn nghiêng; sáu tộc còn lại đều có hình mới.

### Điều chỉnh

- Xác suất dị kỳ phục thai đổi thành chia đoạn theo tuần 4, 8, 12 (ngày thai hữu hiệu, đã quy đổi theo chủng tộc): trước tuần 4 không giảm, tuần 8 giảm từ từ còn sáu phần mười, tuần 12 giảm mạnh còn một phần mười, cuối cửa sổ về 0. Vốn dĩ từ lúc làm tổ đã đi thẳng xuống, hai thai đa phần chỉ lệch ba tới năm tuần; nay lệch một hai tháng là chuyện thường, tuần 12 vẫn còn chút xác suất. Tám tuần đầu không giảm mấy nên tổng thể thụ thai dị kỳ nhiều hơn trước một chút. Chế độ mặc định và bể hỗn hợp dùng cùng một đường cong.
- Câu trả lời `bsDrainSperm` của bể hỗn hợp thử nghiệm đổi sang cùng một cách nói với chế độ mặc định (trong cơ thể còn lại bao nhiêu, tinh dịch của ai đặc khó rửa), không còn viết số lẻ và giải thích kết toán.
- Kiếm đưa vào trong hình tử cung đổi thành bóng đen kèm một viền sáng, cùng cách vẽ với bóng đen của phần ngôi; không còn dùng màu thịt của thành tử cung, cũng không đổi màu theo chủng tộc Tinh phương. Gợi ý về bao, đầu bao và tương hợp giữ như cũ.

## v1.5.4

### Thêm mới

- Nhu cầu đổi thành tám ý: nhu cầu bài tiết ＝ buồn tiểu ＋ buồn đại tiện, thèm ăn (trước là “cơn đói”) ＝ cơn đói ＋ cơn khát, cộng buồn ngủ, căng sữa, mùi cơ thể, nhu cầu bầu bạn. Giao diện và tuyến chính vẫn là sáu mục, bài tiết và thèm ăn hiện bể gấp hơn, trong ngoặc ghi là loại nào (“đầy (buồn đại tiện)”, “cao (cơn khát)”); mô hình theo dõi xem trị số từng mục con.
  - Công cụ mới `bsAdjustMetabolism` thay cho `bsExcreteMetabolism`, tám nhu cầu tăng giảm cùng một cách viết: mỗi mục cho “nhỏ / rõ rệt / lớn” kèm “tăng / giảm” (`slight_increase`, `severe_decrease`…), biên độ là 15%／40%／80% dung lượng lúc đó của mục ấy, viết thêm một câu nguyên nhân. Giảm là đi tiểu, đại tiện, ăn, uống, ngủ, cho bú, tắm rửa, bầu bạn; tăng chỉ dùng khi truyện viết tới nguyên nhân cơ thể (uống liền mấy cốc trà, ăn hỏng bụng, lao động dưới nắng gắt, ăn quá mặn, thức khuya, bị ghẻ lạnh). Canh, cháo tính cả ăn lẫn uống. `flux` của chủng tộc phái sinh vẫn cho trị số. Tên cũ và cách viết số cũ vẫn nhận ra.
  - Dây chuyền do hệ thống tính: uống nước giảm khát thì tăng buồn tiểu, ăn giảm đói thì tăng buồn đại tiện, bài tiết xong thì tăng chút mùi cơ thể. Dây chuyền theo lượng gốc, không nhân các triệu chứng tích nhanh như tiểu nhiều (tích nhanh chỉ quản phần tích theo thời gian và phần nảy lại sau khi vừa giảm), vừa tiểu sạch rồi uống một ấm nước không lập tức quay lại “bùng”.
  - Thai kỳ tử cung đè bàng quang: dung lượng buồn tiểu co theo áp lực tử cung, áp lực đầy thì còn sáu phần mười.
  - Triệu chứng thai kỳ đổi sang rơi vào mục con: táo bón, tiểu không hết, ốm nghén (tắc nghẽn); tiểu nhiều, khát, dễ đói (tích nhanh); ruột chậm lại đầy hơi hay xì hơi, khẩu vị lạ thai kỳ (nới dung lượng, buồn tiểu thì không nới). Triệu chứng gửi cho mô hình bằng chữ.
  - Tên ô nhu cầu theo bể đang chủ đạo (buồn tiểu / buồn đại tiện, cơn đói / cơn khát), gấp ngang nhau thì viết “Nhu cầu bài tiết”, “Thèm ăn”, dừng chuột thì xem cả hai bể; biểu tượng thèm ăn đổi từ đùi gà thành bát canh, ăn và uống cùng một hình. Vết ướt trên quần của đặc tả thân thể mang thai chỉ xét buồn tiểu.
- Nhu cầu tích theo thời gian, không còn chỉ dựa vào thay đổi sinh lực và mang thai: từ 0 tới “đầy” khoảng tiểu 8 giờ, khát 12 giờ, đói 16 giờ, buồn ngủ 18 giờ, đại tiện một ngày rưỡi, mùi 4 ngày, bầu bạn 7 ngày (căng sữa tính riêng theo chu kỳ và tiết sữa). Gánh nặng thêm của thai kỳ và triệu chứng tích nhanh vẫn chồng lên.
  - Một lần đẩy từ 12 giờ trở lên thì khoảng không viết tới coi như sinh hoạt bình thường: mỗi mục đổi thành “đã qua bao lâu từ lần giải quyết trước” (tiểu mỗi 4 giờ, khát mỗi 3 giờ, đói mỗi 5 giờ, đại tiện mỗi ngày, thức 16 giờ, tắm mỗi ngày, gặp người mỗi 3 ngày, tộc có nhịp chậm thì khoảng cách kéo dài theo tỷ lệ), nhảy độ dài khác nhau thì rơi vào điểm khác nhau, không dừng đều tăm tắp ở cùng một ô; nhiều nhất dừng ở “vừa”. Muốn viết nhân vật mãi không giải quyết được (bị giam, hôn mê, đi đường không nghỉ) thì đẩy từng đoạn, mỗi đoạn dưới 12 giờ; sức khỏe thai “dừng ở bùng thì cứ 24 giờ trừ một lần” cũng tính như vậy.
  - Nhân vật không có mặt thì không tích, rời đi từ 12 giờ trở lên cũng coi như sinh hoạt bình thường.
  - Nhu cầu cực tính của chủng tộc phái sinh cũng tích theo thời gian: chưa giải tỏa thì lệch theo chiều hiện tại (dương càng dương, âm càng âm), khoảng hai ngày là đầy, áp lực tâm lý và tích nhanh vẫn làm nhanh hơn; sinh hoạt bình thường thì khoảng một ngày giải tỏa một lần, bỏ phần mỗi ngày tự hạ 14 trước đây. Thai có mang huyết mạch phái sinh hay không, tiến độ chuyển hóa ảnh hưởng nhu cầu cực tính ra sao thì để sau.
  - Lúc ngủ chuyển hóa chậm lại: khi mô hình giảm buồn ngủ cho nhân vật (đã ngủ), đói, khát, tiểu, đại tiện, sữa tích trong lần đẩy gần nhất được hoàn lại một phần: ngủ đẫy giấc hoàn một nửa, ngủ ngắn hoàn một phần tư, chợp mắt thì không. `bsPassedTime` là toàn cục nên dùng việc giảm buồn ngủ để nhận ra ai đang ngủ; giảm trước rồi mới đẩy cũng nhận. Chỉ đúng trong cùng một lượt theo dõi, một lần đẩy từ 12 giờ trở lên thì không hoàn.
- Định lại tốc độ căng sữa: trước đây mỗi giờ chỉ cộng 0.08 × bội số, hậu sản phải hơn nghìn giờ mới đầy, thực tế chỉ nhờ dao động ham muốn đẩy lên. Nay theo cách “bao lâu thì đầy” của tám nhu cầu: hậu sản đơn thai khoảng 6 giờ (ba bốn giờ cho bú một lần), thể chất tạo sữa khoảng 10 giờ, thai kỳ cuối khoảng hai ngày, thai kỳ đầu khoảng một tuần, giả thai khoảng bốn ngày; sinh hoạt bình thường thì khoảng ba giờ vắt hoặc cho bú một lần.
- Căng sữa tách khỏi sức chịu tải: trước đây lượng sữa nhân sức chịu tải của mẹ, nên loại thai chuyển noãn sinh như rồng, Phượng Hoàng tiết sữa còn dữ hơn cả nữ ngưu nhân. Nay xét ba việc:
  - Phôi hình: thai sinh 1, noãn thai sinh 0.6, bất định hình 0.5, thai chuyển noãn sinh 0.4, noãn sinh 0.3 (sinh ra có cần bú hay không), con lai tính trọng số theo huyết thống; không mở thêm cột chủng tộc, cũng không vào lời nhắc.
  - Số thai: khi mang thai xét đang mang mấy đứa, hậu sản xét lần này sinh mấy đứa, lấy lũy thừa 0.8, song thai khoảng 1.7 lần, tam thai khoảng 2.4 lần. Xét số thai chứ không xét lượng thai: lượng sữa theo số miệng bú, không theo thai to nhỏ; noãn kèm không bú sữa.
  - Khuynh hướng nở ngực (thể chất nội tiết): ÷1.5, ít nhất 0.5, nhiều nhất 2 lần. Loại năng suất cao như nữ ngưu nhân không dựa vào cột chủng tộc: thẻ viết hễ mang thai là ngực nở quá mức thì khi đăng ký mục này vốn đã cao.
  - Khuynh hướng của mẹ: thiên nuôi mẹ thì dưỡng chất trữ trên cơ thể mình (mỡ, ngực), hậu sản hóa thành sữa, lượng sữa nhiều nhất 1.4 lần; thiên nuôi con thì ít nhất 0.6 lần.
- Thêm công tắc gian lận “Thể chất tạo sữa” (gỡ lỗi nhanh): không mang thai cũng có sữa, khoảng mười giờ thì đầy, mang thai và hậu sản thì chồng thêm một phần. Mô hình theo dõi nhìn thấy thể chất này.
- Sửa lỗi “Đau chính là sướng” ở gỡ lỗi nhanh bật rồi vẫn hiện OFF (giao diện chỉ đọc bốn trường miễn nhiễm).
- Chủng tộc có nhịp chuyển hóa riêng: 121 tộc mỗi tộc thuộc một kiểu, con lai tính trọng số theo huyết thống.
  - Hằng nhiệt (như Nhân tộc), chuyển hóa cao (Điểu tộc, Cẩu Đầu Nhân, Bán Thân Nhân, hệ dơi, đói nhanh), máu lạnh (bò sát, lưỡng cư, cá, côn trùng, bốn năm ngày ăn một lần, khoảng mười ngày đại tiện), quang hợp / hấp thu (thực vật, nấm, Yêu Tinh, Slime, ít ăn nhưng cần nước), linh dưỡng (loài rồng, thần thú, Thiên Sứ, Ác Ma, và loại ăn mộng, ăn cảm xúc, ăn tinh khí, hai ba ngày mới cần ăn), phi sinh vật (Ma Tượng, Nhân Ngẫu, Nguyên Tố Linh, nhu cầu hiểu thành tiếp tế, thải cặn và ngủ đông, đều tới rất chậm).
  - Thể hình nhân thêm hệ số: mỗi cấp thể tích gấp đôi, chuyển hóa chậm lại theo lũy thừa 1/4, cỡ lòng bàn tay ×1.68, cự thú ×0.59, chỉ quản ăn, uống, tiểu, đại tiện. Dùng thể hình của chính nhân vật (thường trạng, không xét trạng thái biến hóa).
  - Hai nhãn thiên tính: thủy cư (Nhân Ngư, Ngư Nhân, Giao Nhân, Hà Đồng… 16 tộc) khát chậm hơn ba lần, độc cư (Arachne, Xà Nhân, Hùng Nhân tộc, Tây Phương Long, Nhãn Ma… 32 tộc) nhu cầu bầu bạn khoảng 23 ngày mới đầy. Con lai lấy tộc có tỷ lệ huyết thống lớn nhất, bằng nhau thì theo mẹ (không biết mẹ thì lấy tộc đứng trước trong chữ ghi chủng tộc). Nhãn là thiên tính cố định, hoàn cảnh đổi thì giao cho mô hình: nhân vật thủy cư xa nước quá lâu thì dùng `bsAdjustMetabolism` tăng khát, nhân vật độc cư buộc phải ở giữa đám đông thì tăng áp lực tâm lý, không động tới nhu cầu bầu bạn.
  - Gánh nặng thêm trong thai kỳ là một phần của tốc độ cơ bản: ×0.3×khẩu vị của thai (phụ tải thai × mức đòi hỏi, không chia cho sức chịu tải của mẹ, cùng lý với cỡ bụng bầu: thai ăn bao nhiêu chỉ xét thai), đơn thai đủ tháng thêm khoảng 30%, song thai tuần 28 khoảng 60%; mẹ có sức chịu thấp không vì vậy mà bị chồng thành mấy lần, sự vất vả của mẹ vẫn đi qua sinh lực và triệu chứng; số chia của điểm cộng chăm sóc cũng đổi từ (1＋thai tiêu hao) thành (1＋khẩu vị thai), mẹ sức chịu thấp mà chăm tốt vẫn lấy được điểm; trước 1.5.3 tốc độ thai kỳ là nguồn duy nhất, chồng thẳng lên sẽ thành gấp đôi. Phần này là thai đang ăn nên theo kiểu chuyển hóa của thai (đa thai thì tính trọng số theo lượng đòi của từng thai), không xét của mẹ: mang thai Điểu tộc thì đói thường xuyên, mang thai rồng, thai Ma Tượng thì gần như không ăn thêm; mẹ máu lạnh mang thai Nhân tộc thì khẩu vị thai kỳ lớn hơn hẳn ngày thường.
  - Chủng tộc không được miễn nhu cầu, miễn chỉ thuộc về 13 loại phái sinh; mục được phái sinh miễn vẫn không tích, phần còn lại nhân thêm nhịp chuyển hóa.
  - Trang chủng tộc của Bách khoa thêm nhóm “chuyển hóa”, trình biên tập sửa được kiểu chuyển hóa và hai nhãn (chủng tộc tự định cũng có, mặc định hằng nhiệt); khi có nhân vật có mặt, phần giải thích sinh lý chủng tộc kèm một dòng nhịp chuyển hóa, hằng nhiệt mà không có nhãn thì bỏ.
- Thuốc không phân nam nữ: đối tượng của can thiệp sinh sản cũng điền được tên Tinh phương, ai uống thì tác dụng lên phía mà cơ thể người đó có, cùng một viên thuốc tránh thai nam nữ đều uống được.
  - Tránh thai phía nam: mỗi lần xuất tinh gieo một lần theo độ tin cậy của thuốc tránh thai, trúng thì tinh dịch lần đó có vào nhưng không có hoạt tính, không làm ai thụ thai.
  - Cường tinh (phía nam của trợ thai): chất lượng tinh trùng lúc đó nhân cùng bội số, kiếm tạm to ra (nhẹ +0.5, vừa +1, mạnh +1.5), đưa vào thì tính theo cỡ đã to.
  - Tác dụng mới “Kích tình”: phía nữ không cộng thẳng ham muốn, mà trong thời gian thuốc có tác dụng phần ham muốn do công cụ cộng được khuếch đại, phần trừ bị đè lại (mức mạnh thì chặn hẳn), tương hợp tích khi giao hợp nhân thêm một bội số; phía nam lượng trữ được bù đầy ngay, cấm dục tính lại. Mặc định 6 giờ.
  - Cạnh tiêu đề “Chu kỳ và lượng trữ” ở trang Tinh phương hiện thuốc đang có tác dụng (viên tròn nhỏ, cùng kiểu với Noãn phương), trạng thái Tinh phương gửi cho mô hình cũng mang theo; thuốc giải thì dọn luôn phía Tinh phương. Số ngày trong danh mục điền được số lẻ.
  - Thuốc trong danh mục theo số ngày của danh mục, số ngày mô hình cho không tính (cùng quy củ với tác dụng, độ mạnh).
  - Danh mục thông dụng từ bốn loại thành sáu: thêm xuân dược (kích tình · nhẹ, khoảng một buổi tối) và thuốc phá thai (vừa), hai thứ này ngoài đời đều có, thế giới tả thực cũng cung cấp; vì vậy kích tình cũng mở cho thế giới tả thực.
- Ngừng thuốc: truyện viết nhân vật ngừng một loại thuốc thì mô hình theo dõi dùng `stop` của can thiệp sinh sản để kết thúc sớm mục đó (ví dụ ngừng thuốc tránh thai vì muốn có thai); không tính là uống thuốc, thế giới nào, công tắc thuốc sinh sản tắt cũng dùng được.
- Tác dụng thuốc giải: dọn một lần mọi loại thuốc đang có tác dụng trên người (sữa giải độc, thuật thanh tẩy…), danh mục có định nghĩa mới có. Khi gỡ trợ thai thì chất lượng trứng được nâng trong lượt này cũng trở về.
- Bên phải tiêu đề “Trị số trạng thái” của trang theo dõi hiện thuốc đang có tác dụng: mỗi loại một viên tròn nhỏ, giữa là chữ đầu của tên thuốc, hình quạt vơi dần theo thời gian còn lại, dừng chuột thì xem “thuốc tránh thai · vừa (còn 29 ngày)”; không uống thuốc thì không hiện.
- Thẻ “gỡ lỗi” của Biến số đầy đủ thêm một khối “thuốc sinh sản”: liệt kê thuốc đang có tác dụng, ngừng từng loại, dọn hết, cũng cho uống tay từ danh mục được (dùng cùng một công cụ với mô hình theo dõi).
- Nhịp theo dõi thêm **chu kỳ theo dõi (cứ N tầng tự theo dõi một lần)**, mặc định 1＝giống hành vi cũ (cập nhật sau mỗi câu trả lời AI). Đặt thành N thì phải gom đủ N tầng mới không phải của người dùng mới kích hoạt một lần theo dõi; **không giảm số yêu cầu**: bản chất phân tích từng tầng không đổi, chỉ là lùi lại và xử lý tập trung, hợp khi không muốn lượt nào cũng cập nhật trạng thái ngay. Chỉ chặn vòng tự động, “Phân tích hội thoại hiện tại ngay” không bị giới hạn.
- Định dạng gốc Gemini luôn dùng `:generateContent` **không streaming**: reverse proxy gặp yêu cầu không khai streaming sẽ chờ tới khi có nội dung hoặc báo lỗi, trả một bản JSON trọn vẹn là dễ đọc nhất (trạm trung chuyển nào cứ trả SSE thì phía đọc vẫn ghép lại thành bản trọn vẹn).
- Định dạng API thêm mục cuối “Theo cài đặt SillyTavern”: hoàn toàn không động tới Base URL, API Key và mô hình ở trang này, mượn thẳng nguồn, mô hình, proxy và khóa mà cuộc trò chuyện chính của SillyTavern đang dùng, để SillyTavern tự soạn yêu cầu (`generateRaw`; bản cũ không có thì lùi về `generateQuietPrompt`, sẽ gửi kèm cả thẻ nhân vật và lịch sử trò chuyện). Phần xem trước endpoint hiện đang mượn kết nối nào; danh sách mô hình cũng dùng mô hình của cuộc trò chuyện chính. Đường này không có gọi công cụ gốc, cũng không chịu “thời gian chờ yêu cầu” của trang này.
- Thêm công tắc “Khi kết nối chính thất bại thì cuối cùng dùng cài đặt SillyTavern” (**mặc định tắt**): bật lên thì khi kết nối chính thất bại hẳn (không kết nối được, bị chặn 401／403, mãi không lấy được JSON đọc được), dùng cùng bản lời nhắc mượn cài đặt SillyTavern chạy thêm một lần; lỗi quá giờ yêu cầu và quá tổng thời hạn thì không kích hoạt, SillyTavern bản cũ không có `generateRaw` thì cũng không có đường dự phòng này.
- Định dạng API thêm “Google AI Studio (gốc Gemini)”: yêu cầu gửi tới `<Base URL>/v1beta/models/<mô hình>:generateContent`, tên mô hình nằm trong đường dẫn, không nằm trong thân yêu cầu. Chọn nó mà để trống Base URL thì gọi thẳng máy chủ chính thức `https://generativelanguage.googleapis.com`; muốn nối reverse proxy thì điền cả tên máy và đường dẫn của proxy vào Base URL, dán bản có sẵn `/v1`, `/v1beta` hoặc cả dòng `…/models/<mô hình>:generateContent` đều nhận ra, không bị chồng hai lớp.
- Trong SillyTavern mặc định **giao backend SillyTavern gửi thay**: tiện ích đưa `chat_completion_source: makersuite` + `reverse_proxy` (＝Base URL) + `proxy_password` (＝API Key), máy chủ SillyTavern tự ghép địa chỉ, đổi messages thành `contents`／`systemInstruction`／`generationConfig`, rồi thu câu trả lời về cấu trúc OpenAI, cùng đường với “Google AI Studio + reverse proxy” của SillyTavern. Trình duyệt chỉ nói chuyện với backend cùng nguồn nên không vướng CORS. Backend không nhận nguồn này, hoặc trả 4xx (CSRF / nguồn bị từ chối / bản quá cũ) thì mới lùi về giao thức gốc của trình duyệt, và **trong phiên làm việc này không thử lại backend**, khỏi phải lượt nào cũng đâm vào đó một lần vô ích.
- Giao thức gốc luôn “trình duyệt nối thẳng trước, không được mới đi `/proxy/`”: reverse proxy mở ra ngoài đa phần cho trình duyệt qua và bật CORS, còn `/proxy/` và backend của SillyTavern đều là node-fetch phía máy chủ, thường bị Cloudflare và loại tương tự chặn 403 theo dấu vân tay trình duyệt (`error code: 1010`). Các định dạng API khác vẫn giữ thứ tự “proxy trước” như cũ.
- Xác thực của giao thức gốc theo SillyTavern: mang cùng lúc `?key=` và `x-goog-api-key` (Google nhận cả hai, mang cùng lúc không xung đột, reverse proxy đa phần chỉ nhận một trong hai), và không mang `Authorization: Bearer` (Google sẽ coi là token OAuth rồi báo 401). `?key=` trong phần xem trước endpoint, thanh trạng thái kết nối và thông báo lỗi luôn hiện thành `***`.
- Danh sách mô hình ở định dạng gốc Gemini cũng hỏi backend SillyTavern trước; không lấy được mới tự hỏi `…/v1beta/models`, chỉ giữ mô hình có `generateContent` trong `supportedGenerationMethods`, bỏ tiền tố `models/` khỏi tên (`tunedModels/…` thì giữ đường dẫn). Cả hai bên đều không lấy được thì nói rõ là “backend không lấy được danh sách”, chứ không để người ta tưởng điền sai địa chỉ.
- Thân yêu cầu của giao thức gốc trình duyệt được đổi theo định dạng gốc: `contents` (nhiều mục liền nhau cùng vai thì gộp thành một) + `systemInstruction` + `generationConfig` (`maxOutputTokens`, `topP`, `topK`, `responseMimeType`) + `safetySettings` (tất cả OFF, giống SillyTavern) + `tools[].functionDeclarations` và `toolConfig`; câu trả lời đọc `candidates[0].content.parts`, bỏ qua `thought`, `functionCall` đọc thành `tool_calls`, bị chặn, bị cắt hoặc không có candidate thì báo nguyên nhân riêng. Các phương ngữ JSON Schema như `additionalProperties` trong định nghĩa công cụ được lọc trước (Gemini chỉ nhận tập con OpenAPI, thừa một trường là cả yêu cầu báo 400).
- Đi qua backend SillyTavern thì không thử gọi công cụ gốc: ST chỉ đặt chính văn vào `choices`, `functionCall` nằm lại trong `responseContent` không đọc về được, nên dùng thẳng giao thức JSON văn bản, đỡ mỗi lượt một yêu cầu chắc chắn phí công.

### Điều chỉnh

- Trả về trống thì nói rõ nguyên nhân: trước đây chỉ viết “mô hình trả về chuỗi rỗng”, nay viết tiếp `finish_reason`, đã xuất bao nhiêu token, có nội dung suy nghĩ không, và đưa gợi ý theo tình huống (hạn mức đầu ra bị suy nghĩ dùng hết, bị kiểm duyệt nội dung chặn, phía trên trả vỏ rỗng, có thể đổi sang yêu cầu trần). Chính văn trống nhưng trong nội dung suy nghĩ có JSON thì lấy thẳng từ đó.
- Nhu cầu không còn tự trừ mỗi ngày (bài tiết, đói, buồn ngủ), dọn mùi và trừ bầu bạn mỗi tuần: đổi sang xử lý theo quy tắc “sinh hoạt bình thường” ở trên, mấy giờ được truyện viết tới sẽ không tự dưng nhẹ đi.
- Thân máy đổi thành một phím: dưới đáy chỉ còn một nút Home (về trang chủ), bỏ phím bánh răng và phím nguồn. Vào `SYSTEM` thì bấm vạch sóng ở thanh trạng thái góc trên phải, vạch sóng đồng thời hiện trạng thái kết nối: gạch chéo là chưa cài API, đầy vạch là yêu cầu gần nhất thành công, một vạch là thất bại (người dùng tự ngắt thì không tính). Tắt PDA thì bấm phím bên phải thân máy; khung máy của Cthulhu, Gothic vốn đã lệch thì phím bên cũng nghiêng theo khung, không nổi ra ngoài.
- Hình dạng nút Home và phím bên theo chủ đề: Mô phỏng là phím vật lý dẹt rộng, Tu tiên là đĩa ngọc, Kỳ ảo là hình thoi vàng nạm hồng ngọc, Cyber Ai Cập là khung tên vua, Phế thổ là miếng sắt khuyết góc, Anh Đào là viên nhộng, Toàn ảnh là vòng sáng, Gothic là pha lê, Steampunk là núm đồng thau có đinh tán, Cthulhu là mắt hạnh nhân, Thủy mặc là ấn son, Kiến tạo là khối vuông chéo đỏ đen, iPhone là phím tròn; phím bên dùng bản dài mảnh cùng chất liệu. Hình dạng chỉ đổi dáng ngoài, vùng bấm không nhỏ hơn 44px. Nút Home của vài chủ đề vốn dính sát đáy màn hình, nay nhường ra khoảng 16px phía dưới (màn hình thấp đi tương ứng, cỡ thân máy không đổi).
- Chữ thương hiệu trên thân máy đổi thành “Bastneth”.
- Yêu cầu theo dõi đổi sang thứ tự thân thiện với bộ nhớ đệm lời nhắc: nội dung không đổi trong cùng cuộc trò chuyện (quy tắc, danh mục chủng tộc, định nghĩa công cụ, thiết lập, thẻ nhân vật) đặt trước, phần mỗi lượt mỗi khác (trạng thái nhân vật, ngày hôm nay, hội thoại gần nhất) đặt sau cùng; lời nhắc hệ thống cũng không còn kẹp ngày hôm nay và tên nhân vật ưu tiên. Với dịch vụ tự nhớ đệm phần mở đầu giống nhau như DeepSeek, Gemini, phần giống nhau tính từ đầu của hai yêu cầu liên tiếp tăng từ khoảng 6% (có đặt lịch pháp)／56% (không đặt) lên khoảng 97%, đầu vào trúng bộ nhớ đệm được tính rẻ hơn nhiều.
- Mô tả thẻ nhân vật và sách thế giới mỗi lượt chỉ gửi một bản (trước đây trong `current_character` còn kẹp thêm đúng hai bản đó), thẻ lớn, sách thế giới lớn thì mỗi lượt bớt được nguyên một bản.
- Thuốc đang có tác dụng đổi sang gửi chữ cho theo dõi và tuyến chính (“thuốc tránh thai · vừa (còn 29 ngày)”), không gửi bản ghi gốc có dấu phút nữa; phần giải thích trường cũng ghi rõ cùng một tác dụng chỉ lấy mạnh nhất, không cộng dồn, thuốc tránh thai đè rụng trứng thì trứng rụng thêm do thuốc kích rụng trứng cũng bị đè.
- Thông báo thất bại viết luôn câu trả lời của “chặng đi trước” (ví dụ trước đó qua backend SillyTavern cũng trả HTTP 403: …): chỉ báo chặng cuối thì nguyên nhân thật (CSRF, bị đám mây chặn, key sai) nằm lại ở đường kia, người đọc không phân biệt được nên sửa bên nào.
- Nhãn “Base URL của API tương thích OpenAI” ở trang Hệ thống đổi thành “API Base URL”, và thêm một dòng giải thích về Google AI Studio / reverse proxy.
- Phần xem trước endpoint nay cập nhật theo cả địa chỉ, mô hình, Key: định dạng gốc Gemini có mô hình trong đường dẫn, khóa Google trong chuỗi truy vấn, chỉ nhìn địa chỉ thì không xem trước được endpoint thật.

## v1.5.3

### Thêm mới

- Phẩm chất trứng: cùng thước đo với phẩm chất tinh trùng (0.25～4, 1 là thường). Mỗi Noãn phương có chuẩn cá nhân, khi đăng ký mô hình viết theo thẻ nhân vật (lớn tuổi, yếu thì thấp hơn, trời sinh mắn, được chúc phúc thì cao hơn), không viết thì theo cấp sinh lực; trang Đăng ký có thanh kéo “tự tay chỉ định phẩm chất trứng”. Mỗi lần mở một vòng chu kỳ thì gieo một lần “trứng của lượt này”, lúc đó sinh lực quá thấp, áp lực tinh thần quá cao thì mỗi thứ giảm còn tám phần mười; phẩm chất lượt này quyết định:
  - Tỷ lệ làm tổ thất bại: thường khoảng 5%, 0.5 khoảng 14%, 0.25 khoảng 40%, 2 khoảng 1.8%. Sinh lực và áp lực tinh thần chỉ ảnh hưởng thụ thai qua phẩm chất trứng, không còn trực tiếp quyết định làm tổ.
  - Sức khỏe khởi đầu và cân nặng của thai (trứng tốt nặng hơn, trứng kém nhẹ hơn, nhiều nhất ±15%).
  - Chu kỳ có đều không: phẩm chất từ thường trở lên thì vòng nào cũng đều; lượt nào kém thì mới dài ngắn không đều (0.5 khoảng ±8.5%, 0.25 khoảng ±17%). Khi trang lịch tính về sau, quanh kỳ kinh có thể xê dịch thì vẽ thêm dải màu nhạt.
  - Tổng quan nhân vật ở trang theo dõi hiện phân cấp phẩm chất trứng, lượt này khác ngày thường thì ghi chú thêm.
  - Mô hình thấy bằng chữ, cùng cách làm với hùng phong, trạng thái tinh dịch của Tinh phương: sức sinh sản trời sinh (“thể chất yếu ớt, khó mang thai”, “sức sinh sản dồi dào”, mức thường thì không viết) và trạng thái lượt này (“lượt này được trợ thai”, “trứng lượt này kém hơn thường ngày”, “kinh nguyệt hay không đều”).
- Công cụ can thiệp sinh sản `bsReproductiveIntervention`: uống thuốc, phép thuật hay ngoại lực đổi trạng thái sinh sản đều đi đường này, thay cho `bsSetMenstrualPhases` và phần tránh thai khẩn cấp của `bsAbortion`. Tác dụng có chuyển giai đoạn, tránh thai khẩn cấp, thuốc tránh thai, điều kinh, kích rụng trứng, trợ thai, thúc phân tách, thúc khảm, mỗi loại chia nhẹ, vừa, mạnh (trợ thai vừa giảm độ khó thụ thai vừa tăng phẩm chất trứng của lượt này: tộc khó thụ tinh như Tinh Linh và người yếu trứng kém đều có ích); chuyển giai đoạn và tránh thai khẩn cấp có hiệu lực ngay, còn lại lưu trên người tới khi hết hạn, mục “đang có tác dụng” ở Tổng quan nhân vật liệt kê thuốc còn tác dụng và thời gian còn lại. Dưỡng thai không phải thuốc, vẫn là sự kiện thai nhi; bao cao su vẫn đi đường đeo bao.
- Danh mục thuốc: Bách khoa thêm thẻ “thuốc”, liệt kê thế giới này có những thuốc sinh sản nào (hoặc phép thuật, bí phương), mỗi loại mang tác dụng gì và mấy ngày, lưu toàn cục hoặc gắn vào thẻ được, cũng “soạn từ thẻ nhân vật” được (điền thêm quy củ bổ sung, chỉ điền vào biểu mẫu, xem qua rồi mới lưu). Mô hình theo dõi chỉ dùng được thuốc trong danh mục, tác dụng, độ mạnh và số ngày theo danh mục, không tự tăng được. Chưa đặt danh mục thì mọi thế giới dùng bốn loại thông dụng (thuốc tránh thai, thuốc tránh thai khẩn cấp, thuốc kích rụng trứng, thuốc điều kinh, thảo dược, phép thuật tương đương trong thế giới quan cũng tính); trợ thai, thúc phân tách, thúc khảm phải có thuốc trong danh mục mang tác dụng đó mới mở, thế giới tả thực thì không cung cấp. Danh mục của thẻ hoặc tự định sẽ gửi tên thuốc và giải thích cho tuyến chính để truyện dùng tới thuốc của thế giới này. Mỗi thuốc trong danh mục mặc định gập lại, chỉ lộ tên thuốc và tóm tắt tác dụng (“Nguyệt Thần Lộ, trợ thai · mạnh｜7 ngày”), bấm mở mới sửa. Công cụ thai kỳ đặc biệt ở trang Hệ thống thêm công tắc “thuốc sinh sản”, tắt rồi thì chỉ còn chuyển giai đoạn và tránh thai khẩn cấp.
- Sinh nhật: nhân vật có đặt lịch pháp thì có sinh nhật (Tổng quan “14 tuổi · sinh nhật ngày 3 Sương Nguyệt”, trang lịch đánh dấu ✶), cũng gửi vào lời nhắc theo dõi và tuyến chính. Sinh nhật không lưu ngày riêng, đọc ra từ thời gian đã sống trên lịch pháp hiện tại, đổi lịch pháp hoặc xuyên không đổi hôm nay là ngày nào thì tính lại theo, số tuổi không lùi. Thẻ nhân vật viết rõ sinh nhật thì khi đăng ký điền theo, không viết thì rơi ngẫu nhiên một ngày trong tuổi này (không còn rơi hết vào ngày đăng ký); đăng ký lại mà tuổi không đổi thì dùng tiếp, sinh nhật không nhảy. Đăng ký Noãn phương, Tinh phương đều vậy. Trang Đăng ký và biểu mẫu Tinh phương có “tự tay chỉ định sinh nhật”, đánh dấu vào thì gieo trước một ngày, gieo lại hoặc tự sửa được; nhân vật đã đăng ký thì gieo lại hoặc đổi ngày ở vùng “Sinh nhật” trong “gỡ lỗi” của Biến số đầy đủ, số tuổi không đổi.
- Thuốc cố màng: trong thai kỳ màng ối mỗi ngày tự sửa một chút, hao mòn do áp lực tử cung và bài xích nhẹ đi (trong chuyển dạ thì vô hiệu), danh mục có mới dùng được. Màng ối bị mòn mỏng trong thai kỳ vốn không hồi lại, vào chuyển dạ sẽ vỡ ối sớm hơn.
- Thuốc phá thai và thuốc giục sinh: can thiệp sinh sản thêm hai tác dụng, danh mục có mới dùng được (không đưa vào bốn loại thông dụng). Thuốc phá thai thì mỗi thai tự gieo thành bại, thai kỳ càng muộn càng khó; thai chưa ra vẫn bị thương, thông báo viết thành “hình như đã ra rồi”, nhân vật đa phần tưởng đã sẩy, sau đó bụng vẫn lớn, vẫn có thai máy. Thuốc giục sinh dùng được từ thai kỳ cuối, càng xa đủ tháng càng khó khởi phát, thành công thì vào Tiền triệu chuyển dạ (chưa đủ tháng thì là sinh non), trong diên sản cũng dùng được. `bsAbortion` chỉ để cho xử trí có kết quả chắc chắn (phẫu thuật, chính văn đã xác nhận ra thai), loại dựa vào xác suất như uống thuốc thì đi đường can thiệp sinh sản.
- Gợi ý thai máy: khi đã cảm nhận được thai máy, mỗi thai mỗi ngày gieo một mức động tĩnh (yên tĩnh, thường, hiếu động, dữ dội; sức khỏe tốt, giữa và cuối thai kỳ thì nghiêng về hoạt bát, sức khỏe nguy cấp thì nghiêng về yên tĩnh, áp lực tinh thần của mẹ cao thì nghiêng về hiếu động), lời nhắc tuyến chính kèm “đứa cả hôm nay đặc biệt hiếu động, hay đạp sang bên phải”. Có thai hiếu động thì chính văn đầu tiên của ngày đó được yêu cầu đưa vào một nét thai máy, sau đó trong cùng ngày chỉ cho mô tả. Tần suất và lực thai máy của đặc tả thân thể mang thai đọc cùng mức đó.

### Điều chỉnh

- Nguy cơ áp lực tử cung không còn vừa đẩy là định sinh tử: đầu và giữa thai kỳ áp lực quá cao đổi thành mỗi giờ trừ sức khỏe thai (áp lực đầy thì khoảng 3～4 ngày là cạn đáy), sẩy thai chỉ đi đường sức khỏe cạn đáy, có cảnh báo, có khoảng đệm, làm tình đẩy vọt lên một lúc rồi hạ thì chỉ bị trừ chút ít; thai kỳ cuối đổi thành mỗi lần đẩy gieo xem có khởi phát sớm không theo lượng vượt. Truyện viết tới nằm nghỉ, tâm trạng bình ổn, thảo dược hay phép an thai làm bụng dưới dịu lại thì mô hình theo dõi hạ áp lực tử cung (trước đây chỉ hạ trong chuyển dạ). Khởi phát của lâm bồn kỳ, quá hạn và áp lực tử cung trong chuyển dạ giữ như cũ. Bảo vệ chống sẩy thai trước đây hay bật để khỏi sẩy tùy tiện, nay tắt đi mà chơi được.
- Ô trạng thái của tuyến chính đổi số thành chữ: sinh lực, áp lực tinh thần, ham muốn, áp lực tử cung viết theo giới hạn của từng thứ thành chữ kiểu “mệt mỏi”, “căng thẳng”, “căng tức rõ”, nhu cầu viết thành thấp / vừa / cao / đầy / bùng, màng ối, bụng bầu, cỡ thai, độ thân thiết mẹ con, mệt do rặn cũng là chữ; trị số tuyến chính không dùng tới (phẩm chất trứng, hệ số chu kỳ, số trứng, v.v.) thì không gửi. Bản cho mô hình theo dõi vẫn là số. Ô trạng thái tuyến chính nhờ vậy ít hơn 1.5.2 khoảng 220 token.
- Phần giải thích công cụ can thiệp sinh sản chỉ gửi tác dụng đang mở, tác dụng chưa mở không chiếm lời nhắc (mặc định bớt khoảng 200 token).
- Số tuổi đổi thành tuổi theo luật: đủ một năm của nơi đó mới thêm một tuổi, giao diện và lời nhắc đều viết số nguyên (thế giới một năm 500 ngày thì 20 năm Trái Đất là 14 tuổi).
- Ngưỡng “lớn lên” của `bsGrowBody` đổi thành đã qua một sinh nhật kể từ lần đổi trước, không còn là đủ một năm: qua sinh nhật là ghi được thay đổi của tuổi này.
- Chọn lại bảng màu lịch: Thủy mặc dùng màu quốc họa (chu sa, đằng hoàng, hoa thanh, yên chi tím, thạch lục, đá son), Kiến tạo dùng màu áp phích (đỏ, vàng mù tạt, lam thép, đen, xanh ô liu, xám), không còn chỉ kinh nguyệt mới có màu; Anh Đào đổi sang tông phấn thiếu nữ, Gothic đổi sang tông đá quý sẫm. Màu cảnh báo của hai chủ đề này giữ màu đỏ hồng, đỏ máu nổi bật như cũ.
- Nhật ký lúc viết thì ghi luôn ngày theo lịch pháp lúc đó, sau này đổi lịch pháp không sửa nhật ký cũ.
- `bsAbortion` chỉ xử lý thai đã thành lập (chấm dứt nhân tạo, sẩy tự nhiên).

### Sửa lỗi

- `bsGrowBody` của Noãn phương cũng đổi được phẩm chất trứng (`eggQuality`), cùng thước đo, cùng ngưỡng với phẩm chất tinh trùng của Tinh phương (đã qua một sinh nhật kể từ lần đổi trước): lớn tuổi thì kém đi, bệnh lâu bị thương thì kém đi, điều dưỡng lâu dài hoặc được chúc phúc thì tốt lên. Thứ được đổi là chuẩn trời sinh, trứng đã gieo của lượt này không đổi, từ lượt sau mới đổi theo. Lúc ra 1.5.3 phẩm chất trứng cố định sau khi đăng ký, chỉ đăng ký lại hoặc dùng gỡ lỗi mới sửa được. Phần giải thích công cụ cũng sửa thành “đã qua một sinh nhật kể từ lần đổi trước”, trước đó vẫn viết “đủ một tuổi” cũ.
- Có lịch pháp thì month, year của `bsPassedTime` đổi sang đếm theo lịch: cùng ngày, cùng giờ của tháng sau (năm sau), tháng đó không đủ ngày thì tới cuối tháng; không còn quy ra độ dài tháng trung bình. Với lịch có tháng dài ngắn khác nhau (tháng thứ nhất 31 ngày, tháng thứ hai 20 ngày), ngày 15 đẩy một tháng thì là ngày 15 tháng sau; dương lịch 1/31 đẩy một tháng là 2/28, ngày nhuận đẩy một năm là 2/28 năm sau. Tháng, năm lẻ (nửa năm) thì theo độ dài trung bình. Chưa đặt lịch pháp thì vẫn 30 ngày, 365 ngày.
- Chủng tộc có neo mùa sinh sản mà mang thai trong mùa, sinh xong ngoài mùa, thì hết hồi phục hậu sản không còn chạy bù số vòng phát tình còn lại ngoài mùa: khi kỳ kinh nguyệt kết thúc mà đã qua mùa này (ngày mở mùa ＋ số ngày của các vòng trong mùa) thì nghỉ tình thẳng tới lúc mở mùa năm sau.

## v1.5.2

### Thêm mới

- Lịch pháp của cuộc trò chuyện: Bách khoa thêm thẻ “lịch pháp”, chọn được dương lịch (có năm nhuận) hoặc lịch tự định (niên hiệu, tên và số ngày từng tháng, tuần, 1～24 tháng), điền ngày của lúc truyện bắt đầu hoặc của “hiện tại”; tính vào chuẩn mực thế giới, lưu toàn cục hoặc gắn vào thẻ được. Đặt lịch pháp rồi thì:
  - Thanh tiêu đề hiện ngày trong truyện, dừng chuột thì xem ngày đầy đủ và là ngày thứ mấy của truyện.
  - Lời nhắc theo dõi và tuyến chính gửi thêm “hôm nay là ngày nào, tháng và năm của lịch này dài bao nhiêu”, mô hình viết thời gian của nhật ký, nhận thức, sự kiện thai nhi theo lịch này; yêu cầu đăng ký, đăng ký một lần và viết nhật ký bằng tay cũng mang theo lịch pháp, nhật ký không chỉ định ngày thì viết hôm nay theo lịch pháp.
  - Tuổi hiện và gửi lời nhắc theo năm của nơi đó (thế giới một năm 500 ngày thì 20 năm Trái Đất là 14.6 tuổi), số tuổi viết khi đăng ký cũng coi là tuổi của nơi đó; giá trị lưu không đổi, đổi lịch pháp không đổi tuổi. Mốc đủ 1 tuổi của “lớn lên” theo năm của nơi đó.
  - month, year của `bsPassedTime` theo độ dài tháng, năm của lịch pháp; chưa đặt lịch pháp thì vẫn 30 ngày, 365 ngày.
  - Mùa: mỗi năm cố định, số mùa và ngày bắt đầu mỗi mùa tự định (2～12 mùa, không nhất thiết bốn mùa); mùa của hôm nay được gửi vào lời nhắc, tiêu đề trang lịch liệt kê các mùa đi qua trong tháng này. Thế giới có mùa không đều (một mùa dài mấy năm, đổi theo sự kiện) thì vẫn viết trong chuẩn mực thế giới.
  - Neo mùa sinh sản: chủng tộc có kỳ nghỉ tình đặt được ngày bắt đầu mùa sinh sản trong lịch pháp (theo một mùa hoặc ngày chỉ định, áp dụng một lần cho tất cả được). Đã định thì nghỉ tình luôn kéo tới ngày bắt đầu kế tiếp, người cùng tộc năm nào cũng phát tình cùng ngày; chưa định thì theo số ngày nghỉ tình của chủng tộc. Nhân vật đang nghỉ tình thì căn từ lúc bắt đầu nghỉ, đang trong mùa thì đợi hết mùa mới căn.
  - “Soạn từ thẻ nhân vật”: mô hình soạn lịch pháp, mùa, ngày bắt đầu và mùa sinh sản theo thẻ nhân vật, sách thế giới và hội thoại gần đây, thiết lập không viết thì tự bổ sung; mùa sinh sản chọn ngày riêng theo đoạn tả ngắn của từng tộc (thiên tính, nơi sống), không nhét cả loạt vào cùng một mùa. Trên nút có ô “quy củ bổ sung”, viết gì thì theo đó (ví dụ “mùa đông thêm một tháng”, “thú nhân phát tình sau trận tuyết đầu”, “tuần dùng tên thần Bắc Âu”), đặt ở cuối lời nhắc hệ thống, ưu tiên hơn thẻ nhân vật, sách thế giới và lịch pháp hiện tại, phần giải thích của mô hình nói rõ từng điều được thực hiện ra sao. Chỉ điền vào biểu mẫu, xem qua rồi mới lưu.
  - Mục con của chủng tộc (Thú Nhĩ tộc-sói) theo mùa sinh sản của chủng tộc gốc (Thú Nhĩ tộc).
  - Tinh phương cũng theo năm của lịch pháp: mùa sinh sản của Tinh phương thuần theo ngày bắt đầu của chủng tộc mình (mỗi năm từ ngày đó chạy mùa hoạt động, sau đó là ngoài mùa sinh sản tới ngày đó năm sau, cùng tộc cùng lúc); futa thì theo kỳ nghỉ tình của phần Noãn phương. Loại phái sinh có đỉnh (kỳ mẫn cảm, kỳ phát tình…) đặt riêng được ngày bắt đầu “đỉnh tinh lực”, đỉnh đổi thành mỗi năm một lần từ ngày đó, cùng loại cùng lúc; không định thì vẫn khoảng hai tháng một vòng. Phần giải thích ở trang Tinh phương ghi rõ là theo lịch pháp.
  - Nhân vật của bể hỗn hợp thử nghiệm (pooled-v1) cũng theo neo mùa sinh sản.
  - Sinh lý đi theo số ngày thật, chu kỳ, thai kỳ, hồi phục hậu sản không đổi vì lịch pháp.
- Trang lịch: ô “Biến số” ở trang chủ đổi thành “Lịch”. Ô lịch tháng bắt đầu từ tháng truyện mở màn, chọn nhiều nhất 4 nhân vật để chồng màu, mỗi ô chỉ vẽ điểm chính: kinh nguyệt, rụng trứng / phát tình, thai kỳ, quá hạn / diên sản (màu khác, quá mấy ngày nhìn là thấy), hồi phục hậu sản, giả thai, màu chọn theo bảng màu chủ đề (mười ba chủ đề mỗi cái một bộ; chủ đề đơn sắc như Cổ điển, Phế thổ dùng cùng một loại mực chia đậm nhạt, Thủy mặc, Kiến tạo chỉ để một màu đỏ cho kinh nguyệt), chồng thêm một loại vân (đặc, chấm tròn, vạch giữa, lưới chéo, sọc dọc, sọc xiên) và khung mảnh, màu gần nhau thì nhận bằng vân; nang noãn, hoàng thể, nghỉ tình để trống (chủng tộc theo mùa thì một năm chỉ mấy ô mùa sinh sản có màu); ☉ đánh dấu ngày dự sinh, ⧗ đánh dấu hạn diên sản, dừng chuột trên dải màu thì xem là ai, đoạn nào; futa đánh dấu thêm ☿ đỉnh tinh lực (xem riêng hai chu kỳ là giai đoạn Noãn phương và tinh lực Tinh phương). Sau hôm nay thì xếp tiếp theo giai đoạn và số ngày hiện tại (truyện đổi sinh lực, áp lực tinh thần, hoặc có thụ thai, chuyển hóa thì đổi theo); trước hôm nay thì suy ngược theo bản chụp tầng.
  - Giới hạn đã biết: việc dựa vào xác suất như thụ thai, giả thai, khi nào sinh thì không suy tính: quá hạn, điềm báo sinh, chuyển dạ, hồi quy sau hôm nay đều không vẽ; bản chụp chỉ giữ mấy chục tầng gần nhất, ngày cũ hơn và đoạn đã đẩy thời gian bằng tay thì để trống.
  - “Đẩy thời gian cho mọi nhân vật” dời xuống cuối trang lịch; Biến số đầy đủ vào từ nút “Biến số” của nhân vật ở trang theo dõi, cuối trang lịch cũng có lối vào.

### Điều chỉnh

- “Chủng tộc” và “Phái sinh” của Bách khoa gộp thành một trang, Bách khoa còn bốn thẻ: chủng tộc, chuẩn mực, lịch pháp, tính toán. Thẻ của trang Biến số đầy đủ đổi thành hai chữ: biến số, gỡ lỗi, bản chụp, ngoại quan.
- Nhóm kỹ năng mặc định chỉ còn hai: “khai phát bộ vị” nhận thêm khai phát dương vật của Tinh phương, thêm khai phát bìu (chia theo cơ thể phù hợp, futa luyện được cả hai bên), “khai phát tính khí” của Noãn phương đổi tên thành “khai phát âm hộ”; bỏ nhóm “riêng Tinh phương”. “Khai phát tính khí” đã nhập vào cuộc trò chuyện cũ thì không đổi tên, vẫn là riêng Noãn phương.
- Dải thiếu hụt độ vừa của quần áo và huy hiệu “bùng” đổi sang màu đỏ của chủ đề (cùng màu với kinh nguyệt trên lịch), không còn đồng loạt đỏ hồng; chủ đề đơn sắc như Cổ điển, Phế thổ thì dùng chính màu mực, sọc chéo đổi sang vẽ bằng màu nền.
- Giao diện không dùng emoji, đổi sang ký hiệu đơn sắc: ☉ ngày dự sinh, ⧗ hạn diên sản, ☿ đỉnh tinh lực của futa trên lịch (sao Thủy, ký hiệu lưỡng tính thời xưa), ghim ở chồng sự kiện và ghi chép nhận thức đổi thành ⌖, lật trang đổi thành ◂ ▸, “phai đi” đổi thành ⇘, nút mở ngoài của trình đọc hướng dẫn đổi thành ⇗; ♂ ♀ trong gia phả cố định hiện bằng chữ, trên điện thoại không biến thành emoji màu.
- Trang Biến số đầy đủ: vào từ nút “Biến số” của một nhân vật ở trang theo dõi thì chỉ xem một mình nhân vật đó, phía trên đổi thành tên nhân vật, “về trang theo dõi” và “mọi nhân vật”; futa chuyển được giữa “hồ sơ Noãn phương / hồ sơ Tinh phương”, công tắc gian lận của Tinh phương (khóa phẩm chất, bảo hộ thai nhi) cũng gộp vào gỡ lỗi nhanh của Noãn phương, thành nhóm riêng dưới đường đứt, nút ghi “Tinh”. Các khối công cụ gỡ lỗi và ngoại quan mặc định gập lại, khối đã mở thì được nhớ.
- Thai trong thai: năm phôi hình đều làm vật chủ được. Trước đây noãn sinh (trong vỏ), noãn thai sinh (trong màng trứng) thì không, lý do là tinh dịch không vào được, nhưng thai sinh cũng có màng ối chặn, nên đổi thành xử lý theo kiểu kỳ ảo hết. Vật chủ là noãn sinh, noãn thai sinh hoặc thai chuyển noãn sinh thì thai trong bị niêm trong vật chủ: màng thai không trừ độ bền, phá màng sẽ bị từ chối, chỉ ra đời cùng vật chủ; vật chủ thai sinh và bất định hình thì như cũ, màng thai trong vỡ là rời vật chủ. Thụ thai tự nhiên, cấy mang thai hộ, đăng ký, tiêm khi gỡ lỗi đều theo quy tắc này.
  - Giới hạn đã biết: vật chủ noãn sinh trên hình tử cung vẽ thành một quả trứng đục, không thấy thai trong bị niêm bên trong (chi tiết thai nhi vẫn liệt kê); thai trong của noãn thai sinh thả ra lúc nào thì sau này đi theo lúc cạn noãn hoàng (tầng cơ quan nuôi dưỡng).

## v1.5.1

### Thêm mới

- Tinh phương cũng chuyển hóa được: transform của `bsRecordExperience` chỉ đích danh được Tinh phương đã đăng ký, chỉ đổi hồ sơ của người đó (không mang thai nên không có đào thải huyết mạch); cho `hours` thì Tinh phương cũng có “đang chuyển hóa”, đẩy thời gian tới lúc mới xong. Trang Tinh phương thêm thanh tiến độ chuyển hóa và trải nghiệm chuyển hóa, “Người chuyển hóa / Đã chuyển hóa” trong gia phả cũng nối tới Tinh phương được. Thai đã mang và tinh dịch đã ở trong tử cung theo loại phái sinh lúc đó, thụ thai mới về sau mới theo loại mới.
- Chuyển giới (chuyển hóa cơ thể): transform thêm `body`, xét có tử cung không, có dương vật không, không xét giới tính:
  - `gainSword`: Noãn phương mọc dương vật (thành futa, phẩm chất tinh trùng và độ lệch kiếm của hồ sơ Tinh phương mới lập dùng mặc định trước, sau đó sửa ở trang Biến số); `loseSword`: futa mất dương vật; `gainWomb`: người chỉ có hồ sơ Tinh phương mọc tử cung (lập hồ sơ Noãn phương mới, chu kỳ tính từ ngày đầu giai đoạn nang noãn, sinh lý chủng tộc theo chủng tộc, mô tả bê sang); `loseWomb`: futa mất tử cung.
  - Hồ sơ của phần bị mất thì ngừng dùng, giữ lại không xóa: không theo dõi, không vào lời nhắc, con cái và gia phả vẫn giữ; đổi trở lại thì khôi phục hồ sơ cũ (`gainWomb` khôi phục thì chu kỳ tính lại từ ngày đầu giai đoạn nang noãn).
  - Chỉ còn một thứ thì không mất nốt được (thành nam hoàn toàn là mọc dương vật trước, rồi mất tử cung). Đang mang thai, kỳ hồi quy, Tiền triệu chuyển dạ, chuyển dạ, hồi phục hậu sản thì không mất tử cung được; mất tử cung thì dọn tinh dịch và trứng trong tử cung.
  - Dùng chung `hours` và “đang chuyển hóa” với chuyển hóa phái sinh, một lần chỉ làm một việc (cùng một lần vừa cho derivedType vừa cho body thì từ chối). Kỹ năng theo “cơ thể phù hợp”: không có bộ vị đó thì không dùng được, đổi trở lại thì vẫn còn.
  - Công cụ thai kỳ đặc biệt thêm công tắc “chuyển hóa cơ thể” (mặc định bật), tách với “chuyển hóa phái sinh”; thế giới tả thực vẫn dùng được.
- Futa gộp thành một trang: cuối Tổng quan Noãn phương thêm một đoạn “Tinh phương (futa)” (phẩm chất tinh trùng, kiếm, bảo hộ thai nhi và chu kỳ tinh lực), không cần sang trang Tinh phương nữa; futa trong danh sách Tinh phương ghi “futa (xem trang Noãn phương)”, bấm thì nhảy sang trang Noãn phương.

### Điều chỉnh

- Chu kỳ tinh lực của Tinh phương đổi thành mỗi người một khác: chuẩn 64 ngày, theo phẩm chất tinh trùng trong hồ sơ ±7 ngày (phẩm chất 4 là 57 ngày, thường 64 ngày, 0.25 là 71 ngày), phẩm chất tốt thì sinh tinh nhanh, đỉnh tới thường xuyên, rồi nhân bội số chu kỳ của chủng tộc; trước đây đồng loạt 74 ngày. Không lấy ±8 vì 56 ngày vừa đúng gấp đôi 28 ngày của Noãn phương, lúc rụng trứng sẽ luôn rơi vào cùng một vị trí của chu kỳ tinh lực. Phần giải thích ở trang Tinh phương viết theo số ngày chu kỳ của chính người đó. Độ dài chu kỳ đổi thì vị trí hiện tại trong chu kỳ của Tinh phương đã lập hồ sơ cũng đổi, phẩm chất nhảy một lần, sau đó bình thường.
- Nhật ký ngắn lại: quy tắc viết mặc định đổi từ “thường ít nhất ba đoạn” thành “một hai đoạn, khoảng 100–150 chữ”, nhật ký do mô hình theo dõi tự viết cũng theo độ dài này. Thiết lập còn nguyên văn mặc định cũ thì tự thay mới, bản đã tự sửa thì không động tới.
- Tuyến chính mỗi nhân vật chỉ gửi 2 nhật ký gần nhất (theo dõi vẫn theo thiết lập “số nhật ký”), đủ để tuyến chính nối được tâm trạng mấy ngày nay của nhân vật, không còn lượt nào cũng nhét mấy bài nhật ký dài.
- Nhật ký được định vị là ghi chép nội tâm của nhân vật, không nhất thiết thật sự viết ra sổ: thẻ nhân vật hoặc sách thế giới viết rõ nhân vật có viết nhật ký thì viết thành sổ nhật ký, không viết hoặc nhân vật không phải người viết nhật ký thì viết thành lời trong lòng ngôi thứ nhất, căn cứ là thiết lập tác giả viết. Tinh phương thuần thì không thêm nhật ký.

### Sửa lỗi

- Đứa con vừa sinh đăng ký thành Tinh phương thì 0 tuổi bị coi là chưa điền, ghi thành “không rõ”; nay 0 tuổi vẫn ghi, sau đó lớn theo thời gian. Tinh phương chưa điền tuổi thì vẫn là không rõ, không lớn lên.
- Người không có dữ liệu tuổi trong gia phả hiện thành “0 tuổi”; nay để trống.

## v1.5.0

### Thêm mới

- Chuyển hóa phái sinh: được sơ ủng, thức tỉnh, bị thanh tẩy, cải đạo, tu luyện đột phá, bị cải tạo… khi truyện viết rõ loại phái sinh của nhân vật thay đổi, trình theo dõi dùng `action: transform` của `bsRecordExperience` để ghi (không mở công cụ riêng), phải cho loại phái sinh sau chuyển hóa và một câu chuyển hóa thế nào; bên chuyển hóa là người thì ghi là ai (người chuyển hóa không cần cùng loại phái sinh, ví dụ kỹ sư cải tạo ra cơ giới).
  - Chuyển hóa có thể mất thời gian: cho `hours` thì vào “đang chuyển hóa” trước, nhờ đẩy thời gian, tới lúc mới đổi loại phái sinh, trong thời gian đó mỗi giờ hao thêm chút sinh lực, không chuyển hóa tiếp được; không cho thì xong ngay.
  - Chia bốn loại: không → có, đổi mục con trong cùng nhóm lớn (Huyết Tộc → Huyết Tộc-Chân Tổ, tu luyện đột phá), đổi sang nhóm lớn khác, bỏ phái sinh. Hồ sơ Tinh phương cùng tên đổi theo.
  - Đang mang thai mà đổi sang nhóm lớn khác hoặc bỏ phái sinh thì gây đào thải huyết mạch: sức khỏe từng thai giảm liên tục trong cả khoảng đó (nghiêng về huyết mạch cũ càng nhiều càng bị trừ nhiều, độ thân thiết cao thì trừ ít, âm thì nặng thêm, thai trong được bọc thì giảm nửa), áp lực tử cung của mẹ +15, màng ối −10, hao thêm sinh lực; đau sinh sản theo gấp hay chậm (2 ＋ 1.2 × mức trừ mỗi giờ của thai khổ nhất, trong khoảng 2～8: đào thải 6 giờ khoảng 8, 72 giờ khoảng 2.5). Trong thời gian đó sức khỏe thấp nhất giữ 1%, tạm dừng kiểm tra sức khỏe hằng tuần, khi kết thúc thì thai có sức khỏe từ 10% trở xuống sẩy theo nguy cơ thai nhi sẵn có, thai vượt qua được thì độ thân thiết +2 và ghi một sự kiện thai nhi. Sự kiện gần gũi trong lúc nguy cơ cộng thêm sức khỏe. Giữa chừng sẩy thai, sinh hoặc không còn thai thì nguy cơ cũng rút. Thời lượng đào thải theo thời gian chuyển hóa, chuyển hóa tức thời thì 72 giờ (chia cho biến tốc thai kỳ của mẹ, ít nhất 6 giờ); tổng lượng trừ không đổi, nên càng ngắn càng gấp, càng dài càng chậm, cũng càng có thời gian chăm sóc.
  - Trục di truyền của thai căn lại theo tổ hợp cha mẹ mới: phần vốn nghiêng về huyết mạch cũ mà nay không còn ai kéo thì về 0; cha mẹ vốn cùng loại, mẹ chuyển đi thì chỉ giữ nửa của cha. Cùng loại chỉ xét nhóm lớn (Huyết Tộc-Chân Tổ và Huyết Tộc là cùng loại).
  - Không → có, đổi mục con khi đang mang thai thì không đào thải, chỉ ghi một sự kiện thai nhi. Đổi nhóm lớn hoặc bỏ phái sinh thì trứng chưa làm tổ bị xóa.
  - Kỳ hồi quy, Tiền triệu chuyển dạ và chuyển dạ thì không chuyển hóa được.
  - Dưới “giai đoạn” của Tổng quan thêm một thanh tiến độ chuyển hóa riêng (chuyển hóa không phải một “kỳ”, không chiếm thanh giai đoạn); đang mang thai mà đổi nhóm lớn thì đào thải dài bằng chuyển hóa, dùng chung thanh này, đầu thanh thêm bong bóng “Huyết mạch đào thải”; chuyển hóa tức thời thì đào thải có thanh riêng.
  - Trải nghiệm chuyển hóa mỗi người giữ 10 mục gần nhất, trình theo dõi chỉ xem 3 câu gần nhất; Tổng quan thêm một dòng “Trải nghiệm chuyển hóa” (hai mục gần nhất).
  - Gia phả: trong tư liệu chi tiết, người chuyển hóa hiện “Người chuyển hóa”, phía bên kia hiện “Đã chuyển hóa”.
  - Công cụ thai kỳ đặc biệt thêm công tắc “chuyển hóa phái sinh” (mặc định bật); tắt hoặc ở thế giới tả thực thì bỏ đoạn này khỏi phần giải thích công cụ của trình theo dõi.

### Điều chỉnh

- Quả cầu nổi: trang ngoại quan chỉnh được cỡ (nhỏ 40, chuẩn 56, lớn 68 px); mặc định thường trú, vào SillyTavern là hiện, không cần mở bảng từ trình đơn đũa phép một lần trước (không muốn thì tắt ở trang ngoại quan).
- Phần giải thích Flux ở trang phái sinh của Bách khoa xếp thành dòng riêng: tổng thuật một dòng, [cân bằng], [cực dương], [cực âm] mỗi thứ một dòng và có tiêu đề nhỏ, không còn dồn thành một khối.
- Khi yêu cầu thất bại tự thử lại, lời báo kèm dòng đầu của nguyên nhân (ví dụ trạng thái HTTP, thông báo lỗi của phía trên), không còn chỉ viết “thất bại lần thứ mấy”.
- Kỳ hồi quy có đau sinh sản: thể tích một người trưởng thành vừa chen vào tử cung, cơn đau căng đầy bắt đầu từ 6, giảm về 0 theo bụng bầu và thời gian còn lại.
- Công cụ gọn lại (phần giải thích công cụ mỗi lượt bớt gửi):
  - Xóa quần áo gộp vào `discardItemIds` của `bsChangeOutfit`: cùng một lần gọi thì thay đồ trước rồi mới xóa, đồ đang mặc bị hủy thì một lần là vừa cởi vừa xóa.
  - Ghi danh kỹ năng mới gộp vào `define` của `bsTrainSkill` (giải thích, cơ thể phù hợp): kỹ năng chưa có trong đồ giám thì ghi danh và thức tỉnh trong cùng một lần gọi. Khi luyện tập bị từ chối (không viết nguyên nhân, không cho `awaken`, kinh nghiệm không hợp lệ, cơ thể không hợp) thì cả lần không làm, không có chuyện chỉ ghi vào đồ giám.
  - Không ai ở giai đoạn thai nghén (từ thai kỳ đầu, gồm Tiền triệu chuyển dạ và chuyển dạ) thì không gửi `bsExtendPregnancy`, `bsChildbirth`; `bsAbortion` vẫn gửi (tránh thai khẩn cấp dùng trước khi làm tổ).
  - Câu trong lời nhắc hệ thống nhắc tới công cụ không gửi ở lượt này (diên sản, sinh phẫu thuật) cũng bị bỏ theo, tắt công tắc diên sản cũng vậy; chỉ nhận chữ mặc định, lời nhắc hệ thống đã tự sửa thì vẫn gửi.
  - `bsRemoveWardrobeItem`, `bsRegisterSkillDefinition` cũ vẫn thực hiện được (hội thoại cũ, nút trên giao diện), chỉ là không gửi cho mô hình nữa.

### Sửa lỗi

- Khi sinh hết đa thai một lần (`bsChildbirth`), “thai thứ mấy” trong hồ sơ ra đời xếp theo thứ tự danh sách thai, thai ngôi đã xuống tới đường sinh có thể bị ghi thành thai thứ 2; nay thai ngôi ra trước, còn lại thai xuống sâu hơn ra trước.
- Đặc tả thân thể mang thai: khi trang phục chính là “khỏa thân” (`mainItemId=0`) vẫn vẽ như đang mặc áo ngực và quần ngắn, nên không thấy dáng ngực thả lỏng; trước đây chỉ nhận “không có đồ chính” hoặc trạng thái mặc ghi rõ khỏa thân.

### Giới hạn đã biết

- Chuyển giới (mọc / mất dương vật hoặc tử cung) chưa làm, sau này sẽ dùng cùng một kiểu chuyển hóa (`hours`).
- Chuyển hóa không đổi chủng tộc, thể hình và kỹ năng.

## v1.4.3

### Thêm mới

- Dáng ngực thả lỏng của đặc tả thân thể mang thai: khi khỏa thân ngực không có áo nâng, đổi thành vẽ dáng trễ xuống (khi mặc đồ thì vẫn là dáng ngực được nâng).
  - Hai bên lấy đầu trên xương ức làm điểm tựa mà cong ra ngoài xuống dưới, cong cả mảng, đường viền giữ cung tròn; phía xa chỉ cong tới núm vú bên xa, ra ngoài nữa thì thu lại ở hông bụng, phần trên gốc ngực và bên eo không động.
  - Lấy dáng ngực thả lỏng kiểu ACG: mềm nhưng tròn, núm vú hướng trước, không kéo thành hình nón vươn ra trước xuống dưới. Cúp N trễ khoảng 9 ô, tỏa sang hai bên 3 ô, đoạn giữa bầu ngực bên gần bù ra trước đủ 3 ô (mép trên giữ lồi ra), độ nhô về trước thu ngắn 15% (cực dưới tròn hơn); các cúp khác thu theo (cúp/150)^1.3, từ cúp D trở xuống gần như không đổi.
  - Chạm bụng bầu thì dừng trên bụng (đo từng cột khoảng trống từ mép dưới ngực tới mép trên bụng; lượng thai từ 0.3 dần tính là chạm, từ 0.8 tính trọn), nên bụng lớn tự nhiên đỡ lấy ngực; chưa mang thai thì không tính chạm.
- Ngoại quan của đặc tả thân thể mang thai theo được thiết lập nhân vật: trang Biến số đầy đủ thêm trang con “ngoại quan” (chỉ Noãn phương có).
  - Màu da 13 ô màu (trắng mịn, trắng, mặc định, lúa mạch, nâu, nâu sẫm; phi nhân có trắng bệch, đen mực; kỳ ảo có đỏ ma, lam băng, xanh rêu, hồng yêu, tím xám), màu núm vú 9 ô màu (hồng, mặc định, nâu nhạt, nâu; phi nhân có đen mực, tím sẫm, chàm, xanh rêu, đỏ máu), ngoài ra tự chọn màu được, bấm “mặc định” thì về bảng màu mặc định; hàng dưới hiện màu thật sự dùng ở chủ đề hiện tại. Chủ đề đủ màu theo màu đã chọn; chủ đề đơn sắc thì cả hình một tông, không áp màu tự định. Chỉ định màu da thì quầng vú, núm vú đi theo màu da; quầng vú, núm vú khi mang thai vẫn sẫm đi như thường. Màu da rất sẫm (như đen mực) vẫn giữ được các bậc sáng tối, đường viền cũng tối theo; rất nhạt (như trắng bệch) thì vùng sáng không bị cháy trắng.
  - Cỡ quầng vú: nhỏ, vừa, lớn, rất lớn (quầng vú và núm vú cùng phóng thu).
  - Rốn: thường (thai kỳ cuối lồi ra), không lồi ra (căng ra chỉ phẳng đi), bẩm sinh lồi ra, mờ (sẹo nông do túi noãn hoàng để lại, noãn sinh như rùa, chim chọn được), không có; ngoài ra chọn được rốn lớn. Theo cách chính nhân vật được sinh ra, do người chơi đặt, mặc định là thường.
  - Vết rạn thai kỳ: mặc định tắt. Mọc ở đâu tùy người, chọn được bụng dưới, quanh rốn hoặc cả hai, đều mọc theo lượng thai:
    - Bụng dưới: từ lượng thai 0.6, phía trên nếp gấp dưới bụng mọc cạnh nhau những vân mảnh, vuông góc với nếp gấp và dài vào trong bụng bầu (bụng dưới chủ yếu căng theo chiều ngang, vân vuông góc với chiều căng), hơi cong về phía rốn; đầy một hàng thì mọc hàng sau vào trong, hàng sau lệch nửa ô, từ cuối vân hàng trước đi tiếp lên, không cắt nhau; lượng thai càng lớn vân càng dài, số hàng càng nhiều (năm thai thì gần đầy). Không có nếp gấp thì đi theo mép dưới bụng; không mang thai (hậu sản, từng sinh) thì chỉ có hàng đầu.
    - Quanh rốn: từ lượng thai 0.8, vân mảnh mọc song song từ trên dưới rốn, dọc hai bên đường giữa rốn, dài ngắn thưa mau không đều, kéo lên xuống.
    - Vân mới là sắc tối hơn một bậc, ngả đỏ tím, hậu sản nhạt dần theo hồi phục thành trắng bạc (sáng hơn nửa bậc); vân cũ giữ theo lượng thai lần sinh trước, mang thai tiếp theo thì vân mới mọc chồng lên. Độ đậm nhạt của vân theo sáng tối của ô bên dưới, mặt sáng mặt tối đều hòa vào được.
  - Lưu ở biến nhân vật `profile.display`, chỉ dùng cho hình ảnh, không gửi vào lời nhắc, mô hình và công cụ cũng không ghi vào; đi theo bản chụp tầng.
- Độ rung của dáng ngực thả lỏng: khi thở vẫn phập phồng cả mảng như cũ; rung sau khi thai đạp, nảy lại sau khi ngáp và ngủ gật, khi không được nâng thì theo cúp mà rung lớn hơn, chậm hơn, lâu hơn (cúp N biên độ ×1.6, chu kỳ 180 → khoảng 230 ms, suy giảm 260 → khoảng 340 ms), cực dưới văng nhiều hơn gốc ngực (gốc ngực ×1, đường dưới ngực ×1.5). Tỷ lệ được bụng bầu đỡ càng cao thì rung càng ít (được đỡ trọn thì giảm nửa), phần được đỡ còn đi theo một nửa độ rung của bụng bầu.

### Điều chỉnh

- Độ rung của ngực đổi thành bắt đầu từ mép dưới ngực: mỗi cột từ mép dưới ngực của mình trở lên rung cả đoạn, trong 2 ô dưới mép thì thu về 0. Trước đây dời ngang cả hàng, yếu dần trong 4 hàng trên dưới đường dưới ngực, nên mép dưới ngực rung thiếu, bụng và lưng phía dưới cũng nảy theo. Khi thở vẫn phập phồng cả mảng.
- Ở mép mặt tối bên hông bụng bầu vốn kẹp một vạch đứt sáng rộng một ô (khi mặt tối giảm một bậc thì ranh giới sáng tối bên dưới rơi đúng cột đó), nay gộp vào ô bên cạnh.
- Dáng ngực thả lỏng trễ đều hai bên: lượng trễ lấy núm vú của từng bên làm chuẩn (ở góc nghiêng thì đầu ngực bên gần xa xương ức hơn nhiều, trước đây bên gần rơi nhiều, bên xa gần như không động); khi được bụng bầu đỡ thì hai bên lấy trị số nhỏ hơn của mức rơi được ở cột hai núm vú, không còn cảnh một núm vú áp vào da bụng mà núm kia còn trên cao.
- Sửa tròn đường viền ngực: vài hình tham chiếu (như cúp N tam thai, ngũ thai) mép trên bầu ngực bên gần là một chuỗi chỗ gồ nhỏ, sáng tối mặt cầu bầu ngực lại rẽ theo trục giữa của trường khoảng cách, trông như mấy nếp gấp. Mấy hàng ở ngực chỉ lấp chỗ lõm giữa các chỗ gồ (không gọt chỗ gồ), trường khoảng cách của độ cao mặt cầu được làm mượt hai lần rồi mới tính sáng tối.
- Trong hồi phục hậu sản, có một dải sáng vắt ngang bụng dưới: bụng mềm nhão sau sinh trước đây được làm bằng cách hạ thấp cả vùng bụng bầu, để lại một bậc chênh giữa mép dưới bụng và cơ thể, bắt sáng thành một đường sáng. Nay đổi thành kéo độ gồ của bụng bầu lại gần mặt đã làm mượt trên phạm vi rộng (chỗ phồng phẳng đi), hai bên mép nối liền, không còn đường đó.
- Áo ngực không dây và quần ngắn khi đặc tả “có mặc” là hình đại diện chung (không phải quần áo thật của nhân vật), màu không mở cho tự định: đổi thành tự kéo tương phản theo màu da: màu da rất sẫm (đen mực, nâu sẫm) thì vải đổi sang màu nhạt, rất nhạt thì đổi sang màu sẫm, và thêm vân ô vuông khảm 2×2 (mỗi ô cách một ô tối hơn một bậc), tách bạch với làn da trơn.
- Cơ thể ở chủ đề nửa màu (Tu tiên, Kỳ ảo, Cyber Ai Cập, Toàn ảnh, Hơi nước, Cthulhu) đổi thành màu da tả thực phủ ánh màu chủ đề: như nhìn qua tấm kính lọc màu thành tử cung, RGB mỗi màu nhân với sáu phần mười màu thành tử cung, độ sáng theo tả thực. Trước đây lấy thẳng dải màu thành tử cung làm màu da, giống tượng ngọc, tượng đồng; nay nhìn ra là da, màu da, màu núm vú tự định cũng thấy khác biệt, màu da kỳ ảo như lam băng, xanh rêu chỉ nhuốm màu chủ đề chứ không bị đổi thành màu khác. Mô phỏng, Phế thổ vẫn dùng dải màu thành tử cung.
- Sáng tối của bụng bầu từ song thai trở lên đổi thành ellipsoid: vòm tròn trước đây chỉ xét thay đổi trên dưới, chỗ đủ xa đường viền thì mỗi hàng cao bằng nhau, ranh giới sáng tối thành đường thẳng ngang; nay mỗi hàng cũng hạ dần sang hai bên theo bề rộng bụng ở hàng đó, ranh giới là dải cung xiên.

- Có trạm trung chuyển mặc định trả lời bằng streaming (SSE) với yêu cầu không ghi `stream`, tiện ích đọc cả chuỗi `data: {...}` như một bản JSON trọn vẹn nên báo “Unexpected token 'd' … is not valid JSON”. Yêu cầu nối thẳng nay nói rõ `stream: false`; trạm trung chuyển vẫn cứ trả streaming thì ghép streaming lại thành một phản hồi đầy đủ (chữ, suy nghĩ, gọi công cụ gộp theo thứ tự) rồi xử lý như thường.

### Bản lưu

- Lên v18: mỗi nhân vật được bù `profile.display` rỗng (màu da, màu núm vú, cỡ quầng vú, rốn, vết rạn theo mặc định).

### Giới hạn đã biết

- Dáng ngực thả lỏng là biến dạng tính ra từ hình tham chiếu của dáng ngực được nâng, không có hình tham chiếu cơ thể trần từng ô; mức giảm rung khi được đỡ tính chung cả mảng, không phân cột nào áp vào bụng.

## v1.4.2

### Thêm mới

- Chuyển dạ làm tổn thương thai nhi (trừ theo tỷ lệ của giới hạn sức khỏe, trong chuyển dạ không vì vậy mà sẩy, thấp nhất dừng ở 1%):
  - Kẹt vai, song thai khóa nhau, ngôi ngang bị kẹt: thai bị kẹt 2 giờ đầu mỗi giờ −2%, sau đó mỗi giờ −4% (thiếu oxy nặng thêm). Chỉ bật “Chuyển dạ chân thực” mới bị kẹt.
  - Thai xuống kéo quá 2 lần số giờ dự kiến của tộc này thì phần vượt mỗi giờ −1%.
  - Kẹt vai được trợ sinh kéo ra thì một lần −2.5%, 15% để lại tổn thương khi sinh; sinh gấp thì một lần −1.5%, 10% để lại tổn thương. Tổn thương chỉ ghi là do “lúc bị kẹt” hay “sinh gấp” để lại, không ghi bộ vị và triệu chứng: cơ thể 121 tộc mỗi tộc một khác, giao cho mô hình suy theo cấu tạo cơ thể của tộc đó và tình hình chung của lần sinh này (kẹt bao lâu, gấp tới đâu, có trợ sinh không). Số giờ bị kẹt cũng được viết ra, ví dụ “đẻ khó ngôi ngang (kẹt khoảng 3 giờ)”. Tổn thương chỉ để ghi và miêu tả, không vào trị số.
  - Phôi hình đẻ trứng không thiếu oxy, đổi thành ghi “Vỏ trứng tổn thương”; bất định hình thì ảnh hưởng giảm nửa. Sinh phẫu thuật thì không trừ.
  - Khi theo dõi, việc thai này gặp phải viết ở cột `labor` (ví dụ “kẹt vai, Giai đoạn chuyển dạ 2 kéo dài”).
- Con có thêm một bản hồ sơ ra đời: cách sinh (sinh tự nhiên, trợ sinh, sinh phẫu thuật), tuần thai lúc sinh và sinh non / đủ tháng / quá hạn (lấy mốc tuổi thai hữu hiệu của chính nó 259／294 ngày), ra đời thứ mấy (tổng mấy thai), biến chứng, tổn thương khi sinh, sức khỏe lúc sinh. Gia phả và tư liệu con hiện thành “thai thứ 2 (tổng 3 thai), thai 38 tuần đủ tháng, trợ sinh, kẹt vai, tổn thương để lại lúc bị kẹt, sức khỏe lúc sinh 72%”.
- Con có thêm một đoạn nhật ký thai kỳ: ngay lúc sinh ghép các điểm chính trong tóm tắt của lần mang thai này, sự kiện thai nhi liên quan tới thai này và diễn biến sinh nở thành định dạng cố định, sau lượt theo dõi kế tiếp thì bộ tóm tắt ghi chép viết lại thành một đoạn trôi chảy (giới hạn 300 chữ); viết lại thất bại thì giữ định dạng cố định, lần sau gửi lại.
- Con đăng ký thành Tinh phương được: thẻ Tinh phương cũng chọn được “nguồn đăng ký”, chủng tộc, huyết thống, loại phái sinh, thiên phú theo đứa con, hồ sơ con ghi “đã đăng ký thành”. Thể hình, phẩm chất tinh trùng, kiếm theo mô hình đăng ký và biểu mẫu. Xóa hồ sơ Tinh phương này thì “đã đăng ký thành” của con cũng được dọn. Khi đăng ký Noãn phương và Tinh phương, mô hình đều nhận hồ sơ ra đời và nhật ký thai kỳ của con.
- Kỹ năng chia theo “cơ thể phù hợp”: riêng Noãn phương (phải có âm đạo, tử cung, như khai phát tính khí, khai phát tử cung), riêng Tinh phương (phải có dương vật, như khai phát dương vật), dùng chung (còn lại, gồm khai phát ngực và cả nhóm hành vi và khuynh hướng). Xét cơ thể, không xét thân phận: futa (cùng tên cũng là Tinh phương) có được cả hai bên. Thiên phú không phân cơ thể, vì di truyền cách đời.
  - Đồ giám kỹ năng thêm một nhóm mặc định “riêng Tinh phương” (khai phát dương vật), định nghĩa kỹ năng đổi được cơ thể phù hợp.
  - Khi mô hình theo dõi luyện kỹ năng, Noãn phương thuần không luyện được loại riêng Tinh phương; khi đăng ký, kỹ năng không hợp cơ thể bị bỏ qua và có báo.
- Thiên phú ẩn: thiên phú không phân cơ thể, di truyền cách đời, con trai có thể mang thiên phú khai phát tử cung, con gái có thể mang thiên phú khai phát dương vật. Khi cơ thể người đó không có bộ vị tương ứng, lời nhắc giải thích đây là tính ẩn: bản thân không thể hiện ra được, chỉ di truyền cho con; thiên phú loại này của Tinh phương ghi thẳng là “ẩn”.
- Con trưởng thành rồi đăng ký (Noãn phương hoặc Tinh phương): mô hình đăng ký quyết định tuổi theo số năm thật sự đã trôi qua trong truyện, lấy hồ sơ ra đời và nhật ký thai kỳ làm bối cảnh trưởng thành (ví dụ đứa sinh non, sinh khó thì hồi nhỏ yếu hơn; tổn thương khi sinh thì theo cơ thể tộc đó và số năm đã qua mà xét đã lành hay để lại dấu vết), không viết thành bệnh hiện tại; kỹ năng theo cơ thể của chính người đó. Cha mẹ (người mẹ và người cha trong hồ sơ con) dù có mặt hay không đều kèm cho mô hình đăng ký tham khảo: đã đăng ký thì cho chủng tộc, tuổi, mô tả ngoại hình và thiên phú, người cha chưa đăng ký thì cho chủng tộc và thể hình trong hồ sơ con; ngoại hình, thể hình có thể giống cha mẹ, hoàn cảnh gia đình theo thẻ nhân vật, thẻ không viết thì suy hợp lý từ thiết lập của cha mẹ.
- Tinh phương có kỹ năng được: khi đăng ký thì mô hình xét theo thẻ nhân vật (chỉ cho loại dùng chung và riêng Tinh phương), hoặc đặt cấp bằng tay ở trang kỹ năng của đồ giám; Tinh phương có mặt thì gửi vào lời nhắc. Tinh phương không theo dõi nên kỹ năng không tự tăng.
- Đau sinh sản: đau do sinh nở, thai nghén, kinh nguyệt thống nhất thành một mức đau 0–10, khi theo dõi có đau mới gửi, ví dụ “3 (kinh nguyệt)”. Nguồn:
  - Chuyển dạ: theo đau sinh nở hiện có.
  - Hai ngày đầu kỳ kinh: 3, 2.
  - Thai máy: khi cảm nhận được thai máy, lấy lực đạp của thai mạnh nhất quy đổi (thai kỳ cuối khoảng 1), dùng cùng công thức lực với thai máy của đặc tả thân thể mang thai; thai đạp nhau, xô đẩy thì có thêm một cơn đau tức thời.
  - Cơn gò giả: tử cung căng càng lớn càng đau, áp lực càng cao càng thắt: 1 ＋ 0.5 × tổng lượng thai cả lứa (nhiều nhất +2) ＋ 0.5 × tỷ lệ áp lực tử cung, đơn thai Nhân tộc đủ tháng khoảng 1.5, song thai khoảng 2; sau đó mỗi giờ truyện giảm nửa.
  - Đau co tử cung hậu sản: ba phần mười đầu của hồi phục hậu sản, điểm bắt đầu phóng theo lượng thai sinh lần này (đơn thai 2, song thai 2.5, nhiều nhất 3), giảm tuyến tính về 0.
  - Nguồn ngoài chuyển dạ đều cộng cùng bộ hiệu chỉnh cá nhân như đau sinh nở (trọng số một nửa): sinh lực càng thấp, áp lực tinh thần càng cao thì càng đau.
  - Chỉ để miêu tả, không đổi trị số nào.
- Đau chính là sướng: gỡ lỗi nhanh ở trang theo dõi thêm một công tắc. Nhân vật được bật thì trời sinh cảm nhận đau do sinh nở, thai nghén, kinh nguyệt thành khoái cảm: đau vẫn tính như thường, chỉ đổi miêu tả, không tự tăng ham muốn; khác với kỹ năng “khuynh hướng M” (được khoái cảm từ cái đau bị gây ra, từ việc bị chi phối).

### Điều chỉnh

- Hình tham chiếu thai kỳ giữa của đặc tả thân thể mang thai (tấm đơn thai 20 tuần) đổi thành khớp với đường cong sinh trưởng kiểu Nhân tộc của 1.4.1: điểm neo từ bụng bầu 3.2 theo cách tính cũ đổi thành 2.76, đơn thai Nhân tộc 20 tuần vẽ ra đúng tấm đó; từ 1.4.1 tới trước lần này phải khoảng 22～23 tuần mới vẽ tới. Trị số bụng bầu không đổi.
- Thai trong của thai trong thai trên hình tử cung lớn theo kiểu sinh trưởng của chính nó (vừa gắn vào thì rất nhỏ), nhiều nhất vẽ tới sáu phần mười vật chủ; trước đây không phân tuổi thai, luôn vẽ bằng 45% vật chủ. Lượng thai của thai trong vốn đã tính vào bụng bầu theo tộc và kiểu sinh trưởng của chính nó.

### Bản lưu

- Lên v17: con cũ không có hồ sơ ra đời, bù được sức khỏe lúc sinh từ tóm tắt thai kỳ, còn lại coi như không có ghi chép; preset dựng sẵn trong đồ giám kỹ năng cũ được bù cơ thể phù hợp (khai phát tính khí, khai phát tử cung đổi thành riêng Noãn phương, còn lại dùng chung), kỹ năng tự định đều dùng chung.

### Giới hạn đã biết

- Hồ sơ ra đời không có mức hoạt bát của thai máy: hệ thống hiện chưa có dữ liệu sinh lực từng thai.
- Sa tử cung lùi tới phiên bản có hình ảnh âm hộ.

## v1.4.1

### Thêm mới

- Dạng tăng trưởng thai: lượng thai (bụng chứa bao nhiêu) không còn tăng thẳng theo tuổi thai, đổi thành lớn theo dạng tăng trưởng của tộc mà thai thuộc về. Dạng nào đủ tháng cũng to như nhau, nên bụng bầu đủ tháng (đơn thai 7, song thai 8.5, tam thai 10) và cân nặng lúc sinh không đổi, chỉ khác lúc nào lớn nhanh:
  - Kiểu Nhân tộc: thai kỳ đầu gần như không lớn, thai kỳ giữa tăng tốc, thai kỳ cuối lớn vọt.
  - Kiểu chín sớm: lớn nhanh ngay từ đầu, càng về sau càng chậm.
  - Kiểu đều: tốc độ đều.
  - Kiểu chín muộn: dồn vào đoạn cuối hơn cả Nhân tộc.
  - Kiểu trung đoạn: lớn tập trung ở giữa thai kỳ, hai đầu đều chậm.
  - Kiểu hai đoạn: lớn ở đầu và cuối thai kỳ, giữa thai kỳ đình trệ.
- Chủng tộc không ghi thì cho mặc định theo phôi hình: thai sinh kiểu Nhân tộc, noãn sinh kiểu chín sớm, noãn thai sinh và bất định hình kiểu đều, thai chuyển noãn sinh kiểu hai đoạn. Có căn cứ thì chỉ định riêng, ví dụ quả đào lớn theo hai chữ S nên Hoa Căn Uẩn Đào là kiểu hai đoạn; hải cẩu làm tổ muộn nên Selkie là kiểu chín muộn; con non của ngựa, hươu chạm đất là đứng được nên Nhân Mã, Nhân Lộc là kiểu chín muộn; quả thể mọc trong một đêm nên Quái Khuẩn loại là kiểu chín muộn. Sửa được ở trang chủng tộc của Bách khoa.
- Dạng tăng trưởng xét tộc của chính thai: con lai lấy dạng của tộc có tỷ lệ huyết thống lớn nhất; bằng nhau thì theo mẹ, các tộc ngang nhau đều không có trong huyết thống mẹ thì dùng dạng của chính mẹ.
- Dạng tăng trưởng chỉ quản bụng bầu; sự trưởng thành về ma lực, linh hồn thì viết trong đoạn tả ngắn của chủng tộc, để truyện phát huy.
- Trình sửa tham số ở trang chủng tộc của Bách khoa thêm cột “Dạng tăng trưởng thai”, kèm đường cong nhỏ của sáu dạng, bấm tấm nào là chọn dạng đó.
- Thêm 11 tộc, chủng tộc dựng sẵn tổng cộng 121 tộc (thai sinh phi nhân 30, noãn sinh 30, noãn thai sinh 20, thai chuyển noãn sinh 20, bất định hình 20):
  - Thai sinh: Camazotz (hậu duệ thần dơi Maya, nữ dơi thuộc về đây; con non to, phần lượng thai 1.4), Hùng Nhân tộc (biến thân được giữa hình người và gấu lớn nguyên con, mượn chút truyền thuyết gấu khắp nơi; chỉ có tai và đuôi gấu thì vẫn viết Thú Nhĩ tộc-gấu; con non cực nhỏ, phần lượng thai 0.4), Mộng Mô (con mạc nuốt ác mộng, thai kỳ dài).
  - Noãn sinh: Matango (loài giống người từ nấm, Hùng hạch, lưỡng tính, bào tử khiến tộc khác thụ thai mới sinh ra Matango), Lôi Điểu (chim thần Bắc Mỹ, chân thân cấp 7).
  - Noãn thai sinh: Song Sinh Đường Lang (chỉ nhánh cộng sinh với giun lông ngựa, nữ bọ ngựa thường vẫn là Độc Cư Trùng Nhân), Cức Bì tộc (hải sâm, sao biển, nuôi con trong khoang cơ thể).
  - Thai chuyển noãn sinh: Thánh Giáp Trùng (Khepri, bọ tái sinh đẩy vầng mặt trời), Đế Giang (quả cầu lông không mặt, sáu chân hai cánh trong Sơn Hải Kinh).
  - Bất định hình: Hôi Nhân (vô tính, thụ thai tự nhiên cực khó, nhờ cấy ghép mà đẩy kế hoạch lai giống), Nymph (Yêu Tinh suối nước, toàn cái, Thư hạch).
  - Hùng hạch, Thư hạch mỗi loại 15 tộc (Matango, Nymph mỗi bên thêm một). Biểu tượng gia phả là bản đầu.

### Điều chỉnh

- Trang chủng tộc của Bách khoa sắp lại bố cục: trên cùng là biểu tượng gia phả, tên và nhãn phôi hình, dạng tăng trưởng (nhân hình đặc biệt ghi riêng), tiếp theo là đoạn tả ngắn, rồi chia bốn nhóm “chu kỳ và thụ thai”, “thai nghén”, “sinh nở và hồi phục”, “thể hình”, mỗi cột gồm tên cột, trị số gọn và một dòng lời thường. Cột dạng tăng trưởng kèm đường cong lượng thai (nét liền là tộc này, nét đứt là kiểu Nhân tộc). Thiết lập dài của phôi hình đặt ở nhóm cuối. Mỗi nhóm mặc định thu lại, bấm tiêu đề thì mở. Trang loại phái sinh theo cùng kiểu. Lời nhắc chủng tộc gửi cho mô hình không đổi.
- Trong lời nhắc chủng tộc, phần giải thích của cùng một dạng tăng trưởng chỉ ra một lần, từng tộc chỉ viết tên dạng.
- Cài đặt giao tiếp của mô hình quyết định (địa chỉ, API Key, tên mô hình và nút thử) dời sang mục “giao tiếp mô hình quyết định (tùy chọn)” ở trang Hệ thống, sau này chức năng nào dùng mô hình quyết định đều chung nhóm này; phần cài đặt phán định theo dõi lại sau khi sửa ở trang theo dõi chỉ giữ công tắc, ngưỡng và số tầng giữ lại. Giá trị đã điền thì như cũ.
- Gánh nặng năng lượng của mẹ đổi theo tốc độ lớn: đoạn lớn nhanh thì vất vả nhất, tổng gánh nặng cả thai kỳ bằng trước. Mẹ mang kiểu trung đoạn vất vả nhất ở giữa thai kỳ, kiểu hai đoạn thì nhẹ nhàng ở giữa. Phân bổ chăm sóc dinh dưỡng cũng xét tốc độ lớn.
- Quá hạn và diên sản: tốc độ lớn của thai từ lúc đủ tháng hạ mượt xuống thành tăng chậm, gánh nặng cũng hạ theo, không còn tăng mãi theo tốc độ trước đủ tháng.
- Kiểu Nhân tộc đổi thành đường cong S, nên **bụng bầu ở thai kỳ giữa nhỏ hơn trước** (đơn thai Nhân tộc 20 tuần khoảng 2.8, trước khoảng 3.2; 28 tuần khoảng 4.3, trước khoảng 4.6), càng gần đủ tháng càng ít chênh, đủ tháng thì như nhau.
- Phân biệt rõ lượng thai và cân nặng thai: cân nặng thai là khi đủ tháng thai này to hơn thai chuẩn cùng tộc bao nhiêu (1.0 là cỡ đủ tháng lý tưởng của tộc đó, không so giữa các tộc), định lúc thụ tinh, trong thai kỳ không đổi; khác biệt bụng bầu giữa các tộc thì xét lượng thai; lượng thai là hiện trong bụng chứa bao nhiêu, bằng phần lượng theo dạng tăng trưởng × cân nặng thai × bội số phần lượng thai.
- Có cảm nhận được thai máy không, có cơn gò giả không, đổi thành xét lượng thai chứ không xét tuổi thai: đơn thai kiểu Nhân tộc khoảng tuần 18–19 cảm nhận được thai máy (con rạ sớm hơn chút), khoảng từ tuần 20 có cơn gò giả, chủng tộc kiểu chín sớm thì sớm hơn, kiểu chín muộn hoặc con non nhỏ thì muộn hơn. Khi theo dõi gửi thêm một cột “cảm nhận được thai máy”, mô hình viết theo đó. Thai máy của đặc tả thân thể mang thai bắt đầu lúc nào, mạnh bao nhiêu cũng xét lượng thai. Cỡ hình thai trong hình tử cung theo dạng tăng trưởng.
- Quá hạn và diên sản dùng chung một đường cong tăng chậm, thai vẫn lớn như thường.
- Danh sách “thể hình chủng tộc tùy cá thể, bắt buộc điền” trong lời nhắc đăng ký đổi thành tự sinh theo bảng chủng tộc: trước đây viết cứng tên cũ từ trước 1.2.1 (Thực Vật tộc, Chân Khuẩn tộc, Độc Cư Trùng tộc), lại còn sót Quái Trùng loại, Quái Bò Sát loại.
- Tên gốc tiếng Trung của Quái Khuẩn loại đổi chữ “khuẩn” thành chữ “nấm” (chữ “khuẩn” dễ khiến người ta nghĩ tới vi khuẩn), loài giống người từ nấm chuyển sang thuộc Matango; Mi-go vẫn là sinh vật nấm Yuggoth của Cthulhu. Tên cũ vẫn nhận ra.

### Bản lưu

- Lên v16: tên cũ của Quái Khuẩn loại trong bản lưu, hồ sơ Tinh phương và bản chụp tầng được viết lại thành tên mới. Dạng tăng trưởng là thiết lập chủng tộc, không đổi cấu trúc bản lưu.

### Giới hạn đã biết

- Hình điểm ảnh thai nhi của tộc mới tạm dùng hình mặc định theo phôi hình.
- Cơ chế đặc biệt như thai trong thai, phá vỏ trong tử cung, phân nhánh chuyển trứng thì chưa nối vào dạng tăng trưởng.

## v1.4.0

### Thêm mới

- Đặc tả thân thể mang thai: trên cùng thẻ “Mô tả” của trang theo dõi thêm một tấm hình điểm ảnh nhìn nghiêng cơ thể, vẽ thẳng thể hình, ngực, mông, thể trọng và bụng bầu hiện tại của nhân vật.
  - Số đo cơ thể dùng kết quả của 1.3.1, không tính riêng: thể hình là lệch mấy độ lệch chuẩn so với trung bình chủng tộc, ngực mông thể trọng là chuẩn trước thai cộng thay đổi thai kỳ (hoặc hậu sản), bụng bầu theo cỡ bụng 0～15.
  - Bình thường vẽ áo ngực không dây với quần ngắn; tủ đồ đang bật và trên người không có đồ chính (hoặc trạng thái mặc ghi rõ khỏa thân) mới vẽ khỏa thân. Tủ đồ chưa bật hoặc chỉ cởi một phần thì vẽ như có mặc.
  - Nhân vật phi nhân hình không có đặc tả, thể hình đổi sang hiện ở “tổng quan nhân vật”. Mục “đặc tả thân thể mang thai” ở trang cài đặt tắt được, mặc định bật.
  - Nhấn giữ hình (chuột hoặc ngón tay) thì hiện cơ thể trước khi mang thai: trong phạm vi phủ một lớp chấm xiên, đường viền ngoài là nét chấm, thả ra thì thu lại. Từ lúc mang thai tới hồi phục hậu sản mới có.
  - Bên trái có thước đo ghi chiều cao cơ thể, số ở giữa là cấp thể hình. Khung hình chỉ lấy chiều cao có cơ thể, nên nhân vật nhỏ nhắn thì khung thấp hơn.
- Hoạt ảnh của đặc tả, đều đi theo trạng thái của trình theo dõi:
  - Luôn có: hơi thở, nhịp và độ sâu xét sinh lực, ham muốn, đói, buồn ngủ.
  - Còn điều kiện thì lặp lại: thai máy (mỗi thai tự động theo phần lượng, sức khỏe, vị trí theo cao thấp trong hình tử cung; đã vào khung chậu thì không động), cơn gò và rặn khi chuyển dạ, đau co tử cung trong ba phần mười đầu tiến độ hậu sản, ngáp khi buồn ngủ quá đầy và ngủ gật khi quá bùng, vặn vẹo khi buồn bài tiết quá đầy và vết ướt trên quần khi quá bùng, gợn sóng réo khi đói quá đầy, rỉ sữa khi căng sữa quá đầy (có mặc thì là vệt ướt trên áo ngực), khói mùi khi mùi cơ thể quá đầy.
  - Do sự kiện mang tới: cơn gò giả (trong ba phút sau `bsAssistFetalPosition action=tighten` tới vài lần không đều), ngực rung khi đưa vào và khi xuất tinh (khi húc tới miệng cổ tử cung thì thai thấp nhất còn động được bị húc lắc theo từng nhịp, dừng rồi thì đạp trả một cú; kiếm chỉ vào nửa chừng, không vào được hoặc bao to hơn kiếm thì không với tới, thai không bị kinh động), cực khoái (ngực rung ba nhịp, bụng căng lại một lần, khỏa thân mà có tiết sữa, căng sữa quá đầy thì phun sữa), hai thai tương tác (đạp, xô đẩy, nép vào, vị trí hai thai lần lượt có động tĩnh).
  - Hình tử cung chỉ vẽ được 5 thai, trên đặc tả thì thai nào cũng động: từ thai thứ 6 xếp sau lưng 5 thai đầu (lần lượt theo cao thấp của thai 1～5, lùi thêm một đoạn về phía lưng), khi đưa đẩy thì không húc tới.
  - Thai trong của thai trong thai còn được bọc trong vật chủ thì lực không truyền ra được: thai máy của nó trên bụng bầu chỉ thấy vật chủ co nhẹ tại chỗ, lực khoảng bốn phần mười ngày thường của vật chủ. Khi thai trong và vật chủ tương tác, trên bụng cũng chỉ vật chủ động tại chỗ (bị đạp thì co liền hai cái rồi vặn một cái, xô đẩy thì vặn hai lần, nép vào thì vặn nhẹ một lần).
  - Khi co thắt, mặt tối bên hông đẩy rộng ra trước, và dọc mép trên, mép dưới bụng bầu mỗi bên vươn ra một viền tối mỏng dần, ba phần nối liền; trong hồi phục hậu sản bụng bầu thu lại theo tiến độ hậu sản.
  - Công tắc hoạt ảnh dùng chung “hoạt ảnh chờ hình tử cung”; thẻ bị ẩn, hoặc hệ thống đặt giảm hiệu ứng chuyển động thì chỉ vẽ hình tĩnh.
- Hình tử cung vẽ chênh lệch thể hình giữa bao và kiếm:
  - Độ dài âm đạo (bao) vẽ theo tỷ lệ cơ thể của chính nhân vật, cân xứng là 22 điểm ảnh, mỗi cấp chênh thì độ dài nhân khoảng 1.26, kẹp trong 14～32; người cao thì tương đối ngắn, nhỏ nhắn thì tương đối dài, độ lệch bao và giãn do con rạ vẫn cộng. Con rạ giãn thì rộng thêm 1 điểm ảnh. Thai kỳ cuối tử cung chiếm chỗ xuống dưới, phần hình không chứa hết thì rút ngắn, kết toán không bị ảnh hưởng.
  - Độ to và dài của kiếm chia năm đoạn theo chênh lệch “kiếm so với bao”: vừa khớp 9×22, kiếm to thì mỗi đoạn rộng thêm 2 điểm ảnh (to nhất 17×42), bao to thì mỗi đoạn bớt 2 điểm ảnh (mảnh nhất là một cây kim 1×6). Phép thuật xóa chênh lệch thể hình và thể hình biến đổi được thì luôn vẽ cân xứng.
  - Kiếm to: hơi chênh thì khựng ở cửa vào rồi mới vào; rõ ràng không hợp thì căng thành ra ngoài, chia ba đoạn chen vào, húc tới cổ tử cung thì tử cung bị đẩy cao 1 điểm ảnh; cực không cân xứng thì chỉ vào nửa chừng, hai bên hiện vạch chịu ép; thể hình cách biệt thì không vào được, cửa vào bị húc lộn ra ngoài. Thành bị căng thu lại trong 2.5 giây sau khi diễn xong.
  - Bao to: cả thanh kiếm nằm trong hình, gốc kiếm ở lại cửa vào, đầu chỉ tới chỗ mà độ dài của nó với tới; từ rõ ràng không hợp thì lắc trái phải bên trong; từ cực không cân xứng trở lên thì hiện dấu hỏi.
  - Tinh dịch phun ra từ vị trí mũi kiếm thật sự dừng lại. Khi kiếm húc tới cổ tử cung, thai gần cổ tử cung nhất nảy lên một cái.
  - Bên trái hình tử cung có hai thước đo: giữa thước tử cung là dung lượng tinh dịch hiện tại, giữa thước đường sinh là cấp của bao; đang đưa vào thì ghi độ khớp thể hình lần này dưới đường sinh.
- Đặc tả kèm một bản điểm hiệu chỉnh sửa tay (`assets/belly/closeup-patches.json`): sửa mép trước và vị trí núm vú ở thể hình, cúp, cỡ bụng bầu chỉ định, và áp dụng chuyển dần giữa các trạng thái lân cận.

### Điều chỉnh

- Bỏ khu “cơ thể” ở thẻ “Mô tả” của trang theo dõi: vóc dáng, thay đổi thai kỳ và cỡ bụng đổi sang xem đặc tả, thể hình ghi ở thước đo của đặc tả, bao ghi ở thước đo của hình tử cung. Chữ gửi cho mô hình theo dõi và tuyến chính không đổi.
- Sự kiện hình ảnh một lượt chỉ giữ một, trong cùng lượt cái thứ tự thấp không ghi đè cái thứ tự cao: vỡ ối ＞ rách bao, căng nổ ＞ xuất tinh ＞ đưa vào ＞ rụng trứng, thụ tinh, làm tổ… ＞ cực khoái ＞ hai thai tương tác ＞ cơn gò giả. Cực khoái và hai thai tương tác chỉ diễn trên đặc tả; sự kiện hai thai tương tác ghi lại là hai thai nào (thai ra tay và thai bị động), đặc tả diễn theo đó; sự kiện cũ không ghi, hoặc hai thai đó không động được nữa, thì chọn hai thai trong các thai còn động.
- Màu của đặc tả theo chủ đề: Mô phỏng, Phế thổ, Thủy mặc, Kiến tạo là đơn sắc (Thủy mặc có thêm xử lý nét bút); Tu tiên, Kỳ ảo, Cyber Ai Cập, Toàn ảnh, Hơi nước, Cthulhu đổi cơ thể sang sắc thành tử cung của chủ đề đó; iPhone, Anh Đào, Gothic giữ màu da tả thực.
- Hai thai tương tác (`bsAssistFetalPosition action=sibling`) không còn giới hạn ở hai thai liền kề: hai thai bất kỳ trong tử cung đều tương tác được, ví dụ hai đầu khi ba thai xếp thành tam giác. Xô đẩy thì chỉ hai thai áp nhau mới đổi vị trí trái phải, cách thai khác thì không đổi. Trên đặc tả hai thai động ở vị trí của mình, chỗ gồ trượt về phía vị trí thật của bên kia. Thai trong của thai trong thai còn được bọc trong vật chủ trước đây không tương tác được, nay tương tác được với vật chủ của mình, nhưng chỉ với vật chủ, cũng không đổi ngôi của thai nào.
- Hình tử cung của chủ đề Kiến tạo đổi thành đơn sắc: thành tử cung và túi thai từ đỏ đổi thành đen xám, màu đỏ chỉ để cho máu kinh và cảnh báo.

### Bản lưu

- Không lên phiên bản (vẫn là v15). Độ khớp thể hình kết toán khi đưa vào ghi thêm một mức chênh có dấu dương âm, sự kiện hình ảnh ghi thêm thời điểm áp dụng, sự kiện hai thai tương tác ghi thêm là hai thai nào; bản lưu cũ không có các giá trị này thì lần lượt xử lý là cân xứng, theo lượt trước, để đặc tả tự chọn hai thai.

### Giới hạn đã biết

- Dữ liệu đường viền của đặc tả chỉ có dáng ngực được áo ngực nâng, khỏa thân cũng vẽ dáng này, không có dáng ngực trễ.
- Thể hình nằm giữa các hình tham chiếu (nhất là −1.5σ tới 0σ với cúp lớn cộng bụng lớn) là pha trộn ra, đường nét có thể chưa đủ mượt; sửa tay bằng điểm hiệu chỉnh được.
- Bề rộng điện thoại không chứa nổi 2 lần, đặc tả thu cùng tỷ lệ còn khoảng 1.9 lần, độ thô của điểm ảnh sẽ hơi không đều.

## v1.3.1

### Thêm mới

- Phân phối mẹ con: dưỡng chất của mỗi lần mang thai nghiêng cho ai, ảnh hưởng cùng lúc tới sức khỏe thai và vóc dáng mẹ.
  - Khuynh hướng của mẹ (−1 thiên nuôi mẹ～+1 thiên nuôi con) là thể chất cá nhân, khi đăng ký điền theo thẻ nhân vật, không viết thì lấy mẫu ngẫu nhiên. Mỗi thai có mức đòi hỏi riêng: lệch với sức chịu tải của chủng tộc mẹ càng nhiều thì càng vất vả (Nhân tộc mang thai rồng, nữ long nhân mang thai Nhân tộc đều vậy), thai Hùng hạch ×1.25, thai Thư hạch ×0.8. Hai thứ hợp thành phân phối của thai này, không lưu, tính ra ngay lúc cần.
  - Thiên nuôi con thì thai được cộng thêm 40% điểm chăm sóc, nhu cầu bùng thì cơ thể mẹ gánh trước (thai bị trừ ít hơn 40%), mục tiêu hồi quy hằng tuần +8, nhu cầu của mẹ cũng tăng nhanh; thiên nuôi mẹ thì ngược lại. Cùng tộc, khuynh hướng 0 thì hoàn toàn giống 1.3.0. Đơn thai Nhân tộc chỉ nhờ chăm sóc thường: thiên nuôi mẹ đủ tháng khoảng 0.86, thiên nuôi con khoảng 1.17.
  - Mô hình theo dõi và tuyến chính thấy chữ kiểu “cân bằng”, “thiên nuôi mẹ”, “cực độ thiên nuôi con”. Khuynh hướng mẹ, phân phối và khuynh hướng tăng trưởng là trị số ẩn, trang theo dõi không hiện, muốn xem hay sửa thì tới trang Biến số.
- Vóc dáng: tỷ lệ thể trọng, ngực (mỗi 10 là một cúp, 0＝AAA, 40＝C, 100＝I, thai kỳ nhiều nhất tới N), mông, cộng khuynh hướng nở ngực và mông. Luôn điền giá trị tương đương Nhân tộc: bán nhân hình thì theo nửa trên thân người (hoặc lúc hóa hình người), hình thể bất định thì theo dáng giống người ngày thường, phi nhân hình thì chỉ xét béo gầy (không viết cúp và mông).
  - Thay đổi thai kỳ tính ra tức thời: thể trọng tăng theo thai trình, người thiên nuôi mẹ tăng nhiều, thiên nuôi con tăng ít, thiên nuôi con mà chăm kém thì cơ thể mẹ bị vắt gầy; ngực lớn sớm, mông lớn muộn, mỗi thứ theo khuynh hướng của mình, đa thai nhiều nhất gấp đôi; phần tăng giảm thể trọng tràn một phần sang mông và ngực. Đơn thai Nhân tộc đủ tháng, chăm sóc thường: thể trọng khoảng +8, ngực khoảng +1.6 cúp, mông khoảng +8. Giả thai chỉ lớn tới mức thai kỳ đầu, kỳ hồi quy của hồi quy vào thai thì không lớn.
  - Sau sinh, sẩy thai, phá thai, ngực 25%, mông 40%, thể trọng 30% ở lại thành chuẩn mới, còn lại lui đi trong hồi phục hậu sản.
  - Cho mô hình thì chỉ gửi chữ (ví dụ “cân đối, cúp F (lớn hơn trước thai khoảng 3 cúp), mông đầy đặn”), không lộ trị số; quy tắc ghi rõ cỡ ngực không liên quan lượng sữa. Trên cùng thẻ “Mô tả” của trang theo dõi thêm khu “cơ thể”: thể hình và bao (dời từ Tổng quan sang), vóc dáng (thai kỳ thì dòng hai của cùng ô viết thay đổi, ví dụ “ngực +3 cúp, thể trọng +8, mông +11”, dừng chuột thì xem trước thai), cỡ bụng bầu (15 là đầy ô, vượt 10 thì ghi chú quần áo thường không bao nổi); có bụng bầu mà đang mặc đồ thì khu “trang phục” kèm thước bốn chiều về độ vừa của quần áo (trang tủ đồ vẫn có như cũ).
  - Khối gập “vóc dáng và bao” của trang Đăng ký có sáu thanh kéo “tự tay chỉ định” (độ lệch bao cũng gom vào đây), đánh dấu thì đè lên mô hình; ngoài ra có “chỉ bù vóc dáng”, nhân vật đã đăng ký thì xét lại mấy mục này theo thẻ nhân vật, dữ liệu khác không động. “Công cụ gỡ lỗi” của trang Biến số thêm khu “vóc dáng”, chỉnh thẳng được chuẩn trước thai, khuynh hướng và độ lệch bao. “Nhân vật này dùng biến tốc thai kỳ” gom vào khối gập “biến tốc thai kỳ”.
- Công cụ mới `bsGrowBody`: ghi thay đổi lâu dài của vóc dáng và thể chất (dậy thì cao lên, béo ra hay gầy đi, rèn luyện nhiều năm, hồi phục sau sinh nở). Noãn phương đổi được cấp sinh lực và áp lực tinh thần, thể trọng, ngực, mông, thể hình, thành công thì ghi một mục nhận thức trải nghiệm “thay đổi vóc dáng”; Tinh phương đã lập hồ sơ (`male`) đổi được thể hình, độ lệch kiếm và phẩm chất tinh trùng trong hồ sơ (lớn tuổi thì kém đi, điều dưỡng thì tốt lên), thể hình của futa vẫn nằm ở phần Noãn phương. Phải lớn thêm ít nhất 1 tuổi kể từ lần đổi trước mới có hiệu lực, sau đó lúc nào ghi cũng được; biên độ do mô hình xét theo chủng tộc và tuổi, chỉ kẹp trong phạm vi của trường.
- Cơn gò giả: `action=tighten` của `bsAssistFetalPosition`, dùng khi truyện viết bụng từng cơn thắt lại. Có hiệu lực từ tuần 20 tới diên sản, chỉ ghi một sự kiện hình ảnh để dành cho đặc tả thân thể mang thai của 1.4.0 (hình tử cung đã co theo áp lực tử cung, không diễn thêm); không đẩy chuyển dạ, không đổi áp lực tử cung và sức khỏe.
- Độ vừa của quần áo thêm hai hiệu chỉnh, đều chỉ đổi phần dư của quần áo: cùng một bụng bầu, người cao, rắn chắc, đẫy đà, ngực lớn thì che chắn mất tác dụng muộn hơn, người gầy nhỏ, con rạ thì sớm hơn, trước đủ tháng thì ai cũng không giấu được; ngực lớn lên trong thai kỳ làm giảm nâng đỡ.

### Điều chỉnh

- Chăm sóc trước sinh đổi thành sáu bậc: Tận tâm an thai 80, Chu đáo 60, Thường 50, Chưa nhận ra 45, Bỏ bê 35, Hành hạ thai 20 (mục tiêu hồi quy hằng tuần). Chưa đặt thì coi là “Chưa nhận ra”: còn chưa biết mang thai, sống như ngày thường; mục nhận thức lúc nhân vật biết hoặc tin mình có thai phải kèm chăm sóc, không có gì đặc biệt thì cho Thường. Đơn thai Nhân tộc đủ tháng chỉ nhờ chăm sóc: an thai khoảng 1.78, chưa nhận ra 0.91, hành hạ 0.56. Chỉ hành hạ thai thì không làm thai chạm đáy, phải thêm tổn thương trong ống kính hoặc để nhu cầu tới bùng; không có mặt thì vẫn không kết toán. Mô hình theo dõi luôn thấy bậc chăm sóc.
- Áp lực đồ bầu đổi tên thành “cỡ bụng bầu”, trở thành số đo cơ thể: tủ đồ tắt cũng tính, cũng gửi cho mô hình theo dõi (`pregnant.bellySize`), phần dư của quần áo đổi thành trừ đi nó. Thước bốn chiều đổi tên “độ vừa của quần áo”, mức đầy theo giới hạn của bộ đồ này (thường 10, mặc đồ bầu đặc chế thì 15), vạch của mỗi chiều vẽ đúng lượng nó phải căng ra (che chắn nhân thêm hệ số lộ bụng, nâng đỡ cộng thêm phần ngực lớn lên), không còn bốn thước chung một vạch.
- Nhận ra mình đang sinh thì giao cho nhận thức: quy tắc ghi rõ chuyển dạ là kết quả của hệ thống, không đồng nghĩa nhân vật biết mình đang sinh, và cho tham khảo để xét (con rạ, con so, Giai đoạn chuyển dạ 2, sinh gấp); khi nhận ra thì ghi một mục nhận thức, tới lúc sinh ra vẫn chưa nhận ra thì vẫn kết toán như thường. Lời nhắc chuyển dạ sắp bắt đầu đổi thành “nhân vật chưa chắc đã ý thức được”.
- Cấp sinh lực 3, 5 đổi tên thành “thể nhược dễ mệt”, “khỏe mạnh dư sức”, trị số và hiệu quả không đổi.
- “Hải Yêu” đổi tên thành “Scylla” (giới thiệu vốn là Scylla), tránh trùng tên với Siren; bản lưu cũ, hồ sơ Tinh phương và bản chụp tầng tự đổi sang tên mới, mô hình viết “Hải Yêu” cũng khớp với Scylla. Thể thái của Xúc Tu Quái, Hoạt Thể Khải Giáp, Mi-go đổi từ “tùy ý” thành “phi nhân hình”.
- Tuổi của Tinh phương tăng theo thời gian truyện, trước đây luôn dừng ở số tuổi lúc lập hồ sơ.

### Bản lưu

- Bản lưu tự lên v15, không cần mở lại cuộc trò chuyện: Noãn phương sẵn có được bù vóc dáng (thể trọng 50, ngực 40, mông 50), khuynh hướng mẹ và khuynh hướng tăng trưởng lấy mẫu cố định theo tên (tệp chính và bản chụp tầng giống nhau), điểm neo vóc dáng điền tuổi hiện tại (hồ sơ Tinh phương cũng được bù); thai kỳ đang diễn ra mà chưa đặt chăm sóc trước sinh thì bù Thường. Muốn điền lại vóc dáng theo thẻ nhân vật thì dùng “chỉ bù vóc dáng” ở trang Đăng ký.

## v1.3.0

### Thêm mới

- Sức khỏe thai nhi, thay cho sức cung dưỡng về 0 mỗi tuần.
  - Mỗi thai một thước sức khỏe, giới hạn 100. Lúc thụ tinh ＝ 50 × phẩm chất tinh trùng^0.25 × hệ số thời điểm thụ thai × biến dị bẩm sinh, kẹp trong 35～70, luôn khởi đầu từ mức ổn định. Phẩm chất tinh trùng lấy bản chụp lúc xuất tinh; hệ số thời điểm thụ thai là kỳ nghỉ tình 0.8, kỳ kinh nguyệt 0.875, nang noãn 0.95, rụng trứng 1, hoàng thể 1.05. Phân tách cùng trứng thì sao chép thước, thể khảm thì lấy trung bình hai bên.
  - Sức khỏe tới từ chăm sóc nhu cầu và sự kiện thai nhi. Chăm sóc nhu cầu vẫn tính điểm như cũ (xử lý từ “cao” về “không” thì cộng, để tới “bùng” thì trừ), khi đổi ra sức khỏe thì phần cộng × 0.18, phần trừ × 0.9, rồi nhân tốc độ thai, nên chủng tộc có thai kỳ dài ngắn khác nhau vẫn cho hiệu quả như nhau ở mỗi tuần thai. Phần trừ khi dừng ở “bùng” nhiều nhất tính 7 ngày trong một lần đẩy: nhảy dài tức là ngoài ống kính vẫn sinh hoạt bình thường, muốn viết thành thiếu chăm sóc thì đẩy từng đoạn.
  - Kết toán theo tuần thai, một lần đẩy vượt mấy tuần thì kết toán mấy lần, mọi chủng tộc cùng một thước. Mỗi lần kết toán thì quy đổi cân nặng thai theo sức khỏe trước (một nửa thì theo đường cong chuẩn, đầy và chạm đáy lần lượt là mỗi tuần ±0.03), rồi kéo hai phần mười về mục tiêu chăm sóc trước sinh, nên không ai chăm cũng không ai bỏ bê thì trở về ổn định, nhảy một lần mấy tháng không bị đói chết.
  - Chạm đáy: khi kết toán mà sức khỏe ≤ 10 thì cảnh báo trước, lời nhắc theo dõi ghi rõ hậu quả; sau cảnh báo ít nhất qua thêm một ngày lịch, kết toán vẫn chạm đáy mới gián đoạn. Đầu và giữa thai kỳ thì đơn thai sẩy, đa thai chỉ tiêu biến thai đó (thai mà nhân vật chưa biết thì chỉ viết thành đau âm ỉ bụng dưới, ra máu ít), từ thai kỳ cuối thì sinh non. Miễn sẩy thai, diên sản và trong chuyển dạ thì không gián đoạn, sức khỏe dừng ở 1%.
  - Sức chịu: phần trừ do bỏ bê và sự kiện tổn thương nhân “thể chất mẹ × độ ngoan cường của thai”, phần cộng chăm sóc thì không nhân, tổng kẹp trong 0.2～2.5. Thể chất xét cấp sinh lực (cấp 7 ×0.5 tới cấp 1 ×1.5); độ ngoan cường xét phẩm chất tinh trùng lúc thụ thai (phẩm chất^−0.5, kẹp trong 0.5～1.5), sức chịu sinh sản của tộc thai nhi (sức chịu^−0.3, kẹp trong 0.6～1.4) và nhân hình (Hùng hạch phát sinh ×0.75, Thư hạch phát sinh ×1.33, thai khảm có cả hai thì coi là thường). Mẹ cấp 7 mang thai phẩm chất 4 thì hoàn toàn không xử lý nhu cầu cũng không chạm đáy; cấp 1 với phẩm chất 0.25 thì hai tuần là chạm đáy. Lệch rõ thì mô hình thấy thai đó “ngoan cường” hoặc “mong manh”, nhưng mức tổn thương luôn xét theo bản thân sự kiện, sức chịu do hệ thống quy đổi. Khác biệt của từng tộc với thứ đặc biệt (Ải Nhân vẫn uống thả cửa, Ma tộc gặp nước thánh) thì giao mô hình xét có ghi không, ghi nặng bao nhiêu.
  - Mô phỏng đơn thai Nhân tộc bằng động cơ thật: nhu cầu vừa tới “cao” là xử lý thì cân nặng đủ tháng khoảng 1.20; để tới “đầy” mới xử lý khoảng 0.8; hoàn toàn không xử lý thì khoảng tuần thai thứ 4 chạm đáy.
  - Mô hình chỉ thấy thang chữ của từng thai: cường tráng, ổn định, suy nhược, nguy cấp. Dưới hình thu nhỏ của thẻ thai nhi ở trang theo dõi có thanh sức khỏe nhỏ, trị số, các phần của sức chịu và chăm sóc trước sinh nằm trong gợi ý chuột.
- Chăm sóc trước sinh: sau khi nhân vật biết mình mang thai thì nhìn chung dưỡng thai thế nào, chia ba bậc Chu đáo, Thường, Bỏ bê, mô hình đặt bằng cách kèm `prenatalCare` vào ghi chép nhận thức theo truyện, thái độ đổi thì đặt lại. Nó quyết định mỗi tuần kéo về đâu: Chu đáo 60, Thường 50, Bỏ bê 35, nên ngoài ống kính nhảy một lần rất lâu cũng nuôi theo đó. Chỉ nhờ chăm sóc thì cân nặng đủ tháng của đơn thai Nhân tộc khoảng 1.19, 1, 0.77, đẩy từng ngày hay nhảy một lần đều cùng kết quả. Tác dụng riêng của nó không làm thai chạm đáy; chưa biết mang thai thì coi là Thường, thai kỳ kết thúc thì dọn.
- Công cụ mới `bsFetalEvent`, thay cho `bsMaternalFetalInteraction`: mỗi lần ghi một việc ảnh hưởng tới thai.
  - Loại quyết định chiều, mô hình chỉ cho mức độ (nhẹ, rõ rệt, nghiêm trọng). Thân thiết có mẹ con gần gũi, mẹ con xa cách; tổn thương có chất độc hại, chấn thương bụng, quá sức, bệnh, lời nguyền, khác; chăm sóc có thuốc an thai hoặc đồ bổ, khám chữa, nghỉ dưỡng, chúc phúc, khác.
  - Sức khỏe: nhẹ 3, rõ rệt 8, nghiêm trọng 18; thân thiết 0.5, 1, 2, trong diên sản thì gấp đôi. Chất độc, bệnh, lời nguyền ở thai kỳ đầu ×1.5, thai kỳ cuối ×0.7; ngoại thương, quá sức ở thai kỳ đầu ×0.7, thai kỳ cuối và trong chuyển dạ ×1.3, còn cộng áp lực tử cung. Thai được bọc của thai trong thai thì giảm nửa.
  - Chỉ định được thai thứ mấy; bỏ trống thì tổn thương và chăm sóc tác dụng lên mọi thai đã làm tổ, thân thiết tác dụng lên một thai ngẫu nhiên. Nhân vật không biết mình mang thai cũng vẫn kết toán.
  - Chống cày bằng sổ theo ngày truyện: cùng ngày, cùng thai, cùng loại chỉ kết toán một lần, thân thiết và chăm sóc giảm dần trong 7 ngày, mỗi thai mỗi ngày thân thiết nhiều nhất ±2, chăm sóc nhiều nhất +10, tổn thương thì không giảm dần. Thân thiết từ 0 tới đỉnh mất ít nhất 25 ngày.
- Chồng ghi chép: sự kiện thai nhi và ghi chép nhận thức đều có giới hạn lưu và cửa sổ gửi, lời nhắc của thai kỳ dài không dài mãi ra.
  - Sự kiện thai nhi ghi vào hồ sơ thai kỳ, mỗi thai kỳ mặc định lưu nhiều nhất 30 mục; ghi chép nhận thức mỗi chu kỳ mặc định nhiều nhất 40 mục. Vượt thì mục cũ nhất, chưa ghim được gộp vào tóm tắt, sự kiện trong 7 ngày gần nhất thì không gộp. Mô hình theo dõi mỗi lượt chỉ nhận vài mục gần nhất (sự kiện 5, nhận thức 8), mục đã ghim và một dòng tóm tắt; tuyến chính không nhận sự kiện thai nhi.
  - Khi gộp vào tóm tắt, theo dõi xong thì gửi thêm một yêu cầu để sắp các mục bị gộp thành điểm chính: sự kiện thì viết kết luận khám, dặn dò của thầy thuốc, chúc phúc và lời nguyền, thương bệnh chưa lành; nhận thức thì viết theo cách nhân vật hiểu là hiện đang tin điều gì, sai cũng không đính chính. Điểm chính gửi cho mô hình theo dõi cùng tóm tắt.
  - Nhận thức quan trọng (xác nhận hoặc phủ nhận mang thai, biết số thai, giới tính, cha của thai, ngày dự sinh, chẩn đoán và dặn dò, lật lại niềm tin trước đó) và sự kiện lớn ghim được (`pin`), lượt nào cũng gửi.
  - Thai kỳ kết thúc thì dọn chồng sự kiện, trên người con giữ tóm tắt thai kỳ (số lần bị tổn thương và được chăm sóc, việc nặng nhất, sức khỏe lúc ra đời), xem được ở chi tiết gia phả và trang Đăng ký.
  - Thẻ thai kỳ và thẻ Tâm trạng của trang theo dõi mỗi nơi có một trục thời gian. Nút đổi hình theo loại, có chú giải, không dựa vào màu: sự kiện thai nhi là tổn thương ▲, chăm sóc ●, gần gũi ◆, xa cách ◇; ghi chép nhận thức là cảm nhận ●, phỏng đoán (vòng nét đứt), được báo □, xét nghiệm ■, khám ◆, trải nghiệm ◇. Mục đã ghim đánh ★, mục bị chống cày chặn thì nhạt đi, phần đã gộp hiện một dòng “Trước đó…” cùng điểm chính ở phía trên. Mục đang mở và vị trí cuộn được giữ sau khi trang theo dõi vẽ lại.
  - “Chuẩn mực sinh sản của thế giới” ở Bách khoa chỉnh được năm số mục: hai giới hạn lưu, hai số mục gửi mỗi lượt và giới hạn ghim, gắn vào thẻ được. Số mục gửi chỉ ảnh hưởng mô hình lượt này thấy bao nhiêu, hiệu quả và chống cày vẫn tính theo ghi chép đầy đủ.
- Gian lận Tinh phương “Bảo hộ thai nhi”: bật rồi thì khi Tinh phương này có mặt (mẹ cũng có mặt), sức khỏe thai của người đó mỗi giờ hồi 2%, tới mức ổn định thì thôi, không làm thai to hơn; thai khảm có một người cha có mặt là tính. Mô hình theo dõi thấy thai đó “được cha có mặt che chở”, tổn thương vẫn ghi như thường.
- Trạng thái cuộc trò chuyện đi theo tệp trò chuyện: lưu thêm một bản trong metadata của tệp, gồm mọi bản chụp. Xuất rồi nhập lại, đổi tên, tách nhánh rồi mở ra thì nối lại đúng nhân vật và tiến độ cũ, quay lui như thường. SillyTavern còn dùng bản mới hơn được lưu từ máy khác; TauriTavern và Luker bình thường vẫn lấy bản lưu cạnh cuộc trò chuyện làm chuẩn, cuộc trò chuyện nhập vào không đọc được bản lưu bên cạnh thì mới nối lại từ tệp trò chuyện.
- Kho nhân vật toàn cục: “Lưu vào kho nhân vật” của Noãn phương và Tinh phương ở trang theo dõi lưu dữ liệu nền (chủng tộc, thể hình, thể chất, phẩm chất tinh trùng, độ lệch kiếm, công tắc gian lận, thiên phú, mô tả ngoại hình ổn định) vào toàn cục; cuộc trò chuyện khác mang vào ở trang Đăng ký, không phải đăng ký lại. Tiến độ như mang thai, kinh kỳ, lượng trữ thì không mang; Noãn phương và Tinh phương cùng tên lưu trong cùng một mục, tinh hay noãn đều có thể là chính người dùng.

### Điều chỉnh

- Thay đổi sáu chiều tâm lý đổi sang gắn trên ghi chép nhận thức, bỏ `bsUpdatePsychology`: `cognition` của `bsRecordExperience` kèm `psychology`, mỗi trục cho mức độ (nhẹ 2, rõ rệt 5, nghiêm trọng 10 điểm), chỉ động được ba trục của phía hiện tại, cùng một trục trong cùng một ngày truyện chỉ tính một lần. Mỗi thay đổi đều kèm một mục nhận thức ghi rõ nguyên nhân, không còn lượt nào cũng tiện tay chỉnh chút ít. Ghi chép nhận thức thêm một cách “trải nghiệm” (`experience`), ghi tâm cảnh không chỉ về mang thai: chủ động hay bị ép trong chuyện chăn gối, thấy con người khác, lời người yêu, bóng ma mất con; làm chủ, dục vọng, tự chủ ở phía kinh nguyệt đa phần do nó dẫn dắt; thẻ nhận thức ở trang theo dõi hiện “Tâm lý: chấp nhận +5”. Thời điểm làm mới không đổi: vào thai kỳ (kể cả giả thai) thì suy lại phía thai kỳ, hồi phục hậu sản thì tạm dừng, trở lại kỳ kinh nguyệt thì suy lại phía chưa mang thai.
- “Tiếp nhận và kết nối” của tâm lý phía thai kỳ đổi thành “độ chấp nhận”: chỉ xét nhân vật có muốn lần mang thai này không, chia kiên quyết kháng cự, kháng cự, do dự, chấp nhận, đón nhận mong chờ, toàn tâm đón nhận. Tình cảm với thai nhi thì giao cho độ thân thiết với thai, không còn lẫn vào nhau.
- Công tắc gian lận của Tinh phương (khóa phẩm chất, bảo hộ thai nhi) dời sang trang Biến số: chọn Tinh phương đó, chuyển tới thẻ “công cụ gỡ lỗi”, cùng kiểu nút với công tắc miễn nhiễm của Noãn phương. Đăng ký lại vẫn giữ công tắc cũ.
- Hai thai trong bụng đạp nhau, xô đẩy, nép vào nhau đổi sang do `bsAssistFetalPosition` (`action=sibling`) xử lý: chỉ định được thai ra tay và thai bị động (`fetusIndex`, `otherFetusIndex`), `interaction` là `kick`, `shove`, `cuddle`. Chỉ đổi ngôi thai, mỗi giờ truyện một lần, không chiếm hạn mức sự kiện thai nhi.
- Thời điểm thụ thai và biến dị bẩm sinh dời từ cân nặng ban đầu sang sức khỏe ban đầu của thai; cân nặng ban đầu chỉ xét giới tính và thể hình, chênh lệch to nhỏ lớn dần theo sức khỏe trong thai kỳ. Phần dự đoán đời sau của máy tính đổi thành liệt kê khoảng cân nặng ban đầu và sức khỏe ban đầu.
- Giao diện: gợi ý chuột luôn dùng phối màu của chủ đề, không còn khung trắng của trình duyệt; khi chạm, chạm vào phần tử không phải nút cũng hiện. Nhật ký ở trang theo dõi đổi sang bố cục sổ nhật ký: ngày làm tiêu đề, có số trang, nội dung giữ phân đoạn gốc, dòng đầu thụt vào, giãn dòng rộng hơn.
- Quy tắc viết và chữ lời nhắc gửi cho mô hình gom về `scripts/prompts/rules.js`, phần giải thích công cụ gom về `scripts/prompts/tool_definitions.js`, tiện rà soát. Đo bằng cùng một tình huống mang thai, yêu cầu theo dõi nhiều hơn 1.2.4 khoảng 2.1k token, phần thêm là giải thích cố định, kênh có bộ nhớ đệm tiền tố thì đa phần trúng; thai kỳ kéo dài thì vì ghi chép có giới hạn nên yêu cầu theo dõi ngang 1.2.4, phần tiêm vào tuyến chính ít hơn khoảng 2.3k.

### Sửa lỗi

- Trong cùng lượt theo dõi, khi lời nhắc sự kiện bị công cụ sau viết đè hoặc bị đẩy thời gian xóa mất thì cuối lượt sẽ bù cái xảy ra trước lên đầu, ví dụ một thai tiêu biến rồi lại hiện nhắc áp lực tử cung thì tuyến chính thấy cả hai việc. Lời nhắc cố ý dọn (đẻ khó đã gỡ) thì không bù.
- Khi hai thẻ trình duyệt mở cùng một cuộc trò chuyện, thẻ để không sẽ lấy bản sao cũ đè lên kết quả theo dõi của thẻ kia; nay trường tạm ghi trong lúc chờ chính văn ổn định không tính là sửa đổi, và trước khi bắt đầu mỗi lượt theo dõi cũng đọc lại trạng thái mới hơn trước.
- Khi đăng ký mà mô hình không cho giới tính thai, đứa con sinh ra mãi là “không rõ”; đổi thành bù theo tỷ lệ giới tính của chủng tộc thai, mấy thai cùng trứng thì dùng chung một kết quả.

### Bản lưu

- Bản lưu tự lên v14, không cần mở lại cuộc trò chuyện: sức khỏe của thai sẵn có ＝ 50 ＋ quy đổi từ bể cung dưỡng cũ, chồng sự kiện bắt đầu từ trống; `bonding` của tâm lý phía thai kỳ đổi tên thành `acceptance`, trị số, giải thích và giải thích giai đoạn riêng của nhân vật thì bê sang; bỏ trường hồi chiêu của công cụ tương tác mẹ con và công cụ tâm lý. Bản chụp tầng cũng chuyển theo.

## v1.2.4

### Thêm mới

- Chủng tộc mới “Dăng Ma” (noãn thai sinh, tộc dựng sẵn thứ 110): quyến thuộc của chúa ruồi Beelzebub, nữ ruồi nhỏ nhắn mắt kép, cánh mỏng, ma lực mạnh, bay được tốc độ cao. Sinh sản phỏng theo ruồi tsetse: mỗi lần chỉ mang một ấu thể, trứng nở trong tử cung rồi được tuyến sữa trong tử cung tiết ra nuôi, lúc lâm bồn sinh ấu trùng nặng gần bằng mẹ, chạm đất là bò được. Vì vậy không rụng trứng thêm, không có noãn kèm, không phân tách cùng trứng, bội số phần lượng thai 1.5 (đơn thai bụng đã to), độ khó sinh nở 3; tốc độ thai 5 (khoảng 56 ngày), hồi phục hậu sản nhanh, sớm mang thai lại được. Thể hình 3 (nhỏ nhắn). Tên phồn thể của “Dăng Ma” cũng nhận ra; gia phả có biểu tượng riêng (chúa ruồi đội vương miện).
- Chọn một trong bốn định dạng trả lời (shuiyue-cmyk, #18), thay cho ô đánh dấu “đầu ra định dạng” trước đây, lưu cùng nhóm cấu hình API. Mặc định “đầu ra định dạng”, giống bản cũ; thiết lập bản cũ đã tắt đầu ra định dạng thì tự đổi thành “tin nhắn trò chuyện gốc”.
  - **Tin nhắn trò chuyện gốc**: mô hình xuất JSON trong chính văn, yêu cầu không mang tham số thêm, kênh nào cũng dùng được.
  - **Đầu ra định dạng**: yêu cầu kèm `response_format` (định dạng Responses viết thành `text.format`). Kênh trả 400 thì chỉ bỏ tham số này rồi gửi lại trước; thành công thì trong phiên làm việc này mô hình đó không mang nó nữa, khỏi mỗi lần phí một yêu cầu. Yêu cầu theo dõi của mô hình họ DeepSeek kèm thêm một đoạn giải thích cấu trúc đầu ra. Claude Messages, Gemini Interactions không có tham số tương ứng, gửi theo tin nhắn trò chuyện gốc.
  - **Gọi công cụ, lùi về tin nhắn gốc**, **gọi công cụ, lùi về đầu ra định dạng**: theo dõi đổi sang dùng gọi công cụ gốc, cả bốn định dạng API đều áp dụng, danh sách kiểm từng nhân vật cũng nộp bằng một công cụ; chuẩn bị trang phục và mặc đồ ban đầu mỗi thứ dùng một công cụ nộp để giao trọn kết quả. Hai lựa chọn chỉ khác ở chỗ yêu cầu không dùng công cụ (các phép suy đăng ký, nhật ký, kỹ năng, sinh sản, Tinh phương, và khi tự lùi) dùng định dạng nào. Khi phía trên không nhận `tools`, theo dõi chưa nộp đủ danh sách kiểm, không dùng công cụ mà cũng không trả JSON, hoặc có tham số công cụ không đọc được, thì trong cùng lượt đổi sang gửi một yêu cầu không mang công cụ; hai trường hợp đầu được nhớ trong phiên làm việc này để không thử nữa, ghi riêng theo “endpoint + định dạng API + mô hình”. Yêu cầu mang định nghĩa công cụ trông giống tác tử lập trình, trạm công ích cấm dùng cho lập trình thì xin đừng chọn.
- Bể hỗn hợp tích phân sự kiện thử nghiệm (licy18, #15), **mặc định tắt, bật theo từng nhân vật**: ở trang Biến số đầy đủ chọn Noãn phương rồi bấm “bật bể hỗn hợp thử nghiệm”, chỉ tính từ lúc đó về sau, không rút bù quá khứ, không rút lại thai đã có; nhân vật khác vẫn dùng chế độ mặc định. Muốn về chế độ mặc định thì khôi phục bản chụp hoặc bản sao lưu trước khi bật. Đây là lựa chọn của mô hình trò chơi, không phải dự đoán y học.
  - Tinh dịch trong cùng một tử cung dùng chung một bể: lượng, phẩm chất và bản chụp bên cha của mỗi lần tiếp xúc lưu riêng, dùng chung mức mất tự nhiên, nên ghi thêm một lần tiếp xúc không làm mất thêm một phần; bể đầy rồi thì phần mới vào đẩy phần cũ ra theo cách “trộn đều, chảy ra lượng tương đương”.
  - Thụ tinh đổi thành tích phân rủi ro liên tục: mỗi trứng lập một ngưỡng cố định một lần, thời khắc liên tục mà rủi ro tích lũy vượt ngưỡng mới là điểm thụ tinh, bên cha được chọn theo rủi ro tức thời của các nguồn ở thời khắc đó. Với cùng sự kiện sinh sản, chia thời gian đẩy thế nào, lưu giữa chừng rồi mở lại, thì thời khắc thụ tinh, bên cha và đặc điểm đóng băng lúc thụ tinh đều giống nhau.
  - Hạn của giai đoạn, giai đoạn kế, số vòng trong mùa và kỳ nghỉ tình 0 ngày dùng chung một bộ quy tắc với chế độ mặc định; rụng trứng do kích thích trong kỳ nghỉ tình, chờ làm tổ vẫn như cũ.
  - Làm sạch tinh dịch thì lượng của các lần tiếp xúc cũng về 0 và điểm neo tích phân hết hiệu lực, làm sạch xong đẩy thời gian không hiện ra phần sót hay thụ tinh mới; phôi đã có và liên hệ bên cha thì giữ lại.
  - Tỷ lệ thụ thai 24 giờ ở trang theo dõi là phép xem trước tĩnh với “trứng hiện đang có”, không gồm rụng trứng, đổi giai đoạn hay hành động mới trong tương lai. Các hệ thống khác như chuyển hóa, sinh nở vẫn kết toán theo đợt, không cam kết toàn bộ trạng thái nhân vật giống hệt nhau khi chia thời gian tùy ý.

- Cỡ của kiếm và bao: độ khớp thể hình khi đưa vào đổi thành kiếm so với bao, không còn chỉ so thể hình hai người.
  - Kiếm ＝ thể hình Tinh phương ＋ độ lệch kiếm. Độ lệch −2～+2, bước 0.5, lưu trong hồ sơ Tinh phương (futa cũng lưu ở phần Tinh phương), thể hiện “người nhỏ kiếm lớn”; biến thân thành trạng thái biến hóa thì kiếm phóng thu theo thể hình. Mô hình đăng ký điền theo thẻ nhân vật, thẻ Tinh phương cũng chỉ định tay được. Đối tượng một lần thì là 0.
  - Bao ＝ trung bình chủng tộc ＋ 0.25 ×（cá thể − trung bình chủng tộc）＋ độ lệch bao ＋ giãn do con rạ. Độ dài bao chỉ tương quan yếu với chiều cao: chiều cao ±2 độ lệch chuẩn của Nhân tộc chỉ làm bao chênh ±0.2 cấp, người 1.8 mét có thể nông hơn người 1.5 mét; giữa các chủng tộc thì vẫn phóng thu theo thể hình chủng tộc.
  - Độ lệch bao `base.sheathOffset`: −1～+1, bước 0.25, là độ sâu thật sự dễ chịu. Tử cung ngả sau, cổ tử cung thấp, thẻ nhân vật viết “rất nông”, “húc một cái là tới đáy” đều viết thành số âm, viết rõ là rất sâu thì viết số dương; thẻ không viết thì là 0, không đoán theo vóc dáng.
  - Thể hình ở Tổng quan Noãn phương của trang theo dõi đổi thành một dòng “thể hình / bao” (ví dụ “cấp 4 (người thường) · bao hơi nông”), trang riêng Tinh phương đổi thành một dòng “thể hình / kiếm” (“· kiếm cân xứng”, “· kiếm hơi lớn”), giá trị tính và độ lệch nằm trong gợi ý chuột. Cho mô hình thì luôn là chữ: trạng thái Noãn phương gửi `sheath` (hơi nông, rất nông, hơi sâu, rất sâu, vừa phải thì không gửi), Tinh phương gửi `sword`, tin tương hợp viết “bao hơi nông”, “kiếm hơi lớn”, không viết số độ lệch. Số đọc của thanh kéo ở trang Đăng ký cũng kèm chữ như vậy.
  - Trang Đăng ký có thanh kéo “tự tay chỉ định độ lệch bao”, phẩm chất tinh trùng và độ lệch kiếm của thẻ Tinh phương cũng đổi thành thanh kéo; không đánh dấu thì giao cho mô hình.
- Chu kỳ Tinh phương: phẩm chất tinh trùng ghi lúc xuất tinh đổi thành “phẩm chất hiện tại” ＝ phẩm chất hồ sơ × mùa × chu kỳ tinh lực × lượng trữ × cấm dục, kẹp trong 0.25～4.
  - Lượng trữ: mỗi lần xuất tinh (đeo bao cũng tính) trừ 40%, hồi theo bán rã (Nhân tộc 12 giờ, nhân bội số kinh kỳ của chủng tộc); vừa xuất liên tiếp thì phẩm chất giảm rõ, nghỉ một ngày thì về bình thường. Lượng trữ chỉ ảnh hưởng phẩm chất, không giảm lượng tinh dịch, lời nhắc sẽ viết lượng trữ để mô hình viết lượng nhỏ hơn theo truyện.
  - Cấm dục: quá 7 ngày không xuất thì mỗi ngày −1%, thấp nhất 0.85.
  - Mùa sinh sản: chủng tộc có nghỉ tình thì Tinh phương có đồng hồ mùa riêng, ngoài mùa sinh sản phẩm chất ×0.6 (không về 0), hai bên ranh giới mỗi bên chuyển tiếp 1.5 ngày. Nhân tộc và chủng tộc không nghỉ tình thì không bị ảnh hưởng. Mùa sinh sản của futa đọc theo chu kỳ phần Noãn phương.
  - Chu kỳ tinh lực: Tinh phương nào cũng có, một vòng khoảng 74 ngày × bội số kinh kỳ, điểm bắt đầu so le theo tên (có mùa thì theo điểm bắt đầu mùa của cùng tộc). Hình dạng theo loại phái sinh: không có loại phái sinh thì lên xuống mượt, đỉnh ×1.1, đáy ÷1.1; Tự Liệt (kỳ mẫn cảm ABO) bình thường đi ngang, mỗi vòng khoảng 3 ngày vọt lên ×2; Thú Hóa (kỳ phát tình) mỗi vòng khoảng 5 ngày vọt lên ×1.5; Thần Kỳ, Bất Tử, Cơ giới, Khí Linh không có chu kỳ tinh lực, phẩm chất không đổi; loại phái sinh còn lại như mặc định. “Chỉnh tham số” của loại phái sinh ở Bách khoa ghi đè được biên độ chu kỳ tinh lực, số ngày đỉnh và “đoạn tả ngắn chu kỳ tinh lực”, cũng gắn vào thẻ được, ví dụ thẻ viết lính gác / dẫn đường, Dom／Sub thì đổi biên độ của Tự Liệt thành 0. Lên tới đỉnh thì dòng tóm tắt viết đoạn tả ngắn của loại phái sinh đó (Tự Liệt “đang trong kỳ mẫn cảm: tin tức tố nồng đậm mất kiểm soát…”, Thú Hóa “đang trong kỳ phát tình…”), đoạn tả ngắn để trống thì viết “đang ở đỉnh tinh lực, tinh dịch đặc và nhiều”; dao động nhỏ ngày thường thì không viết.
  - Đối tượng một lần (không có hồ sơ Tinh phương) phẩm chất vẫn là 1.
  - Công tắc gian lận: thẻ Tinh phương đánh dấu được “phẩm chất không bị chu kỳ sinh sản và lượng trữ ảnh hưởng”, phẩm chất hiện tại luôn bằng phẩm chất hồ sơ, bỏ qua mùa sinh sản, chu kỳ tinh lực, lượng trữ và cấm dục, xuất tinh cũng không trừ lượng trữ; bản thân phẩm chất thì sửa ở trang Biến số. Chỉ người dùng bật được, mô hình không tự xét.
  - Phân cấp phẩm chất trong dòng tóm tắt Tinh phương (`virility`) chỉ viết tinh lực và sức sinh sản trời sinh, còn `condition` viết trạng thái lúc này, ví dụ “vừa xuất không lâu, lượng trữ thấp, tinh dịch loãng và ít hơn ngày thường”, “đang trong mùa sinh sản”, “ngoài mùa sinh sản, tinh lực yếu hơn”; lời nhắc theo dõi yêu cầu lượng trữ thấp thì `amount` lần này ít hơn thường (thấp khoảng 70%, rất thấp khoảng một nửa). Tinh dịch lúc này loãng hay đặc, nhiều hay ít chỉ xét `condition`, hai bên không còn cảnh một bên nói đặc một bên nói loãng. Phân cấp không còn ám chỉ cỡ dương vật (đó là độ lệch kiếm, lời nhắc gửi riêng `sword`: hơi lớn, to lớn, hơi nhỏ, ngắn nhỏ).
  - Trang riêng Tinh phương ở trang theo dõi: dòng “phẩm chất tinh trùng” viết chữ phân cấp (loãng, hơi yếu, thường, dồi dào, cực thịnh), hiện tại khác cấp với hồ sơ thì viết “thường, hiện tại hơi yếu”, con số và các phần nằm trong gợi ý chuột, phía dưới có khối “chu kỳ và lượng trữ”, tiêu đề ghi mùa sinh sản, ngoài mùa sinh sản hay quanh năm: mùa sinh sản là trục thời gian cả mùa (đoạn đặc là mùa sinh sản, sọc chéo là nghỉ tình, vạch dọc là hiện tại, viết thêm mấy ngày nữa kết thúc hoặc trở lại mùa), chu kỳ tinh lực vẽ thành sóng theo hình dạng của loại phái sinh, chấm tròn là hiện tại (loại mượt viết hơi cao, ổn định, hơi thấp và ngày thứ mấy; loại đỉnh nhọn viết “khoảng N ngày nữa tới đỉnh”, “đang ở đỉnh”; không có chu kỳ tinh lực thì viết “không có chu kỳ tinh lực · không đổi”), lượng trữ là mười ô, chưa đầy thì ghi “loãng dần · phẩm chất −20%”.
  - “Chuẩn mực sinh sản của thế giới” ở Bách khoa chỉnh được bán rã hồi phục lượng trữ và tỷ lệ hao mỗi lần, cũng gắn vào thẻ được.
  - Cột “tính khí” trong quy tắc mô tả mặc định của Tinh phương đổi thành viết hình dạng, màu, đặc trưng và trạng thái cương, cỡ thì viết cảm quan theo phân cấp kiếm, không viết số; thiết lập còn là mặc định cũ, chưa sửa thì tự thay bằng bản mới.
- Căn chu kỳ cùng tộc: khi đăng ký chủng tộc có nghỉ tình mà đã có nhân vật đăng ký cùng huyết thống chính, còn trong chu kỳ kinh nguyệt (lấy người đăng ký sớm nhất, đang mang thai hoặc hồi phục hậu sản thì bỏ qua), nhân vật mới căn “có đang nghỉ tình không, vòng thứ mấy của mùa” theo tỷ lệ mà người kia đã đi trong một mùa; trong vòng này đang ở kỳ nào, ngày thứ mấy thì vẫn ngẫu nhiên riêng, ngày rụng trứng không đều tăm tắp. Bội số khác nhau cũng căn theo tỷ lệ. Huyết thống chính là thành phần có tỷ lệ lớn nhất, mục con gộp vào loại mẹ (Thú Nhĩ tộc-mèo theo Thú Nhĩ tộc-thỏ). Đồng hồ mùa khi lập hồ sơ Tinh phương cũng căn theo quy tắc này. Chỉ căn một lần lúc đăng ký, sau đó mỗi người tự trôi; Nhân tộc và chủng tộc không nghỉ tình thì không căn.

### Điều chỉnh

- Độc Cư Trùng Nhân đổi thành noãn sinh: các loài nó bao gồm là ngài, bọ ngựa và ong ký sinh gửi trứng vào vật chủ, trong tự nhiên đều đẻ trứng, nhất quán với Quần Cư Trùng Nhân. Chỉ ảnh hưởng thụ thai về sau, thai đã mang giữ phôi hình cũ, không cần chuyển đổi. Chủng tộc dựng sẵn nay là thai sinh 28 (gồm Nhân tộc), noãn sinh 28, noãn thai sinh, thai chuyển noãn sinh, bất định hình mỗi loại 18.
- Nhân vật có thể hình cá thể lệch khỏi trung bình chủng tộc thì trị số bao kéo lại gần trung bình (hệ số 0.25), độ khớp thể hình của nhân vật cũ có thể khác 1.2.3; độ lệch đều là 0, cá thể bằng trung bình thì kết quả không đổi.
- Bản lưu lên v12: hồ sơ Tinh phương được bù độ lệch kiếm 0 và lượng trữ đầy, điểm bắt đầu mùa căn theo Noãn phương cùng tộc đã đăng ký, không có thì do tên quyết định; độ lệch bao của nhân vật là 0. Không tính lại chu kỳ và tương hợp của nhân vật cũ nào.

### Sửa lỗi

- Tính sai tỷ lệ dị chủng của rụng trứng do kích thích trong kỳ nghỉ tình (licy18, #15): khi Tinh phương cùng tên để lại tinh dịch của chủng tộc khác nhau ở các thời điểm khác nhau, phép tổng hợp tính nhầm tỷ lệ thành 0% hoặc 100%. Nay chế độ mặc định và bể hỗn hợp đều tính theo nguồn riêng của từng lần tiếp xúc, tinh dịch đã mất hoạt tính nhưng còn trong cơ thể vẫn chiếm phần, không tham gia thụ tinh.
- Giai đoạn ban đầu khi đăng ký không rút theo chủng tộc: từ 1.2.3, đăng ký phải rơi vào kỳ nghỉ tình theo tỷ lệ nghỉ tình trong một mùa (Thiên Sứ hơn 80%), nhưng giai đoạn trong trạng thái mặc định đã được rút sẵn theo Nhân tộc và đăng ký dùng luôn, nên không bao giờ rơi vào kỳ nghỉ tình. Nay đăng ký lần đầu thì rút lại theo chủng tộc của chính nhân vật; đăng ký lại nhân vật đã có thì vẫn dùng giai đoạn cũ.

## v1.2.3

### Thêm mới

- Kỳ nghỉ tình của kinh nguyệt: sau kỳ kinh nguyệt, trước giai đoạn nang noãn của vòng sau có thêm “kỳ nghỉ tình”, số ngày là trường chủng tộc mới “số ngày nghỉ tình” (Nhân tộc và đa số chủng tộc là 0, bỏ qua luôn). Trong kỳ này không rụng trứng tự nhiên; tinh dịch vẫn suy giảm. Danh sách chọn giai đoạn ở trang theo dõi, hình tử cung, lời nhắc theo dõi và `bsSetMenstrualPhases` đều nhận giai đoạn này.
- Rụng trứng do kích thích trong kỳ nghỉ tình: tử cung bị rót đầy (hình tử cung hiện đầy) và ít nhất tám phần mười là tinh dịch dị chủng thì cực khoái làm rụng trứng theo quy tắc thường, người vẫn ở lại kỳ nghỉ tình, trứng rụng ra hết hạn theo lịch. Tinh dịch cùng tộc nhiều mấy cũng không kích hoạt; loại phái sinh ([Huyết Tộc]Tinh Linh) và mục con tính là cùng tộc, con lai tính một phần dị chủng theo mức trùng huyết thống. Thai thụ theo cách này có hệ số cân nặng ban đầu 0.6, yếu hơn thụ thai trong kỳ kinh nguyệt (0.75).
- Số vòng mỗi mùa: một trường chủng tộc mới khác, là số vòng chu kỳ chạy liên tiếp trong mùa sinh sản trước khi vào kỳ nghỉ tình (Nhân tộc là 1). Ngựa, hươu, mèo, chim phát tình nhiều lần trong mùa, cáo và hải cẩu một năm chỉ một lần thì là 1.
- Hai trường này đều ghi đè được ở Bách khoa, gắn vào thẻ được, con lai tính trọng số theo huyết thống.
- Cạnh tiêu đề “giai đoạn” ở trang theo dõi ghi vòng thứ mấy của mùa, hết vòng này có vào kỳ nghỉ tình không (ví dụ “vòng 3／8”, “sau đó nghỉ tình”); danh sách chọn giai đoạn thụ tinh của máy tính thêm kỳ nghỉ tình.
- Giai đoạn ban đầu khi đăng ký rút theo tỷ lệ thời gian thật của chủng tộc: Thiên Sứ hơn 80% của năm ở kỳ nghỉ tình thì khi đăng ký cũng đa phần rơi vào đó; chủng tộc nhiều vòng trong mùa thì rút luôn đã chạy mấy vòng của mùa này. Chủng tộc không có kỳ nghỉ tình thì như cũ.

### Điều chỉnh

- Bội số kinh kỳ đổi thành chỉ quản chu kỳ hoạt động (nang noãn, rụng trứng, hoàng thể, kinh nguyệt). Trước đây bội số kéo dài cả bốn kỳ, cửa sổ thụ thai của Thiên Sứ, Ác Ma dài tới 26 ngày, hành kinh hai tháng. Nay “lâu lắm mới có một cơ hội” đổi sang thể hiện bằng nghỉ tình, rà soát toàn diện trị số chủng tộc, tổng cộng 56 tộc:
  - Sinh sản theo mùa, một năm một lần: Yêu Hồ 1＋nghỉ tình 337 ngày, Hóa Ly 0.75＋344, Liêm Dữu 0.75＋344, Selkie 1＋337, Giao Nhân 1＋337, Xà Nhân 1＋337, Quy tộc 2→1＋337, Hoa Căn Uẩn Đào 1.5→1＋337.
  - Hệ thú nương: thú nương trong tác phẩm kỳ ảo gần như đều có kỳ phát tình, lấy số đông của các nguyên mẫu thường gặp (mèo, chó, cáo, sói, thỏ), một năm hai mùa phát tình: liên tiếp 3 vòng rồi nghỉ tình 120 ngày, bội số giữ trị số cũ. Thú Nhĩ tộc, Minotaur, Satyr mỗi vòng 21 ngày (khoảng nửa năm một mùa); Nguyệt Thố mỗi vòng 14 ngày, một mùa khoảng 162 ngày, vẫn là tộc mắn nhất trong số đó.
  - Sinh sản theo mùa, nhiều vòng trong mùa (bội số／số vòng／nghỉ tình): Tinh Linh 3→1.25／2／295 (lễ hội mùa xuân, một năm một mùa hai cơ hội), Giáp Xác tộc 3→1／3／281 (mùa sinh sản của tôm cua), Yêu Tinh 3→1／3／281 (mùa hoa), Nhân Mã 0.75／8／197, Độc Giác Thú và Thiên Mã 0.75／4／281, Nhân Lộc 0.65／6／257, Miêu Hựu 0.75／12／113, Điểu tộc và Thiên Cẩu 1／4／253, Siren 1／3／281 (chim biển đẻ trứng bên vách đá, tiếng hát chính là mùa tìm bạn), Alraune 1／3／281, Tích Dịch Nhân 0.75／4／281, Ngư Nhân 1／3／281, Vinh Nguyên tộc 1／3／281, Oa tộc 0.5／6／281, Hải Mã tộc 0.5／10／225, Nhung Trùng tộc 1／3／281; Địa Ngục Khuyển 0.75＋161 (một năm hai lần).
  - Sống lâu ít con, hiếm trong thần thoại (tổng độ dài không đổi, phần dư chuyển thành nghỉ tình): Thiên Sứ, Ác Ma 13→1.5＋322; Tây Phương Long, Đông Phương Long 4→1.5＋70; Sư Thứu 3.5→1.25＋63; Drow, Sphinx, Không Kình, Bảo Thạch Nhân, Vũ Xà 3→1.25＋49; Cự Nhân, Dullahan, Ma tộc, Hydra, Shoggoth, Đoạt Tâm Ma, Nhãn Ma 2→1.25＋21; Kỳ Lân, Phượng Hoàng, Bạch Trạch 1.75→1.25＋14; Mi-go, Thâm Tiềm Giả, Tinh Kiển tộc, Đăng Thần, Medusa 1.5→1.25＋7.
- Số ngày trước làm tổ và độ lệch sản khoa chỉ xét chu kỳ hoạt động, tuổi thai lúc làm tổ của Thiên Sứ từ khoảng 71 ngày về khoảng 23 ngày; chủng tộc có tốc độ thai rất nhanh thì vẫn do đường cong bão hòa của 1.2.1 ép trong thai kỳ đầu.
- Hình tử cung trong kỳ nghỉ tình: buồng trứng hai bên nhỏ hơn một vòng, lõi trong không phát sáng, ham muốn cao mấy cũng chỉ hơi ửng đỏ, cho biết thời gian này không rụng trứng; thành tử cung và nội mạc đổi sang tông nâu ngả xám, nhìn là phân biệt được với hồng sáng của giai đoạn nang noãn. Khi bị tinh dịch dị chủng rót đầy gây rụng trứng thì vẫn phát đặc tả rụng trứng.
- Giới hạn áp lực trang phục thai kỳ nới từ 10 lên 15: thang chia không đổi (đủ tháng đơn thai 7, song thai 8.5, tam thai 10), 10 vẫn là cực hạn của quần áo, vượt 10 là “bùng thước”, năm thai đủ tháng khoảng 13, quá hạn thì căng thêm tới 15 là hết. Thước tủ đồ lấy 10 làm đầy, bùng thước thì vạch ghim ở tận cùng bên phải và hiện huy hiệu bùng thước; lời nhắc theo dõi giải thích bùng thước nghĩa là bụng đã to tới mức quần áo hoàn toàn không bao nổi. Hồi phục hậu sản và hồi quy vào thai vẫn lấy 10 làm đỉnh.
- Đồ bầu đặc chế: quần áo đánh dấu được là “đặc chế” (đai đỡ bụng, vải co giãn phép thuật…), chọn khi thêm hoặc sửa ở trang tủ đồ, mô hình tạo quần áo mới cũng đánh dấu được. Quần áo thường bốn chiều cao nhất 10, không đè được bùng thước; đang mặc bất kỳ món đặc chế nào thì giới hạn nới lên 15, đồ chính và phụ kiện chồng đủ cao thì đè được. Danh sách quần áo ghi “đặc chế”.
- Phần noãn kèm chiếm trong bụng thu nhỏ theo chủng tộc: trước đây mỗi quả luôn 0.15 thai, Oa tộc đủ tháng một lứa 35 quả thì thêm hơn 5 phần thai, áp lực đồ bầu bùng ngay. Nay phần mỗi quả＝0.15 ÷ (1 ＋ số trứng điển hình ÷ 8), xét tộc của chính thai (con lai tính trọng số theo huyết thống): Siren khoảng 0.13, Tích Dịch Nhân 0.10, Arachne 0.06, Giáp Xác tộc khoảng 0.04, Oa tộc khoảng 0.03, một lứa điển hình tổng cộng thêm 0.13～1 phần thai. Áp dụng cùng lúc cho áp lực đồ bầu, tích áp lực tử cung đủ tháng và dung lượng tử cung.
- Bụng bầu của chủng tộc đẻ theo lứa nhỏ hơn: Bách khoa thêm “bội số phần lượng thai”, phần mỗi thai chiếm trong bụng nhân với nó, cân nặng thai không động tới. Để trống thì tự suy theo cỡ một lứa: (1 ＋ rụng trứng thêm ÷ 2) × (1 ＋ tỷ lệ cùng trứng) × √(1 ＋ noãn kèm điển hình ÷ 8) càng lớn thì mỗi con càng nhỏ (lấy căn, tổng cả lứa vẫn lớn hơn đơn thai). Nguyệt Thố khoảng 0.68 (tứ thai đủ tháng từ 4 phần giảm còn khoảng 2.7), Thú Nhĩ tộc khoảng 0.74, Arachne khoảng 0.49, Oa tộc khoảng 0.44; độ mắn không cao hơn Nhân tộc thì là 1. Số chủng tộc mà một lứa điển hình đủ tháng đã bùng thước giảm từ 24 xuống 11 tộc, đều là loại nhiều trứng. Điền số thì ghi đè, con lai tính trọng số theo huyết thống; lời nhắc chủng tộc viết ra “con non một lứa nhỏ, bụng bầu nhỏ hơn Nhân tộc cùng số thai”.
- Danh mục, tư liệu chủng tộc và trình biên tập Bách khoa viết ra nghỉ tình: ví dụ “độ dài kinh kỳ khoảng 21 ngày; mùa sinh sản liên tiếp khoảng 8 vòng (khoảng 168 ngày), sau đó nghỉ tình khoảng 197 ngày, khoảng 365 ngày một mùa”.
- Bản lưu lên v11: nhân vật đã đăng ký thuộc các chủng tộc trên, bội số kinh kỳ còn là trị số dựng sẵn cũ thì đổi sang bội số, số ngày nghỉ tình và số vòng mỗi mùa mới, số ngày đã qua của kỳ đang ở giữa thì phóng thu cùng tỷ lệ; bội số đã sửa ở Bách khoa hoặc sửa tay thì không động. Đã ghi đè bội số kinh kỳ của các chủng tộc này trong Bách khoa thì ghi đè vẫn có hiệu lực, số ngày nghỉ tình và số vòng thì dùng trị số dựng sẵn mới, có cần chỉnh hay không xin tự kiểm tra.
- Kỳ nghỉ tình không căn theo mùa trong truyện: nghỉ tình tính từ chu kỳ của chính nhân vật, không có “mùa xuân” theo lịch.

### Sửa lỗi

- Không kết nối được API thì thông báo lỗi có mã trạng thái để xem: khi đi qua proxy SillyTavern trước, proxy trả lỗi (401, 403, 404, 5xx) rồi mới đổi sang trình duyệt nối thẳng, thì nối thẳng đa phần bị CORS chặn thành “Failed to fetch”, trước đây chỉ báo mỗi câu này, mã trạng thái và nội dung lỗi của phía trên mà proxy lấy được (ví dụ sai Key, sai mô hình hoặc địa chỉ) thì mất; nay lấy mã trạng thái và nội dung của proxy làm chuẩn mà báo cùng. Khi hoàn toàn không có phản hồi thì cũng giải thích “không có mã trạng thái HTTP” nghĩa là yêu cầu chưa tới nơi hoặc bị chặn ở trình duyệt, và liệt kê nguyên nhân thường gặp cùng máy chủ đang nối.
- Triệu chứng “nới dung lượng” của căng sữa gửi cho mô hình theo dõi vốn mô tả là “ngực trở nên nặng và đầy”, dễ bị viết thành ngực to ra; đổi thành lượng sữa trữ trong bầu vú tăng, phải căng đầy hơn mới cần giải tỏa, cỡ ngực không đổi (ngực to không đồng nghĩa nhiều sữa).
- Thụ tinh và thải tinh không còn đổi kết quả vì số mục ghi hay số lần gọi (licy18, #16):
  - Cùng một lượng tinh dịch của cùng một Tinh phương, ghi một mục hay tách thành nhiều mục thì tỷ lệ thụ thai, trọng số bên cha đều như nhau. Trước đây tách hai mục thì tỷ lệ lại thấp hơn (22.88% thành 18.20%).
  - Tỷ lệ thụ thai 24 giờ ở trang theo dõi và phép phán chính thức đọc cùng một nguồn; phẩm chất, bản chụp di truyền và “vạn tộc tương dung” của từng lần xuất tinh đều tính theo ghi chép riêng, phần bị tránh thai khẩn cấp chặn vẫn chiếm lượng, vẫn mất đi và thải ra, chỉ là không tham gia thụ tinh.
  - Khi nhiều Tinh phương cùng có trong cơ thể, cơ hội thụ thai của từng người đổi thành cộng lại rồi chặn trần, không còn nhân với nhau, nên tổng tỷ lệ thụ thai tăng nhẹ (ví dụ 40＋20 từ khoảng 34.8% thành 37.8%); chỉ có một Tinh phương thì như trước.
  - `bsDrainSperm` đổi thành tính liên tục: tách thành nhiều lần gọi và gộp một lần cho cùng kết quả, không còn làm tròn từng mục, cũng không chặn trần lượng thải mỗi lần; phẩm chất cao vẫn khó thải hơn.
- Nút “phát lại” của hình tử cung bấm không phản ứng: khi hệ thống bật “giảm hiệu ứng chuyển động”, đặc tả bỏ qua cả lúc người dùng bấm phát lại. WebView2 của TauriTavern đi theo thiết lập “hiệu ứng hoạt ảnh” của Windows, người tắt không ít. Nay chỉ phần tự phát của sự kiện mới bỏ qua theo tùy chọn này, bấm phát lại thì luôn phát. (Bố Tạp báo lỗi)

## v1.2.2

### Thêm mới

- Mở rộng lên 109 tộc (Nhân tộc cộng 108 phi nhân), năm phôi hình cân bằng thành thai sinh 27 (không tính Nhân tộc)＝noãn sinh 27, noãn thai sinh＝thai chuyển noãn sinh＝bất định hình＝18, Hùng hạch, Thư hạch mỗi loại 14:
  - Thai sinh: Liệp Cẩu tộc (xã hội mẫu hệ, giống cái sinh qua dương vật giả, độ khó sinh nở cao nhất trong thai sinh; Thư hạch), Selkie (phi nhân hải cẩu, cởi bộ da hải cẩu thì hóa ra chân người; mỗi lứa một con), Nhân Lộc (đối chiếu với Nhân Mã: nghiêng về nữ, dễ sinh, thai kỳ ngắn, hay có song thai).
  - Noãn sinh: Đoạt Tâm Ma (thụ thai tự nhiên cực khó, sinh sôi nhờ cấy nòng nọc vào vật chủ; lưỡng tính, Hùng hạch).
  - Noãn thai sinh: Nhung Trùng tộc (trùng nương mềm mại, dáng ngoài như sên trên cạn, phi nhân thân mềm trên cạn như sên trần thuộc về đây).
  - Thai chuyển noãn sinh: Vũ Xà (thần rắn có lông có cánh), Dạ (yêu thú ghép của Nhật Bản, chủ thể là khỉ).
  - Bất định hình: Khuẩn Độc tộc (nhân hóa vi khuẩn, virus, tăng sinh bằng phân chia, tỷ lệ cùng trứng cao; vô tính).
- Gia phả vẽ mỗi tộc một biểu tượng cho 8 chủng tộc mới.
- Chủng tộc tự định: trang chủng tộc của Bách khoa thêm khối “chủng tộc tự định”. Nhập tên, chọn một chủng tộc sẵn có làm mẫu (sao chép mọi trị số), chọn một chủng tộc dựng sẵn để mượn biểu tượng gia phả, là thêm được chủng tộc ngoài danh mục (ví dụ Pokémon), sau đó trong danh mục, bảng pha, đăng ký, theo dõi, máy tính và gia phả đều coi là chủng tộc chính thức, các trường hoàn toàn giống chủng tộc dựng sẵn, loài cụ thể thì vẫn viết mục con (Pokémon-Pikachu).
  - Lưu ở phạm vi chỉnh sửa chọn phía trên: toàn cục thì cuộc trò chuyện nào cũng có, của thẻ nhân vật thì chỉ có hiệu lực ở thẻ đó và xuất theo thẻ, tác giả thẻ đóng gói được cả bộ chủng tộc của thế giới quan vào thẻ.
  - Tên không được trùng chủng tộc dựng sẵn, tên cũ, loại phái sinh, cũng không được chứa ký hiệu dùng cho mục con, con lai và phái sinh (`-`, `x`, `×`, `[]`, `%`, `/`, khoảng trắng), nhiều nhất 12 chữ.
  - Danh mục đã tự chọn đánh dấu thì chủng tộc mới tự được đánh dấu; chủng tộc tự định xếp cuối nhóm phôi hình, hình thai nhi theo hình mặc định của phôi hình.
  - Chọn chủng tộc tự định thì xuất được thành một đoạn JSON (đồng thời sao chép vào bộ nhớ tạm), dán vào ô của người khác là nhập được.
  - Trước khi xóa sẽ nói rõ trong cuộc trò chuyện này có mấy nhân vật, thai nhi, con hoặc Tinh phương dùng tới nó; xóa xong thì chúng giữ tên chủng tộc, nhưng trở lại thành ngoài danh mục.

### Điều chỉnh

- Shoggoth từ thai chuyển noãn sinh đổi thành noãn sinh, cùng nhóm với Thâm Tiềm Giả, Byakhee, Mi-go; đổi thành loại đơn thai (không còn phân tách cùng trứng, không rụng trứng thêm do cực khoái và không có noãn kèm), đoạn tả ngắn bổ sung “thường hóa thành hầu gái hình người”. Thai đã mang thì đi hết theo phôi hình cũ.
- Đoạn tả ngắn của Xúc Tu Quái, Hải Quát Du tộc, Slime bổ sung phần phân biệt với Đoạt Tâm Ma, Nhung Trùng tộc, Khuẩn Độc tộc.
- Đoạn tả ngắn của Orc bổ sung “オーク đầu heo trong tác phẩm Nhật Bản cũng thuộc loại này (Orc-heo)”.
- Dưới mỗi cột của trình sửa tham số Bách khoa thêm giải thích bằng lời thường (ảnh hưởng gì, càng lớn thì sao, Nhân tộc là bao nhiêu), và quy đổi ngay trị số hiện tại: ví dụ tốc độ thai 0.8 hiện “đủ tháng khoảng 350 ngày”, hệ số hồi phục hậu sản 2.5 hiện khoảng mấy ngày sau sinh, sức chịu tải và độ khó sinh nở hiện mức gánh nặng và đẻ khó, đổi số thì đổi theo. Giải thích trước đây viết trong chữ gợi ý của ô nhập, đã điền số thì hoàn toàn không thấy.
- Rà soát tham số chủng tộc, sửa trị số mâu thuẫn với thiết lập:
  - Tốc độ thai của Slime 0.5 → 3 (khoảng 93 ngày), hợp với thiết lập phân chia vô tính, chiến lược sinh sản đa dạng; tốc độ thai của Shoggoth 0.3 → 1, vẫn chậm hơn Slime.
  - Tỷ lệ cùng trứng của Orc 50% → 20%; tỷ lệ giới tính của Tích Dịch Nhân từ lưỡng tính đổi thành 50.
  - Hệ số hồi phục hậu sản của Đại Thú tộc 6 → 0.25 (nhanh nhất cả bảng): ấu thể sinh ra rất sớm, chuyển vào túi ấp, mẹ sớm mang thai lại được.
  - Hệ số hồi phục của Yêu Tinh 3.8 → 1.3, Nhân Ngư 5 → 2.5, thống nhất theo công thức.
  - Vũ Xà chỉnh theo thần thoại: mẹ nuốt ngọc mà thành thai nên dễ thụ thai (độ khó thụ tinh 1), chết vì đẻ khó nên độ khó sinh nở 4.5, song sinh với thần sao Hôm nên tỷ lệ cùng trứng 40%, thai kỳ khoảng một chu kỳ giao hội của sao Kim (tốc độ thai 0.5).
  - Nhung Trùng tộc chỉnh theo giun nhung: một lứa nhiều con (rụng trứng do cực khoái 2), cái nhiều đực ít (tỷ lệ giới tính 30), dễ thụ tinh hơn (0.8); vẫn giữ thai kỳ chín muộn hơn một năm.
  - Đoạn tả ngắn của Mộng Ma đổi cho khớp di truyền Thư hạch: con sinh với tộc khác theo tộc mẹ, chỉ Mộng Ma nữ cực hiếm trong tộc mới sinh ra Mộng Ma.
- Xuất tinh dùng tiếp hình thái lúc đưa vào: khi giao hợp bằng trạng thái biến hóa (chân thân của rồng, Nhân Ngư hóa ra chân người…), cỡ bao và dung lượng hiện tại của tử cung Noãn phương lúc xuất tinh tính theo thể hình biến hóa, trở về thường trạng thì phần không chứa nổi chảy ra ở lần đẩy thời gian sau. Ghi chép tinh dịch và cân nặng thai lúc thụ thai vẫn theo thể hình thường trạng.

### Sửa lỗi

- Phần ghi đè chủng tộc gắn vào thẻ nhân vật làm mất các thiết lập thể hình “biến đổi được”, “tùy cá thể”, không có trạng thái biến hóa và không có độ lệch chuẩn (giá trị null và chuỗi bị lọc bỏ), lưu vào thẻ rồi đọc lại thì thành trị số dựng sẵn; nay giữ lại như thường.

## v1.2.1

### Thêm mới

- Chủng tộc mở rộng từ 81 lên 101 tộc (Nhân tộc cộng 100 phi nhân), chủng tộc mới chen vào nhóm cũ theo phôi hình, danh mục, bảng pha và Bách khoa xếp theo thứ tự này:
  - Thai sinh: Satyr (á nhân hệ dê cừu, từ satyr chân dê tới cừu nương sừng cuộn), Cự Ma (yêu ăn thịt người, sơn quái đều thuộc loại này, Hùng hạch), Liêm Dữu, Hóa Ly (cùng là thú tộc nhuốm yêu với Yêu Hồ, Miêu Hựu).
  - Noãn sinh: Kê Xà tộc (Hùng hạch), Siren (toàn cái, Thư hạch, hóa ra chân người được), Alraune (thiếu nữ trong hoa, lưỡng tính, Thư hạch), Quái Trùng loại, Sa Trùng tộc (thân trên hình người thò ra từ miệng trùng khổng lồ, lưỡng tính, Hùng hạch), Quái Bò Sát loại, Mi-go (sinh vật nấm hệ Cthulhu, giới tính bất định). Quái Trùng loại, Quái Bò Sát loại cùng Quái Thú loại, Quái Điểu loại, Quái Ngư loại là bộ động vật hoàn chỉnh cho tình huống dị chủng: Hùng hạch, thể hình tùy cá thể, phi nhân hình, một lứa nhiều trứng.
  - Noãn thai sinh: Giao Nhân (á nhân biển hệ cá mập, cá đuối, có noãn dinh dưỡng đi kèm), Lô Nha (rệp nương bốn tay toàn cái, Thư hạch, xem phần cấy thai bên dưới), Vinh Nguyên tộc (mục con Salamander, kỳ giông sáu sừng).
  - Thai chuyển noãn sinh: Sphinx, Địa Ngục Khuyển, Thiên Mã (huyễn thú bậc trên, đổi giữa dạng người và dạng hoàn chỉnh).
  - Bất định hình: Ma Tượng, Tiểu Nhân Bình Thí Nghiệm (vô tính; độ khó thụ tinh 8 của Tiểu Nhân Bình Thí Nghiệm cao nhất cả bảng, sinh sôi nhờ `bsImplantEmbryo` cấy bình thí nghiệm vào tộc khác mang thai hộ), Mặc Linh.
- Gia phả vẽ mỗi tộc một biểu tượng cho 20 chủng tộc mới; biểu tượng Dạ Xoa từ gậy sắt của quỷ đổi thành mặt nạ Hannya, cây gậy để lại cho gậy gỗ u nần của Cự Ma.
- Noãn phương thêm “vạn tộc tương dung”: công tắc ở gỡ lỗi nhanh của trang theo dõi, đặt theo từng người như miễn sẩy thai. Bật rồi thì giống của chủng tộc nào nhân vật cũng mang thai được: khác chủng và khác phôi hình đều không cộng độ khó thụ tinh, như cùng tộc, chỉ xét độ khó của chính nhân vật; lúc thụ thai cũng không bị Hùng hạch, Thư hạch ràng buộc, luôn là con lai (ví dụ mang thai con của Goblin thì là GoblinxNhân tộc, không chỉ ra Goblin); tỷ lệ huyết mạch bằng nhau thì phôi hình, noãn kèm và biểu tượng gia phả đổi theo cha, điểm này ghi trên thai và mang theo đứa con sinh ra. Mang thai hộ thì xét thiết lập của mẹ di truyền (provider đã đăng ký), của người mang thì không tính.
- `bsImplantEmbryo` thêm `hostFetusIndex`: truyện viết đặt phôi vào trong cơ thể một thai trong bụng thì phôi trở thành thai trong thai của thai đó. Chỉ giới hạn trong cửa sổ dị kỳ của thai kỳ đầu, vật chủ phải là thai sinh, thai chuyển noãn sinh hoặc bất định hình, nhưng không bị ngưỡng ngày thai hữu hiệu, cân nặng vật chủ và tổng nguồn tinh của thai trong thai tự nhiên hạn chế; lúc này `provider` có thể là chính người mang, con sinh ra thì ở dưới tên người đó. Huyết thống, thời điểm hé lộ và sinh nở xử lý theo thai trong thai: thai vật chủ là mẹ của thai mới, bên ủy thác mang thai hộ thành bậc ông bà. Lô Nha chính là như vậy: mang thai hộ cho tộc khác trước, rồi gắn trứng thụ tinh của mình vào thai mang hộ để làm vỏ ngoài.

### Điều chỉnh

- Đổi tên (bản lưu cũ, bản chụp tầng và hồ sơ Tinh phương tự viết lại, phiên bản bản lưu lên 10; mô hình viết tên cũ cũng nhận ra):
  - Thực Vật tộc → Quái Thực loại, Chân Khuẩn tộc → Quái Khuẩn loại, đổi thành ma vật thực vật, nấm phi nhân hình cho tình huống dị chủng (thể thái đổi thành phi nhân hình), loài cụ thể viết là Quái Thực loại-hoa ăn thịt người, Quái Khuẩn loại-nấm ký sinh, v.v. Thiếu nữ trong hoa đổi dùng Alraune, loài giống người từ nấm đổi dùng Mi-go. Nhân vật hình người đã đăng ký là Thực Vật tộc, Chân Khuẩn tộc (thụ tinh cây, nấm nương) sẽ thành Quái Thực loại, Quái Khuẩn loại, xin tới trang Biến số đầy đủ sửa tay thành Alraune hoặc Mi-go.
  - Xã Hội Trùng tộc → Quần Cư Trùng Nhân, Độc Cư Trùng tộc → Độc Cư Trùng Nhân, phân biệt với Quái Trùng loại mang hình côn trùng hoàn chỉnh.
  - “Á nhân thực vật” đổi sang chỉ Alraune; “á nhân nấm” không còn khớp với chủng tộc dựng sẵn nào.
- Thể hình của Độc Cư Trùng Nhân từ “tùy cá thể” đổi thành cấp 3 (độ lệch chuẩn 0.6): trùng khổng lồ hoàn chỉnh như gián to bằng người đổi sang viết Quái Trùng loại. Tinh phương Độc Cư Trùng Nhân chưa ghi thể hình thì sau này kết toán tương hợp và cân nặng thai theo trung bình chủng tộc cấp 3.
- Arachne, Hải Yêu đổi thành di truyền Thư hạch (con theo tộc mẹ), tỷ lệ giới tính không đổi; Hùng hạch, Thư hạch mỗi loại 13 tộc.
- Đoạn tả ngắn: Cự Nhân không nhận Cự Ma, sơn quái nữa (chuyển sang Cự Ma); Ngư Nhân giới hạn ở hệ cá xương cứng, cá mập, cá đuối thuộc Giao Nhân; Không Kình ghi chú là loài cá voi, cá nhám voi thuộc Giao Nhân.
- Danh mục Bách khoa đã tự chọn đánh dấu thì chủng tộc mới mặc định không nằm trong phần đánh dấu, muốn dùng xin tới Bách khoa đánh dấu.
- “Tương hợp” ở phần Trải nghiệm của trang theo dõi làm lại: độ tương hợp là phần chia, nên phía trên đổi thành một thanh chia đoạn, xem cơ thể bị ai chiếm bao nhiêu, còn bao nhiêu xa lạ, đối tượng mới sẽ làm loãng người cũ; phía dưới ba người đầu mỗi người một dòng, viết cách gọi và năm ô (xa lạ, mới quen, quen thuộc, ăn ý, khắc cốt, tình một đêm một lần là mới quen), số lần và cách đây bao lâu, hơn một tuần không làm nữa thì ghi “↘ phai đi”. Phần trăm và độ tương dung thể hình của lần gần nhất đổi sang nằm trong gợi ý chuột.
- Tuổi thai lúc làm tổ không còn vọt ra khỏi thai kỳ đầu: vốn là (số ngày làm tổ + nửa chu kỳ) × tốc độ thai kỳ, Thiên Sứ, Ác Ma có kinh kỳ khoảng một năm thì vừa làm tổ đã là ngày 208 (thai kỳ cuối), Quái Điểu loại có tốc độ thai 20 lần là ngày 115 (thai kỳ giữa). Nay ép vào đường cong bão hòa của thai kỳ đầu, Nhân tộc vẫn ngày 20, Thiên Sứ, Ác Ma khoảng ngày 71, Quái Điểu loại khoảng ngày 58, thứ tự trước sau giữa các chủng tộc không đổi. Độ lệch sản khoa bị trừ khi nhận ra mang thai cũng co theo cùng tỷ lệ. Thai đã mang thì không bị ảnh hưởng.

### Sửa lỗi

- Thụ tinh xong mà một lần đẩy nhiều ngày thì tuổi thai bị tính thừa một lần: khi làm tổ đã ghi khoảng thời gian này vào tuổi thai, thai kỳ của cùng lần đẩy lại cộng thêm lần nữa. Ví dụ Nhân tộc thụ tinh xong đẩy một hơi một tháng thì thai kỳ đầu hiện khoảng 75 ngày, thật ra phải là 45 ngày (thụ tinh 30 ngày cộng độ lệch sản khoa 14 ngày). Đẩy từng ngày thì ngày làm tổ cũng bị tính thừa 1 ngày.
- Công thức độ khó thụ tinh của “tinh dịch dị chủng” trong lời nhắc theo dõi không khớp phép tính thật: trước đây viết “mẹ + Tinh phương, khác phôi hình thì ×1.5”, thật ra là trung bình nhân độ khó hai bên × 1.5 khi khác chủng, khác phôi hình thì ×1.25 nữa. Lời nhắc đổi thành cùng bộ với phép tính, bội số đọc thẳng hằng số dùng để tính.

## v1.2.0

### Thêm mới

- Hồ sơ Tinh phương: người cung cấp tinh dịch cần theo dõi lâu dài (nam chính, nhân vật của người dùng, người qua đường được lên chính thức) lập được hồ sơ, lưu chủng tộc, huyết mạch, loại phái sinh, tuổi, thể hình, có mặt và mô tả; đối tượng một lần thì vẫn không lập. Tinh phương cũng vào bản chụp tầng như Noãn phương, xóa tầng quay lui thì khôi phục cùng.
  - Trang Đăng ký thêm thẻ “Tinh phương”, giống đăng ký Noãn phương: tên và chủng tộc dùng hai ô phía trên (dùng được bảng pha chủng tộc), điền thêm “thiết lập bổ sung của nhân vật”; bấm “Đăng ký Tinh phương” thì mô hình đọc thẻ nhân vật, sách thế giới, hội thoại gần đây và thiết lập bổ sung, xét tuổi, thể hình, có mặt, mô tả và phẩm chất tinh trùng rồi lập hồ sơ luôn, sau đó sửa ở trang Biến số đầy đủ. Phẩm chất tinh trùng là trị số duy nhất chỉ định tay, điền thì lấy theo người dùng, để trống mới dùng phần mô hình ước theo miêu tả tinh lực và hùng phong trong thiết lập. “Quy tắc mô tả Tinh phương” nằm ở thẻ Tinh phương, phía trên nút.
  - Danh sách theo dõi chia hai trang “Noãn phương”, “Tinh phương”, bấm Tinh phương thì mở trang riêng, các khối giống Noãn phương: tổng quan Tinh phương, mô tả cơ bản, huyết thống; huyết thống chỉ đếm số con cái, chi tiết thì bấm gia phả (lấy người đó làm trung tâm), ngoài ra có phần “thai nhi đang mang” mặc định gập, ghi thai nào là cốt nhục của người đó, thai nào chỉ là mẹ nhận định của người đó; sửa thì tới trang Biến số đầy đủ như Noãn phương, danh sách ở đó có thêm nhóm “Tinh phương”, sửa được JSON, xem lịch sử bản chụp, xóa.
  - Cạnh bên cha ở thẻ thai nhi của trang theo dõi có nút nhỏ: người qua đường thì là “lập hồ sơ”, mang bản chụp bên cha của thai này mở thẻ Tinh phương; đã lập hồ sơ thì là “Tinh phương”, mở trang riêng của người đó. Thai khảm, hồi quy vào thai và bên cha là Noãn phương đã đăng ký thì không đặt nút.
  - Khi điền tên Noãn phương đã đăng ký vào thẻ Tinh phương (futa), “Đăng ký Tinh phương” không mời mô hình, chỉ lưu phẩm chất tinh trùng; lập Tinh phương trước, đăng ký Noãn phương cùng tên sau thì hồ sơ Tinh phương được dọn chỉ còn phẩm chất tinh trùng, kỹ năng và thiên phú luôn xét theo Noãn phương.
  - Bấm bên cha trong gia phả thì “lập hồ sơ Tinh phương” được ngay, mang theo tên và chủng tộc, bản chụp bên cha trong hồ sơ con cái được giao cho mô hình tham khảo khi đăng ký; Tinh phương đã lập hồ sơ thì gia phả đọc dữ liệu hồ sơ, nút đổi thành “Biến số”, chưa có con cái cũng tìm được.
  - Khi `male` của `bsAddSperm` khớp hồ sơ, chủng tộc, huyết mạch, loại phái sinh và thể hình lấy theo hồ sơ: mô hình viết sót tiền tố kiểu `[Huyết Tộc]` thì thai đó cũng không mất phái sinh bên cha; `race` truyền vào khác hồ sơ thì ghi theo hồ sơ và nhắc trong tin trả về. Noãn phương cùng tên đã đăng ký (futa) thì luôn đọc Noãn phương, điểm này cũng có hiệu lực với nhân vật futa sẵn có.
  - Mô hình theo dõi dùng `bsSetDescription` để sửa mô tả Tinh phương (chỉ có `normalDescription`), dùng `bsSetCharacterPresence` để chuyển trạng thái có mặt của Tinh phương; Tinh phương có mặt cũng được đưa vào danh sách kiểm từng nhân vật (chỉ kiểm có mặt), nên ra ngoài, từ biệt mới nhớ chuyển sang rời cảnh.
  - Lời nhắc chỉ gửi Tinh phương cần dùng trong lượt này (không có Tinh phương có mặt thì phần giải thích Tinh phương trong lời nhắc theo dõi chỉ gửi bản rút gọn): có mặt thì gửi hồ sơ và mô tả đầy đủ, không có mặt thì chỉ khi là cha hoặc người cha được nhận định của thai hiện tại, hoặc tin nhắn gần đây nhắc tên, mới gửi một dòng tóm tắt; tuyến chính chỉ xem Tinh phương có mặt.
  - Thêm `*` trước tên trường trong quy tắc mô tả nghĩa là trạng thái tức thời: khi có mặt thì lượt theo dõi nào cũng nhắc “đổi rồi thì sửa”, quá một ngày chưa cập nhật thì điểm tên xác nhận thêm; mặc định của Tinh phương chỉ có “hành động” mang `*`.
- Cuối Tổng quan Noãn phương ở trang theo dõi thêm nút “Biến số”, nhảy thẳng tới nhân vật này ở trang Biến số đầy đủ, giống trang riêng Tinh phương.
- Hiển thị thể hình: có thể hình cá thể thì viết thẳng “cấp 4.5 (cao lớn)”; chỉ có trung bình chủng tộc thì viết “khoảng cấp 4 (người thường)”, không nối thêm “trung bình chủng tộc”. Cấp 4 trên giao diện đổi gọi là “người thường”, tránh đặt trên nhân vật Nhân tộc thì như viết tên chủng tộc hai lần, trong lời nhắc vẫn gọi là “Nhân tộc”. Tên cấp xét theo cấp nguyên sau khi làm tròn (3.9 vẫn là người thường). Chủng tộc có trạng thái biến hóa thì thêm dòng riêng “thể hình trạng thái biến hóa”, không nối sau cùng dòng. Tổng quan Noãn phương, trang riêng Tinh phương, gia phả đều nhất quán.
- Thẻ “lịch sử” của trang Biến số đầy đủ đổi tên thành “lịch sử bản chụp”.
- Quy tắc mô tả mặc định khi mang thai đổi từ bảy cột thành năm cột: nước ối nhập vào “nuôi dưỡng” (viết thêm dáng vẻ và xúc giác của nhau thai, dây rốn); bỏ “tình trạng thai”, vì ngôi thai và cân nặng thai hệ thống đã tính, sức khỏe nhập vào “rủi ro”; “động tác”, “phản ứng” đổi thành mang `*`, và bổ sung cách động ưa thích của từng thai cùng không khí trong bụng. Trường mà nhân vật cũ đã lập thì vẫn giữ và cập nhật; mặc định cũ chưa sửa thì tự thay bản mới. Quy tắc cho mô hình xem luôn không lộ `*`, mô hình chép `*` vào tên trường thì vẫn ghi như thường.
- “Trạng thái”, “biểu cảm”, “hành động” trong quy tắc mô tả mặc định của Noãn phương đổi thành mang `*`: khi có mặt thì lời nhắc theo dõi mỗi lượt liệt kê các trường tức thời này (chỉ liệt kê trường nhân vật đã có), nhắc động tác, biểu cảm đổi thì cập nhật, không phải đợi một ngày chưa cập nhật mới bị điểm tên; không có mặt thì ghi “nếu lượt này lên cảnh”, lượt lên cảnh thì cập nhật cùng. Mọi trường vẫn điểm tên một ngày một lần như cũ. Mặc định cũ chưa sửa thì tự đổi sang mặc định mới, đã sửa thì không động; quy tắc cho mô hình đăng ký xem thì bỏ `*`.
- Ô sửa quy tắc mô tả không còn hiện dòng trống ở đầu và thụt lề từng dòng; khi so với mặc định cũ thì bỏ qua khoảng trắng.
- Huyết mạch trên giao diện không còn thêm “(tỷ lệ suy đoán)”, lời nhắc thì vẫn giữ để mô hình biết tỷ lệ chia đều không phải kết luận.
- “Huyết thống” ở phần Trải nghiệm của trang theo dõi không còn liệt kê từng đứa con và người cha được chọn, chỉ giữ số con cái và nút gia phả; người cha được nhận định của con cái đổi sang xem ở trang Biến số đầy đủ.
- Trang Đăng ký có sáu thẻ thì xếp thành hai hàng mỗi hàng ba; tắt trang phục hoặc kỹ năng thì các thẻ còn lại xếp một hàng, không để ô trống.
- Phẩm chất tinh trùng: hồ sơ Tinh phương đặt được 0.25–4 (mặc định 1, đối tượng chưa đăng ký luôn là 1), ghi vào ghi chép tinh dịch ngay lúc xuất tinh. Phẩm chất cao thì cơ hội thụ thai cao hơn (cùng lượng thì lượng hữu hiệu ×phẩm chất^0.5), lưu trong cơ thể lâu hơn (suy giảm mỗi ngày ×phẩm chất^-0.5), khó rửa sạch hơn (`bsDrainSperm` thực thải ×phẩm chất^-0.25, câu trả lời ghi rõ còn lại bao nhiêu); lời nhắc theo phẩm chất viết thành miêu tả phân cấp về tinh lực và hùng phong, chỉ ám chỉ, không đổi độ khớp thể hình. Phẩm chất 1 thì mọi thứ như cũ.
- Ghi chép giao hợp và độ tương hợp: mỗi lần đưa vào đường sinh dục có thể thụ thai thì ghi trên Noãn phương, tính trọng số theo tương dung thể hình (chênh từ 2.5 cấp trở lên không tích), xuất bên trong thì cộng trừ thêm theo phẩm chất tinh trùng, suy giảm bán rã 90 ngày; độ tương hợp = số lần hữu hiệu ÷ (tổng + 3), tình một đêm một lần là 25%. Cùng đối tượng đưa vào lặp lại trong 6 giờ tính là một cuộc. Lời nhắc theo dõi và tuyến chính gửi ba người đầu “cơ thể quen ai nhất”, chỉ mô tả ký ức cơ thể, không đại diện tình cảm; phần Trải nghiệm của trang theo dõi thêm khối “Tương hợp”. Bán rã, trị số chuẩn và khoảng loại trùng chỉnh được ở chuẩn mực sinh sản của thế giới trong Bách khoa, cũng gắn vào thẻ được. Đối tượng một lần cũng tích theo tên. Khi cực khoái mà người đang đưa vào là đối tượng có độ tương hợp cao nhất, xác suất rụng trứng do cực khoái của mỗi trứng ×(1 + 0.5 × độ tương hợp).
- Di truyền loại phái sinh đổi thành giằng co trong thai kỳ: độ thân thiết mẹ con kéo về phía mẹ, độ tương hợp giữa mẹ và cha của thai kéo về phía cha, chiều có thể đảo giữa chừng, lúc sinh vẫn là vượt ±75 mới di truyền. Độ thân thiết mẹ con luôn bắt đầu từ 0, chỉ đại diện tình cảm mẹ con, không còn mặc định +30／+15／−30 theo tổ hợp phái sinh; hai bên cùng loại phái sinh thì trục di truyền vẫn xuất phát trước +30. Huyết mạch không có phái sinh đối thủ cạnh tranh (chỉ một bên có phái sinh, hoặc hai bên cùng loại) được thêm lực nền không cạnh tranh 0.5 × tốc độ di truyền, khác loại thì hai bên đấu cứng. Kết quả: mẹ không có phái sinh thì người cha tình một đêm thuộc phái sinh thường vẫn không kéo nổi người mẹ trung lập, phái sinh mạnh (Huyết Tộc trở lên) một đêm là để lại được huyết mạch; con với bạn đời lâu năm dễ kế thừa phía cha hơn; đứa con được mẹ rất thương sẽ bị kéo về phía mẹ. Trục di truyền và độ thân thiết của thai sẵn có thì giữ lại, sau đó đẩy theo quy tắc mới. Trang “Phái sinh” của máy tính thêm cột độ tương hợp và hiện lực kéo hai bên. Thẻ thai nhi ở trang theo dõi, khi cha hoặc mẹ có phái sinh, hiện “di truyền phái sinh”: nghiêng về bên nào và tiến độ (bên đó không có phái sinh thì viết “nghiêng về không di truyền”, vượt vạch thì viết thẳng khi sinh có di truyền không), thanh nhỏ hai chiều lấy giữa làm 0, đang bị kéo sang bên kia thì ghi “↺”, dừng chuột thì xem lực kéo hai bên và mấy ngày nữa vượt vạch.
- Thiên phú tiên thiên: lúc thụ thai, thai nhận từ mỗi bên cha mẹ 25% kinh nghiệm thiên phú (cùng kỹ năng thì cộng lại, dương âm đều tính), sau đó mới cộng trừ theo thai giáo. Trước đây thiên phú của thai chỉ tới từ thai giáo, nay tư chất của chính người mẹ cũng truyền một phần cho con. Tinh phương chỉ có thiên phú, không có kỹ năng: khi đăng ký Tinh phương thì mô hình suy luôn theo thẻ nhân vật và đồ giám kỹ năng, trang riêng Tinh phương có hiện, có mặt thì gửi vào lời nhắc theo dõi; futa đọc thiên phú của Noãn phương, đối tượng một lần chưa đăng ký thì không có thiên phú. Khi xóa định nghĩa kỹ năng cũng kiểm tra thiên phú của Tinh phương.
- Giãn do con rạ: mỗi lần sinh tự nhiên làm phía nữ của độ khớp thể hình vĩnh viễn +0.125 cấp, nhiều nhất +1, mổ lấy thai thì không tính; sinh vài lần rồi thì tương hợp với đối tượng cũ sẽ thay đổi.
- Cấu trúc bản lưu lên bản 9, bản lưu cũ khi nạp thì được bù bảng Tinh phương trống, bản chụp cũ khôi phục thành bảng trống.

Mô hình theo dõi không tự đăng ký Tinh phương. Phẩm chất tinh trùng chưa nối vào sinh lực của thai.

Phạm vi kiểm chứng và kết quả trên máy thật xem [ghi chép kiểm chứng v120](docs/v120-verification.md).

## v1.1.8

### Thêm mới

- Nhận định cha của thai: mô hình theo dõi dùng `claim` của `bsRecordExperience` để ghi nhân vật nhận định thai nhi hoặc đứa con đã sinh là của ai. Người cha được nhận định (`selectedFather`) là người mà trong lòng nhân vật cho là vậy, có thể không đúng sự thật hoặc là người chưa đăng ký, chỉ một người, thai và con đều đổi được; mỗi lần kèm thêm một câu bạch miêu, viết nhân vật nhận định thế nào, vì sao, đã nói với ai, bên kia tin, nghi, phủ nhận hay nhận con cũng viết trong câu này, không nhất thiết phải có người được báo. Khi nói dối hoặc giấu giếm bên ngoài thì người cha được nhận định vẫn ghi người trong lòng, nói ra ngoài thế nào thì viết vào câu bạch miêu. Đổi nhận định hoặc thái độ bên kia đổi thì ghi thêm một mục, ghi chép cũ không sửa. Nhận định không đổi người cha di truyền thật, cũng không có nghĩa là có ai biết sự thật; ghi chép đi theo thai và con lâu dài, kinh nguyệt không dọn (ghi chép nhận thức thì có), khi sinh thì mang nguyên sang con. Lời nhắc chỉ gửi ba mục gần nhất. Gia phả vẫn nối theo người cha thật; thẻ thai nhi ở trang theo dõi hiện “người cha được nhận định”, khác với cha thật thì đảo màu để đánh dấu, dừng chuột thì xem ghi chép gần nhất.

### Sửa lỗi

- Đăng ký và suy diễn tâm trạng viết ra thai máy ngay ở tuần 12: cả hai viết trọn hồ sơ trong một lần, mẫu mô tả lại yêu cầu viết trạng thái thai máy nên mô hình cứ điền. Nay cả hai lời nhắc đều thêm ranh giới cứng: quy đổi theo tuần thai sản khoa của Nhân tộc, người mẹ thường phải tới tuần 18–20 (con rạ khoảng tuần 16–18, đa thai đại khái như nhau) mới cảm nhận được thai máy, trước đó chỉ khám thai, siêu âm hoặc cách chẩn đoán có trong thế giới quan mới thấy được; phần suy diễn cũng nhận được tuần thai hiện tại. Qua thời điểm này, nhân vật chưa biết mình mang thai hoặc không chịu thừa nhận thì chỉ nghĩ là đầy hơi, nhu động ruột, chuột rút, tâm trạng và nhận thức viết theo cách nhân vật hiểu, không viết thành nhận ra thai máy. Thai máy do hệ thống tạo trong lúc theo dõi vốn không xảy ra ở thai kỳ đầu nên không bị ảnh hưởng.
- Nhân vật ở thai kỳ đầu có thể bị viết thành rỉ sữa: phần giải thích căng sữa khi mang thai không phân giai đoạn, triệu chứng “căng sữa tăng nhanh” lại viết thẳng thành rỉ sữa, mà triệu chứng này rút được cả ở thai kỳ đầu. Nay giải thích của theo dõi và tuyến chính đều tách theo giai đoạn: trước thai kỳ cuối là căng đau, nhạy cảm bầu ngực, từ thai kỳ cuối mới có thể rỉ sữa non. Trị số tích của căng sữa không đổi.

### Điều chỉnh

- Người cha được chọn của con đổi sang đặt bằng `claim`, `child` của `bsRecordExperience` chỉ còn đổi tên. Người cha được chọn của con sẵn có vẫn giữ như cũ.
- Gia phả đổi sang mở trong màn hình của bảng điện thoại, không phủ kín cả giao diện nữa: phủ lên màn hình như trình đọc hướng dẫn cơ chế, di chuyển và phóng thu theo bảng, bấm phím vật lý về trang chủ hoặc đổi trang thì tự thu lại. Bố cục chỉnh theo bề rộng màn hình: chế độ điện thoại xếp trên dưới (trên là sơ đồ thế hệ, dưới là chi tiết), màn hình đủ rộng thì đặt cạnh nhau; mỗi thế hệ vẫn cuộn ngang riêng được.
- Đoạn tả ngắn của chủng tộc bỏ phần giải thích phân nhánh lặp lại: Tinh Linh không còn viết “ám tinh linh xếp riêng thành Drow”, Thú Nhĩ tộc không còn viết “hệ bò xếp riêng thành Minotaur”, Ác Ma không còn viết “khác với Mị Ma, Mộng Ma, Ma tộc”, các quan hệ này đã viết rõ trong đoạn tả của chính Drow, Minotaur, Mị Ma, Mộng Ma, Ma tộc. “Tinh linh điều ước” của Đăng Thần đổi thành “linh thể của điều ước”, “gần với yêu tinh” của Dullahan đổi thành “gần với tinh quái”, tránh mô hình đọc từ thường thành hai chủng tộc Tinh Linh, Yêu Tinh. “Trùng nương hoàn vũ” của Tinh Kiển tộc đổi thành “ngài nương xé được lỗ sâu mà đi lại giữa các vì sao”, dáng ngoài có điểm nhận ra rõ ràng.
- Tinh Kiển tộc được định vị là Tinh Linh trong loài trùng: độ khó thụ tinh 0.1 → 2 (vốn dễ thụ thai nhất cả bảng, trái với định vị “chậm, sinh ít”), sức chịu tải 1 → 0.25 (cơ thể mảnh yếu, gánh nặng mang thai lớn, ứng với thiết lập dùng giả thai để chia sẻ năng lượng thai nghén); tốc độ thai viết thành 0.667, thai kỳ vẫn khoảng 60 tuần. Sức chịu tải của nhân vật đã đăng ký được ghi cố định lúc đăng ký nên không bị ảnh hưởng.
- Thể hình mặc định của Cự Nhân từ cấp 6 → 7 (cấp cự thú): bội số dung tích tử cung tăng gấp đôi theo, chênh thể hình với Nhân tộc từ 2 cấp thành 3 cấp (khi đưa vào viết thành “cực không cân xứng”, hệ số cân nặng thai lúc thụ tinh của người cha Cự Nhân √2 → 2^0.75). Thể hình cá thể của nhân vật đã đăng ký được ghi cố định lúc đăng ký nên không bị ảnh hưởng.
- Hệ số hồi phục hậu sản mặc định của chủng tộc đổi thành một chữ số thập phân (ví dụ Tinh Linh 4.86 → 4.9, Cẩu Đầu Nhân 0.39 → 0.4), tổng cộng 32 loại, số ngày hồi phục chênh nhiều nhất khoảng 3 ngày; trị số thấp nhất 0.25 giữ nguyên. Trị số đã tự ghi đè trong Bách khoa thì không bị ảnh hưởng.

Phạm vi kiểm chứng và kết quả trên máy thật xem [ghi chép kiểm chứng v118](docs/v118-verification.md).

## v1.1.7

### Thêm mới

- Thể hình ảnh hưởng dung tích tử cung: lấy cấp 4 của Nhân tộc làm 1, thể hình bên nữ mỗi cấp chênh thì gấp đôi (cấp 1 là 0.125, cấp 6 là 4, cấp 7 là 8). Dung lượng tinh dịch của hình tử cung, lượng tinh dịch sót thải ra mỗi ngày đều nhân bội số này; phần cộng theo liều của thụ thai, ngưỡng noãn kèm và thai trong thai thì đổi về thang Nhân tộc trước rồi mới tính, một cặp cùng thể hình thì khó dễ như Nhân tộc. Lượng xuất tinh gợi ý cho mô hình theo dõi đổi thành “Nhân tộc 10–30, mỗi cấp thể hình của Tinh phương thì gấp đôi”; bao làm theo cỡ của Tinh phương, dung lượng cũng gấp đôi theo thể hình Tinh phương.
- Tinh dịch vượt dung lượng tử cung thì chảy ra ngay: kiểm tra sau khi xuất và sau mỗi lần đẩy thời gian, các nguồn thu theo tỷ lệ tới vừa đủ đầy, thể hình lớn xuất vào thể hình nhỏ sẽ không lưu lại nhiều tuần. Dung lượng dùng cùng cách tính với hình tử cung; giữa vòng biểu đồ nguồn tinh dịch ở trang theo dõi đổi thành “lượng hiện tại / dung lượng”.
- Chuyển dạ thêm rặn / nghỉ: mô hình theo dõi dùng `push`／`rest` của `bsAssistFetalPosition` để chuyển sản phụ sang tự rặn hoặc dừng lại lấy hơi, chuyển rồi thì giữ tới lần chuyển sau. Lúc rặn thì tích mệt do rặn, thai càng to càng mau mệt, mệt từ 60 trở lên thì càng rặn càng kém hiệu quả, phải dừng lấy hơi mới lui; càng bình tĩnh càng lui nhanh. Mệt không về 0 khi đổi giai đoạn, mỗi lần sinh tính từ 0. Hiệu quả ở từng giai đoạn khác nhau:
  - **Thai xuống và sinh ra ở Giai đoạn chuyển dạ 2**: phải tự sản phụ rặn, lúc nghỉ thì chuyển dạ gần như không tiến; khi thai bắt đầu xuống thì tự chuyển sang rặn. Quy tắc cũ “thai to mà sinh lực không đủ thì xuống chậm” được thay bằng rặn / nghỉ.
  - **Sổ nhau ở Giai đoạn chuyển dạ 3**: rặn thì nhanh gấp đôi, không rặn vẫn sổ như thường.
  - **Giai đoạn chuyển dạ 1 và khoảng nghỉ của đa thai**: cổ tử cung chưa mở hết, thai kế chưa bắt đầu xuống, rặn là phí sức, chỉ tích mệt, tiến độ như thường; mệt do rặn sớm vô ích sẽ mang vào Giai đoạn chuyển dạ 2. Khi vào thì mặc định là nghỉ.

  Hệ thống không trừ sinh lực thay nhân vật, sinh lực do mô hình tăng giảm theo truyện. Đau cũng bắt đầu xét cân nặng thai: thai to thì lúc xuống và sinh ra đau hơn, lúc xuống và sinh ra mà nghỉ thì giảm một; giai đoạn nào rặn tới kiệt sức cũng đau hơn.
- Áp lực tử cung trong chuyển dạ trở thành sự đánh đổi: trước đây vào chuyển dạ mô hình kéo áp lực tử cung lên đầy, bội số tiến độ cố định ở mức cao nhất, áp lực không còn ý nghĩa, lại còn nhờ “áp lực đạt giới hạn, chuyển dạ đột ngột tăng tốc” mà mỗi lượt nhảy một giai đoạn. Nay áp lực càng cao chuyển dạ càng nhanh, nhưng càng đau (đầy +1, một nửa −1), lúc nghỉ mệt cũng lui chậm (đầy thì chỉ còn một nửa); lời nhắc theo dõi khuyến khích hạ áp lực theo truyện. Thay đổi áp lực phải đặt trước lần đẩy của khoảng thời gian đó mới có hiệu lực, lời nhắc cũng yêu cầu vậy. Chuyển dạ đột ngột tăng tốc chỉ kích hoạt khi sản phụ đã lại sức (mệt do rặn từ 20 trở xuống), mỗi lần kích hoạt thì mệt +30, nên không nhảy liền được, ở giữa nhất định phải nghỉ; và chỉ phán khi lần đẩy vượt qua giờ chẵn, đẩy vài phút thì không nhảy một giai đoạn mỗi lượt. Chế độ sinh thật không có đường nhanh này, nhưng áp lực dưới 66% giới hạn thì có thể đình trệ: trước đây mỗi lần đẩy chỉ phán một lần, đã dừng là cả đoạn không tiến, đẩy càng lâu kết quả càng cực đoan; nay đi theo sự kiện mỗi giờ, mỗi lần vượt giờ chẵn phán một lần, chỉ mấy giờ đình trệ mới không tiến. Khi đình trệ và đẻ khó cứng (ví dụ kẹt vai) thì tiến độ đứng yên, mệt của rặn / nghỉ vẫn kết toán, bị kẹt mà còn rặn thì vẫn mệt. Khối giai đoạn ở trang theo dõi hiện “đang rặn / đang nghỉ”, độ sáng mạnh yếu cho biết mức mệt, rặn tới gần kiệt sức thì nhấp nháy.

### Sửa lỗi

- Khi dùng cùng tiện ích cơ sở dữ liệu (shujuku／shujuku-rebuild) có bật tối ưu chính văn, thay thế và ghi lại xong thì không còn theo dõi thừa một lượt. Cơ sở dữ liệu trên SillyTavern và TauriTavern đều sửa chính văn, đóng dấu rồi phát một lần thông báo cập nhật, trước đây bị coi là “có người sửa” nên theo dõi lại; nay chỉ nhận dấu vừa đóng, mỗi dấu triệt tiêu một lần, sau đó script hay người sửa tay thì vẫn theo dõi lại như thường. (PR #14, shuiyue-cmyk)
- Lời nhắc theo dõi thêm: đoạn hồi tưởng, kể ngược, giấc mơ, giả định hoặc tưởng tượng không xảy ra ở hiện tại, không đẩy thời gian, cũng không kết toán sự kiện trong đó; khi xuyên dòng thời gian (trở về quá khứ, nhảy tới tương lai, quay ngược thời gian, hồn xuyên…), bản thân bước nhảy trên lịch không đẩy, thời gian thật sự trải qua trước và sau khi xuyên thì đẩy như thường. Trước đây kể ngược một cảnh thân mật trong quá khứ có thể bị coi là đang xảy ra rồi ghi một cơ hội thụ thai.
- Dữ liệu của tiện ích này và của MVU, 小白X (LittleWhiteBox), cơ sở dữ liệu và các tiện ích khác không can thiệp nhau:
  - **MVU không còn đọc phải trạng thái của tiện ích**: trạng thái tiện ích tiêm cho tuyến chính là một đoạn JSON, đường dẫn trông giống biến số, phần giải tích thêm của MVU từng viết trường của tiện ích thành JSONPatch gắn sau tin nhắn, MVU áp không được nên báo lỗi. Nay yêu cầu giải tích thêm của MVU không mang trạng thái của tiện ích, phần tiêm cũng ghi rõ đây không phải biến của MVU, 小白X hay hệ thống biến nào. Trường của tiện ích đã lỡ ghi vào biến MVU trước khi sửa thì không tự dọn.
  - **Theo dõi không đọc khối cập nhật biến**: tin nhắn gửi cho mô hình theo dõi được bỏ `<UpdateVariable>` của MVU, có nạp 小白X thì bỏ cả `<state>`; trước đây mô hình theo dõi đọc phải bản cập nhật trường của tiện ích do MVU viết vào nên xét nhầm là trạng thái không đổi.
  - **Bản chụp tuyến chính chỉ thu đúng bản SillyTavern sinh chính thức**: chế độ sách thế giới theo tuyến chính trước đây thu cả yêu cầu của tiện ích khác thành bản chụp tuyến chính. Dùng cùng cơ sở dữ liệu thì theo dõi nhận phải lời nhắc của AI điền bảng, bên trong kẹp khối cập nhật của MVU, từng có một câu MVU viết nhầm “sinh nở đã xong” gửi tới mô hình theo dõi. Nay yêu cầu phải được gửi trong lúc SillyTavern đang sinh, và tự nó ghi là sinh chính thức thì mới thu; đẩy cốt truyện và gọi lại kỷ yếu trước khi trả lời của cơ sở dữ liệu, điền bảng sau khi trả lời, sinh nền (quiet), phép thử chỉ tính token, giải tích thêm của MVU đều không thu. Thẻ mà tuyến chính do script trợ thủ SillyTavern sinh thay thì không thu được bản chụp, đổi sang đường thử kích hoạt của SillyTavern.
- Mô hình theo dõi đôi khi coi cả tin nhắn mới của lượt này là đã kết toán, cả lượt báo không có thay đổi: trước đây tin nhắn gần đây chỉ đánh dấu `already_settled` ở tầng đã kết toán, tin mới thì nhận ra nhờ “không có dấu”. Đo thật một đoạn “nghỉ bốn mươi phút” liên tiếp ba lần bị bỏ qua, thời gian cũng không đẩy. Nay tin mới được đánh dấu rõ thêm `new_message`, lời nhắc đổi thành chỉ kết toán cho tin mang dấu này; cùng một yêu cầu thêm dấu rồi thì hai lần đều đúng.
- Phần lẻ thời gian bị dọn sạch mỗi lượt: mỗi lượt theo dõi bắt đầu thì khôi phục trạng thái từ bản chụp tầng gần nhất, mà bản chụp không lưu số phút lẻ chưa đủ một giờ, một ngày, một tuần. Khi mỗi lượt đẩy ngắn hơn các chu kỳ này thì mãi không gom đủ, việc kết toán theo giờ, ngày, tuần đều không xảy ra:
  - **Mỗi giờ**: thai máy trong chuyển dạ (vào khung chậu, tự xoay từ chẩm sau về đúng…), đình trệ và đường nhanh, chuyển hóa mỗi giờ của thai kỳ, kiểm tra khởi phát sinh nở ở lâm bồn kỳ, và hồi chiêu “mỗi giờ một lần” của cập nhật tâm lý và tương tác mẹ con không được đặt lại (dùng một lần là bị chặn mãi).
  - **Mỗi ngày**: ngôi thai và thai máy của thai kỳ, triệu chứng thai kỳ, áp lực tử cung ở lâm bồn kỳ, hồi phục chuyển hóa mỗi ngày, lời nhắc nhật ký “đã sang ngày mới”.
  - **Mỗi tuần**: kết toán thói quen sinh hoạt.

  Một lượt đẩy hơn một giờ (hoặc một ngày, một tuần) thì vẫn xảy ra như thường, nên chỉ lối chơi lượt ngắn bị ảnh hưởng. Nay phần lẻ được lưu cùng bản chụp, quay lui tầng cũng khôi phục về giá trị của tầng đó; bản chụp cũ không có phần lẻ thì bắt đầu từ 0.
- Hai góc trên thân máy của chủ đề Hơi nước mỗi bên chồng hai quả cầu (ốp góc kim loại và ốc vít đặt cùng chỗ), bỏ ốp góc, chỉ giữ bốn con ốc.

### Điều chỉnh

- Biến dị bẩm sinh của cân nặng thai lúc thụ thai đổi cho gần thực tế: trước đây chỉ dao động đều ±8.7% (khoảng tương đương độ lệch chuẩn 5%), hẹp hơn nhiều so với cân nặng trẻ sơ sinh thật, cặp bình thường gần như không tự nhiên có thai to. Nay đổi thành phân phối log chuẩn, độ lệch chuẩn 0.13, khoảng 68% rơi trong ±14%, nặng hơn từ 20% khoảng 8%, nhẹ hơn từ 20% khoảng 4%; cắt ở ±3 độ lệch chuẩn. Mọi chủng tộc dùng chung. Hệ số chu kỳ, giới tính và chênh thể hình cha mẹ vẫn nhân thêm, ví dụ người nữ một mét tư mang thai con của tráng hán một mét chín lăm thì hệ số thể hình khoảng ×1.22, con trung bình nặng hơn hơn hai phần mười so với khi cặp với người nam vóc thường, biến dị lại chồng thêm lên trên. “Cân nặng ban đầu” ở máy tính bách khoa dị chủng đổi thành hiện khoảng mà chừng 95% sẽ rơi vào.
- Hệ số giai đoạn chu kỳ lúc thụ tinh đổi sang lấy kỳ rụng trứng làm chuẩn. Cân nặng thai 1.0 là “cân nặng thai bình thường của người mẹ này”, nhưng thụ thai tự nhiên gần như đều ở kỳ rụng trứng, trước đây kỳ rụng trứng là 1.1, hoàng thể 1.2, nên cân nặng trung bình của thai thường thật ra nặng hơn một phần mười, giờ sinh, mệt do rặn và tiêu hao thai kỳ đều tính dư một chút. Nay kỳ kinh nguyệt 0.75, nang noãn 0.9, rụng trứng 1.0, hoàng thể 1.1; hồi phục hậu sản thì hệ thống nhận thức được dọn trống, không thụ thai nên bỏ khỏi bảng, danh sách chọn giai đoạn thụ tinh của máy tính cũng không còn mục này. Động cơ và máy tính dùng chung một bảng.
- Hệ số cân nặng thai của máy tính bách khoa dị chủng đổi thành cùng bộ với thụ thai thật. Trước đây máy tính dùng một công thức cũ khác (1 + chênh sức chịu tải × 0.65), không khớp với cân nặng sau khi mang thai, cặp có chênh thể hình thì lệch nhiều nhất. Nay hai bên dùng chung: chủng tộc hai bên đều có thể hình dạng số thì xét chênh thể hình trung bình của chủng tộc, một bên là biến đổi được (Slime, Xúc Tu Quái… 8 tộc) hoặc tùy cá thể (Quái Thú loại, Độc Cư Trùng tộc… 7 tộc) thì đổi sang xét sức chịu tải; máy tính ghi rõ đang dùng bộ nào.
- Trang theo dõi thêm công tắc “đẩy thời gian”. Tắt đi thì đóng băng cả trục thời gian: theo dõi không đẩy thời gian nữa, kinh kỳ, thai kỳ, phán định thụ thai đều dừng, giao hợp, trang phục, kỹ năng, nhật ký… vẫn kết toán; mô hình vẫn gọi đẩy thời gian thì bị bỏ qua và ghi vào nhật ký công cụ. Hợp với cốt truyện xuyên dòng thời gian, trở về quá khứ, về lại dòng thời gian gốc thì mở lại; “đẩy thời gian cho mọi nhân vật” bằng tay thì không bị ảnh hưởng.
- Độ tin cậy của bao và tỷ lệ thành công của tránh thai khẩn cấp trong Bách khoa được cho mô hình theo dõi và mô hình tuyến chính biết: chỉ cho mô tả phân cấp (rất không chắc, không chắc lắm, đại khái đáng tin, chắc chắn hiệu quả), không cho con số chính xác. Đặt 0 nghĩa là thế giới này không có cách đó, lời nhắc ghi rõ “thế giới này không tồn tại, truyện không được xuất hiện”, mô hình theo dõi cũng không đeo bao hay gọi tránh thai khẩn cấp cho nhân vật nữa. Trước đây hai bên đều không thấy hai trị số này, thẻ kỳ ảo đặt 0 thì mô hình vẫn lấy bao ra, chỉ là chắc chắn rách. Thành bại luôn do hệ thống kết toán: mô hình tuyến chính sau khi biết bao rất không chắc thì từng tự viết tuột, rỉ ra ngay trong cùng lượt, mô hình theo dõi lại theo chính văn mà ghi thành không đeo bao, phép rút độ tin cậy không có dịp xảy ra; vì vậy lời nhắc tuyến chính ghi rõ “rách hay không thì lượt sau mới cho biết, chính văn lượt này đừng tự viết rách, tuột hoặc rỉ, có thể viết lo lắng”, tránh thai khẩn cấp thì “có hiệu quả không nhân vật lúc đó không biết”, lời nhắc theo dõi ghi rõ đã đeo bao thì cứ truyền `hasCondom=true`, đừng ghi thành không đeo bao.

Phạm vi kiểm chứng và kết quả trên máy thật xem [ghi chép kiểm chứng v117](docs/v117-verification.md).

## v1.1.6

### Sửa lỗi

- Chế độ sách thế giới theo tuyến chính: khi không có bản chụp tuyến chính (sau khi tải lại hoặc đổi cuộc trò chuyện, hoàn thành văn bản), bước vốn giao cho SillyTavern tự xét kích hoạt cứ báo lỗi mãi, lùi về tiện ích tự quét hơn mười tin gần nhất, mục theo từ khóa gần như gửi hết, danh sách loại trừ cũng như chưa điền. Nay để SillyTavern thử kích hoạt theo quy tắc của chính nó (độ sâu quét, nhóm bao gồm, xác suất…), danh sách loại trừ có hiệu lực ngay lúc này; SillyTavern không có chức năng này thì phép so của tiện ích cũng đổi thành chỉ quét 2 tin gần nhất, xét theo logic từ khóa phụ. Có bản chụp tuyến chính thì vẫn lấy bản chụp làm chuẩn, giữ dáng sau khi EJS, trợ thủ SillyTavern／MVU và tiện ích mở rộng khác xử lý, ngoài ra sửa ba chỗ: theo dõi chưa chạy xong mà đã gửi câu sau thì bản chụp không bị sót; mục bị loại trừ được xóa khỏi bản chụp (mục có `<% %>` hoặc macro thì không xóa được); mục chỉ kích hoạt trong câu trả lời, bản chụp không có thì kèm thêm, ví dụ thiết lập chủng tộc của nhân vật mới lên cảnh.

### Điều chỉnh

- Chế độ truyền sách thế giới chỉ giữ “tuyến chính” và “tham khảo”. Bỏ “chế độ thường” trước đây (gửi mọi mục đang bật rồi trừ danh sách loại trừ): chế độ tuyến chính nay gửi theo kết quả kích hoạt của SillyTavern, danh sách loại trừ cũng có hiệu lực ở đó, hai thứ trùng nhau. Thiết lập cũ chọn chế độ thường thì tự đổi thành chế độ tuyến chính, danh sách loại trừ giữ như cũ; cần gửi mục nhất định thì dùng chế độ tham khảo mà đánh dấu.
- Tách công tắc thành hai tầng: “bật BioTracker” ở trang Hệ thống là công tắc tổng, tắt thì không tiêm trạng thái, không theo dõi (phân tích tay cũng không chạy), dữ liệu giữ lại; cạnh “Phân tích hội thoại hiện tại ngay” ở trang theo dõi thêm “tự động theo dõi sau khi AI trả lời”, tắt rồi thì roll lại chính văn không tự phân tích nữa, cần phân tích thì bấm tay, tiêm trạng thái vẫn như thường. Hai công tắc bấm là có hiệu lực ngay. “Bật theo dõi trạng thái sinh lý bất đồng bộ” trước đây thật ra chỉ quản tự động theo dõi, thiết lập cũ đang tắt thì cập nhật xong đổi thành công tắc tổng bật, tự động theo dõi tắt, hành vi không đổi.

Tái hiện trên máy thật và kết quả sau khi sửa xem [ghi chép kiểm chứng v116](docs/v116-verification.md).

## v1.1.5

### Thêm mới và điều chỉnh

- Khi Bách khoa sửa đoạn tả ngắn của chủng tộc, dưới trường có giải thích rằng danh mục đăng ký chỉ cắt lấy một hai vế đầu làm gợi ý nhận ra, và xem trước ngay kết quả cắt, tiện viết mô tả dễ nhận ra hình tượng nhất lên đầu.
- Mô tả nhân vật đổi thành có cấu trúc: mỗi trường mô tả lưu thành danh sách có thứ tự, mỗi mục ghi thời điểm cập nhật cuối. Mô hình theo dõi đổi sang đọc ghi bằng đối tượng lấy tên trường làm khóa `{"tên trường":"nội dung"}`, không còn tự ghép “tên cột|nội dung;;”, nội dung có ký hiệu phân cách cũng không cắt sai; mỗi lần chỉ truyền trường có thay đổi, tên trường viết sai chỉ bỏ qua cột đó, còn lại vẫn cập nhật, không còn hủy cả lần. Trường quá một ngày (thời gian trong truyện) chưa cập nhật thì lời nhắc theo dõi điểm tên từng người để mô hình xác nhận, xác nhận không đổi thì chép nguyên văn là được. Dừng chuột trên trường mô tả ở trang theo dõi thì hiện trường đó cập nhật cách đây bao lâu (thời gian trong truyện). Quy tắc “lần nào cũng mang về mọi trường” vì vậy bị bỏ. Bản lưu cũ khi nạp thì tự chuyển đổi (phiên bản bản lưu 8), đoạn không tách được tên trường thì gom vào “chưa phân loại”, không mất dữ liệu; bản chụp tầng cũng chuyển theo.
- Thêm thể hình chủng tộc: mỗi chủng tộc có ba trường thể hình (cấp 1–7, Nhân tộc là 4), độ lệch chuẩn trong tộc và thể hình trạng thái biến hóa, ghi đè được ở Bách khoa. Chủng tộc biến hình được thì ghi dạng người, ghi riêng trạng thái biến hóa, ví dụ Tây Phương Long dạng người 5, chân thân 7 (tộc biến hình đa số dạng người là 4, Tây Phương Long, Hydra, Không Kình là 5, Kỳ Lân, Độc Giác Thú là 3), Yêu Tinh bình thường 1, dùng phép biến thành cỡ Nhân tộc thì 4. Slime, Ngụy Nhân… ghi là “biến đổi được”, vừa khớp với mọi đối tượng; Quái Thú loại, Quái Điểu loại, Quái Ngư loại, Thực Vật tộc, Chân Khuẩn tộc, Độc Cư Trùng tộc, Tâm Yểm thì khác biệt cùng tộc quá lớn, ghi là “tùy cá thể”. Con lai tính trọng số theo huyết thống, độ lệch chuẩn tính thêm chênh thể hình giữa các tộc. Giải thích sinh lý chủng tộc và tham khảo con lai mang theo thể hình, chỉ để kể chuyện, không hạn chế giao hợp và thụ thai. Ngoài ra thêm trường “thể thái” (nhân hình, bán nhân hình, phi nhân hình, tùy ý), cho mô hình biết chủng tộc lên cảnh thế nào, bụng bầu mọc ở đâu, cũng để dành cho số đo ba vòng và thay đổi bụng bầu sau này; giải thích sinh lý mang một dòng thể thái, danh mục đăng ký kèm “cấp · thể thái” sau gợi ý từng tộc. Chimera theo các thai chuyển noãn sinh khác đổi thành hóa được hình người (dạng người 4, chân thân 5); Byakhee đổi thành bình thường là nữ dơi (4), chân thân là sứ ma chở người xuyên qua các vì sao (6); Nhãn Ma đổi thành hình tượng thiếu nữ hình người, không dùng bạo quân nhãn cầu của D&D nữa. Bán nhân hình gồm các tộc nửa trên Nhân tộc nối với nửa dưới không phải người, ngoài loại thân thú Nhân Mã, Arachne, Bách Túc thị, Hạt La thị, loại thân đuôi Nhân Ngư, Xà Nhân, Medusa, Hải Yêu, Hải Mã tộc, Hải Quát Du tộc cũng thuộc loại này; chúng đều mượn phép hóa ra chân người được, trạng thái biến hóa thu về cỡ thân người (đa số 5→4, Hạt La thị 4→3, Hải Quát Du tộc 3→2, Nhân Ngư và Hải Mã tộc giữ 4). Hải Mã tộc đổi thành hình tượng Nhân Ngư nam mang thai (thể hình 3→4, gồm họ cá chìa vôi), tán và xúc tu của Thủy Mẫu tộc viết thành tà váy; Bảo Tương Quái đổi thành thiếu nữ hình người trú trong rương báu, lấy rương làm vỏ, thể hình 3.
- Thêm thể hình cá thể và độ khớp thể hình: khi đăng ký thì điền thể hình theo chiều cao hoặc vóc dáng trên thẻ nhân vật, thẻ không viết thì rút một lần theo phân bố của chủng tộc, trang theo dõi hiện ở tổng quan nhân vật; nhân vật cũ tính theo trung bình chủng tộc. `bsAddSperm` khi đưa vào thì kết toán độ khớp theo thể hình hai bên (vừa khớp, hơi chênh, rõ ràng không hợp, cực không cân xứng, thể hình cách biệt), bên nào lớn hơn thì viết thành khó dung nạp hoặc khó lấp đầy, chênh rõ hoặc có biến thân mới nhắc tuyến chính. Truyền được `maleBodySize` để điền thể hình Tinh phương (chủng tộc tùy cá thể như gián to bằng người phải nhờ nó, lời nhắc theo dõi liệt kê các chủng tộc này theo thiết lập hiện tại của Bách khoa), `femaleAltForm`／`maleAltForm` để dùng trạng thái biến hóa, `sizeBridge` để xóa chênh thể hình bằng phép thuật, biến hình. Thể hình Tinh phương ghi trên ghi chép tinh dịch, khi thụ thai thì lưu vào bản chụp bên cha của thai, sinh ra thì ở lại trên người con; khi con đăng ký, cha mẹ thuộc chủng tộc tùy cá thể tham gia tính trọng số bằng thể hình thật. Hệ số cân nặng thai lúc thụ tinh đổi sang xét chênh thể hình giữa bên cha và người mang, mỗi cấp chênh nhân 2^0.25, giới hạn trong 0.5–2, nên con của Cự Nhân mang trong cơ thể mẹ nhỏ sẽ nặng hơn, khó sinh hơn; một bên có thể hình biến đổi được hoặc chưa ghi thì vẫn dùng mạnh yếu của sức chịu tải, phạm vi cũng đổi thành 0.5–2 (trước đây 0.625–1.6).
- Chi tiết gia phả hiện thể hình. Người cha qua đường chưa đăng ký, chỉ cần hồ sơ con cái có chủng tộc hoặc thể hình bên cha thì bấm mở xem được chủng tộc, huyết thống, thể hình và con cái, không còn bị vô hiệu hết; người cùng thế hệ với trung tâm như bạn đời thì thế hệ ghi là “cùng vai”, không còn ghi nhầm “bản thân”.

### Sửa lỗi

- Đăng ký, ghi lại theo dõi và các lần lưu khác mà nhanh chóng tải lại trang, hoặc cùng lúc mở thẻ trình duyệt khác, thì dữ liệu có thể mất, cả ba vật chủ đều tái hiện được. Lưu thiết lập của SillyTavern vốn phải đợi khoảng 1 giây, rồi nén cả bộ thiết lập mới gửi, tải lại trước đó thì chưa ghi; nay tiện ích chỉ gộp các lần lưu liên tiếp trong 0.05 giây rồi ghi ngay, tệp cạnh cuộc trò chuyện của TauriTavern／Luker cũng vậy, còn lần lưu chưa ghi xong mà rời trang thì hiện hộp xác nhận. Thẻ trình duyệt kia đang cầm dữ liệu cũ thì lưu một lần là đè mất dữ liệu mới; nay mỗi cuộc trò chuyện ghi một phiên bản lưu, thẻ khác đã lưu bản mới hơn thì thẻ cũ đọc lại dữ liệu mới nhất trước, không lấy bản cũ đè lên, lưu xong cũng báo cho các thẻ khác đồng bộ. Chỉ bao gồm các thẻ của cùng một trình duyệt, điện thoại và máy tính cùng mở thì vẫn có thể đè nhau.
- Khi đăng ký mở màn, đa thai cùng trứng do nhiều trứng thụ tinh mỗi trứng tự phân tách (ví dụ tứ thai trai＋tam thai gái) trước đây bị gộp thành một nhóm, dùng chung một túi thai. Nay mô hình đăng ký dùng được `identicalGroup` để phân biệt các trứng thụ tinh, không cho nhóm thì cũng tự chia theo bên cha, chủng tộc và giới tính; một nhóm quá 4 thai thì tự tách, giới tính, bên cha, chủng tộc trong nhóm thống nhất theo thai đầu. “Song sinh cùng trứng” ở trang Đăng ký đổi tên thành “đa thai cùng trứng”, mấy nhóm, mỗi nhóm mấy thai thì viết trong thiết lập bổ sung của nhân vật; phần cưỡng chế cùng trứng khi tiêm gỡ lỗi cũng chỉ định được từng trứng tách mấy thai (ví dụ `4,3`).

Phạm vi kiểm chứng từng tầng và kết quả trên máy thật có trả phí xem [ghi chép kiểm chứng v115](docs/v115-verification.md).

## v1.1.4

### Thêm mới và điều chỉnh

- Thêm 8 chủng tộc dựng sẵn, đều có biểu tượng gia phả, chủng tộc dựng sẵn tăng thành 81:
  - **Drow** (thai sinh): ám tinh linh, trị số như Tinh Linh, nhưng dễ thụ tinh hơn, khó sinh hơn.
  - **Minotaur** (thai sinh): á nhân hệ bò, tráng hán đầu bò và nữ ngưu nhân đều thuộc loại này, không viết là Thú Nhĩ tộc-bò nữa; sức chịu tải cao nhất trong thai sinh, lượng sữa theo đó cũng cao nhất, làm bên cha cũng dễ chi phối đời sau hơn.
  - **Ma tộc** (thai sinh): tộc duệ phàm thế trong cơ thể sinh sẵn cơ quan ma lực, trời sinh giỏi phép thuật, tách với Ác Ma của ma giới.
  - **Hạt La thị** (noãn thai sinh): á nhân mang đuôi bọ cạp, càng và giáp xác, phần hình người nhiều hơn Arachne.
  - **Byakhee** (noãn sinh): quyến tộc của Hastur, sứ ma có cánh xuyên được hư không giữa các vì sao, đối lập với hệ Cthulhu của Thâm Tiềm Giả. Trong tộc đa phần là giống cái, di truyền Hùng hạch: nữ giới mang thai con ngoại tộc thì sinh ra ngoại tộc thuần chủng, vì vậy thành mẹ mang thai cho chủ nhân và tín đồ sai khiến; thai kỳ ngắn, thường kèm noãn kèm.
  - **Hydra** (thai chuyển noãn sinh): long tộc nhiều đầu, nhiều đầu vẫn là một cá thể, không thuộc loài đa thai; nổi tiếng về tái sinh, là tộc hồi phục hậu sản nhanh nhất trong thai chuyển noãn sinh, nhưng khó thụ thai, khó sinh.
  - **Hoa Căn Uẩn Đào** (noãn thai sinh): linh thực tộc hệ tu tiên, trong thai do hạt giống nảy mầm kết đào; giống cái sinh ra là tiên đào nương, giống đực là nhân sâm tinh trông như Mandrake, noãn kèm là sâm non đào non, mỗi thai thường kèm 1 quả. Di truyền Thư hạch, đực cái nghiêng về cân bằng, thai kỳ thuộc loại dài nhất trong noãn thai sinh, không rụng trứng do cực khoái, nhưng phân tách cùng trứng thì thường gặp.
  - **Hạch Diễm tộc** (bất định hình): sinh mệnh plasma mang ngọn lửa nhiệt hạch trong cơ thể, chín phần mười trong tộc là giống đực. Di truyền Thư hạch: bên cha chỉ là cơ duyên châm lửa, vật chất và hình mạo của con tới từ mẹ, đời sau sinh với tộc khác thuận theo chủng tộc mẹ, chỉ mẹ Hạch Diễm tộc mới sinh được thuần chủng; thai kỳ dài, dễ thành song thai khác trứng, nhưng không bao giờ phân tách cùng trứng.
- Thêm loại phái sinh thứ 13 **Chú Phược**: tiên tổ lập ước với một tồn tại nào đó, lời nguyền truyền đời theo huyết mạch, gần như cả gia hệ đều là tà thuật sư đã ký khế ước; mục con ghi được chủ khế ước, như `咒缚-深渊`. Tốc độ di truyền là mức trần của hệ thống, khó thoát nhất trong các loại phái sinh; trị số dao động là “chú thực”, cực dương là chú ấn phản phệ, cực âm là khế nợ truy đòi. Chủ khế ước luôn theo bên cạnh, đời sau do khế ước nuôi bằng sữa, nên miễn bầu bạn và căng sữa. Khung gia phả là xiềng xích hai bên và khóa khế ước ở đáy.
- Nhân tộc đổi thành chủng tộc bình thường: trang “dị chủng” của Bách khoa đổi tên thành “chủng tộc”, số lượng gồm Nhân tộc là 81; Nhân tộc xếp ở nhóm thai sinh, chỉnh được tham số và đoạn tả ngắn như chủng tộc khác, cũng bỏ đánh dấu được trong danh mục lời nhắc. Chuẩn so sánh “lấy Nhân tộc làm 1” của các tham số cố định dùng trị số mặc định của Nhân tộc (kinh kỳ 28 ngày, thai kỳ 280 ngày, hậu sản 56 ngày), không bị ghi đè Nhân tộc ảnh hưởng; “áp dụng trị số Nhân tộc” đổi tên thành “áp dụng trị số mặc định Nhân tộc”.
- Giải thích sinh lý của Nhân tộc chỉ gửi vào lời nhắc khi danh mục có đánh dấu Nhân tộc: thiết lập kỳ ảo dùng nó để so với chủng tộc khác, bỏ đánh dấu thì để thường thức của mô hình và chuẩn mực thế giới xử lý Nhân tộc; giải thích sinh lý của chủng tộc khác không bị danh mục ảnh hưởng. “Tả thực hiện đại” dọn trống danh mục, Nhân tộc cũng không gửi. Danh mục lưu từ trước 1.1.3 không có Nhân tộc: có đánh dấu mục nào thì tự bù Nhân tộc, đã dọn trống hết thì vẫn không gửi.
- Cập nhật biểu tượng gia phả: Thú Nhĩ tộc đổi thành chuột nhìn nghiêng, Ngư Nhân đổi thành kỳ giông sáu sừng, Quái Ngư loại đổi thành cá mút đá, Độc Cư Trùng tộc đổi thành bọ ngựa, Slime đổi thành thạch trên đĩa.
- Phân bổ lại Hùng hạch và Thư hạch, mỗi loại 8 tộc, và chia theo tỷ lệ giới tính thành từng loại quần tộc:
  - Hùng hạch: Goblin, Thâm Tiềm Giả, Hải Mã tộc (giống đực là chính, lấy tộc khác làm mẹ mang thai); Quái Thú loại, Quái Điểu loại, Quái Ngư loại (phụ hệ); Nguyệt Thố, Byakhee (giống cái là chính, con do nữ giới sinh đều theo tộc cha, thành mẹ mang thai mà các tộc tranh giành).
  - Thư hạch: Mị Ma, Xã Hội Trùng tộc, Tinh Kiển tộc (mẫu hệ); Tâm Yểm, Medusa, Hoa Căn Uẩn Đào (con luôn theo tộc mẹ); Mộng Ma, Hạch Diễm tộc (giống đực gieo giống khắp nơi, con vẫn theo tộc mẹ).
  - Thâm Tiềm Giả, Nguyệt Thố từ thường đổi thành Hùng hạch; Thâm Tiềm Giả không lai được, đổi thành “noãn sinh giả dạng thai sinh” cho sát nguyên tác: thai kỳ bằng Nhân tộc, mọc mô giống nhau thai nhưng dưỡng chất vẫn từ noãn hoàng, luôn sinh kèm màng bọc, xé rách màng trứng tức là sinh non, bỏ qua thời gian ấp dài bằng hồi phục hậu sản (hệ số hồi phục từ 0.96 đổi thành 2), nên đứa trẻ sinh ra không khác gì Nhân tộc, trưởng thành rồi nghe tiếng gọi biển sâu mới dần hiện nguyên hình; Cẩu Đầu Nhân từ Hùng hạch đổi thành thường; tỷ lệ giống đực của Medusa từ 20% đổi thành 50%. Nhân hình được phán ngay lúc thụ thai, thai đã ở trong bụng giữ chủng tộc cũ.
- Một số chủng tộc đổi tên cho quy tắc đặt tên nhất quán: tên gốc thần thoại và yêu quái không thêm hậu tố, tên mang tính mô tả thì thêm “tộc”, tên dịch thông dụng của á nhân hình người thì giữ “nhân”.
  - Bách Túc Cơ → Bách Túc thị (trong tộc cũng có giống đực), Thực Vật Á Nhân → Thực Vật tộc, Chân Khuẩn Á Nhân → Chân Khuẩn tộc (không nhất thiết hình người), Nguyệt Thố tộc → Nguyệt Thố, Sư Thứu tộc → Sư Thứu (tên gốc chính là tên loài), Oa Nhân → Oa tộc (tránh nhầm “người nhái lặn”), Điểu Nhân → Điểu tộc (tránh nghĩa xấu trong khẩu ngữ), Thú Nhân → Orc (“thú nhân” hay bị hiểu là tai thú hoặc furry, “bán thú nhân” cũng khớp với Orc).
  - Tên cũ vẫn nhận ra: mô hình hoặc người dùng viết tên cũ, phồn thể hay giản thể, đều khớp cùng một chủng tộc. Bản lưu cũ khi nạp thì tên chủng tộc trong nhân vật, tinh dịch, thai nhi, con và bản chụp quay lui được viết lại một lần thành tên mới, phần ghi đè Bách khoa và đánh dấu danh mục cũng chuyển theo.
- Tên của mọi chủng tộc dựng sẵn và loại phái sinh đều viết được bằng phồn thể hoặc giản thể, ví dụ tên phồn thể của Miêu Hựu, Chú Phược, Cơ giới đều khớp với tên giản thể tương ứng.
- Đoạn tả ngắn của Tinh Linh, Thú Nhĩ tộc, Ác Ma đổi thành chỉ tới chủng tộc mới tương ứng.
- Sức chịu tải của Dullahan từ 3 giảm còn 1.2: đầu rời thân không liên quan tới gánh nặng thai kỳ, tiết sữa. Nhân vật đã đăng ký giữ trị số cũ, Dullahan đăng ký về sau mới dùng trị số mới.
- Sức chịu tải của Cự Nhân từ 1 tăng lên 2.5: vẫn khó thụ thai, khó sinh, nhưng thân hình khổng lồ gánh thai kỳ dư sức, thành chủng tộc duy nhất “khó thụ thai, chịu tải cao” của nhóm thai sinh. Nhân vật đã đăng ký cũng giữ trị số cũ.
- Trước đây hệ số hồi phục hậu sản của 16 chủng tộc cùng là 6 (khoảng 336 ngày), nay giãn ra theo chủng tộc: Không Kình 12; Hải Yêu, Đông Phương Long, Bảo Thạch Nhân 10; Bạch Trạch 9; Cự Nhân, Kỳ Lân, Thạch Tượng Quỷ 8; Tây Phương Long 7; Đại Thú tộc giữ 6; Dạ Xoa, Ngư Nhân, Tinh Kiển tộc, Tâm Yểm 5; Phượng Hoàng tắm lửa tái sinh đổi thành 3. Hải Mã tộc thai nghén bằng túi ấp của giống đực, sau sinh rất nhanh mang thai lại được, từ 6 giảm còn 0.5 (khoảng 28 ngày). Thời gian hồi phục chỉ tính ngay lúc sinh hoặc sẩy, nhân vật đang hồi phục không bị ảnh hưởng, lần sinh sau mới dùng trị số mới.
- Hiệu chỉnh lại thụ tinh tự nhiên. Trước đây xác suất thụ tinh trên người Nhân tộc phơi nhiễm khoảng 4 giờ là tới 100%, quan hệ một lần ở kỳ rụng trứng gần như chắc chắn mang thai, hơn 90% là song thai; nay xác suất tiến gần theo thời gian phơi nhiễm nhưng không bao giờ thành chắc chắn, Nhân tộc quan hệ một lần ở kỳ rụng trứng (lượng tinh dịch 20) thì cả chu kỳ khoảng 30% thụ thai, quan hệ mỗi ngày trong kỳ rụng trứng thì khoảng 55–60%. Mỗi trứng tự phán ở mỗi lần đẩy, đa thai do số trứng quyết định.
- Rụng trứng đổi thành: mỗi chu kỳ tự nhiên chỉ rụng 1 trứng (mọi chủng tộc). Khuynh hướng rụng trứng thêm chỉ tác dụng khi cực khoái, mỗi trứng trong khuynh hướng rụng với xác suất “sinh lực hiện tại ÷ giới hạn sinh lực”, mệt rũ thì cực khoái cũng khó rụng trứng. Rụng trứng do cực khoái mỗi chu kỳ có hai cơ hội: trước giai đoạn hoàng thể một lần (trong kỳ rụng trứng không kích hoạt lặp lại nữa), vào giai đoạn hoàng thể thì làm mới thêm một lần, có thể thụ tinh ở kỳ rụng trứng rồi mang thêm vài thai; trứng rụng ở giai đoạn hoàng thể mà chu kỳ đó không thụ tinh, nếu giữ được tới lúc làm tổ thì ở lại tới thai kỳ đầu để thụ thai dị kỳ. Chủng tộc mắn bình thường lấy đơn thai làm chính, cực khoái rồi quan hệ mới thành lứa.
- Giảm tỷ lệ phân tách cùng trứng, đa thai đổi sang lấy khác trứng do cực khoái làm chính: Nhân tộc từ 5% giảm còn 1%; Thú Nhĩ tộc, Goblin, Mị Ma, Mộng Ma, Bán Thân Nhân, Nguyệt Thố, Oa tộc, Hải Quát Du tộc giảm còn 10%; Dạ Xoa từ 50% giảm còn 3%, song thai hiếm như Nhân tộc, đoạn tả ngắn bổ sung “trong tộc coi là điềm chẳng lành” và truyền thuyết bán quỷ; Hydra từ 60% giảm còn 5%. Orc giữ 50%; Slime, Bảo Tương Quái, Thủy Mẫu tộc, Shoggoth, Chúc Linh, Hoa Căn Uẩn Đào, Ngụy Nhân, Ảnh Ma vốn đặc trưng ở phân tách thì giữ trị số cũ. Hệ số xác suất thụ thai dị kỳ hiệu chỉnh lại theo xác suất thụ tinh mới, giữ mức khoảng 8% mỗi ngày sau khi Nhân tộc quan hệ.
- Khi mang đa thai khác chủng, thai kỳ đổi thành lấy thai chậm nhất (trước đây là trung bình các thai, thai Nhân tộc và thai Quái Điểu loại cùng mang sẽ cùng ra đời vào khoảng ngày 147). Độ khó sinh nở vẫn lấy trung bình, dùng cho giai đoạn chuyển dạ 1, 3; Giai đoạn chuyển dạ 2 thì từng thai dùng độ khó của chính thai đang sinh, đa thai cùng tộc không bị ảnh hưởng.
- Trang “chuẩn mực” của Bách khoa thêm công tắc “thế giới tả thực”, thay cho nút “Tả thực hiện đại” trước đây: bật lên thì chỉ có Nhân tộc, không gửi danh mục chủng tộc và loại phái sinh, sinh lý chủng tộc, noãn kèm, giải thích phôi hình, lời nhắc theo dõi và đăng ký cũng bỏ phần giải thích trường và ví dụ phi nhân về loại phái sinh, huyết thống, noãn kèm, lời nhắc hệ thống theo dõi của truyện toàn Nhân tộc ít đi khoảng 19%. Chỉ giảm lời nhắc, không đổi phép tính nào; lưu toàn cục hoặc gắn vào thẻ nhân vật được.
- Gia phả của thế giới tả thực không còn toàn bàn tay Nhân tộc: chân dung đổi sang một bộ biểu tượng giai đoạn đời người theo sự lớn lên của cây, phụ đề đổi thành tên giai đoạn, không hiện chủng tộc và huyết mạch. Bên cha chưa đăng ký là Tinh phương (nhị đực), mẹ nguồn trứng chưa đăng ký là Noãn phương (hoa); người có tuổi chia thành trẻ sơ sinh 0–2, trẻ em 3–11, thiếu niên 12–17 (từ lần hành kinh đầu), người lớn 18–44, trung niên 45–59 (từ mãn kinh), cao niên từ 60, lần lượt là mầm non, cây con, nụ, cây mùa hạ, cây mùa thu, cành mùa đông. Không xét ra giai đoạn thì lùi về chữ đầu của tên.
- Ba công cụ thai kỳ đặc biệt là mang thai hộ／tiêm trứng, hồi quy vào thai, diên sản mỗi thứ có công tắc riêng, mặc định bật hết. Công cụ đã tắt thì không cung cấp cho mô hình theo dõi, giải thích trạng thái liên quan cũng không gửi; công tắc và thế giới tả thực độc lập với nhau, thế giới tả thực cũng giữ riêng một mục được.
- Miễn nhu cầu của loại phái sinh từ ba mục đổi thành hai mục, chỉ miễn nhu cầu mà thể chất không dùng tới, tổ hợp của 13 loại không trùng nhau; Flux thành một mục riêng, không thế chỗ nhu cầu thường nữa:
  - Tu Luyện: đói, bầu bạn; Ma Đạo: ngủ, mùi cơ thể; Yêu Quái: đói, mùi cơ thể; Thần Kỳ: bài tiết, ngủ; Bất Tử: ngủ, căng sữa; Huyết Tộc: đói, bài tiết; Tinh Tế: ngủ, bầu bạn; Cơ giới: đói, căng sữa; Khí Linh: đói, ngủ; Biến Dị: căng sữa, mùi cơ thể; Tự Liệt: mùi cơ thể, bầu bạn; Thú Hóa: bài tiết, mùi cơ thể; Chú Phược: căng sữa, bầu bạn.
  - Thú Hóa đổi thành có theo dõi căng sữa, giải thích thú tính không còn gồm căng sữa; tin tức tố của Tự Liệt bao gồm mùi cơ thể.
  - Nhu cầu mới bắt đầu theo dõi của nhân vật phái sinh sẵn có thì tính từ 0.
  - Trong bảng theo dõi, Flux của nhân vật phái sinh nằm giữa chiếm hai hàng trên dưới, bốn nhu cầu chia hai bên.

### Sửa lỗi

- Trứng còn lại ở giai đoạn hoàng thể và kỳ rụng trứng, khi đẩy nguyên ngày thì bị trừ trước rồi mới phán thụ tinh, không trứng nào tới lượt; nay thụ tinh trước rồi mới trừ.
- Phôi thụ tinh quá muộn ở giai đoạn hoàng thể sẽ tiếp tục chờ làm tổ trong kỳ kinh nguyệt, thành trạng thái “hành kinh mà lại mang thai”; nay kinh nguyệt tới thì trứng thụ tinh chưa làm tổ bị thải ra theo.
- Mô hình theo dõi không biết biểu thị cực khoái thế nào: truyện viết nhân vật cực khoái thì mô hình chỉ hạ ham muốn, rụng trứng do cực khoái chưa bao giờ kích hoạt, song thai khác trứng gần như không xuất hiện. `bsUpdateCharacterStatus` thêm `orgasm`, truyền vào thì đẩy đầy ham muốn và kết toán rụng trứng do cực khoái, sau đó ham muốn về 0; chu kỳ này đã rụng trứng hoặc chủng tộc không rụng trứng thì cũng về 0, không dừng ở giới hạn.
- Khi thẻ nhân vật không viết rõ tuổi, mô hình đăng ký hay bỏ trống tuổi, nhân vật rơi về mặc định 15 tuổi (ví dụ Huyết Tộc chỉ viết “ngoại hình hơn hai mươi tuổi”). Lời nhắc đăng ký đổi thành bắt buộc điền tuổi: suy từ thẻ nhân vật, sách thế giới và hội thoại, giống trường sinh thì ước số tuổi thật theo thiết lập.
- Đúng lúc chuyển thẻ nhân vật, vật chủ chưa cho ID cuộc trò chuyện, tiện ích lập một trạng thái trống dưới khóa tạm kiểu “chỉ mục nhân vật:solo” rồi lưu vào thiết lập, mỗi lần đổi thẻ có thể thêm một vỏ rỗng vô chủ. Khóa tạm nay chỉ cho trạng thái trống không ghi xuống đĩa; khi nạp thiết lập cũng dọn các vỏ rỗng khóa tạm do bản cũ để lại, hoàn toàn không có dữ liệu, cái có nội dung thì không động.
- Lời nhắc thụ tinh thành công và dữ liệu thai trước khi làm tổ trước đây được gửi cho mô hình chính, nên mô hình chính cho nhân vật có dấu hiệu mang thai, đi thử thai chỉ hơn mười ngày sau thụ tinh. Trước khi làm tổ thì mô hình chính không thấy những thứ này, làm tổ vào thai kỳ đầu rồi mới thấy; mô hình theo dõi không bị ảnh hưởng.
- Phôi ở thai kỳ đầu nổi theo thai máy, mới làm tổ mấy ngày đã hiện lời nhắc kiểu “thai thứ 1 xuống vị trí thấp của tử cung”. Thai kỳ đầu không còn nổi, trở mình hay phát lời nhắc vị trí, từ thai kỳ giữa mới hoạt động.
- Đang mở một cuộc trò chuyện mà xóa cuộc trò chuyện khác thì dữ liệu theo dõi của cuộc hiện tại bị dọn sạch: sự kiện xóa của SillyTavern truyền chuỗi tên tệp trò chuyện, tiện ích không nhận ra thì lùi về dọn cuộc hiện tại. Nay chỉ dọn đúng cuộc bị xóa theo tên tệp, không nhận ra thì không dọn.
- Truyện viết cơn gò đều, sắp sinh, mà chuyển dạ không khởi phát: lời nhắc theo dõi không nói áp lực tử cung phải phối hợp thế nào. Nay lâm bồn kỳ hoặc quá hạn mà có dấu hiệu khởi phát thì lời nhắc yêu cầu đẩy áp lực tử cung gần tới giới hạn, hệ thống vào Tiền triệu chuyển dạ ngay (không cảnh báo trước một lượt nữa); truyện đi nhanh hơn thì dùng `descend` để rút ngắn tiền triệu. Đầu và giữa thai kỳ thì không làm vậy.
- Thời lượng Tiền triệu chuyển dạ trước đây là 48 giờ nhân độ khó sinh nở, long tộc phải đợi 8 ngày, Phượng Hoàng 10 ngày mới vào chuyển dạ. Tiền triệu đổi thành cố định 48 giờ; thời gian đẻ khó để dành cho chính chuyển dạ (long tộc khoảng ba ngày ba đêm).
- Mô hình chính hay viết xong cả cuộc sinh một hơi trước Giai đoạn chuyển dạ 2, mô hình theo dõi chỉ có thể ghi bù bằng `bsChildbirth`, kết quả ghi thành sinh phẫu thuật. Từ lâm bồn kỳ tới Giai đoạn chuyển dạ 1, mô hình chính nhận lệnh “cấm miêu tả thai ra đời”; `bsChildbirth` thêm `mode=natural`, truyện đúng là sinh tự nhiên thì dùng nó để đồng bộ, ghi thành sinh tự nhiên.
- 1.1.3 nói độ khó ngôi thai của thai chuyển noãn sinh đã đổi thành giống noãn sinh, thật ra bị quy tắc cũ chặn nên chưa từng có hiệu lực: thai chuyển noãn sinh luôn là ngôi thuận nào cũng 1.5, lệch càng nhiều càng khó. Nay thai chuyển noãn sinh giữ quy tắc riêng nhưng bổ sung 1.0: ngôi đầu, ngôi mông 1.0, ngôi ngang 1.5, lệch khỏi ngôi thuận gần nhất quá 5° thì mỗi độ cộng 0.075, cao nhất 2.25; đòi căn thẳng hơn noãn sinh (không nằm ngang thì cố định 1.33).
- Phạm vi phán ngôi ngang ở phía 270° bị lệch 10° (viết thành 265–285°, phía 90° là 75–105°), nên cùng độ nghiêng mà hai phía khó khác nhau, ngôi ngang thẳng và lệch nhẹ của noãn thai sinh cũng bị đảo. Nay hai phía đều lấy 90°, 270° làm tâm, mỗi bên ±15°; tắc cứng do ngôi ngang của thai sinh, noãn thai sinh và độ khó ngôi thai của các phôi hình cũng căn theo.
- Khi chế độ sách thế giới là “tuyến chính”, yêu cầu theo dõi sao chép nguyên tin nhắn hệ thống của tuyến chính, không giới hạn kích cỡ; ngữ cảnh tuyến chính đặt lớn hơn API theo dõi (ví dụ tuyến chính 2 triệu, phía theo dõi 1.048 triệu) thì báo API 400 “input token count exceeds”. Trang Hệ thống thêm “giới hạn số chữ sao chép tuyến chính” (mặc định 40 vạn chữ, 0 là không giới hạn, lưu vào nhóm cấu hình API): vượt thì lược tin nhắn sao chép cũ trước, rồi cắt tin nhắn hệ thống, và hiện thông báo.
- Trang Hệ thống bỏ “thời điểm kích hoạt”, theo dõi tự động luôn chạy sau khi AI trả lời. Với `after_user` (người dùng vừa gửi là theo dõi) thì tuyến chính đã soạn xong lời nhắc và đang sinh, kết quả theo dõi không kịp lượt này; thụ thai, sinh nở, thay đồ mà AI viết ở lượt này cũng phải đợi người dùng gửi lần sau mới được ghi, còn tranh thứ tự với sao chép tuyến chính, giải tích MVU. Thiết lập cũ chọn `after_user` thì khi nạp tự đổi về sau khi AI trả lời.
- Trang Hệ thống bỏ “chế độ cập nhật đầy đủ bsSetDescription”, đổi thành quy tắc cố định: cập nhật mô tả thì luôn mang về mọi trường con đã có của trường đó. Trước đây chế độ đầy đủ yêu cầu “có một trường không chắc thì cả cột không cập nhật”, mô hình vì vậy hay bỏ cả cột; nay trường không chắc thì chép nguyên văn, trường khác vẫn cập nhật.
- Khi Bách khoa sửa chủng tộc dựng sẵn, cột đoạn tả ngắn nay điền sẵn nội dung đang có hiệu lực (khi sửa thẻ nhân vật là phần ghi đè toàn cục, không có thì là dựng sẵn), sửa thẳng trên câu gốc được; chưa sửa mà lưu thì không sinh ghi đè. Xóa trống trường tức là dùng tiếp toàn cục hoặc dựng sẵn, không đặt đoạn tả dựng sẵn thành trống được.

Phạm vi kiểm chứng từng tầng và kết quả trên máy thật có trả phí xem [ghi chép kiểm chứng v114](docs/v114-verification.md).

## v1.1.3

### Thêm mới và điều chỉnh

- Thiết lập thế giới gắn được vào thẻ nhân vật ở `data.extensions.bs_biotracker`, xuất／nhập theo thẻ. Chủng tộc, loại phái sinh và chuẩn mực sinh sản gộp từng trường theo thứ tự thẻ > toàn cục > dựng sẵn; danh mục lời nhắc và chuẩn mực thế giới thì thẻ thay nguyên bộ. Bách khoa chọn được sửa toàn cục hay thẻ nhân vật hiện tại, hiện nguồn của trường, dọn phần ghi đè của thẻ thì lùi về toàn cục; trò chuyện nhóm chỉ dùng toàn cục. Vật chủ không hỗ trợ ghi thẻ thì giữ chức năng đọc.
- Đồ giám kỹ năng và chuẩn mực lưu được thành hạt giống kỹ năng của thẻ, không gồm ID cuộc trò chuyện, cấp nhân vật, kinh nghiệm hay thiên phú. Cuộc trò chuyện mới có đồ giám trống, chuẩn mực trống thì tự mang vào một lần; trang kỹ năng cũng gộp tay, lưu vào thẻ hoặc dọn hạt giống của thẻ được, kỹ năng sẵn có của cuộc trò chuyện thì giữ. Dọn trống đồ giám của cuộc trò chuyện rồi thì không tự mang lại; hệ thống kỹ năng tắt thì không mang vào.
- Thiết lập của thẻ chỉ nhận trường đã biết và lọc sạch kiểu dữ liệu, trị số; ghi thẻ giữ nguyên trường mở rộng khác, các thao tác trên cùng thẻ xếp tuần tự. Phép xóa khi gộp sâu của SillyTavern và TauriTavern dùng dấu rõ ràng, và khi vật chủ có giao diện đọc thì đối chiếu kết quả lưu.

- Phôi hình của thai lai đổi thành do thành phần huyết mạch cao nhất quyết định; bằng nhau thì lấy bên có thai kỳ dài hơn, vẫn bằng thì lấy bên có tỷ lệ phía mẹ (nguồn trứng) cao hơn. Trước đây luôn lấy thành phần có thai kỳ dài nhất, ví dụ thai có 75% Thâm Tiềm Giả cũng vì mang huyết mạch Nhân tộc mà thành thai sinh, nay là noãn sinh; mỗi bên một nửa thì vẫn lấy Nhân tộc có thai kỳ dài hơn, là thai sinh. Thai đã ở trong bụng giữ phôi hình cũ.
- Noãn sinh và thai chuyển noãn sinh khi ra đời là trứng, không còn áp phương vị cơ thể của thai: không miêu tả lưng thai, không bị chẩm sau làm chậm, không khóa nhau song thai, cũng không chỉ định lưng thai được.

### Sửa lỗi

- Luker 2.8 nạp lại hoặc chuyển về cuộc trò chuyện thì không đọc được dữ liệu theo dõi của cuộc đó, giao diện thành trống, sau đó hễ lưu là đè mất dữ liệu cũ. Đọc ghi dữ liệu cuộc trò chuyện của Luker 2.8 đổi thành trả vỏ `{ok, state}`, thất bại thì không ném lỗi, còn tiện ích vẫn đọc theo định dạng cũ. Nay định dạng cũ của 2.7 và định dạng mới của 2.8 đều đọc được; đọc thất bại thì không coi là “không có bản lưu”, ghi thất bại cũng không còn coi là đã lưu.
- Song thai khóa nhau không gỡ được: cảnh báo đẻ khó bảo mô hình theo dõi xoay một thai, mà không nói thai đã vào khung chậu nhiều nhất chỉ xoay được 30°, mô hình xoay 90° bị từ chối hẳn, truyện đã sinh con mà trạng thái vẫn kẹt ở khóa nhau. Cảnh báo và giải thích `rotate` nay ghi rõ giới hạn và cho ví dụ; gỡ khóa nhau (hoặc tắc khác) rồi thì “cảnh báo đẻ khó”, “chuyển dạ liên tục bị cản” cũng không để lại cho phần kể ở lượt sau.
- Khi một lần đẩy thời gian vượt sang giai đoạn mới, hé lộ thai dị kỳ, cảnh báo đẻ khó xảy ra trong cùng khoảng đó bị “đã vào giai đoạn nào đó” đè mất, mô hình chính không nhận được; nay cả hai đặt song song.
- Khi ghi danh, “một phần tám máu rồng, còn lại không rõ” bị coi thành rồng, người mỗi bên một nửa. Lời nhắc đổi thành minh họa hai cách viết: phần còn lại đã biết thì viết đủ, không rõ thì chỉ viết phần đã biết (như `1/8 Tây Phương Long`), còn lại ghi là không rõ.
- Mỗi lần theo dõi mang vài tin nhắn gần nhất làm tình tiết trước, nhưng không đánh dấu tin nào đã kết toán, mô hình có thể tính việc của lượt trước thêm lần nữa (đo thật thì kinh nghiệm luyện kiếm bị cộng lặp ở lượt sau, lên thừa một cấp). Nay tin đã phân tích được đánh dấu đã kết toán, lời nhắc yêu cầu chỉ kết toán cho tin mới.
- Trong cùng một loạt gọi công cụ, đẩy thời gian trước (thai có thể đổi chỗ) hoặc bớt một thai trước thì `fetusIndex` của công cụ sau trỏ sang thai khác; đo thật thì tế ti lấy đi “thai gái gầy nhỏ nhất”, kết quả gỡ mất thai trai. Nay số thứ tự luôn đọc theo thứ tự nhìn thấy lúc bắt đầu loạt đó, thai đó không còn thì từ chối.
- TauriTavern 2.3 khi chưa mở cuộc trò chuyện nào mà lấy bộ điều khiển trò chuyện thì ném lỗi, tiện ích lưu thiết lập cũng thất bại theo (ví dụ chưa chọn nhân vật đã sửa cài đặt ở trang Hệ thống); nay coi là không có cuộc trò chuyện, vẫn lưu thiết lập như thường.
- Cuộc trò chuyện từng mở trên TauriTavern／Luker nhưng chưa bao giờ có dữ liệu theo dõi thì bị ghi vào một tệp trạng thái theo dõi trống; nay cuộc đã xác nhận không có bản lưu thì không ghi trạng thái trống, đã từng ghi dữ liệu rồi dọn thì vẫn lưu như thường.
- Đúng lúc chuyển thẻ nhân vật, khi vật chủ chưa cho ID cuộc trò chuyện, phép kế thừa nhánh của cuộc trò chuyện mới sao chép trạng thái cuộc trước vào khóa tạm, để lại bản sao vô chủ trong thiết lập; nay chỉ kế thừa sau khi lấy được ID thật.

### Tương thích

- Cấu trúc bản lưu của cuộc trò chuyện lên phiên bản 6, cuộc trò chuyện cũ và bản chụp tầng được đánh dấu đã xử lý hạt giống kỹ năng, tránh nâng cấp xong tự dưng thêm kỹ năng. TauriTavern／Luker xác nhận dữ liệu lưu của từng cuộc trước, rồi mới mang hạt giống vào; không đọc được thì không ghi đè bằng trạng thái trống.
- Trước khi nâng cấp hãy sao lưu cuộc trò chuyện và thiết lập tiện ích; SillyTavern là `data/<tên người dùng>/settings.json`, TauriTavern／Luker thì phải sao lưu thêm dữ liệu lưu theo từng cuộc trò chuyện. Lùi về bản cũ thì không bảo đảm giữ dấu đã xử lý hạt giống.

Cách làm và phạm vi kiểm chứng từng tầng xem [ghi chép kiểm chứng v113](docs/v113-verification.md).

## v1.1.2

### Thêm mới và điều chỉnh

- Thêm phần trăm huyết thống, đời sau lai kế thừa mỗi bên một nửa theo nguồn trứng và nguồn cha thật, phần cùng tộc cộng lại: nửa Tinh Linh × Nhân tộc được Tinh Linh 25%, Nhân tộc 75%, lai lại với Nhân tộc thì Tinh Linh 12.5%. Tỷ lệ được giữ tới khi sinh, đăng ký con cái và gia phả, tổng quan nhân vật, dữ liệu thai và máy tính đời sau cũng hiện; chủng tộc đăng ký điền được `1/4 Tinh Linh x3/4 Nhân tộc` hoặc `Tinh Linh 25%x Nhân tộc 75%`.
- Tham số sinh lý đổi thành tính trọng số theo tỷ lệ huyết thống; thai kỳ đổi ra ngày trước rồi mới tính, noãn kèm vẫn dùng trung bình nhân có trọng số theo thang cả đàn. Thành phần lưỡng tính cộng lại từ 25% trở lên thì đời sau mới cố định lưỡng tính, tổ tiên chỉ còn chút huyết thống lưỡng tính thì đổi theo tỷ lệ giới tính của các thành phần còn lại. Quy tắc nhân hình đặc biệt và phôi hình sẵn có được giữ, loại phái sinh không chiếm phần chủng tộc; mang thai hộ không trộn huyết thống người mang, thai trong thai lấy thai vật chủ làm mẹ di truyền, phân tách cùng trứng sao chép tỷ lệ, thể khảm tính trọng số theo số phôi nguồn. Chi tiết xem [giải thích tỷ lệ huyết thống](docs/bloodline-percentages.md).
- Chân dung của thẻ gia phả đổi thành biểu tượng chủng tộc kiểu bảy mảnh: 73 chủng tộc dựng sẵn mỗi tộc một vật tượng trưng, 12 loại phái sinh mỗi loại một khung riêng; biểu tượng của nhân vật lai lấy chủng tộc có tỷ lệ huyết thống cao nhất, bằng nhau thì lấy bên có tỷ lệ phía mẹ (nguồn trứng) cao hơn, và dùng nền ghép màu cắt chéo theo tỷ lệ huyết thống để ghi là con lai. Chủng tộc tự định hoặc không rõ thì vẫn hiện chữ đầu của tên.
- Bảng pha chủng tộc đặt được phần trăm huyết thống từng tộc bằng thanh trượt hoặc con số, chỉnh một mục thì các mục khác bù theo tỷ lệ cũ cho đủ 100%, và có chia đều. Mở lại bảng pha của trang Đăng ký và máy tính thì nạp tỷ lệ và mục con phái sinh hiện có của trường; xác nhận xong thì ghi thẳng chữ tỷ lệ, không cần tự ghép tay.

### Sửa lỗi

- Trong gia phả, huy hiệu “bản thân” trên đỉnh thẻ của người không có đời cha mẹ không còn bị cắt mất.

### Tương thích

- Cấu trúc bản lưu của cuộc trò chuyện lên phiên bản 5, nhân vật, tinh dịch, thai nhi, con cái cũ và bản chụp tầng khi đọc thì được bù tỷ lệ huyết thống. Thuần chủng là 100%; chuỗi con lai cũ chia đều theo chủng tộc gốc, ghi “tỷ lệ suy đoán”, không tự nhận là khôi phục huyết thống thật trước đây. Tỷ lệ đã có rõ ràng, trị số sinh lý tự định sẵn có và bản chụp thai kỳ đang diễn ra thì giữ lại.
- Chuyển đổi là một chiều: cuộc trò chuyện đã mở một lần ở 1.1.2 thì lùi về 1.1.1 hoặc cũ hơn sẽ không đọc đúng được. Trước khi nâng cấp hãy sao lưu `data/<tên người dùng>/settings.json` của SillyTavern.

## v1.1.1

### Thêm mới và điều chỉnh

- Khi đa thai, một thai xoay một lần quá 30° sẽ chạm thai kề trái phải: tử cung càng chật, thai kề càng nặng thì càng dễ bị chặn, bị chặn thì lần này không xoay; không bị chặn thì thai kề có thể bị kéo xoay theo cùng chiều một chút, cùng túi thai thì kéo nhiều hơn. Thai máy tự nhiên và `bsAssistFetalPosition rotate` đều áp dụng, trợ sinh bị chặn thì từ chối và nói rõ kẹt bởi thai nào; thai đã vào khung chậu, chưa hé lộ hoặc bọc trong vật chủ thì chỉ chiếm chỗ, không bị kéo theo.
- `bsMaternalFetalInteraction` thêm `direction=sibling`, ghi tương tác của hai thai trong bụng: đạp làm bên kia lệch xoay nhẹ, xô đẩy có thể làm hai thai đổi trái phải, nép vào nhau không đổi vị trí. Đối tượng là một cặp thai kề nhau ngẫu nhiên mà nhân vật đã biết, không ảnh hưởng độ thân thiết mẹ con, dùng chung giới hạn mỗi giờ một lần với tương tác mẹ con.

Cả hai mục đều không thêm trường bản lưu, bản lưu cũ không cần chuyển đổi.

## v1.1.0

### Thêm mới và điều chỉnh

- Thêm `bsRecordExperience`, `female`, `action`, `time` là bắt buộc, thống nhất ghi chép nhận thức, hẹn hò／chia tay, kết hôn／ly hôn và đặt tên con cái／chọn người cha; thay cho `bsUpdateExperience`, `bsNameChild`. Ghi chép nhận thức có thể đoán sai và đổi lời, không đổi cha thật của thai, số thai hay thai trình; thân phận được chọn của con và người cha di truyền lưu riêng. Đối tượng tình cảm và hôn nhân đổi thành danh sách nhiều người, mỗi lần thêm bớt một người, hẹn hò và hôn nhân không kéo theo nhau.
- Trang Đăng ký cấy sẵn được nhận thức ban đầu (ngày truyện, cách nhận thức và nội dung), đăng ký thường và đăng ký một lần đều áp dụng. “Theo dõi nhân vật → Tâm trạng” hiện ghi chép nhận thức bằng trục thời gian dọc, độc lập với nhật ký và công tắc tâm lý: mỗi mục mặc định gập, tự mở thì tải lại, đổi trang vẫn giữ trạng thái đang đọc, mục mới vẫn gập, mỗi cuộc trò chuyện và nhân vật nhớ riêng; trong khối cuộn được bằng con lăn chuột, chạm và bàn phím.
- Nhận thức chỉ tiêm vào lời nhắc khi nhân vật có mặt; thật sự vào kỳ kinh nguyệt thì dọn trống nhận thức của kỳ đó, quan hệ và con cái giữ lại. Hồi phục và giả thai kết thúc thì vào kỳ kinh nguyệt trước, trong hồi phục không thêm thai kỳ được.
- Tâm lý thai kỳ đổi thành lòng tin làm mẹ `confidence`, tiếp nhận và kết nối `bonding`, thể hiện với xã hội `stance`; bỏ bốn cờ tâm lý. Bật lên thì chỉ suy diễn phía hiện tại, chuyển phía thì suy lại; hồi phục thì tạm dừng, không rõ thì giữ null, thất bại thì thử lại được, đổi cuộc trò chuyện／tách nhánh rồi thì bỏ kết quả quá hạn.
- `bsAddSperm.hasCondom` kết toán theo dung lượng và độ tin cậy lúc deposit, thành công thì chặn hết, thất bại thì vào hết; không mang tham số này thì coi là không đeo bao. `bsAbortion.purpose=emergency` xử lý tránh thai khẩn cấp trước khi làm tổ theo thời điểm từng lần tiếp xúc, giữ phần sót nhìn thấy, không bảo vệ các lần tiếp xúc sau, tách với phá thai／sẩy tự nhiên đã xác định; cùng một nguồn thử lại thì không rút lại. Kết quả chỉ nhắc một lần ở lời nhắc kể chuyện kế tiếp, có thể theo đó miêu tả hậu quả hợp lý nhìn thấy được, không đòi xử lý ngay trong lượt, cũng không viết thay nhân vật là đã biết.
- Đặc tả đưa vào và xuất tinh của hình tử cung phân biệt có đeo bao không: đeo bao thì thân trụ bọc màng, tinh dịch đọng ở đầu bao phía trước. Bao hỏng chia hai loại đặc tả: rách do rút trúng theo độ tin cậy là màng nứt bên hông, tinh dịch phun qua khe; vượt dung lượng thì đầu bao căng thành quả cầu rồi nổ. Cả hai sau đó đều diễn tinh dịch xộc vào buồng tử cung, kết quả kết toán ghi thêm nguyên nhân hỏng `condomFailReason` (`tear`／`overflow`).
- Cách nhận thức, đeo bao và tránh thai khẩn cấp đều không giới hạn ở y tế hiện đại: giao diện hiện “xét nghiệm”, “khám”, giải thích công cụ yêu cầu mô hình theo dõi chỉ dùng cách mà thế giới quan đã có (thảo dược, bói toán, phép thuật, bà đỡ…), không tự đưa vào dụng cụ mà thế giới quan không có. Trị số của chuẩn mực sinh sản thế giới vẫn là thiết lập toàn cục, đổi sang cuộc trò chuyện thế giới quan khác thì phải tự chỉnh.
- Sẩy thai và phá thai đếm riêng, trang Trải nghiệm liệt kê hai mục; dọn trống thai ở bảng gỡ lỗi thì tính một lần sẩy thai.
- Manh mối mang thai tự nhiên do phép lấy mẫu độc lập cố định theo từng thai kỳ quyết định, không tự xác nhận mang thai; mặc định rơi trong tuổi thai tương đương 28–280 ngày sau thụ thai, chuẩn 42 ngày (280 ngày tức tuần sản khoa 42 của Nhân tộc chuẩn, điểm bắt đầu quá hạn). Nhận ra và khởi phát tự nhiên mỗi thứ dùng hiệu chỉnh kinh nghiệm trước đó riêng, trọng số lịch sử mặc định là 0; công thức đầy đủ, tham số và ngưỡng ghi ở [nhận thức sinh sản và tránh thai](docs/mechanics/reproductive-tracking.md).
- “Chuẩn mực” của Bách khoa có dung lượng bao (mặc định 50, khoảng 2.5 lần lượng tinh dịch chuẩn mỗi lần), độ tin cậy của bao và tỷ lệ thành công của tránh thai khẩn cấp tức thời; cửa sổ tránh thai khẩn cấp dùng quy tắc làm tổ của chủng tộc, tham số tính còn lại dùng mặc định nội bộ.

### Sửa lỗi

- Tiến độ các giai đoạn ở trang Tổng quan đổi thành đọc đồng hồ sinh lý đã lưu và dùng chung ngưỡng của động cơ sinh lý: mẫu số kinh nguyệt gồm hiệu chỉnh thể chất／áp lực tinh thần, giả thai đọc ngày thai thật, hồi quy đọc số giờ còn lại; chuyển dạ giữ số lẻ như nửa giờ, thống nhất ghi ngày／giờ và hiện tỷ lệ bằng toàn bề rộng. Quá hạn chỉ hiện thời lượng cộng dồn, giai đoạn không tính giờ thì không còn hiện 1/1. Chi tiết xem [đối chiếu tiến độ giai đoạn](docs/v110-ui-stage-progress.md).
- Mô hình chính viết truyện không còn nhận câu nào bảo gọi công cụ hay thưởng phạt sức cung dưỡng: nhu cầu cao thì chỉ thấy trạng thái cơ thể trung tính, xử lý lúc nào do truyện quyết định; vỡ ối, nâng thai, diên sản và cảnh báo đẻ khó chỉ giữ trạng thái và lệnh cấm (ví dụ “chưa vỡ ối: cấm miêu tả vỡ ối”, “ngôi ngang, không vào được khung chậu”). Lời nhắc mô hình theo dõi nhận thì không đổi.
- Sau khi công cụ vỡ ối, sinh ra, diên sản, giục sinh… đổi giai đoạn hoặc màng thai, lời nhắc được dựng lại trong cùng lượt, mô hình chính không còn thấy cùng lúc “đã vỡ ối” và “chưa vỡ ối”; lời nhắc nhật ký khi sang ngày thì giữ.
- Chữ ngôi thai đổi thành “ngôi đầu (đầu chúc xuống)”, “ngôi mông (mông chúc xuống)”, mô hình chính không còn viết ngôi mông thành đầu ra trước.
- Khi thao tác xoay thai, nâng thai, phá ối, trợ sinh, sinh phẫu thuật xảy ra giữa một khoảng thời gian, mô hình theo dõi tách thời gian thành phần trước và sau thao tác để đẩy, không vì thời gian đi trước, thai đã vào khung chậu mà lần xoay thai thành công trong truyện bị từ chối.
- Suy diễn sinh sản nhận các cách viết thường gặp khác của mô hình: `stageProfiles` thiếu tầng chia phía, đặt trong `mens`／`preg`, hoặc khóa giai đoạn viết thành `1-25`, `100+`. Vẫn thiếu giải thích ba trục sáu giai đoạn thì tự hỏi lại một lần kèm phần thiếu, cả hai lần đều thiếu mới báo “suy diễn sinh sản thiếu 3x6 stageProfiles của phía hiện tại”, thông báo lỗi kèm phần mở đầu nội dung mô hình trả về, tiện xét mô hình đã viết thành dạng nào khi báo lỗi.
- Khi người dùng hoặc chính văn viết con đã sinh ra mà hệ thống còn đang ở đoạn thai xuống hoặc sinh ra của Giai đoạn chuyển dạ 2, mô hình theo dõi dùng thẳng `extract` để đồng bộ, vẫn ghi là sinh tự nhiên; thông báo sinh không còn ghi “được trợ sinh kéo ra”.
- Ở chế độ chuyển dạ chân thực, khi diên sản hết hạn hoặc giục sinh vào Tiền triệu chuyển dạ thì áp lực tử cung được bù tới ngưỡng khởi phát tự nhiên (66% giới hạn), không còn vì áp lực bị diên sản đưa về 0 mà dừng mãi ở Giai đoạn chuyển dạ 1; rời cảnh khởi phát ở 50% và gỡ lỗi vào thẳng tiền triệu cũng được bù.
- Tiến độ hồi phục hậu sản đổi thành đọc số ngày hồi phục đã lưu, không còn rơi vào giới hạn chung 1 ngày; 0 ngày thì hiện “không cần hồi phục”, hậu sản không hiện xem trước thụ tinh.

### Tương thích

- Cấu trúc bản lưu của cuộc trò chuyện lên phiên bản 4, bản lưu cũ khi đọc thì tự chuyển đổi một lần (gồm bản chụp tầng): đối tượng tình cảm／hôn nhân đơn lẻ cũ chuyển thành danh sách, tổn thất thai kỳ gộp cũ đều tính là sẩy thai; tâm lý ba trục cũ thuộc phía thai kỳ đổi thành 50. Dữ liệu gốc giữ để tra, không quy đổi, cũng không bịa thêm nhận thức.
- Chuyển đổi là một chiều: cuộc trò chuyện đã mở một lần ở 1.1.0 thì lùi về 1.0.x sẽ không đọc đúng được. Trạng thái theo dõi của mọi cuộc trò chuyện của tiện ích đều nằm trong `data/<tên người dùng>/settings.json` của SillyTavern, trước khi nâng cấp hãy sao lưu tệp này.

Cách làm, kiểm chứng ngoại tuyến và phạm vi nghiệm thu trên SillyTavern máy mình xem [ghi chép kiểm chứng v110](docs/v110-verification.md).

## v1.0.8

### Thêm mới và điều chỉnh

- Phần giải thích dài trên giao diện đổi thành một dấu “?” bên cạnh, bấm vào thì mở chương hướng dẫn cơ chế tương ứng; giao diện chỉ giữ nhãn ngắn để nhận ra và trạng thái hiện tại, giải thích quy tắc giao cho tài liệu. Bao gồm nhóm cấu hình kết nối, nhiệt độ, cường độ suy nghĩ, đầu ra định dạng, ngân sách chú ý và các công tắc chức năng ở trang Hệ thống, chuẩn mực kỹ năng, kỹ năng mặc định và mô tả kỹ năng ở trang kỹ năng, biến tốc thai kỳ và lai lịch thai đặc biệt ở trang Đăng ký, chuẩn bị trang phục ở tủ đồ, ghi đè tham số, chuẩn mực thế giới, danh mục lời nhắc và máy tính ở Bách khoa, cùng diên sản ở bảng gỡ lỗi.
- “?” mở tài liệu cài kèm tiện ích ngay trong trình đọc của tiện ích và nhảy tới chương tương ứng, không phải mở trang GitHub, nên cũng không gặp trang lỗi khi GitHub giới hạn lưu lượng (con Độc Giác Thú); liên kết giữa các bài chuyển và quay lại được trong trình đọc, liên kết trỏ tới mã nguồn và dấu ↗ ở góc trên phải mới mở GitHub. Liên kết hướng dẫn cơ chế ở trang hướng dẫn sử dụng cũng đổi sang mở bằng trình đọc.
- “?” chỉ thay chữ mang tính giải thích: vì sao nút không bấm được, điều kiện tiên quyết của thao tác (ví dụ điều kiện phán thụ tinh của máy tính), trị số tức thời và ví dụ trong ô nhập vẫn để nguyên chỗ cũ.
- Hướng dẫn cơ chế thêm bài “cài đặt hệ thống, Bách khoa và máy tính”, và bổ sung giải thích về chuẩn mực kỹ năng, nhập kỹ năng mặc định và lai lịch thai đặc biệt “ghi thẳng / giao cho mô hình”.

## v1.0.7

### Thêm mới và điều chỉnh

- Thêm giai đoạn thai kỳ “diên sản” và công cụ `bsExtendPregnancy`: truyện dùng thủ đoạn đặc biệt (y thuật thần kỳ, phép thuật, khế ước…) để thai kỳ quá hạn kéo mãi không sinh. Lần đầu dùng lúc quá hạn (đủ 42 tuần), hoặc trong Tiền triệu chuyển dạ do quá hạn khởi phát, kéo tới tuần 52; hết diên sản thì vào Tiền triệu chuyển dạ, trong lần tiền triệu đó dùng nữa thì trở lại diên sản, kéo thêm 28 ngày, lặp mãi được; trong tiền triệu mà không diên sản nữa thì vào chuyển dạ như thường. Đã vỡ ối hoặc đã vào chuyển dạ thì không diên sản được.
- Trong diên sản áp lực tử cung không tự tích, cũng không gây sẩy thai, chuyển dạ hay cảnh báo áp lực, khởi phát bắt buộc khi rời cảnh đủ 44 tuần cũng không áp dụng; truyện vẫn chỉnh được áp lực bằng công cụ. Mỗi lần diên sản thì áp lực về 0, màng ối đầy trở lại, sau đó màng ối mỗi ngày hồi 5, và không bị mài tới vỡ ối. Ngôi thai như lúc quá hạn, không tự trôi nữa, dao động thân thiết của tương tác mẹ con gấp đôi (±1／±2). Thai vẫn lớn như thường, diên sản càng lâu bụng càng to.
- Lối ra duy nhất của diên sản là giục sinh (`action=induce` của `bsExtendPregnancy`), vào ngay Tiền triệu chuyển dạ; trong diên sản không mổ lấy thai hay chấm dứt thai kỳ được.
- Từ lần diên sản thứ hai, mỗi lần kéo thì “đờ tử cung” tăng 1 cấp, tới khi hồi phục hậu sản kết thúc mới xóa: mỗi cấp làm giới hạn áp lực tử cung và ham muốn của thai kỳ co 10% (thấp nhất về giới hạn ngoài thai kỳ), giai đoạn chuyển dạ 1 và 2 đi chậm 10% (thấp nhất còn một nửa), số ngày hồi phục hậu sản nhiều thêm 10%.
- Hình tử cung: diên sản vẽ một lớp niêm phong màu màng ở cổ tử cung, giục sinh hoặc hết diên sản thì mất; đờ tử cung vẽ vân mảnh xiên trên thành tử cung, cấp càng cao càng dày. Cả hai không đổi màu thành tử cung, màu thành vẫn chỉ biểu thị áp lực.
- Thanh tiêu đề hình tử cung ở thẻ thai kỳ của trang theo dõi hiện “diên sản lần thứ N”. Thanh tiến độ diên sản ở Tổng quan lấy ngày hết hạn của lần diên sản này làm giới hạn; bảng gỡ lỗi thêm nút diên sản và giục sinh.
- Đăng ký đặt thẳng được nhân vật đang diên sản: điền số lần đã diên sản, đờ tử cung không chỉ định thì suy bằng số lần trừ 1. Đã diên sản thì chắc chắn đã quá hạn, tư liệu viết tuần thai chưa đủ 42 thì coi là vừa đủ 42 tuần.

### Sửa lỗi

- Sửa lỗi nhân vật đã mang thai lúc đăng ký lại có hiệu ứng biến tốc thai kỳ thì giai đoạn và hình tử cung không khớp (ví dụ thẻ viết đủ tháng, đăng ký xong lại thành thai kỳ đầu 28 ngày, hình tử cung ghi 281 ngày). Đăng ký đổi thành để mô hình điền “đã phát triển tới đâu” (số ngày quy đổi ra tuần thai Nhân tộc), dùng thẳng làm ngày thai hữu hiệu; bội số biến tốc chỉ ảnh hưởng phần đẩy về sau, đóng băng với bội số 0 cũng không còn quy đổi mất tuần thai trên thẻ. Tư liệu chỉ viết thời gian đã qua (ví dụ Tinh Linh mang thai 500 ngày, hoài thai ba năm) thì vẫn nhân tốc độ thai của chủng tộc và bội số biến tốc để quy đổi. Lời nhắc đăng ký cũng ghi rõ phân biệt hai thứ: cả thai kỳ vốn đã dài thì dùng bội số biến tốc, đủ tháng bình thường rồi bị kéo không sinh thì dùng diên sản.
- Phạm vi tốc độ thai kỳ (tốc độ chủng tộc × bội số biến tốc) đổi thành 0.03–30: chậm nhất khoảng 25 năm, nhanh nhất khoảng 9 ngày là đủ tháng (ví dụ phúc lành của nữ thần Đất mười ngày mang đủ mười tháng, khoảng 28 lần); bội số 0 vẫn là đóng băng. Mọi phép tính thống nhất dùng cùng một bộ giới hạn trên dưới, trước đây cung dưỡng hằng tuần, cửa sổ thụ tinh dị kỳ… coi dưới 0.1 là 0.1, cân nặng thai của thai kỳ cực chậm bị phóng đại, nay đã nhất quán.
- Bội số biến tốc đổi sang đặt bằng thanh kéo thang logarit, hiện ngay cả thai kỳ dài bao lâu sau quy đổi (gồm tốc độ chủng tộc); bảng gỡ lỗi và trang Đăng ký đều dùng. Đóng băng (bội số 0) chỉ có ở bảng gỡ lỗi.
- Thẻ “Đăng ký” của trang Đăng ký thêm ô “nhân vật này dùng biến tốc thai kỳ” (mặc định không đánh dấu). Cả thai kỳ vốn đã nhanh hoặc chậm (ví dụ hoài thai ba năm mới đủ tháng) mới đánh dấu, đánh dấu rồi thì đặt bội số bằng thanh kéo, đăng ký lấy theo thanh kéo, mô hình chỉ viết tên và giải thích hiệu ứng; không đánh dấu thì không cho mô hình ghi biến tốc, mô hình viết cũng không dùng, “qua ngày dự sinh vẫn chưa sinh” thì coi là quá hạn hoặc diên sản. Không đánh dấu mà đăng ký lại thì bội số biến tốc của lần trước cũng được đặt về 1, nhân vật trước đây bị đặt nhầm bội số cực chậm chỉ cần đăng ký lại là đẩy bình thường.
- “Tuổi thai” ở tiêu đề hình tử cung đổi thành hiện ngày thai hữu hiệu, nhất quán với giai đoạn; số ngày thật đã qua khác thì ghi thêm bên cạnh.
- Bọng ối trong hình tử cung đổi thành bọc theo từng điểm thật sự vẽ của hình thai: trước đây chỉ phóng theo khung ngoài, tay chân hoặc đầu thai duỗi về góc chéo thì đâm ra ngoài màng ối. Bọng ối vì vậy to hơn chút, đa thai thì chồng lên nhau nhiều hơn chút.

### Tương thích

- Cấu trúc bản lưu của cuộc trò chuyện lên phiên bản 3: bổ sung số lần diên sản, ngày hết hạn diên sản và số cấp đờ tử cung. Bản lưu cũ khi đọc thì tự chuyển đổi (gồm bản chụp tầng), đều bắt đầu từ “chưa từng diên sản, không đờ tử cung”.

## v1.0.6

### Thêm mới và điều chỉnh

- Số ngày hồi phục hậu sản tách khỏi sức chịu tải, đổi thành tính ngay lúc sinh hoặc sẩy: `56 × hệ số hồi phục × sinh lực × con rạ × số thai`. Hệ số hồi phục chỉ xét chủng tộc mẹ (Nhân tộc là 1, con lai lấy trung bình, loại phái sinh không ảnh hưởng); sinh lực cấp 1～7 lần lượt nhân 1.5／1.3／1.15／1／0.9／0.85／0.75; trước lần này đã sinh 1～3 thai thì nhân 0.9, từ 4 thai nhân 1.1; mỗi thai thêm cộng 15%, nhiều nhất 2 lần, noãn kèm không tính; sẩy thai thì rút ngắn thêm theo thai trình, ít nhất còn 1/4. Tốc độ thai, độ khó sinh nở, sức chịu tải và phôi hình không còn ảnh hưởng thời gian hồi phục, trong thai kỳ số ngày hồi phục cũng không đổi theo.
- Tham số chủng tộc ở Bách khoa thêm hai cột “phôi hình” và “hệ số hồi phục hậu sản”, đổi được chủng tộc sang phôi hình khác (ví dụ đổi Tây Phương Long thành thai sinh). Đổi phôi hình chỉ ảnh hưởng thụ thai về sau, thai đã ở trong bụng giữ phôi hình cũ; nhóm trong bảng pha, Bách khoa và danh mục lời nhắc dời theo.
- Sức chịu tải của chủng tộc dựng sẵn hiệu chỉnh về đúng nghĩa ban đầu “cơ thể này gánh thai kỳ được tới đâu”: noãn sinh, bất định hình, thai chuyển noãn sinh trước đây bị đẩy cao để rút ngắn thời gian hồi phục thì hạ xuống (ví dụ Tây Phương Long 10 → 2, Slime 8 → 2), thai sinh và noãn thai sinh không đổi. Sức chịu tải vẫn ảnh hưởng gánh nặng thai, tiết sữa và cân nặng thai. Hệ số hồi phục dựng sẵn quy đổi từ số ngày hồi phục của bản cũ, quá dài hoặc quá ngắn thì cắt trong khoảng 0.25～6 lần Nhân tộc.

### Sửa lỗi

- Hồi phục hậu sản sau khi sinh đa thai nay thật sự kéo dài theo số thai. Ở bản cũ, số ngày hồi phục tính sẵn trong thai kỳ bị trả về trị số lúc đăng ký khi sinh, số thai và phôi hình thật ra đều không có tác dụng; nhân vật đã mang thai lúc đăng ký thì số ngày hồi phục lại bị một công thức khác phóng đại.
- Sửa lỗi quay lui tầng trong thai kỳ rồi sinh xong thì sức chịu tải không trở về trị số trước thai: bản chụp tầng vốn không lưu trị số trước thai, quay lui xong hệ thống coi trị số thai kỳ đã chỉnh theo số thai là trị số gốc, ví dụ nhân vật sức chịu 2 mang tam thai mà quay lui một lần, sinh xong thì vĩnh viễn thành 1.84. Nay bản chụp lưu cả trị số trước thai. Nhân vật cũ đã lệch thì không phân biệt được trị số gốc, không tự sửa lại.
- Trong danh sách “tham số ghi đè đã lưu” của Bách khoa, tên chủng tộc không còn bị nút xóa ép thành mỗi chữ một dòng.

### Tương thích

- Bản lưu của cuộc trò chuyện thêm số phiên bản cấu trúc, đọc bản lưu cũ thì tự chuyển đổi (gồm bản chụp tầng): nhân vật có sức chịu tải còn là trị số dựng sẵn cũ thì đổi sang trị số mới, đang mang thai thì tính lại cả hiệu chỉnh số thai; trị số đã tự định thì không động. Nhân vật đang hồi phục hậu sản giữ số ngày cũ, còn lại tính theo công thức mới.
- Phần ghi đè sức chịu tải đã chỉnh cao trong Bách khoa để rút ngắn thời gian hồi phục thì giữ nguyên, cần thì xin tự chỉnh lại.

## v1.0.5

### Sửa lỗi

- Sửa lỗi trên TauriTavern: kỹ năng ở trang theo dõi nhân vật đều hiện “kỹ năng không rõ #N”, thời gian đã qua trong truyện ở thanh trạng thái đứng ở 0, và khi sách thế giới chọn “chế độ tuyến chính” thì theo dõi không đọc được bản chụp ngữ cảnh của yêu cầu tuyến chính, luôn lùi về kích hoạt theo thường trực／từ khóa. Dữ liệu bản lưu không mất, cập nhật xong là bình thường lại; SillyTavern gốc và Luker không bị ảnh hưởng.

## v1.0.4

### Thêm mới và điều chỉnh

- Tinh dịch tràn đầy trong hình tử cung: mặt dịch đổi thành vẽ theo “lượng hiện tại ÷ dung lượng lúc đó”, tới dung lượng thì vừa chạm đỉnh buồng tử cung. Chưa mang thai mà tới dung lượng là “rót đầy”: tử cung hơi phồng, cả mặt dịch chạm đỉnh, và nhỏ giọt chậm từ cổ tử cung theo đường sinh ra ngoài (một lượt khoảng 4.2 giây, nhiều nhất 3 giọt, chậm hơn cả kinh huyết và vỡ ối); mang thai mà tới dung lượng là “ngấm đầy”: tinh dịch lấp giữa các túi ối, đường màng nhuốm màu tinh dịch, tử cung không phồng nữa, cổ tử cung có nút nhầy nên nhỏ chậm và mảnh hơn (một lượt khoảng 6 giây, nhiều nhất 2 giọt). Chỉ là hình vẽ, lượng tinh dịch không vì vậy mà giảm. Dung lượng lấy 100 lúc chưa mang thai, nội mạc bình thường làm chuẩn (phần cộng thụ thai chặn trần ở tổng lượng 80, đầy rồi thì chỉ còn hình vẽ): chưa mang thai thì theo độ dày nội mạc, khoảng 75～125; giả thai nội mạc hơi dày 85 → 75; hồi phục hậu sản tử cung tuy lớn nhưng đầy sản dịch 120 → 100; mang thai là dung tích tử cung nhân phần trống ngoài thai và túi ối, tử cung căng lớn theo thai trình, cân nặng thai và số thai, phần trống co lại theo tuần thai, nên thai kỳ giữa rộng nhất (đơn thai tuần 28 khoảng 170), đơn thai đủ tháng vừa đúng 100, song thai khoảng 100, tam thai khoảng 86; áp lực tử cung càng cao thì dung lượng càng nhỏ, nhiều nhất còn 70%. Tử cung lúc hồi phục hậu sản đổi thành vừa sinh xong to cỡ mang thai tuần 20, co về cỡ cũ theo hồi phục.

### Sửa lỗi

- Vật chủ của thai trong thai đổi thành giới hạn theo phôi hình: chỉ thai thai sinh, thai chuyển noãn sinh (cửa sổ thụ tinh nằm ở thai kỳ đầu, vỏ chưa khép) và bất định hình mới làm vật chủ được, giới tính không giới hạn; noãn sinh nằm trong vỏ, noãn thai sinh nằm trong màng trứng, tinh dịch không vào được, thụ tinh chỉ thành thai dị kỳ thường. Thụ tinh tự nhiên, đăng ký và tiêm gỡ lỗi đều áp cùng giới hạn, danh sách vật chủ ở bảng gỡ lỗi chỉ liệt kê thai vào được. Vật chủ là thai chuyển noãn sinh thì vỏ khép rồi thai trong bị phong cùng, màng thai không vỡ riêng được, chỉ sinh ra cùng vật chủ. Khi đăng ký, ngưỡng hé lộ thai dị kỳ và thai trong thai cũng căn theo lịch thai kỳ mới (tuần 14 và tuần 28). Hình tử cung không vẽ thẳng thai trong nằm trong vật chủ.
- Thai trong thai ở hình tử cung không còn vẽ thẳng thai trong: hé lộ ở tuần 28 rồi thì vật chủ thai sinh phồng bụng, mắt đơn nhìn nghiêng đổi thành mắt nhắm nghiền gắng sức; thai chuyển noãn sinh kết vỏ rồi thì chỉ thấy vỏ trứng, nhưng ô tinh thể ở giữa lệch cục bộ; vật chủ bất định hình thành Slime béo tròn, hai mắt ép vào nhau thành `><`. Thai kỳ giữa chưa hé lộ thì bề ngoài vật chủ như thường. Dữ liệu và phát triển của thai trong không đổi.

## v1.0.3

### Thêm mới và điều chỉnh

- Lịch thai kỳ đổi theo tuần thai sản khoa (“Phụ sản khoa học”, bản thứ 9): thai kỳ đầu chưa đủ 14 tuần, thai kỳ giữa 14～27 tuần 6 ngày, thai kỳ cuối từ tuần 28 tới đủ tháng ở tuần 37, lâm bồn kỳ kéo dài thành tuần 37～42 (ngày dự sinh tuần 40 nằm trong đó), đủ 42 tuần mới tính quá hạn (trước đây thai kỳ đầu tới tuần 12, tuần 36～40 là lâm bồn kỳ, từ tuần 40 là quá hạn). Dị kỳ phục thai gắn vào thai kỳ đầu, cửa sổ thụ tinh và thời gian hé lộ kéo theo tới tuần 14; thai trong thai vẫn hé lộ ở tuần 28. Dáng ngoài của thai ở hình tử cung (phôi, giữa kỳ, cuối kỳ), lúc túi ối xuất hiện và lúc thai kỳ cuối đội thành tử cung ra cũng đổi sang chuyển ở tuần 14 và 28. Bản thân thụ thai vốn đã tính khoảng 2 tuần từ kỳ kinh cuối, lúc làm tổ khoảng ngày thai 20, điểm này không đổi. Cấu trúc bản lưu không đổi, nhân vật đang “quá hạn” ở tuần 40～42 thì lần đẩy thời gian sau trở lại lâm bồn kỳ.
- Khởi phát tự nhiên khi đủ tháng: trước đây cả thai kỳ chỉ giai đoạn quá hạn là áp lực tử cung tự tăng, truyện không đẩy thì đơn thai phải kéo tới khoảng tuần 47 mới khởi phát. Nay vào lâm bồn kỳ thì áp lực tự tích theo lượng thật trong bụng, càng gần, càng vượt ngày dự sinh thì tích càng nhanh, đủ 42 tuần thì gấp đôi nữa; mỗi thai kỳ rút một “thể chất khởi phát” quyết định sớm muộn. Truyện hoàn toàn không động tới áp lực thì đơn thai Nhân tộc trung vị khoảng tuần 39 ngày 6, chín phần mười rơi trong tuần 38 ngày 5～tuần 42 ngày 1, khoảng 6% kéo tới tuần 42, song thai khoảng tuần 38 ngày 5, tam thai khoảng tuần 38 ngày 2, thể chất khởi phát thấp mấy thì khoảng hơn tuần 43 cũng khởi phát; truyện đẩy áp lực lên thì chỉ sớm hơn. Phần tích không bị sức chịu tải của mẹ ảnh hưởng, long nương chịu tải cao cũng khởi phát ở tuần thai gần như vậy. Thể chất lâu dài cũng làm khởi phát sớm: người mẹ có cấp sinh lực “đẩy là ngã”, “mang thân bệnh yếu”, cấp áp lực tinh thần “dao động bồn chồn mạnh”, “cảm xúc cực đoan” thì sớm vài ngày tới một tuần, các cấp khác không ảnh hưởng. Thể chất khởi phát chỉ tham gia tính ở hậu trường, không hiện trên giao diện, cũng không gửi cho mô hình. Nhân vật rời cảnh không còn mãi không sinh: đủ tháng thì áp lực vẫn tích, quá một nửa giới hạn là vào thẳng Tiền triệu chuyển dạ, và rời cảnh đủ 44 tuần thì chắc chắn khởi phát; lúc rời cảnh thì các tắc cứng của chuyển dạ (ngôi ngang, song thai khóa nhau, kẹt vai) đều không tính, tự sinh xong, trở lại cảnh thì mới phán lại.

### Sửa lỗi

- Khi nhập kỹ năng điều giáo mặc định (khai phát bộ phận, hành vi và khuynh hướng), nếu chuẩn mực kỹ năng của cuộc trò chuyện này còn trống thì đặt luôn thành “chỉ theo dõi kỹ năng loại điều giáo”, và nhắc trên thanh trạng thái, có thể sửa hoặc xóa trống; đã có chuẩn mực thì không động. Chỉ nhập kỹ năng thì không giới hạn hướng, thẻ nhân vật viết chuyên môn nghề nghiệp (ví dụ ánh sáng, mỹ thuật, kiếm thuật) thì đăng ký vẫn lập thêm các kỹ năng đó theo quy tắc, chuẩn mực mới là công tắc giới hạn hướng.

## v1.0.2

### Thêm mới và điều chỉnh

- Trang Hệ thống thêm “nhóm cấu hình kết nối”: lưu cả đoạn cài đặt kết nối phía trên đường phân cách (địa chỉ API, định dạng, Key, tên mô hình, nhiệt độ, cường độ suy nghĩ, đầu ra định dạng) thành một nhóm với tên tự đặt (nhiều nhất 30 nhóm, trùng tên thì xác nhận trước khi đè), chọn một nhóm từ danh sách thả xuống là áp dụng và lưu; chuyển xong thì danh sách mô hình cũ bị xóa trống, cần thì kết nối lại để lấy. Danh sách thả xuống chỉ hiện tên, không hiện Key; xóa nhóm cấu hình không ảnh hưởng cài đặt kết nối hiện tại.

### Sửa lỗi

- Áp lực trang phục thai kỳ đổi thành chỉ xét lượng thật trong bụng: mỗi thai cộng theo tuổi thai và cân nặng của chính nó, mỗi quả noãn kèm tính 0.15 thai chuẩn và lớn cùng thai của nó; không còn chia cho sức chịu tải của mẹ (sức chịu vẫn ảnh hưởng chuyển hóa, sẩy thai và hồi phục như cũ), cùng một thai ở mẹ thuộc chủng tộc nào áp lực cũng như nhau, không còn cảnh long nương chịu tải cao đủ tháng mà như bảy tháng, người chịu tải thấp mới một thai đã căng nổ. Phần thai trình đổi thành chỉ bù thay đổi dáng người, không tính trùng với lượng thai. Đủ tháng chuẩn: đơn thai 7, song thai 8.5, tam thai mới chạm giới hạn 10 (trước đây đơn thai 7.85, song thai 9.35, song thai nặng hơn chút là đầy); hai thai mỗi thai 1.3 tới tuần 42 khoảng 9.9, một thai mang chín quả noãn kèm khoảng tuần 44 thì đầy. Áp lực đã lưu sẽ tính lại theo công thức mới ở lần đẩy thời gian hoặc thay đồ sau.
- Pin ở thanh trạng thái khi đầy không còn thừa một đoạn trống bên phải: bề rộng phần tô đổi thành cách đều mép trong hai bên, đầy ô là lấp đầy.
- “Thiết lập lần đầu” ở hướng dẫn sử dụng mặc định đổi thành gập, nhất quán với các đoạn khác.
- Bong bóng chi tiết quần áo của tủ đồ đổi sang gắn trong điện thoại nhỏ: dùng phối màu và phông của chủ đề hiện tại (không còn luôn hiện màn hình xanh lá mặc định), vị trí giới hạn trong màn hình, không lòi ra ngoài thân máy, bốn cấp thuộc tính xếp thành hai hàng.
- Khi mô hình tạo quần áo, cấp của `fitProfile` đổi thành xét từng mục theo tên và mô tả: ví dụ JSON của trang phục ban đầu viết lại thành các lựa chọn, không cho cấp cụ thể dễ bị chép y nguyên; giải thích tủ đồ của trang phục, trang phục chuẩn bị và trình theo dõi đều thêm quy tắc nhất quán (đồ rộng, đồ bầu thì độ rộng dùng stretch hoặc loose, đồ cũ trước thai dùng fitted hoặc tight, có thiết kế đỡ bụng thì nâng đỡ dùng strong). Đồ bầu trước đây bị lưu thành “vừa người” không tự sửa lại; phần chỉnh sửa ở trang tủ đồ chỉ đổi tên và mô tả, muốn đổi cấp thì dùng “+” ở tiêu đề phân loại để thêm lại rồi xóa món cũ, hoặc tạo lại trang phục ban đầu.
- Sửa lỗi trên một số trình duyệt (trình duyệt điện thoại cũ không hỗ trợ `overflow-wrap: anywhere`), mép phải ô nhập ở trang Hệ thống vượt khỏi màn hình điện thoại nhỏ và bị cắt: bảng đổi thành cố định một cột, nội dung không ngắt được như địa chỉ dài không còn đẩy rộng cả cột; địa chỉ ở phần xem trước endpoint xuống dòng được ở bất kỳ ký tự nào.

## v1.0.1

### Thêm mới và điều chỉnh

- “Tạo kỹ năng／thiên phú” ở trang Đăng ký nay cũng sắp thiên phú tiên thiên cho thai trong bụng: chỉ xét thai đã làm tổ mà nhân vật thấy được (thai dị kỳ chưa hé lộ không tính), xét theo chủng tộc và huyết thống cha mẹ, kỹ năng và thiên phú hai bên, độ thân thiết của thai và tình tiết, thường chỉ cho thiên phú nhẹ −2～2, không phải thai nào cũng có. Kết quả nằm trong `fetusTalents` của JSON xem trước cùng kỹ năng, thiên phú của nhân vật để xác nhận, khi ghi chỉ thay thiên phú của thai có liệt kê, thai khác không động; mục có tên kỹ năng không khớp đồ giám hoặc số thai không tồn tại thì bỏ qua và nhắc.
- Trang Hệ thống thêm hai công tắc tổng “hệ thống trang phục” và “hệ thống kỹ năng” (mặc định bật, có hiệu lực toàn cục). Tắt hệ thống trang phục thì ẩn lối vào tủ đồ và thẻ “Trang phục” của trang Đăng ký, đăng ký một lượt không kèm trang phục ban đầu, trang theo dõi không hiện trang phục; công cụ tủ đồ, giải thích biến tủ đồ và wardrobe／outfit trong trạng thái đều không gửi, mỗi lượt theo dõi bớt khoảng 2.2k token. Tắt hệ thống kỹ năng thì ẩn lối vào kỹ năng và thẻ “Kỹ năng” của trang Đăng ký, trang theo dõi không hiện kỹ năng; công cụ kỹ năng, đồ giám kỹ năng, chuẩn mực kỹ năng, giải thích biến kỹ năng, và kỹ năng／thiên phú của nhân vật, thai, con đều không gửi. Mô hình vẫn gọi công cụ của hệ thống đã tắt thì cũng không thực thi. Tắt chỉ là ngưng chức năng, dữ liệu tủ đồ và kỹ năng sẵn có giữ nguyên, bật lại là khôi phục; khi hệ thống trang phục bật thì nhân vật chưa ghi nhận trang phục cũng được gửi, thay đồ thẳng được.
- Thẻ “Trang phục chuẩn bị” của trang Đăng ký đổi thành “Trang phục”, chuyên quyết định trang phục ban đầu của nhân vật: viết “chi tiết trang phục ban đầu” (ví dụ thai kỳ cuối vẫn cố mặc đồ ôm trước thai, thêm một đôi tất lụa) rồi tạo, JSON xem trước chỉnh nhẹ được rồi mới ghi. Khi ghi, quần áo được cất vào tủ đồ theo tên (trùng tên thì cập nhật, ghi lại không chồng thêm), và thay cả bộ, phụ kiện lấy danh sách này làm chuẩn; kiểu dáng gốc của quần áo điền đúng thực tế, vừa hay không do hệ thống quy đổi theo thai kỳ; phụ kiện chỉ liệt kê món có đặc sắc, sẽ được miêu tả hoặc ảnh hưởng bốn chiều, thường 0～3 món, không phải phân loại nào cũng góp một món. “Đăng ký nhân vật hiện tại” không còn tiện thể nhận diện trang phục, đăng ký xong là “trang phục chưa ghi nhận”, trang phục ban đầu đổi sang đặt ở trang Trang phục hoặc đăng ký một lượt.
- Trang tủ đồ đổi thành chọn nhân vật trước: trang đầu chỉ liệt kê thẻ nhân vật, bấm vào nhân vật thì có hai thẻ “Tủ đồ”, “Trang phục chuẩn bị”. Thêm quần áo đổi thành dấu cộng sau tiêu đề từng phân loại (trang phục chính, nội y, áo khoác ngoài…), bấm thì hiện cửa sổ, loại và phân loại đã điền theo cột đó, chỉ cần điền tên, mô tả và cấp; thêm và chuẩn bị đều thuộc về nhân vật đang xem, không phải chọn người lần nữa.
- Phần bổ sung tủ đồ vốn ở trang Đăng ký dời sang trang tủ đồ, đổi tên thành “trang phục chuẩn bị”: mô hình nhập vào thân phận, hoàn cảnh và trạng thái cơ thể của nhân vật để sắp xếp tủ đồ lâu dài, bổ sung quần áo (yêu cầu ghi rõ mấy món nào thì chỉ bổ sung mấy món đó, không chỉ định thì thường 2～4 món), yêu cầu dọn dẹp hoặc loại bỏ thì cũng theo cấp quần áo và hiện trạng nhân vật mà chọn món không mặc vừa, không còn hợp, kèm lý do liệt kê trong `remove` của JSON xem trước, không muốn bỏ thì xóa đi rồi áp dụng. Khi áp dụng thì bỏ trước, thêm sau, món đang mặc thì không bỏ, mục không tìm thấy thì bỏ qua và báo lại; không đổi trang phục đang mặc. Đổi sang xem nhân vật khác thì xóa bản nháp của nhân vật trước.
- Quần áo tạm thời (đồ bệnh nhân, đồ mượn… có `scope=temporary`) được liệt kê ở khu trang phục đang mặc của trang tủ đồ, có nút “cất vào tủ đồ”; danh sách chọn trang phục chính và ô đánh dấu phụ kiện cũng liệt kê quần áo tạm thời đang mặc và ghi “(tạm thời)”, đổi trạng thái mặc rồi bấm “áp dụng trang phục đang mặc” không còn coi chúng là đã cởi. Mô hình theo dõi gọi `bsAddWardrobeItem` bằng id hoặc tên với quần áo tạm thời đang mặc thì chuyển thẳng thành quần áo lâu dài, id và cách mặc không đổi.
- Thẻ “chuẩn mực” của Bách khoa thêm danh sách đánh dấu cho danh mục lời nhắc: dị chủng chia nhóm theo thai sinh, noãn sinh, noãn thai sinh, thai chuyển noãn sinh, bất định hình, loại phái sinh thành một nhóm riêng, mỗi nhóm hiện số đã chọn và chọn hết hoặc xóa hết cả nhóm được, đánh dấu là lưu. Ô “thêm vào danh mục lời nhắc” trước đây phải chuyển từng mục ở thẻ dị chủng, phái sinh thì đã bỏ, danh mục thống nhất chọn ở đây.
- Giải thích tủ đồ của trình theo dõi và giải thích công cụ `bsRemoveWardrobeItem` ghi rõ khi nào xóa quần áo: trong truyện quần áo bị xé hỏng, vứt bỏ, cho người khác, bán đi, thất lạc, bị tịch thu, hoặc nhân vật nói rõ cất đi, vứt đi đồ không mặc vừa thì mới xóa; chỉ cởi ra, thay ra, bẩn đem giặt thì không xóa. Quần áo đang mặc bị hủy thì thay ra trước rồi xóa, tránh trang phục chính thành chưa ghi nhận.
- Trang Đăng ký thêm “Đăng ký một lượt (gồm Trang phục, Nhật ký, Kỹ năng)”: trong cùng một yêu cầu đăng ký kèm “chi tiết trang phục ban đầu” của trang Trang phục, “quy tắc viết nhật ký” và ngày của trang Nhật ký, “gợi ý thêm về kỹ năng／thiên phú” cùng đồ giám kỹ năng của trang Kỹ năng, đăng ký xong thì thay luôn trang phục ban đầu, ghi nhật ký đầu tiên và kỹ năng／thiên phú ban đầu (gồm thiên phú của thai), so với gửi riêng thì bớt được thẻ nhân vật, sách thế giới và hội thoại lặp lại. Thiên phú của thai gắn theo thứ tự thai trong đầu ra lần này, quy tắc còn lại giống các trang con; kết quả điền vào phần xem trước của trang Trang phục, Nhật ký và Kỹ năng, vẫn chỉnh nhẹ ở đó rồi ghi lại được. Nút và nội dung kèm theo thay đổi theo công tắc ở trang Hệ thống, ví dụ tắt hệ thống kỹ năng thì là “Đăng ký một lượt (gồm Trang phục, Nhật ký)”. “Đăng ký nhân vật hiện tại” trước đây vẫn chỉ đăng ký.
- Khi tự ghi ở trang Nhật ký của trang Đăng ký, cùng một ngày truyện đã có nhật ký thì thay luôn bài đó, tiện viết lại; mô hình theo dõi tự viết nhật ký thì vẫn một ngày truyện một bài.

## v1.0.0

### Thêm mới và điều chỉnh

- Thêm phương vị lưng thai: lưng của mỗi thai hướng về trái trước, phải trước, trái sau hoặc phải sau của mẹ (bốn thế chẩm trong sản khoa), độc lập với góc ngôi thai. Quyết định ngẫu nhiên lúc thụ thai, thai do phân tách cùng trứng là ảnh gương (trái phải ngược nhau, trước sau giống nhau); những ngày thai kỳ không dịch chuyển thì thỉnh thoảng trở mình, càng về sau càng ít; vào khung chậu rồi thì trái phải cố định, lưng hướng sau thì trong chuyển dạ có dịp tự xoay ra trước. Ở chế độ sinh thật, lưng thai ngôi trước hướng sau thì tiến độ giai đoạn chuyển dạ 1, 2 còn 80%, đau hơi cao hơn. Prompt kèm miêu tả kiểu “lưng thai hướng trái trước” (ngôi ngang thì viết hướng lên hoặc hướng xuống); `rotate` của `bsAssistFetalPosition` dùng `backSide` để xoay lưng thai được, đã vào khung chậu thì chỉ đổi được trước sau. Đăng ký nhân vật chỉ định được, phần gỡ lỗi ngôi thai ở trang Biến số đầy đủ cũng đặt thẳng được.
- Song thai khóa nhau đổi thành cấu hình thật: chỉ khi thai ngôi trước là ngôi mông đã ở cửa vào, thai thứ hai ngôi đầu, cân nặng gần bằng, áp lực đủ mà ép xuống thì mới có thể xảy ra (mỗi lần thử 20%), không xét độ thân thiết nữa, hai cằm móc vào nhau; ngôi trước là ngôi đầu hoặc thai thứ hai không phải ngôi đầu thì thai thứ hai chỉ chờ ở vị trí thấp của tử cung. Bỏ “chen cửa vào” trước đây (hai thai cùng chen ở cửa vào), ngôi ngang, song thai khóa nhau và kẹt vai đều không tự gỡ theo thời gian. Muốn tạo trạng thái bệnh lý bằng phần gỡ lỗi ngôi thai ở trang Biến số đầy đủ thì cũng phải hợp cấu hình khóa nhau.
- `lift` của `bsAssistFetalPosition` trong chuyển dạ không nâng ngược thai đã vào khung chậu được nữa; song thai khóa nhau chỉ gỡ được bằng `rotate` xoay một trong hai thai, vừa gỡ thì thai thứ hai lui về vị trí thấp của tử cung.
- Mẹ vỗ về thai mà thất bại thì thai chỉ là không đáp lại, ngôi thai không còn xoay nhẹ theo.
- `bsAssistFetalPosition` thêm `actor=fetus`, để bất kỳ thai nào tự động có ý thức: tự xoay mình hoặc đổi hướng lưng, rút lên, chui xuống, đạp rách màng thai. Không tốn sinh lực của mẹ, nhưng mẹ vẫn chịu cơn đau dữ hoặc áp lực tinh thần; thai không tự kéo mình ra được, cũng không gỡ được vai đang kẹt của mình, giới hạn còn lại giống thao tác từ ngoài, ví dụ vào khung chậu rồi chỉ xoay nhẹ được, trong chuyển dạ không tự lui được, nhưng một thai trong cặp khóa nhau tự xoay ra được. Thai máy thường thì không nên gọi.
- Đưa vào (`bsAddSperm` insert) trong Tiền triệu chuyển dạ và chuyển dạ sẽ húc tới thai ở trước nhất, mỗi lần đưa vào tính một lần, đổi người đưa vào cũng tính: tiền triệu thì đẩy thai dẫn đầu lên, kéo dài tiền triệu thêm 1/4 thời lượng ban đầu (chế độ sinh thật cũng chịu giới hạn kéo dài); Giai đoạn chuyển dạ 2 thì húc thai ngôi trước trong đường sinh lùi lại, trừ tiến độ bằng 30% ngưỡng của đoạn này, lúc lọt đỉnh thì trừ 50% (không phải chế độ sinh thật thì còn 60%, nhiều nhất lùi về điểm bắt đầu của đoạn), đồng thời mài màng thai 25／50, mài thủng thì vỡ ối luôn; Giai đoạn chuyển dạ 1 mới chỉ vào khung chậu thì cách cổ tử cung, chỉ đau thôi. Xuất tinh trong tiền triệu thì làm chín cổ tử cung, tiền triệu ngắn đi 1/8 thời lượng ban đầu, có thể vì vậy mà chính thức khởi phát. Mỗi lần húc đều gây một cơn đau dữ (dùng chung giới hạn +5 với thao tác ngôi thai), độ thân thiết của thai bị húc giảm mạnh (tiền triệu −2, vào khung chậu −3, đường sinh −5, lọt đỉnh −8, phạm vi thân thiết −50～50); ngôi trước đã ra hoặc kẹt vai thì không có gì để đẩy, không tác dụng. Kết quả ghi trong thông báo và câu trả về của công cụ.
- Đầu thẻ Thai kỳ của trang theo dõi thêm hình cắt dọc tử cung bằng điểm ảnh, phối màu thiết kế riêng theo bối cảnh sáng tác của từng chủ đề: Tu tiên là thành tử cung bích ngọc, thai bạch ngọc mỡ dê và màng vàng khảm ngọc, kinh huyết dùng chu sa; Kỳ ảo là thành mực nâu đỏ màu da thuộc, thai giấy da cừu và màng vàng lá; Ai Cập là neon vàng lam của năm 2077 (thành vàng kim, thai và màng màu xanh lơ, cảnh báo đổi thành hồng đào); Anh Đào là nền nhạt trắng hồng mềm mại, tương phản thấp; Toàn ảnh là hình chiếu xanh lơ với màng ánh cầu vồng đỏ tươi; Gothic là nền đen, thành nhung đỏ máu, thai nhợt nhạt và mắt đỏ; Hơi nước là thành đồng đỏ, thai đồng thau và màng xanh gỉ đồng; Cthulhu là thành tím bạch tuộc, buồng tử cung xanh đen vực sâu, thai trắng xương bệnh hoạn và màng xanh huỳnh quang sinh học; Thủy mặc là nền giấy tuyên, buồng mực nhạt, thành mực đậm, cảnh báo dùng chu sa, vẽ xong thêm một lớp xử lý nét bút (mép nét phi bạch, bên mực loang); Kiến tạo là nền áp phích màu kem, buồng đen, thành đỏ tô phẳng mảng lớn. Mô phỏng và Phế thổ vốn là màn hình đơn sắc, cả hình đổi theo độ sáng thành đơn sắc màu đại diện của chủ đề; iPhone giữ phối màu tả thực màu da thịt. Mắt thai và đốm trên trứng đổi sang dùng màu nét của từng chủ đề. Chế độ sáng và tối lấy màu riêng. Tử cung lớn dần theo thai trình; chưa mang thai là tử cung nhỏ, nội mạc của kỳ kinh nguyệt, nang noãn, rụng trứng, hoàng thể, hồi phục hậu sản và giả thai mỗi thứ một khác, kỳ kinh nguyệt có kinh huyết chảy ra. Thai được vẽ theo thứ tự trái phải, vị trí xuống, góc ngôi thai, phương vị lưng, cân nặng, phôi hình và thai kỳ, mỗi túi thai vẽ thành một bọng nước bọc thai: bên trong là lớp màu nước ối sáng hơn buồng tử cung một chút, mép là một đường màng liền màu lạnh, cỡ khít với thai thật sự vẽ ra, cùng trứng chung túi thì gộp thành một bọng; vẽ từng thai từ sau ra trước, bọng phía trước che một góc thai phía sau. Đường màng đổi theo độ bền màng ối: nguyên vẹn thì nét liền cả vòng, mỏng đi thì đứt quãng, dưới 30 thì đáy hở và nước ối nhạt đi, vỡ rồi thì không vẽ, đặc tả vỡ ối cũng đổi sang dùng cùng đường màng ấy nứt ra. Nhiều nhất vẽ 5 thai, còn lại ghi “+N”; thai dị kỳ chưa hé lộ và phôi chờ làm tổ thì không vẽ. Áp lực càng cao thành tử cung càng căng, cực cao thì vách bên run; buồng trứng đỏ và phát sáng theo ham muốn; tinh dịch đọng ở đáy buồng tử cung, mang thai thì tử cung to ra, trải rất mỏng, gần như không thấy. Ở chế độ sinh thật, thai bị kẹt được đánh dấu bằng khung cảnh báo nhấp nháy và ký hiệu, ngay dưới hình tử cung có một dòng cảnh báo theo màu chủ đề viết thai nào, kẹt ở đâu, ví dụ “thai 1 kẹt vai”, “thai 1 và thai 2 khóa nhau, kẹt ở cửa vào”, “thai 1 ngôi ngang, không vào được khung chậu”, số thứ tự nhất quán với chi tiết thai nhi. Trong lúc mang thai mà áp lực tới một nửa giới hạn thì chỗ đó đổi sang viết nguy cơ áp lực: đầu và giữa thai kỳ là “áp lực tử cung quá cao, có nguy cơ sẩy thai”, thai kỳ cuối là “có nguy cơ sinh non”, lâm bồn kỳ và quá hạn là “chuyển dạ sắp khởi phát”; đã cảnh báo rồi mà lần đẩy sau vẫn chưa dịu thì sẽ xảy ra (lâm bồn kỳ và quá hạn mà áp lực đạt 66% giới hạn là như vậy) thì đổi thành nhấp nháy “áp lực tử cung chưa dịu, sắp sẩy thai／sinh non” hoặc “áp lực tử cung đã tới ngưỡng, sắp khởi phát”. Được miễn sẩy thai bảo vệ thì không hiện, nhưng khởi phát tự nhiên ở 66% của lâm bồn kỳ và quá hạn không bị miễn nhiễm chặn, vẫn hiện.
- Thai trong hình tử cung đổi thành dáng phẳng hai màu: đầu tròn lớn màu nhạt đè lên một thân bầu dục nghiêng, tay chân mỗi thứ một mẩu chi ngắn duỗi ra trước, không có khung ngoài, chỉ nhờ sắc độ để phân bộ phận; thai sinh có một đoạn dây rốn cong ra từ bụng. Mắt luôn được vẽ để thấy mặt quay về đâu: lưng thai hướng trước là mặt nghiêng một mắt nhắm, hướng sau thì mặt quay ra ngoài, hai mắt thêm miệng, lưng hướng phải thì lật trái phải. Thai kỳ đầu là phôi đầu to kéo một đoạn đuôi cong. Noãn thai sinh ở thai kỳ giữa là phôi nhỏ bọc trong trứng, thai kỳ cuối phá vỏ còn vài mảnh vỡ và không có dây rốn; thai chuyển noãn sinh ở thai kỳ đầu bên ngoài có mấy mảnh vỏ rời, thai kỳ giữa vỏ khép thành một vòng đầy đủ. Thai được vẽ thẳng bằng điểm ảnh gốc theo cỡ thật, 8 hướng ngôi thai, lật gương và ép, thế chéo không còn răng cưa do xoay; quanh mỗi thai chừa một vòng khe màu buồng tử cung, đa thai chồng nhau vẫn phân biệt được. Hình thu nhỏ ở chi tiết thai nhi cũng đổi mới theo.
- Trứng và bất định hình trong hình tử cung đổi sang cùng cách vẽ. Trứng màu kem đầu nhọn hướng lên, dưới phải một bậc tối, trên trái một điểm sáng; phôi của noãn sinh và thai chuyển noãn sinh sau khi sinh mới ấp, nên trứng trong tử cung không thấy thai: thai kỳ đầu vỏ mềm hắt ra lòng đỏ, thai kỳ giữa vỏ dày lên, lòng đỏ chỉ còn bóng, thai kỳ cuối vỏ cứng hình thành, có vài đốm; noãn thai sinh ở thai kỳ đầu thấy được lòng đỏ và một chút phôi nhỏ. Thai chuyển noãn sinh ở thai kỳ cuối cũng dáng trứng ấy, trên vỏ luôn có một lớp ô tinh thể hình thoi, màng ối hóa cứng áp sát lên trứng (phủ một lớp màu màng hơi lạnh, mép ngoài một vòng đường màng), bên ngoài không còn túi nước ối: màng nguyên thì phủ cả quả, mỏng đi thì khuyết từng mảng, dưới 30 thì rách ở đầu gần cổ tử cung lộ vỏ, vỡ rồi thì chỉ còn vỏ trứng có ô tinh thể; vòng vỏ đang hình thành ở thai kỳ đầu và giữa cũng dùng màu màng. Bất định hình vẽ thành Slime: một khối đỉnh tròn đáy bằng, trên trái một vệt bóng, giữa là nhân sáng nửa trong, hai mắt, thai kỳ giữa tách ra một giọt nhỏ, thai kỳ cuối to hơn, rủ hai sợi nhầy và mọc một đôi tai thỏ.
- Đưa vào, xuất tinh, rụng trứng, thụ tinh, mang thai hộ, thể khảm, hồi quy vào thai, làm tổ thành công hay thất bại và vỡ ối thì khi mở trang theo dõi phát một lần đặc tả (cửa sổ nhỏ góc trên phải, vỡ ối cùng đưa vào, xuất tinh thì diễn thẳng trên hình tử cung), chỉ phát sự kiện gần nhất, xem rồi thì không tự phát lại, bấm nút phát lại ở góc dưới phải hình tử cung để xem lần nữa; sự kiện liên quan tới thai chưa hé lộ thì không phát.
- Thẻ thai nhi đổi thành “chi tiết thai nhi”, thu vào nút ở góc trên trái hình tử cung, bấm mở thì nổi trên hình bằng bảng tinh gọn, không mang thai thì không hiện; số thứ tự nhất quán với thứ tự trái sang phải trên hình. Mỗi thai là một đoạn gập được: hàng tiêu đề luôn hiện hình thu nhỏ và bội số cân nặng phía dưới, “thai N, biểu tượng giới tính, ngôi thai”, hình thu nhỏ của thai ngôi trước thêm khung vàng, mở ra mới thấy “bên cha, chủng tộc bên cha”, phương vị lưng, mẹ di truyền và nhãn lai lịch, thai giáo gập thêm một lớp bên trong; ngôi thai chỉ hiện ngôi đầu, ngôi mông, ngôi ngang hoặc ngôi chéo. Phôi hình, vị trí xuống, góc ngôi thai, noãn kèm và số nguồn khảm đổi sang xem trên hình tử cung hoặc nhãn, không viết chữ thêm nữa.
- Độ thân thiết chỉ xem được trong chi tiết thai nhi: bấm hình thu nhỏ của thai nào thì trên đầu thai trong hình hiện hiệu ứng điểm ảnh, quyến luyến là ba trái tim bay lên, gần gũi là trái tim thêm lấp lánh, bình đạm là “…”, xa cách là giọt mồ hôi, bài xích là gân giận chớp động và làm thai rung; bấm hình thu nhỏ không kéo theo mở hay gập thai đó. Bản thân hình tử cung không hiện độ thân thiết.
- Cài đặt hệ thống thêm công tắc “hoạt ảnh chờ của hình tử cung”. Tắt hoặc hệ thống đặt giảm hiệu ứng chuyển động thì chỉ vẽ hình tĩnh; hình cuộn ra ngoài hoặc thẻ bị ẩn thì hoạt ảnh cũng dừng. Tắt hoạt ảnh chờ thì đặc tả sự kiện vẫn phát một lần, giảm hiệu ứng chuyển động thì không phát.
- Hệ thống trang phục đổi thành phần mở rộng: chỉ cần có một nhân vật thật sự có dữ liệu quần áo (tủ đồ có món ngoài trần truồng, hoặc trang phục đã ghi nhận, có phụ kiện hoặc quần áo tạm thời) thì mới bật. Tất cả đều “trang phục chưa ghi nhận” thì công cụ tủ đồ, giải thích biến tủ đồ và wardrobe／outfit trong trạng thái đều không gửi, mỗi lượt theo dõi bớt khoảng 2.2k token; đăng ký nhận ra trang phục, bổ sung tủ đồ hoặc tự thêm quần áo thì tự bật, bật rồi thì nhân vật chưa ghi nhận cũng được gửi, thay đồ thẳng được.
- Trạng thái tiêm vào tuyến chính thêm một đoạn “đọc nhanh trường trạng thái” tinh gọn, chỉ giải thích phần thật sự xuất hiện trong lượt này (trị số cơ bản và trạng thái đưa vào, nhu cầu, có thai kỳ mới nói thai và chuyển dạ, có tủ đồ mới nói trang phục, có tâm lý mới nói tâm lý), khoảng 150～330 token, để mô hình tuyến chính không còn chỉ thấy tên trường.
- Giải thích biến `[pregnant]` của trình theo dõi bỏ phần lặp: quy tắc của thao tác ngôi thai, hoạt động tự chủ của thai, tương tác mẹ con, húc khi đưa vào và `bsImplantEmbryo.count` chỉ còn trong giải thích của từng công cụ, định dạng triệu chứng thai kỳ nhập vào `[metabolism]`, giải thích góc và vị trí ngôi thai được rút gọn, bớt khoảng 0.8k token.
- Rút gọn trạng thái (theo dõi và tuyến chính dùng chung): trường có giá trị null, chuỗi rỗng, danh sách rỗng hoặc đối tượng rỗng đều lược bỏ, lược bỏ tức là “không có”, chỉ giữ `outfit.mainItemId=null` biểu thị trang phục chưa ghi nhận; `pregnantDescription` chỉ gửi trong các giai đoạn liên quan thai kỳ (có thai, thai kỳ, Tiền triệu chuyển dạ, chuyển dạ, hồi phục hậu sản, giả thai). Đo bằng nhân vật thật, có mặt chưa mang thai mỗi người từ khoảng 695 xuống 487 token, mang thai khoảng 922 → 875, ngoài cảnh khoảng 189 → 172; nhiều người thì hai phía cùng bớt theo số người.

### Tương thích

- Từ 1.0.0, cấu trúc bản lưu được coi là chuẩn chính thức. Bản này bỏ mọi phép đọc chuyển đổi bản lưu cũ 0.x, bản lưu cũ xin mở cuộc trò chuyện mới: `urine`／`stool` của chuyển hóa, tên khóa cũ của triệu chứng thai kỳ, `inheritedTalents` của thai và con, `covering` của trang phục, hồ sơ con không có id, cờ hồi chiêu đã bỏ, bản chụp tầng định dạng đời đầu (chữ ký từng tầng, chưa đánh dấu chế độ, dữ liệu nhân vật không phải định dạng khác biệt), chữ ký thất bại cũ của tự thử lại; trong thiết lập thì bỏ công tắc danh mục chủng tộc cũ `raceCatalogInPrompt`, chuẩn miêu tả đặc tả đã bỏ, và phép chuyển đổi tự xếp thành thủ công khi không có chế độ nhiệt độ. Loại phái sinh `修行` không còn tự khớp với `Tu Luyện` (v0.9.5 đã tách thành Tu Luyện và Ma Đạo), cách viết phồn thể vẫn dùng được.

## v0.10.0

### Thêm mới và điều chỉnh

- Sức nuôi dưỡng thai đổi thành do chăm sóc nhu cầu quyết định. Bất kỳ nhu cầu nào ở “cao” mà dùng `bsExcreteMetabolism` xử lý triệt để về “không” thì bù khoảng 1 điểm, chỉ xử lý một nửa thì không tính; để tới “bùng” thì trừ khoảng 1 điểm, dừng ở “bùng” thì mỗi đủ 24 giờ trừ thêm một lần; “đầy” thì không cộng không trừ. Điểm quy đổi theo chủng tộc: nhu cầu được loại phái sinh miễn càng nhiều thì mỗi lần chấm điểm càng nặng, phần cộng chia thêm `1 + fetalEnergyDrain`, để người mẹ chịu tải thấp không vì nhu cầu tăng nhanh mà nuôi ra thai khổng lồ. Sức nuôi dưỡng của nhân vật có `immune.metabolism` thì đóng băng hoàn toàn, prompt cũng không gửi nhu cầu, sức nuôi dưỡng, tắc nghẽn／tích nhanh／nới dung lượng do thai kỳ và giải thích nhu cầu phái sinh của nhân vật đó.
- Sức nuôi dưỡng đổi thành mỗi thai ghi một phần: mỗi lần chấm điểm thì phân ngay theo tuổi thai và vị trí của từng thai, càng gần đáy tử cung thì được càng nhiều, hụt càng ít; từ ba thai trở lên thì thai giữa kém nhất, hai đầu tốt nhất. Mỗi tuần từng thai tự quy đổi thành cân nặng rồi về 0, thay đổi mỗi tuần có giới hạn, thiếu hụt sâu mấy cũng chỉ nhỏ dần từng bước. Prompt chỉ hiện tổng. Cân nặng đủ tháng của Nhân tộc khoảng từ chăm tốt ×1.24, để tới “bùng” mới xử lý ×0.79, tới hoàn toàn không xử lý ×0.57, chủng tộc có thai kỳ dài ngắn và sức chịu khác nhau rơi vào khoảng gần như vậy.
- Tương tác mẹ con không còn ảnh hưởng sức nuôi dưỡng, cũng không kiêm việc kháng sinh nở của Tiền triệu chuyển dạ, chỉ xử lý thân mật và vỗ về.
- Thêm vị trí xuống của thai: chạm đáy tử cung, tự do trong tử cung, thấp trong tử cung, vào khung chậu, vào đường sinh, lọt đỉnh, ngôi trước đã ra. Trong thai kỳ thấp nhất chỉ tới vị trí thấp trong tử cung, từ Tiền triệu chuyển dạ mới vào khung chậu được, Giai đoạn chuyển dạ 2 mới vào đường sinh; cửa vào mỗi lúc chỉ chứa một thai.
- Thai tự hoạt động: trong thai kỳ mỗi ngày, trong tiền triệu và chuyển dạ mỗi giờ phán một lần, có thể lên xuống hoặc đổi trái phải với thai kề; không dịch chuyển thì xoay ngôi thai theo quy tắc cũ. Thứ tự mảng nay biểu thị vị trí từ trái sang phải trong tử cung, không còn biểu thị thứ tự sinh, cũng không còn xáo cả bộ mỗi ngày; thai cùng trứng chung túi luôn kề nhau trong thứ tự, đổi chỗ với thai bên cạnh thì cả túi cùng dời. Tới đáy tử cung, vị trí thấp hoặc vào khung chậu thì phát thông báo, thai chưa hé lộ không xuất hiện trong thông báo.
- Tiền triệu chuyển dạ chọn thai sâu nhất làm dẫn đầu, vị trí của nó tiến theo thời gian còn lại: nửa đầu ở vị trí thấp trong tử cung, nửa sau vào khung chậu và thành thai ngôi trước. Thai khác không tranh cửa vào trong tiền triệu.
- Thai ngôi trước được khóa bằng danh tính cố định, đổi chỗ hay chèn thai mới đều không đổi thai sẽ sinh; Giai đoạn chuyển dạ 2 xuống dần theo “vào đường sinh → lọt đỉnh → ngôi trước đã ra”, khoảng nghỉ của đa thai thì thai kế vào khung chậu lại rồi mới xuống. `laborFetusIndex` được thay bằng `laborBirthNumber` (đang sinh thai thứ mấy), trong prompt thai đang xuống hoặc đang sinh ra mang `presenting: true`.
- Khi một lần đẩy vượt qua nhiều giai đoạn chuyển dạ, thời gian còn lại được mang lần lượt sang giai đoạn kế, thời gian thừa sau khi tiền triệu đi hết cũng mang vào Giai đoạn chuyển dạ 1; thông báo từng đoạn nối theo thứ tự, thông báo sinh ra không bị tiến độ phía sau đè. Nhảy thời gian dài có thể một lần đi hết nhiều giai đoạn, thậm chí sinh xong nhiều thai.
- Mỗi thai có màng ối riêng, song thai cùng trứng dùng chung một túi. Áp lực cao trong thai kỳ mài ngẫu nhiên một túi; phần mài ở Giai đoạn chuyển dạ 1 và tiền triệu thì mỗi túi cùng gánh tải của mọi thai, càng nhiều thai càng mau vỡ; Giai đoạn chuyển dạ 2 chỉ mài túi của thai ngôi trước. Chuyển dạ nhanh khi áp lực đạt giới hạn chỉ làm vỡ túi của thai ngôi trước, không còn vỡ toàn bộ. Prompt khi các túi giống nhau thì chỉ cho một trị số bền, không giống nhau thì ghi trên thai là màng mỏng／màng nguy／đã vỡ.
- Thai trong của thai trong thai có túi riêng: vỡ thì nghĩa là được vật chủ sinh ra ngay trong tử cung, thành một thai độc lập và giữ vị trí lúc đó, gia phả vẫn ghi là con của vật chủ; mãi không vỡ thì sinh ra cùng vật chủ.
- Chế độ sinh thật thêm đẻ khó có cấu trúc: thai ngôi ngang của thai sinh và noãn thai sinh dừng ở vị trí thấp trong tử cung, không vào khung chậu được; cân nặng gần nhau, rõ ràng bài xích mẹ và áp lực đủ thì thai thứ hai có thể chen vào cửa một cách bệnh lý, hai thai cùng kẹt, góc đối nhau thì nâng lên thành song thai khóa nhau; thai sinh ngôi đầu lọt đỉnh mà áp lực đạt giới hạn, sinh lực về 0 thì xảy ra kẹt vai. Chen cửa vào ở tiền triệu và Giai đoạn chuyển dạ 1 có dịp tự lui, khóa nhau và kẹt vai thì không mất theo thời gian. Cảnh báo đẻ khó nhắc theo loại các động tác trợ sinh dùng được, và giữ lựa chọn sinh phẫu thuật.
- Không phải chế độ sinh thật thì không hình thành các tắc cứng trên, cũng không còn lượt không tiến kiểu “cơn gò yếu, chuyển dạ đình trệ”.
- Giai đoạn chuyển dạ 2 thêm hiệu chỉnh sinh lực cho thai to: cân nặng thai từ 1.5 trở lên mà sinh lực không đủ thì thai xuống và sinh ra chậm lại, từ 2.0 trở lên thì hiệu chỉnh đầy đủ, thấp nhất vẫn giữ 0.25 lần tiến độ; sinh lực 200 thì chống đỡ hoàn toàn. Cả hai chế độ sinh đều áp dụng.
- Thêm `bsAssistFetalPosition`, chỉ dùng khi truyện viết rõ có thao tác bằng tay, dụng cụ hoặc phép thuật: `rotate` xoay ngôi (đã vào khung chậu thì chỉ chỉnh nhẹ, kẹt vai thì xoay thẳng vai được), `lift` nâng lên một bậc (tiền triệu nâng thai dẫn đầu thì hoãn sinh; trong chuyển dạ chỉ nâng về được thai đang cùng thai khác kẹt ở cửa vào), `descend` đẩy xuống một bậc (tiền triệu thì rút ngắn tiền triệu, trong chuyển dạ không dùng được), `rupture` phá ối, `extract` trợ sinh kéo thai đang trong đường sinh ra ở Giai đoạn chuyển dạ 2. Qua kiểm tra là chắc chắn thành công; nâng lên cần đủ sinh lực, đẩy xuống và xoay tốn một nửa, không đủ thì từ chối và không đổi trạng thái nào. Mỗi lần thao tác gây một cơn đau dữ (thể hiện ở `laborPain`, thao tác liên tiếp chồng tới giới hạn +5, mỗi giờ giảm nửa), trong thai kỳ thì đổi thành tăng áp lực tinh thần.
- Bầy trứng đổi thành noãn kèm của từng thai `companionEggCount`: chỉ tính trứng nền không phát triển, không gồm chính đời con hữu hiệu. Tham số chủng tộc “số trứng điển hình một bầy” đổi thành “số noãn kèm điển hình”. Vì một thai kỳ thường có hai ba đời con hữu hiệu, mỗi con mang một phần noãn kèm, trị số mặc định của chủng tộc mắn được hạ, để tổng số trứng của một thai kỳ điển hình trở lại cỡ một ổ cũ: Quái Ngư loại 32, Oa Nhân 35, Giáp Xác tộc 20, Xã Hội Trùng tộc 16, Thủy Mẫu tộc 14, Arachne 12, Hải Mã tộc 12, Bách Túc Cơ 10, Hải Yêu 10, Hải Quát Du tộc 9, Quy tộc 7, Chân Khuẩn Á Nhân 6, Độc Cư Trùng tộc 6, Thực Vật Á Nhân 4, Tích Dịch Nhân 4, Xúc Tu Quái 3; Bảo Tương Quái 7, Hoạt Thể Khải Giáp 5, Quái Điểu loại 3, Slime 3, Cẩu Đầu Nhân 1 giữ nguyên. Ảnh hưởng của lượng tinh dịch và phép tính con lai không đổi, chủng tộc có trung bình 0 thì không bao giờ có noãn kèm. Phân tách cùng trứng chia đều noãn kèm cho cả nhóm, thể khảm thì lấy tổng hai bên. Mỗi thai sinh ra thì thải noãn kèm của mình theo và viết vào thông báo, bằng 0 thì lược. Bối cảnh ra đời trong hồ sơ con đổi thành `birthCompanionEggCount`.
- Thẻ thai nhi ở trang theo dõi thêm “vị trí” và “noãn kèm”; trong prompt mỗi thai kèm chữ vị trí (bị kẹt thì ghi rõ nguyên nhân), trị số chính xác và dấu nội bộ thì không gửi ra. Trang Biến số đầy đủ thêm “gỡ lỗi ngôi thai và vị trí xuống”, đặt thẳng được góc, vị trí xuống, chỉ định thai ngôi trước, và ở chế độ sinh thật tạo được trạng thái bệnh lý hai thai kẹt cửa vào; đặt xong vẫn chịu giới hạn của giai đoạn và sức chứa của cửa vào, công cụ này không mở cho trình theo dõi.
- Nút, thẻ, danh sách nhân vật và lựa chọn chủ đề khi bấm thì hơi thu nhỏ và tối đi, chạm trên điện thoại cũng có phản hồi ngay; hệ thống đặt giảm hiệu ứng chuyển động thì chỉ tối đi. Các nút phải chờ như phân tích, đăng ký, suy diễn, tạo, kết nối mô hình và làm mới preset thì trong lúc xử lý bị khóa và hiện sọc chéo chạy chậm.
- Yêu cầu tới mô hình dừng được bất cứ lúc nào: thông báo thường trực “đang cập nhật theo dõi…” của theo dõi, và của đăng ký, suy diễn sinh sản, trang phục chuẩn bị, nhật ký, suy diễn kỹ năng đang chạy, bấm một cái là dừng yêu cầu đang chạy của quy trình đó và ngưng thử lại về sau, hiện thành cảnh báo chứ không phải lỗi. Dừng xong thì giống thất bại, hội thoại chưa thay đổi thì không tự thử lại, phân tích tay vẫn dùng được.
- Trang Biến số đầy đủ thêm thẻ “lịch sử”, xem chỉ đọc trạng thái nhân vật lúc đó của 24 bản chụp tầng gần nhất, và có thể chỉ liệt kê trường khác với trạng thái hiện tại (bản chụp → hiện tại); xem thì không đổi trạng thái hiện tại.

### Sửa lỗi

- Sửa lỗi chế độ loại trừ／danh sách trắng／tuyến chính của sách thế giới thật ra không có hiệu lực: sách thế giới đã lọc vẫn gửi kèm `originalData` (mục gốc đầy đủ) mà SillyTavern lưu vào yêu cầu, mục bị loại trừ vẫn tới mô hình. Nay chỉ gửi tên sách và mục đã qua lọc, định dạng sách thế giới không nhận ra thì không gửi.
- Số thai trong cùng một người mẹ không bao giờ dùng lại, giảm thai, sẩy thai hoặc sang lần mang thai khác thì thai mới không nhận số cũ, tham chiếu tới thai ngôi trước và vật chủ của thai trong thai không trỏ nhầm đối tượng.
- `fetusIndex` của `bsAbortion` đổi thành phân tích theo danh sách thai mà prompt thấy được; trước đây thai dị kỳ chưa hé lộ xếp ở trước thì có thể giảm nhầm thai.
- Phân tách cùng trứng không còn sao chép nguyên cả bầy trứng cho từng bản sao.

### Tương thích

- `bsRuptureMembranes` đã bỏ, vỡ ối đổi sang dùng `bsAssistFetalPosition` (`action=rupture`, chỉ định thai được bằng `fetusIndex`); thẻ nhân vật hoặc preset viết cứng tên công cụ cũ thì phải cập nhật.
- Hoãn sinh trong Tiền triệu chuyển dạ đổi sang dùng `bsAssistFetalPosition` (`action=lift`), phép phán kháng cự theo xác suất trước đây đã bỏ, tương tác mẹ con không còn tác dụng này.
- Không tương thích bản lưu cũ: các trường liên quan thai kỳ, sinh nở đã đổi thành ghi riêng từng thai, bản lưu cũ không được chuyển đổi, xin mở cuộc trò chuyện mới.
- Phần ghi đè “số trứng điển hình một bầy” cũ trong Bách khoa không còn hiệu lực, phải đặt lại bằng “số noãn kèm điển hình” (là số trứng đi kèm mỗi đời con hữu hiệu).

## v0.9.9

### Thêm mới và điều chỉnh

- Bách khoa chủng tộc dùng ba thẻ “dị chủng／loại phái sinh／chuẩn mực thế giới”; lời nhắc chuẩn mực thế giới và thao tác nhanh “tả thực hiện đại／thu nhận tất cả” tập trung ở trang chuẩn mực thế giới. Mở trình sửa tham số chủng tộc và phái sinh thì tự đưa vào vùng nhìn thấy.
- Danh mục kỹ năng có “Prompt chuẩn mực kỹ năng” lưu theo cuộc trò chuyện, giới hạn được loại kỹ năng mà câu chuyện hiện tại nên nhận diện, lập và phát triển, áp dụng cùng lúc cho suy diễn kỹ năng ban đầu và trình theo dõi; đổi chuẩn mực không xóa dữ liệu kỹ năng sẵn có. Ngoài ra có hai bộ mặc định tùy chọn: khai phát bộ phận 6 mục (khoang miệng, ngực, tính khí, tử cung, hậu môn, niệu đạo) và hành vi／khuynh hướng 9 mục (dạo đầu, hầu hạ, thủ dâm, lộ thể, trói buộc, khuynh hướng M／S, đồ chơi tình thú, hành vi nhiều người). Hai bộ nhập riêng được, nhập lại thì loại trùng theo tên; trang chi tiết kỹ năng sửa được tên và Prompt mô tả gửi vào trình theo dõi, nhân vật tham chiếu bằng ID kỹ năng ổn định để giữ liên kết, kinh nghiệm tích qua `bsTrainSkill`. Khuynh hướng M／S chỉ lớn lên khi nhân vật thể hiện rõ là hưởng thụ, mong đợi hoặc chủ động tìm kiếm, chỉ chịu hoặc gây hành vi liên quan thì không tính.
- Đăng ký nhân vật xong là dùng được tủ đồ. Đăng ký nhận diện trang phục hiện tại đáng tin, tư liệu không đủ thì ghi “trang phục chưa ghi nhận”; “bổ sung tủ đồ” thêm được ít quần áo khi cần, và không ép nhân vật thay đồ. Tên quần áo và Prompt mô tả ổn định gửi vào trình theo dõi sửa được bất cứ lúc nào trong tủ đồ của nhân vật, ID quần áo và liên kết với trang phục đang mặc không đổi.
- Quần áo dùng cấp theo nghĩa: main là một bộ đồ nền hoàn chỉnh, có che giấu 4 cấp, độ rộng 4 cấp, tiện lợi 3 cấp và nâng đỡ 3 cấp; accessory chia thành nội y, áo khoác ngoài, giày tất, mũ / trâm cài, trang sức, đồ nâng đỡ và khác, nhiều nhất áp hai mục bù cố định. Hệ thống tính `pregFit` từ các cấp này.
- `outfit.mainItemId=null` nghĩa là trang phục chưa ghi nhận, `0` nghĩa là rõ ràng trần truồng; trạng thái trần truồng kèm được phụ kiện, nghĩa là nhân vật chỉ mặc các phụ kiện đã liệt kê. Xóa trang phục chính đang mặc thì trạng thái trang phục thành chưa ghi nhận.
- `bsChangeOutfit` tạo và mặc main／accessories mới được trong cùng một lần gọi nguyên khối; `scope=owned` thì cất vào tủ đồ lâu dài, `scope=temporary` dùng cho quần áo tạm thời lúc này như đồ bệnh nhân, đồ mượn. `bsAddWardrobeItem` cũng thêm thẳng quần áo được cho nhân vật đã đăng ký chưa lập tủ đồ.
- Tracker payload cung cấp danh mục tủ đồ tinh gọn cho nhân vật trong cảnh và ngoài cảnh, trang phục đang mặc gồm chi tiết ngoại quan ổn định; quần áo hiện tại trong cửa sổ thai kỳ kèm thêm trị số suy ra của bốn chiều.
- Nguồn tinh dịch hiện bằng biểu đồ tròn theo tỷ lệ, dùng cho một hoặc nhiều nguồn; giữa biểu đồ hiện tổng lượng còn sót, chú giải liệt kê tên nguồn, chủng tộc, tỷ lệ và lượng còn sót.
- `bsAddSperm` dùng ba action `insert`, `deposit`, `withdraw` để điều khiển trạng thái đưa vào. Biến cơ bản của nhân vật gồm `penetrationState` (`idle`／`inserted`／`spent`) và `penetrationSource`: bản thân đưa vào không tăng tinh dịch, xuất rồi thì phải đưa vào lại mới xuất lại được, rút ra thì về `idle`. Nguồn khác nhau dùng một lần `insert` là hoàn tất chuyển giao nguyên khối, trạng thái chỉ ghi nguồn hiện tại.
- Biến UI một tầng `profile.conceptionCue` đánh dấu thụ tinh tự nhiên, cấy mang thai hộ, hồi quy vào thai, thể khảm hoặc hình thành thai trong thai, và được xóa trước khi áp kết quả theo dõi kế tiếp; biến này không gửi vào lời nhắc. Phôi hình thành từ Hùng hạch／Thư hạch mang vĩnh viễn tag thai `androgenesis`／`gynogenesis`.
- “Quy mô bầy trứng” tách số trứng hoặc ấu thể của một thai kỳ／một lần đẻ khỏi thẻ thai nhi, số người trong gia phả. `clutchSize` của mỗi thẻ thai nhi biểu thị cả bầy trứng mà đời con hữu hiệu đó thuộc về; phần kể và thông báo sinh nở nêu được số lượng cả bầy, gia phả thì lập một đời con hữu hiệu cho mỗi thẻ thai nhi, và lưu bối cảnh bầy trứng lúc ra đời bằng `birthClutchSize`.
- Bách khoa chủng tộc thêm tham số sửa được “số trứng điển hình một bầy”. Mặc định mọi chủng tộc đều là 1, chỉ loài được đặt rõ mới tăng: Quái Điểu loại 4, Thực Vật Á Nhân 12, Chân Khuẩn Á Nhân 20, Xã Hội Trùng tộc 50, Độc Cư Trùng tộc 20, Tích Dịch Nhân 12, Hải Quát Du tộc 30, Quy tộc 20, Giáp Xác tộc 50, Bảo Tương Quái 8, Arachne 30, Bách Túc Cơ 25, Xúc Tu Quái 10, Cẩu Đầu Nhân 2, Quái Ngư loại 100, Hải Yêu 16, Oa Nhân 100, Thủy Mẫu tộc 50, Hải Mã tộc 30, Slime 4, Hoạt Thể Khải Giáp 6; Xà Nhân, Nhân Ngư và Thâm Tiềm Giả giữ rõ là 1. Bản thân noãn sinh, noãn thai sinh hoặc bất định hình chỉ nghĩa là cho phép nhiều trứng, không làm loài chưa chỉ định tự thành mắn.
- Bầy trứng của thụ tinh tự nhiên chỉnh theo lượng tinh dịch hữu hiệu của nguồn thắng: 20 là chuẩn, 10／20／30／40 lần lượt ứng với khoảng 0.75／1／1.25／1.5 lần bầy trứng, áp thêm dao động sinh lý ±10% và cố định lúc thụ tinh. Thụ tinh không trừ phần tinh dịch sót nhìn thấy; trị số điển hình 1, thai sinh, thai chuyển noãn sinh và hồi quy vào thai thì cố định một cá thể.
- Tổng lượng tinh dịch hữu hiệu lúc đó chỉnh `impregnationDifficulty` của lần này: 20 là lượng chuẩn, ít thì tăng độ khó thụ thai, dư thì cho phần cộng nhiều nhất 2 lần, bản thân tham số chủng tộc không bị ảnh hưởng. Con lai lấy thành phần có thai kỳ dài nhất quyết định loại phôi trước; phôi không phải thai sinh và không phải thai chuyển noãn sinh thì lấy trung bình nhân số trứng điển hình của mọi thành phần.
- Thẻ thai nhi ở trang theo dõi hiện quy mô bầy trứng, tóm tắt nguồn đăng ký của con hiện bầy trứng lúc ra đời. Đăng ký mở màn cung cấp được `clutchSize`, bỏ trống thì hệ thống tạo theo chủng tộc thai. `bsImplantEmbryo.count` là số thẻ thai nhi／ứng viên đời con hữu hiệu, số lượng cả bầy trứng hoặc ấu thể thì ghi bằng `clutchSize` của từng thẻ.
- Di truyền phái sinh hiệu chỉnh theo thai kỳ 280 ngày của Nhân tộc: độ thân thiết 0, tốc độ di truyền 1 thì từ tiến độ trung lập tới vạch phán di truyền cần 140 ngày, và phải vượt vạch mới kế thừa lúc ra đời. Tiến độ phóng thu đồng bộ theo thai kỳ của chủng tộc thai và biến tốc thai kỳ, loài có thai kỳ dài cần lâu hơn, thai kỳ đóng băng thì ngừng truyền; phái sinh chỉ một bên thì từ điểm trung lập tích về đúng phía mẹ／cha. 12 loại có tốc độ khác nhau hết: Thần Kỳ 0.25, Cơ giới 0.5, Khí Linh 0.65, Tu Luyện 0.8, Ma Đạo 1.0, Tự Liệt 1.1, Yêu Quái 1.25, Thú Hóa 1.4, Biến Dị 1.55, Tinh Tế 1.7, Huyết Tộc 1.9, Bất Tử 2.5.
- Bách khoa dị chủng thêm máy tính chỉ đọc, có ba nhóm suy diễn là thụ tinh tự nhiên, dự đoán đời sau, di truyền phái sinh; kết quả dùng phần ghi đè tham số hiện tại của Bách khoa, hiện xác suất thuộc về từng nguồn khi nhiều nguồn tinh mà không lệch theo thứ tự, ngày phán làm tổ sau thụ tinh, quy tắc đời sau theo nhân hình, nguồn phôi hình, tỷ lệ phân tách cùng trứng, cân nặng ban đầu, phạm vi bầy trứng và thời gian cần để vượt hẳn ngưỡng di truyền, không ghi vào biến nhân vật.
- Thụ tinh tự nhiên tính thời gian phơi nhiễm hữu hiệu và lượng hữu hiệu trung bình trong thời gian phơi nhiễm theo mức mất tuyến tính mỗi ngày của tinh dịch; độ khó dị chủng dùng tổng hợp nhân tham số hai bên, bội số khác phôi hình chỉnh thành 1.25.
- Khi tinh dịch và trứng cùng có, trang theo dõi hiện tỷ lệ thụ thai 24 giờ gộp mọi nguồn dưới biểu đồ tròn tinh dịch; trạng thái kỳ sinh sản cố định ở góc trên phải của khối, thụ tinh thường, thụ thai dị kỳ hoặc thai trong thai mà có phôi chờ làm tổ thì áp hiệu ứng nhịp đập. Chú giải nguồn tinh dịch không còn lặp lại phần trăm.
- Bách khoa chủng tộc thêm danh sách “tham số ghi đè đã lưu”, liệt kê mọi phần ghi đè chủng tộc và phái sinh còn hiệu lực trong tệp thiết lập (gồm mục không còn thấy trong danh mục, ví dụ Nhân tộc từng ghi đè ở bản đầu), xóa từng mục hoặc cả loạt được. Khóa ghi đè đồng thời gom về tên gốc, “khôi phục dựng sẵn” không còn sót phần ghi đè mà bản cũ ghi bằng mục con hoặc tên khác, không phải tự sửa tệp thiết lập của SillyTavern nữa.

## v0.9.8

### Thêm mới và điều chỉnh

- Loại phái sinh tăng lên 12 loại: thêm “Thú Hóa”, gồm đặc điểm thú nhẹ chỉ có tai thú, đuôi và bản năng phát tình, cùng bán thú hóa, hình thú hoàn chỉnh; Flux là “thú tính”, tốc độ di truyền 1.25, miễn căng sữa, mùi cơ thể và bầu bạn. Căng sữa không đặt trị số riêng, cá thể kiểu cho bú gặp kích thích của thai kỳ, nuôi con, phát tình hoặc bầu ngực thì tiết sữa được theo truyện, kiểu không cho bú thì không có nhu cầu này. “Tự Liệt” đồng thời mở từ loại riêng của ABO thành tổng loại của ABO, lính gác／dẫn đường, Dom／Sub Universe, Flux đổi thành “hoạt tính tự liệt”.
- Danh mục chủng tộc đổi thành đánh dấu từng mục ở “Bách khoa chủng tộc”: 72 dị chủng và 12 loại phái sinh đều quyết định được có gửi vào lời nhắc không, và hiện số đang bật. Nhân tộc đổi thành chuẩn hệ thống luôn dùng được, không tính vào danh mục và số lượng của Bách khoa; đặt riêng “lời nhắc chuẩn mực thế giới” mô tả sinh lý Nhân tộc, vai trò giới và thường thức xã hội chung của cả kịch bản, được gửi vào tuyến chính, theo dõi, đăng ký và suy diễn sinh sản. “Tả thực hiện đại” xóa trống chuẩn mực thế giới và tắt toàn bộ danh mục 72+12, “thu nhận tất cả” thì khôi phục nhanh danh mục.
- Dưới tên mô hình ở cài đặt hệ thống thêm “cường độ suy nghĩ”, chọn được Auto, Low, Medium, High, XHigh và Max, thiết lập do tiện ích này lưu riêng. Auto giữ hành vi cũ, không truyền `reasoning_effort`, để phía dịch vụ quyết định; định dạng gốc chỉ truyền khi khớp trung thực được với cấp đó, tránh lấy nhầm cấp thành số token suy nghĩ.
- Yêu cầu OpenCode Go thêm `x-opencode-session` ổn định: tách phiên theo quy trình, thẻ nhân vật và cuộc trò chuyện, theo dõi, đăng ký, suy diễn sinh sản, trang phục chuẩn bị, nhật ký và suy diễn kỹ năng không còn đẩy mất prompt cache của nhau; thử lại để sửa JSON của cùng một lần thì dùng tiếp phiên cũ. Chỉ endpoint `opencode.ai` mang tiêu đề này, API khác không bị ảnh hưởng.
- Công cụ gỡ lỗi thai kỳ ở trang Biến số đầy đủ mở rộng thành năm chế độ tiêm: thụ thai thường, mang thai hộ／gửi trứng, hồi quy vào thai, thụ thai dị kỳ và thai trong thai. Điền được bên cha, chủng tộc, giới tính của từng thai và số phôi gốc; mang thai hộ chỉ định được nguồn trứng và chủng tộc nguồn trứng, hồi quy vào thai chỉ định được người hồi quy, thai trong thai thì bắt buộc chọn thai vật chủ đã làm tổ.
  - Ở thai kỳ đầu mà còn trong cửa sổ dị kỳ phục thai, `bsImplantEmbryo` chính thức và “mang thai hộ／gửi trứng” của trang Biến số đầy đủ đều thêm được phôi ngoài mà vẫn giữ thai cũ. Thai mới được ghi cùng lúc “mang thai hộ, dị kỳ phục thai”, tính chênh phát triển theo tuổi thai hiện tại và chờ làm tổ; cấy lần nữa trong cùng cửa sổ chờ thì không đặt lại đồng hồ.
  - Thụ thai dị kỳ và thai trong thai chỉ mở ở thai kỳ đầu, phôi thêm vào giữ thai kỳ sẵn có và tuổi thai riêng; thai trong thai không chọn thai chờ làm tổ làm vật chủ được. Gỡ lỗi hồi quy vào thai bắt đầu thẳng từ ngày 1 của thai kỳ đầu, không tính kỳ hồi quy.
  - Thụ thai thường, mang thai hộ, thụ thai dị kỳ và thai trong thai cưỡng chế được song thai cùng trứng; cơ chế chính thức của hồi quy vào thai không có phân tách cùng trứng, nên giao diện khóa lựa chọn này, công cụ cũng bỏ qua giá trị cưỡng chế còn sót từ giao diện cũ.
  - Thụ thai thường và mang thai hộ cưỡng chế được thể khảm: ít nhất hai phôi gốc, dung hợp hai phôi đầu trước rồi mới cưỡng chế phân tách cùng trứng, giữ đủ bên cha, nguồn mẹ, chủng tộc và giới tính trước khi dung hợp. Chế độ mang thai hộ điền thêm được nguồn trứng thứ hai và chủng tộc của nó, phối với hai bên cha thì lập được thai khảm bốn nguồn: hai nguồn mẹ＋hai nguồn cha.
  - Nhãn thể khảm và mang thai hộ suy từ dữ liệu thật: một nguồn mẹ＋hai nguồn cha mà do chính mẹ di truyền mang thì chỉ có “thể khảm”; nguồn mẹ bên ngoài do người thứ ba mang, và trường hợp hai nguồn mẹ do phôi của chính người mang dung hợp với phôi ủy thác, thì ghi cùng lúc “thể khảm, mang thai hộ”.

### Sửa lỗi

- Sắp xếp lại quy trình tương thích với giải tích bằng mô hình phụ của MVU: phần tương thích đổi thành luôn bật, không còn công tắc dễ gây xét sót; mỗi lần sinh chính chỉ theo dõi một lần, MVU lặng lẽ thay chính văn trong cùng tầng thì nối tiếp kết quả theo dõi sẵn có và cập nhật điểm neo, không kích hoạt nhầm tiện ích lần nữa. Sửa tay thật, roll lại hoặc xóa tầng thì vẫn làm kết quả quá hạn mất hiệu lực; nạp lại rồi cũng khôi phục số lần sửa tin nhắn, tránh nhận nhầm lần sửa cũ là thay lặng lẽ.
- Sửa lỗi sau khi hủy đăng ký nhân vật hoặc dọn trạng thái cuộc trò chuyện, vào lại trang thì dữ liệu đã xóa hiện lại. Ghi trong cùng cuộc trò chuyện của TauriTavern／Luker đổi thành ghi xuống đĩa theo thứ tự, xóa và dọn chờ ghi thật xong; SillyTavern gốc thì đổi sang lưu ngay, tránh đổi trang hoặc nạp lại trong khoảng chờ gộp chừng một giây mà sót lưu. Lưu thất bại thì khôi phục dữ liệu cũ và hiện lỗi, không còn thành công giả kiểu trên màn hình đã xóa mà bản lưu chưa xóa.
- Sửa lỗi trên điện thoại cửa sổ gia phả bị bảng thiết bị hoặc lớp ghép của trình duyệt che, chỉ thấy một phần nội dung. Gia phả đổi sang gắn cùng cấp với bảng chính, giới hạn theo chiều cao động thật của cửa sổ và tách cuộn trong ngoài; khi mở thì chỉ căn ngang nhân vật hiện tại vào giữa, không còn dùng `scrollIntoView` đẩy cả trang SillyTavern ra khỏi khung nhìn.

## v0.9.7

### Thêm mới và điều chỉnh

- Chủ đề “Anh Đào” cải tạo thành máy vỏ sò đính đá, phụ đề tiếng Anh từ Modern đổi thành Clamshell. Khe bản lề đặt trên ranh giới sẵn có giữa màn hình và hàng phím, vỏ trên dưới hai độ sáng, hai bên thêm trụ bản lề; đá đính trên viền màn hình chứ không quanh thân máy (góc bo 50px ở bốn góc cắt đứt hàng đá thẳng), đá to xếp một vòng, đá nhỏ so le nửa ô. Tạo hình chỉ gợi ý, không thật sự cắt thành nửa trên nửa dưới: cắt thì khu nội dung từ 351px chỉ còn khoảng 160px.
  - Màn hình của chủ đề này đổi thành `border-box`, tiện thể sửa lệch sẵn có là màn hình cao hơn khung chứa 24px nên đè lên hàng phím, cái giá là khu nội dung 351px→333px. Mười hai bộ còn lại giữ nguyên.
- Thêm bộ chủ đề thứ 13 “iPhone”: giao diện sáng／tối kiểu iOS, phông hệ thống, màu nhấn xanh lam, thân máy theo kim loại titan＋mặt lưng kính (năm lớp chất liệu đều suy từ màu thân máy bằng `color-mix`), màn hình viền đen mảnh＋góc bo lớn và tắt đường quét CRT dùng chung, chữ thương hiệu ở đỉnh đổi thành vẽ đảo động.
- “iPhone” kèm bảng màu và phông tự chỉnh (chọn chủ đề này mới hiện): nền sáng／tối, sáu màu nhấn＋tự định, sáu màu thân máy＋tự định (thân máy không đổi theo ngày đêm), cùng năm nhóm phông hệ thống／tròn／có chân／đều nét／viết tay. Chỉ tác dụng với iPhone, chuyển sang chủ đề khác thì giá trị tự định bị xóa; phông chỉ cho cả nhóm chứ không để người dùng tự điền `font-family`: phông Trung thiếu fallback thì mất chữ cả mảng.
- Khi đăng ký nhân vật mang thai, AI đặt thẳng được thai có lai lịch đặc biệt (cùng trứng／dị kỳ phục thai／thai trong thai／hồi quy vào thai; mang thai hộ đi theo `provider` sẵn có). Trước đây các trường này bị danh sách trắng của đăng ký lặng lẽ bỏ, mở màn không đặt được.
  - Mô hình viết thẳng `tags` và trường chống đỡ, tổ hợp mâu thuẫn thì sau đăng ký bị gỡ từng mục: cùng trứng lẻ loi, thai trong thai không trỏ được vật chủ hoặc trỏ vào chính mình, còn điểm thụ tinh thì kẹp vào phạm vi của lần mang thai này. **Thà thiếu một nhãn, cũng đừng để lại một quan hệ trỏ vào hư không.**
  - Đánh `identical` hết thì tự chia nhóm; `nested` dùng chỉ số mảng để trỏ vật chủ, đăng ký xong đổi thành `embryoId`; `revealed` bỏ trống thì tự phán theo tuổi thai, muốn nhân vật tạm chưa biết thì cho `false`.
- Khi có thai lai lịch đặc biệt, mô hình chính viết truyện cũng nhận giải thích lai lịch: trước đây chỉ nhánh của trình theo dõi lấy được giải thích, tuyến chính chỉ nhận một chuỗi `tags` thô. Cùng quy tắc với đoạn tả ngắn chủng tộc, chỉ giải thích nhãn đã xuất hiện trong lượt này. Giải thích nhãn đều viết lại thành “do đâu mà có”, và sửa chỗ `nested` nói ngược chiều (trước đây mô tả vật chủ, mà nhãn thì đánh trên thai lớn trong cơ thể thai khác).
- Thêm thai trong thai: phôi thụ tinh dị kỳ rơi vào trong cơ thể một thai khác. Đủ cùng lúc ba điều kiện cứng mới kích hoạt, không thêm hệ số xác suất: cửa sổ tuần 8–12 (ngày thai hữu hiệu 56–84), cân nặng thai vật chủ ≥ 1.5, tổng lượng tinh dịch trong tử cung > 100.
  - Vật chủ lấy thai nặng nhất, bằng nhau thì ưu tiên thai nữ, phôi chờ làm tổ không làm vật chủ được. Bên mẹ là thai vật chủ, bên cha là nguồn tinh; trên sơ đồ huyết thống mẹ của nó là một đứa con khác cùng lứa, người mang ghi riêng là “người mang thai”.
  - Phải tới thai kỳ cuối (ngày thai hữu hiệu 189) mới hiện với mô hình và trang theo dõi, muộn hơn thai dị kỳ thường cả một thai kỳ giữa, trong lúc đó vẫn phát triển và tốn sức nuôi dưỡng. Vật chủ bị giảm thai thì mất theo.
- Thêm dị kỳ phục thai: nhân vật đang mang thai thụ tinh thêm được, hai thai tuổi không đồng bộ, cuối cùng cùng sinh ra.
  - Đi theo rụng trứng do cực khoái sẵn có, chỉ mở cổng thụ tinh ở thai kỳ đầu, xác suất là 10% của bình thường và giảm tuyến tính tới 0 theo tiến độ. Giới hạn cửa sổ là 84 trừ số ngày hữu hiệu quy từ thời gian cần để làm tổ (Nhân tộc khoảng 0–78), nếu không thì phôi thụ tinh ở cuối cửa sổ không kịp làm tổ đã gặp đợt dọn bắt buộc của thai kỳ giữa.
  - Tuổi của mỗi thai đổi thành ghi độ lệch (`conceivedAtDays`), giai đoạn vẫn do thai sớm nhất dẫn. Cân nặng ban đầu giảm theo tiến độ chậm hơn `(1 − số ngày hữu hiệu chậm hơn / 280)²`, nhân lên trên độ lệch con lai sẵn có của chủng tộc.
  - Trước khi vào thai kỳ giữa, phần chiếu của lời nhắc và trang theo dõi đều không thấy nó, `fetusesCount` cũng không tính, nhưng nó vẫn phát triển và tốn sức nuôi dưỡng: trước khi hé lộ mô hình sẽ thấy “gánh nặng lớn hơn số thai đáng có”. Trang Biến số đầy đủ không bị ảnh hưởng, lúc sinh thì buộc hé lộ.
  - Làm tổ thất bại thì chỉ mất chính nó, thai tới trước không bị ảnh hưởng; không làm tổ kịp trước thai kỳ giữa thì đều bị dọn, không sống tới lúc sinh thành con. Phân tách cùng trứng và dung hợp khảm chỉ tác dụng với lô phôi mới này. Giả thai và kỳ hồi quy không bị chen vào.
- Thêm `bsWombReturn` (hồi quy vào thai): để một người trở về tử cung của nhân vật khác thành thai, chuyển tiếp xong thì vào thai kỳ bình thường, lúc ra đời là cá thể hoàn toàn mới (child id mới).
  - Người hồi quy không cần là nhân vật đã đăng ký: thường là user bị nuốt, hoặc nuốt một người qua đường. Chưa đăng ký thì dùng `returnerRace` chỉ định chủng tộc, người chưa đăng ký thì không có đóng băng cũng không có thiên phú để kế thừa.
  - Chỉ gọi được khi người mang ở giai đoạn kinh nguyệt hoặc không có kinh kỳ, thai, tinh dịch sót và trứng sẵn có trong tử cung bị dọn trống. Thêm giai đoạn chuyển tiếp “kỳ hồi quy”: áp lực trang phục lên tới giới hạn 10, cân nặng thai đó là giới hạn 3.0, lui tuyến tính theo thời gian còn lại, hết giờ thì tự vào ngày đầu của thai kỳ đầu; `hours` truyền 0 là hoàn tất tức thì, thời gian dư được mang vào thai kỳ.
  - Bên mẹ của thai này là người mang, bên cha là người hồi quy, mang nhãn `rebirth`, thiên phú của người hồi quy truyền cho thai này (kỹ năng không truyền). Người hồi quy đã đăng ký thì đóng băng cả người: rời cảnh và ngừng mọi tiến triển giai đoạn, dùng `bsSetCharacterPresence` đặt lại có mặt là gỡ băng.
  - Kỳ hồi quy không bị áp lực tử cung ảnh hưởng, không sẩy tự nhiên; gọi `bsAbortion` trong lúc này nghĩa là người hồi quy bị tiêu hóa hấp thu, nhập vào cơ thể người mang chứ không phải bị thải ra. Vào thai kỳ đầu rồi thì là thai bình thường.
  - Không hồi quy vào tử cung của chính mình được, trong kỳ hồi quy không hồi quy lặp lại hay cấy phôi ngoài được, `bsSetMenstrualPhases` không đè được kỳ hồi quy. Gia phả ghi người hồi quy là “tiền thân” chứ không phải “cha”: đứng ở vị trí đó thường là nhân vật nữ, nhưng vẫn tính là cha mẹ di truyền.

### Sửa lỗi

- **Sửa lỗi nghiêm trọng: đa thai đè danh tính lẫn nhau.** Phần định vị lại ngôi chéo ở thai kỳ cuối dùng chỉ số thu lúc đầu để `splice`, mỗi lần dời một thai là mảng lệch một lần, chuyện thật sự xảy ra là xóa thai khác rồi chèn mình trở lại: một thai bị xóa sổ, thai kia nhân thành hai bản, bên cha／chủng tộc／giới tính／nhãn／thiên phú thai giáo đè nhau, gia phả cũng sai theo. Đổi thành gỡ theo danh tính đối tượng. Trước khi sửa, 2 thai chạy 150 lần thì **127 lần** trùng bên cha, 3 thai **137 lần**, sửa xong 2/3/4 thai đều là 0. Lỗi này có từ khi có cơ chế ngôi thai ở thai kỳ cuối, không liên quan dị kỳ phục thai.
- Sửa lỗi `bsSetCharacterPresence.isPresent` trong schema là tùy chọn mà phần thực thi lại đòi bắt buộc, mô hình theo schema bỏ trống thì gặp từ chối. Schema đổi thành bắt buộc.
- Bổ sung quy tắc còn thiếu trong giải thích công cụ: `bsNameChild.childIndex` và `bsAbortion.fetusIndex` **tính từ 0** (“thai thứ 2” trong thông báo hệ thống là tính từ 1, chép theo thì lệch một); `bsSetMenstrualPhases` liệt kê sáu giai đoạn thật sự nhận và giải thích giai đoạn thai kỳ cùng kỳ hồi quy đều từ chối; `bsChildbirth` bổ sung điều kiện giai đoạn; bốn trị số của `bsUpdateCharacterStatus` là lượng thay đổi chứ không phải giá trị đích; các đơn vị của `bsPassedTime` cộng được với nhau, chỉ đẩy tới, và đẩy cho mọi nhân vật. Ngoài ra thêm kiểm thử tính nhất quán giữa giải thích và thực thi, tránh sau này đổi hành vi mà quên đổi giải thích.
- Tên người trong tham số công cụ hỗ trợ macro user của ST (`user`／`{user}`／`{{user}}`／`<user>`), gồm `female`, `male`, `provider`, `fathers`, `returner`. Các tên này cuối cùng thành id nút của sơ đồ huyết thống, không phân giải thì gia phả hiện ra một người tên “{{user}}”. Giới hạn: chỉ nhận bí danh đầy đủ chứ không chạy `substituteParams`; hai nguồn cha của thể khảm chỉ tách theo `×` toàn hình (chữ `x` Latin sẽ cắt hỏng tên như `Max`); không lấy được context vật chủ thì giữ nguyên.
- Rà soát logic hồi quy vào thai, vá sáu lỗ hổng: cùng một người hồi quy bị nhét cùng lúc vào hai cơ thể, nhân vật đang là thai trong cơ thể người khác lại làm người mang (tổ hợp duy nhất thật sự kẹt cứng), người mang bị hủy đăng ký rồi người hồi quy đóng băng vĩnh viễn (nay tự gỡ băng), cấy phôi ngoài trong kỳ hồi quy, `hours` truyền số âm bị lặng lẽ coi là hoàn tất tức thì, đóng băng chỉ chặn đẩy thời gian mà công cụ sinh lý khác vẫn đổi được trạng thái thai.
- Cập nhật tâm lý trong kỳ hồi quy đổi sang nhóm `preg`. Trước đây rơi vào `mens`, mà nhóm đó bị dọn trống khi thai kỳ thật đủ 7 ngày, nên dữ liệu tâm lý ghi trong kỳ hồi quy chắc chắn bị xóa.
- Bộ máy giai đoạn của phép đẩy thời gian thêm cảnh báo giai đoạn không rõ. Bản thân giai đoạn không rõ không làm nhân vật kẹt cứng (được `syncCharacterStageFromProfile` đặt lại về giai đoạn kinh nguyệt), cái thật sự kẹt là “giai đoạn đã thêm vào danh sách giữ lại, mà quên thêm nhánh trong bộ máy đẩy”, cảnh báo là để soi ra loại này.
- Thẻ và cột chi tiết của gia phả bổ sung tuổi, cùng cách tính với Tổng quan ở trang theo dõi: cùng một nhân vật mà hai màn hình hiện hai số tuổi thì sẽ bị coi là lỗi. Người qua đường chưa đăng ký không có dữ liệu tuổi, hàng đó để trống nhưng giữ chiều cao.
- Sửa lỗi màu cảnh báo của áp lực trang phục thai kỳ gần như không thấy ở đa số chủ đề (đo 12 bộ chủ đề, tệ nhất là retro chỉ 1.93: đỏ phối xanh lá là cặp sắc độ rất chói mà độ sáng gần như bằng nhau): con số âm đổi sang dùng màu chữ chính của chủ đề và in đậm, thanh phần thiếu thêm sọc chéo màu chữ chính, nhận ra nhờ vân chứ không nhờ sắc. Ý nghĩa cảnh báo không đổi.

### Bảo trì

- Quét mã chết toàn kho, gỡ 11 hàm không ai gọi (108 dòng): `getCharacterStateForDisplay`, `renderCardList`, `getWardrobeItemKind`, `getPromptDisplayMeta` của `index.js`, cùng 7 hàm ở `api.js`, `race_config.js`, `state.js`, `tools.js`. Tất cả chỉ xuất hiện một lần trong toàn kho (chính là chỗ định nghĩa), hành vi không đổi; kết quả quét `registry.js` là không có.
- Gỡ cả một nhóm hàm lọc sạch profile chưa từng được gọi trong `scripts/state.js` (`sanitizeProfilePatch` và bảy hàm phụ riêng của nó), tổng cộng 342 dòng. Nhóm này là người gác cổng cho việc “mô hình ghi thẳng cả gói profile”, nhưng phía công cụ chưa từng mở cửa đó: `git log -S` cho thấy từ commit đầu đã không có ai gọi. Thứ thật sự chạy là `sanitizeRegistryProfile`／`sanitizePregnant` của `registry.js`, quy trình đăng ký mới là đường duy nhất nhận profile do mô hình tự do sinh ra.

## v0.9.6

### Thêm mới và điều chỉnh

- Thêm chuyển định dạng API (trang cài đặt hệ thống): ngoài tương thích OpenAI sẵn có, thêm ba định dạng phía trên là OpenAI Responses, Claude Messages và Gemini Interactions, endpoint và thân yêu cầu do tiện ích dịch theo định dạng, trang cài đặt xem trước ngay URL thật của yêu cầu. Mặc định vẫn là tương thích OpenAI, thiết lập sẵn có hoàn toàn không bị ảnh hưởng.
  - Chọn đường truyền: định dạng tương thích đi qua proxy của vật chủ; định dạng không tương thích thì trên TauriTavern giao phía sau dịch theo `custom_api_format`, trên SillyTavern gốc đổi sang truyền thẳng qua `/proxy/` (phải bật `enableCorsProxy` trong config.yaml), đều không dùng được thì lùi về trình duyệt nối thẳng.
  - Tiêu đề xác thực của từng định dạng xử lý riêng: Gemini dùng `x-goog-api-key`, Claude gửi cùng `x-api-key` và `anthropic-version`.
  - Cảm ơn @shuiyue-cmyk đóng góp (PR #4).
- Yêu cầu tới phía trên đi qua proxy phía sau của vật chủ đổi thành mang User-Agent riêng của tiện ích. Phía sau của SillyTavern gốc dùng node-fetch, UA mặc định là `node-fetch` chung chung, một số nhà cung cấp lấy UA làm tín hiệu chống gian lận nên chặn thẳng. TauriTavern tự mang UA sản phẩm và thứ tự nằm sau, nên bỏ qua không tiêm. Cảm ơn @shuiyue-cmyk đóng góp (PR #6).
- Thêm nhãn thai nhi `fetuses[*].tags`: ghi thai này từ đâu mà có (thể khảm／mang thai hộ／tự giao／cùng trứng), trên giao diện hiện bằng nhãn nhỏ ở đầu thẻ thai nhi, không có nhãn thì cả hàng không xuất hiện. Nhãn ở lại cùng hồ sơ con lúc sinh.
  - Chia hai loại nguồn: cái suy được từ trường sẵn có (thể khảm, mang thai hộ, tự giao) thì không ghi xuống đĩa, bản lưu sẵn có không cần chuyển đổi vẫn hiện được, cũng không có cảnh “dữ liệu đã đổi mà nhãn vẫn cũ”; cái không suy được mới ghi vào `tags`. Phân tách cùng trứng thuộc loại sau: bản sao và phôi gốc giống hệt nhau trên mọi trường, về sau không phân biệt được, chỉ có thể đánh nhãn và `identicalGroup` chung cho cả nhóm ngay lúc phân tách.
  - Danh mục chừa sẵn `rebirth`／`superfetation`／`nested`／`androgenesis`／`gynogenesis` (hồi quy vào thai／dị kỳ phục thai／thai trong thai／Hùng hạch phát sinh／Thư hạch phát sinh), để lối chơi về sau ghi thẳng id, không phải đổi cấu trúc dữ liệu nữa.
  - Lời nhắc chỉ giải thích nhãn thật sự xuất hiện trong lượt này, cùng quy tắc với đoạn tả ngắn chủng tộc, không dùng tới thì không chiếm token.
- Hàng `provider` của thẻ thai nhi đổi nhãn thành “mẹ di truyền” (trước đây in thẳng tên trường lên giao diện), và thêm hàng “nguồn khảm”: dữ liệu thể khảm trước đây chưa từng hiện trên giao diện.
- Vẽ lại “áp lực trang phục thai kỳ” ở trang tủ đồ: trước đây chỉ là một con số trơ trong viên thuốc rỗng cạnh tiêu đề, không thấy phạm vi thước, phần dư của bốn chiều (gap) cũng hoàn toàn không hiện. Đổi thành bốn chiều (che chắn／nâng đỡ／độ rộng／tiện lợi) mỗi chiều một thước nhỏ, xếp 2x2, dùng chung một vạch áp lực: thanh dài là tổng trị số quần áo của chiều đó, thanh không chạm vạch thì phần chênh được bù bằng màu đỏ. Bốn vạch nằm cùng một vị trí x, liếc một cái là biết chiều nào không đè nổi, không phải đọc từng số rồi tự trừ. Màu đỏ dùng lại màu nguy cấp của chuyển dạ, không thêm màu mới.
- “Nguồn tinh dịch” ở trang theo dõi thêm vòng tỷ lệ: vẽ phần lượng còn sót của từng nguồn trên tổng, từ hai nguồn trở lên mới hiện (chỉ một nguồn thì cả vòng là người đó, không cho thông tin gì). Giữa vòng ghi tổng lượng còn sót, chú giải liệt kê đối tượng, phần trăm và trị số gốc.
  - Tỷ lệ này chính là phần share trong phép phán thụ tinh của động cơ: xác suất trúng của mỗi nguồn được nhân với tỷ lệ của nó. Nhưng tỷ lệ không bằng xác suất thụ thai cuối cùng: cùng tộc／khác tộc, thai sinh noãn sinh khác nhau còn nhân hệ số độ khó riêng, nên chỉ ghi tỷ lệ, không ghi xác suất.
  - Không thêm bảng màu mới: 12 bộ chủ đề phối màu khác nhau quá nhiều, đổi sang dùng độ trong suốt theo bậc của cùng một currentColor cộng khe ngăn để phân các quạt.
- Thẻ “Trải nghiệm” ở trang theo dõi không còn trải thẻ con ra, đổi thành một câu tóm tắt “tổng cộng N người con” thêm nút gia phả; dữ liệu đầy đủ của con dời vào cửa sổ huyết thống mới.
- Thêm cửa sổ huyết thống: lớp phủ toàn màn hình độc lập, lấy nhân vật hiện tại làm trung tâm, xếp ngang theo thế hệ (đời ông bà／đời cha mẹ／bản thân／con cái). Anh chị em cùng cha mẹ tụ thành một cụm, phía trên cụm treo ghi chú cha mẹ và nối đường tới từng thẻ; bấm người nào thì làm nổi cha mẹ và con cái của người đó, cột chi tiết mở dữ liệu.
  - Đường nối xuyên thế hệ không vẽ sẵn: xếp ngang theo thế hệ mà vẽ mọi cạnh thì nhòe thành một khối, đổi thành chọn rồi mới đánh dấu quan hệ.
  - Điện thoại một cột (chi tiết ở dưới), từ máy tính bảng trở lên thì đặt trái phải cạnh nhau, máy bàn thì nới rộng nút. Mỗi thế hệ cuộn ngang riêng, mở cửa sổ thì cuộn nhân vật trung tâm vào giữa tầm nhìn trước.
  - Người mang thai hộ không tính là cha mẹ di truyền, không vào ghi chú cha mẹ, đổi thành liệt kê riêng ở cột chi tiết hai hàng “người thai nghén／mang thai hộ”; thể khảm chỉ nối cha mẹ đầu tiên, nguồn còn lại ghi chú ở cột chi tiết; “mẹ·cha” của tự giao gộp thành một mục, không liệt kê lặp cùng một người. Sinh sản cận huyết làm cùng một người rơi vào hai khoảng cách thế hệ, ở đây lấy khoảng gần nhất.
  - Người qua đường chưa đăng ký chỉ xuất hiện như nút cha mẹ, không mở chi tiết được.
  - Độ sâu cắt mặc định trên dưới mỗi phía hai đời. Đời trên bị độ sâu cắt mất hoặc chưa ghi danh thì không tự dưng bù ra, cột chi tiết của người đó đổi thành ghi “sinh ra trong câu chuyện này (đời trên không hiện)”.
- Khi sinh thì giữ lại chủng tộc phía cha: hồ sơ con thêm `fatherRace` và `fatherDerivedType`. Thai vốn mang hai trường này, nhưng lúc sinh chỉ giữ `race` sau khi lai, huyết thống bên cha thất truyền từ đó: người cha chưa đăng ký vì vậy không thể ghi chủng tộc trên sơ đồ huyết thống.
- Hồ sơ con bổ sung định danh ổn định `id`: trước đây chỉ tham chiếu được bằng “tên mẹ + chỉ số mảng children”, đổi tên hay dời con đều làm mất liên kết. Lúc sinh là tạo ngay, bản lưu sẵn có khi đọc thì tự điền bù, đã tạo thì không đổi nữa.
- Bổ sung nghĩa thời gian của tinh dịch sót: lời nhắc nay cho mô hình biết phần sót mỗi ngày tự giảm 10, về 0 là mất, không cần lượt nào cũng tả lại chuyện chảy ra; amount của `bsAddSperm` bổ sung khoảng gợi ý 10-30 (tức tự hết trong 1-3 ngày), trước đây hoàn toàn không giải thích thang đo, mô hình tiện tay cho số lớn thì chính văn tả phần sót nhiều ngày liền. `bsDrainSperm` bổ sung giải thích hậu quả: thụ tinh được phán ở mỗi lần đẩy thời gian bằng tinh dịch còn tồn tại lúc đó, dọn trống rồi thì lần giao hợp này không còn cơ hội thụ thai, chỉ tắm rửa thông thường thì không nên gọi công cụ này. Hành vi không đổi, chỉ nói rõ quy tắc sẵn có.

## v0.9.5

### Thêm mới và điều chỉnh

- Thêm thiết lập “tương thích giải tích bằng mô hình phụ của MVU” (trang cài đặt hệ thống, mặc định bật): khi khung biến MVU cập nhật biến bằng “giải tích bằng mô hình phụ”, yêu cầu theo dõi tự thăm dò sẽ đợi lượt cập nhật biến đó xong mới gửi, tránh cùng tốn hạn mức với yêu cầu cập nhật của MVU, cũng tránh yêu cầu theo dõi mất hiệu lực phải gửi lại vì MVU viết lại tin nhắn sau đó.
  - Thẻ nhân vật không phát hiện tín hiệu MVU thì không trễ chút nào; MVU không bật tự gửi yêu cầu, thời điểm kích hoạt `after_user`, người dùng phân tích tay đều không bị ảnh hưởng.
  - Chờ có giới hạn: chưa đợi được tín hiệu thì nhiều nhất nới 4 giây, giới hạn chờ mỗi lượt 2 phút, quá thì vẫn gửi theo dõi. Mỗi cuộc trò chuyện lần đầu vào chờ thì nhắc một lần.
  - Ở chế độ sách thế giới theo tuyến chính (mainflow), phép bắt bản chụp bỏ qua yêu cầu giải tích thêm của MVU, tránh ngữ cảnh theo dõi bị lời nhắc cập nhật của MVU thay mất.
- Đang theo dõi thì hiện thông báo thường trực, xong thì đổi thành thông báo kết quả (có và không có thay đổi trạng thái hiện riêng). Trước đây chỉ có quả cầu nổi chớp một cái khi theo dõi **xong và có thay đổi**, không thay đổi hoặc còn đang chạy thì hoàn toàn không có phản hồi nhìn thấy được, trên điện thoại càng khó xét. Phân tích tay và theo dõi tự động đều hiện.
- Bổ sung “đoạn tả ngắn chủng tộc／phái sinh” cho 59 chủng tộc dựng sẵn và 10 loại phái sinh, mỗi mục kèm tên gốc tiếng Anh (như Orc／Orc, Yêu Tinh／Fairy), khi mục đó lên cảnh thì nhập vào lời nhắc, để mô hình xét hình tượng thuộc loại nào (ví dụ nữ kình nương nên vào Không Kình hay Ngư Nhân, hồ nương nên viết Thú Nhĩ tộc-cáo hay Yêu Hồ). Loại phái sinh trước đây hoàn toàn không có đoạn tả ngắn dựng sẵn.
  - Đoạn tả ngắn theo quy tắc sẵn có “phần người dùng ghi đè được ưu tiên”: viết lại ở Bách khoa chủng tộc thì khối thiết lập sinh lý và danh mục chủng tộc đổi theo cùng lúc (ví dụ viết lại Tinh Linh thành “Tinh Linh của thế giới này đều là futa”).
- Thêm thiết lập “lời nhắc kèm danh mục chủng tộc” (mặc định bật): chia nhóm các chủng tộc dựng sẵn theo loại sinh sản rồi kèm vào lời nhắc, để mô hình có bảng từ mà dựa khi viết `base.race` và `bsAddSperm.race`. Trước đây mô hình hoàn toàn không thấy có những chủng tộc nào, chỉ có thể tự đặt tên, mà chủng tộc tự đặt thì hệ thống không tra được tham số sinh lý, lặng lẽ áp mặc định. Yêu cầu theo dõi chỉ kèm tên (khoảng 350 token), yêu cầu đăng ký kèm thêm gợi ý nhận diện rất ngắn (khoảng 1000 token). Kịch bản thuần tả thực hiện đại thì tắt được.
- Tỷ lệ thai nam của Goblin từ 99 chỉnh thành 95, giữ chỗ kể chuyện cho Goblin giống cái.
- Thêm bảy chủng tộc dựng sẵn: Nguyệt Thố tộc và Dullahan (thai sinh), Cẩu Đầu Nhân (noãn sinh), Medusa (noãn thai sinh), Shoggoth (thai chuyển noãn sinh), Hoạt Thể Khải Giáp và Ngụy Nhân (bất định hình), tổng cộng 67 tộc.
  - Cẩu Đầu Nhân cùng ngách sinh thái với Goblin nhưng đẻ trứng, gánh nặng sinh nở thấp hơn Goblin nhiều; Medusa là nhánh yêu hóa của Xà Nhân, khó thụ thai hơn, thai kỳ dài hơn Xà Nhân; Hoạt Thể Khải Giáp đi đường ấp trong vật chủ (dễ thụ tinh, rụng nhiều trứng), ngược với nhóm vật do Nhân tộc tạo ra; khuynh hướng phân tách cùng trứng của Ngụy Nhân cực cao, sinh lý còn lại cố ý sát Nhân tộc. Thân thể Dullahan không dựa vào đầu để hoạt động, là chủng tộc duy nhất “khó thụ thai nhưng chịu tải mạnh” của nhóm thai sinh: các tộc còn lại của nhóm đều càng khó mang thai càng không gánh nổi; lối hiểu bất tử theo hướng kỳ ảo thì viết `[Bất Tử]Dullahan` là được, không cần mở chủng tộc riêng.
- Loại phái sinh “修行” tách thành “Tu Luyện” của phương Đông và “Ma Đạo” mới của phương Tây (ma lực／không giới hạn giới tính／tốc độ di truyền 1.0). Nhân vật trong bản lưu cũ viết `[修行]XXX` tự phân giải thành Tu Luyện, cách viết phồn thể cũng được ánh xạ, không mất flux và phần miễn chuyển hóa.
- Kinh kỳ của Thiên Sứ và Ác Ma đổi thành khoảng một năm (dài nhất cả bảng). Đi cùng phần sửa rụng trứng ở trên, chu kỳ dài không còn làm số trứng tăng ảo.
- Lời nhắc không còn giới hạn đối tượng theo dõi là nữ: nghĩa của trường `female` được ghi rõ là “người thai nghén”, tức phía mang thai được theo dõi, không giới hạn giới tính. Futa, nam mang thai, hệ giống đực thai nghén (như người cá chìa vôi) đều dùng cùng một trường. Trước đây lời nhắc hệ thống ở ba chỗ đăng ký, theo dõi, trang phục chuẩn bị đều viết cứng “nhân vật nữ”, mô hình sẽ cưỡng lại hoặc viết lại loại thiết lập này. Tên trường vẫn giữ `female`.

### Sửa lỗi

- Khối sinh lý chủng tộc thêm hàng “sức chịu tải”, và đổi sang mô tả kiểu kể chuyện (như Tây Phương Long “thai kỳ gần như không làm yếu đi, đi lại, lao động thậm chí chiến đấu như thường đều trong khả năng”, Tinh Linh “gánh nặng thai kỳ lớn, sức hành động giảm rõ”). Trước đây trị số này tuy chi phối hao năng lượng của thai, tắc nghẽn thai kỳ, chuyển hóa tăng tốc, tích áp lực tử cung và phán định chuyển dạ, nhưng chưa từng xuất hiện trong lời nhắc nào, mô hình chỉ có thể tả theo thường thức “bà bầu tức là yếu”. Khối trung bình con lai và độ lệch thai kỳ cũng hiện cùng.
- Sửa chiều độ lệch thai kỳ của sức chịu tải: độ lệch chỉ lấy sức chịu của chính người mẹ × hiệu chỉnh số thai, không còn nhân sức chịu của chủng tộc thai. Trước đây Nhân tộc mang thai rồng thì được gấp mười sức chịu, còn nhẹ nhàng hơn mang thai Nhân tộc: `breedTolerance` mô tả “cơ thể này gánh thai kỳ được tới đâu”, thuộc về người mang, sức chịu của chủng tộc thai không nên thành phần cộng cho mẹ; gánh nặng thêm của khác chủng vốn đã thể hiện qua phép đổi cân nặng thai lúc thụ tinh, ở đây thành ra tính ngược lần hai. Ảnh hưởng kèm theo: thời gian hồi phục của Nhân tộc sinh thai rồng dài ra rõ, sinh thai Đại Thú tộc thì ngắn đi nhiều.
- Khi proxy của vật chủ trả 401／403 (đa phần do CSRF token hết hiệu lực), phiên làm việc này đổi sang nối thẳng luôn, không còn mỗi yêu cầu đều đụng proxy một lần trước. Trước đây mỗi lượt theo dõi đều gửi tới phía sau của ST một yêu cầu proxy chắc chắn thất bại, rồi lặng lẽ lùi về nối thẳng thành công, phía người dùng không thấy gì lạ, nhưng console của ST bị `ForbiddenError: Invalid CSRF token` đổ đầy liên tục. Khi ngắt thì để lại một dòng giải thích trong console trình duyệt, tải lại cứng trang là khôi phục proxy.
- Sửa lỗi `after_ai` đi cùng xuất dạng luồng thì một lượt gửi hai yêu cầu theo dõi. Vật chủ khi bắt đầu luồng thì chèn trước một tầng trợ lý trống, một lúc sau mới ghi nội dung; phần canh luồng chỉ so nội dung có đổi không, chuỗi rỗng “ổn định” qua hết thời gian phán thì bị nhận nhầm là luồng đã xong, nên gửi một yêu cầu cho tầng trống trước, nội dung thật sự ghi vào rồi lại gửi lần nữa. Tầng trợ lý trống nay luôn coi là chưa sẵn sàng.
- Sửa lỗi ở thời điểm kích hoạt `after_ai`, người dùng tự gửi tin cũng hiện “đang cập nhật theo dõi／theo dõi xong”. Lượt đó chỉ ghi một bản chụp skip, không gửi yêu cầu nào, là quy trình ghi sổ thuần; thông báo đổi thành chỉ hiện khi chắc chắn sắp gửi yêu cầu theo dõi, cả lượt đều là ghi sổ thì im lặng suốt. Trước đây quả cầu nổi trong trường hợp này vốn không chớp, là thông báo mới thêm chưa theo kịp quy ước đó.
- Sửa cách tính tổng lượng rụng trứng tự nhiên: số trứng rụng trong một kỳ rụng trứng đổi thành “1 trứng cơ bản + khuynh hướng rụng trứng thêm”, không còn thay đổi theo độ dài kinh kỳ. Cách cũ là “mỗi ngày ít nhất 1 trứng × số ngày rụng trứng”, mà số ngày rụng trứng kéo dài tuyến tính theo bội số kinh kỳ, nên chủng tộc chu kỳ dài tăng ảo theo độ dài cửa sổ: khuynh hướng rụng trứng thêm của Tinh Linh là 0, thật ra mỗi chu kỳ lại rụng 6 trứng; Tây Phương Long rụng 8 trứng. Số trứng của chủng tộc chu kỳ ngắn như Nhân tộc, Xã Hội Trùng tộc thì không đổi.
- `bsAddSperm` không còn nhận số âm (trừ đi thì dùng `bsDrainSperm`); `bsChildbirth` giới hạn đã vào giai đoạn thai kỳ mới thực thi được; giả thai không có thai thì `bsAbortion` không còn ghi nhầm là sẩy thai; `isPresent` của `bsSetCharacterPresence` đổi thành bắt buộc, mô hình điền sót không còn mặc định là có mặt.
- Sửa lỗi mô hình đưa ra tên dành riêng như `constructor`, `toString` làm tên nhân vật thì cả lượt theo dõi ném lỗi. Loại tên này trước đây lấy phải thuộc tính dựng sẵn được kế thừa, bị xử lý như đối tượng nhân vật, ngoại lệ ném ra làm lượt theo dõi đó thất bại và chặn tự thử lại; nay luôn coi là nhân vật không rõ mà bỏ qua.
- Sửa lỗi ham muốn giảm mà kích hoạt nhầm tiết sữa (trước đây lấy giá trị tuyệt đối, coi cả giảm là tăng).
- Sửa lỗi chủng tộc thai lúc đăng ký bị lai lần hai: mô hình không cung cấp rõ phía cha thì chủng tộc thai giữ nguyên, không lai thêm lần nữa với chủng tộc người mang. Mang thai hộ và phôi cấy không còn bị nhét cứng vào huyết thống của người mang. Trường nguồn của nhiều nguồn mẹ và thể khảm khi đăng ký được giữ cùng, chuyển giao bằng tay không còn mất căn cứ thuộc về ai.
- Đẩy thời gian cực đoan không còn làm đơ giao diện: phép lấy mẫu triệu chứng và bước theo ngày của chuyển hóa thai kỳ mỗi thứ thêm giới hạn vòng lặp. Đẩy thời gian và đẩy giai đoạn giữ nghĩa cũ, chỉ cú nhảy thời gian vô lý mới bị cắt.
- Kiểm tra API Base: địa chỉ http ở mạng công cộng bị từ chối (tránh truyền API Key dạng thô), địa chỉ máy mình và mạng nội bộ vẫn cho qua; giao thức không phải http(s) thì từ chối hết. key/token trong thông báo lỗi được che rồi mới hiện.
- Điều kiện lùi khi proxy của vật chủ thất bại thêm 5xx; 429 thì không lùi, tránh dồn gấp đôi áp lực lên endpoint đã giới hạn lưu lượng.
- Trên TauriTavern, đổi cuộc trò chuyện trong lúc lật trang không còn trộn tầng của hai cuộc vào cùng một bộ nhớ đệm, và giới hạn số lần thử lại.
- Khi phát hiện mô hình họ DeepSeek, đầu ra định dạng được tiêm thêm chỉ thị cấu trúc đầu ra (chỉ quy trình theo dõi). Người dùng tắt công tắc “đầu ra định dạng” thì luôn không bật, không bị phép xét mô hình đè.
- Tỷ lệ giới tính của con lai: lưỡng tính (`genderRatio` trống) không còn bị trung bình số xóa mất, chỉ cần thành phần có chủng tộc lưỡng tính thì đời sau là lưỡng tính; vô tính (-1) vẫn nhường cho trung bình số, tránh đời sau lai đều tuyệt sản.
- Chủng tộc cùng gốc mang mục con trang trí khác nhau (như “Thú Nhĩ tộc-thỏ x Thú Nhĩ tộc-mèo”) khi tính con lai thì gộp thành một thành phần, không còn tính trọng số hai lần.
- Con lai có chủng tộc ngoài danh mục thì lời nhắc ghi rõ trị số trung bình không đầy đủ, không còn lặng lẽ bỏ thành phần đó.
- Trị số lời nhắc của độ lệch sinh lý thai kỳ đổi cho nhất quán với phía công cụ: độ dài thai kỳ lấy trung bình số ngày của chủng tộc thai, độ khó sinh nở không tính trọng số theo cân nặng thai, và cả hai đều do chủng tộc thai quyết định, không nhân chồng trị số chuẩn của mẹ nữa. Trước đây độ dài thai kỳ hiện ra của mẹ không phải Nhân tộc (như Tinh Linh) có thể chênh gấp đôi so với thực tế đẩy.
- Tên chủng tộc, loại phái sinh, nội dung người dùng nhập ở đăng ký và suy diễn được bỏ dấu xuống dòng và thẻ đóng trước khi ghép vào lời nhắc, tránh nội dung cắt đứt đoạn quy tắc.
- Trên TauriTavern, đọc thiết lập thất bại không còn làm cả phép đổi chủ đề mất tác dụng (“bấm không phản ứng”).
- Chữ nhỏ giải thích dưới mục cài đặt đổi sang dùng màu chữ phụ của chủ đề, sửa lỗi gần như không đọc được ở chủ đề sáng.
- Bản chụp quy trình chính đổi thành gắn với cuộc trò chuyện của nó: đổi cuộc trò chuyện rồi thì không dùng tiếp nội dung bản chụp của cuộc trước, bản chụp định dạng cũ chưa gắn thì luôn coi là hết hiệu lực.
- Trạng thái nhân vật đã đăng ký tiêm vào tuyến chính đổi thành thoát ký tự rồi mới tuần tự hóa: thẻ nhân vật hoặc nội dung đăng ký có chữ như `</bs_biotracker>` thì không còn đóng sớm thẻ bao mà gửi chữ phía sau vào mô hình chính như chỉ thị.

## v0.9.4

### Thêm mới và điều chỉnh

- Thêm cơ chế dung hợp sớm của trứng thụ tinh (thể khảm). Trong cơ thể nhân vật có nhiều trứng thụ tinh chưa làm tổ thì sau khi `fertilizationDays > 1` mỗi cặp chỉ phán một lần; xác suất tham khảo cùng lúc `identicalProbability`, `impregnationDifficulty`, hệ phôi của chủng tộc hai phôi và `derivedType` phía cha. Khác chủng tộc vẫn dung hợp được; khác hệ phôi thì xác suất còn 0.25 lần; chỉ một bên có loại phái sinh thì 0.5 lần; cùng phái sinh thì 1.5 lần; khác phái sinh thì không dung hợp được; giới hạn xác suất cuối cùng 75%.
  - Dung hợp xong thì giữ và gộp đủ chủng tộc có trang trí, nguồn cha và nguồn mẹ, loại phôi quyết định lại theo quy tắc sẵn có là `gestationSpeciesSpeed` thấp nhất trong các chủng tộc lai. Thể khảm không dung hợp lần nữa được, nhưng vẫn phân tách cùng trứng được.
  - Nguồn cùng giới thì giữ giới tính cũ; nguồn khác giới thì ghi “chờ định” trước, lúc làm tổ mỗi thai quyết định độc lập theo nam 40%／nữ 40%／lưỡng tính 20%, nên phân tách cùng trứng xong cũng có thể khác giới tính.
  - Hai cha hiện gộp bằng `×`. Con có nhiều nguồn mẹ mặc định ghi dưới tên người mẹ thật sự mang thai, và chuyển tay được ở trang Biến số đầy đủ cho bất kỳ nguồn mẹ nào đã đăng ký; tự động chuyển giao sẵn có khi chỉ một provider thì không đổi.
- `bsImplantEmbryo` đổi thành thêm “trứng thụ tinh ngoài chưa làm tổ”, không còn vào thẳng thai kỳ đầu. Trứng thụ tinh đầu tiên, tự nhiên hoặc từ ngoài, khởi động `fertilizationDays` dùng chung, trong cùng cửa sổ thêm tiếp được phôi từ nguồn khác mà không đặt lại đồng hồ; làm tổ thật thì mới tăng kinh nghiệm mang thai.

### Sửa lỗi

- Trình theo dõi nay nhận ra được kết quả công cụ bọc bằng `operations`, `actions`, `toolCalls` và function-call của OpenAI, và thống nhất chuyển thành `tool_calls` thực thi được; không còn cảnh bảng đã hiện JSON mới mà không áp dụng.
- Tăng cường lời nhắc nhân vật trở lại／rời cảnh, yêu cầu rõ `bsSetCharacterPresence` dùng `female` và `isPresent` kiểu boolean; nhân vật rời cảnh không còn bị khóa trong danh sách theo dõi, vào được trang dữ liệu và tự chuyển lại thành có mặt.
- Trang theo dõi nhân vật thêm ô nhập “tên nhân vật ưu tiên theo dõi”, phân cách bằng dấu phẩy hoặc xuống dòng. Điền rồi thì ưu tiên kiểm nhân vật chỉ định, nhưng không loại nhân vật đã đăng ký khác; để trống thì theo dõi đều mọi nhân vật đã đăng ký.
- Câu trả lời theo dõi mỗi lần thêm danh sách `character_checks` theo từng nhân vật, yêu cầu mỗi nhân vật đã đăng ký có một kết quả kiểm; bảng kết quả mới nhất hiện nhân vật dự kiến, đã kiểm và còn sót, cập nhật trạng thái thật vẫn chỉ nhận gọi công cụ.
- Tên đích của đăng ký và suy diễn sinh sản hỗ trợ macro user của ST: `user`, `{user}`, `{{user}}`, `<user>` thống nhất phân giải thành tên user của cuộc trò chuyện hiện tại, rồi mới dùng cho lời nhắc, payload, JSON trả về, khóa state đăng ký và thao tác áp dụng; tên nhân vật thường giữ nguyên.
- Sửa lỗi suy diễn sinh sản có thể viết `target_character` thành tên nhân vật khác: lời nhắc khóa rõ đích đã phân giải của lần này, JSON trả về và kết quả sửa tay cũng được phía chương trình ép cho khớp. Thẻ suy diễn thêm dòng “đích suy diễn lần này”, trên điện thoại cuộn tới khu kết quả vẫn xác nhận được đang thao tác nhân vật nào; nút “áp dụng” đổi thành ghi rõ chỉ dành cho nhân vật đã đăng ký, nhân vật mới thì dẫn sang thẻ “Đăng ký” để hoàn tất.
- Chuyển tay đứa con do mang thai hộ／ký sinh ở trang Biến số đầy đủ, nay chỉ giao được cho bên mà `provider`／`providerSources` của dữ liệu đó chỉ định và đã đăng ký; tầng thực thi cũng từ chối đích tùy ý, tránh chuyển sai rồi xóa mất dấu nguồn.
- Sửa phép phân tích loại phái sinh của mang thai hộ và nguồn tinh dịch: `bsAddSperm.race`, `bsImplantEmbryo.race` và `fatherRace` đều dùng mô tả `[derivedType-mục con]race-mục con` (mục con chỉ để trang trí) và định dạng con lai `X`. Phía mẹ cố định lấy mẹ mang thai; phía cha ưu tiên `fatherRace`, không mang loại phái sinh thì lùi về `race` của nguồn trứng, không còn tra nhân vật theo chuỗi tên.
- Sửa phép phân tích con lai có mục con trang trí: `Thú Nhĩ tộc-thỏ x Tinh Linh-gỗ` nay giữ đủ hai thành phần huyết thống để lưu và hiện ở thai, và lần lượt lấy `Thú Nhĩ tộc`, `Tinh Linh` tham gia tính sinh lý chủng tộc, xét cùng tộc và loại phôi, không còn cắt mất nửa sau của con lai ở dấu `-` đầu tiên.


## v0.9.3

### Thêm mới và điều chỉnh

- Tiền triệu chuyển dạ ở chế độ chuyển dạ chân thực (realisticLabor) chỉ hoãn được, không hủy được: tổng hoãn nhiều nhất 100% thời lượng ban đầu, tới giới hạn thì chắc chắn vào chuyển dạ, không lùi về giai đoạn thai kỳ. Áp lực tử cung và ham muốn vẫn ảnh hưởng tốc độ chuyển dạ theo bội số sẵn có.
- Thêm `bsImplantEmbryo`, dùng cho tình tiết người thai nghén không phải mẹ di truyền: mang thai hộ, chuyển phôi, trùng mẫu tiêm trứng, đẻ trứng ký sinh.
  - Chủng tộc phôi suy theo mẹ di truyền chứ không theo người mang, trứng của trùng mẫu đặt vào vật chủ Nhân tộc thì vẫn là huyết thống trùng tộc. `provider` chưa đăng ký thì dùng `race` chỉ rõ mẹ di truyền, bên cha mặc định cùng tộc, khác chủng tộc thì dùng `fatherRace`.
  - Người mang đã mang thai hoặc đã thụ tinh, hoặc `provider` chính là người mang thì bị từ chối.
- Trang Biến số đầy đủ thêm “dời hồ sơ con”: đứa con do mang thai hộ hoặc ký sinh sinh ra, còn ở dưới tên người mang, dời được sang cha mẹ thật.
  - Chỉ mở cho con có `provider`; con sinh tự nhiên thì không dời được. Dời xong thì xóa dấu `provider`.
  - Khi dời thì sửa đồng bộ “nguồn đăng ký” trỏ tới hồ sơ đó, nguồn của con đã đăng ký không mất liên kết vì chỉ số lệch.
- Thêm `bsRuptureMembranes`, làm lối vào duy nhất của vỡ ối.
  - Chỉ trong Tiền triệu chuyển dạ mà áp lực đạt 66% giới hạn, hoặc giai đoạn chuyển dạ 1／2; lâm bồn kỳ và quá hạn không bỏ qua tiền triệu được. Vỡ ối trong tiền triệu thì vào thẳng Giai đoạn chuyển dạ 1.
  - Trước khi xác nhận vỡ ối, hệ thống cấm rõ việc miêu tả nước ối chảy ra. Công cụ này chỉ được cung cấp cho mô hình ở giai đoạn vỡ ối được.

### Sửa lỗi

- Sinh sản cùng tộc không còn ra loại chủng tộc tự lai với chính mình kiểu “Nhân tộc x Nhân tộc”; con lai khác chủng tộc không bị ảnh hưởng.
- Con do mang thai hộ／ký sinh sinh ra không còn biến mất: được giao cho nhân vật đã đăng ký mà `provider` trỏ tới; bên kia chưa đăng ký thì ở lại dưới tên người mang, và giữ căn cứ thuộc về ai bằng `children[*].provider`.
- Đăng ký nhân vật luôn dùng tên người dùng nhập, không còn bị mô hình đổi thành tên thẻ nhân vật.
- Khi ghi kỹ năng／thiên phú, tham chiếu không tìm thấy trong đồ giám thì bỏ qua và liệt kê ra, phần còn lại vẫn ghi, không còn mất cả nhóm. Lời nhắc bổ sung “thiên phú cần có kỹ năng đã định nghĩa tương ứng” và phần tự kiểm trước khi xuất; đồ giám trống thì yêu cầu định nghĩa từng mục.
- Suy diễn sinh sản đổi nhân vật rồi không còn hiện kết quả của nhân vật trước: bắt đầu suy diễn và thất bại đều xóa trống trình soạn, đổi tên nhân vật cũng xóa cùng.
- Xóa hoặc viết lại tin nhắn giữa lúc phân tích không còn gây mất kiểm soát.
  - Tin nhắn ứng với kết quả đã bị xóa sửa thì cả phần đó bị hủy, không ghi trạng thái cũng không để lại bản chụp.
  - Hội thoại không đổi thì không còn tự thử lại lặp đi lặp lại cùng một yêu cầu thất bại; hễ có thay đổi là khôi phục.
  - So bản chụp thêm phép kiểm tin nhắn biên, độ dài giống nhau mà nội dung đã đổi thì không còn xét nhầm là khớp.
  - Không tìm thấy bản chụp dùng được thì chỉ phát lại `contextSize` tầng gần nhất, không còn chạy lại cả cuộc hội thoại từ tầng 0.
- Mở lại bản lưu trên TauriTavern／Luker không còn khả năng dọn trống nhân vật đã đăng ký: trước khi xác nhận nội dung bản lưu của cuộc trò chuyện đó, không cho ghi trạng thái trống về sidecar. Người dùng chủ động dọn thì không bị ảnh hưởng.
- Mở lại bản lưu trên TauriTavern đọc lại đúng nhân vật đã đăng ký: store chưa sẵn sàng thì chờ và tự thử lại, mở điện thoại nhỏ thì cũng nạp bù một lần.
- TauriTavern lần đầu vào cuộc trò chuyện không còn hiện thông báo đỏ “lỗi phía sau: Failed to get chat store json … Not found”. Vật chủ không cung cấp cách liệt kê store thì hành vi như trước.


## v0.9.2

### Sửa lỗi

- Sửa lỗi theo dõi kẹt ở “đang phân tích” mãi không trở về: yêu cầu nếu treo do proxy của vật chủ hoặc kênh mà không trả lời, trước đây không có thời hạn nào, `fetch` treo mãi, khóa chạy không được nhả, sau đó mọi phân tích tay／tự động đều bị “đã có một lượt yêu cầu theo dõi đang chạy” chặn, khởi động lại container hay tiện ích cũng không khôi phục được.
  - Mọi yêu cầu API (theo dõi, đăng ký, danh sách mô hình, gồm cả hai đường proxy của vật chủ và nối thẳng) đổi sang dùng `AbortController` có thời hạn, quá giờ thì ném lỗi đọc hiểu được và hiện toast.
  - Thêm thiết lập “thời hạn yêu cầu (giây)”, mặc định 180 giây, điền 0 là không giới hạn; dò danh sách mô hình chờ nhiều nhất 60 giây.
  - Quá giờ xếp vào lỗi không thử lại, tránh tự thử lại nhân thời gian kẹt với số lần thử.
  - Khóa chạy thêm chó canh: quá “thời hạn + 120 giây” vẫn không tiến thì coi là khóa chết và cho lượt sau chạy; khóa đổi thành kiểu token, lượt cũ quá hạn kết thúc không dọn nhầm khóa của lượt mới. Xử lý liên tiếp nhiều tin nhắn thì mỗi tin đều làm mới nhịp tim, hàng đợi dài không bị xét nhầm.
- Sửa lỗi đóng điện thoại nhỏ rồi mở lại thì kết quả suy diễn sinh sản và trạng thái đăng ký bị xóa trống hết: cửa sổ chỉ ẩn chứ không hủy, nhưng mỗi lần mở đều đặt lại trang Đăng ký vô điều kiện, bản nháp suy diễn thành null, lúc áp dụng thì báo “không có suy diễn sinh sản để áp dụng”, chỉ có thể chạy lại suy diễn.
  - Nay chỉ đổi cuộc trò chuyện mới về lại chữ ban đầu; bản nháp suy diễn đổi thành đăng ký nhân vật đó thành công rồi mới xóa trống.
  - Năm thao tác bất đồng bộ đăng ký／suy diễn／trang phục chuẩn bị／nhật ký／kỹ năng thống nhất ghi là “đang chạy”, mở lại điện thoại nhỏ thì khôi phục trạng thái khóa nút và dòng “đang đăng ký…”, không còn hiện thành trống.
  - Nút đăng ký trước đây hoàn toàn không chặn bấm dồn: đóng rồi mở lại thì nút trông bấm được, thật ra lượt trước còn chạy, bấm liền sẽ đăng ký lặp cùng một nhân vật. Nay thao tác đang chạy chặn bấm lặp và nhắc.
- Khu kỹ năng ở thẻ “Trải nghiệm” của trang theo dõi đổi thành tường ô vuông: mỗi hàng ba ô, tự xuống hàng và hiện hết kỹ năng một lần.
  - Cấp hiện bằng số La Mã, phần tô trong số hiện tiến độ kinh nghiệm; chữ tự phóng thu theo phông chủ đề và căn giữa.
  - Thiên phú hiện bằng dấu hình nêm ở góc trên phải: hướng lên là sở trường, hướng xuống là sở đoản, số hình nêm là cấp; kỹ năng đầy cấp thì sáng lên.
  - Giới hạn cấp thiên phú là ±Lv5, lời nhắc, chỉnh sửa và kiểm tra liên quan cũng dùng phạm vi này.
- Chuyển trái phải ở thẻ kỹ năng hiện đúng mọi kỹ năng.
- Sửa lỗi đổi chu kỳ rụng trứng rồi không sửa được biến số đầy đủ: `base.days` là số ngày trong giai đoạn tính từ 0 (đăng ký và mỗi lần đổi giai đoạn đều ghi 0, giao diện mới hiện theo “ngày thứ N+1”), nhưng phép kiểm của biến số đầy đủ yêu cầu `>= 1`, nên nhân vật vừa đổi giai đoạn mà bấm “áp dụng sửa đổi” thì báo “profile.base.days phải lớn hơn hoặc bằng 1”. Phép kiểm đổi thành chỉ chặn số âm.


## v0.9.1

Bản này sửa lỗi truyền sách thế giới bỏ sót sách tri thức kèm theo nhân vật, sửa phép so khớp loại trừ của mục cơ sở dữ liệu đã skill hóa, và bỏ cửa sổ “lỗi phía sau” khi mở cuộc trò chuyện mới trên TauriTavern. Cảm ơn người dùng đã báo lỗi và cung cấp gói sửa để tham khảo.

### Sửa lỗi

- Phần thu thập sách thế giới thêm sách tri thức kèm theo nhân vật (charLore／extraBooks): so khớp nhân vật hiện tại bằng tên tệp ảnh đại diện hoặc tên thẻ, nguồn đọc lùi qua nhiều nơi như mô-đun world-info, `getCharLorebooks` của trợ thủ SillyTavern, biến toàn cục lúc chạy của `world_info`. payload của tracker và đăng ký lọc sách kèm theo bằng danh sách loại trừ phía nhân vật rồi gộp với sách toàn cục để truyền (loại trùng theo tên sách), và kèm `character_additional_worldbook_names`. Trước đây sách tri thức kèm theo không được truyền trên bất kỳ vật chủ nào.
- Tên sách bật toàn cục cũng đổi thành lùi qua nhiều nguồn: `selected_world_info` của mô-đun world-info → toàn cục lúc chạy → `world_info.globalSelect` → ô chọn nhiều trên trang → `getLorebookSettings` của trợ thủ SillyTavern, để môi trường import thất bại như iframe do trợ thủ SillyTavern tiêm cũng đọc được danh sách sách.
- Sửa mục cơ sở dữ liệu đã skill hóa: comment nhiều dòng (gồm khối chú thích `ACU_SKILL_META`) thống nhất lọc sạch thành tiêu đề một dòng rồi mới hiện và so khớp; “tên sách :: tên mục” và tên mục trần nhận ra nhau ở loại trừ／danh sách trắng; khi nạp sách thế giới cũng lọc theo tên đã lọc sạch. Trang lọc thêm dấu `skill` cho mục đã skill hóa, việc đánh dấu trên WebView điện thoại bù thêm `pointerup` để phòng hờ.
- Trang lọc đổi bố cục: thẻ nhân vật đổi thành “sách thế giới của nhân vật (chính + kèm theo)”, mục của sách tri thức kèm theo hiện theo “tên sách :: tên mục” và đi theo danh sách phía nhân vật; thẻ toàn cục vẫn là sách toàn cục.
- Thêm công tắc “đầu ra định dạng (tương thích v4)” (mặc định bật): tắt thì yêu cầu không kèm `response_format: json_object` nữa, tương thích với kênh không hỗ trợ tham số này.
- Yêu cầu bất đồng bộ thêm tự thử lại toàn cục: thất bại thì thử lại nhiều nhất 3 lần cách nhau 1s/2s/3s (401/403/chưa cấu hình thì không thử lại), trong mỗi lượt giữ yêu cầu sửa JSON sẵn có.
- TauriTavern: kho theo từng cuộc trò chuyện không đọc được `chat-state-v1` (cuộc mới dò lần đầu) thì nhớ cuộc đó tạm chưa có bản lưu, về sau không dò lặp nữa; các lần dò đồng thời gộp thành một yêu cầu. Tránh vật chủ coi Not-found thường lệ là lỗi phía sau mà hiện cửa sổ liên tục, tiện ích lưu trạng thái rồi thì đọc lại bình thường. Muốn trị tận gốc thì vật chủ vẫn phải trả null khi store đọc không thấy, hoặc cung cấp phép kiểm tồn tại.
- UI harness nạp sẵn mock của sách toàn cục, sách tri thức kèm theo và mục đã skill hóa, để nghiệm thu tay trang lọc.
- Thẻ “Trải nghiệm” của trang theo dõi rút gọn phần kỹ năng: thẻ kỹ năng chỉ giữ cấp và thanh tiến độ EXP; thiên phú đổi thành dấu nhỏ bên phải thẻ kỹ năng tương ứng (chỉ hiện chiều và cấp, có thiên phú mà không có kỹ năng thì không hiện); bỏ khối “thiên phú tiên thiên” và “ghi chép trưởng thành kỹ năng”, ghi chép trưởng thành đổi sang chỉ xem ở phần quản lý nhân vật của trang kỹ năng. Thiên phú của thai cũng rút gọn thành “tên kỹ năng(Lv±N)”, không hiện kinh nghiệm nữa.


## v0.9.0

Bản này thêm kỹ năng động theo phong cách ERA và truyền thừa thiên phú xuyên thế hệ.

### Thêm mới và điều chỉnh

- Thêm đồ giám kỹ năng toàn cục dành riêng cho cuộc trò chuyện hiện tại, cùng lối vào hình bóng đèn ở trang chủ; `bsRegisterSkillDefinition` thêm kỹ năng thì phải định nghĩa cả tên và mô tả, dữ liệu nhân vật chỉ lưu ID kỹ năng ổn định.
- Thêm `bsTrainSkill`: LLM cho thẳng `skillExp` không âm theo cường độ truyện. Kỹ năng thức tỉnh từ Lv1, chỉ tiến không lùi; thiên phú của nhân vật là chỉ đọc với mọi công cụ LLM, schema công cụ không cung cấp `talentExp`, bộ thực thi cũng từ chối cứng tham số kiểu cũ. Thiên phú của nhân vật chỉ người dùng chỉnh được qua giao diện ngoài như đăng ký, kỹ năng hoặc biến số; công cụ chỉ tự đổi thiên phú của thai theo độ thân thiết trong thai kỳ.
- Kỹ năng và thiên phú dùng `requiredExp(level) = 100 * level * level`; kỹ năng Lv1→2 cần 100, Lv2→3 cần 400, thiên phú Lv0→sở trường／sở đoản Lv1 đều cần 100.
- Rèn kỹ năng ở thai kỳ giữa, thai kỳ cuối, lâm bồn kỳ, quá hạn, Tiền triệu chuyển dạ và Giai đoạn chuyển dạ 1 thì mỗi lần chỉ chọn ngẫu nhiên một thai, quy đổi kinh nghiệm thiên phú theo độ thân thiết của thai đó; giai đoạn chuyển dạ 2, 3 không truyền nữa. Quy đổi là `round(skillExp * abs(affinity) / 50)`, chiều do dấu của độ thân thiết quyết định.
- Thai chỉ lưu thiên phú; sinh ra thành con thì giữ đủ thiên phú, và thêm bản chụp bội số cân nặng lúc sinh `birthWeightRatio` cùng độ thân thiết lúc sinh `birthAffinity`.
- Trang Đăng ký nhân vật thêm “nguồn đăng ký”, chọn được đứa con chưa đăng ký của bất kỳ nhân vật nào đã đăng ký; chọn rồi thì cố định chủng tộc／chủng tộc phái sinh, giao dữ liệu lúc sinh và thiên phú có tên cho mô hình đăng ký tham khảo, và kế thừa chắc chắn thiên phú cũ. Xong thì dùng `registeredAs` để cùng một đứa con không bị đăng ký lặp, hủy đăng ký nhân vật thì nhả liên kết.
- Đăng ký nhân vật thêm trang con thứ năm, đặt kỹ năng／thiên phú ban đầu bằng ID hoặc tên chính xác của đồ giám toàn cục; thiên phú sẵn có của nguồn là con thì ở trang này chỉ để tham khảo khi tạo kỹ năng, không bị mô hình đè.
- Trang kỹ năng thêm quản lý nhân vật đã đăng ký: thêm hoặc gỡ kỹ năng／thiên phú cá nhân từ đồ giám toàn cục, và chỉnh thẳng Lv cùng EXP; kỹ năng toàn cục chỉ xóa được khi nhân vật, thai và con đều không tham chiếu.
- LLM báo rèn kỹ năng thì phải cung cấp giải thích sự kiện; kết toán xong mà thức tỉnh hoặc lên cấp thì hệ thống tự ghi giải thích đó vào `profile.skillHistory`, lưu skillId, cấp trước sau, nguồn truyện／tay và thời gian. Một lần vượt nhiều cấp chỉ ghi một mục, giữ nhiều nhất 100 mục gần nhất; `bsTrainSkill` đồng thời trả notify để tracker nhắc người dùng, chỉ tăng EXP và thay đổi thiên phú thì không ghi.
- Đồ giám kỹ năng toàn cục và `nextSkillId` được đưa vào bản chụp cuộc trò chuyện, quay lui trạng thái nhân vật thì khôi phục đồng bộ định nghĩa tương ứng; ID kỹ năng đổi thành tăng đơn điệu, xóa rồi không bao giờ thu hồi, tránh bản chụp cũ và nhật ký thao tác có cùng ID mà khác nghĩa.
- Trang tủ đồ thêm quản lý tay từ ngoài: nhân vật chưa chuẩn bị trang phục thì lập được tủ đồ trống, đã chuẩn bị thì thêm, sửa hoặc xóa món chính／phụ kiện, chỉnh bốn chiều, tầng lớp, bộ phận hợp thành, và áp dụng món chính, phụ kiện cùng `wearState` hiện tại. Mọi thao tác dùng phép kiểm của công cụ tủ đồ sẵn có và lập bản chụp.
- Thẻ Trải nghiệm, Thai kỳ và con ở trang theo dõi hỗ trợ hiện kỹ năng／thiên phú; chuẩn hóa bản lưu, bản chụp, ngữ cảnh nhân vật ngoài cảnh và tracker payload đồng bộ hỗ trợ trường mới, và chuyển đổi `inheritedTalents` của bản thử đầu.
- Thêm kiểm thử hợp đồng cho mô hình, công cụ, bản chụp và UI, bao gồm đồ giám kỹ năng, bộ cấp ID, lịch sử lên cấp／notify, đường cong kinh nghiệm, đảo chiều thiên phú, làm tròn độ thân thiết, ma trận cho phép của cả chuyển dạ và ranh giới sinh nở; UI harness nạp sẵn kỹ năng, thiên phú và ghi chép trưởng thành để nghiệm thu tay.


## v0.8.5

Bản này cải thiện việc theo dõi thay đồ: bổ sung quy tắc kích hoạt thay đồ và phép kiểm nhất quán trang phục, và để nhân vật ngoài cảnh trở lại thì thay đồ đúng ngay trong lượt.

### Thêm mới và điều chỉnh

- Cải thiện theo dõi thay đồ: lời nhắc theo dõi thêm quy tắc kích hoạt thay đồ và ràng buộc “mô tả trang phục phải khớp outfit”; outfit trong payload kèm tóm tắt trang phục đang mặc do hệ thống phân tích currentWearText (món chính + tên phụ kiện), phần kể và trang phục trong hệ thống không khớp thì mô hình nhận ra ngay.
- Nhân vật ngoài cảnh nay cũng gửi tủ đồ tinh gọn (chỉ id/name/slot) và tóm tắt outfit hiện tại, trở lại cảnh ngay trong lượt là gọi đúng bsChangeOutfit để thay đồ, không còn chậm một nhịp hay đoán sai id quần áo.
- Công cụ tủ đồ hỗ trợ tham chiếu quần áo bằng tên: tham số quần áo của bsChangeOutfit / bsRemoveWardrobeItem nhận id số nguyên hoặc chuỗi tên chính xác (gồm quần áo tạm thời và “trần truồng”); bsAddWardrobeItem bỏ trống id được, hệ thống tự cấp id số nguyên kế tiếp, tên khớp quần áo sẵn có thì coi là cập nhật, không còn vì id dạng chuỗi bị hash thành số lớn mà tìm không ra hoặc sinh quần áo trùng.
- Trị số bốn chiều đổi thành chỉ gửi trong cửa sổ thai kỳ: nhân vật không trong thai kỳ thật/Tiền triệu chuyển dạ/chuyển dạ/hồi phục hậu sản thì quần áo trong payload rút còn id/name/slot/note (note gánh phần ngoại quan ổn định cần cho phần kể ngoài thai kỳ), bốn chiều vẫn lưu đầy đủ trong trạng thái bền, vào cửa sổ thai kỳ thì tự gửi đủ trở lại.
- Cửa sổ pregFit mở rộng tới hồi phục hậu sản: áp lực trang phục hậu sản giảm tuyến tính theo tiến độ hồi phục, từ mức mới sinh về 0, bao gồm xung đột trang phục trong giai đoạn dáng người chưa trở lại, căng sữa chưa tan; trước đây trong hồi phục hậu sản pregFit là null luôn.
- Thêm nhãn ngắn trạng thái mặc outfit.wearState (trong 12 chữ, mặc định là chỉnh tề): bảng từ gợi ý gồm chỉnh tề/xộc xệch/mở phanh/tuột nửa/vén lên/đã cởi áo/đã cởi đồ dưới/ướt sũng, cũng tự đặt theo tình huống được; bsChangeOutfit chỉ truyền wearState để cập nhật trạng thái được, đổi món chính mà không truyền rõ thì tự đặt lại. Trạng thái kéo dài kiểu “cởi một nửa” từ nay có cách biểu đạt trong hệ thống.
- Món chính kèm được mảng parts (tên bộ phận hợp thành); phụ kiện kèm được layer=inner/outer để phân đồ sát người và áo khoác ngoài, chuẩn bị trang phục mặc định tạo 1-2 món phụ kiện sát người. Chỉ mặc nội y thì biểu đạt bằng mainItemId: 0 thêm phụ kiện inner; currentWearText hiện theo tầng lớp (gồm “chỉ mặc:”, “bên trong” và hậu tố trạng thái mặc).
- bsChangeOutfit thêm tham số phụ kiện dạng tăng dần addAccessoryItemIds/removeAccessoryItemIds: đổi một phụ kiện như xỏ giày, cởi áo khoác không còn phải nêu lại cả bảng accessoryItemIds (đo thật thì mô hình hay vì vậy mà chỉ đổi wearState, sót việc mặc cởi phụ kiện); accessoryItemIds kiểu ghi đè giữ lại để đặt lại cả bộ, truyền cả hai thì lấy kiểu ghi đè làm chuẩn.
- Ghi rõ quy tắc dựng lớp ngoài: áo len, áo cardigan, áo khoác và lớp ngoài mặc cởi riêng được thì phải là phụ kiện layer=outer chứ không phải parts của main, lời nhắc chuẩn bị trang phục và theo dõi ràng buộc đồng bộ, và cho phép theo dõi tách lớp ngoài bị gộp nhầm vào main thành phụ kiện; wearState khi món chính có parts thì nên nhắc tên bộ phận cho rõ (như “đã cởi áo len”).
- Phối lẫn áo và đồ dưới đổi thành tổ hợp khi cần: phối lại thì dùng bsAddWardrobeItem đúc món chính tổ hợp mới (parts liệt kê bộ phận) rồi thay, không liệt kê sẵn mọi tổ hợp.
- Bỏ trường con mô tả động thái trang phục/tự đánh giá trang phục: đo thật thì lệch với trang phục trong hệ thống, phần việc đó do wearState và currentWearText gánh. Chuẩn bị trang phục không còn tạo và yêu cầu hai trường này, bản lưu sẵn có khi nạp thì gỡ một lần các trường con tương ứng (gồm biến thể phồn giản), UI tủ đồ đổi thành hiện món chính/trạng thái/phụ kiện/sát người.
- Sửa lỗi mất mô tả: bsSetDescription nhận bản vá chuỗi rỗng thì không còn xóa trống cả trường mô tả (trước đây mô hình biểu đạt “không đổi” bằng chuỗi rỗng thì lặng lẽ xóa mất mọi trường con); đổi thành no-op.
- Sửa bế tắc mô tả thai kỳ: nhân vật vào giai đoạn liên quan thai kỳ mà pregnantDescription trống thì lời nhắc theo dõi tiêm đoạn [khởi tạo pregnantDescription] (gồm chuẩn mô tả và điểm tên nhân vật), và mở ngoại lệ tương ứng trong quy tắc “đừng thêm trường con mô tả”; trước đây mô hình theo dõi chưa từng nhận chuẩn mô tả trạng thái mang thai, lại bị quy tắc đó khóa cứng không lập được lô trường con đầu tiên, chỉ quy trình phôi ở trang Đăng ký mới ghi được.
- Thêm tests/wardrobe.test.mjs và tests/tracker_pipeline.test.mjs: bao gồm hành vi công cụ tủ đồ, phân giải id/tên, wearState, pregFit hậu sản, gỡ trường của bản lưu, và chuỗi thử lắp payload → lời nhắc hệ thống → mô phỏng câu trả lời của mô hình → áp dụng cả đường ống; tests/ui-harness.html + tests/ui_server.mjs cung cấp môi trường kiểm chứng giao diện trực quan với vật chủ mock.
- Tái cấu trúc nội bộ: logic chuẩn hóa tủ đồ/trang phục (trường quần áo, id, giới hạn bù của phụ kiện, quần áo tạm thời) thống nhất gom về mô-đun mới wardrobe_config.js, state.js và tools.js không còn mỗi nơi giữ một bản gần giống; danh sách tủ đồ lúc nạp trạng thái nay cũng loại trùng theo id, nhất quán với hành vi của tầng công cụ.

## v0.8.4

Bản này thêm tương thích vật chủ Luker và điều khiển luồng cho điều phối nhiều API／Agent, tránh đầu ra giữa chừng kích hoạt theo dõi quá sớm.

### Thêm mới và điều chỉnh

- Thêm tương thích vật chủ Luker: ưu tiên dùng context và sidecar theo từng cuộc trò chuyện của Luker để lưu trạng thái, và mặc định bật chế độ an toàn đa tác tử, điều phối xong thì người dùng tự phân tích; lần nộp của TauriTavern Agent thì chờ run_completed tương ứng mới kích hoạt theo dõi tự động, hủy hoặc thất bại thì giữ lối vào phân tích tay.
- Quả cầu nổi hỗ trợ nhấn giữ để ẩn; ẩn rồi thì mở lại bảng điện thoại từ trình đơn tiện ích mở rộng.
- Sửa lỗi lúc đăng ký trường mô tả trống thì `bsSetDescription` về sau không lập được trường con đầu tiên; cập nhật trạng thái phôi nay ghi được đoạn mô tả mang thai đầu tiên.
- Sửa phần khôi phục lối vào tiện ích của TauriTavern: chỉ nhận mục BioTracker trong trình đơn đũa phép thật, tránh xét nhầm phần giữ chỗ ẩn của API vật chủ; liên tục lắng nghe việc lập và dựng lại trình đơn đũa phép, bảo đảm tiện ích bên thứ ba nạp xong thì mục vẫn được chèn; chưa xác nhận được lối vào khôi phục thì nhấn giữ không ẩn quả cầu nổi.
- Sửa lỗi TauriTavern có thể đã phát APP_READY trước khi nạp tiện ích bên thứ ba, làm tiện ích không chạy khởi tạo; nay giữ một lần khởi động phòng hờ, chạy lặp cũng không sao.

## v0.8.3

Bản này đổi chuẩn bị trang phục và tâm lý sinh sản thành chức năng rõ ràng, cần mới bật, và thêm quy trình nhật ký độc lập cùng cảnh báo dung lượng lời nhắc theo dõi, giảm công cụ và token ngữ cảnh không cần thiết.

### Thêm mới và điều chỉnh

- Pin góc trên trái đổi thành chỉ tính phần chữ BioTracker tiêm vào lời nhắc tuyến chính; ưu tiên tokenizer của vật chủ, vật chủ không có hoặc tính thất bại mới lùi về ước tính tại chỗ, và ghi nguồn trong chữ gợi ý.
- Lời nhắc chuẩn bị trang phục và thay đồ thống nhất coi main là bộ đồ nền hoàn chỉnh; áo thường và đồ dưới phải gộp thành cùng một main, và xét bốn chiều theo cả bộ.
- Đăng ký xong thì ở lại trang Đăng ký, tiện chuẩn bị trang phục hoặc viết nhật ký tiếp cho nhân vật, không còn tự nhảy sang trang theo dõi nhân vật.
- Tủ đồ chỉ hiện nhân vật đã chuẩn bị trang phục; nhân vật chưa chuẩn bị thì không vào trang chi tiết tủ đồ.
- Thêm công tắc “chế độ cập nhật mô tả đầy đủ”: bật lên thì lời nhắc yêu cầu bsSetDescription mỗi lần trả về mọi trường con sẵn có của trường mô tả đó; chế độ thường cũng yêu cầu kiểm từng cột trước, tránh vì muốn gọn mà sót mô tả chịu ảnh hưởng của truyện.
- Nhân vật chưa hoàn tất suy diễn sinh sản thì trang “Tâm trạng” ẩn biểu đồ radar tâm lý sinh sản, gợi ý giai đoạn và cờ, chỉ giữ nội dung nhật ký.
- Quy trình đăng ký không còn tạo nhật ký đầu tiên hay truyền quy tắc viết nhật ký; nhật ký chỉ tạo và ghi được ở thẻ nhật ký độc lập.
- Suy diễn sinh sản tương thích với cấu trúc JSON mà mô hình bọc kết quả vào psychology hoặc profile.psychology, tránh đã trả bảng giai đoạn mà vẫn bị xét nhầm là thiếu.
- Nhân vật chưa suy diễn thì không còn gửi trạng thái tâm lý hay giải thích tâm lý vào yêu cầu theo dõi; công cụ tủ đồ và tâm lý cũng xác nhận ở tầng thực thi rằng nhân vật đích đã chuẩn bị trang phục／đã suy diễn, tránh dùng nhầm giữa các nhân vật.
- Khi không nhân vật nào hoàn tất suy diễn sinh sản thì yêu cầu theo dõi ẩn bsUpdatePsychology, tránh gửi công cụ cập nhật tâm lý không có thiết lập giai đoạn để dùng.
- Đăng ký trực tiếp không còn tạo hay áp dụng tâm lý sinh sản và thiết lập giai đoạn 6×6; chỉ khi hoàn tất và áp dụng suy diễn sinh sản trước thì yêu cầu đăng ký mới mang khối này.
- Pin góc trên trái đổi thành ước tính token tại chỗ của lời nhắc theo dõi gần nhất; ngân sách chú ý mặc định 4096 token chỉnh được ở cài đặt hệ thống, vượt thì chỉ hiện cạn, không chặn yêu cầu.
- Trang Đăng ký thêm thẻ “Nhật ký” độc lập, gọi AI tạo bản xem trước nhật ký theo quy tắc viết và ngày truyện tùy chọn, sửa xong thì ghi vào trạng thái nhân vật qua quy tắc nhật ký sẵn có.
- Bách khoa tách thành trang con loại thường và loại phái sinh; Bách khoa phái sinh nay ghi đè được đoạn tả ngắn, mô tả Flux và tốc độ di truyền, phần miễn chuyển hóa giữ quy tắc dựng sẵn, mục con phái sinh tự định kế thừa tham số đang có hiệu lực của loại mẹ.

## v0.8.2

Bản này thêm hỗ trợ TauriTavern, và gom thao tác dữ liệu vật chủ về một adapter mỏng, giảm việc lõi theo dõi phụ thuộc trực tiếp vào cấu trúc bên trong của SillyTavern.

### Thêm mới và điều chỉnh

- Thêm adapter vật chủ, gom việc đóng gói context, cửa sổ trò chuyện, danh sách nhân vật, ID cuộc trò chuyện, thiết lập tiện ích, preset sinh, sách thế giới và đăng ký nhận sự kiện của vật chủ.
- Trên TauriTavern dùng API `windowInfo` và `history` để dựng khung nhìn trò chuyện theo chỉ số tuyệt đối khi cần, tránh lấy nhầm index trong cửa sổ thành tầng của cả cuộc trò chuyện.
- TauriTavern dùng `stableId` để nhận cuộc trò chuyện, và lấy `store` theo từng cuộc làm nguồn lưu bền của trạng thái theo dõi; `extensionSettings` chỉ lưu thiết lập toàn cục của tiện ích. SillyTavern chuẩn vẫn giữ cách lưu `extensionSettings.chatStates` như cũ.
- Dọn trạng thái trên TauriTavern lấy cuộc trò chuyện hiện tại làm đơn vị; vì vật chủ không cho liệt kê store xuyên cuộc trò chuyện, giao diện không chạy “dọn trống mọi cuộc trò chuyện” khi không bảo đảm được là đủ.
- Thống nhất cách lấy dự phòng của prompt World Info, sách thế giới của nhân vật／toàn cục và preset, và xử lý tập trung việc đăng ký nhận lặp cùng lỗi bất đồng bộ của các sự kiện tạo, đổi, xóa cuộc trò chuyện.
- Thêm kiểm thử hồi quy hai vật chủ, bao gồm lưu thiết lập SillyTavern chuẩn, stableId／store theo từng cuộc của TauriTavern, chỉ số tuyệt đối của lịch sử cửa sổ và dự phòng API vật chủ.
- Sửa lỗi yêu cầu theo dõi tự động thất bại rồi cứ thử lại liên tục cùng một tin nhắn theo poll; cùng một tin nhắn thất bại thì ngừng tự gửi lại, có tin mới thì tự gỡ, phân tích tay vẫn thử lại được.
- “Dọn trống mọi cuộc trò chuyện” của SillyTavern đổi thành chỉ đếm cuộc thật sự có dữ liệu theo dõi, và tiện thể dọn key trống còn sót; TauriTavern thì ẩn lối vào dọn mọi cuộc trò chuyện mà vật chủ không thực hiện trọn vẹn được.

## v0.8.1

Bản này cải thiện khả năng chịu lỗi của quy trình chuẩn bị trang phục và thiết lập API, giảm gián đoạn thao tác do khác tên nhân vật, endpoint danh sách mô hình và trường AI điền sót.

### Sửa lỗi và điều chỉnh

- Phép so tên nhân vật của đích chuẩn bị trang phục và theo dõi nay bỏ qua hoa thường, khoảng trắng đầu cuối và khoảng trắng liên tiếp, và phân giải được khóa thật theo tên nhân vật trong trạng thái đã đăng ký.
- AI chuẩn bị trang phục điền sót `outfitDescription` hoặc `outfitSelfView` thì tạo mô tả phòng hờ theo món chính và phụ kiện đang chọn, vẫn áp dụng xong được.
- API Base URL lỡ điền tới `/chat/completions` hoặc `/models` thì tiện ích tự bỏ đuôi endpoint.
- API không hỗ trợ `/models` thì thông báo lỗi danh sách mô hình nhắc rằng tự điền tên mô hình được; theo dõi và đăng ký vẫn chỉ cần `/chat/completions` dùng được.

## v0.8.0

Bản này thêm hệ thống trang phục thai kỳ, để tủ đồ, trang phục đang mặc và thay đổi dáng người trong thai kỳ của nhân vật cùng tham gia theo dõi và kể chuyện.

### Thêm mới

- Thêm nhóm biến `wardrobe` và `outfit` riêng của nhân vật; nhân vật chuẩn bị trang phục xong thì mới bật prompt và tool liên quan trang phục.
- Trang chủ điện thoại thêm lối vào “Tủ đồ”, xem được tủ đồ, món chính và phụ kiện đang mặc của nhân vật đã chuẩn bị trang phục.
- Trang Đăng ký thêm thẻ “Trang phục chuẩn bị”, để AI tạo JSON tủ đồ theo thẻ nhân vật, sách thế giới, hội thoại gần đây và trạng thái đã đăng ký, chỉnh nhẹ bằng tay rồi áp dụng được.
- Thêm bốn chiều quần áo: `masking`, `support`, `capacity`, `convenience`, lần lượt mô tả che giấu đường nét, nâng đỡ, độ rộng và độ tiện khi đi lại／mặc cởi.
- Thêm `outfit.pregFit`, trong thai kỳ thật, Tiền triệu chuyển dạ và chuyển dạ tính `pregWearPressure` theo tiến triển thai kỳ và tải của thai, và tạo `gap` bốn chiều để phần kể xét quần áo có chật không.
- Kết quả chuẩn bị trang phục thêm `outfitDescription` và `outfitSelfView`, lần lượt ghi vào trường “động thái trang phục” và “tự đánh giá trang phục” của `normalDescription`.
- Thêm ba công cụ `bsAddWardrobeItem`, `bsRemoveWardrobeItem`, `bsChangeOutfit`, hỗ trợ thêm quần áo, xóa quần áo và đổi trang phục đang mặc.

## v0.7.2

Bản này sắp xếp giao diện ở mức nhỏ, để trang Biến số đầy đủ nhận phần đẩy thời gian cho mọi nhân vật, và bổ sung chuyển trạng thái có mặt của nhân vật trong gỡ lỗi.

### Thêm mới và điều chỉnh

- Gộp phần đẩy thời gian cho mọi nhân vật vào trang `Biến số đầy đủ`, không giữ lối vào thời gian riêng nữa.
- Công cụ gỡ lỗi nhân vật thêm nút chuyển “có mặt”, đánh dấu nhanh nhân vật có mặt hoặc rời cảnh.
- Trạng thái trang `time-lapse` cũ tự chuyển sang `full-state`, tránh bản ghi localStorage cũ gây trang trống hoặc lối vào sai.

## v0.7.1

Bản này chỉnh nghĩa của số ngày thai, cho hệ thống hợp định nghĩa sản khoa hơn.

### Điều chỉnh

- Định nghĩa của `pregnant.pregnantDays` đổi thành tuổi thai／số ngày thai sản khoa, tương đương tính từ kỳ kinh cuối hoặc điểm bắt đầu chu kỳ tương đương của tộc đó.
- Thời gian chờ làm tổ sau thụ tinh đổi thành phóng thu theo độ dài chu kỳ kinh nguyệt thật của nhân vật, không còn cố định 6 ngày; chu kỳ thật xét cùng lúc bội số chủng tộc, dao động chu kỳ do cấp sinh lực và cấp áp lực tinh thần.
- Làm tổ thành công vào thai kỳ đầu thì lấy “số ngày sau thụ tinh + một nửa chu kỳ thật” làm tuổi thai ban đầu, và quy đổi đồng bộ `effectivePregnantDays`.
- Trang theo dõi và cột gỡ lỗi đổi cách hiện số ngày thai thành “tuổi thai”, tránh lẫn với số ngày thật của phôi sau thụ tinh.
- Cập nhật giải thích biến của đăng ký và tracker, phân biệt rõ “tuần thai thứ mấy／mang thai mấy tuần” với “sau thụ thai／phôi phát triển mấy tuần”.

## v0.7.0

Bản này thêm suy diễn tâm trạng sinh sản của nhân vật, để trước khi chính thức đăng ký nhân vật có nền tâm lý sinh sản sát với tính cách và trải nghiệm hơn.

### Thêm mới và điều chỉnh

- Trang Đăng ký nhân vật tách thành thẻ “Suy diễn” và “Đăng ký”; chạy suy diễn sinh sản trước, rồi dùng kết quả để đăng ký nhân vật được.
- Suy diễn sinh sản theo thẻ nhân vật, sách thế giới, hội thoại gần đây, chủng tộc và thiết lập bổ sung mà xét nhân vật hiện nên dùng giá trị khởi đầu của tâm lý kỳ kinh nguyệt hay tâm lý thai kỳ.
- Kết quả suy diễn được giữ tạm trong quy trình đăng ký; tên nhân vật, chủng tộc hoặc thiết lập bổ sung không đổi thì bấm đăng ký là tự tiêm lần suy diễn đó.
- Nhân vật đã đăng ký thì áp dụng thẳng suy diễn sinh sản được; chưa đăng ký thì giao diện nhắc sang thẻ Đăng ký để tiêm.
- Kết quả suy diễn sinh sản chỉnh nhẹ JSON bằng tay trong ô chữ được, rồi mới đăng ký hoặc áp dụng.
- Thêm `psychology.stageProfiles` riêng của nhân vật, lưu phần diễn giải tự định của 6 trục tâm lý × 6 khoảng giai đoạn, tránh đổi giai đoạn thì lùi về mặc định chung.
- Prompt suy diễn yêu cầu tạo cùng lúc bảng giai đoạn 6x6 đầy đủ của kỳ kinh nguyệt và thai kỳ, và cấm áp dụng thẳng nhãn giai đoạn mặc định.
- Quy trình đăng ký và cập nhật tâm lý lưu và dùng tiếp phần diễn giải giai đoạn riêng của nhân vật, để `bsUpdatePsychology` về sau tiến triển trên cùng một nền tâm lý.
- Suy diễn sinh sản xét đồng bộ các trường boolean trạng thái hiện tại như `isChaste`, `hasContraception`, `knowsFatherSource`, `hasProfessionalPrenatalCare`.
- Dưới biểu đồ radar tâm trạng của trang theo dõi nhân vật thêm gợi ý giai đoạn hiện tại, hiện phần diễn giải tâm lý riêng của nhân vật ứng với trị số lúc này.

## v0.6.1

Bản này chủ yếu là sửa lỗi.

### Sửa lỗi

- Sửa logic hiện tiến độ giai đoạn và số ngày thai, để trang theo dõi hiện giai đoạn hiện tại tính từ ngày 1.
- Sửa cách gộp tốc độ thai của chủng tộc lai／phức hợp, đổi thành quy đổi theo số ngày thai trung bình, tránh lệch do lấy trung bình thẳng bội số tốc độ.
- Sửa lỗi khi suy chủng tộc thai thì bỏ thành phần trùng, giữ tổ hợp chủng tộc của cả cha lẫn mẹ để phản ánh nguồn lai thật.
- Chỉnh phép tính sinh lý của đa thai, tốc độ thai và độ khó sinh nở đổi thành lấy trung bình từng cá thể thai, giảm độ lệch vô lý do trọng số thể trọng gây ra.

## v0.6.0

Bản này sắp xếp lại nhiều ở hệ thống nhu cầu chuyển hóa, để nhu cầu sát với vòng tuần hoàn hằng ngày và tương tác với triệu chứng thai kỳ hơn.

### Thêm mới và điều chỉnh

- Gộp buồn tiểu và buồn đại tiện thành `excretion` (nhu cầu bài tiết), thống nhất gọi `milk` là căng sữa, và thêm `companionship` (nhu cầu bầu bạn), thành sáu nhu cầu: bài tiết, đói, buồn ngủ, căng sữa, mùi cơ thể, bầu bạn.
- Thêm triệu chứng thai kỳ `acceleration` (tích nhanh), cùng `blockage` (tắc nghẽn) lần lượt biểu hiện thành tích nhanh hơn／giảm hiệu quả giải tỏa; cùng một nhu cầu không bị cả hai tác dụng cùng lúc.
- Thêm triệu chứng thai kỳ `expansion` (nới dung lượng): giới hạn của nhu cầu trúng phải tăng từ 150 lên 200, cực tính tương ứng của `flux` cũng nới được tới ±200; ba triệu chứng không cùng tác dụng lên một nhu cầu.
- Phần tô trên giao diện của nhu cầu được nới dung lượng giữ 0 tới 100 là đoạn thường, và kéo dài đoạn màu cảnh giới từ 100 tới 150 thành 100 tới 200; phép xét cấp nhu cầu cũng nới theo dung lượng.
- Chỉnh nhu cầu chuyển hóa được loại phái sinh miễn, và hỗ trợ triệu chứng tắc nghẽn, tích nhanh, nới dung lượng của `fluxPositive` / `fluxNegative`.
- Cập nhật biểu tượng nhu cầu: bài tiết đổi thành giấy vệ sinh, bầu bạn đổi thành bong bóng thoại, tích nhanh đổi thành tia chớp, nới dung lượng đổi thành dấu bóng bay, và bỏ biểu tượng buồn tiểu, buồn đại tiện không còn dùng.
- Tương tác chuyển hóa thêm vòng sinh hoạt: ăn uống đem lại nhu cầu bài tiết và chút buồn ngủ, ngủ dậy thì sinh chút cơn đói; bài tiết và giải tỏa căng sữa kiểu tiết sữa đem lại mùi cơ thể, mùi cơ thể quá cao thì làm yếu tác dụng xoa dịu của bầu bạn.
- Căng sữa ở chu kỳ thường biểu thị ngực căng nhạy hoặc khó chịu theo chu kỳ, tích theo thời gian ở giai đoạn hoàng thể／kỳ kinh nguyệt, kỳ rụng trứng cũng tích được chút ít do ham muốn dao động; thai kỳ, giả thai và hồi phục hậu sản thì gồm nhu cầu tiết sữa.
- Thêm kết toán sinh hoạt qua tuần: mỗi đủ một tuần thì dọn mùi cơ thể nhờ vệ sinh cơ bản, giảm một phần nhu cầu bầu bạn nhờ qua lại hằng ngày; chu kỳ thường vào giai đoạn nang noãn của vòng mới thì dọn căng sữa kiểu chu kỳ.
- Tích nhanh nay cũng làm nhu cầu tương ứng vừa được xoa dịu tăng lại nhanh hơn, tạo phản ứng tương tác khác với tắc nghẽn.
- `bsUpdatePsychology` và `bsMaternalFetalInteraction` thêm hồi chiêu thay đổi thành công, mỗi nhân vật mỗi giờ mới một lần, độ thân thiết mẹ con và phép kháng của Tiền triệu chuyển dạ thống nhất dùng cùng một hồi chiêu tương tác, tránh mô hình gọi lặp làm trị số hoặc chuyển dạ đổi quá nhanh; mở khóa tính theo thời gian cộng dồn vượt qua đủ một giờ, ví dụ đẩy `30 + 30` phút cũng gỡ hồi chiêu.
- Phần bù nhờ vỗ về khi khó chịu thai kỳ đổi thành cộng dồn số lần `symptomReliefPending`, mỗi lần khó chịu giữ một cơ hội chờ bù; `direction=maternal` là mẹ vỗ về thai, không truyền `change`, do hệ thống quyết định ngẫu nhiên thay đổi affinity, thay đổi nhỏ thành công thì bù lại `1` điểm sức nuôi dưỡng, thay đổi rõ thì bù `2` điểm; `direction=fetal` thì chỉ chỉnh affinity theo `change`, không lẫn phần bù nuôi dưỡng.
- `symptomReliefPending` được cung cấp đồng bộ cho ngữ cảnh kể chuyện chính, để lời nhắc một lần bị sự kiện sau đè rồi thì mô hình vẫn hiểu còn khó chịu thai kỳ chưa vỗ về xong.
- Trang Hệ thống thêm nút “dọn trống trạng thái theo dõi của mọi cuộc trò chuyện”, sau khi cấu trúc biến đổi lớn thì gỡ một lần trạng thái nhân vật, bản chụp, nhật ký và thời gian cộng dồn của mọi cuộc cũ, giữ thiết lập tiện ích và tham số chủng tộc.

### Sửa lỗi

- Sửa phép chuyển nhu cầu đổi sang tính theo lượng thật đã xoa dịu, tránh nhu cầu không đủ mà vẫn sinh tích dây chuyền quá mức.
- Sửa lỗi khi áp preset của ST để đăng ký／theo dõi bất đồng bộ thì payload nội bộ bị tạm nhét vào cuộc trò chuyện hiện tại, có thể bị quy trình biến của tuyến chính bắt lấy và hiện trong nội dung thẻ nhân vật.
- Sửa lỗi chế độ tuyến chính dựa vào danh sách đen câu chữ prompt của preset nhất định để lọc ngữ cảnh; nay chỉ dùng sách thế giới đang bật mà ST thật sự phân tích ra, và khi không có kết quả thì lùi về quy trình lọc mục của chính tiện ích.

## v0.5.0

Bản này sắp xếp lại quy trình từ chờ sinh tới sinh, và bổ sung biểu hiện chuyển dạ cùng công cụ gỡ lỗi.

### Thêm mới và điều chỉnh

- “Đau trước sinh” ngắn ngủi đổi thành “Tiền triệu chuyển dạ” kéo dài được mấy ngày; hết giờ mới vào Giai đoạn chuyển dạ 1, kháng sinh nở thì kéo dài hoặc rút ngắn thời gian tiền triệu, hoãn thành công thì trở lại thai kỳ.
- Dời chỉnh ngôi thai sang Tiền triệu chuyển dạ; thêm công tắc “chuyển dạ chân thực”, để cơn gò tăng tốc không bỏ qua thẳng giai đoạn chuyển dạ, và khi tắc đường sinh tự nhiên thì nhắc sinh phẫu thuật.
- Chia nhỏ giai đoạn chuyển dạ: Giai đoạn chuyển dạ 1 gồm pha tiềm ẩn, pha hoạt động, pha chuyển tiếp; Giai đoạn chuyển dạ 2 gồm từng thai xuống, sinh ra và khoảng nghỉ; Giai đoạn chuyển dạ 3 gồm sổ cơ quan nuôi dưỡng và theo dõi hậu sản.
- Thêm biểu hiện đau khi sinh, thay đổi theo chuyển dạ, độ khó sinh nở, sinh lực và áp lực tinh thần; giao diện đổi sang dùng quầng sáng thẻ giai đoạn để báo mức đau.
- Kinh nghiệm sinh tự nhiên nay rút ngắn Giai đoạn chuyển dạ 1 về sau, và phản ánh đồng bộ ở phần hiện tiến độ chuyển dạ trên giao diện.
- Trang gỡ lỗi thêm điều khiển tiến độ Tiền triệu chuyển dạ và sự kiện hoạt động tự chủ của thai, thêm được phần kể thai máy tự định vào `notify.secondly`.
- Số giờ của `Theo dõi hậu sản` đổi thành đặt thống nhất ở `stage_config.js`; hồi phục hậu sản không còn gửi thông tin đau khi sinh cho LLM.
- Thai kỳ chuẩn của Nhân tộc thường không còn lưu hiệu ứng biến tốc thai kỳ `x1` vô nghĩa.

## v0.4.1

Bản này thuần sửa lỗi.

### Sửa lỗi

- Sửa lỗi bản chụp tầng không khớp làm biến số biến mất.
- Sửa lỗi biến `pregnant` chưa khai báo trong quy trình khó chịu thai kỳ làm `bsTimepass` báo lỗi.
- Sửa lỗi nhân vật đang chuyển dạ hoặc quá hạn thì cột thai kỳ trên giao diện biến mất.
- Sửa lỗi sách thế giới không phải gốc của nhân vật thì không đánh dấu được trường loại trừ.
- Nay cũng đánh dấu được mục sách thế giới toàn cục.

## v0.4.0

Bản này chủ yếu tăng cường theo dõi thai kỳ và chuyển hóa, tiện tay sửa vài lỗi khi dùng.

### Thêm mới và điều chỉnh

- Thêm `nutrition`, để hỗ trợ thể trọng thai lớn lên theo diễn biến.
- Thêm `blockage`, làm một phần nhu cầu chuyển hóa bị tắc nghẽn được, dùng để mô phỏng triệu chứng thai kỳ.
- `metabolism` thêm hai mục theo dõi `milk` (căng sữa) và `odor` (mùi cơ thể, biểu thị độ sạch).
- Cải thiện logic hiện và mô tả chuyển hóa của nhân vật phái sinh.
- Thêm SVG icon cho nhu cầu chuyển hóa, buồn tiểu, buồn đại tiện, đói, ngủ, căng sữa, mùi cơ thể và flux đều có biểu tượng trực quan hơn.

### Sửa lỗi

- Sửa các lỗi liên quan snapshot, giảm tình trạng dễ OOM trên điện thoại.
- Sửa quy trình trang Biến số đầy đủ: nay vào danh sách nhân vật trước, bấm nhân vật rồi mới hiện nội dung biến số và công cụ gỡ lỗi.

## v0.3.0

### Thêm mới và điều chỉnh

- Thêm hệ thống nhật ký: đăng ký nhân vật thì tạo nhật ký đầu tiên, qua một ngày truyện thì LLM viết được một mục mới cho nhân vật.
- Chỉnh trang theo dõi: dữ liệu sinh sản của thai kỳ (trứng, số ngày thai, màng ối, thời gian sinh) ẩn đi, hiện ở UI khác.

### Gỡ lỗi / sửa lỗi

- Sửa lỗi số ngày ở phần hiện ngày truyện góc trên trái giao diện không cộng dồn.
- Sửa lỗi đổi giai đoạn thì bắt đầu từ ngày 0 chứ không phải ngày 1.
- Sửa lỗi thụ tinh xong là mang thai ngay, không giữ thời gian chờ làm tổ.
- Sửa lỗi độ dài kinh nguyệt của nhân vật dị chủng vẫn dùng chu kỳ Nhân tộc.
- Sửa lỗi đăng ký người đang mang thai thì số ngày thai điền vào `effectivePregnantDays`.
- Sửa lỗi preset của tracker không nhớ lần dùng trước, lùi về preset trống.

## v0.2.3

### Thêm mới và điều chỉnh

- Thêm quy tắc mới cho loại trừ sách thế giới: API tuyến chính gửi gì thì tracker API gửi y như vậy một lần.
- Thêm trình quản lý preset của tracker, nay đặt riêng với preset tuyến chính, dễ phối với các mô hình khác nhau hơn.

## v0.2.2

### Thêm mới và điều chỉnh

- Nén thêm snapshot của tầng, và nới điều kiện kế thừa khi fork.
- Làm cửa sổ bật lên đồng màu với chủ đề.
- Thêm trang chủ đề, chỉnh được chủ đề và cỡ chữ, và chuyển được bố cục điện thoại / máy tính bảng.
- Thêm hai chủ đề không khí, nay là mười hai.

## v0.2.1

### Thêm mới và điều chỉnh

- Mỗi cuộc trò chuyện mới đều reload mục sách thế giới.
- Nay tự sửa biến số được ở trang biến số.
- Thêm bốn chủ đề không khí, nay là mười.

### Sửa lỗi

- Sửa lỗi thụ tinh thất bại làm mất trứng.

## v0.2.0

### Thêm mới và điều chỉnh

- Thêm cơ chế “biến tốc thai kỳ”, có tính cả phần kể chuyện. Hỗ trợ thiết lập thai kỳ tăng tốc, giảm tốc, đóng băng, thai kỳ siêu dài, và phân biệt `pregnantDays` với `effectivePregnantDays`.
- Thêm “áp dụng preset hiện tại của ST”. Đăng ký và theo dõi bất đồng bộ nay dùng theo preset hiện tại của SillyTavern hết mức có thể, không chỉ đọc tham số lấy mẫu mà còn theo các prompt blocks đang bật, tăng hiệu quả vượt giới hạn.
- Thêm chế độ “loại trừ / tham khảo” của sách thế giới. Quản lý danh sách lọc bằng một ô chữ duy nhất ở trang WORLDBOOK, và hỗ trợ chỉ tham khảo mục chỉ định, mục đang disabled cũng đưa vào được.
- Trang Bách khoa thêm khu tra cứu phái sinh / Flux độc lập, chỉ để tra cứu.

### Sửa lỗi

- Sửa lỗi lúc đăng ký tham khảo nguyên gói sách thế giới. Đăng ký nhân vật nay cũng theo quy tắc lọc sách thế giới, không còn truyền vô điều kiện cả gói worldbook.
- Sửa lỗi `after_ai` gửi sớm khi xuất dạng luồng chưa xong. Nay chờ tin nhắn cuối của assistant ổn định một lúc rồi mới kích hoạt, tránh gửi nhầm giữa lúc đang sinh.

## v0.1.2

### Tối ưu

- Tối ưu logic cảnh báo sẩy thai do áp lực tử cung và chuyển dạ.

### Sửa lỗi

- Sửa lỗi tạo cuộc trò chuyện mới mà còn sót trạng thái biến cũ.
- Sửa lỗi quả cầu nổi: chuyển trang bằng pager thì view không còn lùi về trang chủ.

## v0.1.1

### Thêm mới và điều chỉnh

- Nút trang chủ đổi thành SVG icon.
- Cập nhật theo dõi không còn hiện log hệ thống, đổi thành quả cầu nổi phát sáng để báo.
- Tinh dịch / thai / con đổi thành chuyển bằng mũi tên.

### Sửa lỗi

- Sửa phình bộ nhớ khi số tầng cao.
- Sửa lỗi fork cuộc trò chuyện thì kế thừa biến số.
- Sửa lỗi bấm quả cầu nổi không mở ra bình thường.

## v0.1.0

Bản công khai đầu tiên.

Tiện ích này là phần mở rộng của SillyTavern, cung cấp hệ thống theo dõi trạng thái sinh lý và diễn tiến thời gian của nhân vật, hợp với AIRP / nhập vai dài hạn.
