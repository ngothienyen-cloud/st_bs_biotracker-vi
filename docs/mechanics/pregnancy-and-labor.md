# Thai kỳ, nuôi dưỡng và sinh nở

[Về mục lục cơ chế](README.md)

## Ngày thai hữu hiệu và gánh nặng sinh lý

Số ngày thực tế của thai kỳ `pregnantDays` mỗi lần cộng `deltaDays`, còn `effectivePregnantDays` thì cộng `deltaDays × gestationEffectiveSpeed`. Tốc độ hữu hiệu là tốc độ chủng tộc × bội số cá thể × bội số trạng thái, cao nhất 280 (một ngày mang đủ tháng); cũng có thể chỉ định thẳng số ngày thai kỳ mục tiêu. Bội số 0 là đóng băng, không tiến, xem [biến tốc cơ thể](#biến-tốc-cơ-thể). Giai đoạn chia theo ngày thai hữu hiệu (ngày thai sản khoa, tính từ kỳ kinh cuối, lúc làm tổ đã khoảng ngày 20), độ dài chuẩn theo “Phụ sản khoa học” bản 9, lần lượt là tiền phôi kỳ 35 (chưa đủ 5 tuần, 1.6.6 cắt ra từ thai kỳ đầu, đối xứng với lâm bồn kỳ), thai kỳ đầu 63 (5～14 tuần), thai kỳ giữa 98 (14～27 tuần 6 ngày), thai kỳ cuối 63 (tới 37 tuần đủ tháng), lâm bồn kỳ 35 ngày (37～42 tuần, ngày dự sinh 40 tuần nằm trong đó), đủ 42 tuần mới vào quá hạn. “Đủ tháng = 1” của việc thai lớn lên, lượng thai và độ lớn bụng bầu lấy ngày dự sinh 280 ngày làm chuẩn, không đổi theo độ dài lâm bồn kỳ. [Hằng số giai đoạn](../../scripts/stage_config.js), [nhánh thời gian](../../scripts/tools.js), [phép tính tốc độ](../../scripts/state.js). Vì có độ lệch của ngày thai sản khoa và chỉnh tốc độ, ngày thai thực tế trên màn hình không thể coi thẳng là ngưỡng giai đoạn.

Trong thai kỳ, một phần trị số `bio` vốn có của người mang được lưu lại, rồi tính giá trị sinh lý tạm thời theo chủng tộc thai, số thai, cân nặng thai và các hệ số chỉnh. Giá trị thai kỳ của `breedTolerance` lấy **giá trị gốc của người mang × chỉnh theo số thai**, kết quả kẹp trong 0.1～100. Chỉnh theo số thai là `max(0.6, 1 − max(0, số thai − số lứa bình thường) × 0.04)`, số lứa bình thường dùng `getNormalLitterSize` của chủng tộc và huyết thống người mang, làm tròn và ít nhất là 1. Nhân tộc bị giảm từ thai thứ 2, chủng tộc đa sản chỉ giảm khi vượt số lứa bình thường của mình. Chủng tộc của thai quyết định tốc độ thai và độ khó sinh: đa thai lai thì tốc độ thai lấy **thai chậm nhất** (người mẹ phải mang tới khi thai chậm nhất lớn đủ, thai nhanh chỉ ở thêm; độ lớn của thai tính theo tiến độ thai kỳ, không vì vậy mà lớn bất thường), độ khó sinh lấy trung bình các thai × chỉnh theo số thai (thêm mỗi thai +8%). Hết thai kỳ thì trả giá trị gốc. [Áp dụng / hoàn nguyên sinh lý thai kỳ](../../scripts/tools.js). `bio.breedTolerance` sau khi chỉnh cũng dùng cho [gánh nặng thai nhi](#gánh-nặng-thai-nhi) và [chịu ngoại lực](#kết-toán-ba-tầng-của-ngoại-lực), triệu chứng đọc hiệu quả đã giảm qua gánh nặng thai nhi. [Số lứa bình thường](../../scripts/race_config.js).

### Biến tốc cơ thể

Từ 1.7.6, mỗi nhân vật có ba trục tốc độ không ảnh hưởng nhau. Thiết lập chủng tộc không động tới, mặc định đều là 1. [Quy tắc](../../scripts/speed_states.js), [kết toán](../../scripts/tools.js).

| Trục | Ảnh hưởng | Giới hạn | ×0 |
|---|---|---|---|
| Thai kỳ | Ngày thai hữu hiệu và sự phát triển của thai | Tốc độ thai hữu hiệu 280 lần | Phát triển dừng, ngày thai thực tế và thời gian đợi làm tổ vẫn chạy |
| Sinh nở | Tiền triệu chuyển dạ, ba giai đoạn chuyển dạ, hồi phục hậu sản | 24 | Cả ba đoạn đều dừng |
| Nhu cầu | Tích lũy tự nhiên của đói, khát, tiểu, đại tiện, buồn ngủ, mùi, căng sữa, cực tính phái sinh | 10 | Không tích lũy nữa, phần đã có giữ lại |

- **Nhân thế nào**: mỗi trục là “chủng tộc × bội số cá thể × mọi trạng thái”, nhân xong mới kẹp biên. Bầu bạn, thời hạn nhịn, bốn giá trị cơ bản như áp lực tinh thần không bị ảnh hưởng; xử lý tay và tăng giảm bằng công cụ theo lượng gốc.
- **Số ngày thai kỳ mục tiêu**: viết thẳng cả thai kỳ bao nhiêu ngày, phạm vi 1～9333, tốc độ = 280 ÷ số ngày (1 ngày là 280 lần, 7 ngày 40 lần, ba năm sáu tháng khoảng 0.22 lần). Nó thay “chủng tộc × bội số cá thể”, bội số của trạng thái khác vẫn nhân. Có nhiều mục thì mục của người chơi được ưu tiên, cùng nguồn thì theo mục chỉ định sau cùng; gỡ bỏ thì về mục trước. Chỉ quy đổi thai kỳ, không động sinh nở và nhu cầu.
- **Trạng thái có tên** `profile.speedStates`: tên, nguyên nhân, bội số ba trục hoặc số ngày mục tiêu, nguồn (người chơi / mô hình) và thời hạn, tối đa 12 mục, trùng tên là sửa. Thời hạn có lâu dài, thai kỳ này (tới khi hết hồi phục hậu sản và thời kỳ hồi quy), có hạn (số giờ truyện), điều kiện (ghi rõ điều kiện gỡ bỏ, do truyện xác nhận, hệ thống không tự gỡ).
- **Hết hạn**: hết hạn giữa chừng một lần đẩy thì hệ thống cắt đoạn ở đúng lúc hết hạn, trước và sau tính theo tốc độ từng lúc. Kết thúc rồi thì không tính bù đoạn đã dừng.
- **Ai sửa được**: mô hình theo dõi dùng `state` của `bsPhysiology`, phải có căn cứ từ truyện, thế giới quan hoặc thiết lập, chỉ vì mang thai, mệt mỏi, nhu cầu cao hay vào đêm thì không tính. Người chơi đặt bội số cá thể và trạng thái ở “Điều chỉnh nhịp” trong tổng quan của trang Theo dõi; trạng thái do người chơi đặt thì mô hình không sửa cũng không gỡ được. “Biến tốc cơ thể” ở trang Đăng ký cũng điền trước được.
- **Prompt**: chỉ gửi `physiology` đã chỉnh lý (tổng hiện tại và giải thích từng mục), trường nội bộ không gửi. Đạo diễn trần thuật nhắc một lần khi tốc độ thay đổi. Ví dụ trong Bách khoa về Phi Côn mất từ, Phong Điểu ngủ lịm chỉ để mô hình theo dõi tham khảo, không tự kích hoạt.
- Bản lưu cũ và bản chụp không có các trường này thì coi như 1. Bản lưu cũ có “chủng tộc × bội số” trước đây quá 30 bị kẹp lại thì nay chạy theo bội số thật, nhanh hơn trước.

### Kiểu sinh trưởng của thai

Từ 1.4.1, lượng thai (trong bụng chứa bao nhiêu) không còn tăng thẳng theo tuổi thai, mà lớn theo **kiểu sinh trưởng** của tộc mà thai thuộc về. Kiểu nào khi đủ tháng (tuổi thai của chính nó 280 ngày) cũng là 1, nên bản thân kiểu sinh trưởng chỉ quyết định lúc nào lớn nhanh. Lượng thai đủ tháng vẫn chỉnh theo cân nặng thai lúc đó và bội số phần của thai.

| Kiểu sinh trưởng | Quãng lớn nhanh | Phần khi tuổi thai của chính nó t = 0.25 / 0.5 / 0.75 |
|---|---|---|
| Kiểu Nhân tộc | Thai kỳ đầu gần như không lớn, giữa tăng tốc, cuối tăng vọt | 0.03 / 0.2 / 0.55 |
| Kiểu chín sớm | Nhanh ngay từ đầu, càng lớn càng chậm | 0.4 / 0.7 / 0.9 |
| Kiểu đều | Tốc độ đều | 0.25 / 0.5 / 0.75 |
| Kiểu chín muộn | Dồn vào cuối hơn Nhân tộc | 0.02 / 0.1 / 0.4 |
| Kiểu trung đoạn | Dồn vào đoạn giữa thai kỳ, hai đầu đều chậm | 0.08 / 0.5 / 0.92 |
| Kiểu hai đoạn | Lớn ở hai đoạn đầu và cuối thai kỳ, giữa đình trệ | 0.3 / 0.4 / 0.55 |

- Giữa các điểm khống chế dùng nội suy bậc ba đơn điệu, phần chỉ tăng không giảm. [Đường cong](../../scripts/fetal_growth.js).
- Tiền phôi kỳ (tuổi thai của chính nó trong 35 ngày) lượng thai luôn là 0; thai kỳ đầu (35～98 ngày) đường cong gốc nhân một hệ số tăng mượt lên 1, từ tuần 14 giống bảng trên. Lượng thai (bụng bầu) trong thai kỳ đầu bù lại phần tiền phôi kỳ chưa lớn, đủ tháng, thai máy và hiệu chuẩn đều không đổi; tốc độ lớn chỉ nhân hệ số, đoạn lớn bù không tính vào tốc độ. Gánh nặng thai nhi của 1.7.1 đọc cả tốc độ lớn lẫn phần đã lớn.
- Quá hạn: tốc độ lớn từ độ dốc ngay lúc đủ tháng, giảm mượt tới 0.25 độ dốc đó với hằng số thời gian 28 ngày; kiểu nào trước đủ tháng vọt mạnh thì quá hạn cũng lớn thêm nhiều.
- Chủng tộc không viết thì theo mặc định của phôi hình: thai sinh kiểu Nhân tộc, noãn sinh kiểu chín sớm, noãn thai sinh kiểu đều, thai chuyển noãn sinh kiểu hai đoạn, bất định hình kiểu đều; chủng tộc có căn cứ thì chỉ định riêng (ví dụ Hoa Căn Uẩn Đào có quả đào lớn theo hai đường chữ S là kiểu hai đoạn, hải cẩu và gấu làm tổ muộn là kiểu chín muộn). Bách khoa sửa được.
- Kiểu sinh trưởng thuộc về thai: xét tộc và huyết thống của chính thai, lấy kiểu của tộc chiếm tỷ lệ lớn nhất; bằng nhau thì theo mẹ (trong các tộc ngang nhau lấy tộc chiếm tỷ lệ cao hơn trong huyết thống mẹ, đều không có trong huyết thống mẹ thì dùng kiểu của chính mẹ).
- Cân nặng thai và lượng thai: cân nặng thai là thai này khi đủ tháng lớn hơn thai chuẩn cùng tộc bao nhiêu (1.0 là cỡ đủ tháng lý tưởng của tộc đó, không so giữa các tộc; lai và thụ thai khác tộc thì quy đổi bằng chênh lệch thể hình), lúc thụ tinh đã định giá trị khởi đầu, sau đó mỗi tuần chỉnh theo sức khỏe và cung cấp, cũng chịu ảnh hưởng của [thuốc cân nặng](character-systems.md#vóc-dáng-và-thuốc-cân-nặng); khác biệt bụng bầu giữa các tộc thì xét lượng thai; lượng thai là trong bụng chứa bao nhiêu ở một thời điểm, bằng phần theo kiểu sinh trưởng × cân nặng thai × bội số phần của thai. [Lượng thai mỗi thai](../../scripts/tools.js).
- Nơi đọc lượng thai: độ lớn bụng bầu, phần lượng thai kéo theo trong lượng tăng cơ thể thai kỳ, áp lực tử cung tích lũy khi đủ tháng, độ chật khi đa thai, cỡ hình thai trong sơ đồ tử cung, thai máy trong cận cảnh thân thể mang thai (bắt đầu lúc nào, mạnh cỡ nào).
- Cảm nhận được thai máy: có một thai đạt lượng thai 0.16 (kiểu Nhân tộc khoảng thai tuần 18–19; người đã từng sinh ×0.75, khoảng tuần 16–17). Khi theo dõi thì gửi `pregnant.fetalMovementFelt`, mô hình viết theo nó.
- Động tĩnh hôm nay (1.5.3): mỗi ngày truyện, mỗi thai gieo một mức (yên tĩnh, bình thường, hiếu động, dữ dội), cùng một ngày thì không đổi. Sức khỏe tốt, thai kỳ giữa và cuối (từ ngày thai hữu hiệu 140) nghiêng về hoạt bát, sức khỏe nguy cấp nghiêng về yên tĩnh (bản thân yên tĩnh đã là cảnh báo), áp lực tinh thần của mẹ cao thì nghiêng về hiếu động. Khi cảm nhận được thai máy, trạng thái tuyến chính kèm `pregnant.movementCue` (“thai cả hôm nay hiếu động lạ thường, hay đá về bên phải; thai hai rất yên tĩnh”, hướng đá nằm ở phía đối diện lưng thai), chỉ để tham khảo. Có yêu cầu chính văn mang một nét thai máy hay không do [đạo diễn trần thuật](character-systems.md#đạo-diễn-trần-thuật) quyết định (1.6.7), xem gợi ý thai máy ở phần đó. Tần suất và lực thai máy trong cận cảnh thân thể mang thai đọc cùng một mức: thai nào hôm nay hiếu động thì trong cận cảnh cũng đá nhiều. [Gợi ý thai máy](../../scripts/fetal_activity.js).
- Cơn gò giả (`tighten`): tổng lượng thai cả lứa đạt 0.2 (kiểu Nhân tộc khoảng thai tuần 20) mới có.
- Quá hạn và kỳ diên sản dùng chung một đoạn đường cong tăng chậm (chỉ xét tuổi thai của chính nó).
- Việc chia phần chăm sóc theo nhu cầu vẫn lấy tốc độ lớn làm nền, rồi nhân trọng số phần chia của cơ quan dùng chung. Đòi hỏi trung bình trong α của thai này lấy trọng số theo phần × cân nặng thai.
- Kiểu sinh trưởng chỉ quản lượng thai; sự trưởng thành như ma lực, linh hồn viết trong câu kể ngắn của chủng tộc, do truyện phát huy.

Mỗi lần đẩy thời gian thai kỳ sẽ cập nhật ngôi thai và hoạt động; vượt qua tuần thai hữu hiệu thì cập nhật cân nặng thai theo sức khỏe và cung cấp của từng thai. Khi nhân vật có mặt còn tăng nhu cầu thai kỳ, và xử lý áp lực tử cung tích lũy theo đồng hồ sinh nở cùng khủng hoảng áp lực. [Nhánh thai kỳ](../../scripts/tools.js).

### Gánh nặng thai nhi

Mỗi thai lấy tốc độ lớn và phần đã lớn của kiểu sinh trưởng theo tuổi thai hữu hiệu của mình, thai dị kỳ thì tính từ thời điểm thụ thai riêng. Phần đã lớn lấy phần của kiểu sinh trưởng đó lúc 280 ngày làm 1. Từ 1.7.1 kết toán như sau:

```text
phụ tải mỗi thai = max(0.5 × tốc độ lớn, 0.9 × phần đã lớn) × cân nặng thai × bội số phần của chủng tộc
gánh nặng mỗi thai = phụ tải mỗi thai × đòi hỏi mỗi thai ÷ sức chịu tải hiện thời của mẹ
fetalEnergyDrain = Σ gánh nặng mỗi thai × (1 + 0.25 × khuynh hướng về mẹ)
```

`getFetalBulkRatioByRace` cung cấp bội số phần của chủng tộc giống với phép tính bụng bầu. Chủng tộc lớn nhanh ở đoạn trước thì khi đủ tháng, phần đã lớn giữ gánh nặng ở một mức nhất định; đường cong của Nhân tộc thay đổi rất ít. Giá trị này dùng cho triệu chứng thai kỳ, tích lũy nhu cầu, hao mòn màng ối và [gánh nặng di chuyển thai kỳ](#gánh-nặng-di-chuyển-thai-kỳ). [Công thức gánh nặng](../../scripts/tools.js), [đường cong sinh trưởng](../../scripts/fetal_growth.js), [phần của chủng tộc và số lứa bình thường](../../scripts/race_config.js).

### Đồng hồ sinh nở

Thai đã làm tổ và không nằm trong thai vật chủ thì tham gia kết toán tín hiệu đủ tháng. Tín hiệu nhau thai là hiệu suất × độ nguyên vẹn × căn bậc hai của số thai dùng chung, nhân cộng sinh kết toán theo [tín hiệu sinh nở của nhân cộng sinh](../../scripts/symbiotic_core.js). Noãn thai sinh, đã cạn noãn hoàng hoặc đã mất vỏ thì tính theo thai, trứng còn vỏ ngoài thì tính theo đơn vị sinh nở, cùng vỏ chỉ tính một phần. Bản lưu cũ thiếu cơ quan thì mỗi thai tính là 1. Tổng tín hiệu chia cho số lứa bình thường của chủng tộc mẹ, được `ratio`.

- Độ dời đồng hồ `shift = 280 × (ratio^(−k) − 1)`, ngày thai đồng hồ là ngày thai hữu hiệu trừ độ dời. Tỷ lệ tín hiệu lớn hơn 1 thì `k = 0.11`, còn lại là 0.05; toàn là thân trứng mà không có con non kết toán theo thai thì cố định dùng 0.05. Không có tín hiệu dương thì độ dời là 0. Tín hiệu mạnh thì đồng hồ tới sớm, yếu thì muộn.
- Từ thai kỳ cuối thì kiểm tra đồng hồ, phần đồng hồ đủ 37 tuần mới tự tích lũy áp lực tử cung. Tính bằng ngày thai đồng hồ ở điểm giữa của đoạn đó, mỗi ngày hữu hiệu tăng `lượng thai cả lứa × thể chất khởi phát × (1 + số ngày đồng hồ vượt 37 tuần ÷ 14)`. Vào quá hạn hoặc điểm giữa của đồng hồ đã tới 42 tuần thì nhân thêm 2. Lượng thai và bụng bầu dùng cùng một bộ tính. Khi ngày thai hữu hiệu chưa đủ 42 tuần, dưỡng thai sẽ rút ngắn biên độ đồng hồ tới sớm, giảm lượng áp lực tử cung tích lũy, cũng hạ xác suất sinh non do áp lực tử cung quá cao. Đủ 42 tuần thì đồng hồ và áp lực tử cung tích lũy về bội số gốc.
- Khi có mặt, áp lực tử cung đạt ngưỡng cảnh báo thì cảnh báo trước (thường là một nửa giới hạn), lần đẩy sau vẫn cao mới vào tiền triệu chuyển dạ. Đạt ngưỡng khởi phát (thường là 66%) thì có thể khởi phát ngay. Đồng hồ tới 37 tuần trước trong thai kỳ cuối cũng đi theo bộ quy tắc khởi phát này, tính là sinh non, miễn sẩy thai ngăn được. Nhân vật rời cảnh thì sau khi đồng hồ cho phép khởi phát, áp lực tử cung đạt ngưỡng cảnh báo là vào tiền triệu; ngày thai hữu hiệu đủ 308 ngày (44 tuần) còn có bảo hiểm khởi phát khi rời cảnh. Kỳ diên sản dùng quy tắc khởi phát riêng của nó.
- Một lần đẩy nhiều ngày, chỉ cần còn nhân vật trong cửa sổ khởi phát từ thai kỳ cuối tới quá hạn thì cắt thành từng đoạn tối đa một ngày truyện. Khởi phát giữa chừng thì thời gian còn lại đẩy tiếp tiền triệu và chuyển dạ, thông báo được gộp.

Hiệu chuẩn khởi phát Nhân tộc của 1.7.1 khoảng đơn thai 39 tuần rưỡi, song thai 36 tuần, tam thai 34 tuần, tứ thai 32 tuần rưỡi. Đây là kết quả mô phỏng, khởi phát thực tế vẫn chịu ảnh hưởng của trạng thái cơ quan, lượng thai, thể chất khởi phát và áp lực tử cung trong truyện. [Hiệu chuẩn 1.7.1](../../Changelog.md#v171), [đồng hồ sinh nở và cắt đoạn thời gian](../../scripts/tools.js).

Từ 1.7.2, noãn thai sinh mỗi thai tính 1 phần tín hiệu đủ tháng. Lượng tăng áp lực tử cung tự nhiên nhân thêm bội số bầy con non `0.75 × độ chín trung bình + 0.25 × độ chín cao nhất`, độ chín của cá thể trước ngày thai hữu hiệu 196 là 0, sau đó xét ngày thai, kiểu sinh trưởng, noãn hoàng còn lại và đã nở hay chưa; từ khi mẹ đủ 280 ngày thai hữu hiệu thì có mức sàn bù. Thai kỳ hỗn hợp thì lấy trọng số theo tỷ lệ của từng đường tín hiệu, trứng nguyên thì xét thêm độ chín của vỏ trứng, bội số áp lực tử cung tự nhiên của nhau thai và nhân cộng sinh là 1. [Độ chín của bầy con non](../../scripts/ovovivi.js), [kết toán áp lực tử cung](../../scripts/tools.js).

Thể chất khởi phát vẫn rút một lần mỗi thai kỳ, lưu ở `pregnant.termReadiness`. Rút mẫu cơ bản là phân bố log chuẩn có trung vị 2.3, độ lệch chuẩn log 0.5. Kết quả rút nhân chỉnh theo cấp sinh lực (cấp 1 ×1.6, cấp 2 ×1.3), chỉnh theo cấp áp lực tinh thần (cấp 6 ×1.25, cấp 7 ×1.5) và chỉnh theo kinh nghiệm sinh sản trước đây, cuối cùng kẹp trong 0.5～15. [Rút mẫu thể chất khởi phát](../../scripts/tools.js). Đã nhận ra mình mang thai chưa thì do [công thức phát hiện thai kỳ](reproductive-tracking.md#công-thức-phát-hiện-thai-kỳ--manh-mối-tự-nhiên) độc lập xử lý, sinh nở vẫn theo đồng hồ mà tiến.

## Kỳ diên sản

Sau quá hạn, truyện có thể dùng cách đặc biệt (y thuật thần kỳ, phép thuật, khế ước v.v.) để thai kỳ kéo dài không sinh, đi qua `bsExtendPregnancy`. [Phần cài đặt công cụ](../../scripts/tools.js).

- **Diên sản lần đầu**: dùng khi quá hạn (đủ 42 tuần), hoặc trong tiền triệu chuyển dạ khởi phát từ quá hạn.
- **Mỗi lần đều kéo 28 ngày (4 tuần)**: hết kỳ diên sản sẽ vào tiền triệu chuyển dạ; dùng lại trong lần tiền triệu này thì về kỳ diên sản và kéo thêm 4 tuần, lặp mãi được. Trong tiền triệu mà không diên sản nữa thì vào giai đoạn chuyển dạ 1 như thường.
- **Giục sinh**: `action=induce` là lối ra duy nhất của kỳ diên sản, vào tiền triệu chuyển dạ ngay. Trong lúc diên sản không thể mổ bụng (`bsChildbirth`) hoặc chấm dứt thai kỳ (`bsAbortion`).
- Kỳ diên sản là giai đoạn thai kỳ “dính chặt”: có ngày hết hạn `pregnant.extensionUntilDays` thì luôn là kỳ diên sản, không suy ngược về quá hạn theo ngày thai hữu hiệu; số ngày giai đoạn tính từ 42 tuần, qua nhiều lần diên sản thì đếm liên tục. [Suy ra giai đoạn](../../scripts/state.js).

Trong lúc diên sản:

- Áp lực tử cung không tự tích lũy; công cụ vẫn chỉnh cao thấp được, nhưng cao mấy cũng không gây sẩy thai, chuyển dạ hay cảnh báo. Mỗi lần diên sản thì áp lực tử cung về không. Việc cưỡng ép khởi phát khi rời cảnh đủ 44 tuần cũng không áp dụng.
- Độ khép cổ tử cung mỗi lần diên sản thành công thì đầy lại 100, trong lúc diên sản thì đóng băng (1.7.6).
- Màng ối mỗi lần diên sản thì đầy lại, sau đó mỗi ngày hồi 5 (tối đa 100); vẫn dùng mức sàn của thai kỳ, hao mòn không làm vỡ ối. Đã vỡ ối thì không diên sản được. [Hồi phục màng ối](../../scripts/tools.js).
- Ngôi thai theo như quá hạn: góc không còn tự trôi. Dao động thân hòa của sự kiện thai nhi và giới hạn mỗi ngày gấp đôi (nhẹ ±1, rõ ±2, nặng ±4, mỗi ngày tối đa ±4).
- Thai vẫn lớn lên như thường, nên diên sản càng lâu bụng càng to; đoạn quá hạn lớn theo tốc độ tăng chậm của từng kiểu sinh trưởng (xem [kiểu sinh trưởng của thai](#kiểu-sinh-trưởng-của-thai)).
- Khi diên sản quay lại từ tiền triệu chuyển dạ, mọi trạng thái tạm của tiền triệu và chuyển dạ đều hủy, thai đã vào khung chậu lùi về vị trí thấp của tử cung.

Khi điểm cuối của diên sản vượt 52 tuần (ngày thai hữu hiệu 364), mỗi lần kéo thì **tử cung mất trương lực** `base.uterineAtony` cộng 1 cấp (trong 52 tuần không hại tử cung), tới khi hết hồi phục hậu sản mới về không. Mỗi cấp làm giới hạn áp lực tử cung và ham muốn trong thai kỳ co 10% (thấp nhất co về 50, 100 của lúc không mang thai), giai đoạn chuyển dạ 1, 2 tiến chậm 10% (thấp nhất còn một nửa), số ngày hồi phục hậu sản thêm 10%. [Giới hạn khi mất trương lực](../../scripts/tools.js), [chuyển dạ](../../scripts/tools.js).

Trên sơ đồ tử cung, kỳ diên sản vẽ ở cổ tử cung một lớp bịt màu màng (giục sinh hoặc hết kỳ diên sản thì biến mất), tử cung mất trương lực vẽ vân mảnh xiên trên thành tử cung, cấp càng cao càng dày; cả hai đều không đổi màu thành tử cung, màu thành tử cung vẫn chỉ biểu thị áp lực tử cung.

## Sức khỏe thai nhi và cân nặng thai

Tiểu, đại tiện, đói, khát, buồn ngủ trong thai kỳ tăng theo khẩu vị của thai và nhịp trao đổi chất. Từ 1.8.1, phần tăng thêm trong thai kỳ của cực tính phái sinh là `(100 ÷ 48) × fluxPace × 0.3 × khẩu vị của thai × số giờ trôi qua × hệ số huyết mạch của thai`, trong đó khẩu vị của thai là `fetalEnergyDrain × bio.breedTolerance`. Phần tăng này cùng hướng với tích lũy ngày thường, cũng áp bội số áp lực tinh thần, tích nhanh, biến tốc nhu cầu, tích chậm và huyết mạch đào thải. Miễn trao đổi chất thì bỏ qua đoạn kết toán này. [Tích lũy và xử lý nhu cầu](character-systems.md#tích-lũy-và-xử-lý-nhu-cầu), [trao đổi chất thai kỳ](../../scripts/tools.js).

Huyết mạch của thai chỉ xét thai đã làm tổ, phán theo cùng ngưỡng lúc ra đời: trục di truyền vượt hẳn +75 mới lấy phái sinh phía mẹ, thấp hơn −75 mới lấy phái sinh phía cha; bên đó không có phái sinh hoặc chưa vượt vạch thì không tham gia. Thai đầu tiên cùng loại lớn với người mang thai cho ×1.2, mỗi thai thêm cộng 0.1, tối đa ×1.5; có khác loại thì cho ×1.3, cùng loại và khác loại cùng có thì lấy bội số lớn hơn, hướng cực tính như cũ. Trong thời gian huyết mạch đào thải còn nhanh thêm 10～40% theo mức đau 2～8, chỉ áp trong thời gian đào thải có hiệu lực. [Di truyền phái sinh](cycles-and-conception.md#chủng-tộc-và-di-truyền), [huyết mạch đào thải](../../scripts/derived_transform.js).

### Thang sức khỏe

Mỗi thai có một thanh sức khỏe thai nhi (từ 1.3.0 thay cho bể nuôi dưỡng về không mỗi tuần `fetus.nutrition`):

- **Giới hạn** luôn là 100, các thai như nhau. Chăm sóc, sự kiện, hồi quy tuần, thang chữ và quy đổi cân nặng thai vốn đều tính theo tỷ lệ, giới hạn khác nhau chỉ đổi con số hiển thị, nên không còn đổi theo thai.
- **Giá trị hiện tại** `health` lúc thụ tinh = 50 × (phẩm chất tinh trùng × phẩm chất trứng)^0.25 × biến dị bẩm sinh, kẹp trong 35～70. Phẩm chất tinh trùng lấy bản chụp ngay lúc xuất tinh, biến dị bẩm sinh là phân bố log chuẩn (độ lệch chuẩn 0.13, cắt ở ±3 độ lệch chuẩn). Noãn sinh và noãn thai sinh nhân thêm hệ số thời cơ thụ thai; hệ số thời cơ của nhau thai và cơ quan bất định hình thì vào hiệu suất cơ quan. Sau đó tăng giảm theo chăm sóc và sự kiện, kẹp trong 0～100, chênh lệch sức khỏe bẩm sinh nhạt dần theo hồi quy tuần. [Rút mẫu sức khỏe ban đầu](../../scripts/fetal_health.js), [thời cơ thụ thai và cơ quan](../../scripts/tools.js).
- Phân tách cùng trứng thì sao chép giá trị hiện tại (sau phân tách thì dần khác nhau do ngôi thai, phân chia nhu cầu và sự kiện chỉ ghi cho một thai), thể khảm lấy trung bình hai bên.
- Cân nặng thai ban đầu lấy giới tính, tỷ lệ thể hình mẹ - thai và phẩm chất trứng; khác biệt cân nặng trong thai kỳ còn chịu ảnh hưởng của sức khỏe và cung cấp của cơ quan. [Cân nặng thai lúc thụ thai](../../scripts/tools.js).

Thang chữ: khỏe mạnh (≥ 75%), ổn định (40%～75%), suy nhược (10%～40%), nguy cấp (≤ 10%). Mô hình theo dõi và tuyến chính chỉ thấy thang chữ, không thấy số; thẻ thai ở trang Theo dõi vẽ thanh sức khỏe, dừng chuột thì hiện trị số.

### Chăm sóc theo nhu cầu

Nhu cầu từ “cao” một lần giảm về “không” mới cho điểm; số mục nhu cầu tính điểm được của các chủng tộc khác nhau thì quy đổi về chuẩn sáu mục trước, rồi chia cho `1 + khẩu vị của thai` (từ 1.5.4; khẩu vị = `fetalEnergyDrain` × sức chịu tải hiện thời của mẹ, bằng tổng “phụ tải × đòi hỏi” của các thai rồi nhân bội số khuynh hướng về mẹ. Lượng tăng thêm của nhu cầu và số chia khi chăm sóc đều đọc khẩu vị). Nhu cầu lần đầu vào “bùng” thì trừ điểm; giữ ở “bùng” thì mỗi 24 giờ trừ thêm một lần, nhưng một lần đẩy thời gian tối đa tính 7 ngày (nhảy qua lâu nghĩa là sinh hoạt bình thường ngoài ống kính, muốn viết thành lơ là chăm sóc thì đẩy từng đoạn). Lần đồng bộ đầu chỉ lập mốc, tránh trừ ngược nhu cầu vốn đã bùng. Miễn trao đổi chất, không mang thai hoặc không có thai nhi thì không tính điểm. [Cộng điểm và trừ điểm](../../scripts/tools.js).

Khi đổi điểm thành sức khỏe, điểm cộng × 0.18, điểm trừ × 0.9, rồi nhân chỉnh theo tốc độ thai và phân bổ mẹ - thai. Trọng số chia cho từng thai là **tốc độ lớn của chính nó × trọng số phần chia của cơ quan dùng chung** (cơ quan dùng chung không phải noãn hoàng thì lấy phần chia × số thai cùng cơ quan, còn lại là 1). Vị trí cao thấp, trái phải và cân nặng thai không tham gia chia, phôi chờ làm tổ không được chia. Sau khi chia, điểm cộng nhân bội số cung cấp của cơ quan, điểm trừ chia cho bội số cung cấp, điểm trừ còn nhân hệ số chịu đựng. [Quy đổi và phân chia](../../scripts/tools.js).

### Chịu đựng: thể chất, phẩm chất tinh trùng, tộc của thai và nhân hình

Điểm trừ do lơ là và sự kiện tổn hại nhân thêm **hệ số chịu đựng** = thể chất của mẹ × độ kiên cường của thai, tổng kẹp trong 0.2～2.5, càng nhỏ càng chịu được; điểm cộng do chăm sóc thì không nhân, nên thai yếu hoặc phẩm chất kém chỉ cần chăm tốt thì vẫn nuôi lớn được. Độ kiên cường của thai = phẩm chất tinh trùng × tộc của thai × nhân hình. [Hệ số](../../scripts/fetal_health.js).

`bio.breedTolerance` của mẹ tham gia gánh nặng thai kỳ, phần giảm xác suất khó sinh do thể hình, và từ 1.7.1 dùng cho [hệ số chịu ngoại lực](#kết-toán-ba-tầng-của-ngoại-lực) của chấn thương bụng và lao lực. Sức chịu tải sinh sản của chủng tộc thai thì dùng cho độ kiên cường của thai. Cả hai đều ảnh hưởng tổn hại sức khỏe thai nhi do ngoại lực, phản ánh riêng sức chịu của mẹ và sức kháng của thai.

- Thể chất của mẹ xét cấp sinh lực (1～7, không phải sinh lực lúc đó): cấp 1 ×1.5, cấp 2 ×1.3, cấp 3 ×1.15, cấp 4 ×1, cấp 5 ×0.85, cấp 6 ×0.7, cấp 7 ×0.5.
- Phẩm chất tinh trùng xét bản chụp lúc thụ thai `fetus.spermQuality`: phẩm chất^−0.5, kẹp trong 0.5～1.5 (phẩm chất 4 ×0.5, phẩm chất 1 ×1, phẩm chất 0.25 ×1.5). Thai của mang thai hộ, đăng ký, bản lưu cũ không có bản chụp thì coi phẩm chất là 1. Thể khảm lấy trung bình, cùng trứng thì sao chép.
- Tộc của thai xét sức chịu tải sinh sản của chủng tộc và huyết mạch chính thai: sức chịu tải^−0.3, kẹp trong 0.6～1.4. Nhân hình đã quyết định thai theo ai (phát triển Hùng hạch lấy tộc cha, Thư hạch lấy tộc mẹ), lai lấy trung bình, nên Nhân tộc × Minotaur (trung bình 3) ×0.72, Nhân tộc × Tinh Linh (trung bình 0.67) ×1.13, Đại Thú tộc kẹp tới ×1.4.
- Nhân hình xét nhãn của thai: phát triển Hùng hạch (`androgenesis`, ví dụ nghiệt chủng mà Goblin, Cự Ma làm tộc khác thụ thai) ×0.75, khó phá hơn; phát triển Thư hạch (`gynogenesis`, ví dụ Nhân tộc thuần do Mộng Ma làm Nhân tộc thụ thai sinh ra) ×1.33, mong manh hơn; thai thể khảm có cả hai nhãn thì bù trừ, coi là ×1; còn lại ×1.
- Hệ số ≤ 0.6 thì mô hình theo dõi và tuyến chính thấy thai đó `resilience: 顽强` (kiên cường; có thể viết người mẹ mang bụng bầu vẫn bôn ba, ma hoàn và nghiệt chủng phá không được), ≥ 1.3 thì thấy `脆弱` (mong manh); bình thường thì không gửi. Trị số và bốn phần con chỉ có trong gợi ý khi dừng chuột ở thanh sức khỏe nhỏ của trang Theo dõi.
- Trong cơ chế cung cấp cũ, hoàn toàn không xử lý nhu cầu (mô phỏng mẹ Nhân tộc mang đơn thai Nhân tộc): cấp 7 × phẩm chất 4 (×0.25) không cạn đáy, dừng ở 25～30% trụ tới đủ tháng; cấp 7 × phẩm chất 1 (×0.5) khoảng tuần 10 sẩy thai; cấp 4 × phẩm chất 1 khoảng tuần 5; cấp 1 × phẩm chất 0.25 (×2.25) tuần 2 đã cạn đáy.
- Phần này chỉ quản sức khỏe có cạn đáy không, không chặn `bsAbortion`; muốn hoàn toàn phá không được thì dùng miễn sẩy thai.
- Chịu đựng là mức chịu giày vò tổng thể, không chia loại tổn hại. Thứ gì đó vô hại hoặc đặc biệt chí mạng với một chủng tộc (Ải Nhân uống rượu như thường, Ma tộc gặp nước thánh) thì mô hình dựa vào đặc tính chủng tộc và thiết lập thế giới mà quyết định có ghi không, ghi nặng cỡ nào: giải thích của `bsFetalEvent` yêu cầu nó đừng phán theo thường thức loài người, chất độc, thuốc, bệnh truyền qua mẹ sang thai thì phải xét chủng tộc của cả mẹ lẫn thai.

### Gánh nặng di chuyển thai kỳ

Prompt theo dõi và tuyến chính dùng `pregnant.burden` mô tả đi lại, đứng dậy, làm việc hoặc vận động mạnh vất vả cỡ nào. Đây là chữ chỉ đọc, do `describePregnancyBurden` phân cấp `pregnant.fetalEnergyDrain` ở hậu trường mà ra. Hậu trường tính theo [công thức gánh nặng thai nhi](#gánh-nặng-thai-nhi), gồm bội số phần của chủng tộc, mức sàn phụ tải của phần đã lớn, và phần giảm sức chịu tải khi vượt số lứa bình thường. [Kết toán phụ tải](../../scripts/tools.js), [phân cấp gánh nặng](../../scripts/maternal_body.js).

| `fetalEnergyDrain` | Chữ gợi ý |
|---|---|
| < 0.25 | Gần như không trở ngại, hành động như thường |
| ≥ 0.25 và < 0.5 | Hơi có gánh nặng: đứng lâu đi lâu dễ mệt, cúi người bất tiện |
| ≥ 0.5 và < 0.8 | Gánh nặng rõ: động tác chậm lại, dễ thở dốc, thường phải chống eo nghỉ |
| ≥ 0.8 và < 1.6 | Nặng nề: bước đi lặc lè, đứng dậy vất vả, vận động mạnh lực bất tòng tâm |
| ≥ 1.6 | Cực kỳ nặng nề: hành động bị hạn chế nhiều, phần lớn cần người dìu hoặc nằm giường |

Khi độ lớn bụng bầu ≥ 6 mà `fetalEnergyDrain` thấp hơn giới hạn trên của “hơi có gánh nặng” (hiện là 0.5), chữ sẽ nói trước “bụng tuy to, cơ thể vẫn gánh nổi”. Từ giai đoạn tiền phôi tới chuyển dạ, chỉ cần còn thai đã làm tổ thì dù chưa lộ bụng cũng cung cấp gánh nặng di chuyển. Tuyến chính viết hành động theo gánh nặng, sinh lực, đau đớn và triệu chứng, không được chỉ vì mang thai mà cho là phải dìu hay nằm liệt giường. Độ giấu bụng và độ rộng của đồ bầu mô tả độ dư của quần áo với bụng bầu, sinh lực phản ánh thể lực lúc đó trong truyện, cấp sinh lực đại diện thể chất lâu dài; việc phân cấp và trình bày chữ gánh nặng không sửa các trị số này. [Bản chiếu prompt](../../scripts/tracker.js), [độ vừa trong thai kỳ](wardrobe-and-skills.md#độ-vừa-vặn-khi-mang-thai).

Kết quả của mẫu hiệu chuẩn Nhân tộc đại thể không đổi. Đơn thai ở ngày thai hữu hiệu 120, 180 khoảng 0.41, 0.74, đủ tháng khoảng 0.90～0.93, song thai đủ tháng khoảng 1.88～1.93. Mẫu đơn thai đủ tháng có sức chịu tải 5 khoảng 0.18. Ghi chép thay đổi 1.7.1 còn liệt kê trị số đủ tháng của các tộc dưới đây. [Ghi chép thay đổi 1.7.1](../../Changelog.md#v171), [kiểm thử gánh nặng](../../tests/fetal_health.test.mjs).

| Mẫu đủ tháng | `fetalEnergyDrain` |
|---|---|
| Xúc Tu Quái, Bảo Tương Quái, Khuẩn Độc tộc, mỗi tộc mang số lứa bình thường | Khoảng 1.2～1.4 |
| Tây Phương Long, 2 thai | Khoảng 0.70 |
| Điểu tộc, 2 thai | Khoảng 1.31 |

Trên đây là giá trị hiệu chuẩn, ngưỡng phân cấp lấy `PREGNANCY_BURDEN_TIERS` làm chuẩn. [Hằng số phân cấp](../../scripts/maternal_body.js).

### Bảo hộ thai nhi (gian lận của tinh phương)

Khi tinh phương bật “Bảo hộ thai nhi” (`fetalGuard`, chuyển ở thẻ công cụ gỡ lỗi của tinh phương này trong trang Biến, xem [đăng ký tinh phương](registration.md)), trong lúc tinh phương này có mặt, người mẹ cũng có mặt, thai có cha gồm người đó cứ qua một giờ thì hồi 2% giới hạn, tới một nửa (ổn định) thì dừng; cao hơn một nửa thì không động, nên chỉ giữ mạng, không nuôi ra thai khổng lồ. Nguồn cha của thai thể khảm có một người có mặt là tính; thai của người khác trong cùng thân mẹ không bị ảnh hưởng. Futanari thì xét chính noãn phương đó có mặt không. Việc hồi diễn ra trước kết toán tuần của mỗi lần đẩy thời gian, thai đang cảnh báo cạn đáy chỉ cần trụ qua đoạn này là lần kết toán sau gỡ cảnh báo. Tổn hại và lơ là vẫn trừ, sự kiện vẫn ghi. [Hồi phục](../../scripts/fetal_health.js), [ai đang bảo hộ](../../scripts/sires.js).

Góc nhìn theo dõi thì thai đó mang `guarded: 父方某某在场庇护` (người cha X có mặt che chở), prompt yêu cầu mô hình vẫn ghi tổn hại như thường, có thể viết thai ở cạnh cha thì đặc biệt yên ổn, bị thương xong nhanh dịu lại; gợi ý khi dừng chuột ở thanh sức khỏe nhỏ của trang Theo dõi cũng ghi rõ đang được bảo hộ.

### Chăm sóc trước sinh

Việc dưỡng thai hằng ngày ngoài ống kính: ăn uống, sinh hoạt, nghỉ dưỡng, khám thai. Từ 1.7.6 mô hình dùng `target=policy` của `bsReproductiveCare` đặt phương châm, thái độ thay đổi (quyết định giữ hay không giữ, được chăm sóc hay bị ép buộc) thì đặt lại, `reset` thì bỏ đi; cách cũ `cognition` kèm `prenatalCare` vẫn nhận. Phương châm tách khỏi việc nhân vật có biết mình mang thai không: đặt phương châm không sửa nhận thức, sửa nhận thức cũng không đè phương châm. Ghi ở `pregnant.prenatalCare`, đi theo lần mang thai này, hết thai kỳ thì xóa; trong thai giả cũng đặt được, nhưng không có thai nhi, không sinh sự kiện thai nhi, sau này mang thai thật mới có hiệu lực. **Không đặt thì suy theo nhận thức của nhân vật**: [nghi ngờ hoặc tin](reproductive-tracking.md#nhận-thức-hiện-tại-176) mình mang thai thì coi là “bình thường”, còn lại coi là “chưa nhận ra”, sống như mọi ngày, không chăm sóc riêng. [Sáu mức](../../scripts/fetal_health.js), [cách đặt](../../scripts/reproductive.js).

Từ 1.6.2, mức đổi sang quản tần suất và hướng của **sự kiện thai nhi ngoài ống kính**, hồi quy tuần luôn kéo về 50; khác biệt giữa các mức hoàn toàn do sự kiện mang lại (trước 1.6.1 là sửa mục tiêu hồi quy tuần).

| Mức | Trung bình mấy việc mỗi tuần thai | Hướng | Cân nặng thai đủ tháng của đơn thai Nhân tộc chỉ dựa vào chăm sóc (mô phỏng hiệu chuẩn 1.7.1) |
|---|---|---|---|
| `devoted` Tận tâm an thai | 1.9 | Toàn bộ có lợi | 1.34 |
| `attentive` Chu đáo | 0.8 | 85% có lợi | 1.10 |
| `normal` Bình thường | 0.5 | Mỗi bên một nửa | 0.99 |
| `unaware` Chưa nhận ra (khi không đặt) | 0.42 | 85% bất lợi | 0.92 |
| `neglect` Bỏ bê | 0.9 | Toàn bộ bất lợi | 0.78 |
| `abusive` Hành hạ thai | 1.26 | Toàn bộ bất lợi, 30% tới significant | 0.59 |

- **Cách rút**: mỗi tuần thai (đi cùng kết toán tuần, trước khi kết toán) dùng hạt giống nhân vật × thai này × tuần thai rút số việc theo Poisson, rồi rút hướng và loại của từng việc; cắt lần đẩy thế nào cũng như nhau. Có lợi là `rest` nghỉ dưỡng, `other_care` tẩm bổ; bất lợi là `overexertion` lao lực, `substance` ăn uống thứ không nên, `other_harm` sinh hoạt. Không dùng `treatment`, `medicine`, `blessing`, `trauma`, `illness`, `curse`: đó là việc lớn chỉ truyện mới có.
- **Kết toán**: mỗi việc theo `slight` (hành hạ thai thì một phần `significant`) tác dụng lên mọi thai đã làm tổ; bất lợi thì vẫn nhân độ nhạy của chủng tộc (xét tuần đó rơi vào giai đoạn thai kỳ nào) và chịu đựng, nên chủng tộc phi sinh vật gặp `substance` thì tự miễn. Không chịu giới hạn mỗi ngày, giảm dần 7 ngày và “cùng loại một ngày một lần”, cũng không chiếm suất của sự kiện trong truyện. Khi nhân vật không có mặt thì không kết toán tuần, cũng không rút.
- **Ghi vào đống sự kiện**: sự kiện của một lần đẩy gộp thành một mục (`origin: "routine"`), trước hết viết “(ngoài ống kính 21 ngày, chờ viết bù) lao lực 2, sinh hoạt 1”. `pregnant.pendingOffscreen` của dữ liệu theo dõi liệt kê mục chờ viết bù (số hiệu, khoảng thời gian, có lợi hay bất lợi, số lần từng loại, nhân vật có biết mang thai không), mô hình theo dõi dùng `bsFetalEvent` cho `routineId` để bù một câu nội dung: theo hoàn cảnh của nhân vật mà viết quãng này có thể đã làm gì, chưa nhận ra thì viết hành động thường ngày khi không hay biết; hệ thống chỉ lấy `content`, trị số đã kết toán từ trước, `kind`, `change` mô hình điền thì không dùng, cũng không phủ quyết được. Sau lượt này thêm hai lượt nữa không bù thì đổi thành “(ngoài ống kính) sinh hoạt hằng ngày lên xuống”. Tuyến chính vốn không thấy đống sự kiện.
- Công cụ hiệu chuẩn: `node tools/calibrate-prenatal-care.mjs [số ngày mỗi lần đẩy] [số hạt giống]`.

Tác dụng riêng của hồi quy tuần (khi tắt sự kiện) thì cả sáu mức đều hội tụ ở 50, không cạn đáy; sự kiện làm sức khỏe thai lên xuống quanh 50, hành hạ thai trung bình rơi quanh 20, thêm sự kiện tổn hại trong ống kính hoặc nhu cầu kéo tới bùng thì mới gián đoạn; nhân vật không có mặt thì không kết toán tuần, không phán cạn đáy. Cân nặng thai đủ tháng của tận tâm an thai trung bình khoảng 1.34, rơi vào mức “hơi lớn”, thấp hơn ngưỡng thai to 1.5. [Hiệu chuẩn chăm sóc 1.7.1](../../Changelog.md#v171). Chăm sóc theo nhu cầu, sự kiện thai nhi, bảo hộ vẫn chồng lên trên; mục tiêu còn lệch ±8 theo phân bổ mẹ - thai (xem [phân bổ mẹ - thai](#phân-bổ-mẹ---thai-và-cơ-thể-thai-kỳ)). Góc nhìn theo dõi khi có thai đã làm tổ thì luôn mang chữ `pregnant.prenatalCare`, gợi ý khi dừng chuột ở thanh sức khỏe nhỏ của trang Theo dõi ghi rõ mức, có phải mặc định không, phân bổ và mục tiêu thực tế. Thai kỳ đang diễn ra của bản lưu cũ mà chưa đặt thì ở v15 bù thành bình thường, giữ hành vi của 1.3.0.

### Kết toán tuần

Kết toán theo **tuần thai**: ngày thai hữu hiệu cứ vượt một bội số của 7 thì kết toán một lần, một lần đẩy vượt mấy cái thì kết toán mấy lần, mọi chủng tộc dùng cùng một thước (Quái Điểu loại tốc độ thai 10 thì một ngày lịch khoảng 1.4 lần, rồng tốc độ thai 0.25 thì khoảng 4 tuần lịch một lần). Đã kết toán tới tuần thai thứ mấy ghi ở `pregnant.healthSettledWeek`; nhân vật không có mặt thì chỉ đẩy tiến độ này, không kết toán. Mỗi thai đã làm tổ lần lượt:

1. Quy đổi cân nặng thai: `delta = clamp((health ÷ 100 − 0.5) × độ dốc + ln(bội số cung cấp) × 0.018, −0.03, 0.03)`, `weight = clamp(weight × exp(delta), 0.33, 3)`. Sức khỏe cao hơn một nửa thì độ dốc là 0.034, còn lại là 0.06. Sức khỏe đúng một nửa thì vẫn chỉnh cân nặng thai theo cung cấp của cơ quan.
2. Kiểm tra cạn đáy (mục sau).
3. Hồi quy tuần: giá trị hiện tại kéo về 50 (từ 1.6.2 cả sáu mức đều là 50, xem mục trên; còn lệch ±8 theo α phân bổ mẹ - thai, kẹp trong 10～90) hai phần mười, `health += (mục tiêu − health) × 0.2`. Không ai chăm cũng không ai lơ là thì hội tụ về mục tiêu, nên nhảy một lần ba tháng rồi quay lại, thai được chăm sóc bình thường là ổn định, không chết đói.

[Kết toán tuần](../../scripts/fetal_health.js), [điểm kết toán](../../scripts/tools.js).

Phần của thai trong thuốc tăng cân hoặc giảm cân được nhân riêng vào cân nặng của từng thai đã làm tổ ở cuối lần đẩy thời gian, sức khỏe thai nhi vẫn do cơ chế sức khỏe kết toán. Thay đổi cân nặng thai do thuốc phản ánh vào bụng bầu, gánh nặng thai nhi, cường độ thai máy, rủi ro khó sinh và tỷ lệ cân nặng trong ghi chép sinh. [Phân bổ mẹ - thai của thuốc cân nặng](character-systems.md#vóc-dáng-và-thuốc-cân-nặng), [cân nặng thai và kết toán khi sinh](../../scripts/tools.js).

### Cạn đáy

Khi kết toán tuần mà sức khỏe ≤ 10 thì cảnh báo trước: thẻ thai ghi “đang cảnh báo nguy cấp”, nhắc nhở theo dõi ghi rõ lần kết toán tuần sau vẫn chưa khá lên thì sẽ gián đoạn, hồi lên thì gỡ cảnh báo. Sau cảnh báo phải qua đủ 1 ngày lịch (khoảng đệm cứu chữa, ghi ở `healthWarnedAt`, tính theo số ngày lịch của thai kỳ), lần kết toán sau đó vẫn cạn đáy mới gián đoạn; Nhân tộc một tuần thai là 7 ngày, chủng tộc thai nhanh mới dùng tới khoảng đệm này. Kết quả gián đoạn xem dưới đây ([gián đoạn do cạn đáy](../../scripts/tools.js)):

- Tiền phôi kỳ, thai kỳ đầu, thai kỳ giữa: đơn thai (hoặc mọi thai đều cạn đáy) thì sẩy thai (vào hồi phục hậu sản, kinh nghiệm sẩy thai +1; tiền phôi kỳ thì không vào hồi phục hậu sản, bắt đầu thẳng vòng mới từ ngày 0 của kỳ kinh nguyệt, lần ra máu đó coi như kinh tới muộn; từ 1.5.3 khủng hoảng áp lực tử cung ở hai kỳ này cũng là trừ sức khỏe, đi theo đường này); đa thai thì chỉ thai cạn đáy ngừng phát triển, bị thân mẹ hấp thu, cùng với thai trong thai ở trong nó. Khi thai mà nhân vật chưa biết bị hấp thu, gợi ý chỉ viết bụng dưới đau âm ỉ, ra ít máu, không lộ số thai.
- Thai kỳ cuối, lâm bồn kỳ, quá hạn: sinh non, vào tiền triệu chuyển dạ.
- Miễn sẩy thai, kỳ diên sản, thời kỳ hồi quy, trong tiền triệu và chuyển dạ: không gián đoạn, sức khỏe dừng ở 1%.

Sự kiện thai nhi trừ sức khỏe tới cạn đáy cũng đi quy trình này, không sẩy ngay tại chỗ. Noãn thai sinh đã nở trong tử cung còn có khoảng đệm của [khủng hoảng anh em tương tàn](#khủng-hoảng-anh-em-tương-tàn).

### Sự kiện thai nhi

`bsFetalEvent` mỗi lần ghi một việc ảnh hưởng thai nhi (từ 1.3.0 thay công cụ tương tác mẹ - thai). [Phần cài đặt công cụ](../../scripts/tools.js).

| Loại | kind | Tác dụng |
|---|---|---|
| Thân hòa | `bonding` mẹ thai gần gũi: người mẹ xoa bụng, ngân nga, trò chuyện, thai giáo, thai đáp lại hoặc yên xuống | Độ thân thiết tăng |
| Thân hòa | `estrangement` mẹ thai xa cách: người mẹ bài xích, chán ghét, từ chối thai này, thai bài xích mẹ hoặc bất an cựa quậy | Độ thân thiết giảm |
| Tổn hại | `substance` chất có hại, `trauma` chấn thương bụng, `overexertion` lao lực, `illness` sinh bệnh, `curse` nguyền rủa, `other_harm` khác | Sức khỏe giảm |
| Chăm sóc | `medicine` thuốc an thai hoặc đồ bổ, `treatment` điều trị trực tiếp (tên cũ `checkup`, chỉ kiểm tra thì không tính), `rest` nghỉ dưỡng đầy đủ, `blessing` chúc phúc hoặc phép trị liệu, `other_care` khác | Sức khỏe tăng, không vượt giới hạn |

- **Trị số**: sức khỏe nhẹ 3, rõ 8, nặng 18 (nặng một lần khoảng bằng lơ là chăm sóc một tuần); thân hòa nhẹ 0.5, rõ 1, nặng 2, kỳ diên sản gấp đôi, phạm vi -50～50. Cả bốn loại chỉ xét mức độ của `change`, hướng do kind quyết định, giống sức khỏe; không có ngẫu nhiên. Người mẹ rối bời, dỗ không được thì mô hình theo truyện mà ghi xa cách hoặc không ghi.
- **Chịu đựng**: tổn hại nhân thêm hệ số chịu đựng ở mục trên.
- **Độ nhạy theo thai kỳ**: chất có hại, sinh bệnh, nguyền rủa ở tiền phôi kỳ là **hoặc mất hết hoặc không sao**: mỗi thai gieo một lần, nhẹ 10%, rõ 35%, nặng 70% (nhân thêm hệ số chịu đựng của thai này và phần giảm nửa của thai trong thai, tối đa 95%) thì ngừng phát triển, giao cho phần cạn đáy sức khỏe kết toán ngay (đa thai thì hấp thu, đơn thai thì sẩy, miễn sẩy thai chặn được); thai sống sót thì hoàn toàn không trừ sức khỏe. Thai kỳ đầu ×1.5, thai kỳ giữa ×1, từ thai kỳ cuối ×0.7. Chấn thương, lao lực dùng kết toán ngoại lực bên dưới. Thai trong thai nằm trong thân vật chủ thì sự kiện sức khỏe ×0.5.
- **Đối tượng**: `fetusIndex` tính từ 0 theo thứ tự thai nhìn thấy được; lược thì tổn hại và chăm sóc tác dụng lên mọi thai đã làm tổ (mỗi thai nhận trọn thay đổi, gồm cả thai mà nhân vật chưa biết), thân hòa tác dụng lên một thai ngẫu nhiên. Phôi chưa làm tổ không bị ảnh hưởng. Nhân vật không biết mình mang thai cũng vẫn kết toán.
- **Chống lặp**: ghi sổ theo ngày truyện. Cùng ngày, cùng thai, cùng kind chỉ kết toán một lần, lần thứ hai vẫn ghi vào đống sự kiện nhưng không có hiệu quả; thân hòa và chăm sóc trong 7 ngày gần nhất, lần thứ n của cùng kind × 1/(1+n); mỗi thai mỗi ngày thân hòa tối đa ±2 (kỳ diên sản ±4), chăm sóc tối đa +10; tổn hại không giảm dần. Theo dõi lại cùng một tin nhắn thì chỉ ghi một lần.
- **Không kết toán trùng** (1.7.6): cùng một việc đã được hiệu lực thuốc hoặc sửa cơ quan kết toán trong ngày thì không cộng sức khỏe lần nữa.
- **Khuynh hướng chuyển noãn** (1.7.6): `eggTransition` (tên cũ `shell`) chỉ ảnh hưởng thai thuộc dạng thai chuyển noãn sinh chưa quyết định, không cộng trừ sức khỏe.
- Công dụng khác của thân hòa không đổi: khi luyện kỹ năng thì theo thân hòa truyền kinh nghiệm vào thiên phú của thai, lực kéo phía mẹ của di truyền phái sinh, khi sinh thì ghi thành `birthAffinity` của con; đưa vào thúc đẩy lên thì vẫn giảm thân hòa.

### Xử trí sinh sản

Khi truyện tác động thẳng lên cơ quan thì dùng `bsReproductiveCare` (1.7.6). Sức khỏe, chấn thương, lao lực và chăm sóc của cả thai vẫn dùng `bsFetalEvent`, hiệu lực thuốc kéo dài dùng `bsReproductiveIntervention`. [Kết toán](../../scripts/tools.js).

| Đối tượng | Thao tác | Nhẹ / rõ / nặng |
|---|---|---|
| Nhau thai, nhân cộng sinh, vỏ trứng | Tổn hại, sửa chữa | Độ nguyên vẹn 3 / 8 / 15 điểm phần trăm; tổn thương nhân thì chia cho bội số ổn định của nhân cộng sinh, sửa chữa thì không chia |
| Màng ối | Chỉ sửa được, đã vỡ thì không được | 5 / 10 / 15 điểm |
| Độ khép cổ tử cung | Chỉ sửa được | 5 / 10 / 15 điểm; giới hạn trước đủ tháng 100, lâm bồn kỳ 60, quá hạn 40, kỳ diên sản 100, tiền triệu và chuyển dạ thì ngừng dùng, đã vượt giới hạn thì không trừ |
| Nước ối | Tăng, giảm | 10% / 25% / 50% lượng bình thường của bể đó |
| Sa tử cung, sa hậu môn (từ 1.8.1) | Ba loại nặng thêm, đặt lại, nâng đỡ, sửa chữa | `strain_slight/significant/severe` cộng 0.25 / 0.6 / 1.2, rồi nhân hệ số dễ sa của từng thứ |

- Cùng một cơ quan, túi ối hoặc trứng thì mỗi ngày truyện mỗi hướng chỉ kết toán một lần; cùng ngày có thể bị thương trước rồi chữa sau. Hao mòn bị động, tái sinh tự nhiên và hiệu lực thuốc không chiếm số lần. Cùng một chấn thương đã làm tổn thương cơ quan thì không trừ lần thứ hai.
- Nhau thai có độ nguyên vẹn về không vẫn sửa được. Sửa vỏ không bù noãn hoàng, màng trong hay độ chín; vỏ đã mất (trước ngày 196) thì không bù lại được.
- Sa tử cung của `bsRecordExperience` và việc tăng giảm nước ối của `bsFetalEvent` không còn liệt kê cho mô hình, lời gọi cũ vẫn được chuyển tới cùng một chỗ kết toán, loại trùng thông nhau.

Từ 1.8.1, nhân vật có hậu môn độc lập dùng `base.analProlapse` ghi sa hậu môn (0～4, phần nguyên là số độ), `base.analFissureUntil` ghi phút truyện mà nứt hậu môn lành. Độ I có cảm giác trĩu tụt trong hậu môn, độ II khi rặn thì lòi ra rồi tự rút vào, độ III phải đẩy vào, độ IV không đẩy vào thẳng được. Trĩ dùng cùng thang độ này. Lỗ huyệt và sinh qua hậu môn dùng chung lỗ mở của đường sinh, chỉ kết toán `base.prolapse`, dữ liệu sa hậu môn lưu sẵn thì giữ lại.

- **Nặng thêm và hồi phục**: khi có táo bón thai kỳ, mỗi ngày cộng `0.45 × mức táo bón (0～0.9)`, rồi nhân hệ số dễ sa, chỉ riêng táo bón thì nhiều nhất tới 2.9, trong lúc đó không hồi phục. Khi dùng chung lỗ mở, táo bón cộng nửa lượng nền vào sa tử cung, lấy phần còn cách 2.9 làm giới hạn cho lượng tăng này, kết toán gộp với phần nặng thêm do rặn. Không táo bón thì mỗi ngày hồi phục `0.15 ÷ hệ số hồi phục`, từ thai kỳ cuối tới giai đoạn chuyển dạ 2 chỉ còn một phần tư; từ độ III phải được đỡ mới hồi phục. Táo bón và tiêu chảy đều làm nứt hậu môn tạm ngừng lành.
- **Dễ sa và xử trí**: mỗi lần sinh tự nhiên làm hệ số dễ sa cộng 10%, nhiều nhất ×2; trong lúc nâng đỡ thì nặng thêm giảm nửa, hồi phục gấp đôi. Hậu môn độc lập dùng `bsReproductiveCare target=analProlapse`, dùng chung lỗ mở thì chuyển vào `prolapse`. Độ III `reduce` đẩy về 2.5, độ IV phải `support` trước đợi hết sưng, hoặc dùng `repair`. Nâng đỡ mặc định 14 ngày, cho được `hours`; sửa chữa thì xóa sa hậu môn, nứt hậu môn và nâng đỡ, sau đó nghỉ dưỡng 14 ngày, trong lúc đó hệ số dễ sa ×2. [Sa hậu môn và nứt hậu môn](../../scripts/anal_prolapse.js).

### Kết toán ba tầng của ngoại lực

| Tầng | Chấn thương `trauma` và lao lực `overexertion` |
|---|---|
| Sức chịu của mẹ | Tính hệ số chịu theo `bio.breedTolerance` hiện thời `max(0.2, 1 ÷ max(1, bio.breedTolerance))`. Sức chịu tải từ 1 trở xuống giữ giá trị gốc, 2 thì giảm nửa, từ 5 còn hai phần mười. Sự kiện có thay đổi sức khỏe thực tế thì giá trị nền áp lực tử cung theo mức độ là +3 / +8 / +15, nhân hệ số chịu rồi cả tử cung cộng một lần. |
| Cơ quan nuôi dưỡng | Sự kiện gây thay đổi sức khỏe sẽ trừ `integrity` của nhau thai và cơ quan bất định hình đang hoạt động, chấn thương theo nhẹ / rõ / nặng lấy 0.01 / 0.04 / 0.12, lao lực lấy một nửa, rồi nhân độ nhạy ngoại lực theo thai kỳ và hệ số chịu. Cùng một việc thì cơ quan dùng chung chỉ trừ một lần, thai trong tính vào cơ quan của vật chủ. |
| Sức khỏe thai nhi | Tổn hại sức khỏe nhân độ nhạy ngoại lực theo thai kỳ, hệ số chịu của mẹ và hệ số chịu đựng nêu trên. Thai còn nằm trong vật chủ thì tổn hại sức khỏe giảm thêm một nửa. |

Độ nhạy ngoại lực theo thai kỳ ở tiền phôi kỳ và thai kỳ đầu là 0.7, thai kỳ giữa là 1, từ thai kỳ cuối (gồm chuyển dạ) là 1.3, dùng cho tổn hại cơ quan và sức khỏe thai nhi. Áp lực tử cung kết toán theo giá trị nền trong bảng và hệ số chịu. Sự kiện lặp của cùng thai, cùng ngày, cùng loại vẫn chịu giới hạn chống lặp. Lao lực hằng ngày ngoài ống kính cũng chiết giảm tổn hại sức khỏe thai nhi bằng hệ số chịu, độ nguyên vẹn của cơ quan và áp lực tử cung giữ nguyên. [Hệ số ngoại lực và lượng trừ cơ bản](../../scripts/fetal_health.js), [kết toán sự kiện trong truyện và ngoài ống kính](../../scripts/tools.js).

### Đống sự kiện

Mỗi `bsFetalEvent` đều ghi vào `pregnant.fetalEvents` (thời gian, kind, mức độ, số hiệu thai là đối tượng, bạch miêu, hiệu quả thực tế của từng thai, đã kết toán chưa, có ghim không). Thai ghi bằng `embryoId`, đổi chỗ, hấp thu rồi vẫn khớp được. Khi cơ quan thực sự bị tổn thương, ghi chép có thêm `organs`, lấy ID cơ quan làm khóa lưu thay đổi thực tế của độ nguyên vẹn (phần trừ ghi số âm), thông báo thêm “cơ quan nuôi dưỡng bị tổn thương”.

- **Gộp theo lô**: mục nằm ngoài cửa sổ gửi (không trong 5 mục gần nhất, không ghim, quá 7 ngày) tích đủ 10 mục (trước 1.8.3 là 5 mục) thì xếp cả lô vào chỉnh lý, viết yếu điểm một lần. Nguyên văn chưa viết thành yếu điểm thì lượt nào cũng gửi. [Nén](../../scripts/fetal_health.js).
- **Giới hạn lưu**: mỗi thai kỳ mặc định 30 mục; vượt thì mục cũ nhất, không ghim gộp vào một bản tóm tắt `fetalEventSummary` (số lần từng kind, ngày đầu cuối, số lần tổn hại và chăm sóc của từng thai). Sự kiện trong 7 ngày gần đây không gộp: chống lặp (cùng ngày một lần, giảm dần 7 ngày, giới hạn mỗi ngày) phải xem ghi chép gốc, ghi quá dày thì tạm vượt giới hạn, qua 7 ngày mới gộp.
- **Chỉnh lý yếu điểm**: mục gộp vào tóm tắt thì xếp vào `pending` trước, đầy 40 mục thì mục sau để lại trong đống gốc, tạm vượt giới hạn lưu được, không bỏ đi. Theo dõi xong, trước khi ghi bản chụp tầng, nhân vật có `pending` thì gửi riêng một yêu cầu, viết lại chúng cùng yếu điểm cũ thành yếu điểm mới `notes` (không quá 300 chữ), giữ lại sự thật còn hiệu lực: kết luận khám và lời dặn của thầy thuốc, chúc phúc hoặc nguyền rủa đang kéo dài, thương bệnh chưa khỏi, thai nào yếu hơn, mấy lần tổn hại nặng nhất. Chỉ khi lượt này thực sự có mục gộp vào tóm tắt mới có thêm yêu cầu này; thất bại, quá giờ hoặc phản hồi hết hạn thì `pending` để lại, lượt theo dõi sau gửi tiếp. [Yêu cầu chỉnh lý](../../scripts/record_notes.js), [quy tắc chỉnh lý](../../scripts/prompts/rules.js).
- **Ghim**: mục `pin=true` thì lượt nào cũng gửi; ghim mặc định tối đa 5 mục, vượt thì giữ mục mới nhất.
- **Cửa sổ gửi mô hình theo dõi**: mọi nguyên văn chưa viết thành yếu điểm, mục ghim, một dòng tóm tắt sự kiện đã chỉnh lý (số lần và ngày, rồi nối “yếu điểm: …”), các kind đã kết toán hôm nay. Mô hình tuyến chính không nhận đống sự kiện, chỉ thấy thang chữ sức khỏe của từng thai.
- Số mục đều chỉnh ở “Chuẩn thế giới sinh sản” của Bách khoa, gắn thẻ được (xem [chuẩn thế giới](settings-and-encyclopedia.md#chuẩn-thế-giới-và-danh-lục-prompt)); số mục của cửa sổ quyết định mục nào bắt đầu vào chỉnh lý, hiệu quả và chống lặp vẫn tính theo ghi chép đầy đủ. Giảm giới hạn lưu thì đợi lần ghi sau mới nén.
- Trang Thai kỳ của trang Theo dõi vẽ đống sự kiện thành trục thời gian, mục bị chống lặp chặn thì tô xám.
- **Hết thai kỳ** (sinh, sẩy thai, chấm dứt) thì xóa đống sự kiện. Con sinh ra chỉ giữ tóm tắt `prenatalSummary`: số lần bị tổn hại và được chăm sóc, việc nặng nhất (kind và bạch miêu), tỷ lệ sức khỏe lúc sinh, phần đã nén cũng tính vào; hiển thị ở chi tiết gia phả và nguồn con cái của trang Đăng ký. Tóm tắt chỉ là ghi chép, không ảnh hưởng bản thân đứa con.

## Phân bổ mẹ - thai và cơ thể thai kỳ

Từ 1.3.1, “dưỡng chất của thai này nghiêng về ai” nối cùng lúc vào sức khỏe thai nhi và vóc dáng người mẹ. Thiết kế xem `plan/done/MATERNAL_FETAL_ALLOCATION_PLAN.md` §0; hàm thuần ở [maternal_body.js](../../scripts/maternal_body.js).

### Khuynh hướng về mẹ và α của thai này

- **Khuynh hướng về mẹ** `base.allocationBias`: −1 thiên dưỡng mẫu～+1 thiên dưỡng thai, thể chất cá nhân. Khi đăng ký thì điền theo thẻ nhân vật (“hễ mang thai là phát phì” về phía âm, “bị thai vắt kiệt, chỉ to bụng” về phía dương), không viết thì rút N(0, 0.3).
- **Đòi hỏi mỗi thai** (không lưu): `min(2, 1 + 0.25 × |log₂(sức chịu tải của tộc mẹ ÷ sức chịu tải của tộc thai)|)`, rồi nhân nhân hình (Hùng hạch 1.25, Thư hạch 0.8, thể khảm có cả hai thì coi là 1). Cả hai bên đều đọc bảng chủng tộc (lai thì lấy trọng số huyết mạch); khi tính đòi hỏi thì dùng giá trị chuẩn của bảng chủng tộc; phần giảm `bio.breedTolerance` do vượt số lứa bình thường thì dùng cho sức mang của mẹ.
- **α của thai này** (không lưu) = `clamp(khuynh hướng về mẹ + 0.5 × (đòi hỏi trung bình − 1), −1, 1)`, trung bình lấy trọng số theo phần của kiểu sinh trưởng × cân nặng thai. Thang chữ: |α| < 0.2 cân bằng, 0.2～0.6 thiên dưỡng mẫu / thiên dưỡng thai, ≥ 0.6 cực độ. Góc nhìn theo dõi khi có thai đã làm tổ thì mang chữ `pregnant.allocation`.

| Điểm tác dụng | Công thức | α = −1 | 0 | +1 |
|---|---|---|---|---|
| Gánh nặng thai nhi (`fetalEnergyDrain`) | Cộng [gánh nặng](#gánh-nặng-thai-nhi) các thai đã tính đòi hỏi và sức chịu tải, rồi nhân (1 + 0.25 × khuynh hướng về mẹ) | ×0.75 | ×1 | ×1.25 |
| Điểm cộng chăm sóc cho thai | × (1 + 0.4α) | ×0.6 | ×1 | ×1.4 |
| Điểm trừ do bùng cho thai | × (1 − 0.4α), thiên dưỡng thai thì mẹ gánh trước | ×1.4 | ×1 | ×0.6 |
| Mục tiêu hồi quy tuần | Mục tiêu chăm sóc + 8α | −8 | ±0 | +8 |

Cùng tộc, đòi hỏi mỗi thai là 1, khuynh hướng về mẹ là 0 thì bội số khuynh hướng của gánh nặng thai nhi là 1, α của thai này là 0. Trong hiệu chuẩn bản cũ của đơn thai Nhân tộc chỉ dựa vào chăm sóc bình thường, thiên dưỡng mẫu đủ tháng khoảng 0.86, thiên dưỡng thai khoảng 1.17.

### Vóc dáng

| Trường | Phạm vi | Mặc định khi đăng ký |
|---|---|---|
| `base.physique` khung cơ sở của vóc dáng | `male` / `female`, không liên quan thân phận sinh sản (1.8.3) | Hồ sơ noãn phương cũ là `female` |
| `base.frame` khung xương | 0–100 (1.8.3) | 50 |
| `base.muscle` lượng cơ | 0–100 (1.8.3) | 50 |
| `base.build` tỷ lệ thể trọng | 0–100 (50 cân đối) | 50 |
| `base.bust` độ đầy đặn của ngực | 0–100, mỗi 10 một cúp (0 = AAA, 40 = C, 100 = I); thai kỳ có thể tới 150 (N) | Vóc nữ 40, vóc nam 0 |
| `base.hip` độ nở nang của mông (khung chậu cộng mông) | 0–100 | 50 |
| `base.bustGain` khuynh hướng tăng ngực | 0–3 (khi cân bằng, đơn thai đủ tháng lớn thêm mấy cúp) | Rút mẫu, trung bình 1.5 |
| `base.hipGain` khuynh hướng tăng mông | 0–2 (cấp, mỗi cấp 10) | Rút mẫu, trung bình 0.5 |

Lượng tăng trong thai kỳ được tính tức thời, không lưu (tách thành một chiều theo thực tế: α chỉ quản người mẹ giữ lại bao nhiêu; ngực và mông là thể chất cá nhân về hormone và relaxin, không liên quan α):

```text
tiến trình thai p = ngày thai hữu hiệu ÷ 280 × hệ số giai đoạn sớm (phần vượt 280 chỉ tính một nửa, giới hạn 1.25)
       hệ số giai đoạn sớm: tiền phôi kỳ (35 ngày đầu) 0, thai kỳ đầu smoothstep tăng lên 1, từ tuần 14 là 1
lượng thai kéo theo B = min(2, √(lượng thai ÷ p)), lượng thai cùng một giá trị với độ lớn bụng bầu
phần của mẹ m = 1 − 0.75α
cân nặng = 8 × m × hệ số chăm sóc × p − max(0, α) × max(0, 50 − sức khỏe trung bình) × 0.4 × p
       hệ số chăm sóc: hành hạ thai 0.3, bỏ bê 0.6, chưa nhận ra 0.9, bình thường 1, chu đáo 1.2, tận tâm an thai 1.5
ngực = 10 × khuynh hướng ngực × B × p^0.7 + 0.15 × lượng tăng cân nặng
mông = 10 × khuynh hướng mông × B × p^1.2 + 0.4 × lượng tăng cân nặng
```

Đơn thai Nhân tộc đủ tháng, chăm sóc bình thường, khuynh hướng lấy trung bình: cân nặng +8, ngực +16 (1.6 cúp), mông +8; thiên dưỡng mẫu +14 / +17 / +11, thiên dưỡng thai +2 / +16.5 / +6; tam thai ngực +27. Tiền phôi kỳ cơ thể không đổi, nên sẩy thai ở tiền phôi kỳ không có phần lui sau sinh; thai giả chỉ lớn tới mức cuối thai kỳ đầu, thời kỳ hồi quy thì không lớn, thai đã sinh ra trong chuyển dạ vẫn tính vào phần lượng thai kéo theo.

- **Sau sinh**: ngay lúc hết thai kỳ (sinh, sẩy thai, phá thai, gián đoạn do cạn đáy), lượng tăng tách thành phần giữ lại (cân nặng 30%, ngực 25%, mông 40%, cộng thẳng vào chuẩn) và phần lui (lưu vào `pregnant.postpartumBody`, trong hồi phục hậu sản về không tuyến tính, trở lại kỳ kinh nguyệt thì xóa). Nên mỗi lần sinh để lại một chút dấu vết đã sinh; muốn trở lại hoặc thay đổi lâu dài thì dùng `bsGrowBody`. Nếu truyện viết uống [thuốc cân nặng](character-systems.md#vóc-dáng-và-thuốc-cân-nặng) thì việc đẩy thời gian chỉnh chuẩn cân nặng `base.build`.
- **Thay đổi dài hạn** `bsGrowBody`: thay đổi lâu dài như dậy thì, ăn kiêng, tập luyện, phát tướng. Từ 1.8.3, mỗi người mỗi mùa của lịch thành công tối đa một lần, không xét sinh nhật nữa.
  - Mùa theo [lịch pháp hội thoại](settings-and-encyclopedia.md#lịch-pháp-hội-thoại) hiện tại. Lịch không có mùa thì một năm chia bốn phần đều, không có lịch thì cứ 90 ngày truyện là một mùa.
  - Lượt chưa dùng không cộng dồn, sang mùa cũng không tự thay đổi. Không mục nào đổi, hoặc có một mục không hợp lệ, thì không tính là đã dùng. Thời gian thành công lần trước lưu ở `base.bodyChangedAtMinute`.
  - Trường dùng chung là khung xương, thể hình, cân nặng, cơ bắp, ngực, mông, cấp sinh lực và cấp áp lực tinh thần, đều cho lượng thay đổi. Noãn phương có thêm phẩm chất trứng, tinh phương có thêm phẩm chất tinh trùng và độ lệch kiếm. Biên độ không đặt trần, chỉ kẹp trong phạm vi trường, đang mang thai cũng dùng được.
  - Hai thân phận là cùng một cơ thể, vào từ `female` hay `male` đều tính là cùng một lần. Thành công thì ghi một nhận thức loại trải nghiệm “Thay đổi dáng người: …”.
  - Hiệu chỉnh tay ở thẻ “Ngoại hình” và chuyển hóa cơ thể của `bsPhysiology` không chiếm lượt này. [Phán mùa](../../scripts/growth_season.js)
- **Gửi mô hình**: chỉ gửi chữ `base.figure` (vóc nam hoặc vóc nữ, khung xương, cân nặng × lượng cơ thành săn chắc / vạm vỡ / mảnh yếu / đẫy đà, cúp và “lớn hơn trước khi mang thai khoảng mấy cúp”, mông), trị số và khuynh hướng không lộ ra; mùa này còn dùng được `bsGrowBody` hay không thì viết thành `bodyGrowth`, chỉ cho mô hình theo dõi. Sinh lực không còn ảnh hưởng chữ dáng người. Cỡ ngực không liên quan lượng sữa.
- Trang Theo dõi: từ 1.4.0, trên cùng thẻ “Mô tả” là cận cảnh thân thể mang thai (tranh pixel góc nghiêng), vóc dáng, thay đổi thai kỳ và độ lớn bụng bầu nhìn thẳng trên hình, thể hình ghi ở thước đo bên trái cận cảnh; giữ chuột trên hình thì hiện cơ thể trước khi mang thai. Có bụng bầu mà lại mặc quần áo thì khu “trang phục” kèm thang bốn chiều về độ vừa của quần áo. Khuynh hướng về mẹ, phân bổ của thai này và khuynh hướng tăng là trị số ẩn, trang Theo dõi không hiển thị, chỉ thấy và sửa được ở “Gỡ lỗi” trong trang Biến. Từ 1.8.3, cận cảnh vẽ theo khung cơ sở của vóc dáng, khung xương và lượng cơ; vóc dáng, khung xương, cơ bắp, cân nặng, ngực và mông chỉnh ở thẻ “Ngoại hình”, vừa chỉnh vừa xem trước, phần tăng trong và sau thai kỳ chỉ chồng lên bản xem trước.

## Cơ quan nuôi dưỡng (1.7.0 / 1.7.1)

Từ 1.7.0, thai đã làm tổ có cơ quan nuôi dưỡng riêng, hoặc dùng chung một bộ với anh em cùng trứng. Từ 1.7.1, trạng thái cơ quan ảnh hưởng chăm sóc theo nhu cầu và kết toán cân nặng thai mỗi tuần. [Dữ liệu cơ quan và chia nhóm](../../scripts/nourishment.js).

| Phôi hình | Cơ quan | Vị trí và chuyển đổi |
|---|---|---|
| Thai sinh, thai chuyển noãn sinh trước khi chuyển vỏ | Nhau thai | Làm tổ ở thành trước hoặc thành sau. Thai chuyển noãn sinh do các thành viên cùng túi cùng phán chuyển noãn hay giữ nuôi bằng nhau thai, chi tiết xem mục sau. |
| Noãn sinh, noãn thai sinh, thai chuyển noãn sinh sau khi chuyển vỏ | Noãn hoàng | Noãn hoàng của hệ noãn sinh nằm trong trứng, noãn thai sinh thì thấy được túi noãn hoàng trước bụng. Noãn thai sinh sau khi cạn noãn hoàng, màng trứng rách thì chuyển sang ăn sữa tử cung, gỡ ràng buộc cùng vỏ, sau đó sinh ra từng thai. Chi tiết xem [noãn hoàng và màng trứng của noãn thai sinh](#noãn-hoàng-và-màng-trứng-của-noãn-thai-sinh). |
| Bất định hình | Nhân cộng sinh | Trôi được trong khoang tử cung, cắm rễ ở thành tử cung hoặc ký sinh lấy dưỡng chất. |

Vị trí làm tổ có ba trục: mặt thành, năm ô trái phải, độ cao. Độ cao chia đáy tử cung, giữa tử cung, nằm thấp và lỗ cổ tử cung. Ở lỗ cổ tử cung thì chính giữa là tiền đạo hoàn toàn, mỗi bên một ô là tiền đạo một phần, hai ô ngoài cùng là tiền đạo mép. Nhau thai thấp có cơ hội dịch lên theo thai kỳ, chương trình rút mẫu cố định theo số hiệu cơ quan, suy ra độ cao hiện tại trong ngày thai hữu hiệu 140～224. Nhau thai ở thành trước và mô bất định hình dính thành trước sẽ nhân 1.3 vào ngưỡng cảm nhận thai máy của thai đó. [Vị trí làm tổ và nhau thai dịch lên](../../scripts/nourishment.js).

Khi nhau thai tiền đạo hoàn toàn hoặc mô bất định hình bịt lỗ cổ tử cung, thai ngôi trước của nhân vật có mặt sẽ kẹt ở vị trí thấp của tử cung, sinh tự nhiên ở cả hai chế độ sinh nở đều bị cản, phải dùng sinh phẫu thuật của `bsChildbirth`. Khi rời cảnh thì cho qua như các ca khó sinh cứng khác. [Tắc nghẽn cổ tử cung](../../scripts/nourishment.js), [phán định tắc nghẽn sinh nở](../../scripts/tools.js).

| Thời điểm phân tách cùng trứng | `identicalSplit` dùng khi đăng ký | Hệ nhau thai | Hệ noãn hoàng |
|---|---|---|---|
| Sớm (30%) | `separate` | Nhau thai riêng, túi ối riêng | Vỏ trứng riêng, noãn hoàng riêng |
| Giữa (66%) | `placenta` | Chung nhau thai, túi ối riêng | Chung vỏ, noãn hoàng riêng |
| Muộn (4%) | `sac` | Chung nhau thai, chung túi ối | Chung vỏ, chung noãn hoàng |

Không chỉ định cách chia thì rút mẫu theo thời điểm phân tách, lần phân tách sau không sớm hơn lần trước, hiệu quả thúc phân tách tăng xác suất phân tách nghiêng về muộn. Cùng túi hay cùng vỏ do số hiệu túi thai độc lập phán định. Thai cùng vỏ của noãn sinh và thai chuyển noãn sinh thì cả quả trứng cùng vào khung chậu, sinh ra; thai sinh cùng túi vẫn sinh ra từng thai. Độ nguyên vẹn vỏ trứng lưu ở `integrity` của cơ quan noãn hoàng, nhiều noãn hoàng cùng vỏ đồng bộ theo giá trị thấp nhất. Khi chuyển dạ kéo dài, bị cản hoặc sinh gấp thì thai đẻ trứng đổi sang trừ độ nguyên vẹn vỏ trứng. [Phân tách và chia nhóm cùng vỏ](../../scripts/nourishment.js), [hao mòn khi chuyển dạ](../../scripts/tools.js).

### Nuôi dưỡng chung của năm phôi hình

Từ 1.7.3, mỗi đoạn thời gian trước hết tính dưỡng chất chia được theo trạng thái người mẹ và nhu cầu cả lứa, rồi kết toán theo cơ quan và đường nuôi dưỡng của từng thai. Cùng một phần cung cấp không thể bị các phôi hình khác nhau nhận trùng. Tua nhanh thì chia đoạn xử lý khi trạng thái nuôi dưỡng thay đổi. [Ngân sách chung](../../scripts/nourishment_budget.js) và [chia đoạn thời gian](../../scripts/nourishment_span.js) cho chi tiết cài đặt.

- **Thai sinh** dùng tiếp cách chia của nhau thai. Dùng chung nhau thai có thể chia không đều, có cùng túi hay không thì phán riêng.
- **Noãn sinh** tích lũy dần noãn hoàng và kết vỏ, độ chín vỏ trứng tham gia đồng hồ sinh nở. Gõ vỏ có thể làm hỏng vỏ ngoài. Từ 1.7.6, trứng của noãn sinh và của thai chuyển noãn sinh đã chuyển noãn thì từ ngày thai hữu hiệu 196 của mình, độ nguyên vẹn và độ chín của vỏ mỗi thứ ít nhất 1%, bản thân vỏ bị thương không gây sẩy thai; màng trong chưa rách là sinh ra theo trứng được, không còn đòi độ chín 25%. Noãn thai sinh và trứng đã đẻ ra thì không áp dụng. Chưa tới số ngày bảo đảm mà mất vỏ hoặc chưa kết vỏ đủ đã sinh thì ấu thể ra đời thẳng. Ấu thể đã nở trong cơ thể, hoặc lúc sinh ra màng trong đã rách, cũng không đợi ấp nữa. Cùng vỏ thì là một đơn vị sinh nở, qua đường sinh theo tổng cân nặng. Trứng nguyên đạt chuẩn sinh ra xong thì vào danh sách chờ ấp, từ đúng phút sinh ra bắt đầu [tính giờ riêng](#ấp-trứng-ngoài-cơ-thể), ấu thể rời vỏ rồi mới vào danh sách con cái. [Phát triển và tổn hại của trứng](../../scripts/egg_development.js)
- **Noãn thai sinh** tiêu hao noãn hoàng trước, phá vỏ trong tử cung thì chuyển sang nuôi bằng sữa tử cung, thiếu sữa thì lấy ăn được noãn kèm trong tầm với. Chưa phá vỏ mà sinh non thì vẫn có thể ra đời còn màng, không vào danh sách chờ ấp.
- **Thai chuyển noãn sinh** có nhau thai kiểu dự trữ, tích lũy phần dự trữ. Ngày thai hữu hiệu 98 phán ứng viên, ứng viên ở ngày thai hữu hiệu 140～196 thì phán chuyển noãn theo nhu cầu sinh trưởng và phần dự trữ. Rời thành thì thừa kế phần tồn và phát triển theo quy tắc noãn sinh, khóa ở thai sinh thì giữ nhau thai và phần dự trữ. [Phán định chuyển noãn](../../scripts/placenta_conversion.js)
- **Bất định hình** có nhân cộng sinh ký sinh, hợp lưu và phân tách qua hàng được, đổi quan hệ nuôi dưỡng nhưng không đổi số thai. Tan rã có thể khiến cung cấp thiếu mà giảm sức khỏe. Gõ có thể cầu viện hoặc nuôi ngược lại, ngưng tụ lại rồi vẫn phải xét lượng nuôi dưỡng thực tế. [Kết toán nhân cộng sinh](../../scripts/symbiotic_core.js)

Tư liệu nghiệm thu gồm [an thai sáu mức](../v173-calibration.md), [tính nhất quán khi tua nhanh](../v173-fast-forward.md), [nhân cộng sinh trong thai kỳ hỗn hợp](../v173-mixed-core.md) và [sinh tự nhiên](../v173-natural-labor.md).

### Ấp trứng ngoài cơ thể

Mỗi quả trứng ở lại dưới tên nhân vật đẻ ra nó (`profile.hatchingEggs`). Dùng `bsPassedTime` đẩy thời gian truyện, người mẹ còn đang hồi phục cũng có thể nở, hồi phục xong cũng không làm trứng khác phá vỏ sớm. Khi giao cho người khác ấp thay, trước hết kết sổ tiến độ, nhiệt độ và hao mòn màng trong theo cách ấp cũ, rồi mới tính tiếp theo cách ấp mới. [Kỳ ấp và tiến độ](../../scripts/egg_incubation.js) · [đổi người và kết toán](../../scripts/tools.js)

**Sinh non làm dài kỳ ấp, ấp sớm là rời vỏ khi chưa ấp đủ.** Mỗi thành viên tra `EGG_HATCH_DAYS` theo huyết thống chính. Khi ngày thai hữu hiệu của mình chưa đủ 259 ngày thì cộng thêm `round((259 − ngày thai hữu hiệu của mình) ÷ tốc độ thai của chủng tộc)` ngày, không vì vậy mà trừ thêm vỏ hay màng trong. Cùng vỏ thì mỗi con cộng xong rồi lấy giá trị lớn nhất. Ví dụ thành viên có kỳ ấp gốc 20 ngày, ngày thai của mình 239, tốc độ thai 4 thì phải ấp 25 ngày, nếu thành viên đủ tháng khác cùng vỏ phải ấp 23 ngày thì cả quả tính 25 ngày.

| Cách ấp | Số ngày ấp tích mỗi ngày truyện | Lệch nóng lạnh | Hệ số hao mòn màng trong |
|---|---:|---:|---:|
| Ấp môi trường `environment` | 1 | Toàn phần | 1 |
| Ấp ôm `brood` | 1 | Một nửa | 1 |
| Ấp túi `pouch` | 2 | Một nửa | 0.5 |

Trước 1.8.2, ấp túi là 1.5 lần tốc độ, hệ số hao mòn 0.7. Khi nâng cấp, hệ thống kết toán tới hiện tại theo quy tắc cũ rồi mới áp dụng giá trị mới.

#### Trứng mới do ai chăm

Từ 1.8.2, trứng vừa đẻ được quyết định cách chăm một lần theo huyết thống chính của **người đẻ trứng**, tính từ đúng phút đẻ ra. [Bảng tập tính và cách phán định](../../scripts/egg_incubation.js)

| Tập tính | Chủng tộc | Cách chăm ban đầu |
|---|---|---|
| Cha ấp ôm | Xí Nga tộc, Lục Hành Điểu | Người cha được nhận định và biết chuyện ấp ôm, không đủ điều kiện thì người đẻ trứng ấp ôm |
| Người đẻ trứng ấp ôm | Nguyên Thú tộc, Điểu tộc, Quái Điểu loại, Tiên Hạc, Dạ Kiêu, Kê Xà tộc, Siren, Bách Túc thị, Thiên Cẩu, Byakhee, Cẩu Đầu Nhân, Khung Bằng tộc, Phong Điểu | Người đẻ trứng ấp ôm |
| Tự ấp túi | Hà Giải tộc, Túc Cụ Trùng tộc | Có túi ấp thì ấp túi, không thì ấp môi trường |
| Ở lại tổ | Quần Cư Trùng Nhân, Tích Dịch Nhân, Khủng Long tộc, Bảo Tương Quái, Arachne, Đỗ Quyên tộc, Trủng Trĩ tộc, Ngạc tộc | Ấp môi trường |
| Nở tự nhiên | 25 tộc noãn sinh còn lại | Ấp môi trường |

- Người cha xét theo nhận định của người đẻ trứng, không xét huyết thống ẩn. Thai đã có nhận định thì theo nhận định. Chưa có nhận định thì xét manh mối ghi lại đúng lúc thụ thai: những ai đã gần gũi trong khoảng thời gian trước đó và túi trữ tinh đang giữ tinh của ai; chỉ khi có đúng một người khả dĩ mới tính. Qua lại sau khi thụ thai thì không tính; bản lưu cũ không còn manh mối lúc đó mà cũng không chứng minh được thì coi là thiếu ghi chép. Có từ hai người trở lên hoặc thiếu ghi chép thì người đẻ trứng ấp ôm trước. Người cha thật sự sẽ không vì vậy mà được báo hay được phân lại.
- Người cha này còn phải đã đăng ký, cùng có mặt với người đẻ trứng, không bị thu vào cơ thể người khác, đồng thời biết và tin là có thai, bản thân cũng không cho rằng con là của người khác. Các thành viên cùng vỏ có nhận định khác nhau thì người đẻ trứng ấp ôm.
- Thai chuyển noãn sinh và chủng tộc tự định luôn ấp môi trường. Người đẻ trứng đang bị thu vào cơ thể người khác thì không tự ấp được, cũng đổi thành ấp môi trường.

**Túi ấp và cách chăm ban đầu**: trong 199 tộc gốc có 28 tộc mặc định có túi. Các tộc được thêm túi ở 1.8.2 là Dương Loa, Thái Tuế, Nano Tùng tộc, Slime, Shoggoth, Dark Young, Decarabia tộc, Flying Polyp, Ký Mộc tộc, Cảnh Thiên tộc và Bảo Tương Quái, đều nhận ấp túi được. Nhân vật đã đặt rõ có túi hay không túi thì ưu tiên theo đó. Ấp túi được không có nghĩa là lúc đẻ sẽ tự ấp túi, Bảo Tương Quái vẫn theo tập tính chăm vốn có.
- Lượt truyện đã viết rõ cách chăm thì theo truyện. Sau đó đặt xuống, bàn giao hay đọc bản lưu đều không phân lại, trứng có từ trước khi nâng cấp cũng không phân lại.

#### Vị trí và tổ

Trứng không có ai ấp có thể để nguyên chỗ, đặt vào tổ có tên, được ai đó mang theo, hoặc không rõ tung tích. Chỉ mang theo, trông coi hay ngồi cạnh tổ đều tính là ấp môi trường.

- **Đặt xuống**: người đang ấp hoặc mang trứng để trứng lại tại chỗ thì dùng `site=environment` của `bsIncubateEgg`. Chuyển sang nơi khác thì dùng [`bsTransferEgg`](tool-reference.md#ấp-trứng-ngoài-cơ-thể), chuyển xong luôn thành ấp môi trường.
- **Thiết bị**: tổ có thể bật thiết bị sưởi hoặc làm lạnh, trứng nào không chỉ định nóng lạnh riêng đều theo thiết bị đó. Tổ bị xóa thì trứng bên trong ở lại chỗ cũ.
- **Lén chuyển**: có thể giấu chủ trứng mà chuyển trứng đi, hoặc đổi với trứng ở tổ khác, huyết thống không đổi. Khi chủ trứng chưa biết, tuyến chính theo góc nhìn nhân vật không nhắc tới tung tích, đứa con nở ra cũng tạm chưa liệt kê; trang theo dõi và góc nhìn toàn tri thì thấy được. Nhật ký của chính người biết chuyện vẫn có thể viết tới, và ghi rõ là chỉ thuộc về người đó.

Ấp ôm, ấp túi đều giao được cho nhân vật hoặc tinh phương đã đăng ký, người ấp túi phải có túi. Chỉ rời cảnh thì vẫn ấp thay được. Khi người ấp không còn trong danh sách theo dõi, đã thai quy vào cơ thể người khác, hoặc người ấp túi mất túi ấp, trứng quay về ấp môi trường, lại theo mùa, tiến độ đã ấp thì giữ. Đổi người, bị thương hoặc quyết định bảo dưỡng mới cần dùng [`bsIncubateEgg`](tool-reference.md#ấp-trứng-ngoài-cơ-thể).

#### Nuôi con trong túi

Từ 1.8.2, con non thai sinh, noãn thai sinh, bất định hình và thai chuyển noãn sinh nở trong cơ thể được định ngày rời túi riêng ngay lúc ra đời; mẹ sinh có túi ấp thì tự nuôi trong túi của mình. Đẻ ra dạng trứng thì theo quy trình ấp trứng, phá vỏ xong không cộng thêm giai đoạn này. [Nuôi con trong túi](../../scripts/pouch_care.js)

- **Số ngày**: lấy 56 × hệ số hồi phục của chủng tộc (con lai tính chung theo tỷ lệ huyết thống) làm số ngày cơ bản. Trong 168 ngày thì dùng nguyên, phần vượt quá giảm một nửa, cuối cùng làm tròn. Bất định hình là 28 × hệ số, không giảm một nửa. Đại Thú tộc 168 ngày, Kỳ Lân 308 ngày, Slime 7 ngày.
- **Tính từ đâu**: từ đúng phút thật sự ra đời, sinh non không kéo dài thêm. Đổi người, cơ thể mẹ hồi phục, mang thai lại, nóng lạnh và chủng tộc của người chăm đều không đổi ngày rời túi. Tới hạn là rời túi ngay, không có cách rời túi sớm; bế ra ngoài chốc lát thì không ảnh hưởng.
- **Nuôi hộ**: giao được cho bất kỳ nhân vật hoặc tinh phương đã đăng ký nào có túi ấp, cũng nhận lại được. Mẹ sinh không có túi thì trước thời hạn lúc nào cũng nhờ được, những ngày trước đó không tính vào ghi chép chăm. Ví dụ mẹ Đại Thú tộc chăm 60 ngày, nuôi hộ 80 ngày, nhận lại 28 ngày thì đứa con ghi mẹ sinh 88 ngày, người nuôi hộ 80 ngày.
- **Người chăm không còn**: nhân vật chết hoặc không xuất hiện nữa thì người chơi tự hủy đăng ký. Khi bị hủy đăng ký, mất túi ấp hoặc bị thu vào cơ thể người khác, con non được trả lại mẹ sinh có túi; mẹ sinh không nhận được thì kết thúc nuôi trong túi, sau đó không vào túi nữa. Chỉ rời cảnh thì vẫn nuôi như thường. Hủy đăng ký mẹ sinh sẽ xóa cả những đứa con đứng tên người đó, cửa sổ xác nhận có ghi số lượng. Trùng đúng phút tới hạn thì chỉ tính là rời túi bình thường.
- **Chung một túi**: con non, khối con non và trứng chờ nở có thể cùng ở trong túi, mỗi thứ tính riêng, không đặt giới hạn số lượng. Đặc tả thân thể mang thai vẽ đúng những gì có trong túi.
- **Huyết thống**: nuôi hộ không đổi cha mẹ, gia phả hay ghi chép lúc sinh.

Cách thao tác xem [`childIds` của `bsTransferEgg`](tool-reference.md#ấp-trứng-ngoài-cơ-thể). Con non còn trong túi từ trước khi nâng cấp được bù ngày rời túi, còn trước đó ai đã chăm thì không điền lại.

#### Nhiệt độ và giới tính

Chỉ cộng dồn nóng lạnh trong khoảng tiến độ ấp từ 1/3 tới 2/3, vỡ màng là ngừng cộng dồn. Không chỉ định nhiệt độ thì theo [mùa của lịch pháp](settings-and-encyclopedia.md#lịch-pháp-hội-thoại), không có dữ liệu mùa thì tính là vừa. Bảng dưới là số điểm phần trăm thay đổi của tỷ lệ đực khi ấp môi trường và giữ cùng một nhiệt độ suốt đoạn. Giữa chừng đổi mùa hoặc đổi cách ấp thì gia quyền theo tiến độ tích của từng đoạn.

Nguồn nóng lạnh tùy cách ấp. Ấp môi trường lần lượt xét nhiệt độ chỉ định riêng cho quả trứng, thiết bị của tổ, rồi mùa. Ấp ôm và ấp túi xét nóng lạnh quanh người ấp, không chỉ định thì xét mùa. Quần áo của người ấp chỉ giảm phần bị lạnh: độ giữ ấm hữu hiệu từ 2 trở lên thì độ lệch lạnh còn 25%, dưới 0.5 thì 75%, các trường hợp khác và không rõ trang phục đều là 50%. Lệch nóng luôn là 50%. [Độ giữ ấm của quần áo](wardrobe-and-skills.md#giữ-ấm-và-dễ-cởi)

| Chủng tộc chính noãn sinh | Lạnh `cool` | Vừa `mild` | Nóng `hot` |
|---|---:|---:|---:|
| Quy tộc, Trủng Trĩ tộc | +30 | 0 | −30 |
| Quái Bò Sát loại, Tích Dịch Nhân, Ngạc tộc | −30 | 0 | −30 |
| Quái Ngư loại | −30 | 0 | +30 |

Thông thường giới hạn trong 5%～95%, vốn đã vượt ranh giới thì không ép kéo về. Thai phù hợp điều kiện hiển thị “Chưa định”, phá vỏ mới biết. Truyện chỉ định giới tính, giới tính cố định, song tính, vô tính, thể khảm và dung noãn thì không áp dụng. Trứng cũ không có giá trị rút thăm thì giữ giới tính cũ.

**Cảm nhiệt trong cơ thể** (1.8.2) dùng cùng bộ quy tắc, xét một phần ba ở giữa tiến trình thai của chính thai đó. Nóng lạnh lấy theo nóng lạnh quanh người mẹ, không chỉ định thì theo mùa, ra đời mới biết. Quần áo của mẹ không ảnh hưởng. Thai đã mang trước khi nâng cấp giữ giới tính cũ. [Cảm nhiệt trong cơ thể](../../scripts/egg_incubation.js)

| Chủng tộc chính | Lạnh | Nóng |
|---|---:|---:|
| Uyên Giao tộc, Tị Dịch tộc | −30 | −30 |
| Ngư Nhân, Nhân Ngư, Giao Nhân, Vinh Nguyên tộc, Oa tộc, Hà Đồng | 0 | +30 |
| Bunyip | −15 | 0 |
| Bảo Thạch Nhân (bất định hình) | +15 | −15 |

**Nóng lạnh quanh nhân vật** do `envHeat` của `bsUpdateCharacterStatus` hoặc trang theo dõi đặt, noãn phương và tinh phương mỗi bên ghi một phần, hết hiệu lực lúc nửa đêm hôm đó trong truyện. Trước khi đổi thì kết toán theo nóng lạnh cũ. [Môi trường cục bộ](../../scripts/environment.js)

#### Bị thương, ấp sớm và bảo dưỡng

- **Ngoại thương** theo `slight`, `significant`, `severe` lần lượt trừ vỏ trứng 10, 25, 50 điểm phần trăm, phần vượt quá lượng vỏ còn lại mới trừ màng trong. `broken` thì vỡ luôn cả màng trong. Cùng một ngày truyện chỉ bù tới lần nặng nhất, ví dụ nhẹ trước rồi nghiêm trọng, lần thứ hai chỉ trừ thêm 40 điểm.
- **Vá vỏ** (1.8.2) theo `slight`, `significant`, `severe` lần lượt bù 10, 25, 50 điểm phần trăm, cùng một ngày truyện chỉ bù tới mức cao nhất. Màng trong đã vỡ thì không vá được, màng trong và tiến độ ấp không đổi.
- **Hao mòn** tính theo độ nguyên vẹn vỏ `I` từ 0～1. `K = 1.5 × max(0, 1 − I/0.75)² × hệ số hao mòn màng trong`, lượng trừ màng trong của đoạn này là `K × số ngày ấp tăng thêm của đoạn này ÷ tổng kỳ ấp`. Độ nguyên vẹn vỏ ít nhất 75% thì không có khoản hao mòn này.
- **Khi vỡ màng**, từng con so tiến độ với ngưỡng rời vỏ `T = 0.80 + 0.10 × (1 − H) + 0.05 × (1 − R)`. `H = health/50`, `R = reserve/0.78` mỗi thứ giới hạn trong 0～1. Đạt chuẩn thì rời vỏ sớm, còn lại dừng ở tiến độ vỡ màng đợi quyết định. Cùng vỏ cũng có thể một con nở trước, con kia vẫn chờ bảo dưỡng.
- **Bảo dưỡng** (`rescue`) tiếp tục bù phần thiếu theo tốc độ của cách ấp, nhiều nhất bù 0.12 tiến độ. Thiếu 0.08 thì bù tới ngưỡng là rời vỏ, thiếu 0.15 thì dùng hết 0.12 rồi vẫn mất. Bảo dưỡng lặp lại không đặt lại được hạn mức. Thành viên bị từ bỏ rõ ràng (`decline`) hoặc hết hạn mức mà vẫn chưa đủ thì ghi vào `profile.lostEggs`, không vào danh sách con cái.
- **Thể nhược do ấp sớm** lấy tiến độ rời vỏ `p` (gồm phần được bảo dưỡng bù) tính `g = 1 − p`. Con chưa đủ kỳ có `frailDays = max(1, round(2 × g × tổng kỳ ấp))`, tỷ lệ sức khỏe lúc ra đời nhân `1 − 2g`, bội số cân nặng lúc ra đời nhân `p` rồi giới hạn trong 0.33～3. Trước khi đuổi kịp thì hiển thị thể nhược, dấu này không gây xấu đi kéo dài hay tử vong.
- **Ghi chép ấp nuôi** (1.8.2): `incubation` của đứa con ghi số ngày ấp ôm, ấp túi thực tế của từng người chăm và phá vỏ lúc đang ở chỗ ai. Trứng đang ấp từ trước khi nâng cấp thì ghi từ lúc nâng cấp, có đánh dấu là phần ghi chép ban đầu không đủ.

Kỳ ấp của sáu tộc mới thêm hoặc đổi sang noãn sinh ở 1.8.2: Trường Sinh Dân 14, Hoàng Ma 18, Hấu tộc 35, Thụ Yêu 70, Ngạc tộc 84, Yith tộc 101 ngày.

**Bản lưu cũ** giữ lại trứng đang tính giờ. Trứng đạt chuẩn chưa tính giờ khi nâng từ 1.7.6, đang trong hồi phục hậu sản thì quy đổi tiến độ theo số ngày hồi phục còn lại. Còn đang chuyển dạ hoặc thiếu số ngày hồi phục thì ước trọn kỳ ấp từ lúc nâng cấp. Đã qua kỳ hồi phục thì xử lý như còn lại không ngày. [Chuyển đổi bản lưu cũ](../../scripts/state_migration.js)

41 tộc noãn sinh có sẵn được tăng gấp đôi tốc độ thai dựng sẵn, thai đã mang trước khi nâng cấp thì dùng tiếp tốc độ cũ. Đối chiếu được [tính thử kỳ thai và vết thương vỏ](../v180-egg-calibration.md), [tính thử số ổ, noãn kèm và ấp túi](../v180-clutch.md) và [tính thử trứng hai lòng đỏ](../v180-double-yolk.md). Phần đầu của cả ba bài đều dùng động cơ 1.8.2 tính thử 50 tộc noãn sinh với ấp tổ trọn kỳ và ấp túi 2 lần tốc độ. Cuối bài giữ mẫu lịch sử của 1.8.0 để tra lại kết quả chuyển dạ và vết thương vỏ thời đó.

### Bội số cung cấp và dưỡng thai

| Cơ quan | Bội số cung cấp `getOrganSupply` |
|---|---|
| Nhau thai | Hiệu suất × độ nguyên vẹn × vị trí làm tổ × chen chúc cùng thành × cả lứa vượt dung lượng × bị ép. Đáy tử cung, giữa tử cung là 1, nằm thấp 0.85, tiền đạo mép / một phần / hoàn toàn là 0.8 / 0.75 / 0.7. Mỗi nhau thai khác cùng thành và cách trong một ô trái phải, trên dưới làm bội số chen chúc giảm 0.05, thấp nhất 0.8. Số thai đã làm tổ và không bị vật chủ bọc chia cho số lứa bình thường của chủng tộc mẹ, nếu tỷ số lớn hơn 1 thì bội số vượt dung lượng là `1 ÷ √tỷ số`, thấp nhất 0.5. Bị thai khác đè thì nhân 0.8. |
| Bất định hình | Hiệu suất × độ nguyên vẹn × bị ép, khi bị ép cũng nhân 0.8. |
| Noãn hoàng | Bội số cung cấp của cơ quan cố định là 1, noãn thai sinh tính riêng tiêu hao noãn hoàng và cung cầu sữa tử cung sau khi nở. |

Tổng bội số cung cấp thấp nhất 0.3. Điểm cộng chăm sóc được chia thì nhân bội số cung cấp, điểm trừ thì chia cho bội số cung cấp, điểm chăm sóc mất đi không chuyển cho thai khác. Tổng phần chia của cơ quan dùng chung là 1, song thai mỗi thai ít nhất 0.2, từ tam thai mỗi thai ít nhất 0.1; phần chia của noãn hoàng dùng chung ở 1.7.1 chưa ảnh hưởng phân chia chăm sóc. Thai trong của thai trong thai dùng bội số cung cấp của cơ quan vật chủ. [Cung cấp và phần chia](../../scripts/nourishment.js), [kết toán chăm sóc](../../scripts/tools.js).

Độ nguyên vẹn bị [chấn thương và lao lực](#kết-toán-ba-tầng-của-ngoại-lực) trừ đi sẽ phản ánh vào bội số cung cấp của nhau thai và cơ quan bất định hình. Nhau bong non và ra máu giao cho hệ thống ra máu về sau xử lý.

Từ 1.7.1 hệ số thời cơ thụ thai nhân vào bản chụp phẩm chất trứng, rồi qua phẩm chất cơ quan mà ảnh hưởng hiệu suất của nhau thai và cơ quan bất định hình. Hệ noãn hoàng vẫn nhân hệ số thời cơ vào sức khỏe ban đầu. Sau đủ tháng, mỗi lần kết toán tuần từ tuổi thai hữu hiệu đủ 37 tuần thì nhân 0.99 vào độ nguyên vẹn của nhau thai đang hoạt động, từ 40 tuần đổi thành nhân 0.97. Kỳ diên sản dừng lão hóa. [Thụ thai và lão hóa](../../scripts/tools.js), [phẩm chất cơ quan](../../scripts/nourishment.js).

Dưỡng thai (`amnion`) là tên hiệu quả của 1.7.1, tên cũ là “cố màng”. Danh sách thuốc thông dụng của thế giới tả thực cũng có thuốc dưỡng thai. Trong thai kỳ, nó sửa được màng ối chưa vỡ, giảm hao mòn, và giữ độ nguyên vẹn của nhau thai cùng cơ quan bất định hình. Nhiều mục cùng hiệu lực thì lấy mức mạnh nhất. [Hiệu quả dưỡng thai](../../scripts/repro_effects.js).

| Hiệu quả thêm mới | Nhẹ / thường / mạnh |
|---|---|
| Tốc độ lão hóa nhau thai | ×0.75 / ×0.5 / ×0.25 |
| Sửa độ nguyên vẹn mỗi ngày của nhau thai và cơ quan bất định hình | +0.01 / +0.02 / +0.03, giới hạn 1 |
| Biên độ đồng hồ tới sớm, lượng áp lực tử cung tích lũy và tỷ suất nguy cơ sinh non do áp lực tử cung quá cao | ×0.85 / ×0.7 / ×0.55, phần chiết giảm về đồng hồ và áp lực tử cung tích lũy tới khi tuổi thai hữu hiệu đủ 42 tuần |
| Hao hụt độ khép cổ tử cung trong thai kỳ (1.7.5) | ×0.7 / ×0.5 / ×0.3, chỉ làm chậm không hồi lên, từ tiền triệu chuyển dạ thì vô hiệu; cùng phần chiết giảm này cũng dùng cho nguy cơ sinh non và thiểu năng cổ tử cung do độ khép (dùng chỉnh của đồng hồ) |

### Anh em giành ăn và gõ cơ quan

- **Cơ quan dùng chung**: đá hoặc chen đẩy có cơ hội làm thai ra tay lấy thêm 0.02 phần, do các thai dùng chung khác nhường theo tỷ lệ. Phần càng gần 0.7 càng khó giành, nép vào nhau thì kéo gần phần của hai thai.
- **Cơ quan riêng**: chen đẩy liền kề có thể tạm đè cơ quan còn hoạt động của đối phương, cung cấp của nhau thai và cơ quan bất định hình nhân 0.8. Việc đè ép tự gỡ sau 24～48 giờ truyện. Thai bị đè đẩy lại, hai thai nép vào nhau, thai đè dời đi hoặc vào khung chậu, vào tiền triệu chuyển dạ cũng giải ép. Khi nhu cầu ngủ của mẹ giảm ít nhất 25 điểm trong một lần thì mỗi chỗ có một nửa cơ hội gỡ. Từ tiền triệu chuyển dạ thì dừng giành ăn.
- **Gõ cơ quan**: `bsAssistFetalPosition action=knock` là thai gõ cơ quan đang hoạt động của mình. Nhau thai thành trước thì chỉ hàng trước nhất, thành sau chỉ hàng sâu nhất, trên mặt phẳng phải cùng ô hoặc liền kề. Nhân cộng sinh thì các hàng dùng chung hình chiếu, lúc trôi tự do thì với tới, lúc cắm rễ thì xét khoảng cách mặt phẳng. Noãn hoàng thì thành viên thuộc về nó với tới được. Gõ nhau thai lấy thêm được dưỡng chất, gõ nhân cộng sinh thì có thể cầu viện hoặc nuôi ngược lại. Gõ noãn hoàng của noãn thai sinh thì tiêu hao nhanh hơn, phá vỏ rồi thì đổi sang gõ thành tử cung. Hệ noãn sinh gõ vỏ thì mòn vỏ ngoài, không bù noãn hoàng.
  - **Nhu cầu của mẹ**: khi gõ nhau thai hoặc cơ quan bất định hình, mỗi phần tăng là `6 × đòi hỏi của thai này` (đòi hỏi kẹp trong 0.25～4). Người mẹ thường và loại phái sinh còn cần ăn uống (như Ma Đạo, Thần Kỳ, Bất Tử) thì đói `food`, khát `thirst` mỗi thứ tăng một phần. Loại phái sinh miễn thèm ăn (Huyết Tộc, Tu Luyện, Yêu Quái, Cơ Giới, Khí Linh) thì đổi sang đẩy một phần nhu cầu cực tính `flux`, hướng theo cực âm dương hiện tại, là 0 thì về phía dương, nhân thêm bội số áp lực tinh thần, tích nhanh `flux` và huyết mạch đào thải lúc đó. Gõ noãn hoàng hoặc vỏ trứng không tăng nhu cầu đói, khát hay cực tính của mẹ.
  - **Thông báo**: khi chủ động gõ nhau thai hoặc cơ quan bất định hình, người mẹ còn cần ăn uống sẽ hiện “bụng cũng trống rỗng theo, miệng cũng khô”; miễn thèm ăn thì viết theo tên nhu cầu cực tính của loại phái sinh, ví dụ “cơn khát huyết dục cũng dâng lên theo”.
- **Màn anh em ngoài ống kính**: đi theo công tắc routine của sự kiện thai nhi ngoài ống kính. Từ thai kỳ giữa, mỗi lần qua một ngày truyện thì phán theo hoạt động và tình trạng nuôi dưỡng của thai hôm đó. Mẹ rời cảnh thì xác suất giảm nửa, noãn sinh gõ vỏ trứng giảm nửa nữa. Gõ tự động và công cụ tay dùng chung kết toán, ngoài ống kính thì lược thông báo. Ghép cặp và thứ tự ưu tiên xem [cung đấu của anh em ngoài ống kính](special-cases.md#tranh-đấu-tay-chân-ngoài-ống-kính).

[Giành ăn, giải ép và gõ cơ quan](../../scripts/tools.js).

### Noãn hoàng và màng trứng của noãn thai sinh

Mỗi thai tiêu hao noãn hoàng theo ngày thai hữu hiệu, bội số tuổi thai, kiểu sinh trưởng, cân nặng thai và hoạt động trong ngày của mình. Khi lập cơ quan noãn hoàng, phần tồn ban đầu có khác biệt cá thể ±12%, tính lại cùng một noãn hoàng thì được cùng kết quả. Thai chuẩn kiểu đều khoảng ngày thai hữu hiệu 196 thì ăn hết. Trứng riêng ăn hết là nở, nhiều noãn hoàng cùng vỏ thì đợi cái cuối ăn hết mới cả vỏ cùng nở. Thai ăn hết trước thì mỗi ngày thai hữu hiệu mất 1.5 sức khỏe. Thành viên cùng vỏ khi nở thì ghi cho nhau việc từng lớn lên cùng nhau trong màng trứng, nở trong tử cung không tính là mẹ vỡ ối. [Lập noãn hoàng](../../scripts/nourishment.js), [kết toán noãn hoàng](../../scripts/tools.js).

Khi dưỡng thai / cố màng loại mạnh (`strong`) đang hiệu lực và độ nguyên vẹn cả vỏ > 0.5, noãn hoàng ăn hết rồi vẫn ở lại trong màng mà đợi, mỗi ngày cũng mất 1.5 sức khỏe. Mức nhẹ, vừa thì vẫn nở như thường; loại mạnh ngừng thuốc hoặc hết hiệu lực thì điểm kết toán kế tiếp nở tự nhiên được.

Cả hai trường hợp chờ rách đều gõ màng trứng được. Thường thì một lần mòn 0.05, không có dưỡng chất, khi bị cố màng loại mạnh giữ lại mà sức khỏe < 40 thì mòn 0.08. Sức khỏe < 40 cũng gỡ bỏ vạch dừng tay ở độ nguyên vẹn 0.4, tỷ lệ tự gõ màng ngoài ống kính đổi thành `min(0.5, max(tỷ lệ gốc × 2, mức sàn))`, sức khỏe < 25 thì mức sàn 40%, còn lại 25%, cuối cùng nhân hệ số mẹ rời cảnh. Mức yên tĩnh có tỷ lệ gốc 0 cũng gõ được. Mòn thủng thì cả vỏ nở ra, chưa rách mà sinh ra thì có thể [ra đời còn màng](#trứng-màng-mỏng-và-ra-đời-còn-màng). [Ngưỡng gõ màng và hao mòn](../../scripts/ovovivi.js).

### Sữa tử cung và noãn kèm

Noãn thai sinh nở trong tử cung thì chuyển sang ăn sữa tử cung, người mẹ thuộc phôi hình nào cũng tiết được. Lấy số lứa bình thường của mẹ `L0` và số con non ăn sữa `N` mà tính, `N ≤ L0` thì bể cơ bản là `L0`, vượt mới mở rộng thành `min(L0 × 2.5, √(L0 × N))`. Rồi nhân bội số tổng hợp của dinh dưỡng, sinh lực và diên sản (0.25～1.35). Cả bể chia theo 70% nhu cầu, 30% sức cạnh tranh, giới hạn thực nhận của cá thể là `1.35 × D / adapt`. `D` là nhu cầu, `adapt` là độ thích ứng hấp thu, tỷ lệ cung cầu `R = thực nhận × adapt / D`.

| Độ thích ứng mẹ - thai | `adapt` |
|---|---|
| Thuần chủng (mẹ là noãn thai sinh, mẹ và thai cùng một thuần chủng) | 1.10 |
| Lai cùng phôi hình (mẹ là noãn thai sinh) | 1.00 |
| Lai khác phôi hình (mẹ là phôi hình khác) | 0.85 |
| Mang thai hộ cùng phôi hình (mẹ là noãn thai sinh) | 0.78 |
| Mang thai hộ khác phôi hình (mẹ là phôi hình khác) | 0.68 |

Độ thích ứng mỗi lần tính tức thời theo thân phận mang thai hộ, phôi hình và huyết thống. Biến động sức khỏe mỗi ngày thai hữu hiệu `δ(R)` khi ăn không đủ là `−6 × (1 − R)²`, ăn no rồi là `2 × (R − 1)`. Ăn một nửa thì mất 1.5, ăn tới 1.35 lần thì hồi 0.7. Việc chăm ăn uống của mẹ ảnh hưởng sức khỏe các con non này qua sữa tử cung. [Công thức sữa tử cung](../../scripts/ovovivi.js), [kết toán cung cấp](../../scripts/tools.js).

- **Ăn bù noãn kèm**: khi thiếu sữa thì ăn của mình trước, rồi xin anh em liền kề trong ba chiều, ưu tiên tìm anh em vốn cùng vỏ. Bị từ chối mà sức khỏe < 40 mới giành, mỗi thai mỗi ngày thai hữu hiệu ăn tối đa một noãn. Khi người giữ có sức khỏe < 40 thì noãn cuối cùng được giữ lại, không nhường cũng không bị giành. Tiền triệu và chuyển dạ thì chỉ ăn của mình. Một noãn hồi `clamp(eggBulk × 100, 4, 18)` sức khỏe, `eggBulk` là lượng trứng gốc; sức khỏe tối đa 100, lượng trứng ăn vào chỉ 25% chuyển thành cân nặng thai. Có ăn hay không còn xét sức khỏe: ≤ 40 thì ăn được, cao hơn 40 thì phần thiếu so với 50 phải ít nhất bằng lợi ích của cả noãn.
- **Gõ thành tử cung**: con non ở hàng trước nhất gõ thành trước, ở hàng sâu nhất gõ thành sau, hàng giữa với không tới. Khi thiếu sữa thì lượng sữa tiết thêm 60% ưu tiên bù cho thai gõ, 40% chia cho cả lứa, sữa bù cũng quy đổi theo độ thích ứng, bù nhiều nhất tới `R = 1`. Người mẹ vì vậy vừa đói vừa khát, tuần thai đủ lớn thì cũng tăng áp lực tử cung. Cùng một lượt có `n` thai cùng gõ thì hiệu quả mỗi thai nhân `1 / √n`; mỗi sáu giờ lượng sữa thêm tối đa 0.2 số lứa bình thường, áp lực tử cung thêm tối đa 6% giới hạn.

### Khủng hoảng anh em tương tàn

Khi con non noãn thai sinh đã nở mà cạn đáy, vẫn thiếu sữa lại không lấy được noãn kèm, và anh em đã nở liền kề trực tiếp có sức khỏe ≥ 25, cao hơn thai cạn đáy ít nhất 15 điểm, thì đẩy thời gian chỉ ghi lại khủng hoảng (`pregnant.uterineMilk.crisis`) và hiển thị trong bụng xao động. Để lại một lượt cho người mẹ chăm sóc trước, sau đó chỉ khi tuyến chính diễn rõ là không kịp bù ăn thì mới dùng `bsAssistFetalPosition action=devour` để kiểm lại và thực hiện. Điều kiện biến mất thì gỡ khủng hoảng; trong tiền triệu và chuyển dạ thì không phán. [Phán định khủng hoảng](../../scripts/tools.js), [tham khảo công cụ](tool-reference.md#nguồn-tinh-thụ-thai-và-sinh-nở).

### Ký ức thai nhi

Trải nghiệm của chính thai nhi do hệ thống ghi vào `memories`, mỗi ô lưu `{ who, kind, count, lastAt }`. Cùng loại trải nghiệm với cùng đối tượng thì mỗi ngày truyện tối đa cộng 1, `count` là số ngày có ấn tượng. Bể đối với người 3 ô, bể bản thân và môi trường trong tử cung 2 ô, từng bể đầy thì loại ô nhạt nhất theo số lần và độ mới. [Lấy mẫu ký ức](../../scripts/tools.js).

| Bể | `who` | `kind` |
|---|---|---|
| Đối với người | `embryoId` của anh em | `kicked` / `kickedBy` (đá / bị đá), `shoved` / `shovedBy` (đẩy / bị đẩy), `pressing` / `pressedBy` (đè / bị đè), `cuddled` (nép vào nhau) |
| Đối với người | Tên nhân vật quen thuộc | `familiar` (sự hiện diện quen thuộc) |
| Bản thân và môi trường trong tử cung | `self` | `knockedOrgan` (gõ cơ quan), `flipped` (lấy mẫu thấy góc đổi ít nhất 90°) |
| Bản thân và môi trường trong tử cung | `womb` | `deprived` (mẹ đói, khát hoặc nhu cầu phái sinh đạt đầy, hoặc cung cấp cho thai quá thấp), `stressed` (sức khỏe quá thấp hoặc độ nguyên vẹn cơ quan dưới một nửa), `tenseWomb` (áp lực tinh thần của mẹ cao), `cramped` (thai kỳ cuối áp lực tử cung cao, chật chội hoặc vào khung chậu, hoặc mẹ nhịn tiểu nhịn đại tiện tới đầy) |

1.7.2 thêm nhường ăn, giành ăn, bảo vệ và các trải nghiệm bị động tương ứng, cũng ghi xin ăn bị từ chối, cùng vỏ, được cứu và gõ thành tử cung.

Sau làm tổ tới hết thai kỳ đầu thì chỉ ghi thiếu dưỡng chất và bị tổn thương. `familiar` phải đợi tuổi thai hữu hiệu của thai đó đủ 20 tuần. Khi mẹ có mặt, nhân vật ở cùng một chỗ hoặc tinh phương có mặt rõ ràng cứ cộng dồn 12 giờ truyện thì lấy mẫu một lần, không tính chính người mẹ. Ghi chép quen thuộc không phân biệt giác quan; việc mẹ xoa bụng, trò chuyện và thai giáo vẫn đi theo sự kiện thai nhi, sinh ra thì vào ghi chép thai kỳ. `memories` trong thai kỳ được chuyển thành lời thường gửi mô hình theo dõi tham khảo. Khi sinh thì ghi vào `fetalMemories` của con, ghi chép thai kỳ gộp thêm hai ba mục nổi bật nhất, để sau này đăng ký thì tham khảo. [Ký ức thai nhi và ghi chép sinh](../../scripts/tools.js), [bản chiếu theo dõi](tracking-and-state.md#trạng-thái-sinh-sản-và-bản-chiếu-prompt), [tư liệu đăng ký con cái](registration.md#đăng-ký-từ-hồ-sơ-con).

### Nhãn theo dõi

Trang Theo dõi và prompt theo dõi lấy ba loại nhãn chữ từ thai đã làm tổ, đạt ngưỡng mới hiển thị. Tuyến chính miêu tả theo cảm giác nặng nhẹ. Vị trí nhau thai và thông tin dùng chung thì do tóm tắt cơ quan cung cấp. [Nhãn cân nặng thai và phát triển](../../scripts/fetal_size.js), [nhãn cung cấp](../../scripts/tools.js), [bản chiếu prompt](../../scripts/tracker.js).

| Trường | Nội dung kiểm tra |
|---|---|
| `size` | Cân nặng thai ≥ 1.25 / 1.5 / 2 là hơi lớn / thai to / thai siêu to; ≤ 0.8 / 0.67 / 0.5 là hơi nhỏ / rất nhỏ / cực nhỏ. |
| `growth` | Cân nặng thai thấp hơn hẳn tiềm năng cân nặng lúc thụ thai ÷ 1.25 thì ghi phát triển hơi chậm, thấp hơn ÷ 1.5 thì ghi chậm rõ rệt. Thai bẩm sinh nhỏ cũng dùng mốc thụ thai của mình. |
| `supply` | Bội số cung cấp của cơ quan thường ≥ 0.9 thì lược; 0.7～dưới 0.9 là nuôi dưỡng hơi kém, 0.5～dưới 0.7 là nuôi dưỡng hơi yếu, dưới 0.5 là nuôi dưỡng rất kém. Noãn thai sinh đã nở thì xét tỷ lệ cung cầu sữa: ≥ 0.95 thì lược, 0.75～dưới 0.95 là sữa tử cung hơi ít, 0.5～dưới 0.75 là không đủ ăn, dưới 0.5 là thiếu trầm trọng; trong vỏ chờ rách thì báo noãn hoàng đã ăn hết, đang đợi. |

## Ngôi thai, màng ối và áp lực tử cung

Thai nhi ghi góc nghiêng `tendencyAngle`, lưng thai `backSide`, vị trí hạ xuống, thân phận ngôi trước và ID phôi. Góc và lưng thai là hai chiều độc lập; thai mới do phân tách cùng trứng thì phản chiếu hướng trái phải của lưng thai. Phôi ở thai kỳ đầu chỉ vài milimet, không trôi, không trở mình, cũng không phát gợi ý vị trí, từ thai kỳ giữa mới hoạt động; tiền triệu và chuyển dạ dùng một bộ quy tắc hoạt động và hạ xuống khác. [Lưng thai và thai máy](../../scripts/tools.js).

### Không gian tử cung ba chiều

Mỗi hàng có bảy ô, đáy tử cung A, B, giữa tử cung C, D, E, vị trí thấp F, G, xếp thành 2–3–2. Mỗi hàng tối đa năm thai, có `ceil(số thai / 5)` hàng; cả tử cung chỉ có một lối vào khung chậu H, nằm ở độ sâu trung tâm `pelvicZ = (số hàng − 1) / 2`, F, G của các hàng đều tranh vào được. Thai lấy `row` ghi hàng, `lane` ghi ô trong lớp, độ cao vẫn dùng `descentStage`. Ô liền kề cùng hàng hoặc cùng một ô ở hai hàng trước sau mới tính là láng giềng trực tiếp để anh em tương tác.

Cùng hàng thì đổi chỗ được, khác hàng chỉ đổi một tiến một lùi với thai cùng ô ở hàng trước, ô đối diện trống thì không bù thẳng vào được. Cùng túi thì di chuyển mềm được, nhưng cả nhóm vẫn phải liền nhau; cùng vỏ thì phải tịnh tiến hoặc lật cứng cả quả, đổi chỗ không đúng quy tắc thì hủy. Thực sự sinh ra rồi mới bù từng hàng về phía trước, mỗi thai một lần dời tối đa một hàng, hàng trống mới bỏ đi. Bản lưu cũ lần đẩy đầu tiên thì bù chỗ theo độ cao và thứ tự cũ; vẽ lại, đọc bản lưu, đổi thứ tự mảng đều không xếp lại ô đã có. [Quy tắc ô và liền kề](../../scripts/womb_space.js), [hạ xuống và sinh ra](../../scripts/tools.js).

Khi đa thai, một thai xoay một lần quá 30° (thai máy tự nhiên hoặc `bsAssistFetalPosition rotate`) thì chạm vào thai liền kề trực tiếp. Độ chật là `(lượng thai − 0.5) / 2.5`, giới hạn trong 0～1 (lượng thai từ 0.5 trở xuống không chật, tam thai đủ tháng thì đầy hẳn). Với mỗi thai láng giềng, trước hết lấy `độ chật × cân nặng thai láng giềng / (cân nặng thai láng giềng + cân nặng thai này)` phán có bị chặn không; bị chặn thì cả lần không xoay, thai máy tự nhiên trở về góc cũ, trợ sản thì từ chối và trạng thái không đổi. Không bị chặn thì thai láng giềng cử động tự do được và nhân vật đã biết có xác suất `độ chật × 0.5` bị kéo xoay cùng hướng 30% (cùng một túi thai thì 50%). Thai đã vào khung chậu, chưa hé lộ, nằm trong thân vật chủ hoặc chờ làm tổ thì không bị kéo theo; thai chờ làm tổ và thai trong cũng không tính là láng giềng. Bộ phán định này không lưu dữ liệu mới nào.

### Đa thai giành vào khung chậu

Khi F, G của các hàng dời xuống H, theo khoảng cách độ sâu mà tính `D = 1 / (1 + 0.35 × |Z − pelvicZ|)`, sức cạnh tranh là `Eᵢ = thể hình × hoạt động × sức khỏe × độ thẳng ngôi thai × ra tay trước × D`. Cùng vỏ thì tham gia cả quả, cùng túi thì mỗi thai tham gia riêng. Lấy tỷ lệ áp lực tử cung trên giới hạn `u` tính `γ = 1 + 0.8 × u`, khi hai đơn vị cạnh tranh thì tỷ lệ thắng của một bên là `E₁^γ / (E₁^γ + E₂^γ)`, kẹp trong 15%～85%. Từ ba đơn vị thì rút cùng lượt theo `Eᵢ^γ / Σ Eⱼ^γ`, tỷ lệ thắng của một đơn vị cao nhất 85%. Giằng co chỉ xét hai đơn vị có sức cạnh tranh cao nhất.

Chỉ tiền triệu chuyển dạ mới phán giằng co trước, `P_tie = 0.45 × (E nhỏ hơn / E lớn hơn)² × (1 − 0.6 × u)`, cao nhất 45%. Giằng co thì trừ sinh lực của mẹ `2 × hệ số chịu theo sức chịu tải`, hai thai mỗi bên ghi một lần chen đẩy; việc chọn bù ở giai đoạn chuyển dạ 1 và quãng nghỉ giữa các thai thì quyết thắng ngay trong lượt. Cùng một lượt tính lại, đọc bản lưu đều dùng lại phán định. [Tỷ lệ thắng khi vào khung chậu](../../scripts/womb_space.js), [kết toán giằng co và vào khung chậu](../../scripts/tools.js).

Vị trí hạ xuống cần [reconcileFetalDescent](../../scripts/tools.js) chỉnh lý: thường chỉ một thai vào khung chậu được, thai ngôi trước do `presentingEmbryoId` trỏ cố định, không vì đổi chỗ trái phải mà thành thai khác. Tắc nghẽn cứng của chế độ sinh nở chân thực gồm ngôi ngang (thai sinh, noãn thai sinh, và thai chuyển noãn sinh đã khóa ở thai sinh), song thai khóa nhau, kẹt vai và bất xứng đầu chậu. Nhau thai tiền đạo hoàn toàn thì tắc ở cả hai chế độ sinh nở. Song thai khóa nhau đòi **thai ngôi trước là ngôi mông đã vào khung chậu, thai thứ hai ngôi đầu, tỷ lệ cân nặng thai ít nhất 0.85, áp lực tử cung đạt 66% giới hạn**, và khi thai thứ hai thử dời xuống thì có thêm xác suất 20% bị kẹt vào; ngôi trước ngôi đầu, thai thứ hai ngôi mông thì không phù hợp. Khóa nhau rồi thì không thể đợi thời gian tự gỡ. Nhân vật rời cảnh không có ai trợ sản hay mổ, nên tắc nghẽn cứng cho qua, chuyển dạ tự đi hết; trở lại cảnh thì phán định lại. [Phán định khóa nhau](../../scripts/tools.js), [phán định tắc nghẽn](../../scripts/tools.js). `bsAssistFetalPosition` theo hành động và đối tượng mà thử xoay ngôi, nâng lên, hạ xuống, phá màng hoặc lấy ra, có giới hạn về giai đoạn, thể lực và mục tiêu. [Công cụ trợ sản](../../scripts/tools.js).

Trong chế độ sinh nở chân thực, thai ngôi trước của giai đoạn chuyển dạ 1, 2 nếu lưng thai quay về sau thì tiến độ hữu hiệu nhân 0.8, đau cộng 0.8; sau khi vào khung chậu cũng có thể tự xoay về trước. `lift` không thể trong chuyển dạ nâng thai đã vào khung chậu trở lại; song thai khóa nhau phải dùng `rotate` xoay một thai ra (hai thai đều đã vào khung chậu, xoay nhiều nhất 30°). Noãn sinh và thai chuyển noãn sinh đã chuyển noãn khi sinh ra nguyên trứng thì không có lưng thai, cằm và vai: không hiển thị hướng lưng thai, không bị ngôi chẩm sau làm chậm, không khóa nhau, `rotate` cũng không chỉ định được lưng thai. Độ khó ngôi thai xem [độ lệch ngôi thai](#độ-lệch-ngôi-thai). Ngôi ngang lấy 90°, 270° làm tâm mỗi bên ±15°; noãn sinh, thai chuyển noãn sinh đã chuyển noãn và bất định hình nằm ngang thì không tắc nghẽn cứng. Thao tác tự chủ `actor=fetus` không trừ sinh lực của mẹ, nhưng vẫn gây đau hoặc áp lực, và không tự `extract` được. [Chỉnh theo lưng thai](../../scripts/tools.js), [thao tác tự chủ của thai](../../scripts/tools.js).

Màng ối lấy túi làm đơn vị; dùng chung một túi thai thì độ bền đồng bộ, hạ xuống và chuyển dạ làm nó hao mòn. Trước khi vào chuyển dạ thì có mức sàn độ bền, công cụ phá màng cũng có yêu cầu về giai đoạn hoặc áp lực tử cung. [Chia nhóm và hao mòn màng ối](../../scripts/tools.js), [điều kiện phá màng](../../scripts/tools.js).

Lượng hao mòn theo thời gian trong chuyển dạ: giai đoạn 1 mỗi giờ là `0.35 × gánh nặng thai nhi`, chia cho các túi theo độ sâu hạ xuống. Giai đoạn 2 mỗi giờ là `0.75 × gánh nặng thai nhi`, chỉ mòn túi của ngôi trước. Từ 1.8.0, khi bên ngoài màng trong còn vỏ trứng thật thì khoản hao mòn này nhân `SHELLED_LABOR_AMNION_WEAR` (0.5):

- **Áp dụng**: noãn sinh và thai chuyển noãn sinh đã chuyển noãn, mà quả trứng đó qua đường sinh ở dạng vỏ cứng, tức từ ngày thai hữu hiệu 196 của chính nó, hoặc sớm hơn nhưng độ chín vỏ ít nhất 25% và chưa mất vỏ. Đa thai cùng vỏ dùng chung một màng trong, cả quả chỉ tính một lần.
- **Không áp dụng**: màng ối thường, trứng màng mỏng của noãn thai sinh, thai chuyển noãn sinh chưa chuyển noãn hoặc đã khóa ở thai sinh, trứng chưa kết vỏ hoặc đã mất vỏ. Thai kỳ hỗn hợp chỉ giảm cho mấy túi có vỏ, phần chia cho túi khác không đổi.
- **Không bị ảnh hưởng**: hao mòn vỏ màng ở [mốc chuyển dạ](#trứng-màng-mỏng-và-ra-đời-còn-màng), phá màng cưỡng ép, cùng [hao mòn khi ấp và hệ số ấp túi](#ấp-trứng-ngoài-cơ-thể) sau khi đẻ ra.

Áp lực tử cung trong thai kỳ đạt 50% giới hạn cá nhân thì phát cảnh báo trước (khủng hoảng áp lực tử cung); cảnh báo rồi vẫn chưa dịu thì kết quả khác nhau theo giai đoạn (từ 1.5.3, thai kỳ đầu, giữa và cuối không còn đẩy một cái là định sống chết):

- **Tiền phôi kỳ, thai kỳ đầu, thai kỳ giữa**: không sẩy thẳng, đổi thành mỗi giờ trừ sức khỏe thai nhi, trừ bao nhiêu xét vượt bao nhiêu: vừa qua ngưỡng thì mỗi giờ 0.15, áp lực tử cung đầy thì mỗi giờ 0.5 (từ mức thường ngày 50 trừ tới cạn đáy khoảng 3～4 ngày). Sẩy thai chỉ đi đường [sức khỏe cạn đáy](#thang-sức-khỏe), có cảnh báo, có khoảng đệm, miễn sẩy thai chặn được cạn đáy, nhưng vẫn hại thai như thường. Làm tình đẩy áp lực tử cung cao một hai giờ rồi hạ xuống thì chỉ trừ một chút.
- **Thai kỳ cuối**: miễn sẩy thai ngăn được sinh non. Đồng hồ sinh nở đủ 37 tuần thì khởi phát theo quy tắc đủ tháng. Đồng hồ chưa tới thì sau cảnh báo áp lực tử cung sẽ gieo xác suất sinh non theo lượng vượt và số giờ đã qua, dưỡng thai làm giảm tỷ suất nguy cơ. Khởi phát thì vào tiền triệu chuyển dạ. [Đồng hồ sinh nở](#đồng-hồ-sinh-nở).
- **Lâm bồn kỳ, quá hạn**: như cũ, cảnh báo rồi thì lần đẩy sau vào tiền triệu chuyển dạ; đạt 66% thì khởi phát tự nhiên ngay, không bị miễn chặn (khởi phát sớm sau cảnh báo ở lâm bồn kỳ vẫn bị miễn chặn).

Mô hình không nên lấy áp lực tử cung mà ép sẩy thai hoặc giục sinh: muốn sẩy thai hay giục sinh thì theo truyện dùng can thiệp sinh sản (thuốc phá thai, thuốc giục sinh trong danh lục, hệ thống gieo thành bại) hoặc `bsAbortion`, giục sinh của `bsExtendPregnancy` (xử trí đã có kết quả chắc chắn). Dùng thuốc giục sinh trong tiền triệu và giai đoạn chuyển dạ 1, 2 là tăng cường cơn co: áp lực tử cung kéo tới ít nhất 75% / 85% / 95% giới hạn, đã cao hơn thì không động; cơn co mạnh lên, đau theo công thức áp lực tử cung mà tăng theo.

Từ lâm bồn kỳ tới giai đoạn chuyển dạ 1, mô hình chính nhận lệnh cấm “chưa vào giai đoạn chuyển dạ 2: cấm miêu tả thai sinh ra qua đường sinh”, cùng loại với lệnh cấm vỡ ối; sinh phẫu thuật như mổ bụng thì không chịu hạn chế này, truyện viết như thường được, mô hình theo dõi ghi `bsChildbirth`. Nếu truyện vẫn viết trước ra sinh tự nhiên thì mô hình theo dõi dùng `bsChildbirth` (`mode=natural`) đồng bộ một lần, ghi là sinh tự nhiên; đã ở giai đoạn chuyển dạ 2 thì đổi sang dùng `extract` đồng bộ từng thai. [Gợi ý rủi ro](../../scripts/tools.js), [xử lý khủng hoảng thực tế](../../scripts/tools.js). Sửa thẳng áp lực tử cung cũng cập nhật cảnh báo liên quan, xem [bsUpdateCharacterStatus](../../scripts/tools.js).

## Từ điềm báo sinh tới ra đời

Sinh tự nhiên vào tiền triệu chuyển dạ trước, rồi đi giai đoạn chuyển dạ 1, 2, 3; mỗi giai đoạn có phase nhỏ hơn. Giai đoạn chuyển dạ 1 là tiềm tàng, hoạt động, chuyển tiếp; giai đoạn 2 là thai hạ xuống, sinh ra và quãng nghỉ giữa các thai; giai đoạn 3 là tống xuất mô sau sinh (tên giai đoạn nội bộ “供养器官娩出”, tức sổ cơ quan nuôi dưỡng) và theo dõi sau sinh; từ 1.7.5 đổi thành tống xuất từng món, xem [dịch thai, độ khép cổ tử cung và mô sau sinh](#dịch-thai-độ-khép-cổ-tử-cung-và-mô-sau-sinh-175). Giai đoạn 1, 3 và quãng nghỉ giữa các thai dùng độ khó sinh trung bình của cả lứa; việc thai hạ xuống và sinh ra ở giai đoạn 2 tính từng thai, dùng độ khó sinh của chủng tộc chính thai đang sinh ra (vẫn nhân chỉnh theo số thai), cảm giác đau cũng đổi theo, nên đa thai khác chủng tộc thì mỗi thai sinh khó dễ khác nhau. [Danh sách phase](../../scripts/tools.js).

Tiền triệu chuyển dạ cố định 48 giờ (trục sinh nở biến tốc thì tính khác, xem [biến tốc cơ thể](#biến-tốc-cơ-thể)), không chịu ảnh hưởng của độ khó sinh: tiền triệu là tử cung chuẩn bị khởi phát, không liên quan thai có qua được đường sinh không. Số giờ chuẩn của chuyển dạ là giai đoạn 1 12 giờ, giai đoạn 2 2 giờ, giai đoạn 3 0.5 giờ, số thai tăng thì có giờ thêm; ngưỡng thực tế còn chịu ảnh hưởng của `birthDifficulty`, kinh nghiệm sinh tự nhiên đã có, ngôi thai và cân nặng thai. Giai đoạn 1 chia 50% / 35% / 15%; giai đoạn 2 đơn thai thì hạ xuống và sinh ra chia 60% / 40%. Theo dõi sau sinh ít nhất 2 giờ. [Hằng số giai đoạn](../../scripts/stage_config.js), [phép tính ngưỡng](../../scripts/tools.js).

Mỗi lần đẩy thời gian cộng dồn `laborHours` thực tế, rồi tăng `effectiveLaborHours` theo áp lực tử cung, ham muốn, ngôi thai và tắc nghẽn. Chế độ sinh nở chân thực khi cơn co yếu có thể có tiến độ bằng không: áp lực tử cung chưa đạt 66% giới hạn thì đi theo sự kiện mỗi giờ, cứ qua một giờ tròn thì phán một lần, xác suất đình trệ là 1 − tỷ lệ áp lực tử cung, giờ bị đình trệ thì không có tiến độ, vẫn tính vào số giờ chuyển dạ (phần lẻ chưa tới một giờ dồn tới khi đủ mới phán), giai đoạn 3 thai đã sinh hết thì không phán. [Đình trệ mỗi giờ](../../scripts/tools.js). Tắc nghẽn cứng cần trợ sản hoặc sinh phẫu thuật; dù vào tiền triệu qua hết kỳ diên sản, giục sinh, khởi phát khi rời cảnh hay gỡ lỗi, áp lực tử cung đều được bù tới ít nhất 66% giới hạn, giống ngưỡng khởi phát tự nhiên khi có mặt; chế độ không chân thực khi áp lực tử cung đạt giới hạn và lần đẩy này qua giờ tròn thì có đường tiến nhanh (chuyển dạ bỗng tăng tốc, nhảy thẳng một giai đoạn, áp lực tử cung hạ về một nửa): phải đợi sản phụ hồi lại trước (mệt do rặn từ 20 trở xuống, cùng một vạch với thông báo “đã hồi lại”) mới kích phát, mỗi lần kích phát thì mệt +30, nên không nhảy liên tiếp được, giữa chừng nhất định phải nghỉ. [Các đoạn chuyển dạ](../../scripts/tools.js). Đau theo khoảng chuẩn của phase, còn chịu ảnh hưởng của độ khó sinh, cấp sinh lực và cấp áp lực tinh thần, tắc nghẽn, ngôi lưng sau và cảm giác đau tạm thời do trợ sản; trong chuyển dạ (trừ theo dõi sau sinh) cộng thêm mục áp lực tử cung ((tỷ lệ áp lực tử cung − 0.75) × 4: áp lực đầy +1, nửa áp lực −1), giai đoạn nào rặn tới kiệt sức thì tối đa +1; thai hạ xuống và sinh ra ở giai đoạn 2 thì cộng thêm cân nặng thai (+(cân nặng thai − 1), kẹp trong −0.5 tới +2), nghỉ −1. Cuối cùng giới hạn trong 0–10. [Phép tính đau](../../scripts/tools.js).

#### Độ lệch ngôi thai

Từ 1.8.0, năm phôi hình dùng chung một công thức ngôi thai, chỉ xét trục dài cơ thể lệch khỏi đường sinh bao nhiêu, đầu chúc xuống và đuôi chúc xuống như nhau. Cách ngôi thẳng gần nhất (0° hoặc 180°) trong 15° thì tính 0, từ 75° trở lên tính 1, ở giữa tuyến tính. Bất định hình không có phương vị cố định, luôn tính 0. Độ lệch của thai ngôi trước chia vào bốn chỗ, khi độ lệch là 1:

| Ảnh hưởng | Biên độ |
|---|---|
| Số giờ cần để hạ xuống và sinh ra | ×1.25 |
| Đau khi hạ xuống và sinh ra | +1.5 |
| Tích mệt do rặn | ×1.3 |
| Sa tử cung do rặn | ×1.5 |

Tắc nghẽn cứng do ngôi ngang của chế độ sinh nở chân thực được phán riêng, không chịu ảnh hưởng của bảng này. [Độ lệch và độ khó](../../scripts/tools.js).

#### Rặn / nghỉ

**Rặn / nghỉ (1.1.7, từ 1.8.0 đổi thành tự luân phiên)**: khi thai hạ xuống và sinh ra, không chỉ định rõ thì hệ thống luân phiên: rặn tới mệt 60 thì nghỉ, lui về 20 thì rặn tiếp. Trong lúc khó sinh cứng hoặc cơn co đình trệ của sinh nở chân thực, luân phiên tự động sẽ nghỉ suốt. Mô hình theo dõi dùng `action=push` hoặc `action=rest` của `bsAssistFetalPosition` chỉ định rõ rồi thì theo chỉ định, đang kẹt mà cố rặn là phí sức; vào giai đoạn kế có mặc định (thai hạ xuống, quãng nghỉ giữa hai thai, sổ cơ quan nuôi dưỡng, quan sát sau sinh) mới trở lại tự động. Thai không làm thay được; `bsUpdateCharacterStatus` chỉ quản tăng giảm trị số. Hệ thống không trừ sinh lực thay nhân vật, thể lực tiêu hao khi rặn do mô hình tự trừ theo truyện. Khi rặn thì mệt do rặn `pushFatigue` mỗi giờ +40 × cân nặng thai^1.5 × hệ số độ lệch ngôi thai (giai đoạn 3 không còn thai, tính theo cân nặng 1), khi nghỉ thì mỗi giờ −180 × (1.5 − tỷ lệ áp lực tinh thần) × min(1, 1.5 − tỷ lệ áp lực tử cung): càng bình tĩnh càng mau hết; cơn co dồn dập thì thở không kịp, áp lực tử cung đầy chỉ còn một nửa, từ nửa áp lực trở xuống thì không chiết khấu. Vì vậy áp lực tử cung trong chuyển dạ là chuyện được mất: càng cao chuyển dạ càng nhanh, nhưng càng đau, càng khó hồi; mô hình theo truyện hạ áp lực tử cung (thở thả lỏng, quãng giữa cơn co, giảm đau) thì đổi được đau nhẹ, nghỉ hiệu quả hơn, cái giá là chuyển dạ chậm lại; thay đổi áp lực tử cung phải đặt trước `bsPassedTime` của quãng thời gian đó thì quãng đó mới kết toán theo áp lực mới. Mệt không về không khi đổi giai đoạn, vào pha tiềm tàng (bắt đầu một lần sinh) thì về không, hết sinh nở thì xóa. Hiệu quả từng giai đoạn và mặc định khi vào:

| Giai đoạn | Mặc định khi vào | Rặn | Nghỉ |
|---|---|---|---|
| Giai đoạn chuyển dạ 1 (pha tiềm tàng, hoạt động, chuyển tiếp) | Nghỉ | Phí sức: chỉ tích mệt, tiến độ như thường | Như thường |
| Giai đoạn chuyển dạ 2・thai hạ xuống, sinh ra | Tự luân phiên, bắt đầu từ rặn | Mệt từ 60 trở xuống thì hết tốc độ, 60→100 thì hiệu suất từ 1 giảm tuyến tính tới 0.2 | Chỉ nhờ cơn co, tốc độ 0.1 lần |
| Giai đoạn chuyển dạ 2・quãng nghỉ | Nghỉ | Phí sức | Như thường |
| Giai đoạn chuyển dạ 3・sổ cơ quan nuôi dưỡng | Nghỉ | Tốc độ 2 lần, cũng chịu ảnh hưởng hiệu suất do mệt | Như thường |
| Giai đoạn chuyển dạ 3・theo dõi sau sinh | — | Không nhận | Không nhận |

Hạ xuống, sinh ra và sổ nhau thai mô phỏng mỗi bước 5 phút, tới ngưỡng giai đoạn thì dừng, thời gian còn lại giao cho giai đoạn sau; điểm chuyển của luân phiên tự động tính tới đúng thời khắc, độ dài bước đẩy không ảnh hưởng kết quả; giai đoạn phí sức thì chỉ tính mệt. Trong chế độ sinh nở chân thực, lúc đình trệ do cơn co yếu và khó sinh cứng (bị cản ở lối vào, kẹt vai) thì tiến độ không động, chỉ định rõ là rặn mới tích mệt, còn lại đều là nghỉ và tan mệt. Khi chỉ định rõ là rặn, rặn tới 60 thì thông báo “rặn không nổi nữa” (rặn phí sức thì là “phí sức tới kiệt”), nghỉ xuống từ 20 thì thông báo “đã hồi lại”; luân phiên tự động thì đổi dùng lời kể kiểu “mệt thì nghỉ, hồi lại rồi rặn tiếp”. Đau: lúc hạ xuống và sinh ra thì xét cân nặng thai và độ lệch ngôi thai, nghỉ thì trừ một; giai đoạn nào rặn tới kiệt sức đều đau hơn. Giai đoạn 3 thai đã sinh hết thì `bsAssistFetalPosition` vẫn được gửi cho mô hình. Đơn thai Nhân tộc ngôi đầu, áp lực tử cung hơi cao, luân phiên tự động ở cân nặng bình thường gần như không phải nghỉ, cân nặng 1.5 lần thì nghỉ khoảng 3 lần, 2 lần thì khoảng 8 lần, 3 lần thì khoảng 24 lần. Quy tắc cũ “cân nặng thai từ 1.5, sinh lực không đủ thì hạ xuống chậm lại” được rặn / nghỉ thay thế. Khối giai đoạn ở trang Theo dõi hiển thị “đang rặn / đang nghỉ”, độ sáng biểu thị mệt (năm mức), rặn tới từ 80 thì nhấp nháy chậm, chữ gợi ý có con số chính xác. [Rặn / nghỉ](../../scripts/tools.js).

**Rặn và sa tử cung (1.8.0)**: phần nặng thêm của giai đoạn chuyển dạ 2 chỉ tính số giờ thực sự rặn, mỗi giờ `0.05 × tỷ lệ áp lực tử cung × (1 + mệt / 100)`, áp lực tử cung chưa đạt 66% giới hạn thì không tính, rồi nhân độ lệch ngôi thai và hệ số dễ sa lúc đó. Lúc nghỉ, lúc kẹt mà tự nghỉ, trước khi vào chuyển dạ và sau khi sinh xong đều không tính, vẫn hồi phục tự nhiên như thường. Trước đây là xét giai đoạn lúc đẩy xong, coi cả quãng thời gian là rặn, hoặc cả quãng đều không tính. Các trị số khi sinh qua âm đạo, giật mạnh khi đang khóa (0.3) và ghi theo truyện thì không đổi. Phần nặng thêm do tình dục xem [sa tử cung do kiếm lớn hơn vỏ](reproductive-tracking.md#sa-tử-cung-do-kiếm-lớn-hơn-vỏ). [Sa tử cung](../../scripts/prolapse.js).

Từ 1.8.1, khi hậu môn độc lập, rặn ở giai đoạn chuyển dạ 2 lấy thêm một nửa lượng nền nặng thêm của sa tử cung, rồi nhân hệ số dễ sa của hậu môn. Phần sa tử cung vốn phải chịu vẫn tính đủ.

`bsAddSperm action=insert` trong tiền triệu chuyển dạ thì đẩy thai dẫn đầu lên trên, kéo dài thêm một phần tư thời lượng tiền triệu ban đầu; ở giai đoạn 1 khi đã vào khung chậu thì gây đau; ở giai đoạn 2 khi ở đường sinh hoặc vị trí lọt đỉnh thì lùi 30% hoặc 50% “số giờ cần của đoạn chuyển dạ này” (nhiều nhất lùi về đầu đoạn), và mòn màng thai của thai ngôi trước 25 hoặc 50 điểm; ngôi trước đã ra (độ sâu 3) hoặc kẹt vai thì không có gì để đẩy. Chế độ không chân thực thì lượng lùi nhân thêm 0.6. `deposit` trong tiền triệu thì rút ngắn một phần tám thời lượng tiền triệu ban đầu. Tác dụng tính theo mỗi lần đưa vào hoặc lắng đọng. [Thúc đẩy lên và thúc chín](../../scripts/tools.js), [công cụ nguồn tinh](../../scripts/tools.js).

Thai sinh ra thì bị gỡ khỏi mảng thai, lập ghi chép con cái và cập nhật kinh nghiệm sinh; cuối cùng vào hồi phục hậu sản, số ngày hồi phục ghi vào `bio.recoveryDays`. Dùng thẳng `bsChildbirth`, `bsAbortion` thì có logic công cụ riêng, khác đường đẩy thời gian tự nhiên. [Ra đời và ghi chép con cái](../../scripts/tools.js), [sinh trực tiếp](../../scripts/tools.js), [công cụ sẩy thai](../../scripts/tools.js).

Từ 1.8.1, khi sinh tự nhiên qua đường sinh, hậu môn độc lập mỗi thai cộng `0.6 × cân nặng thai (kẹp trong 1～3)`, rồi nhân hệ số dễ sa. Đẩy thời gian tự nhiên và sinh tự nhiên bằng `bsChildbirth` đều kết toán; sinh phẫu thuật không có khoản nặng thêm này. [Sinh ra và sa hậu môn](../../scripts/anal_prolapse.js).

Tiến độ hồi phục hậu sản ở trang Tổng quan dùng `bio.recoveryDays` lưu của nhân vật đó, thiếu thì mặc định 56 ngày; ví dụ đã hồi phục 10 ngày, tổng kỳ 56 ngày thì hiển thị `10 / 56 ngày`, hồi phục không ngày thì hiển thị “không cần hồi phục”. Hồi phục hậu sản không hiển thị xem trước thụ tinh tự nhiên. Đồng hồ, mẫu số, phase chuyển dạ và cách hiển thị giai đoạn không có kỳ hạn cố định xem [đối chiếu tiến độ giai đoạn](../v110-ui-stage-progress.md).

Số ngày hồi phục hậu sản được định ngay lúc sinh hoặc sẩy thai, sau đó không đổi: `56 × hệ số hồi phục × hệ số sinh lực × hệ số đã sinh × hệ số số thai × hệ số tử cung mất trương lực × hệ số thai to`. Hệ số hồi phục chỉ xét chủng tộc của mẹ (lai lấy trung bình, loại phái sinh không ảnh hưởng), sửa được theo chủng tộc trong Bách khoa; sinh lực cấp 1～7 lần lượt là 1.5 / 1.3 / 1.15 / 1 / 0.9 / 0.85 / 0.75; đã sinh thì tính theo số lần sinh tự nhiên và phẫu thuật trước lần này, con so 1, 1～3 lần 0.9, từ 4 lần 1.1; hệ số số thai là `1 + 0.15 × (số thai sinh ra lần này − 1)`, tối đa 2, không tính noãn kèm. Tử cung mất trương lực mỗi cấp làm bội số thêm 0.1. Thai nặng nhất sinh ra lần này là thai to thì nhân 1.1, thai siêu to thì nhân 1.2, còn lại nhân 1. Sẩy thai thì nhân thêm tỷ lệ tiến trình thai `ngày thai hữu hiệu / 280`, ít nhất 1/4. Cả lần mang thai kết thúc ở tiền phôi kỳ (sẩy thai, phá thai, `bsAbortion`) thì không vào hồi phục hậu sản, vào thẳng ngày 0 của kỳ kinh nguyệt, không căng sữa, không có cơn co sau sinh, kinh nghiệm sẩy hoặc phá thai vẫn ghi. Tốc độ thai kỳ, độ khó sinh, sức chịu tải và phôi hình đều không tham gia. [Công thức](../../scripts/race_config.js), [tính ngay lúc sinh / sẩy thai](../../scripts/tools.js).

### Chuyển dạ kết toán theo giờ

Từ 1.8.0, chuyển dạ đẩy một lần mấy giờ hay chia thành mấy lần đẩy đều kết toán theo cùng một thứ tự:

- **Sự kiện mỗi giờ**: mỗi giờ kết toán trước thai động, đổi chỗ, xoay thẳng và tranh lối vào, rồi mới đi phần chuyển dạ của giờ đó. Tranh lối vào mà giằng co thì giờ sau so lại.
- **Hạ xuống kéo dài**: khi trừ vỏ trứng, ngưỡng của đoạn thai hạ xuống giảm theo. Qua vạch “ngưỡng × 2” thì cứ 1 phút tính lại một lần theo vỏ lúc đó. Khi màng trong của trứng màng mỏng mỏng đi thì cũng vậy.
- **Hao mòn màng trong**: tính theo số giờ trôi qua, không có mức sàn hay trần cho từng đoạn.
- **Sau khi sinh ra một thai**: độ khó sinh và gánh nặng thai nhi tính ngay theo số thai còn lại.
- **Giữa chừng tiền triệu mà vào chuyển dạ**: ngày thai dừng ở khắc tiền triệu kết thúc.
- **Kết toán tuần thai**: sức khỏe của mỗi tuần chỉ kết toán một lần. Trước đây phần lẻ của ngày thai làm cùng một tuần kết toán hai lần, trong thai kỳ cũng xảy ra.

Có ba việc giữ nguyên. Sinh gấp mỗi lần đẩy chỉ phán một lần, khi xảy ra thì dùng hết cả quãng thời gian. Cơn co đình trệ của sinh nở chân thực vẫn xếp số giờ đình trệ lên đầu lần đẩy này. Khi vừa xảy ra kẹt vai thì lần đẩy này dừng ở đó, thời gian còn lại không tính tổn thương. Trong ba trường hợp này, độ dài của lần đẩy vẫn ảnh hưởng kết quả.

### Dịch thai, độ khép cổ tử cung và mô sau sinh (1.7.5)

Ở trang “Thai kỳ” của điện thoại nhỏ, bấm danh sách ở góc trên bên trái sơ đồ tử cung để chuyển giữa “thai nhi” và “cơ quan dinh dưỡng”.

- Mở thẻ thai để xem trạng thái màng vỏ và dịch thai. Thai chung túi sẽ ghi thứ tự thai nhìn thấy được của nhau, dùng đánh giá của cùng một bể. Sau khi nở trong tử cung, thẻ thai chỉ liệt kê tình hình cấp sữa từng thai, lượng sữa trong khoang tử cung đặt ở trang cơ quan dinh dưỡng.
- Trang cơ quan dinh dưỡng liệt kê mỗi cơ quan nuôi thai nào. Vào giai đoạn chuyển dạ 3 thì chọn sẵn trang này, món đầu hàng hiển thị tiến độ tống xuất, các món sau hiển thị đang đợi. Dưới hình chỉ giữ thay đổi của lượt này và gợi ý bị cản. Nhảy thời gian vào thẳng hồi phục hậu sản thì vẫn xem được các mô đã tống xuất trong lượt này.
- Bấm kính lúp góc dưới bên trái hình để xem cổ tử cung. Nút nhầy lần lượt hiện nguyên vẹn, mỏng đi và rủ sợi, lỏng ra và rơi. Bịt diên sản thì vẽ riêng khóa tinh thể. Nút rơi không có nghĩa là cổ tử cung mở hết. Bấm kính lúp lần nữa hoặc nhấn Esc để đóng.

Ở trang “Gỡ lỗi” trong “Biến” của nhân vật, sửa riêng được số mililit của một bể hoặc độ khép cổ tử cung. Sửa lượng dịch không kích phát vỡ màng. Giai đoạn chuyển dạ 3 thì chỉnh được số giờ hữu hiệu của món đầu hàng, hoặc thay cả danh sách chờ tống xuất bằng một món hoặc một tổ hợp. Thay thì đặt lại tiến độ của món hiện tại. Tổ hợp lần lượt là mảnh vỏ, màng sót lưu lại mức nhẹ và nhau thai lưu lại cấp ba.

**Dịch thai**: mỗi bể một lượng còn lại thực tế V. Bể chia ba loại: nước ối từng túi `s<sacId>` / `e<embryoId>`, dịch trong vỏ, dịch khoang tử cung sau khi nở `cavity`. Có tính là dịch khoang tử cung không thì xét thai có thực sự nở trong tử cung không, không xét chủng tộc của mẹ.
- Lượng bình thường N suy từ đường cong tuổi thai, lượng thai và cân nặng thai; chung túi, chung vỏ thì nhân n^−0.2.
- Mục tiêu T = N × khuynh hướng cá thể × hệ số cung cấp. Khuynh hướng cá thể cố định theo mã nhận dạng thai kỳ này và hạt giống phôi, không rút lại mỗi lượt.
- Hệ số cung cấp: nước ối do nhau thai cung cấp dùng công thức tách min(√1.2, (0.7 + 0.3C) × √P).
  - C = clamp(phần chia × chen chúc, 0, 1.2): đa thai chia nhau ăn chỉ chiếm ba phần mười trọng số, đa thai bình thường không còn gần như đều bị phán thiểu ối. Phần chia dùng bản chụp dinh dưỡng, không tính lại quá tải.
  - P = clamp(hiệu suất × độ nguyên vẹn × vị trí × đè ép, 0.5, 1.2): bản thân nhau thai tốt xấu.
  - Thai chuyển noãn sinh chưa chuyển vỏ thì phần bù của dự trữ chỉ tính một lần: đè ép đổi thành 1 − (1 − đè ép) × chỉnh đè ép của dự trữ, rồi nhân phần cộng cung cấp của dự trữ.
  - Dịch trong vỏ, dịch khoang tử cung, dịch cộng sinh và nước ối khác vẫn dùng √(nuôi dưỡng sau khi kẹp biên). Phần nuôi dưỡng cho thai lớn, dịch trong vỏ, sữa tử cung và công thức cộng sinh đều không đổi. [Công thức tách](../../scripts/gestation_fluid.js).
- Mỗi lần đẩy thời gian thì cắt đoạn theo giờ tròn của truyện, lấy nghiệm đóng của dV/dt = a(T − V) − kV, nên đẩy 6 giờ một lần và chia sáu lần thì kết quả như nhau. Bù lại a = tốc độ thai hữu hiệu / 24, vào chuyển dạ rồi thì là 1/24. Rò ra k chỉ xuất hiện ở màng ối đã vỡ và dịch khoang tử cung, đổi theo độ khép, áp lực tử cung, ngôi trước hạ xuống.
- Lần đầu vỡ màng thì bể đó trào một lần 30%, chỉ trừ một lần.
- **Thời điểm sự kiện trong cùng một lần đẩy** (giai đoạn bốn của 1.7.5): gặp các sự kiện sau thì kết toán dịch thai tới đúng thời điểm sự kiện trước, rồi tính thời gian còn lại theo bể và nuôi dưỡng mới, không lấy trạng thái cuối đoạn áp cho cả đoạn. Nên đẩy 6 giờ một lần và chia 6 lần thì lượng dịch sau vỡ màng và sau khi sinh ra như nhau.
  - Nở và chuyển vỏ: cuối đoạn của sổ dinh dưỡng.
  - Mòn thủng vỡ màng trong đoạn chuyển dạ: theo hao mòn tuyến tính mà tính ra thủng ở phần mấy của đoạn.
  - Đổi phân kỳ, sinh ra, đổi ngôi trước: cuối mỗi đoạn chuyển dạ.
- **Gợi ý rò liên tục**:
  - Cộng dồn đủ 5 mL mới báo; sau đó cách ít nhất 60 phút truyện, hoặc tốc độ chảy gấp đôi, giảm xuống dưới một nửa thì báo lại.
  - Chính văn mô tả định tính theo nguồn, không viết số mililit. Nước ối và dịch khoang tử cung cùng rò thì liệt kê riêng.
  - Con số để ở tóm tắt lượt này trên điện thoại và công cụ gỡ lỗi.
- **Gộp ra máu báo và vỡ ối**: lấy lô công cụ làm ranh giới. Ra máu báo và vỡ ối cùng lô thì chỉ diễn một lần vỡ ối lẫn máu.
- Khi nở thì dịch trong vỏ chuyển nguyên lượng vào khoang tử cung. Sau khi nở chưa đủ 1 ngày thai hữu hiệu, nếu V < 0.7N ≤ T, có bù lại và không rò ra thì màn hình viết “sau khi nở đang bổ sung”.
- Khi chuyển vỏ thì phần dịch thừa thu một lần về N.
- Khi sinh ra thì phần chia của thai đó để lại cho anh em cùng bể còn trong tử cung.
- Bản lưu cũ thiếu giá trị thì bù bằng N (đã vỡ thì bù 0.3N), giữ số 0 hợp lệ.
- **Sự kiện nước ối tăng / giảm**: `target=fluid` của `bsReproductiveCare` (trước 1.7.6 là `fluid_increase` / `fluid_decrease` của `bsFetalEvent`, lời gọi cũ vẫn dùng được) sửa một lần V của bể nước ối, không thêm biến lâu dài nào, sau đó tự nhiên tiến về mục tiêu T cũ.
  - Biên độ là nhẹ 10%, vừa 25%, nặng 50% lượng bình thường N của bể, hướng do kind quyết định, sàn là 0. Không động màng thai, sức khỏe, thân hòa và nhau thai.
  - `fetusIndex` chỉ túi ối chứa thai nhìn thấy được, chung túi thì chỉ tính một lần; lược thì mỗi túi ối một lần. Dịch trong vỏ, dịch khoang tử cung, dịch cộng sinh, thai trong của thai trong thai và số thứ tự không hợp lệ thì không nhận.
  - Cùng bể cùng ngày cùng loại chỉ kết toán một lần, nhận dạng bằng thành viên của bể: thai đầu tiên của túi chung sinh ra rồi thì khóa bể đổi từ `s<túi>` sang `e<thai>`, vẫn nhận ra. Phát lại `sourceId` thì không tính lại.
  - Chỉ ghi thay đổi mới xảy ra trong truyện mà hệ thống chưa kết toán. Khám thai chỉ nhìn ra vốn đã nhiều hay ít, trạng thái kéo dài, vỡ ối và rò dịch thì không ghi.
  - `effects[thai đầu].fluidMl` của ghi chép sự kiện là số mililit tăng giảm thực tế (giảm tới đáy thì ghi thêm `floored`), khi chỉ một phần bể có hiệu lực thì tin trả về liệt kê bể không đổi.
  - Phần giảm của bể đã vỡ, và phần tăng giảm của bể vừa vỡ trong lô này, mặc định bỏ qua, vì phần trào lần đầu và chảy ra đã được kết toán; `independentCause: true` thì mới cho qua. Bể nguyên vẹn kết toán như thường.
  - Tin trả về chỉ gọi bằng số thứ tự nhìn thấy được, không viết khóa bể; bể của thai chưa nhận ra thì vẫn tính, nhưng không viết vào tin trả về.
- [Chia bể và chuyển đổi](../../scripts/gestation_pools.js), [công thức thuần](../../scripts/gestation_fluid.js), [kết toán](../../scripts/tools.js).

**Bụng bầu và thai máy**:
- Bụng bầu cộng thêm vào công thức cũ 0.8 × (ΣV − B) / 800, kẹp trong 0–15. B là nền ngoại hình của thai sinh cùng tuổi, cộng từng thai. Nên thai sinh bình thường không đổi; sau khi nở bù đủ dịch khoang tử cung thì to ra, chuyển vỏ thu dịch thì co lại, vỡ ối thì nhỏ đi nhưng thai vẫn còn. Độ vừa của quần áo đọc cùng một giá trị.
- Thai máy có ba bội số, tính theo r = V/N của bể chứa nó:
  - Bội số hoạt động √r: ảnh hưởng gợi ý thai máy và sự kiện hằng ngày ngoài ống kính.
  - Bội số xoay ngôi r^0.65: ảnh hưởng lượng lệch xoay mỗi ngày trong thai kỳ.
  - Bội số va đập 1/√r: chỉ chỉnh cảm giác đau do lực đá mà người mẹ cảm nhận.
- Ba bội số chỉ cho thai cử động tự do được; các giới hạn sẵn có như vỏ kín, nằm trong thân vật chủ được ưu tiên.

**Độ khép cổ tử cung** `pregnant.cervicalSeal` (0–100):
- Hao hụt tự nhiên mỗi giờ = tỷ suất giai đoạn × (0.5 + 1.5u²) × (1 + 0.35 max(0, b − 1)) × (1 + 0.5d).
- Tỷ suất giai đoạn lần lượt là: thai kỳ cuối 0.01, lâm bồn kỳ 0.06, quá hạn 0.15, tiền triệu chuyển dạ 1.2, pha tiềm tàng 3, pha hoạt động 8, pha chuyển tiếp 15. Thai kỳ đầu, giữa và từ giai đoạn chuyển dạ 2 là 0.
- Thai kỳ tính theo thời gian thai hữu hiệu, từ tiền triệu tính theo số giờ thực tế, kỳ diên sản đóng băng, từ giai đoạn chuyển dạ 2 thì về không. Điểm chuyển phân kỳ chuyển dạ do việc đẩy chuyển dạ báo lại, một lần đẩy qua nhiều phân kỳ cũng tính theo số giờ thực tế của từng phân kỳ.
- Thai kỳ giữa và cuối còn tính thêm thai kỳ quá tải, thai ở vị trí thấp đè ép cục bộ và đa ối. Mỗi ngày hao hụt thêm tối đa 1 điểm, tính theo ngày thai hữu hiệu. Quá tải thì hiệu chỉnh bằng gánh nặng thường trạng của chủng tộc mẹ cùng tuổi thai, đè ép cục bộ thì tính theo lượng thai lúc đó lớn nhất trong các thai ở vị trí thấp, và chỉnh mốc cho người mẹ có thai bẩm sinh lớn. Nước ối chung túi chỉ tính một lần, dịch trong trứng, môi chất cộng sinh và sữa tử cung không tính vào. Nhau thai tiền đạo không làm cổ tử cung hao hụt thêm.
- Khi đồng hồ sinh nở đã cho phép khởi phát, độ khép dưới 40 thì hạ tuyến tính ngưỡng cảnh báo và ngưỡng khởi phát. Độ khép 20 thì lần lượt là 40% và 56%, xuống 0 thì lần lượt là 30% và 46%. Tiền triệu vẫn bắt đầu từ 48 giờ.
- Thai kỳ cuối mà đồng hồ sinh nở chưa mở, độ khép dưới 20 thì có cơ hội độc lập vào tiền triệu. Chưa có chỉnh của dưỡng thai thì tỷ suất nguy cơ mỗi ngày thai hữu hiệu là 0.025 × (1 − độ khép / 20)². Độ khép cố định là 0 thì xác suất một ngày thai hữu hiệu khoảng 2.47%. Miễn sẩy thai ngăn được sinh non. Đường này phán ở cuối đoạn khi đẩy thời gian, không vỡ ối thẳng hay bỏ qua tiền triệu. Đoạn vắt qua cửa sổ khởi phát thì chỉ tích lũy nguy cơ trước khi cửa sổ mở, hiệu quả dưỡng thai dùng chỉnh của đồng hồ sinh nở.
- **Thiểu năng cổ tử cung (thai kỳ giữa)**: thai kỳ giữa dùng cùng tỷ suất nguy cơ mà tích lũy riêng. Khi kích phát thì cổ tử cung mở ra không đau, cả lần mang thai cùng sẩy (gồm thai chưa nhận ra), kết toán theo sẩy thai sẵn có: kinh nghiệm sẩy thai +1, số ngày hồi phục hậu sản tính theo sẩy thai, xóa trống thai kỳ. Miễn sẩy thai ngăn được, dưỡng thai dùng chỉnh của đồng hồ mà chiết khấu, thời gian hữu hiệu đóng băng thì không tích lũy. Một lần đẩy vắt từ thai kỳ giữa sang thai kỳ cuối thì hai đoạn phơi nhiễm gộp gieo một lần, kích phát thì tính là sinh non (vào tiền triệu chuyển dạ).
- **Cảnh báo mềm sớm**: ở thai kỳ giữa, và ở thai kỳ cuối khi đồng hồ sinh nở chưa mở, độ khép đi xuống qua 40 hoặc 20 thì cảnh báo, một lượt chỉ báo vạch thấp nhất đã qua. Qua 40: tuyến chính viết bụng trĩu căng, dịch tiết nhiều lên, thông báo gợi ý có nguy cơ sẩy thai / sinh non; qua 20: tuyến chính viết bụng dưới từng cơn trĩu xuống, dịch tiết loãng và phớt hồng, thông báo gợi ý có thể sẩy thai / sinh non bất cứ lúc nào, mềm rồi thì không thu lại được. Có miễn sẩy thai thì thông báo ghi thêm là được bảo hộ. Gợi ý chất nhầy và ra máu báo khi qua 60, 40, 0 vẫn như cũ.
- **Dưỡng thai**: hao hụt độ khép trong thai kỳ (tỷ suất giai đoạn cộng hao hụt thêm) nhân 0.7 / 0.5 / 0.3 (nhẹ / thường / mạnh), tính theo điểm giữa mỗi giờ có hiệu lực thuốc không. Chỉ làm chậm, không hồi lên, từ tiền triệu chuyển dạ thì vô hiệu.
- **Nhịn lại về thai kỳ** (1.7.6): khi chuyển dạ không chân thực đẩy lùi tiền triệu tới mức quay về thai kỳ, thì bù lại độ khép hao hụt tự nhiên của lần tiền triệu này. Hao hụt vốn có và phần lỏng do thuốc thì vẫn giữ; chỉ kéo dài thôi, nâng lên trong chuyển dạ chân thực, và bản lưu cũ không có ghi chép thì không bù.
- **Chủ động sửa chữa** (1.7.6): xem [xử trí sinh sản](#xử-trí-sinh-sản).
- **Giục sinh**: mỗi lần dùng thuốc thì trước hết độ khép giảm thẳng 10 / 20 / 30, khởi phát hay không đều giảm. [Thuốc giục sinh](settings-and-encyclopedia.md#danh-lục-dược-phẩm).
- Ước lượng thường trạng: [kịch bản ước lượng](../../tools/estimate-v175-cervix.mjs) đẩy từng ngày bằng động cơ thật. 151 chủng tộc ở số thai thường trạng, cân nặng thai chuẩn và sức chịu của chủng tộc thì nguy cơ sẩy thai kỳ giữa và sinh non trước khi đồng hồ mở ở thai kỳ cuối đều là 0.
- Cân bằng chủng tộc (1.7.5): chủng tộc sống dưới nước đẻ nhiều trứng, sức chịu thấp vốn một lần cao trào đầy trứng là có thể sẩy thai hoặc sinh non, nên tăng `breedTolerance`: Hải Quát Du tộc 0.25 → 0.65, Thủy Mẫu tộc 0.5 → 0.65, Scylla 0.3 → 0.45, Hải Mã tộc 0.4 → 0.8. Số thai an toàn và số thai còn nguy cơ sau khi chỉnh (sẩy thai kỳ giữa / sinh non thai kỳ cuối):
  - Hải Quát Du tộc 6 thai 0 / 0, 8 thai 0 / 55%, 10 thai 11% / 68%;
  - Thủy Mẫu tộc 8 thai 0 / 0, 10 thai 0 / 10%, 12 thai 11% / 48%;
  - Scylla 4 thai 0 / 0, 5 thai 0 / 7%, 6 thai 11% / 41%;
  - Hải Mã tộc 5 thai 0 / 0, 6 thai 0 / 8%, 7 thai 11% / 41%.
- Chủng tộc còn giữ nguy cơ: Đại Thú tộc (chủng tộc có túi ấp, sức chịu 0.01) song thai ở thai kỳ cuối khoảng 42% khởi phát sớm để vào túi, từ tam thai thì ở thai kỳ giữa khoảng 15%; Quái Thực loại, Độc Cư Trùng Nhân sức chịu bình thường, chỉ kích phát khi trong một chu kỳ hai lần cao trào đầy trứng (9–12 thai).
- Nguyên tắc thiết kế: chủng tộc không có túi ấp mà rụng trứng thêm khi cao trào ≥ 2 thì sức chịu về nguyên tắc ≥ 0.45, rụng trứng thêm ≥ 4 thì về nguyên tắc ≥ 0.65; một lần cao trào đầy trứng cộng một cặp cùng trứng (1 + rụng trứng thêm + 1 thai) không được xảy ra sẩy thai kỳ giữa. [Kiểm thử hàng rào chủng tộc](../../tests/species_cervix_guard_175.test.mjs) kiểm tra từng tộc.
- Đi xuống qua 60 thì chất nhầy nhiều lên; qua 40 thì ra máu báo (cùng lượt đã vỡ ối thì đổi thành vỡ ối lẫn máu); tới 0 thì nút nhầy rơi hoàn toàn. Một lần qua nhiều vạch thì gộp thành một câu. Độ khép chỉ đi xuống, phán riêng với chuyển dạ, về không cũng không cưỡng ép vỡ màng hay khởi phát.

**Giai đoạn chuyển dạ 3 tống xuất từng món**: `pregnant.afterbirth` là danh sách chờ tống xuất duy nhất, mỗi món ghi `{ id, type, severity }`.
- Nguồn:
  - Khi thai liên kết cuối cùng sinh ra thì đăng ký nhau thai và nhân cộng sinh.
  - Ra đời còn vỏ thì phán mảnh vỏ, ra đời còn màng thì phán màng sót, nở trong tử cung thì để lại màng sót ứng viên, chuyển vỏ thành công thì phán tàn dư chuyển hóa.
  - Cùng khóa nguồn chỉ đăng ký một lần. Đường không phải sinh ra như bị hấp thu, bị nuốt ăn thì không đăng ký.
- Việc giữ lại và cấp lưu lại (0 bình thường, 1 nhẹ, 2 nặng, 3 cài chặt) mỗi thứ gieo một lần bằng hạt giống thai kỳ này, khóa nguồn và công dụng, đổi tầng, lưu nạp, thử lại đều không gieo lại. Nhân tố phán định gồm: phẫu thuật, chấm dứt nhân tạo và sẩy thai trước đây (X), nhau thai tiền đạo (L), dùng chung (C), độ nguyên vẹn vỏ màng (D), số ngày sau khi nở (M). [Công thức phán định](../../scripts/gestation_fluid.js).
- Vào giai đoạn 3 thì định cấp cho màng sót ứng viên trước, rồi xếp theo cấp từ thấp tới cao, cùng cấp thì theo khóa nguồn. Danh sách trống thì vào thẳng theo dõi sau sinh; nếu không thì giai đoạn nội bộ là “供养器官娩出” (sổ cơ quan nuôi dưỡng), giao diện và chính văn gọi là “tống xuất mô sau sinh”.
- Mỗi lần chỉ tống món đầu hàng. Ngưỡng một món H = B × W × K × A:
  - B: ngưỡng giai đoạn chuyển dạ 3 cũ.
  - W: nhau thai và nhân cộng sinh 1, tàn dư chuyển hóa 0.5, mảnh vỏ và màng sót 0.25.
  - K: cấp 0, 1, 2 lần lượt là 1, 3, 8.
  - A = 1 / max(0.5, 1 − 0.1 × tử cung mất trương lực).
- Rặn vẫn làm nhanh hơn. Mỗi khi tống xong một món thì số giờ hữu hiệu của món hiện tại về không, thời gian còn lại tính tiếp món sau; số giờ chuyển dạ thực tế và mệt cộng dồn liên tục. Nhau thai hoặc nhân cộng sinh ra khỏi hàng thì cơ quan tương ứng trên thành tử cung bị gỡ cùng.
- **Kẹt cứng**: cấp 3 mà có mặt và bật sinh nở chân thực thì tiến độ dừng. Thời gian, mệt do rặn và hồi phục khi nghỉ vẫn tính, mỗi món lần đầu bị cản thì gợi ý một lần. Trang đầu Thai kỳ và trang cơ quan dinh dưỡng của điện thoại nhỏ chỉ rõ liên tục mô bị cản, nhắc rằng đợi hay rặn đều không gỡ được, phải lấy ra bằng phẫu thuật. Mô cấp ba còn xếp hàng thì chỉ ghi cấp lưu lại. Rời cảnh hoặc tắt sinh nở chân thực thì qua theo tốc độ cấp 2, giữ cấp cũ. Đường tiến nhanh của chế độ không chân thực và việc đồng bộ sinh tự nhiên cả thai cũng chỉ tống tới chỗ kẹt cứng, không xóa sạch thẳng.
- **Xử trí**: ở giai đoạn chuyển dạ 3 (thai đã sinh hết) gọi `bsChildbirth`:
  - `mode=surgical`: dọn hết mô chờ tống xuất, vào theo dõi sau sinh. Cách ra đời, con và thứ tự đều giữ, không tăng số lần sinh, danh sách đã trống thì từ chối.
  - `mode=natural`: đồng bộ phần mô tự tống ra, tống tới chỗ kẹt cứng thì dừng.
  - Sinh phẫu thuật cả thai trước giai đoạn 3 vẫn xử trí luôn như cũ.
  - Phẫu thuật mô sau sinh không cộng kinh nghiệm sinh hay phẫu thuật, cũng không để lại sẹo, không ảnh hưởng nhân tố sẹo X của thai sau; sinh phẫu thuật cả thai thì ghi kinh nghiệm theo quy tắc cũ.
- **Bản lưu cũ**: giai đoạn chuyển dạ 2, 3 mà thiếu danh sách thì nhau thai và nhân cộng sinh trên thành tử cung được nối lại theo cấp 0, giữ tiến độ hiện tại; đã ở theo dõi thì cho danh sách trống. Thời gian nở chưa rõ và kết quả chuyển vỏ cũ thì không truy bù.
- **Tiến độ**: `getStageProgress` khi “tống xuất mô sau sinh” chỉ tính món đầu hàng này (kẹt cứng thì dừng tại chỗ và ghi `blocked`), theo dõi sau sinh tính giờ riêng.
- **Gợi ý**: mô hình theo dõi nhận chữ từng món của `afterbirth` (loại, cấp, đang tống hay bị cản); tuyến chính chỉ khi tống ra hoặc bị cản mới nhận sự kiện “Vừa xảy ra”, và gọi theo món thực tế, không gọi chung là nhau thai.
- **Màn hình**: món đã tống xuất trong lượt này ghi ở `profile.afterbirthRound`, lấy lô công cụ làm ranh giới (đầu mỗi lô thì xóa trống). Mỗi khi tống một món thì phát màn `afterbirthExit { itemId, tissueType }`. Gỡ lỗi thì dùng `bsDebugSetAfterbirth`. Xem [màn tống xuất](../../scripts/uterus_gestation.js) và [phần cài đặt gỡ lỗi](../../scripts/tools.js).

### Cân nặng thai và chuyển dạ (1.7.1)

| Trường hợp | Phán định và hiệu quả |
|---|---|
| Bất xứng đầu chậu (`cephalopelvic`) | Có mặt, chế độ sinh nở chân thực, thai ngôi trước siêu to (cân nặng thai ≥ 2) của thai sinh hoặc noãn thai sinh khi vào khung chậu thì phán một lần và lưu kết quả. Xác suất chưa giảm là `min(0.4, 0.08 + 0.24 × (cân nặng thai − 2))`. Kẹt ở lối vào khung chậu thì chỉ xử lý được bằng sinh phẫu thuật của `bsChildbirth`, xoay ngôi, nâng lên, kéo ra đều không gỡ được. |
| Kẹt vai do thai to | Có mặt, chế độ sinh nở chân thực, ngôi trước của thai sinh ngôi đầu vừa ra, cân nặng thai ≥ 1.5 thì có thể kích phát thêm kẹt vai. Xác suất chưa giảm là `min(0.3, 0.05 + 0.14 × (cân nặng thai − 1.5))`, tồn tại song song với phán định kẹt vai cũ. |
| Sinh gấp do thai nhỏ | Cả hai chế độ sinh nở đều phán. Trong giai đoạn chuyển dạ 1 hoặc lúc hạ xuống, sinh ra ở giai đoạn 2, thai dẫn đầu nặng ≤ 0.67, áp lực tử cung đạt 66% giới hạn thì khi qua giờ tròn có cơ hội vượt nhanh một đoạn chuyển dạ. Mỗi giờ khoảng 4% khi cân nặng 0.67, 10% khi 0.5, 18% khi 0.33; đường này không xét cũng không tăng mệt do rặn. |
| Giai đoạn chuyển dạ 1 của thai nhỏ | Thai dẫn đầu nặng < 1 thì số giờ cần của giai đoạn chuyển dạ 1 nhân `√cân nặng thai`. |

Xác suất bất xứng đầu chậu và kẹt vai do thai to đều chia cho `max(1, sức chịu tải)`, rồi mỗi lần sinh tự nhiên đã có giảm 15%, tối đa giảm 45%. Thể hình của mẹ không giảm thêm xác suất. Đạt ngưỡng hơi lớn mà chưa đạt ngưỡng thai to thì cân nặng thai vẫn ảnh hưởng chuyển dạ, mệt do rặn và đau. [Phán định khó sinh và sinh gấp theo cân nặng thai](../../scripts/tools.js).

### Trứng màng mỏng và ra đời còn màng

Cả quả trứng chưa nở thì lấy tổng cân nặng thai của các thành viên cùng vỏ để tính số giờ chuyển dạ, đau và mệt do rặn, tổng cân nặng không bị cắt về giới hạn đơn thai 3, cũng không sửa cân nặng từng thai. Gánh nặng khi trứng màng mỏng qua đường sinh là `tổng cân nặng thai × (0.70 + 0.15 × độ nguyên vẹn màng trứng)`.

Hao hụt cơ bản ở tiền triệu chuyển dạ, vào khung chậu, xong giai đoạn chuyển dạ 1, vào đường sinh, lộ ngôi trước lần lượt là 0 / 0.05 / 0.10 / 0.15 / 0.20, mỗi nút chỉ mòn một lần. Hao mòn thực tế là `hao hụt cơ bản × clamp(√tổng cân nặng thai, 0.75, 1.5) × (0.85 + 0.30 × u)`, `u` là tỷ lệ áp lực tử cung trên giới hạn. Khi màng mòn thủng, còn trong tử cung thì nở tại chỗ; đã vào khung chậu mà chưa vào đường sinh thì thai ngôi trước cũ đi tiếp; đã vào đường sinh thì cả nhóm khóa lại, cùng sinh ra. Cả ba trường hợp đều ghi “rách màng trong chuyển dạ”. Cả quả giữ màng trứng mà ra đời thì mỗi con được bù `min(10, noãn hoàng còn lại × 10)` sức khỏe, ghi chép sinh ghi “ra đời còn màng”. Sinh phẫu thuật không trừ bù hao mòn đường sinh. [Công thức màng mỏng](../../scripts/ovovivi.js), [kết toán chuyển dạ và ra đời](../../scripts/tools.js).

### Cơn gò giả và nhận ra đang sinh

- **Cơn gò giả**: `bsAssistFetalPosition action=tighten`, dùng khi truyện viết bụng từng cơn căng lên, cứng lên. Có hiệu lực từ tuổi thai hữu hiệu đủ 20 tuần tới kỳ diên sản, cơn co từ tiền triệu chuyển dạ là thật, sẽ bị bỏ qua. Chỉ phát sự kiện màn hình `falseContraction`: sơ đồ tử cung không diễn, cận cảnh thân thể mang thai trong ba phút sau đó diễn vài lần co thắt không đều (bụng bầu thu lên, mặt tối bên sườn đẩy ra trước). Không đẩy chuyển dạ, không đổi áp lực tử cung và sức khỏe, không tốn sinh lực.
- **Nhận ra đang sinh**: tiền triệu và chuyển dạ là kết quả của hệ thống, không có nghĩa là nhân vật biết mình đang sinh. Lúc nào nhận ra thì giao cho mô hình phán theo trạng thái (quy tắc có cho tham khảo: người đã từng sinh phần lớn vừa vào giai đoạn chuyển dạ 1 là nhận ra, con so thường phải đợi vỡ ối hoặc cơn co đều và dày, giai đoạn 2 rất khó không nhận ra nhưng vẫn có thể tưởng là buồn đại tiện, sinh gấp thì có thể không kịp phản ứng), nhận ra thì ghi một mục nhận thức; tới khi sinh ra vẫn chưa nhận ra thì cũng kết toán như thường. Nhắc nhở chuyển dạ dùng cách viết trung tính (“chuyển dạ sắp bắt đầu (nhân vật chưa chắc nhận ra)”).

### Tổn thương thai khi chuyển dạ và ghi chép sinh (1.4.2)

- Cái bị trừ là tỷ lệ của giới hạn sức khỏe thai nhi, trong chuyển dạ không sẩy, thấp nhất dừng ở 1%: tắc nghẽn cứng thì 2 giờ đầu mỗi giờ 2%, sau đó 4%; thai hạ xuống vượt 2 lần số giờ dự tính của tộc đó thì mỗi giờ 1% (từ 1.8.0 chỉ tính số giờ thực sự dùng cho việc hạ xuống, thời gian chuyển sang sinh ra trong cùng một lần đẩy thì không tính; sinh gấp dùng hết cả quãng thời gian thì vẫn tính cả quãng); kẹt vai được trợ sản kéo ra thì một lần 2.5% (15% để lại chấn thương sinh); sinh gấp thì một lần 1.5% (10% để lại chấn thương sinh); chấn thương sinh không viết bộ phận và triệu chứng, giao cho mô hình miêu tả theo cơ thể của tộc đó. Phôi hình đẻ trứng thì đổi thành ghi vỏ trứng bị tổn hại, bất định hình giảm nửa, sinh phẫu thuật không trừ. [Tổn thương thai khi chuyển dạ](../../scripts/tools.js).
- Quá trình ghi ở `fetus.laborRecord` (số giờ, biến chứng, chấn thương sinh), khi theo dõi chỉ gửi chữ `labor`.
- Khi sinh ra, con có thêm `birth`: cách sinh, tuổi thai lúc sinh (< 259 ngày là sinh non, > 294 ngày là quá ngày), là thai thứ mấy (tổng mấy thai), biến chứng, chấn thương sinh, sức khỏe lúc sinh; và `prenatalLog`: định dạng cố định ghép từ yếu điểm tóm tắt thai kỳ, sự kiện của thai này và quá trình sinh, lượt sau do phần chỉnh lý tóm tắt ghi chép viết lại, thất bại thì giữ định dạng cố định.
- Đau do sinh sản: đau của sinh nở, thai kỳ, kinh nguyệt tính tức thời thành 0–10 kèm nguồn, lấy giá trị lớn nhất của các nguồn: chuyển dạ theo đau sinh; hai ngày đầu kỳ kinh nguyệt 3 / 2; thai máy lấy lực đá của thai mạnh nhất × 0.65 (cùng công thức lực với cận cảnh thân thể mang thai `getFetalKickStrength`); cơn gò giả 1 + 0.5 × lượng thai cả lứa (tối đa +2) + 0.5 × tỷ lệ áp lực tử cung; đau co sau sinh khởi điểm 1.5 + 0.5 × lượng thai đã sinh (tối đa 3), trong ba phần mười đầu của hồi phục hậu sản giảm về 0; cơn gò giả và thai đá nhau là đau tức thời, mỗi giờ truyện giảm nửa. Nguồn ngoài chuyển dạ cộng (4 − cấp sinh lực) × 0.5 + (cấp áp lực tinh thần − 4) × 0.25; khi có tăng ích “chịu đau” (1.7.6) thì thai máy và cơn gò giả cuối cùng ×0.8 nữa; chỉ dành cho miêu tả. Nhân vật có thể bật “đau tức là khoái” (`immune.painPleasure`), chỉ đổi miêu tả, không cộng ham muốn.

## Thai nhi đặc biệt

Chín tên của tag phôi, điều kiện sinh tự nhiên, chỉnh khi đăng ký và cách lưu, xem [tag phôi sinh ra thế nào](special-cases.md#tag-phôi-thai-được-sinh-ra-thế-nào). `embryoId` dùng để tham chiếu ổn định; ngưỡng cân nặng của thai vật chủ trong thai trong thai sinh tự nhiên là 1.25, thai trong được xử lý theo thai vật chủ, có thể được thả ra / liên động khi vỡ màng hoặc ra đời tương ứng. [ID phôi và quan hệ lồng](../../scripts/tools.js). Các đánh dấu này ảnh hưởng chia nhóm, hiển thị và ghi chép sinh, không nên chỉ dựa vào `fetuses.length` mà hiểu từng con số trên màn hình.
