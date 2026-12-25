// Bản Việt hóa: bảo mô hình viết văn bản tự do bằng tiếng Việt, giữ nguyên các mã và tên chuẩn mà chương trình dùng để đối chiếu.

/** Tiếng Việt cần nhiều ký tự hơn chữ Hán cho cùng số "tiếng"; giới hạn tính theo ký tự nhân lên chừng này */
export const VI_LENGTH_FACTOR = 5;

const OUTPUT_LANGUAGE_RULE = [
  '[输出语言（强制，优先于上文任何示例的语言）]',
  '所有自由文本的值一律用自然、通顺的越南语（tiếng Việt）书写，即使本提示、示例、角色卡、对话或已有记录是中文：描述、日记、认知与心境、经历、孕检与诊断、胎儿事件、摘要、症状短名与一句体感、心理设定、原因、说明，以及新建的衣物、技能、药物的名称与说明。',
  '以下必须逐字照原样，不得翻译、改写或音译：',
  '- JSON 键名、工具名、参数名、编号与 id，以及规则列出的固定取值（例如 no_change、low、男、女、双、无、整齐）；',
  '- 种族名、衍生类型名、生理阶段名等系统标准名称（例如 人类、精灵、血族、卵泡期），即使嵌在血统写法里也一样；',
  '- 描述指南列出的栏位名（例如 外貌、神态、行动）；',
  '- 角色名，以及 payload 里已经存在、需要指认的衣物、技能、药物名称；',
  '- 需要与已有记录对上同一天的日期，沿用已有的写法。',
  '在越南语句子里提到种族或阶段时可以用越南语说法，只有专门填这些名称的栏位才用标准名称。',
  '「N 字」的长度限制按 N 个越南语音节（tiếng）计算。已有的中文记录不必为了翻译而重写，只在内容真的需要更新时用越南语写新内容。',
  'Tóm lại: văn bản tự do viết bằng tiếng Việt; khóa JSON, mã, tên chủng tộc, tên giai đoạn, tên nhân vật và tên đã có thì giữ nguyên từng chữ.',
].join('\n');

/** Đặt cuối payload: mô hình đọc sau cùng, sau một khối dữ liệu tiếng Trung rất dài */
const OUTPUT_LANGUAGE_REMINDER = 'Văn bản tự do: viết bằng tiếng Việt. Khóa JSON, giá trị cố định, tên chủng tộc / giai đoạn / nhân vật và tên đã có: giữ nguyên.';

/** Dữ liệu chèn vào cuộc trò chuyện chính là tiếng Trung; nhắc mô hình đừng đổi ngôn ngữ của chính văn theo nó */
export const MAINFLOW_LANGUAGE_NOTE = '本段的中文只是内部资料；正文语言沿用本对话原本使用的语言，不得因本段改用中文，种族与阶段名称在正文里译成该语言。';

export function withOutputLanguageRule(systemPrompt) {
  return `${systemPrompt}\n\n${OUTPUT_LANGUAGE_RULE}`;
}

export function withOutputLanguageReminder(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return payload;
  return { ...payload, output_language: OUTPUT_LANGUAGE_REMINDER };
}
