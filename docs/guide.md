# Hướng dẫn sử dụng BS BioTracker

BS BioTracker theo dõi trạng thái nhân vật dựa trên thiết lập nhân vật và hội thoại. Góc trên bên phải PDA của tiện ích có nút `?`, mở được bản hướng dẫn rút gọn bất cứ lúc nào; tài liệu này sắp xếp các bước thao tác theo thứ tự sử dụng. Muốn hiểu điều kiện phán định, cách tính và giới hạn của công cụ, hãy bắt đầu từ [Giải thích cơ chế](mechanics/README.md).

## Trước khi bắt đầu

- Cài BS BioTracker và tải lại host. Hỗ trợ SillyTavern, TauriTavern và Luker.
- Chuẩn bị API Base URL, API Key và tên mô hình dùng được. Mô hình cần xuất ổn định kết quả có cấu trúc.
- Dữ liệu theo dõi của mỗi cuộc trò chuyện được lưu riêng. Trước khi cập nhật tiện ích, hãy sao lưu các cuộc trò chuyện quan trọng, xem [Nâng cấp và sao lưu](#nâng-cấp-và-sao-lưu). Khi nâng cấp từ 0.x lên v1.0.0, bản lưu cũ không còn được chuyển đổi, hãy mở cuộc trò chuyện mới.

## 1. Cài đặt API

Phím Home ở đáy máy đưa về trang chủ, phím cạnh bên phải đóng PDA. Bấm vạch sóng ở góc trên bên phải thân máy để vào `SYSTEM` (vạch sóng đồng thời hiện trạng thái kết nối: dấu X là chưa cài API, đầy vạch là lần yêu cầu gần nhất thành công, một vạch là thất bại).

1. Điền `API Base URL` và `API Key`. Dùng Google AI Studio thì chọn đúng định dạng rồi để trống Base URL là được; dùng proxy ngược thì điền host của proxy vào.
2. Ở `Định dạng API`, chọn định dạng endpoint mà dịch vụ dùng. Dịch vụ tương thích OpenAI thông thường dùng `/chat/completions`; Google AI Studio và proxy ngược của nó chọn `Google AI Studio (Gemini gốc)`; giao diện cũng có các định dạng tùy chỉnh khác.
3. Bấm `Kết nối & tải mô hình` để chọn mô hình. Nếu dịch vụ không hỗ trợ danh sách mô hình, nhập thẳng tên vào `Tên mô hình` là được.
4. Đánh dấu `Bật BioTracker` ở đầu trang Hệ thống. Đây là công tắc tổng; khi tắt sẽ không chèn trạng thái, không theo dõi, dữ liệu đã có vẫn giữ.

Tự động theo dõi luôn chạy sau khi phản hồi của AI đã chốt. Nếu không muốn mỗi lần roll lại chính văn đều phân tích, hãy tắt `Tự động theo dõi sau khi AI phản hồi` ở trang Theo dõi: từ đó chỉ theo dõi khi bấm `Phân tích hội thoại hiện tại ngay`, việc chèn trạng thái vẫn như thường. Cả hai công tắc đều có hiệu lực ngay khi đổi. Cần chỉnh số tin nhắn gửi đi phân tích thì sửa `Số tin nhắn gần nhất gửi đi phân tích`.

## 2. Đăng ký nhân vật

Về trang chủ, vào `Đăng ký`, điền tên nhân vật và chủng tộc. Nút `☥` cạnh chủng tộc mở giao diện chọn.

- `Đăng ký`: chọn thân phận sinh sản trước, rồi điền thiết lập bổ sung và quy tắc mô tả, xác nhận xong thì tạo trạng thái ban đầu của nhân vật.
- `Trang phục`, `Nhật ký`, `Kỹ năng`: khi cần thì đặt trang phục khởi đầu, viết nhật ký đầu tiên, cấu hình kỹ năng / thiên phú ban đầu. Ba trang này đều có thể tạo, xem trước, tinh chỉnh rồi mới ghi vào; `Đăng ký một lần` thì làm cả ba cùng việc đăng ký trong một yêu cầu.

Có ba loại thân phận sinh sản:

| Thân phận | Dùng cho |
| --- | --- |
| `Noãn phương` | Người có thể thụ thai, có chu kỳ, thai kỳ và áp lực tử cung. |
| `Tinh phương` | Người có thể làm người khác thụ thai. Trạng thái hằng ngày giống Noãn phương, không có chu kỳ và thai kỳ. |
| `Hai thân phận` | Có cả hai, ví dụ futanari. Hai bên dùng chung một cơ thể và dữ liệu hằng ngày. |

Nhân vật đã đăng ký một thân phận, điền cùng tên và chọn thân phận kia thì nút đổi thành `Bổ sung thân phận Tinh phương` hoặc `Bổ sung thân phận Noãn phương`; tủ đồ, nhật ký và tâm trạng sẵn có đều giữ.

Vóc nam hay vóc nữ không liên quan thân phận, phối tự do được. Vóc dáng, khung xương, lượng cơ, cân nặng, ngực, mông và tâm trạng sinh sản đều có thể không điền, giao cho mô hình phán theo thẻ nhân vật. Muốn tự quyết thì đánh dấu `Chỉ định thủ công` rồi kéo, 0 cũng là giá trị hợp lệ. `Bội số nhu cầu` dùng được cho cả ba thân phận, để trống thì như cũ, điền 0 thì nhu cầu ngừng tích lũy.

Noãn phương hoặc nhân vật hai thân phận đã đăng ký mà chỉ muốn phán lại dáng người thì dùng `Chỉ bổ sung vóc dáng`, dữ liệu khác không động. Thuần Tinh phương thì chỉnh ở `Ngoại hình` trong Biến đầy đủ.

Các công tắc `Hệ thống trang phục` và `Hệ thống kỹ năng` ở trang Hệ thống có thể tắt trọn chức năng tương ứng: lối vào và trang con bị ẩn, mô hình theo dõi cũng không thấy công cụ và trạng thái liên quan, dữ liệu đã có vẫn giữ.

“Ghi nhận nhận thức ban đầu” dưới phần thiết lập bổ sung khi đăng ký cho phép cài sẵn ngày trong truyện, cách biết và nội dung; được phép là phỏng đoán hoặc sai, và lưu tách khỏi nhật ký.

`Bật tâm trạng sinh sản` đặt riêng cho từng người, người chơi mặc định tắt, nhân vật khác mặc định bật. Về sau cũng đổi được ở trang Tâm trạng hoặc `Gỡ lỗi`; khi tắt thì trị số vẫn giữ, chỉ là không hiển thị và không gửi mô hình. [Tâm trạng sinh sản](mechanics/character-systems.md#tâm-lý-tương-tác-và-trải-nghiệm)

Khi đăng ký, AI dựa vào tư liệu nhân vật để phán định **cấp sinh lực** và **cấp áp lực tinh thần** từ 1 đến 7; chúng biểu thị thể chất lâu dài và khí chất cảm xúc, không phải sự mệt mỏi hay tâm trạng lúc này. Mặc định đều là cấp 4, hệ thống theo đó đặt sinh lực ban đầu 125, áp lực tinh thần 55. Đăng ký lại sẽ tính lại hai giá trị hiện tại này.

Quy tắc về cấp sinh lực / áp lực tinh thần, trị số khởi đầu, mang thai từ lúc mở đầu và đăng ký lại, xem [Đăng ký nhân vật và giá trị ban đầu](mechanics/registration.md); dữ liệu từng cuộc trò chuyện được lưu thế nào, xem [Theo dõi, API và bản lưu](mechanics/tracking-and-state.md).

## 3. Theo dõi hội thoại

Vào `Theo dõi`, bấm `Phân tích hội thoại hiện tại ngay` để thử một lần. Tiện ích sẽ phân tích hội thoại gần đây và cập nhật trạng thái các nhân vật đã đăng ký; sau đó mỗi lần AI phản hồi sẽ tự chạy bất đồng bộ. `Lần gọi công cụ mới nhất` giúp xác nhận kết quả của lần phân tích gần nhất.

Noãn phương và Tinh phương nằm chung một danh sách. Chọn một nhân vật rồi xem tư liệu ở các tab sau, thuần Tinh phương không có `Thai kỳ`:

| Tab | Công dụng |
| --- | --- |
| `Tổng quan` | Xem nhanh trạng thái hiện tại. |
| `Mô tả` | Xem mô tả trạng thái của nhân vật. |
| `Thai kỳ` | Xem tư liệu thai kỳ và thai nhi; khi áp dụng sẽ hiện hình tử cung pixel. |
| `Trải nghiệm` | Xem kỹ năng, thiên phú, trải nghiệm và hồ sơ con. |
| `Tâm trạng` | Xem biểu đồ radar của tâm trạng sinh sản, ghi chép nhận thức và nhật ký. |

`Tên nhân vật ưu tiên theo dõi` không bắt buộc; để trống thì trình theo dõi kiểm tra bình đẳng mọi nhân vật đã đăng ký.

### Sau khi sửa chính văn

Sửa phản hồi AI ở tầng mới nhất thì việc theo dõi sẽ chạy lại một lần. Không muốn vậy thì tắt `Theo dõi lại sau khi sửa tầng mới nhất` ở trang Theo dõi. Chỉ muốn theo dõi lại khi nội dung thật sự thay đổi thì bật `Dùng mô hình quyết định để phán đoán nội dung sửa`, rồi vào `API mô hình phán đoán (tùy chọn)` ở trang Hệ thống chọn nguồn và bấm `Thử API phán đoán` một lần. Phán đoán thất bại thì vẫn theo dõi lại như thường. [Phán đoán theo dõi lại](mechanics/settings-and-encyclopedia.md#nhịp-theo-dõi)

Muốn đối chiếu vì sao một lần gọi của mô hình có hiệu lực hoặc bị bỏ qua, xem [Tham khảo toàn bộ công cụ](mechanics/tool-reference.md).

## 4. Đẩy thời gian và xem tư liệu đầy đủ

Vào `Lịch`, ở `Đẩy thời gian toàn bộ nhân vật` cuối trang nhập năm, tháng, tuần, ngày, giờ, phút rồi bấm `Đẩy thời gian mọi nhân vật`. Việc này tác động đồng thời lên các nhân vật đã đăng ký trong cuộc trò chuyện hiện tại, hãy kiểm tra khoảng thời gian trước.

Ở trang Theo dõi, chọn nhân vật rồi bấm `Biến` thì xem được Biến đầy đủ của người đó:

| Tab | Công dụng |
| --- | --- |
| `Biến` | Sửa trực tiếp dữ liệu đầy đủ, trước khi áp dụng sẽ kiểm tra định dạng. |
| `Gỡ lỗi` | Hiệu chỉnh trị số, đổi công tắc miễn nhiễm và tâm trạng, chỉnh biến tốc, cũng lập được thai kỳ thử nghiệm. Thao tác thay đổi trạng thái trực tiếp. |
| `Bản chụp` | Xem bản chụp của các tầng gần đây, chỉ để xem, không đổi trạng thái hiện tại. |
| `Ngoại hình` | Chỉnh vóc dáng, dáng người và màu da, xem trước vừa ý rồi mới áp dụng. Không chiếm lượt của thay đổi dáng người dài hạn. |

Nhân vật hai thân phận thì chuyển `Noãn phương` và `Tinh phương` ở phía trên; cơ thể và dữ liệu hằng ngày chỉ có một phần.

Đẩy thời gian ảnh hưởng thế nào đến chu kỳ, thụ thai và chuyển dạ, xem [Thời gian, chu kỳ và thụ thai](mechanics/cycles-and-conception.md) và [Thai kỳ, nuôi dưỡng và sinh nở](mechanics/pregnancy-and-labor.md).

### Sau khi đẻ trứng

Cứ đẩy thời gian như thường, mỗi quả trứng tự tính giờ, không phải đợi người mẹ hồi phục. Trứng vừa đẻ sẽ tự quyết định ai ấp theo chủng tộc. Muốn đổi người thì viết rõ trong truyện quả nào giao cho ai, ấp ôm hay đặt vào túi ấp, hoặc bấm `Tự ấp`, `Giao cho người khác`, `Đặt xuống` trên thẻ trứng ở tab `Trải nghiệm` của nhân vật. Nóng lạnh, vá vỏ, dời tổ và thiết bị điều nhiệt nằm trong `Quản lý nâng cao` và mục `Tổ và thiết bị điều nhiệt` bên dưới.

Nhân vật có túi ấp mà sinh ra con non trực tiếp thì đứa con ở trong túi tới ngày rời túi, cứ đẩy thời gian như thường. Muốn nhờ người khác nuôi hộ thì viết rõ trong truyện đặt đứa nào vào túi của ai, hoặc mở hàng `Túi ấp` ở Tổng quan rồi chọn người để giao hay trả lại mẹ sinh. Mẹ sinh không có túi thì nhờ nuôi hộ từ mục `Nuôi con trong túi` của tab `Trải nghiệm`. Đổi người không tính lại ngày rời túi. [Nuôi con trong túi](mechanics/pregnancy-and-labor.md#nuôi-con-trong-túi)

Nếu màng trong rách mà ấu thể chưa rời vỏ được, thời gian sẽ dừng ở tiến độ vỡ màng của quả trứng đó, đợi truyện cho biết bảo dưỡng hay từ bỏ. Các trứng khác vẫn ấp tiếp. [Xem ấp trứng và bảo dưỡng](mechanics/pregnancy-and-labor.md#ấp-trứng-ngoài-cơ-thể)

### Nóng lạnh và trang phục

Khi truyện viết rõ nhân vật vào kho đông lạnh, suối nước nóng hay nơi tương tự, trình theo dõi sẽ ghi nóng lạnh quanh nhân vật; cũng có thể đổi thẳng ở trang theo dõi nhân vật. Hiệu lực tới nửa đêm hôm đó trong truyện, sau đó trở lại theo mùa. Nóng lạnh ảnh hưởng tới trứng đang ấp và giới tính thai nhi của một số chủng tộc. Độ giữ ấm và dễ cởi của quần áo hiện ở vùng trang phục. [Nóng lạnh và giới tính](mechanics/pregnancy-and-labor.md#nhiệt-độ-và-giới-tính) · [Chỉ số quần áo](mechanics/wardrobe-and-skills.md#chỉ-số-quần-áo)

### Thử thai và dùng thuốc

Ở `Chuẩn mực` của `Bách khoa`, đặt trong thế giới có tự thử thai được hay không. Thử quá sớm có thể không ra, tự thử cũng không biết số thai. Muốn tra độ tin cậy của thuốc thì tới `Dược phẩm` mở tên thuốc, thuốc tránh thai và thuốc tránh thai khẩn cấp đều đặt ở đây. [Tự thử thai](mechanics/reproductive-tracking.md#tự-thử-thai) · [Độ tin cậy của thuốc](mechanics/settings-and-encyclopedia.md#độ-tin-cậy-của-thuốc)

## Nâng cấp và sao lưu

1. **Sao lưu trước**: tắt SillyTavern, chép thư mục `data/<người dùng>/` của nó, ít nhất gồm `settings.json` và `chats/`. Host khác thì dùng chức năng sao lưu hoặc xuất của chính nó.
2. **Cập nhật tiện ích**, tải lại trang. Nếu đang mở nhiều thẻ trình duyệt cùng lúc thì đóng hết rồi mở lại.
3. **Mở cuộc trò chuyện**: bản lưu và bản chụp tầng tự nâng cấp, không phải đăng ký lại. Xem trạng thái một nhân vật có đúng không rồi mới chơi tiếp.

Khi lên từ 1.8.2 sang 1.8.3, nhân vật cũ được bù giá trị mặc định cho vóc dáng, khung xương và lượng cơ; cân nặng, ngực và mông sẵn có không đổi. Noãn phương mặc định vóc nữ, thuần Tinh phương mặc định vóc nam, không đúng thì sửa ở `Ngoại hình`; Noãn phương cũng dùng được `Chỉ bổ sung vóc dáng` để phán lại. Nhu cầu trao đổi chất của Tinh phương cũ mặc định miễn nhiễm, muốn theo dõi thì gỡ ở `Gỡ lỗi`.

Nâng cấp là một chiều. Cuộc trò chuyện đã nâng cấp đừng mở lại bằng bản cũ; muốn quay về bản cũ thì khôi phục kèm bản sao lưu. [Chuyển đổi bản lưu](mechanics/tracking-and-state.md#bản-chụp-và-lưu-trữ-của-host)

## Các trang khác

| Lối vào ở trang chủ | Công dụng |
| --- | --- |
| `Preset` | Quản lý Preset mà trình theo dõi dùng. |
| `Loại trừ` | Chọn chế độ truyền và các mục World Info. |
| `Kỹ năng` | Quản lý danh mục kỹ năng của cuộc trò chuyện hiện tại. |
| `Tủ đồ` | Chọn nhân vật trước, rồi xem quần áo và đồ đang mặc; dấu `+` sau tiêu đề mỗi phân loại dùng để thêm món mới, đồ tạm thời có thể cất vào tủ; `Chuẩn bị trang phục` để mô hình nhập vai nhân vật bổ sung quần áo, thải món mặc không vừa. |
| `Bách khoa` | Tra cứu chủng tộc, loại phái sinh và công cụ tính toán; tab `Chuẩn mực` cho phép viết chuẩn thế giới, bật “Thế giới tả thực” (chỉ có Nhân tộc, không gửi thiết lập dị chủng), bật tắt riêng các công cụ mang thai hộ / thai quy / diên sản, và chọn theo nhóm phôi hình những chủng tộc cùng loại phái sinh sẽ xuất hiện trong truyện này. |
| `Giao diện` | Chỉnh ngoại quan và bố cục của PDA; chủ đề hoài cổ đổi được đèn nền (lục, lam, hổ phách), chủ đề phế thổ đổi được lân quang (lục, hổ phách, trắng); hình dạng phím Home và phím cạnh, cùng kiểu thanh kéo, ô đánh dấu, trình đơn thả xuống và thanh cuộn đều đổi theo chủ đề (danh sách mở ra từ trình đơn thả xuống trên điện thoại là bảng của hệ thống, không theo chủ đề). |

Bốn chỉ số của tủ đồ, thay trang phục, nâng cấp kỹ năng và chuyển giao thiên phú, xem [Cơ chế trang phục và kỹ năng](mechanics/wardrobe-and-skills.md).

## Khi gặp vấn đề

- **Không tải được danh sách mô hình**: kiểm tra Base URL và định dạng API; nếu dịch vụ không có `/models`, có thể điền tay tên mô hình.
- **Đăng ký hoặc theo dõi thất bại**: xác nhận API Key, tên mô hình và endpoint dùng được, đồng thời kiểm tra mô hình có xuất ổn định kết quả có cấu trúc không; sau đó xem `Lần gọi công cụ mới nhất` ở trang `Theo dõi`.
- **Cứ báo mô hình trả về chuỗi rỗng**: thông báo lỗi sẽ ghi tiếp `finish_reason`, đã xuất bao nhiêu token, có nội dung suy nghĩ hay không, cùng gợi ý theo tình huống: hạn mức đầu ra bị phần suy nghĩ dùng hết (tăng đầu ra tối đa, giảm cường độ suy luận hoặc đổi sang mô hình không suy nghĩ), bị kiểm duyệt nội dung của kênh chặn, hoặc thượng nguồn trả về vỏ rỗng (proxy ngược không kham nổi yêu cầu dài hoặc không hỗ trợ một số tham số; cũng có thể vào trang `Preset`, đổi `Preset riêng cho Tracker` thành `Yêu cầu trần (không áp dụng Preset)` rồi thử lại). Playground bình thường không có nghĩa là theo dõi cũng bình thường: mỗi lượt theo dõi gửi đi khoảng ba vạn token quy tắc và dữ liệu. Muốn xem mô hình thực sự trả về gì, bấm vào thông báo lỗi (hoặc “Nhật ký API” ở trang Hệ thống) để mở nhật ký API, trong đó có phản hồi gốc của từng yêu cầu, có thể xuất thành JSON gửi cho tác giả.
- **Trạng thái không cập nhật**: xác nhận đã đăng ký nhân vật, đã bật `Bật BioTracker` và `Tự động theo dõi sau khi AI phản hồi`; tự động theo dõi chỉ chạy sau phản hồi của AI, tin nhắn người dùng vừa gửi phải chờ AI phản hồi rồi mới được phân tích cùng; cũng có thể bấm `Phân tích hội thoại hiện tại ngay` để thử thủ công trước.
- **Không thấy thẻ “Suy diễn”**: 1.8.3 đã bỏ, nay đặt tâm trạng sinh sản ở trang Đăng ký, hoặc giao cho mô hình phán.
- **Nhu cầu của Tinh phương mãi không động**: trao đổi chất của thuần Tinh phương mặc định miễn nhiễm, gỡ ở `Gỡ lỗi` trong Biến đầy đủ.
- **Nâng cấp từ 0.x xong không thấy trạng thái cũ**: v1.0.0 không còn đọc hoặc chuyển đổi bản lưu cũ, hãy mở cuộc trò chuyện mới. Chi tiết thay đổi xem [Changelog](../Changelog.md).
