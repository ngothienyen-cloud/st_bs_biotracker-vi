# BS BioTracker

> **Bản Việt hóa không chính thức** của [BS BioTracker](https://github.com/Liuuuu54/st_bs_biotracker) v1.7.6, tác giả gốc: Liuuuu54. Giấy phép Apache 2.0 (xem [LICENSE](LICENSE)).
>
> Các tệp đã sửa so với bản gốc: `README.md`, `index.js`, `settings.html`, `style.css`, `docs/guide.md`, `docs/mechanics/*.md`, `tests/doc_viewer.test.mjs`, nhiều tệp trong `scripts/` (`api.js`, `belly_state.js`, `fetal_health.js`, `fetus_tags.js`, `pregnancy_views.js`, `race_config.js`, `record_notes.js`, `registry.js`, `repro_effects.js`, `skill_config.js`, `tools.js`, `wardrobe_config.js`, `world_presets.js`, `prompts/rules.js`) và các tệp kiểm thử tương ứng trong `tests/`. Tệp thêm mới: `scripts/i18n_vi.js`, `scripts/i18n_vi_data.js`, `scripts/prompts/output_language.js`, `tests/output_language_vi.test.mjs`, `tests/split_reply_vi.test.mjs`, `tests/recommended_defaults_vi.test.mjs`.
>
> **AI viết tiếng Việt:** mọi yêu cầu gửi AI đều kèm chỉ dẫn viết văn bản tự do (nhật ký, mô tả, tâm trạng, nhận thức…) bằng tiếng Việt; tên chủng tộc, tên giai đoạn và các giá trị cố định vẫn giữ tiếng Trung trong dữ liệu để tiện ích đối chiếu. Muốn đổi câu chữ, sửa `scripts/prompts/output_language.js`.
>
> **Cài đặt:** SillyTavern → Extensions → Install extension → dán Git URL của kho này (không phải URL bản gốc) → tải lại trang. Hãy gỡ bản gốc trước nếu đã cài.

![Bastet xem PDA của BS BioTracker, tranh minh họa thương hiệu](assets/branding/bs-biotracker-cover.png)

BS BioTracker là tiện ích theo dõi trạng thái sinh lý dùng cho nhập vai, phiên bản phát triển hiện tại là **v1.7.6**. Nó cập nhật trạng thái nhân vật theo hội thoại, để chu kỳ sinh lý, thai kỳ, nhu cầu và dòng thời gian của nhân vật liên tục ảnh hưởng đến câu chuyện.

Bản này thêm 12 chủng tộc, tăng ích thai kỳ và phản ứng bạn thai. Bạn có thể đặt số ngày thai kỳ và nhịp độ cơ thể ở phần điều chỉnh, xem suy nghĩ của nhân vật về việc mang thai của mình và người khác ở “Tâm trạng”, và đổi [góc nhìn trần thuật](docs/mechanics/settings-and-encyclopedia.md#góc-nhìn-trần-thuật) ở trang Hệ thống. Chi tiết xem [nhật ký cập nhật](Changelog.md#v176).

Hỗ trợ SillyTavern, TauriTavern, Luker; các phiên bản đã được tác giả gốc kiểm thử là SillyTavern `1.19.0`, TauriTavern `2.5.1`, Luker `2.10.0`.

## Cài đặt và bắt đầu

1. Ở giao diện cài tiện ích, dùng Git URL `https://github.com/ngothienyen-cloud/st_bs_biotracker-vi` để cài, rồi tải lại. Bản gốc tiếng Trung nằm ở `https://github.com/Liuuuu54/st_bs_biotracker`.
2. Mở **BS BioTracker**, đặt Base URL, API Key và mô hình của API tương thích OpenAI. Mô hình cần xuất JSON ổn định.
3. Bật theo dõi bất đồng bộ, đăng ký nhân vật, rồi vào trang theo dõi nhân vật phân tích thủ công một lần để xác nhận cài đặt.

Tiện ích còn có xem trạng thái nhân vật, đẩy thời gian, tư liệu chủng tộc, kỹ năng và thiên phú, tủ đồ, cùng nhiều chủ đề giao diện. Khi thao tác, có thể bấm `?` ở góc trên bên phải PDA để xem hướng dẫn có sẵn, hoặc đọc [Hướng dẫn sử dụng](docs/guide.md) và [Giải thích cơ chế](docs/mechanics/README.md).

## Lưu ý khi nâng cấp

Khi nâng cấp từ 1.7.5, tiện ích tự chuyển bản lưu cuộc trò chuyện và bản chụp tầng từ `v25` sang `v26`. Cuộc trò chuyện cũ vẫn dùng tiếp được. Quái Ngư loại đã đổi thành noãn sinh; thai kỳ đang diễn ra lúc nâng cấp vẫn giữ phôi hình cũ.

v1.0.0 lấy cấu trúc bản lưu mới làm chuẩn chính thức, không còn đọc hoặc chuyển đổi bản lưu cũ 0.x; nâng cấp từ bản cũ xin mở cuộc trò chuyện mới. Thay đổi giữa các phiên bản xem [Changelog](Changelog.md).
