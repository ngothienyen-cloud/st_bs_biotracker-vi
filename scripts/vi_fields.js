/**
 * Bản Việt hóa: chữ hiện trong ô nhập.
 * Bộ dịch DOM không đụng giá trị ô nhập, nên các ô có giá trị mặc định tiếng Trung đi qua đây:
 * lúc ghi vào ô thì đổi sang tiếng Việt, lúc đọc ra thì đổi về giá trị gốc mà dữ liệu và prompt dùng.
 * Người dùng sửa thành chữ khác thì giữ đúng chữ đã sửa.
 */
import { viText } from './i18n_vi.js';
import { ALL_BUILTIN_RACES, DERIVED_TYPE_RACES, canonicalizeRaceDescriptor } from './race_config.js';

// ─── Ô chủng tộc ───────────────────────────────────────────────

const CJK = /[\u4e00-\u9fff]/;
const LIST_SEPARATOR = /([,，、\n])/;
let raceLabels = null;

function getRaceLabels() {
  if (raceLabels) return raceLabels;
  const map = new Map();
  for (const name of [...ALL_BUILTIN_RACES, ...DERIVED_TYPE_RACES]) {
    const full = viText(name);
    const label = [full.replace(/\s*\(.*\)$/, ''), full].find((text) => canonicalizeRaceDescriptor(text) === name);
    if (label) map.set(name, label);
  }
  const names = [...map.keys()].sort((a, b) => b.length - a.length).join('|');
  raceLabels = { map, pattern: new RegExp(`(^|[\\[\\]%\\d\\s])(${names})(?=$|[\\]%\\d\\s-])`, 'g') };
  return raceLabels;
}

/** Đọc ô chủng tộc: “Nhân tộc 50% x Tinh Linh 50%” → 「人类50%x精灵50%」; tên lạ giữ nguyên */
export function readRaceInput(text) {
  return String(text ?? '').split(LIST_SEPARATOR).map((part, index) => (index % 2 === 1 ? part : canonicalizeRaceDescriptor(part)
    .replace(/([\u4e00-\u9fff%])\s+([xX×])\s+(?=[\u4e00-\u9fff\dA-Z])/g, '$1$2')
    .replace(/([\u4e00-\u9fff])\s+(?=\d+(?:\.\d+)?\s*%)/g, '$1')
    .replace(/([\d%])\s+(?=[\u4e00-\u9fff])/g, '$1')
    .replace(/\]\s+(?=[\u4e00-\u9fff\d])/g, ']'))).join('').trim();
}

/** Ghi vào ô chủng tộc; đổi ngược lại không ra đúng giá trị gốc thì để nguyên giá trị gốc */
export function raceInputText(raw) {
  const value = String(raw ?? '');
  const { map, pattern } = getRaceLabels();
  const text = value
    .replace(/([\u4e00-\u9fff%])([xX×])(?=[\u4e00-\u9fff\dA-Z])/g, '$1 $2 ')
    .split(LIST_SEPARATOR)
    .map((part) => part.replace(pattern, (_, before, name) => before + map.get(name))
      .replace(/(\p{L}|\))(?=\d+(?:\.\d+)?%)/gu, '$1 ')
      .replace(/(\d%?)(?=\p{Lu})/gu, '$1 '))
    .join('');
  return readRaceInput(text) === value ? text : value;
}

// ─── Quy tắc mô tả và nhật ký ở trang Đăng ký ──────────────────

export const GUIDE_NAMES = Object.freeze({
  状态: 'Trạng thái',
  表情: 'Biểu cảm',
  行动: 'Hành động',
  胸部: 'Ngực',
  腹部: 'Bụng',
  私处: 'Vùng kín',
  后庭: 'Hậu môn',
  症状: 'Triệu chứng',
  供养: 'Nuôi dưỡng',
  羊水: 'Nước ối',
  胎况: 'Tình trạng thai',
  动作: 'Động tác',
  反应: 'Phản ứng',
  风险: 'Rủi ro',
  护理: 'Chăm sóc',
  外貌: 'Ngoại mạo',
  性器: 'Tính khí',
});

export const GUIDE_TEXTS = Object.freeze({
  '角色的总体状态，基于活力/性欲/情压/宫压以及生心理需求': 'Trạng thái tổng thể của nhân vật, dựa trên sinh lực / ham muốn / áp lực tinh thần / áp lực tử cung cùng nhu cầu sinh lý và tâm lý',
  '角色的面部表情，顯現情緒': 'Biểu cảm khuôn mặt của nhân vật, bộc lộ cảm xúc',
  '角色正在执行的动作与身体姿势': 'Động tác nhân vật đang làm và tư thế cơ thể',
  '可包含胸部的大小(罩杯)与触感，乳头的形状与色泽，行动的晃动幅度；孕后的变化及泌乳叙述': 'Có thể gồm độ lớn (cỡ áo ngực) và cảm giác chạm của ngực, hình dạng và màu sắc đầu ngực, biên độ rung lắc khi hành động; thay đổi sau khi mang thai và lời kể về tiết sữa',
  '可包含腹部的大小与触感，肚脐的状态，腹部传出的声音；泄意的影响；孕后的变化及胎动的状态': 'Có thể gồm độ lớn và cảm giác chạm của bụng, trạng thái rốn, tiếng phát ra từ bụng; ảnh hưởng của nhu cầu bài tiết; thay đổi sau khi mang thai và trạng thái thai động',
  '可包含阴蒂与阴道的形状与色泽，是否有阴毛，流出分泌物；性交插入时的状态': 'Có thể gồm hình dạng và màu sắc của âm vật và âm đạo, có lông mu hay không, dịch tiết chảy ra; trạng thái khi bị đưa vào lúc giao hợp',
  '可包含肛门的状态，饮食消化的叙述，泄意的影响；性交插入时的状态': 'Có thể gồm trạng thái hậu môn, lời kể về ăn uống tiêu hóa, ảnh hưởng của nhu cầu bài tiết; trạng thái khi bị đưa vào lúc giao hợp',
  '{如果角色不是人类，可加上人外特征，如精灵耳或狐狸尾等}': '{Nếu nhân vật không phải Nhân tộc, có thể thêm đặc điểm phi nhân, như tai Tinh Linh hoặc đuôi cáo v.v.}',
  '{如果角色兼具男性性器（扶她），可加上性器字段}': '{Nếu nhân vật có cả tính khí nam (futanari), có thể thêm trường Tính khí}',
  '子宫内壁、供养源与孕液的感官细节与人外特征（质地、温感、色泽、气味、混入物等）；液量多少、破膜、封口松紧与供养好坏以系统为准，不另写状态': 'Chi tiết giác quan và đặc điểm phi nhân của vách trong tử cung, nguồn nuôi dưỡng và dịch thai (chất, độ ấm, màu sắc, mùi, vật lẫn vào v.v.); lượng dịch nhiều ít, vỡ màng, cổ tử cung khép chặt hay lỏng và nuôi dưỡng tốt xấu lấy hệ thống làm chuẩn, không viết trạng thái riêng',
  '胎儿当下的动作与胎动，各胎偏好的动法，多胎之间的互动': 'Động tác và thai động lúc này của thai nhi, kiểu động ưa thích của từng thai, tương tác giữa các thai',
  '胎儿对外界刺激与母亲举动的反应、当下的心情，以及胎内的整体氛围': 'Phản ứng của thai nhi với kích thích bên ngoài và cử chỉ của người mẹ, tâm trạng lúc này, cùng không khí chung trong thai',
  '本次妊娠的特殊体质、剧情衍生隐患与需留意的异常线索；具体发育、健康、宫颈与供养异常以系统为准，不自行诊断': 'Thể chất đặc biệt của lần mang thai này, mối lo phát sinh từ truyện và manh mối bất thường cần để ý; bất thường cụ thể về phát triển, sức khỏe, cổ tử cung và nuôi dưỡng lấy hệ thống làm chuẩn, không tự chẩn đoán',
  '角色对产前护理采取的行动，包含是否产检、遵照医嘱': 'Hành động của nhân vật về chăm sóc trước sinh, gồm có khám thai, làm theo lời dặn của bác sĩ hay không',
  '稳定的外貌与身分：体格、发色、疤痕、龙角或尾巴等人外特征；剧情揭晓真名或真实身分时更新': 'Ngoại hình và thân phận ổn định: vóc người, màu tóc, sẹo, sừng rồng hoặc đuôi và các đặc điểm phi nhân khác; cập nhật khi truyện tiết lộ tên thật hoặc thân phận thật',
  '阴茎（或种族的等效器官）的形状、颜色与特征（龟头、青筋、种族特有的结或倒刺等）与勃起状态；大小与档案的剑（sword：偏大、硕大、偏小、短小，没写为与体型相称）一致，写相对体格的观感，不写尺寸数字': 'Hình dạng, màu sắc và đặc điểm của dương vật (hoặc cơ quan tương đương của chủng tộc) (quy đầu, gân xanh, nút thắt hoặc gai ngược riêng của tộc v.v.) và trạng thái cương; độ lớn khớp với Kiếm trong hồ sơ (sword: hơi lớn, to lớn, hơi nhỏ, ngắn nhỏ, không ghi là cân xứng với thể hình), viết cảm nhận so với vóc người, không viết số đo',
  '正在执行的动作与身体姿势，以及当下的情绪': 'Động tác đang làm và tư thế cơ thể, cùng cảm xúc lúc này',
});

const DIARY_PROMPT = '日期訂為角色登場的前一天，内容一两段、约 100–150 字，挑当天最在意的事写身体感受、自我解释或情绪，用角色自己的口吻收尾；可以有停顿、遮掩、否认、矛盾与记忆偏差。不要写成长篇。';
const DIARY_PROMPT_VI = 'Ngày đặt là một ngày trước khi nhân vật lên cảnh, nội dung một hai đoạn, khoảng 100–150 chữ, chọn chuyện nhân vật để tâm nhất hôm đó mà viết cảm giác cơ thể, lời tự giải thích hoặc cảm xúc, kết bằng giọng của chính nhân vật; có thể có ngập ngừng, che giấu, phủ nhận, mâu thuẫn và sai lệch ký ức. Đừng viết thành bài dài.';

const invert = (table) => new Map(Object.entries(table).map(([source, text]) => [text.normalize('NFC'), source]));
const NAMES_VI = new Map(Object.entries(GUIDE_NAMES));
const NAMES_BACK = invert(GUIDE_NAMES);
const TEXTS_VI = new Map(Object.entries(GUIDE_TEXTS));
const TEXTS_BACK = invert(GUIDE_TEXTS);

function mapGuide(guide, names, texts) {
  return String(guide ?? '').split(/\r?\n/).map((line) => {
    const match = line.normalize('NFC').match(/^(\s*\*?\s*)([^|｜{}]+?)(\s*[|｜]\s*)(.*?)\s*$/);
    if (!match) return texts.get(line.normalize('NFC').trim()) ?? line;
    const [, lead, name, bar, text] = match;
    return lead + (names.get(name) ?? name) + bar + (texts.get(text) ?? text);
  }).join('\n');
}

/** Quy tắc mô tả: tên trường luôn đổi về tên gốc khi lưu, vì mô tả đã lưu của nhân vật dùng tên đó làm khóa */
export const guideInputText = (guide) => mapGuide(guide, NAMES_VI, TEXTS_VI);
export const readGuideInput = (text) => mapGuide(text, NAMES_BACK, TEXTS_BACK).trim();

export const diaryPromptInputText = (prompt) => (String(prompt ?? '').trim() === DIARY_PROMPT ? DIARY_PROMPT_VI : String(prompt ?? ''));
export function readDiaryPromptInput(text) {
  const value = String(text ?? '').trim();
  return value.normalize('NFC') === DIARY_PROMPT_VI.normalize('NFC') ? DIARY_PROMPT : value;
}

/** Chữ hiện trong ô văn bản tự do; còn sót chữ Trung (văn bản người dùng tự viết) thì để nguyên cả đoạn */
export function translatedInputText(source) {
  const value = String(source ?? '');
  const text = viText(value);
  return CJK.test(text) ? value : text;
}

/** Chưa sửa thì trả nguyên bản gốc; sửa vài dòng thì chỉ các dòng đó đổi, dòng còn nguyên vẫn về bản gốc */
export function readTranslatedInput(text, source = '') {
  const value = String(text ?? '');
  const origin = String(source ?? '');
  if (!origin || value === origin) return value;
  if (value.trim() === translatedInputText(origin).trim()) return origin;
  if (!origin.includes('\n')) return value;
  // Dòng không cần dịch (JSON mẫu) thì bỏ qua, kẻo hai dòng chỉ khác thụt đầu bị lẫn vào nhau
  const lines = new Map(origin.split('\n').filter((line) => CJK.test(line)).map((line) => [translatedInputText(line).trim(), line]));
  return value.split('\n').map((line) => (line.trim() && lines.get(line.trim())) ?? line).join('\n');
}

/** Ô nhớ bản gốc đang hiện, để lúc lưu biết người dùng có sửa hay không */
export function setTranslatedField(node, source) {
  if (!node) return;
  node.value = translatedInputText(source);
  node.dataset.viSource = String(source ?? '');
}

export const readTranslatedField = (node) => readTranslatedInput(node?.value, node?.dataset?.viSource);

// ─── Giới tính thai và tên tháng ───────────────────────────────

const GENDER_LABELS = Object.freeze({ 男: 'Nam', 女: 'Nữ', 双: 'Song tính', 无: 'Không' });
const GENDER_BACK = new Map(Object.entries(GENDER_LABELS).map(([source, text]) => [text.toLowerCase(), source]));

export const genderInputText = (value) => String(value ?? '').split(',').map((item) => GENDER_LABELS[item.trim()] ?? item).join(',');
export const readGenderInput = (text) => String(text ?? '').normalize('NFC').split(/[,，]/).map((item) => item.trim())
  .map((item) => GENDER_BACK.get(item.toLowerCase()) ?? item).join(',').trim();

/** 「3月」 hiện là “Tháng 3”; dữ liệu giữ 「3月」 để ghép với ngày không bị dính số */
export const monthInputText = (name) => String(name ?? '').replace(/^(\d+)月$/, 'Tháng $1');
export const readMonthInput = (text) => String(text ?? '').normalize('NFC').replace(/^tháng\s*(\d+)$/i, '$1月');
/** Dòng mùa tách theo khoảng trắng, nên tháng đánh số thì ghi bằng số */
export const seasonMonthInputText = (name, month) => (name === `${month}月` ? String(month) : name);
