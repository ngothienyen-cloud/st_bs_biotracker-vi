// Bản Việt hóa: bảo mô hình viết văn bản tự do bằng tiếng Việt, giữ nguyên các mã và tên chuẩn mà chương trình dùng để đối chiếu.
// Lời nhắc và nhãn đã được vi_prompt.js dịch khi gửi; nhãn tiếng Việt trong câu trả lời cũng được đổi về giá trị gốc ở đó.

/** Tiếng Việt cần nhiều ký tự hơn chữ Hán cho cùng số "tiếng"; giới hạn tính theo ký tự nhân lên chừng này */
export const VI_LENGTH_FACTOR = 5;

const OUTPUT_LANGUAGE_RULE = [
  '[Ngôn ngữ đầu ra (bắt buộc, ưu tiên hơn ngôn ngữ của mọi ví dụ ở trên)]',
  'Mọi giá trị là văn bản tự do đều viết bằng tiếng Việt tự nhiên, trôi chảy, kể cả khi thẻ nhân vật, cuộc trò chuyện hoặc dữ liệu đã có là tiếng khác: mô tả, nhật ký, nhận thức và tâm cảnh, trải nghiệm, khám thai và chẩn đoán, sự kiện thai nhi, tóm tắt, tên ngắn của triệu chứng và câu thể cảm, thiết lập tâm lý, lý do, giải thích, cùng tên và lời giải thích của quần áo, kỹ năng, thuốc mới tạo.',
  'Những thứ sau phải chép đúng từng chữ, không dịch, không viết lại, không phiên âm:',
  '- khóa JSON, tên công cụ, tên tham số, số thứ tự và id, cùng các giá trị cố định mà quy tắc liệt kê (ví dụ no_change, low, Nam, Nữ, Song tính, Không, Chỉnh tề);',
  '- tên chuẩn của hệ thống như chủng tộc, loại phái sinh, giai đoạn sinh lý (ví dụ Nhân tộc, Tinh Linh, Huyết Tộc, Giai đoạn nang noãn), kể cả khi nằm trong cách viết huyết mạch;',
  '- tên trường mà hướng dẫn mô tả liệt kê (ví dụ Ngoại mạo, Trạng thái, Hành động);',
  '- tên nhân vật, cùng tên quần áo, kỹ năng, thuốc đã có trong payload mà cần chỉ đích danh;',
  '- ngày tháng cần khớp với bản ghi đã có cùng ngày thì dùng lại đúng cách viết cũ.',
  'Trường là con số (tuổi, thời gian trôi qua, mức tăng giảm…) chỉ ghi con số, không kèm đơn vị hay chữ: ghi 18, không ghi “18 tuổi”.',
  'Giới hạn độ dài “N chữ” tính theo N tiếng của tiếng Việt. Bản ghi cũ bằng tiếng khác thì không cần viết lại chỉ để dịch; chỉ khi nội dung thật sự cần cập nhật mới viết nội dung mới bằng tiếng Việt.',
].join('\n');

/** Đặt cuối payload: mô hình đọc sau cùng, sau một khối dữ liệu rất dài */
const OUTPUT_LANGUAGE_REMINDER = 'Văn bản tự do: viết bằng tiếng Việt. Khóa JSON, giá trị cố định, tên chủng tộc / giai đoạn / nhân vật và tên đã có: giữ nguyên.';

/** Dữ liệu chèn vào cuộc trò chuyện chính là tiếng Việt; nhắc mô hình đừng đổi ngôn ngữ của chính văn theo nó */
export const MAINFLOW_LANGUAGE_NOTE = 'Đoạn này chỉ là tài liệu nội bộ; chính văn vẫn dùng ngôn ngữ vốn có của cuộc trò chuyện, không đổi ngôn ngữ vì đoạn này; tên chủng tộc và giai đoạn khi viết vào chính văn thì theo ngôn ngữ đó.';

export function withOutputLanguageRule(systemPrompt) {
  return `${systemPrompt}\n\n${OUTPUT_LANGUAGE_RULE}`;
}

export function withOutputLanguageReminder(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return payload;
  return { ...payload, output_language: OUTPUT_LANGUAGE_REMINDER };
}
