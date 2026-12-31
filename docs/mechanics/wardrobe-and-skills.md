# Cơ chế trang phục và kỹ năng

[Về mục lục cơ chế](README.md) · [Tham khảo từng công cụ](tool-reference.md)

## Tủ đồ và đồ đang mặc là hai phần dữ liệu

Từ 1.8.3, thuần Tinh phương cũng có tủ đồ và đồ đang mặc của riêng mình, công cụ trang phục chỉ định bằng `male`; hai thân phận chỉ có một phần.

`profile.wardrobe.items` lưu quần áo sở hữu lâu dài; `profile.outfit` lưu đồ chính lúc này, ID phụ kiện, đồ tạm thời, trạng thái mặc và đánh giá độ vừa vặn khi mang thai. Tủ đồ mặc định có mục `id=0` “Khỏa thân” không xóa được, nhưng đồ chính hiện tại `mainItemId=null` nghĩa là **chưa ghi nhận đồ mặc**, còn `mainItemId=0` mới là **khỏa thân rõ ràng**. Đồ tạm thời chỉ tồn tại trong bộ đang mặc, cởi ra là bị gỡ khỏi `transientItems`; muốn giữ lại thì dùng `bsAddWardrobeItem` tham chiếu nó (hoặc bấm “cất vào tủ” ở trang tủ đồ), nó sẽ chuyển thành đồ lâu dài, id và cách mặc không đổi. [Giá trị mặc định](../../scripts/state.js), [phần cài đặt thay đồ](../../scripts/tools.js).

### Chỉ số quần áo

Từ 1.8.2, bốn chiều đổi thành giấu bụng, độ rộng, giữ ấm, dễ cởi. Đồ chính dùng bốn mức rời rạc của `fitProfile` để quy ra số; phụ kiện có tối đa hai hiệu ứng thuộc hai chiều khác nhau, giấu bụng và độ rộng mỗi hiệu ứng cộng / trừ 2, giữ ấm và dễ cởi mỗi hiệu ứng cộng / trừ 1. Khi mặc, đồ chính cộng với phụ kiện. Tổng của giấu bụng và độ rộng bị giới hạn trong 0–10; nếu trên người có bất kỳ món nào được đánh dấu `maternity` (đồ bà bầu đặc chế, ví dụ đai đỡ bụng bầu, vải co giãn ma pháp) thì nới ra 0–15, phải chồng đủ cao mới đè được áp lực vượt ngưỡng trên 10. Giữ ấm và dễ cởi luôn giới hạn trong 0–4. Dấu đặc chế có thể đánh khi thêm hoặc sửa quần áo ở trang tủ đồ, mô hình cũng có thể kèm theo khi tạo quần áo mới bằng `bsAddWardrobeItem`, `bsChangeOutfit`. [Thiết lập quần áo](../../scripts/wardrobe_config.js), [tổng số khi mặc](../../scripts/tools.js).

| Chiều | Mức và trị số của đồ chính | Cách hiểu |
| --- | --- | --- |
| `masking` | `very_low=2`, `low=4`, `medium=6`, `high=8` | Giấu bụng. |
| `capacity` | `tight=1`, `fitted=3`, `stretch=7`, `loose=9` | Khoảng chứa cơ thể. |
| `warmth` | `light=1`, `normal=2`, `warm=3` | Giữ ấm. Không ghi mức thì đoán theo tên đồ và bộ phận, ví dụ áo len tính là ấm, voan mỏng tính là mỏng nhẹ (bản Việt hóa nhận cả tên tiếng Việt). |
| `access` | `hard=1`, `normal=2`, `easy=3` | Vén hoặc cởi quần áo thuận tay tới đâu. |

`category` của phụ kiện có thể là `underwear`, `outerwear`, `waist` (đai eo bụng), `footwear`, `headwear`, `ornament`, `other`; `effects` dùng tám loại hiệu ứng tăng giảm như `capacity_up`, `warmth_down`. Hiệu ứng trùng chiều chỉ giữ một, tối đa hai hiệu ứng. `parts` của đồ chính giữ tối đa sáu bộ phận không rỗng. [Chuẩn hóa](../../scripts/wardrobe_config.js). Giấu bụng và độ rộng dùng để **đánh giá áp lực khi mặc**, giữ ấm và dễ cởi tính riêng thành các trạng thái khách quan bên dưới, đều không trực tiếp đổi áp lực tử cung hay tỷ lệ thụ thai.

Bản lưu cũ, dữ liệu nhập vào và mô hình còn xuất theo định dạng cũ đều được tự quy đổi: ba mức của `convenience` ứng với ba mức của `access`, phụ kiện loại `support` đổi thành `waist`, trị số nâng đỡ cũ không giữ lại. [Quy đổi trường cũ](../../scripts/wardrobe_config.js)

### Giữ ấm và dễ cởi

Ngoài thai kỳ cũng tính, không lưu vào quần áo. [describeClothing](../../scripts/wardrobe_config.js)

- **Độ giữ ấm hữu hiệu** = tổng giữ ấm − lọt gió. Bụng vượt độ rộng thì lọt gió `phần vượt ÷ 4`, tối đa 1; `wearState` ghi là vén, mở phanh, cởi cúc hoặc cởi dở thì cộng thêm 0.8. Tổng lọt gió tối đa 1.5, cũng không vượt độ giữ ấm của chính quần áo. Đạt 0.6 thì ghi là lọt gió.
- **Dễ cởi** 0 / 1 / 2 / từ 3 trở lên lần lượt là khó khăn / bất tiện / bình thường / dễ dàng. Quần áo chưa đạt mức dễ dàng thì bị hạ thêm một cấp khi bụng bầu từ 6 trở lên hoặc bụng vượt độ rộng.
- **Bụng bầu sinh nhiệt** = `độ lớn bụng bầu ÷ 12`, tối đa 1.2, đạt 0.6 thì nhắc là hơi cao.
- Chưa ghi nhận trang phục thì ghi là không rõ. Khỏa thân rõ ràng thì giữ ấm là 0.
- Khi ấp ôm hoặc ấp túi, độ giữ ấm hữu hiệu ảnh hưởng mức trứng bị lạnh, xem [Nhiệt độ và giới tính](pregnancy-and-labor.md#nhiệt-độ-và-giới-tính).

### Độ vừa vặn khi mang thai

Độ lớn bụng bầu `bellySize` là đại lượng của cơ thể, không thuộc tủ đồ: tắt tủ đồ vẫn tính, khi gửi cho mô hình theo dõi thì đặt ở `pregnant.bellySize`, không lưu vào bản lưu mà tính tức thời mỗi lần ([cách tính](../../scripts/tools.js)). Trong thai kỳ, nó tính từ tiến độ ngày thai hữu hiệu và lượng thực sự chứa trong bụng: `clamp(0.5 × r + ((min(1.25, ngày thai hữu hiệu/280) × r)^1.35 × 5) + lượng thai × 1.5, 0, 15)`, trong đó r là hệ số giai đoạn sớm (tiền phôi kỳ là 0, thai kỳ đầu tăng êm lên 1, từ tuần 14 là 1, cùng một hệ số với [cơ thể trong thai kỳ](pregnancy-and-labor.md)), nên bụng bầu ở tiền phôi kỳ là 0; lượng thai = tổng của từng thai “phần kích thước theo kiểu sinh trưởng ứng với tuổi thai của chính nó × (cân nặng thai × hệ số phần thai + số noãn kèm × phần của mỗi noãn)”; hệ số phần thai thể hiện việc chủng tộc đẻ lứa có mỗi con nhỏ hơn (Nguyệt Thố khoảng 0.68, bốn thai đủ tháng khoảng 2.7 phần thai), xem [Bách khoa](settings-and-encyclopedia.md#bách-khoa), bản thân cân nặng thai không bị ảnh hưởng; phần của mỗi noãn = `0.15 ÷ (1 + số noãn kèm điển hình ÷ 8)`, số điển hình lấy theo chủng tộc của chính thai nhi (con lai lấy trung bình có trọng số theo huyết thống), nên một noãn của Siren (1) khoảng 0.13, Arachne (12) 0.06, Oa tộc (35) khoảng 0.03, một lứa 35 noãn đủ tháng của Oa tộc chỉ thêm khoảng 1 phần thai, không căng thành năm thai. Dung tích tử cung (tỷ lệ tinh dịch chiếm chỗ) dùng cùng bộ phần và hệ số này. Lượng thai dùng chung hệ số phần của chủng tộc với [gánh nặng thai nhi](pregnancy-and-labor.md#gánh-nặng-thai-nhi). Bụng bầu chỉ tính theo lượng thai và tiến trình thai; gánh nặng thì lấy giá trị lớn hơn giữa tốc độ lớn và phần đã lớn, đồng thời xét sức chịu tải của cơ thể mẹ. Điểm mốc hiệu chuẩn là đơn thai đủ tháng 7, song thai 8.5, ba thai 10. 10 là giới hạn của mọi loại quần áo, thang đo tủ đồ lấy 10 làm đầy; vượt 10 là “vượt ngưỡng”, vẫn tính tiếp lên đến 15 (năm thai đủ tháng khoảng 13, quá hạn thì căng thêm tới 15), vạch trên thang đo ghim ở mép phải và ghi rõ vượt ngưỡng. [Lượng thai](../../scripts/tools.js). Hồi phục hậu sản giảm tuyến tính từ 4 về 0; thai nội hồi quy giảm tuyến tính từ 10 theo thời gian còn lại về 0. `outfit.pregFit` chỉ lưu hai `gap` của giấu bụng và độ rộng, lần lượt là tổng chỉ số mặc của chiều đó trừ độ lớn bụng bầu (từ 1.3.1, giấu bụng có điều chỉnh riêng, xem dưới); khi chưa ghi nhận đồ chính hoặc không ở giai đoạn có bụng bầu thì `pregFit=null`. [Thai kỳ](../../scripts/tools.js), [hậu sản / hồi quy](../../scripts/tools.js), [tính lại](../../scripts/tools.js).

Từ 1.3.1 có một toán tử chỉ đổi `gap` (không đổi độ lớn bụng bầu, không đổi cơ thể, không vào hình pixel; không mặc quần áo thì không có tác dụng):

- **Hệ số lộ bụng** chỉ nhân vào phần giấu bụng: `gap.masking = tổng giấu bụng − độ lớn bụng bầu × lerp(hệ số, 1, độ hội tụ)`. Hệ số = 1 − 0.06 × σ chiều cao − 0.003 × (lượng cơ − 50) + phần cân nặng (tỷ lệ cân nặng < 40 cộng tối đa +0.10, > 60 trừ tối đa −0.20) + 0.10 × số lần sinh (tối đa +0.25) + phần ngực (từ cúp D trở lên mỗi cúp thêm −0.03, tối đa −0.20), kẹp trong 0.6～1.4; độ hội tụ tăng êm lên 1 trong khoảng 60%→100% tiến trình thai, đủ tháng thì ai cũng không giấu nổi; hậu sản không áp dụng. Người cao, nhiều cơ, đầy đặn, ngực lớn thì muộn mới không giấu được, người gầy nhỏ, đã từng sinh thì sớm hơn.

`pregFit` còn lưu `totals` (tổng hai chiều) và `cap` (giới hạn của bộ đồ này, 10 hoặc 15 với đồ đặc chế) để thang đo vẽ đúng thực tế: đầy thang là `cap`, vạch của mỗi chiều là “tổng − phần dư”, tức lượng nó thực sự phải chịu, nên vạch của hai thanh không nhất thiết thẳng hàng. Thang đo xuất hiện ở trang tủ đồ và vùng “đồ mặc” trong tab “Mô tả” của trang theo dõi. Giữ ấm và dễ cởi hiện thành nhãn trạng thái.

Thêm bớt quần áo, thay đồ, đẩy thời gian hoặc trạng thái thai kỳ thay đổi đều có thể tính lại `pregFit`. Đây là gợi ý về độ phù hợp của trang phục, không ghi ngược vào các trị số sinh lý như cân nặng thai, áp lực tử cung. [Công cụ liên quan](../../scripts/tools.js).

### Hai công cụ trang phục

| Công cụ | Thao tác và giới hạn |
| --- | --- |
| [`bsAddWardrobeItem`](../../scripts/tools.js) | Bắt buộc có `female`, `item`; `item` phải có `name`, `note`, `slot`. Chỉ định `id` nguyên dương thì cập nhật ID đó; bỏ ID thì cập nhật theo tên, không tìm thấy mới thêm mới. Nếu tủ đồ không có, nhưng ID hoặc tên khớp với đồ tạm thời đang mặc thì chuyển thành cất món đó vào tủ (vị trí mặc lấy theo món đang mặc). `id=0` được dành riêng. Cập nhật sẽ thay nguyên cả mục quần áo đã chuẩn hóa. |
| [`bsChangeOutfit`](../../scripts/tools.js) | Bắt buộc có `female`. Có thể dùng ID / tên sẵn có, cũng có thể tạo và mặc ngay trong `main`, `accessories`; `scope=owned` lưu vào tủ, `temporary` chỉ lưu tạm. `accessoryItemIds` ghi đè cả danh sách; `addAccessoryItemIds` / `removeAccessoryItemIds` thêm bớt trên danh sách hiện có. Khi đổi đồ chính mà không chỉ định `wearState` thì mặc định về “chỉnh tề”. `discardItemIds` (ID hoặc tên chính xác) xóa vĩnh viễn đồ lâu dài sau khi thay: xóa đồ chính còn đang mặc sẽ khiến đồ chính thành chưa ghi nhận, phụ kiện thì bị gỡ khỏi danh sách hiện tại, `id=0` không xóa được. Tham chiếu không hợp lệ sẽ khiến cả lần thay đồ bị từ chối. |

“Chuẩn bị trang phục” ở trang tủ đồ để mô hình nhập vai nhân vật mà sắp xếp tủ, kết quả là `{items, remove}`: `items` được ghi từng món bằng `bsAddWardrobeItem`, `remove` là id của quần áo sẵn có cần bỏ kèm lý do. Khi áp dụng thì bỏ trước thêm sau; mục cần bỏ mà đang mặc, là `id=0` hoặc không tìm thấy sẽ bị bỏ qua và báo lại; bất kỳ món thêm mới nào thất bại thì không ghi cả lần. [Áp dụng chuẩn bị trang phục](../../scripts/registry.js).

`wearState` là nhãn chữ động, bị bỏ `|`, `;` và xuống dòng rồi cắt còn 12 ký tự (bản Việt hóa nới thành 60); nó không đổi `note` lâu dài hay trị số bốn chiều của quần áo. [sanitizeWearState](../../scripts/wardrobe_config.js).

## Danh mục kỹ năng, kỹ năng nhân vật và thiên phú

`chatState.skillCatalog` là định nghĩa kỹ năng **dùng chung trong cuộc trò chuyện này** (ID, tên, mô tả); `profile.skills` là cấp / kinh nghiệm của kỹ năng nhân vật đã thức tỉnh; `profile.talents` là tư chất nhân vật; `profile.skillHistory` ghi sự kiện lên cấp. ID kỹ năng tăng dần theo `nextSkillId`, định nghĩa trùng tên được dùng lại. Khi đăng ký nhân vật cũng có thể suy luận kỹ năng và thiên phú ban đầu. [Trạng thái](../../scripts/state.js), [quy tắc định nghĩa](../../scripts/skill_config.js), [khởi tạo](../../scripts/registry.js).

“Chuẩn kỹ năng” ở trang kỹ năng lưu theo từng cuộc trò chuyện, được gửi vào phần suy diễn kỹ năng ban đầu và phần theo dõi, ràng buộc nên tạo và phát triển kỹ năng theo hướng nào; nó không xóa kỹ năng đã có, để trống là không giới hạn. “Kỹ năng preset tùy chọn” nhập một nhóm kỹ năng dựng sẵn (khai phá bộ phận, hành vi và khuynh hướng) vào danh mục theo từng cuộc trò chuyện, hai nhóm có thể nhập riêng, nhập lặp sẽ tự loại trùng; khi cuộc trò chuyện chưa có chuẩn kỹ năng, việc nhập sẽ đồng thời đặt chuẩn thành “chỉ theo dõi kỹ năng loại điều giáo”. Mô tả của từng kỹ năng được gửi vào phần theo dõi cùng danh mục, làm tiêu chuẩn phán đoán kỹ năng có thành lập và phát triển hay không. [Kỹ năng preset](../../scripts/skill_config.js).

### Cơ thể áp dụng (1.4.2)

Định nghĩa kỹ năng có thêm cơ thể áp dụng: riêng Noãn phương (phải có âm đạo, tử cung), riêng Tinh phương (phải có dương vật), dùng chung. Preset dựng sẵn chỉ có hai nhóm: “khai phá bộ phận” (khoang miệng, ngực, âm hộ, tử cung, dương vật, bìu, hậu đình, niệu đạo) và “hành vi và khuynh hướng”. Khai phá âm hộ, khai phá tử cung là riêng Noãn phương; khai phá dương vật, khai phá bìu là riêng Tinh phương; còn lại dùng chung. Từ 1.5.2, “khai phá tính khí” đổi tên thành “khai phá âm hộ”, “khai phá tính khí” trong cuộc trò chuyện cũ vẫn được nhận là riêng Noãn phương, không tự đổi tên. Xét cơ thể chứ không xét thân phận: futanari (cùng tên cũng là Tinh phương) có được cả hai phía; Noãn phương thuần túy dùng `bsTrainSkill` luyện kỹ năng riêng Tinh phương sẽ bị từ chối, khi đăng ký thì kỹ năng không hợp cơ thể bị bỏ qua. Thiên phú không phân biệt cơ thể. Tinh phương cũng có thể có kỹ năng: do mô hình phán đoán khi đăng ký, hoặc đặt tay ở trang kỹ năng; Từ 1.8.3, thuần Tinh phương cũng luyện ra kỹ năng mới và lên cấp theo truyện, `bsTrainSkill` chỉ định bằng `male`, không luyện được kỹ năng riêng Noãn phương. [Phán đoán](../../scripts/skill_config.js).

### Hạt giống kỹ năng trên thẻ nhân vật

Từ v1.1.3, trang kỹ năng có thể “lưu vào thẻ nhân vật” danh mục và chuẩn hiện tại, hoặc “mang vào từ thẻ nhân vật”. Thẻ chỉ lưu tên, mô tả và chuẩn, không lưu ID kỹ năng của cuộc trò chuyện, cấp nhân vật, kinh nghiệm và thiên phú.

Khi danh mục và chuẩn của cuộc trò chuyện mới đều trống, hệ thống tự mang vào một lần, kỹ năng được đánh số theo bộ cấp ID của cuộc trò chuyện. Đã có danh mục hoặc chuẩn thì không tự gộp, xóa trống rồi cũng không tự mang vào nữa; mang vào thủ công sẽ dùng lại định nghĩa trùng tên, giữ chuẩn sẵn có. Xóa hạt giống trên thẻ không xóa dữ liệu trò chuyện. Khi tổng công tắc kỹ năng tắt thì không mang vào, dữ liệu trên thẻ vẫn giữ; cuộc trò chuyện cũ và bản chụp cũ được đánh dấu đã xử lý khi chuyển đổi, tránh sau nâng cấp bỗng xuất hiện kỹ năng mới.

### Lên cấp kỹ năng

Kỹ năng nhân vật bắt đầu từ Lv1, lượng cần cho cấp kế tiếp là `100 × cấp hiện tại²` kinh nghiệm; một lần có thể vượt nhiều cấp, cao nhất Lv10, đầy cấp thì kinh nghiệm về 0. `bsTrainSkill` chỉ nhận ID / tên kỹ năng đã đăng ký, `skillExp` nguyên không âm và `reason` không rỗng; kỹ năng mới chưa có trong danh mục thì đăng ký trước bằng `define` (giải thích, cơ thể áp dụng) trong cùng lần gọi. Khi nhân vật chưa có kỹ năng đó, phải truyền rõ `awaken=true`; thức tỉnh rồi tính từ Lv1. Lên cấp sẽ ghi vào lịch sử (giữ tối đa 100 mục) và sinh thông báo. [requiredExp](../../scripts/skill_config.js), [cộng kinh nghiệm](../../scripts/skill_config.js), [huấn luyện](../../scripts/tools.js).

### Thiên phú và phần thai nhi tiếp nhận

Thiên phú của chính nhân vật là **chỉ đọc** với công cụ LLM, không thể mượn `talentExp` của `bsTrainSkill` để sửa; người dùng có thể sửa ở giao diện bên ngoài. Thiên phú là một trục tiến độ có dấu, đi qua được số 0: phía dương là giỏi, phía âm là kém; từ Lv0 đến Lv1 dương / âm mỗi bên cần 100 điểm, sau đó dùng lượng cần của cấp kỹ năng, giới hạn ±Lv5. [Thuật toán thiên phú](../../scripts/skill_config.js), [từ chối huấn luyện](../../scripts/tools.js).

**Thiên phú bẩm sinh**: ngay lúc thụ thai, thai nhi nhận từ mỗi bên cha mẹ di truyền 25% kinh nghiệm thiên phú (cùng kỹ năng thì cộng hai bên, dương âm đều tính, làm tròn thành 0 thì không giữ). Phía mẹ là mẹ di truyền (khi mang thai hộ là người cung cấp trứng); phía cha đọc thiên phú trong hồ sơ Tinh phương, Noãn phương trùng tên (futanari) thì đọc của Noãn phương, đối tượng một lần chưa đăng ký thì không có thiên phú. Thai giáo về sau cộng trừ từ điểm xuất phát này. [Thiên phú bẩm sinh](../../scripts/skill_config.js).

**Thiên phú của Tinh phương**: Tinh phương chỉ có thiên phú, không có kỹ năng (kỹ năng phải rèn qua theo dõi, mà Tinh phương không được theo dõi). Khi đăng ký Tinh phương, mô hình suy luận cùng lúc dựa vào thẻ nhân vật và danh mục kỹ năng của cuộc trò chuyện, tên không khớp danh mục thì bỏ qua; hệ thống kỹ năng tắt hoặc danh mục trống thì không suy luận. Về sau sửa ở trang biến số đầy đủ. Thiên phú của Tinh phương có mặt được gửi vào prompt theo dõi bằng tên và hướng, không gửi con số kinh nghiệm.

Huấn luyện trong thai kỳ giữa, thai kỳ cuối, lâm bồn kỳ, quá hạn, tiền triệu chuyển dạ hoặc giai đoạn chuyển dạ 1 sẽ chọn ngẫu nhiên một thai nhi đã làm tổ. Lượng chuyển là `round(skillExp × |affinity| / 50) × sign(affinity)`, cộng vào thiên phú kỹ năng tương ứng của thai đó; độ thân thiết bằng 0 thì không chuyển. Giai đoạn chuyển dạ 2, 3 không truyền. Đây là cập nhật thiên phú của thai nhi, không trừ vào kinh nghiệm kỹ năng mà cơ thể mẹ nhận được. [Thai nhi tiếp nhận](../../scripts/tools.js).
