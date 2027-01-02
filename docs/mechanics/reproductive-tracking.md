# Nhận thức sinh sản, tâm trạng và tránh thai

[Về mục lục cơ chế](README.md) · [Tham khảo toàn bộ công cụ](tool-reference.md)

## Ghi chép nhân vật và dữ liệu lâu dài

`bsRecordExperience` bắt buộc `female`, `action`, `time`. `female` chỉ định duy nhất một nhân vật đã đăng ký, cũng điền được thuần tinh phương; ngày tháng là chữ trong truyện, có thể dùng lịch hư cấu, hệ thống lưu riêng số phút tích lũy, chỉ số ngày truyện và nguồn, không lấy chữ ngày tháng để đẩy sinh lý.

| action | Tham số thêm | Nội dung ghi |
|---|---|---|
| `cognition` | `method`, `content`, tùy chọn `pin`, `belief`, `subject`, `psychology`, `parentalBasis` | Thêm vào `profile.cognitionRecords` của nhân vật (từ 1.8.3 thuần tinh phương cũng có phần của mình, không nhận `belief`); có `belief` thì cập nhật [nhận thức hiện tại](#nhận-thức-hiện-tại-176), `subject` là người khác thì ghi thành [suy nghĩ về việc người khác mang thai](#suy-nghĩ-về-việc-người-khác-mang-thai-176), không vào ghi chép của mình |
| `date/breakup` | `partner` | Danh sách hẹn hò `emotionalMates` thêm / bớt một người; từ 1.8.1, đối phương có hồ sơ thì hai bên đồng bộ |
| `marry/divorce` | `partner` | Danh sách hôn nhân `marriageMates` thêm / bớt một người; từ 1.8.1, đối phương có hồ sơ thì hai bên đồng bộ |
| `child` | `childIndex`, `name` | Tên của con đã sinh |
| `claim` | `fetusIndex` hoặc `childIndex` (chọn một), `content`, tùy chọn `selectedFather` | Nhận định cha của thai hoặc con: cập nhật người cha được nhận định, và thêm một ghi chép `paternityClaims` |

Ghi chép nhận thức được giữ cuộn qua các chu kỳ, có giới hạn lưu (mặc định 40 mục), phần ngoài cửa sổ gửi (không thuộc 8 mục gần nhất, không ghim) tích đủ 10 mục (trước 1.8.3 là 5 mục) thì gộp cả lô vào một tóm tắt `cognitionSummary`, vượt giới hạn lưu cũng gộp: số lần từng cách biết và ngày đầu cuối. Các mục đã gộp còn được yêu cầu chỉnh lý lúc kết thúc theo dõi viết thành điểm chính `notes`, theo cách hiểu của nhân vật mà viết hiện nay nhân vật tin điều gì (có biết mình mang thai không, số thai, cha của thai, tuổi thai, lời dặn thầy thuốc v.v., cùng chủ đề thì lấy bản mới nhất), sai cũng viết theo cái sai, không sửa thành sự thật; cách làm giống đống sự kiện thai nhi (xem [đống sự kiện](pregnancy-and-labor.md#đống-sự-kiện)). Từ 1.8.3, nguyên văn chưa viết thành điểm chính thì luôn gửi, gồm cả phần đang xếp hàng và phần chưa đủ một lô; phần đã viết xong mới do một dòng tóm tắt `cognitionEarlier` cùng điểm chính thay thế. Chỉnh lý thất bại hoặc phản hồi hết hạn thì giữ nguyên văn, lần sau gửi lại. Mục ghim bằng `pin=true` không bị nén, mặc định tối đa 5 mục, vượt thì giữ mục mới nhất. Số mục chỉnh trong chuẩn thế giới sinh sản, có thể gắn vào thẻ (xem [chuẩn thế giới](settings-and-encyclopedia.md#chuẩn-thế-giới-và-danh-lục-prompt)).

Cách biết gồm `perception` (tự trải / tự nhận thấy), `guess` (phỏng đoán / tự tính), `informed` (được báo cho biết), `test` (xét nghiệm), `prenatal` (thăm khám), `experience` (trải nghiệm / tâm cảnh). `experience` ghi những trải nghiệm làm tâm cảnh thay đổi, không giới hạn ở mang thai, ví dụ chủ động hay bị ép trong tình ái, thấy con người khác, lời của người yêu, bóng đen mất con; thay đổi của tâm trạng thường trực (làm chủ sinh lý, ý muốn thụ thai, tự chủ v.v.) phần lớn gắn trên loại ghi chép này. Bản thân việc ân ái chỉ do `bsAddSperm` cộng dồn số lần và độ tương hợp (giới hạn ở việc đưa vào đường sinh dục có thể thụ thai), ảnh hưởng tâm cảnh đáng ghi thì viết riêng một mục `experience`. Xét nghiệm và thăm khám không giới hạn ở y học hiện đại: chỉ dùng phương tiện vốn có trong thế giới quan, ví dụ que thử thai, thảo dược, bói toán, phép thuật, hoặc thầy thuốc, bà đỡ, tư tế; phần giải thích công cụ nói rõ mô hình theo dõi không được đưa vào khí cụ mà thế giới quan không có. Công cụ chỉ ghi cách nhân vật hiểu thông tin, không thực hiện kiểm tra, cũng không xác minh phỏng đoán có khớp tiến trình thai, số thai hay người cha khách quan hay không. Đổi lời thì thêm mục mới, giữ thông tin trước sau. Nhánh quan hệ và nhánh con cái không trộn vào log nhận thức, hôn nhân và hẹn hò cũng không tự kéo theo nhau.

`childIndex` bắt đầu từ 0, thao tác theo nhân vật hiện đang giữ hồ sơ của con đó, kể cả quyền sở hữu sau khi chuyển giao mang thai hộ. `fetusIndex` bắt đầu từ 0, theo thứ tự thai hiện thấy được (thai dị kỳ chưa hé lộ không chiếm chỗ); trong cùng một lô công cụ, thao tác trước có đổi thứ tự thai thì vẫn chỉ vào thai lúc bắt đầu lô.

Nhận định cha của thai chia “ai là cha đứa bé” thành hai tầng: `fathers` là nguồn tinh thực sự thắng khi thụ thai, `selectedFather` là người cha mà nhân vật nhận định trong lòng, có thể không khớp sự thật, cũng có thể là người chưa đăng ký, chỉ được một người. Lấy nhận định của chính nhân vật làm chính, không nhất thiết phải báo cho ai: `content` dùng một câu bạch miêu viết nhân vật nhận định con là của ai, vì sao nhận định như vậy; nếu đã nói cho ai, đối phương tin, nghi, chối hay nhận con, cũng viết vào câu này. Khi lời nói ra ngoài khác với nhận định trong lòng (nói dối, giấu giếm), `selectedFather` vẫn ghi nhận định trong lòng, nói ra ngoài thế nào thì viết ở `content`, ví dụ “trong lòng nhận định là của Ất, nhưng nói dối Giáp rằng là của Giáp”; một mình nghĩ thông, sinh nghi, đổi nhận định cũng ghi bằng `claim`, không đổi sang `cognition`. Về sau đổi nhận định hoặc thái độ đối phương thay đổi thì ghi thêm một mục, ghi chép cũ không sửa; theo dõi lại cùng một tin nhắn chỉ ghi một lần. `selectedFather` bỏ trống là giữ, null là hủy, thai và con đều sửa được. Nhận định không đổi người cha di truyền, cũng không có nghĩa là bất kỳ ai biết sự thật. Ghi chép được giữ lâu dài theo thai và con, không xóa theo kinh nguyệt; khi sinh thì `selectedFather` và ghi chép của thai được mang nguyên sang con, khi hai thai hòa thành thai thể khảm thì ghi chép nối theo thời gian, lời khai khác nhau thì lấy giá trị của thai sở hữu ghi chép cuối cùng. Prompt chỉ gửi thời gian và câu bạch miêu của ba ghi chép gần nhất. Gia phả nối dây theo người cha di truyền thực; thẻ thai nhi ở trang Theo dõi hiển thị “Người cha được nhận định”, khác người cha thực thì đánh dấu đảo màu, rê chuột hiện ghi chép gần nhất.

Dưới thiết lập bổ sung ở trang Đăng ký có thể mở “Ghi nhận nhận thức ban đầu”, đăng ký thường / đăng ký một lượt đều dùng nội dung người dùng cấy sẵn, không nhận log ban đầu do mô hình tự chế. “Theo dõi nhân vật → Tâm trạng” trình bày ghi chép nhận thức bằng trục thời gian dạng trạm theo chiều dọc, đường nối và chấm tròn bên trái ứng với ngày truyện, cách biết và nội dung bên phải, xếp theo thứ tự ghi chép gốc. Khi có nhiều mục, đưa chuột vào trục thời gian để cuộn lên xuống bằng con lăn, cảm ứng thì trượt được, sau khi lấy tiêu điểm bàn phím thì dùng phím mũi tên / Page Up / Page Down. Tiêu đề ngày / cách biết của từng mục bấm được để gấp hoặc mở nội dung, sau khi tiêu đề được lấy tiêu điểm cũng dùng được Enter / phím cách; nội dung dài giữ nguyên xuống dòng. Trạng thái cuộn và gấp trong cùng phiên làm việc được cách ly theo cuộc trò chuyện, nhân vật, làm mới hoặc thêm ghi chép thì vẫn giữ; giao diện chưa đổi thì không dựng lại vùng đọc, chuyển trang rồi quay lại thì đợi vùng này hiện ra mới khôi phục. Các tùy thích đọc này chỉ lưu ở UI, không ghi vào nhận thức nhân vật hay bản chụp tầng. Không cần bật tâm trạng hay nhật ký. Có mặt mới gửi nhận thức vào prompt, rời cảnh vẫn lưu.

Thai giả cưỡng ép dùng `bsReproductiveIntervention`, điền `effect=phase`, `stage=假孕期` (kỳ thai giả) và `days` (1～84 ngày nguyên, bỏ trống là 84). Thuốc trong danh lục dùng số ngày của danh lục, 0 nghĩa là bỏ trống. Thời hạn tính từ lần can thiệp này, làm lại thì đặt lại, không đổi theo tốc độ thai. Không cần đạt ngưỡng kích phát tự nhiên, không sinh thai nhi. Thai thật, đang thụ tinh hoặc hồi phục hậu sản đều không thể cưỡng ép vào. Hết hạn thì về kỳ kinh nguyệt, muốn kết thúc sớm thì dùng cùng công cụ chuyển sang `stage=月经期` (kỳ kinh nguyệt). “Phản ứng giả thai” ở trang Hệ thống tắt thì vẫn kết thúc được. Thai giả tự nhiên xem [thai giả tự nhiên](#thai-giả-tự-nhiên-176).

Từ 1.7.6, vào kinh nguyệt không xóa ghi chép nhận thức, chỉ lấy đi suy tính chu kỳ của vòng này và lần tránh thai đó (xem mục sau), vòng nhận thức cộng một. Hồi phục hậu sản cấm thụ thai và cấy trực tiếp; hồi phục hoặc thai giả kết thúc thì qua kinh nguyệt trước, kể cả hồi phục không ngày, đổi giai đoạn thủ công và đẩy thời gian bước lớn, rồi mới dùng thời gian còn lại tiếp tục chu kỳ bình thường. Quan hệ lâu dài, kinh nghiệm và con cái không bị xóa.

## Nhận thức hiện tại (1.7.6)

`profile.belief` chỉ ghi hiện giờ nhân vật tin điều gì, tách khỏi sự thật hệ thống: có thể không mang thai mà tin là có, đoán sai số thai và người cha, tin vào thai nhi đã không còn từ lâu. Sự thật hệ thống thay đổi thì không đổi nhận thức. Được cập nhật từng phần bằng `belief` kèm theo `cognition` của `bsRecordExperience`: bỏ trống là không đổi, `null` là xóa, bất kỳ mục nào không hợp lệ thì từ chối cả bản ghi. [cognition.js](../../scripts/cognition.js).

| Trường | Nội dung |
|---|---|
| `pregnancyBelief` | `unaware` chưa nghĩ tới, `suspected` nghi ngờ, `convinced` tin, `denied` nhận định là không; không có giá trị là không có ghi chép, không đồng nghĩa với tin mình không mang thai |
| `gestationDays`, `fetusCount`, `gestationSpeed` | Tuổi thai, số thai, hệ số tốc độ thai mà nhân vật cho là vậy |
| `dueDate`, `reproductionType`, `pregnancyHealth`, `laborBelief`, `cycle`, `ovulation`, `fertility`, `contraception`, `fertilization`, `special` | Chữ ngắn |
| `fetuses` | Thai nhi chủ quan, mỗi mục có `id` riêng, có thể cho `gender/race/father/health/position`, `alive`, `gestationDays`; có thể dùng `fetusIndex` thấy được để liên kết thai thật (`null` là ngắt), `remove=true` là xóa |

- **Thời gian**: khi nghi ngờ hoặc tin, tuổi thai nhân vật biết chạy theo thời gian truyện, hệ số dùng `gestationSpeed` mà nhân vật biết (không có thì theo tốc độ thường); không biết tuổi thai thì không đoán.
- **Lỗi thời**: khi việc mang thai đã kết thúc trong hệ thống, có kinh nguyệt, hoặc nhân vật rời cảnh đủ 14 ngày truyện, đánh dấu `belief.stale`, nội dung không động; phải cập nhật lại mục liên quan mang thai mới bỏ dấu.
- **Kinh nguyệt**: xóa `cycle`, `ovulation`, `contraception`, `fertilization`, còn lại giữ.
- **Niêm lưu**: sinh xong, hoặc khi việc mang thai đã kết thúc mà nhân vật đổi sang phủ nhận, chưa nhận ra, xóa trống, nội dung trước đó được viết thành một ghi chép nhận thức, rồi lấy khỏi `belief`.
- **Cha của thai**: `father` liên kết với thai thật và `selectedFather` là cùng một dữ liệu, sửa bằng `claim` hay `belief` đều đồng bộ, không đổi người cha thực.
- **Kiểm tra**: `bsReproductiveExam` chỉ giữ lần gần nhất ở `profile.lastExam` (`checkup` là diễn biến kiểm tra và lời nói tại chỗ, `truth` là đối chiếu thực tế dành cho lời dẫn), không gieo xúc xắc, không đổi cơ thể, không đổi nhận thức. Kết quả mà nhân vật nghe và tin thì ghi riêng `cognition`. Góc nhìn nhân vật không gửi cả mục này, vì việc kiểm tra có thể diễn ra sau lưng nhân vật.
- **Bản lưu cũ**: thai kỳ trước 1.7.6 có viết rõ mức chăm sóc thì suy thành `convinced`, mức được giữ làm phương châm; mức mặc định do hệ thống bù và chưa nhận ra thì không suy, nhận thức giữ là chưa rõ.

## Suy nghĩ về việc người khác mang thai (1.7.6)

Khi `cognition` cho `subject` (noãn phương được cho là mang thai), `female` là người giữ suy nghĩ: bất kỳ nhân vật đã đăng ký nào cũng được, kể cả thuần tinh phương, hai người không cần là bạn đời. `subject` bỏ trống hoặc viết chính mình thì là nhận thức của bản thân. [pregnancy_views.js](../../scripts/pregnancy_views.js).

- **Cách lưu**: `chatState.pregnancyViews` là một danh sách thưa, viết rồi mới có một mục, không dựng sẵn ma trận toàn bộ nhân vật. Mỗi hướng có `belief`, ghi chép và tóm tắt riêng, ghim, nén không ảnh hưởng nhau, cũng không lẫn vào nhận thức của chính người giữ.
- **Trường mở**: `pregnancyBelief`, `gestationDays`, `fetusCount`, `dueDate`, `pregnancyHealth`, `fetuses`. Chăm sóc và các trường khác sẽ bị từ chối.
- **Tâm trạng làm cha mẹ** (1.8.3): cùng một nhận thức có thể kèm năm trục làm cha mẹ trong `psychology`, ghi thái độ của người giữ nhận thức với thai đó, xem [tâm trạng sinh sản](character-systems.md#tâm-lý-tương-tác-và-trải-nghiệm). Lần đầu phải kèm `parentalBasis` nêu căn cứ: `believesKin` tự cho mình là người thân của đứa con, `named` được đối phương chỉ nhận, `claims` tự nhận, `coparent` hẹn cùng nuôi. Chỉ biết đối phương mang thai thì không tính, cũng không xét người cha thật trong hệ thống. Mỗi thai ghi riêng, kết thúc thì lưu trữ.
- **Không tràn ra ngoài**: không đổi cơ thể, tâm lý, chăm sóc, cha thực của thai của người giữ hay đối tượng, cũng không đổi người cha mà đối tượng tự nhận định, không tính là tư cách thai giả của chính người giữ. Suy nghĩ có thể sai, không tự truyền cho ai.
- **Đổi kỳ**: khi việc mang thai của đối tượng kết thúc thì đánh dấu lỗi thời, không thay người giữ mà biết; đối tượng đổi sang thai kỳ khác thì suy nghĩ cũ niêm lưu vào ghi chép, không áp vào thai mới. Hai người không cùng cảnh đủ 14 ngày cũng đánh dấu lỗi thời.
- **Gửi đi**: cả hai đều có mặt, và đã từng viết, prompt mới có một dòng `pregnancy_views` (`holder`, `subject`, `belief`, một câu `note`: mục ghim gần nhất, không có ghim thì cho mục cuối), tối đa 20 dòng. Một bên rời cảnh thì không gửi, dữ liệu vẫn lưu, gặp lại thì lại thấy.
- **Quan hệ với `companion`**: `companion` quản việc biết chuyện, sống chung, chăm sóc và cộng cảm trong quan hệ bạn đời; cùng một hướng đã viết rõ suy nghĩ thì lấy đó làm chuẩn, việc biết chuyện không gửi hai bản. Tắt phản ứng bạn thai không ảnh hưởng suy nghĩ đã viết.

## Tự thử thai

Tự dùng que thử, thảo dược hoặc phép thuật thì chỉ phán được có mang thai hay không. Nó không cho biết số thai, tuần thai, người cha hay sức khỏe, cũng không gieo riêng xác suất chẩn sai. [Cài đặt Bách khoa](settings-and-encyclopedia.md#chuẩn-thế-giới-và-danh-lục-prompt) · [Phán định kết quả](../../scripts/self_test.js)

| Phương tiện | Khi nào bắt đầu thử ra | Chưa làm tổ hoặc không mang thai | Thai giả |
|---|---|---|---|
| Đáng tin | Ngày thai hữu hiệu lúc làm tổ cộng 5, muộn nhất là ngày 35 | Âm tính | Âm tính |
| Không chuẩn lắm | Từ ngày thai hữu hiệu 35, dương tính cũng còn nghi vấn | Không thấy có thai, nhưng không thể coi là chắc | Kết quả mập mờ |

Ví dụ làm tổ ở ngày thai hữu hiệu 20 thì phương tiện đáng tin từ ngày 25 mới thử ra. Trước đó kết quả giống như không mang thai. Lời kể toàn tri có thể thấy riêng lời giải thích “quá sớm”, bản thân nhân vật không thấy lý do này.

[Prompt luồng chính](../../scripts/tracker.js) chỉ cung cấp `self_test_results` khi hai tin nhắn không phải hệ thống gần nhất nhắc tới thử thai. Góc nhìn toàn tri liệt kê noãn phương có mặt, góc nhìn nhân vật nếu có nhiều noãn phương có mặt thì chỉ liệt kê người được gọi tên trong tin nhắn. Khi người dùng gửi tin nhắn thì prompt luồng chính được tính lại trước, nên ngay lượt đó đã có kết quả; lượt mà người dùng không nhắc, do AI tự viết tới thử thai, thì vẫn chưa có kết quả, chỉ viết tới lúc chờ. Chính văn thực sự đã thử thì mới dùng `action=cognition`, `method=test` của `bsRecordExperience` ghi nhân vật thấy gì, có tin không. Do người khác thăm khám thì mới dùng `bsReproductiveExam`.

## Thai giả tự nhiên (1.7.6)

Rút một lần khi giai đoạn hoàng thể kết thúc, đúng lúc lẽ ra có kinh. Tư cách là sự nghi ngờ hoặc tin tưởng mới hình thành hoặc được xác nhận lại trong vòng này, chưa lỗi thời; rút rồi là dùng hết, phải có nhận thức mới thì mới rút lại.

| Yếu tố | Xác suất |
|---|---|
| Nghi ngờ / tin là mang thai | 5% / 15% |
| Ý muốn thụ thai 51～75 / từ 76 (đã bật tâm trạng sinh sản) | +3% / +6% |
| Làm chủ sinh lý từ 25 trở xuống (đã bật tâm trạng sinh sản) | +3% |
| Áp lực tinh thần đạt 70% / 90% giới hạn | +3% / +6% |
| Trong vòng này từng có tiếp xúc tình dục | +2% |

Cao nhất 30%. Số ngày rút theo ngày nguyên: 7～14 (40%), 15～28 (35%), 29～56 (20%), 57～84 (5%). Giá trị rút do hạt giống nhân vật và vòng quyết định, đọc bản lưu, thử lại hay tách thời gian để đẩy đều như nhau; áp lực tinh thần hơi khác tùy cách đẩy thời gian, nên xác suất có thể lệch chút ít. Trong thời gian đó nhân vật nói rõ là không mang thai thì thai giả tự nhiên chỉ kéo thêm tối đa 3 ngày kể từ hôm ấy; thai giả do thuốc hoặc do chỉ định thì theo số ngày đã định. Thai giả cũng có thể gây [phản ứng bạn thai](character-systems.md#phản-ứng-bạn-thai) ở bạn đời, với điều kiện truyện viết rõ bạn đời tin; nhân vật nói dối thì không tính.

## Tâm trạng sinh sản

Từ 1.8.3, phần suy diễn vốn chia phía kinh nguyệt và phía thai kỳ, mỗi phía ba trục sáu giai đoạn, được đổi thành [tâm trạng sinh sản](character-systems.md#tâm-lý-tương-tác-và-trải-nghiệm). Tâm trạng thường trực luôn giữ, tâm trạng thai này đi theo lần mang thai đó, không còn đổi phía suy lại, cũng không gửi yêu cầu riêng cho tâm trạng.

- Tâm trạng thai này chỉ lập khi bản thân biết hoặc nghi ngờ mang thai. Tuyến chính theo góc nhìn nhân vật cũng chỉ nhận vào lúc này, tránh nói toạc thai kỳ chưa bị phát hiện.
- Trước và sau khi biết chuyện, khi đổi giai đoạn thai kỳ và khi có điềm báo sinh đều dùng tiếp cùng một phần. Thai giả thành thật cũng nối tiếp trị số cũ.
- Khi kết thúc thì lưu trữ thành `birth`, `loss` hoặc `pseudo`, xem lại được ở trang Tâm trạng. Đa thai chỉ cần một đứa sinh ra còn sống thì tính là `birth`.
- Thực sự biết điều gì thì do nhận thức và truyện diễn đạt, không được suy từ điểm số.

## Tránh thai theo từng lần

Đeo bao và tránh thai khẩn cấp cũng đại diện cho “tránh thai kiểu rào chắn” và “phương tiện tránh thai sau đó”, có thể ứng với phương tiện tương đương trong thế giới quan (bao ruột cừu, kết giới phép thuật, thảo dược v.v.); chỉ khi truyện thực sự dùng mới ghi, không chủ động đưa vào. Dung lượng và độ tin cậy của bao xem chuẩn thế giới. Thuốc tránh thai và tránh thai khẩn cấp xem [danh lục dược phẩm](settings-and-encyclopedia.md#độ-tin-cậy-của-thuốc), cả hai đều đổi theo thẻ nhân vật được.

`bsAddSperm.hasCondom` là bool. insert bỏ trống thì là false; deposit bỏ trống thì tiếp nối lựa chọn lúc đưa vào, nêu rõ thì cập nhật, withdraw không phán định. Chỉ kết toán ở deposit hợp lệ, lượng dương: lượng A vượt dung lượng C thì chắc chắn hỏng, ngược lại thì rút theo độ tin cậy R; thành công thì chặn hết, thất bại thì vào hết. Phần tồn cũ và thụ thai đã có không bị xóa. Mỗi lần thực sự đi vào đều lưu riêng nguồn tiếp xúc và phút hệ thống lúc đó, để xử lý thụ tinh và tránh thai về sau.

Nguyên nhân hỏng ghi ở `lastCondomResult.condomFailReason`: vượt dung lượng là `overflow` (căng vỡ), còn lại rút trúng theo độ tin cậy là `tear` (rách); không hỏng thì là null.

**Giao hợp hậu môn** (1.6.0): `channel` của `bsAddSperm` cho `anal` (bỏ trống là `vaginal`, đường sinh). insert đặt, ghi ở `base.penetrationChannel`, deposit dùng tiếp, cho đường khác thì bị chặn, phải insert lại trước; rút ra thì xóa. Bao vẫn kết toán như thường; lượng thực sự bắn vào thì 99% ở lại trực tràng (`base.analSemen`), 1% từ ngoài cơ thể chảy vào đường sinh, ghi như nguồn tinh thường, vẫn thụ thai được, nên bản thân giao hợp hậu môn gần như không làm mang thai. Tinh tồn trong hậu môn khoảng 3 giờ giảm nửa, dưới 1 thì xóa; khi `bsAdjustMetabolism` giảm nhu cầu đại tiện (biên độ nào cũng vậy) thì thải ra cùng. Giao hợp hậu môn không tính lần đầu của đường sinh, giãn do sinh nở hay húc thai, sơ đồ tử cung không chiếu hoạt ảnh đưa vào và xuất tinh; số cuộc, độ tương thích và phần cộng từ tinh dịch trong ghi chép tình ái vẫn tính. Từ 1.8.1, hậu môn độc lập ghi riêng lần đầu hậu môn, kiếm quá lớn thì kết toán theo sa hậu môn và nứt hậu môn. Vốn là `null` mới điền tên đối tượng, nhân vật cũ chưa ghi thì chỉ bù `不明` (không rõ). Hậu môn của loại lỗ huyệt và nam mang thai (sinh qua hậu môn) chính là đường sinh, cho `anal` cũng tính theo đường sinh, thông điệp trả về sẽ giải thích. [applyAddSperm](../../scripts/tools.js).

**Bố cục ngoại khẩu** (1.6.0): đường sinh đi ra ở miệng nào, lưu ở `base.outletLayout`, tùy chọn, không điền thì theo chủng tộc. Chỉ quyết định hình vẽ âm hộ, giao hợp hậu môn có tính là đường sinh không và một câu trong prompt, không đổi hình dạng tử cung và đường sinh (các tộc dùng chung). Khi đăng ký thì quyết định theo thẻ nhân vật, chỉ nhận trong phạm vi chọn được của chủng tộc (tộc nào cũng chọn được mở tách biệt; Rồng, Phượng Hoàng, Lôi Điểu, Vũ Xà, Hydra và hệ trùng còn chọn được lỗ huyệt hoặc dạng ống); sau đó khóa lại, sửa tay ở trang Biến không tính, chỉ đăng ký lại hoặc chuyển hóa cơ thể mới đổi (khi tinh phương có được tử cung, chủng tộc mở tách biệt và niệu - sinh dục chung đường mặc định sinh qua hậu môn, còn lại theo mặc định chủng tộc, truyện có thể chỉ định khác; mất dương vật nữa thì về mặc định chủng tộc). Túi ấp `base.pouch` cũng quyết định lúc đăng ký, sau đó khóa. Trang Đăng ký còn có menu “Túi trữ tinh” (1.6.3): giao cho mô hình, có (theo `spermStorageDays` của chủng tộc, chủng tộc vốn không có thì 30 ngày), không có (0), ghi vào `base.spermStorageDays`; mục này không khóa (xem [túi trữ tinh](cycles-and-conception.md#túi-trữ-tinh)). Dáng vẻ ngoại khẩu khác rõ với người (vành miệng, vảy, lông vũ, nếp mềm ở phía trên miệng và mép ngoài v.v.) thì gửi riêng một câu `outletLook`.

| Bố cục | Là gì | Mặc định của chủng tộc |
|---|---|---|
| `separate` mở tách biệt | Âm đạo, niệu đạo, hậu môn mở riêng | 67 tộc (gồm Nhân tộc) |
| `urogenital` niệu - sinh dục chung đường | Niệu đạo và đường sinh chung một ngoại khẩu không dạng ống, hậu môn độc lập. Hoạt ảnh rỉ tiểu đi theo vị trí ngoại khẩu | 21 tộc (gồm Thỉ tộc, Nhân Đà, Kình Đồn tộc) |
| `cloaca` lỗ huyệt | Chỉ có một ngoại khẩu, không có hậu môn riêng, giao hợp hậu môn chính là đưa vào đường sinh | 89 tộc: chim, bò sát, cá, lưỡng cư, đa số thân mềm và bất định hình, cùng thú có túi theo ngoại khẩu kiểu kangaroo, thú đơn huyệt và hệ Chimera |
| `tube` dạng ống | Cuối đường sinh là một ống (dương vật giả của linh cẩu, nhụy hoa, ống đẻ trứng), hậu môn tách riêng | 22 tộc: Linh Cẩu tộc, Quái Thực loại, Alraune, Thụ Yêu, Mandrake, Ký Mộc tộc, các loại Trùng Nhân, Hoàng Ma, Xúc Tu Quái, Mi-go, Lô Nha, Hải Mã tộc |
| `penile` sinh qua dương vật | Nam mang thai sinh từ lỗ niệu đạo ở dương vật, hậu môn tách riêng | Không có, chỉ cho nam mang thai |
| `anal` sinh qua hậu môn | Đường sinh của nam mang thai thông tới hậu môn, hậu môn chính là đường sinh | Không có, chỉ cho nam mang thai |

- Lai thì lấy tộc chiếm tỷ lệ huyết thống lớn nhất (bằng nhau thì theo [quy tắc bằng nhau của con lai](cycles-and-conception.md#chủng-tộc-và-di-truyền): bình thường theo mẹ, thụ thai nhờ vạn tộc tương dung thì theo cha), mục con theo chủng tộc gốc, chủng tộc tự định ngoài danh lục coi là mở tách biệt. Dáng âm hộ, tử cung buồng trứng, gợi ý về kiếm và túi ấp cũng theo điều này.
- Khi thuần tinh phương mọc tử cung (`gainWomb`), chủng tộc thuộc mở tách biệt thì ghi thành `anal`; vốn là lỗ huyệt hoặc dạng ống thì theo chủng tộc.
- Kiếm của người có lỗ huyệt kiêm tinh phương là kiếm trong vỏ, bình thường thu trong vỏ bên cạnh lỗ huyệt, chỉ lộn ra khi đưa vào người khác. Đang được đưa vào mà đồng thời đưa vào người khác (hoặc ngược lại) thì công cụ vẫn ghi, thông điệp trả về nhắc rằng một lỗ chỉ dùng được một bên cùng lúc.
- Prompt: mở tách biệt không gửi, còn lại gửi chữ. 34 tộc có vách trong đường sinh không phải huyết nhục thì gửi riêng một câu `canalTexture` (gân lá, nếp nấm, lót vảy, mặt tinh thể, giọt sáp, đường ghép, quầng mực, lưới kim loại, điểm ảnh, vân bóng), khỏi để mô hình viết thành vách thịt nóng ẩm. [getCharacterOutletLayout](../../scripts/race_config.js).

**Hình dáng và khóa của Kiếm** (1.6.0): thuộc tính của tinh phương, không giới hạn chủng tộc, kiếm của futanari và nam mang thai cũng lưu ở hồ sơ tinh phương cùng tên. Các mục độc lập với nhau, chỉ lưu mục khác giá trị mặc định:

| Trường | Giá trị | Mặc định |
|---|---|---|
| `swordTip` | Tròn tù, viền quy đầu rõ, bao quy đầu phủ, chóp nhọn, loa kèn | Tròn tù |
| `swordShaft` | Thân kiếm: nhẵn, gân nổi, vòng gờ từng đốt, xoắn ốc, xúc tu | Nhẵn |
| `swordKnot` | Nút bầu ở gốc | Không |
| `swordBarbs` | Gai ngược dưới quy đầu | Không |
| `swordTwin` | Một cặp song kiếm | Đơn kiếm |
| `swordScrotum` | Có bìu lộ ra ngoài hay không | Có |
| `swordLock` | Khóa lại sau khi xuất tinh | Không khóa |

- Hình dáng chỉ ảnh hưởng hình vẽ và prompt; chỉ `swordLock` có cơ chế, và không gắn với hình dáng: không có nút bầu cũng khóa được (phép thuật, xúc tu), có nút bầu cũng có thể không khóa.
- Khi đăng ký tinh phương thì mô hình phán đoán theo thiết lập (chỉ viết mục mà thiết lập có nhắc). Khi lập hồ sơ mới, mục chưa nhắc thì bù theo gợi ý chủng tộc (ví dụ Địa Ngục Khuyển chóp nhọn + nút bầu + khóa, Nhân Mã loa kèn, Xà Nhân song kiếm không bìu, Rồng vòng gờ, Xúc Tu Quái xúc tu), đã có hồ sơ thì giữ giá trị cũ; noãn phương mọc dương vật cũng theo gợi ý chủng tộc của mình. Mục con theo chủng tộc gốc, lai lấy tộc chiếm tỷ lệ lớn nhất, chủng tộc không được liệt kê thì không bù. Kho nhân vật vẫn lưu.
- Khi đường sinh của chủng tộc tinh phương không phải huyết nhục (mặt tinh thể, lưới kim loại…), kiếm trong prompt cũng mang chất cảm tương tự. Độ lớn của bìu không lưu riêng, đi theo phẩm chất tinh trùng trong hồ sơ, độ căng đầy đi theo trữ lượng.
- Khóa: Tinh phương đã bật `swordLock` xuất tinh xong thì noãn phương ghi `base.penetrationLocked`. Trong lúc khóa thì `bsDrainSperm` không thải ra được, insert của tinh phương khác bị chặn; cùng người đó insert lần nữa thì mở khóa. Xẹp rồi thì withdraw như thường; chưa xẹp mà giật mạnh ra thì cho `forced=true`, đường sinh cộng 0.3 áp lực sa tử cung (nhân hệ số dễ sa); từ 1.8.1, hậu môn độc lập cộng 0.3 sa hậu môn (nhân hệ số dễ sa), nứt hậu môn 10 ngày. Kẹt khoảng 10–30 phút, thời gian theo dõi nhảy theo giờ, nên không tính giờ, do thông điệp trả về nhắc mô hình.
- Song kiếm cùng lúc vào hai huyệt: Tinh phương đã bật `swordTwin` thì `channel` có thể cho `both`, một cây vào đường sinh, một cây vào hậu môn, tinh dịch mỗi bên một nửa, nửa vào trực tràng tính theo giao hợp hậu môn (99% ở trực tràng, 1% chảy ngoài vào đường sinh); lần đầu của đường sinh, tương hợp, sa tử cung và húc thai tính theo cây ở đường sinh; từ 1.8.1, cây ở hậu môn tính riêng lần đầu hậu môn, sa hậu môn và nứt hậu môn. Lỗ huyệt và nam mang thai chỉ có một đường sinh, hai cây chen cùng một đường, tính hết theo đường sinh. Tinh phương chưa bật song kiếm mà cho `both` thì bị chặn.
- Prompt: `sword` của tinh phương gửi độ lớn và hình dáng (đều là mặc định thì không gửi); kiếm của chính futanari, nam mang thai thì gửi ở `base.sword` của người đó. [describeSireSword](../../scripts/sires.js).

#### Sa tử cung do kiếm lớn hơn vỏ

Kiếm lớn hơn vỏ từ 1.5 cấp trở lên thì đưa vào đường sinh sẽ làm sa tử cung nặng thêm. Cú đưa vào tính một lần mỗi cuộc, từ 1.8.0 trong lúc ra vào còn cộng tiếp theo thời lượng và độ mạnh:

| Kiếm lớn hơn vỏ | Đưa vào (mỗi cuộc một lần) | Ra vào mỗi giờ: nhẹ nhàng | Bình thường | Thô bạo |
|---|---:|---:|---:|---:|
| Từ 1.5 cấp, rõ ràng không hợp | 0.1 | 0.05 | 0.1 | 0.2 |
| Từ 2.5 cấp, cực không cân xứng | 0.3 | 0.075 | 0.15 | 0.3 |
| Từ 4 cấp, thể hình chênh lệch xa | 0.6 | 0.15 | 0.3 | 0.6 |

- Tất cả ở trên đều nhân thêm hệ số dễ sa (số lần sinh, tử cung mất trương lực, kỳ hồi phục hậu sản, được đỡ, nghỉ dưỡng sau sửa chữa).
- Độ mạnh do `vigor` (`gentle` / `normal` / `rough`) của `bsAddSperm` cho, bỏ trống là bình thường. Đổi giữa chừng chỉ ảnh hưởng phần thời gian chưa tính.
- Thời lượng có hai nguồn: khi chưa xuất tinh, đang ở trong, thời gian đẩy bằng `bsPassedTime` được tự tính; mô hình cũng có thể ở `deposit` hoặc `withdraw` dùng `minutes` báo tổng số phút thực sự ra vào sau lần đưa vào này, hệ thống chỉ bù phần chưa tính tới. Xuất tinh xong còn ở trong mà không động thì không tính.
- Một lần đưa vào tính nhiều nhất 3 giờ, quên rút ra cũng không cộng mãi.
- Từ 1.8.1, đưa vào và ra vào ở hậu môn độc lập dùng cùng bảng chênh cấp này, cộng vào sa hậu môn, nhân riêng hệ số dễ sa của hậu môn. Chênh từ 2.5 cấp trở lên thì khi đưa vào ghi thêm nứt hậu môn 7 ngày; bị thương lặp lại thì lấy thời điểm lành muộn hơn. Song kiếm thì mỗi cây tính lỗ mở của mình, dùng chung lỗ mở thì kết toán theo đường sinh. Áp sát không có kiếm, thể hình biến đổi, phép thuật xóa chênh lệch thể hình và miễn sa tử cung đều không kích phát khoản nặng thêm này. Xem [xử trí sinh sản](pregnancy-and-labor.md#xử-trí-sinh-sản).

[Nặng thêm khi ra vào](../../scripts/prolapse.js), [đưa vào và xuất tinh](../../scripts/tools.js).

Từ 1.4.0 sơ đồ tử cung vẽ ra chênh lệch thể hình: chiều dài âm đạo theo số cấp của vỏ so với thể hình nhân vật (cân xứng là 22 điểm ảnh, kẹp trong 14～32), độ to và dài của kiếm chia năm đoạn theo độ chênh “Kiếm so với Vỏ” kết toán lúc đưa vào. Kiếm lớn thì lần lượt là khựng một chút ở cửa vào, nong vách mà chen vào từng đoạn, chỉ vào được một nửa, không vào được; vỏ lớn thì cả cây kiếm nằm trong hình, không với tới miệng cổ tử cung. Tinh dịch phun ra từ chỗ đầu kiếm dừng lại. Con số trên hai thước đo bên trái lần lượt là dung lượng tinh dịch và số cấp của vỏ.

Cận cảnh của sơ đồ tử cung phân biệt theo kết quả: đeo bao đưa vào thì thân được bọc một lớp màng; bao chặn được thì tinh dịch từng đợt dồn vào đầu bao phía trước, đầy thì lan ra dọc quy đầu bên trong màng, buồng tử cung không có giọt bắn. Rách thì không phồng, cửa sổ nhỏ góc trên phải cận cảnh màng nứt ở bên quy đầu, tinh dịch phun chéo ra từ kẽ nứt; căng vỡ thì đầu bao bị nong thành quả cầu trước rồi mới nổ. Cửa sổ nhỏ thu lại rồi hình chính mới diễn tinh dịch xông vào buồng tử cung. Cận cảnh chỉ trình bày kết toán hệ thống, không có nghĩa là nhân vật nhận ra.

`effect=emergency` của `bsReproductiveIntervention` (trước 1.5.3 là `bsAbortion.purpose=emergency`) biểu thị thử dùng thuốc sau đó, chỉ xử lý các lần tiếp xúc trước làm tổ đã có trước khi uống và kiểm được thời gian nguồn, tính theo độ tin cậy E của thuốc đó và thời gian d cách lần tiếp xúc, tỷ lệ thành công từng lần là `E × max(0, 1 − d/T)`, T dùng chung `max(1, 6 × độ dài chu kỳ kinh nguyệt / 28)` ngày với ngưỡng làm tổ thực của nhân vật, rồi đổi ra phút; người chuẩn là 6 ngày, không còn dùng cửa sổ cố định toàn cục. Thành công thì ngăn nguồn đó thụ tinh về sau hoặc gỡ phôi trước làm tổ của nó; thành công một phần thì giữ các nguồn không thành công, kể cả phôi dung hợp truy được thành phần. Tinh dịch còn sót thấy được thì giữ, tiếp xúc tương lai không được bảo vệ. Đã làm tổ, miễn nhiễm hoặc dữ liệu cũ thiếu nguồn / thời gian thì từ chối; không tự force, không đoán thời gian, không chế ra sự thật.

`purpose=termination` (mặc định tương thích khi bỏ trống) và `purpose=miscarriage` là kết quả đã xác định, không gieo xúc xắc nữa. Khi kết thúc trọn vẹn thai kỳ đã thành lập thì cộng dồn riêng vào `abortionExperience` / `miscarriageExperience`; trước làm tổ không tính tổn thất thai kỳ, giảm thai mà chưa kết thúc cả thai kỳ thì không tính tổn thất cả lần. Tổn thất thai kỳ của bản cũ đều đưa vào `miscarriageExperience`; `unclassifiedLossExperience` của bản lưu thử nghiệm v110 trước đây được cộng vào sẩy thai rồi gỡ, nạp lại không cộng lặp. UI chỉ hiển thị “Sẩy thai, phá thai”.

`bsDrainSperm` vẫn xử lý rửa / thải phần tồn, không hủy thụ tinh đã có. Lời kể về rửa sạch có thể chọn xử lý phần tồn, không đòi nhất định phải có ý định tránh thai, cũng không coi thải ra là tránh thai thành công.

Mọi thành bại đều kết toán khi công cụ thực thi. Kết quả (`lastCondomResult` / `lastEmergencyResult` và “kết quả thao tác sinh sản đã kết toán ở lượt trước”) chỉ gửi cho mô hình chính ở lần kể tiếp theo sau kết toán, lời lẽ là “có thể dựa vào đó tả hậu quả hợp lý thấy được, không đòi xử lý trong lượt này”; sau đó vẫn lưu trong dữ liệu nhưng không nhắc mỗi lượt nữa. Không dự đoán chính văn của lượt đó, cũng không tự viết thay việc nhân vật biết chuyện. Loại trùng nguồn vào bản chụp tầng cùng trạng thái nhân vật, thử lại không gieo lại hay lắng lặp.

## Manh mối tự nhiên và chuẩn của trò chơi

Mỗi lần thai kỳ thật lưu riêng một lần rút mẫu manh mối tự nhiên, tách khỏi rút mẫu thể chất khởi phát; nạp lại, giảm thai, đổi chỗ không rút lại. Tuổi thai tương đương sau thụ thai phải trừ độ lệch sản khoa sẵn có, rồi mới so với ngưỡng manh mối. Tới lúc thì chỉ nhắc rằng dễ để ý thấy cơ thể thay đổi hơn, không xác nhận mang thai, không thêm nhận thức; có thể thử thai sớm hơn, cũng cho phép nhận lầm, phủ nhận hoặc tới khi sinh mới biết. Thai giả không áp công thức thai kỳ thật này, rời cảnh không viết bù cảm nhận.

“Chuẩn mực → Chuẩn thế giới sinh sản” trong Bách khoa chỉnh được dung lượng bao và độ tin cậy của bao. Độ tin cậy của bao được báo cho mô hình theo dõi và luồng chính bằng chữ phân cấp (rất không chắc chắn, không chắc chắn lắm, đại thể tin được, chắc chắn hiệu quả), không cho con số; 0 nghĩa là thế giới này không có phương tiện đó. Thành bại đều do hệ thống kết toán: luồng chính trong lượt này không tự viết bao rách, tuột hay rỉ ra, cũng không viết tránh thai khẩn cấp là chắc chắn; phần theo dõi ghi đeo bao theo chính văn, không vì chính văn viết hỏng mà đổi thành không đeo. [Gợi ý phân cấp](../../scripts/prompts/rules.js). Cửa sổ tự động dùng thời gian làm tổ của nhân vật; các tham số nhận ra và kinh nghiệm khác dùng mặc định nội bộ, giao diện không đòi điền. Dưới đây là giá trị chọn cho trò chơi và mặc định nội bộ.

| Mục | Mặc định |
|---|---|
| Dung lượng bao C / độ tin cậy R | 50 / 0.95 (chỉnh được; lượng tinh dịch chuẩn mỗi lần là 20, dung lượng khoảng 2.5 lần). Dung lượng lấy tinh phương Nhân tộc làm chuẩn, bao làm theo kích cỡ tinh phương, gấp đôi theo mỗi cấp thể hình |
| Độ tin cậy của tránh thai khẩn cấp E | 0.8 khi danh lục có thuốc tương ứng và để trống |
| Cửa sổ tránh thai khẩn cấp T | Theo thời gian làm tổ của nhân vật; người chuẩn 6 ngày |
| Chuẩn / cận dưới / cận trên của manh mối tự nhiên | 42 / 28 / 280 ngày (tuổi thai tương đương sau thụ thai) |
| Độ phân tán sigma của lognormal / trọng số logarit số thai | 0.6 / 0.15 |
| Hệ số sinh lực cấp 1～7 khi nhận ra | 0.85, 0.93, 1, 1, 1, 1.08, 1.15 |
| Hệ số áp lực tinh thần cấp 1～7 khi nhận ra | 1.15, 1.08, 1, 1, 0.93, 0.85, 0.85 |
| Giới hạn hiệu ích của số lần kinh nghiệm | 10 lần |
| Trọng số nhận ra H / M / A / U và khởi phát M / A | Đều là 0 (trung tính) |
| Giới hạn hệ số kinh nghiệm nhận ra / khởi phát | 0.75～1.25 / 0.9～1.1 |

### Công thức phát hiện thai kỳ / manh mối tự nhiên

```text
g(x) = ln(1 + min(max(0, x), 10))
H_other = H - M - A - U
F_notice = clamp(exp(b_H × g(H_other) + b_M × g(M)
                    + b_A × g(A) + b_U × g(U)), 0.75, 1.25)
F_N = 1 + 0.15 × ln(max(1, N))
D_notice = clamp(42 × exp(0.6 × Z_notice) × F_V(V) × F_S(S)
                 / (F_N × F_notice), 28, 280)

tuổi thai tương đương sau thụ thai = max(0, effectivePregnantDays - obstetricOffsetDays)
điều kiện nhắc manh mối tự nhiên: nhân vật có mặt, và tuổi thai tương đương sau thụ thai >= D_notice
```

`Z_notice` là rút mẫu chuẩn tắc; hệ số cấp 1～7 của `F_V` sinh lực và `F_S` áp lực tinh thần xem bảng trên, thiếu mục thì lấy 1. `N` là số thai hữu hiệu do cơ thể mẹ trực tiếp mang, không gồm thai lồng của đời con hay thai thêm chưa làm tổ. `H/M/A` lấy số lần mang thai / sẩy thai / phá thai trước thai kỳ này; tổn thất của bản cũ đưa vào M, mẫu mới có U cố định là 0 (chỉ giữ tính toán tương thích cho mẫu cố định đã có); thai này đã tính vào số lần mang thai thì trừ lại trước. Bốn trọng số `b` mặc định đều là 0, `F_notice=1`; số đếm lịch sử mâu thuẫn cũng dùng hệ số trung tính, không suy thêm lịch sử.

**280 ngày là tuổi thai tương đương sau thụ thai, không phải ngày thai sản khoa trên màn hình.** `obstetricOffsetDays=14` ở người chuẩn, nên cận trên tương đương ngày thai sản khoa 294, tuần 42, đúng điểm bắt đầu quá hạn; trường hợp cực đoan có thể trước quá hạn không có nhắc manh mối tự nhiên nào. Cận trên này chỉ giới hạn ngưỡng rút mẫu, tới lúc cũng không cưỡng ép xác nhận mang thai hay thêm nhận thức, vẫn có thể nhận lầm, bỏ qua hoặc phủ nhận; nếu khởi phát / sinh trước thì không hoãn sinh để đợi ngưỡng manh mối. Tốc độ thai và chu kỳ khác thì dùng độ lệch sản khoa và ngày thai hữu hiệu mà thai đó đã lưu; độ lệch co giãn theo cùng đường cong bão hòa với tuổi thai lúc làm tổ.

`Z_notice`, đặc chất, kinh nghiệm và cài đặt được lưu khi thai này lần đầu lập mẫu, nạp lại, đổi chỗ và giảm thai không rút lại; số thai thay đổi thì chỉ tính lại `F_N` với cùng mẫu. Mẫu của thai đã lưu dùng tiếp cài đặt lúc đó, 280 ngày là cận trên mặc định của mẫu mới. [Công thức phát hiện](../../scripts/reproductive.js), [điều kiện nhắc](../../scripts/tracker.js).

### Công thức khởi phát tự nhiên

```text
F_labor = clamp(exp(c_M × g(M) + c_A × g(A)), 0.9, 1.1)
R = clamp(2.3 × exp(0.5 × Z_labor) × L_V(V) × L_S(S)
          × F_labor, 0.5, 15)

G = effectivePregnantDays (ngày thai hữu hiệu sản khoa, đủ tháng từ 259, quá hạn từ 294)
S = Σ [tín hiệu cơ quan × √số thai hữu hiệu của cơ quan đó] + số thai hữu hiệu thiếu cơ quan
r = S / max(1, số con mỗi lứa bình thường của chủng tộc mẹ)
k = 0.05 khi toàn bộ là noãn sinh hoặc r ≤ 1, còn lại là 0.11
shift = 280 × (r^(−k) − 1) khi r > 0, còn lại là 0
a = khi G < 294 dùng hệ số dưỡng thai (nhẹ 0.85 / thường 0.7 / mạnh 0.55), còn lại hoặc không dưỡng thai là 1
C = G − shift × (shift < 0 thì lấy a, còn lại là 1)
e = min(số ngày thực qua trong đoạn này × tốc độ thai hữu hiệu, max(0, C − 259))
mid = C − e / 2
ramp = 1 + max(0, mid − 259) / 14
postTerm = 2 khi giai đoạn sản khoa là quá hạn hoặc mid ≥ 294, còn lại là 1
B = Σ [g_i(max(0, G - conceivedAtDays_i))
       × (clamp(weight_i, 0.33, 3) × ratio_i + egg_i × companionEggCount_i)]
g_i = đường cong phần theo kiểu sinh trưởng của thai i (đủ tháng 280 ngày là 1, xem kiểu sinh trưởng thai nhi ở pregnancy-and-labor.md)
ratio_i = hệ số phần thai nhi của tộc mà thai i thuộc về (chủng tộc đẻ cả lứa nhỏ hơn 1)
egg_i = 0.15 / (1 + số noãn kèm điển hình của tộc mà thai i thuộc về / 8)
lượng tăng áp lực tử cung = B × R × ramp × postTerm × a × e
áp lực tử cung mới = clamp(áp lực tử cung cũ + lượng tăng áp lực tử cung, 0, giới hạn áp lực tử cung cá nhân)
```

`Z_labor` và `Z_notice` độc lập. Thể chất khởi phát `R` trong cùng một thai kỳ chỉ rút một lần và lưu lại, giảm thai, đổi chỗ và nạp lại không rút lại; sinh lực `L_V` cấp 1 là 1.6, cấp 2 là 1.3, còn lại 1; áp lực tinh thần `L_S` cấp 6 là 1.25, cấp 7 là 1.5, còn lại 1. `M/A` lấy cùng bản chụp trước thai kỳ, nhưng dùng `c_M/c_A` riêng, mặc định là 0; `g` giống công thức trên, dữ liệu mâu thuẫn thì hệ số là 1. `B` dùng lượng thai thực, không chia cho sức chịu tải, cũng không nhân thêm số thai. Tín hiệu đủ tháng chỉ tính thai đã làm tổ, không bọc trong thai vật chủ, và cơ quan chưa bong của chúng. Tín hiệu mỗi phần của nhau thai và cơ quan bất định hình là hiệu suất × độ toàn vẹn, cơ quan noãn hoàng là 1. Thai cùng vỏ mà mỗi thai có noãn hoàng riêng thì tính riêng; dùng chung noãn hoàng thì lấy căn bậc hai theo số thai chung làm trọng số. Dưỡng thai rút ngắn độ dời sớm, hạ tích lũy áp lực tử cung, hai khoản chiết khấu này kéo đến khi ngày thai hữu hiệu sản khoa đủ 294 ngày thì thôi.

Chỉ thai kỳ cuối, lâm bồn kỳ và quá hạn mới tính áp lực tử cung theo đồng hồ, và chỉ tích phần đồng hồ vượt 37 tuần. Đồng hồ của thai kỳ cuối đủ 37 tuần thì có thể khởi phát theo quy tắc đủ tháng, lúc này vẫn tính là sinh non, miễn sẩy thai có thể ngăn. Khi đồng hồ chưa tới mà áp lực tử cung cứ quá cao thì vẫn có thể khởi phát sớm theo xác suất khủng hoảng, dưỡng thai có thể hạ tỷ lệ rủi ro này. Lâm bồn kỳ và quá hạn tự thân đã đi theo phán định khởi phát đủ tháng. Nhân vật có mặt mà áp lực tử cung đạt 50% giới hạn thì cảnh báo trước, sau đó vẫn cao thì phán theo khủng hoảng áp lực tử cung và ngưỡng 66%. Nhân vật rời cảnh mà quy tắc đủ tháng áp dụng thì đạt 50% là khởi phát, ngày thai hữu hiệu sản khoa đủ 308 ngày (44 tuần) còn có thời hạn bảo hiểm. Kỳ diên sản dùng quy tắc khởi phát riêng. [Đồng hồ sinh nở và đẩy từng đoạn](pregnancy-and-labor.md#đồng-hồ-sinh-nở), [kết toán rút mẫu khởi phát, lượng thai và áp lực tử cung](../../scripts/tools.js).

## Bản lưu cũ

schema 28 → 29 (1.8.3) đổi tâm lý một phía cũ thành tâm trạng sinh sản: dục vọng cũ thành ý muốn thụ thai, kiểm soát, tự chủ và tự tin nuôi con dùng tiếp, người đang mang thai còn dùng tiếp mức chấp nhận và bộc lộ, trục không có gì tương ứng thì giữ chưa rõ. Chữ sáu giai đoạn của suy diễn chuyển vào `psychology.legacy`, không hiển thị cũng không gửi mô hình. Cái vốn được tắt rõ ràng thì vẫn tắt, còn lại theo mặc định người chơi tắt, nhân vật khác bật.

schema 3 → 4 chuyển đổi nhân vật và bản chụp từng tầng một lần, giữ kinh nghiệm / tâm lý gốc để tra. Một bạn đời cũ biến thành danh sách; số sẩy thai gộp cũ chuyển thành U, M / A mới bắt đầu từ 0. Người thuộc phía mang thai và đã bật suy diễn thì ba trục mới đều đặt là 50, không quy đổi giá trị cũ, không dùng tiếp giải thích giai đoạn của phía mang thai cũ, không bù nhận thức; phía chưa mang thai thì giữ. Con cũ có `selectedFather=null`, không đoán bù từ người cha thực. Nạp lại không đặt lại giá trị mới đã cập nhật. [Chuyển đổi](../../scripts/state_migration.js).
