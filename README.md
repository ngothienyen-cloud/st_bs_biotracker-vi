# BS BioTracker

> **Bản Việt hóa không chính thức** của [BS BioTracker](https://github.com/Liuuuu54/st_bs_biotracker) v1.8.2, tác giả gốc: Liuuuu54. Giấy phép Apache 2.0 (xem [LICENSE](LICENSE)).
>
> Các tệp đã sửa so với bản gốc: `README.md`, `index.js`, `settings.html`, `style.css`, `Changelog.md`, `docs/guide.md`, `docs/mechanics/*.md`, `docs/v180-*.md`, `tools/report-eggs-182.mjs`, nhiều tệp trong `scripts/` (`api.js`, `api_log_view.js`, `belly_state.js`, `calculator_ui.js`, `calendar.js`, `doc_viewer.js`, `edit_gate.js`, `fetal_health.js`, `fetus_tags.js`, `pregnancy_views.js`, `race_config.js`, `record_notes.js`, `registry.js`, `repro_effects.js`, `skill_config.js`, `state.js`, `tools.js`, `tracker.js`, `wardrobe_config.js`, `world_presets.js`, `worldinfo_resolve.js`, `prompts/rules.js`) và các tệp kiểm thử tương ứng trong `tests/`. Tệp thêm mới: `scripts/i18n_vi.js`, `scripts/i18n_vi_data.js`, `scripts/i18n_vi_tools.js`, `scripts/vi_fields.js`, `scripts/optional_fonts.js`, `fonts.css`, `scripts/prompts/output_language.js`, `scripts/prompts/vi_prompt.js`, `scripts/prompts/vi_prompt_data.js`, `tests/vi_fields.test.mjs`, `tests/vi_prompt.test.mjs`, `tests/output_language_vi.test.mjs`, `tests/split_reply_vi.test.mjs`, `tests/recommended_defaults_vi.test.mjs`, `tests/update_181_vi.test.mjs`, `tests/update_182_vi.test.mjs`, `tests/long_worldbook_vi.test.mjs`, `tests/worldbook_filter_touch_vi.test.mjs`, `tests/phone_touch_vi.test.mjs`, `tests/fertility_badge_vi.test.mjs`, `tests/force_phase_vi.test.mjs`, `tests/optional_fonts_vi.test.mjs`.
>
> **AI viết tiếng Việt:** mọi yêu cầu gửi AI đều kèm chỉ dẫn viết văn bản tự do (nhật ký, mô tả, tâm trạng, nhận thức…) bằng tiếng Việt. Muốn đổi câu chữ, sửa `scripts/prompts/output_language.js`.
>
> **Lời nhắc gửi AI cũng bằng tiếng Việt:** lời nhắc hệ thống, định nghĩa công cụ và trạng thái được `scripts/prompts/vi_prompt.js` dịch ngay trước khi gửi; tên giai đoạn, giới tính, chủng tộc trong câu trả lời được đổi lại giá trị gốc trước khi lưu. Dữ liệu lưu vẫn dùng giá trị tiếng Trung của bản gốc nên cuộc trò chuyện cũ và bản cập nhật của bản gốc vẫn dùng được. Tên nhân vật, tin nhắn, thẻ nhân vật, sách thế giới và bản ghi AI đã viết thì gửi nguyên văn. Lời nhắc tiếng Việt dài hơn bản tiếng Trung nên tốn thêm token.
>
> **Cài đặt:** SillyTavern → Extensions → Install extension → dán Git URL của kho này (không phải URL bản gốc) → tải lại trang. Hãy gỡ bản gốc trước nếu đã cài.

![Bastet xem PDA của BS BioTracker, tranh minh họa thương hiệu](assets/branding/bs-biotracker-cover.png)

BS BioTracker là tiện ích theo dõi trạng thái sinh lý dùng cho nhập vai, phiên bản phát triển hiện tại là **v1.8.2**. Nó cập nhật trạng thái nhân vật theo hội thoại, để chu kỳ sinh lý, thai kỳ, nhu cầu và dòng thời gian của nhân vật liên tục ảnh hưởng đến câu chuyện.

Bản này để nóng lạnh thật sự ảnh hưởng câu chuyện. Nhân vật có thể ở trong kho đông lạnh hay suối nước nóng, quần áo có độ giữ ấm và dễ cởi, giới tính thai nhi của một số chủng tộc cũng chịu ảnh hưởng của nhiệt độ. Trứng đẻ ra tự có người chăm theo chủng tộc, có thể giao cho người khác, dời vào tổ có thiết bị điều nhiệt, hoặc bị lén đánh tráo. Bách khoa chủng tộc tăng lên 199 tộc. Chi tiết xem [nhật ký cập nhật](Changelog.md#v182).

Hỗ trợ SillyTavern, TauriTavern, Luker; các phiên bản đã được tác giả gốc kiểm thử là SillyTavern `1.19.0`, TauriTavern `2.5.1`, Luker `2.10.0`.

## Cài đặt và bắt đầu

1. Ở giao diện cài tiện ích, dùng Git URL `https://github.com/ngothienyen-cloud/st_bs_biotracker-vi` để cài, rồi tải lại. Bản gốc tiếng Trung nằm ở `https://github.com/Liuuuu54/st_bs_biotracker`.
2. Mở **BS BioTracker**, đặt Base URL, API Key và mô hình của API tương thích OpenAI. Mô hình cần xuất JSON ổn định.
3. Bật theo dõi bất đồng bộ, đăng ký nhân vật, rồi vào trang theo dõi nhân vật phân tích thủ công một lần để xác nhận cài đặt.

Tiện ích còn có xem trạng thái nhân vật, đẩy thời gian, tư liệu chủng tộc, kỹ năng và thiên phú, tủ đồ, cùng nhiều chủ đề giao diện. Khi thao tác, có thể bấm `?` ở góc trên bên phải PDA để xem hướng dẫn có sẵn, hoặc đọc [Hướng dẫn sử dụng](docs/guide.md) và [Giải thích cơ chế](docs/mechanics/README.md).

## Lưu ý khi nâng cấp

Khi nâng cấp từ 1.8.0 hoặc 1.8.1, tiện ích tự chuyển bản lưu cuộc trò chuyện và bản chụp tầng từ `v27` sang `v28`, cuộc trò chuyện cũ vẫn dùng tiếp được. Quần áo được quy đổi sang bốn chiều mới, trứng chờ nở giữ nguyên tiến độ. Bản lưu sau khi nâng cấp **đừng mở lại bằng bản cũ**, nếu không thiết lập quần áo sẽ mất; hãy sao lưu trước các cuộc trò chuyện quan trọng.

Khi nâng cấp từ 1.7.6 hoặc bản 1.x cũ hơn, việc chuyển đổi cũng tự động như vậy. Trứng cũ được bù tiến độ ấp, tốc độ thai của các tộc noãn sinh có sẵn tăng gấp đôi, thai đã mang trước khi nâng cấp thì không đổi.

v1.0.0 lấy cấu trúc bản lưu mới làm chuẩn chính thức, không còn đọc hoặc chuyển đổi bản lưu cũ 0.x; nâng cấp từ bản cũ xin mở cuộc trò chuyện mới. Thay đổi giữa các phiên bản xem [Changelog](Changelog.md).
