# Giải thích cơ chế (v1.8.3)

Tài liệu này được sắp xếp theo mã nguồn hiện tại, dành cho người muốn hiểu quy tắc, tra lỗi trạng thái hoặc sửa cơ chế. Chữ trên giao diện có thể đã giản lược phép tính; khi thấy khác biệt, lấy mã nguồn được liên kết ở từng mục làm chuẩn. Thao tác nhập môn xem [Hướng dẫn sử dụng](../guide.md).

> Ghi chú của bản dịch: các bài dưới đây dịch từ bản tiếng Trung v1.8.3. Giá trị dữ liệu cố định (tên giai đoạn, tên chủng tộc trong bản lưu) vẫn giữ tiếng Trung; biên bản hiệu chuẩn, kiểm chứng và nhật ký thay đổi chưa dịch.

## Thứ tự đọc

1. [Đăng ký nhân vật và giá trị ban đầu](registration.md): ba thân phận sinh sản, vóc dáng, bảy cấp sinh lực / áp lực tinh thần, trạng thái khởi đầu, mang thai từ lúc mở đầu và đăng ký lại.
2. [Theo dõi, API và bản lưu](tracking-and-state.md): một tin nhắn trở thành lệnh gọi công cụ ra sao, và cách tránh xử lý trùng.
3. [Thời gian, chu kỳ và thụ thai](cycles-and-conception.md): đơn vị thời gian, rụng trứng, trữ tinh chung và thụ tinh tích điểm theo sự kiện, dị kỳ phục thai, làm tổ và kế thừa chủng tộc.
4. [Thai kỳ, nuôi dưỡng và sinh nở](pregnancy-and-labor.md): tiến trình thai, cơ quan nuôi dưỡng, sức khỏe và ký ức thai nhi, ngôi thai, màng ối, đồng hồ sinh nở, các giai đoạn chuyển dạ và ra đời.
5. [Trao đổi chất và các hệ thống phụ của nhân vật](character-systems.md): nhu cầu, tâm trạng sinh sản, kỹ năng, tủ đồ, nhật ký và trải nghiệm.
6. [Cơ chế trang phục và kỹ năng](wardrobe-and-skills.md): chỉ số quần áo, độ vừa vặn khi mang thai, thay đồ và cách tính kỹ năng / thiên phú.
7. [Tham khảo toàn bộ công cụ](tool-reference.md): giải thích từng mục cho 22 công cụ công khai và các công cụ chẩn đoán trên UI.
8. [Quy trình đặc biệt và điều kiện bất biến của dữ liệu](special-cases.md): cách sinh ra chín loại tag phôi thai, cấy chuyển phôi, thai nội hồi quy, thai ẩn và sẩy thai trực tiếp.
9. [Hiển thị và bản đồ mã nguồn](presentation-and-source-map.md): PDA, bảng vẽ tử cung, prompt của luồng chính và chỉ mục module.
10. [Cài đặt hệ thống, bách khoa và công cụ tính toán](settings-and-encyclopedia.md): cài đặt kết nối và theo dõi, công tắc chức năng, ghi đè tham số, chuẩn thế giới, danh lục prompt và công cụ tính toán.

11. [Nhận thức sinh sản và tránh thai](reproductive-tracking.md): công cụ ghi chép thống nhất, tâm trạng sinh sản, tránh thai từng lần, dấu hiệu tự nhiên và chuyển đổi dữ liệu.

Tra cứu thường dùng: [ấp trứng ngoài cơ thể và bảo dưỡng](pregnancy-and-labor.md#ấp-trứng-ngoài-cơ-thể) · [tham số công cụ ấp trứng](tool-reference.md#ấp-trứng-ngoài-cơ-thể) · [tự thử thai](reproductive-tracking.md#tự-thử-thai) · [độ tin cậy của thuốc](settings-and-encyclopedia.md#độ-tin-cậy-của-thuốc)

## Luồng dữ liệu cốt lõi

```mermaid
flowchart LR
    A[Thẻ nhân vật, World Info, tin nhắn gần đây] --> B[Payload theo dõi]
    C[Trạng thái nhân vật của cuộc trò chuyện này] --> B
    B --> D[API tương thích OpenAI]
    D --> E[Phân tích tool_calls]
    E --> F[Lần lượt thực thi công cụ]
    F --> G[Trạng thái nhân vật và thời gian trò chuyện]
    G --> H[Bản chụp và bản lưu của host]
    G --> I[PDA, bảng vẽ tử cung, prompt luồng chính]
```

Mô hình theo dõi chịu trách nhiệm phán đoán chuyện gì đã xảy ra trong truyện; [bộ phân phối công cụ](../../scripts/tools.js) mới thực sự sửa trạng thái. `bsPassedTime` là lối vào của rất nhiều quy tắc sinh lý: nó đẩy cùng lúc toàn bộ nhân vật đã đăng ký trong cuộc trò chuyện này. `scene_summary` mà mô hình trả về, kết quả gốc cuối cùng và bản ghi thao tác công cụ được lưu riêng vào trạng thái trò chuyện, tiện cho UI hiển thị và tra lỗi. Xem [applyToolCallsResult](../../scripts/tools.js).

## Vài đại lượng dễ nhầm

| Trường | Ý nghĩa |
| --- | --- |
| `characters[tên].profile` | Bản chính dữ liệu của Noãn phương và nhân vật hai thân phận. |
| `sires[tên].profile` | Bản chính dữ liệu hằng ngày của thuần Tinh phương (1.8.3). Hai thân phận không có phần này, hồ sơ Tinh phương chỉ giữ trường riêng của Tinh phương. |
| `base.days` | Số ngày đã trôi qua của giai đoạn sinh lý hiện tại. |
| `pregnant.pregnantDays` | Ngày thai thực tế; mỗi lần tăng theo số ngày trôi qua trong truyện. |
| `pregnant.effectivePregnantDays` | Ngày thai hữu hiệu; tăng theo tốc độ thai kỳ, dùng để phán định giai đoạn thai kỳ. |
| `pregnant.laborHours` / `effectiveLaborHours` | Thời gian chuyển dạ thực tế và tiến độ hữu hiệu sau khi quy đổi theo áp lực tử cung cùng các yếu tố khác. |
| `chatState.minutesPassed` | Số phút truyện mà cuộc trò chuyện này tích lũy qua `bsPassedTime`. |
| `runtime.*CarryMinutes` | Phần lẻ giờ, ngày, tuần của từng nhân vật; tránh bỏ sót mốc chẵn khi đẩy nhiều khoảng thời gian ngắn. |
| `profile.notify` | Ba tầng nhắc nhở do lần tính mới nhất sinh ra, cập nhật theo thao tác sau đó. Trong cùng một lượt theo dõi, khi nhắc nhở sự kiện (`firstly`, `secondly`) bị công cụ phía sau viết đè hoặc bị việc đẩy thời gian xóa mất, cuối lượt sẽ bù cái xảy ra trước về lại phía trước (ví dụ một thai bị hấp thu rồi lại hiện nhắc nhở áp lực tử cung thì giữ cả hai câu); việc cố ý xóa mà không thêm thì không bù, nhắc nhở cũ có từ trước lượt này cũng không bù. [Phần bù](../../scripts/tools.js). |

Cấu trúc dữ liệu xem [state.js](../../scripts/state.js), phép tính thời gian xem [tools.js](../../scripts/tools.js).

## Giới hạn của phần giải thích

Lấy mẫu xác suất, đầu ra của mô hình, nội dung World Info và công cụ thủ công đều làm thay đổi kết quả thực tế. Bài này liệt kê các điều kiện và công thức trong chương trình; cùng một đoạn hội thoại không bảo đảm lần nào cũng rút ra kết quả giống nhau. Công cụ `bsDebug*` có thể trực tiếp tạo hoặc viết lại trạng thái, nên không thích hợp để suy ra xác suất của quy trình tự nhiên.
