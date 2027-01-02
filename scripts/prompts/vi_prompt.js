// Bản Việt hóa: dịch phần chữ gửi cho mô hình sang tiếng Việt ngay trước khi gửi, rồi đổi các nhãn trong câu trả lời về giá trị gốc.
//
// Lời nhắc, định nghĩa công cụ và trạng thái trong mã nguồn vẫn là tiếng Trung: tính toán, dữ liệu lưu và các bản cập nhật của
// bản gốc dựa vào đó. Chỉ ba chỗ gửi đi (api.js, edit_gate.js, phần chèn vào cuộc trò chuyện chính) đi qua đây.
// Chữ của người dùng và của truyện (tin nhắn, thẻ nhân vật, sách thế giới, tên riêng, nhật ký, ghi chú) giữ nguyên.
import { VI_EXACT, VI_TEMPLATES } from '../i18n_vi_data.js';
import { translateEarlier, usePromptTranslator, viTextBase as viText } from '../i18n_vi.js';
import { ALL_BUILTIN_RACES, DERIVED_TYPE_RACES } from '../race_config.js';
import { fitCase, registerProperNames } from '../vi_case.js';
import { GUIDE_NAMES, GUIDE_TEXTS, raceInputText, readGenderInput, readRaceInput } from '../vi_fields.js';
import { PROMPT_TEMPLATES, PROMPT_TEXT } from './vi_prompt_data.js';

const CJK = /[\u4e00-\u9fff]/;
const countCjk = (text) => (text.match(/[\u4e00-\u9fff]/g) || []).length;
const nfc = (text) => String(text).normalize('NFC');

// ─── Nhãn cố định ───────────────────────────────────────────────

const STAGES = ['未激活', '无经期', '乏情期', '卵泡期', '排卵期', '黄体期', '月经期', '胚前期', '孕早期', '孕中期', '孕晚期', '临产期', '逾期', '延产期',
  '产兆前驱', '第一产程', '第二产程', '第三产程', '产后恢复', '假孕期', '回归期'];
const PHASES = ['潜伏期', '活跃期', '过渡期', '胎体下降', '胎体娩出', '间歇期', '供养器官娩出', '产后观察'];
const EMBRYO_TYPES = ['胎生', '卵生', '卵胎生', '胎转卵生', '不定型'];
const BACK_SIDES = ['左前', '右前', '左后', '右后'];
const FAMILIARITY = ['初识', '熟悉', '默契', '刻骨'];
const GENDERS = { 男: 'Nam', 女: 'Nữ', 双: 'Song tính', 无: 'Không' };

/** Nhãn hiện khác bảng giao diện: chủng tộc bỏ phần chú trong ngoặc, giới tính theo ô nhập */
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const LABELS = new Map([
  ...Object.entries(GENDERS),
  ...Object.entries(GUIDE_NAMES),
  ['未定', 'Chưa định'], ['未知', 'Chưa rõ'], ['不明', 'Không rõ'], ['童贞', 'Trai tân'],
  ...[...ALL_BUILTIN_RACES, ...DERIVED_TYPE_RACES].map((name) => [name, raceInputText(name)]).filter(([, label]) => !CJK.test(label)),
]);

registerProperNames([...ALL_BUILTIN_RACES, ...DERIVED_TYPE_RACES, '甲', '乙', '丙'].map((name) => viText(name)));

// ─── Bảng tra ───────────────────────────────────────────────────

/** Đoạn chữ đủ dài mới được thay khi nằm lẫn trong câu; ngắn hơn thì chỉ dịch khi khớp trọn dòng */
const MIN_CHUNK_CJK = 5;
const MIN_CHUNK_LENGTH = 8;
const HEAD = 2;
const chunksByHead = new Map();
const chunkTexts = new Map();
function addChunk(zh, vi) {
  const size = countCjk(zh);
  if ((size < MIN_CHUNK_CJK && !(size > 2 && zh.length >= MIN_CHUNK_LENGTH)) || chunkTexts.has(zh)) return;
  chunkTexts.set(zh, vi);
  const head = zh.slice(0, HEAD);
  if (!chunksByHead.has(head)) chunksByHead.set(head, []);
  chunksByHead.get(head).push([zh, vi]);
}
const CHUNK_SOURCES = [...Object.entries(PROMPT_TEXT), ...Object.entries(GUIDE_TEXTS), ...Object.entries(VI_EXACT)];
for (const [zh, vi] of CHUNK_SOURCES) addChunk(zh, vi);
// Lúc chạy, tiện ích bỏ bớt câu nói về công cụ đang tắt: ghép sẵn từng câu của đoạn dài để phần còn lại vẫn nhận ra.
// Chỉ nhận khi hai bên có cùng số câu và mọi mã tiếng Latinh của câu gốc đều còn trong câu dịch.
const codesOf = (text) => text.match(/[A-Za-z_][A-Za-z0-9_]{2,}/g) || [];
for (const [zh, vi] of CHUNK_SOURCES) {
  const from = zh.split(/(?<=[。；])/).map((part) => part.trim()).filter(Boolean);
  if (from.length < 2) continue;
  const to = vi.split(/(?<=[.;][”)]?)\s+(?!\d+[.)]\s)/).map((part) => part.trim()).filter(Boolean);
  if (from.length !== to.length) continue;
  from.forEach((part, index) => {
    if (codesOf(part).every((code) => to[index].includes(code))) {
      addChunk(part, to[index]);
      addChunk(part.replace(/[。；]$/, ''), to[index].replace(/[.;]$/, ''));
    }
  });
}
for (const list of chunksByHead.values()) list.sort((a, b) => b[0].length - a[0].length);

/** Chỗ chèn đứng ngay trước đơn vị thì phải là số: 「{0}天左右」 không được nuốt cả đầu câu */
const UNIT_NEXT = /^\s*(?:天|周|小时|分钟|个月|级|颗|枚)/;
const COUNT = /^\s*约?\s*[^\u4e00-\u9fff:：]*[两半数几一二三四五六七八九十]*\s*$/;

// Mẫu giao diện đã được viText lo; ở đây thêm mẫu của lời nhắc, và mẫu giao diện đủ dài để giá trị bên trong cũng được dịch theo bảng này
const templateRules = [...Object.entries(PROMPT_TEMPLATES), ...Object.entries(VI_TEMPLATES).filter(([zh]) => !(zh in PROMPT_TEMPLATES) && countCjk(zh) >= MIN_CHUNK_CJK)]
  .map(([zh, vi]) => {
    const parts = zh.split(/\{(\d+)\}/);
    const literals = parts.filter((_, index) => index % 2 === 0);
    return {
      re: new RegExp(`^${literals.map(escapeRegExp).join('([^\\n]*?)')}$`),
      order: parts.filter((_, index) => index % 2 === 1),
      vi,
      anchored: countCjk(literals[0]) >= 3,
      probe: literals.reduce((a, b) => (b.length > a.length ? b : a), ''),
      weight: countCjk(zh),
      inner: /[。！？；]./.test(zh),
      slots: literals.length,
      open: !literals.at(-1),
      leading: !literals[0],
      glued: literals.slice(1).map((next, index) => /[\u4e00-\u9fff]$/.test(literals[index]) || /^[\u4e00-\u9fff]/.test(next)),
      counts: literals.slice(1).map((text) => UNIT_NEXT.test(text)),
    };
  }).sort((a, b) => b.weight - a.weight || a.slots - b.slots);
/** 「bsIncubateEgg applied: 」 đứng đầu dòng kết quả công cụ: là nhãn, không phải tên nhân vật */
const TOOL_PREFIX = /^bs[A-Z]\w+ (?:[^:：]*: ?|[a-zA-Z ]*(?:applied|skipped|recorded|registered) )/;
/** 「bsAssistFetalPosition sibling applied to A. A腹中…」: đầu dòng kết thúc bằng dấu chấm thay vì hai chấm */
const TOOL_SENTENCE = /^(bs[A-Z]\w+ [a-zA-Z ]*(?:applied|skipped|recorded) (?:to|for) [^.:：，。；]{1,40}\. )(?=.*[\u4e00-\u9fff])/s;
/** Mẫu có dấu ngắt câu ở giữa: khi nhiều câu nhắc được nối lại, phải ghép các vế rồi mới khớp được */
const innerRules = templateRules.filter((rule) => rule.inner);
const MAX_JOINED = 6;

// ─── Dịch chữ gửi đi ────────────────────────────────────────────

const cache = new Map();
const MAX_CACHE = 6000;
const PUNCTUATION = [[/：\s*/g, ': '], [/，\s*/g, ', '], [/；\s*/g, '; '], [/。\s*/g, '. '], [/、\s*/g, ', '], [/\s*（/g, ' ('], [/）/g, ')'], [/「/g, '“'], [/」/g, '”'], [/！/g, '!'], [/？/g, '?']];
const westernPunctuation = (text) => PUNCTUATION.reduce((out, [from, to]) => out.replace(from, to), text);
const tidy = (text) => text.replace(/ {2,}/g, ' ').replace(/([(“\[]) /g, '$1').replace(/ ([,.;:)”\]])(?=[\s,.;:)”\]]|$)/g, '$1').trim();
const join = (left, right) => (left && right && /[\p{L}\p{N}\uE000-\uF8FF%)”:;,.]$/u.test(left) && /^[\p{L}\p{N}\uE000-\uF8FF(“]/u.test(right) ? `${left} ${right}` : left + right);

/** Nhãn hoặc câu có sẵn nguyên vẹn trong bảng; không có thì null */
function exact(core) {
  const label = LABELS.get(core) ?? PROMPT_TEXT[core] ?? GUIDE_TEXTS[core];
  if (label !== undefined) return label;
  return VI_EXACT[core] ?? null;
}

/** Đầu dòng của gợi ý cho cuộc trò chuyện chính: 「胎动：…」 */
const CUE_NAMES = { 刚刚发生: 'Vừa xảy ra', 限制: 'Giới hạn', 伴孕: 'Bạn thai', 体感: 'Thể cảm', 宫缩: 'Cơn gò', 胎动: 'Thai máy', 身体变化: 'Thay đổi cơ thể', 经前: 'Tiền kinh', 步调: 'Nhịp cơ thể', 需求: 'Nhu cầu', 原因: 'Nguyên nhân', 要点: 'Điểm chính' };
const CUE_PREFIX = new RegExp(`^(${Object.keys(CUE_NAMES).join('|')})：`);

/** Chỗ chèn chứa nửa cặp ngoặc nghĩa là khuôn đã nuốt sang mục kế bên */
function isBalanced(text) {
  let depth = 0;
  for (const char of text) {
    if (char === '（') depth += 1;
    else if (char === '）' && (depth -= 1) < 0) return false;
  }
  return depth === 0;
}

/** strict: chỗ chèn nằm giữa câu không được nuốt sang câu khác */
function applyTemplates(core, strict, rules = templateRules) {
  for (const rule of rules) {
    if (!core.includes(rule.probe)) continue;
    const match = rule.re.exec(core);
    if (!match) continue;
    if (rule.counts.some((count, index) => count && !COUNT.test(match[index + 1]))) continue;
    if (match.slice(1).some((slot) => !isBalanced(slot))) continue;
    if (rule.leading && (TOOL_PREFIX.test(core) || (rule.weight < 10 && rule.glued[0] && !match[1].trim()))) continue;
    // Mẫu ngắn dễ khớp nhầm: chỗ chèn phải là một cụm gọn, không phải cả đoạn văn
    if (strict && match.slice(1).some((slot, index) => /[。；]/.test(slot) && (index < rule.slots - 2 || !rule.open || rule.weight < 12))) continue;
    if (rule.weight < 6 && !rule.anchored && match.slice(1).some((slot) => slot.length > 40 || /[。；{}\n]/.test(slot) || (rule.weight < 4 && /[，：]/.test(slot)))) continue;
    if (match.slice(1).some((slot) => CUE_PREFIX.test(slot.trim()))) continue;
    // 「由凯随身带着 → 山洞」: hai đầu mũi tên là hai nhãn riêng
    if (rule.weight < 8 && !rule.probe.includes('→') && !rule.vi.includes('→') && match.slice(1).some((slot) => slot.includes(' → '))) continue;
    const values = {};
    const sources = {};
    rule.order.forEach((id, index) => { sources[id] = match[index + 1]; values[id] = translateSlot(match[index + 1]); });
    // 「{0}腹中{1}」: khuôn chỉ có vài chữ, chỗ chèn dính liền chữ mà không dịch được thì đó là câu của người dùng, không xáo trộn
    if (rule.weight < 4 && rule.order.some((id, index) => rule.glued[index] && CJK.test(values[id]))) continue;
    let out = '';
    let from = 0;
    for (const { 0: whole, 1: id, index: at } of rule.vi.matchAll(/\{(\d+)\}/g)) {
      out += rule.vi.slice(from, at);
      from = at + whole.length;
      const value = values[id] === undefined ? whole : fitCase(out, sources[id], values[id]);
      const before = /[\p{L}}]/u.test(rule.vi[at - 1] || '') && /^[\p{L}\uE000-\uF8FF]/u.test(value) ? ' ' : '';
      const after = /[\p{L};,:.\uE000-\uF8FF]$/u.test(value) && /\p{L}/u.test(rule.vi[from] || '') ? ' ' : '';
      out += before + value + after;
    }
    return tidy(out + rule.vi.slice(from));
  }
  return null;
}

const EDGES = /^([\s，。；：、！？]*)([^]*?)([\s，。；：、！？]*)$/;
/** Mẩu câu bị cắt giữa cặp ngoặc thì ngoặc lẻ ở mép cũng tách ra */
const CUT_EDGES = /^([\s，。；：、！？（）]*)([^]*?)([\s，。；：、！？（）]*)$/;

/** Giá trị chèn vào mẫu, hoặc phần chữ giữa hai đoạn đã dịch: giữ khoảng trắng hai đầu, dấu câu ở mép dịch riêng */
function translateSlot(raw) {
  const core = raw.trim();
  if (!core || !CJK.test(core)) return westernPunctuation(raw);
  const start = raw.indexOf(core);
  const whole = translateLine(core);
  if (!CJK.test(whole)) return raw.slice(0, start) + whole + raw.slice(start + core.length);
  const [, before, body, after] = (isBalanced(core) ? EDGES : CUT_EDGES).exec(raw);
  const inner = westernPunctuation(before) + translateLine(body) + westernPunctuation(after);
  // Tên riêng chữ Hán được giữ lại thì cả câu vẫn có thể khớp mẫu kèm dấu chấm: lấy bản còn ít chữ Hán hơn
  return countCjk(whole) < countCjk(inner) ? raw.slice(0, start) + whole + raw.slice(start + core.length) : inner;
}

/** Thay các đoạn đã có bản dịch nằm lẫn trong câu; không gặp đoạn nào thì null */
function replaceChunks(core) {
  let out = '';
  let start = 0;
  let found = false;
  const flush = (end) => {
    if (end <= start) return;
    const gap = core.slice(start, end);
    out = join(out, CJK.test(gap) ? fitCase(out, gap, translateSlot(gap)) : westernPunctuation(gap));
  };
  for (let index = 0; index < core.length;) {
    const hit = chunksByHead.get(core.slice(index, index + HEAD))?.find(([zh]) => core.startsWith(zh, index));
    if (!hit) { index += 1; continue; }
    flush(index);
    out = join(out, fitCase(out, hit[0], hit[1]));
    index += hit[0].length;
    start = index;
    found = true;
  }
  if (!found) return null;
  flush(core.length);
  return tidy(out);
}

/** Tách theo dấu câu từ lớn đến nhỏ; dấu nằm ngoài ngoặc được xét trước */
const OUTSIDE = '(?![^（）]*）)';
const SPLITTERS = [
  new RegExp(`([。！？；;]\\s*)${OUTSIDE}`), /([。！？；;]\s*)/,
  new RegExp(`([，,]\\s*)${OUTSIDE}`), new RegExp(`(：\\s*|\\s*[／/]\\s*|、|\\s*·\\s*|\\s+\\+\\s+|\\s+→\\s+)${OUTSIDE}`), /([，,]\s*)/,
  /(：\s*|【|】|\s*（|）|「|」|\s*[／/]\s*|、|\s*·\s*|\s+\+\s+)/,
];
const LIST_MARKS = /([、·()（）／/；;，,：:\s]+)/;

/** Số kèm đơn vị: 「约 9 天」「4→7级」 */
const UNIT_RULES = [
  [/^约\s*(\S*\d)\s*(天|周|小时|分钟|个月|年|颗|枚|次|轮|级)$/, (n, unit) => (unit === '级' ? `khoảng cấp ${n}` : `khoảng ${n} ${UNIT_NAMES[unit]}`)],
  [/^([\d.,→～–-]*\d)\s*(天|周|小时|分钟|个月|颗|枚|次|轮|级)$/, (n, unit) => (unit === '级' ? `cấp ${n}` : `${n} ${UNIT_NAMES[unit]}`)],
];
const UNIT_NAMES = { 天: 'ngày', 周: 'tuần', 小时: 'giờ', 分钟: 'phút', 个月: 'tháng', 年: 'năm', 颗: 'quả', 枚: 'quả', 次: 'lần', 轮: 'vòng' };

function applyUnits(core) {
  for (const [pattern, write] of UNIT_RULES) {
    const match = pattern.exec(core);
    const text = match && write(match[1], match[2]);
    if (text) return text;
  }
  return null;
}

/** Ngày trong truyện: 「帝国历 312年 霜月9日 周一 08:00」 → “ngày 9 霜月 năm 312 帝国历, Thứ Hai, 08:00”; tên tháng, tên kỷ nguyên tự đặt giữ nguyên */
const DATE = /^(?:((?!今天是|\d+年|\S*\d+年 )\S+ |[^\s\d第约年月日，。：；、]{1,6}(?=\d+年)))?(?:(\d+)年\s*)?(?:第?(\d+)月|(?!第)([^\s\d年月日]{1,7}月?)(?<!第))(\d+)日(?: ([^\s\d]+))?(?: (\d{1,2}:\d{2}))?$/;
const MONTHS = new Map(['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'].map((name, index) => [`${name}月`, index + 1]));
const monthLabel = (name) => (MONTHS.has(name) ? `tháng ${MONTHS.get(name)}` : name.replace(/^第?(\d+)月$/, 'tháng $1'));
const CALENDAR = /本聊天的历法：(?:([^，。；]+)，)??([^，。；]+天|公历（[^）]*）)，一年约 (\S+) 天(?:；一周 (\d+) 天（([^）]*)）)?(?:；季节：([^。]*?))?(?:。|$)/;
/** 「本聊天的历法：…」: câu mô tả lịch, tên tháng và tên thứ tự đặt giữ nguyên */
function describeCalendar([, era, months, year, weekLength, weekdays, seasons]) {
  const list = (text, write) => text.split('、').map(write).join(', ');
  return `Lịch pháp của cuộc trò chuyện này: ${era ? `${era}, ` : ''}${months.startsWith('公历') ? translateLine(months) : list(months, (item) => item.replace(/^(.+?)(\d+)天$/, (_, name, days) => `${monthLabel(name)} có ${days} ngày`))}, một năm khoảng ${year} ngày${
    weekLength ? `; một tuần ${weekLength} ngày (${list(weekdays, (name) => translateLine(name))})` : ''}${
    seasons ? `; các mùa: ${list(seasons, (item) => item.replace(/^(.+?)（(.+?)(\d+)日起，(.+?)）$/, (_, name, month, day, heat) => `${translateLine(name)} (từ ngày ${day} ${monthLabel(month)}, ${translateLine(heat).toLowerCase()})`))}` : ''}.`;
}

function translateDate(core) {
  const span = /^([^\s\d，。；：、（）约第]{1,7}月)(\d+)天$/.exec(core);
  if (span) return `${monthLabel(span[1])} có ${span[2]} ngày`;
  const match = DATE.exec(core);
  if (!match) return null;
  const [, era, year, month, name, day, weekday, clock] = match;
  return [
    `ngày ${day} ${month ? `tháng ${month}` : monthLabel(name)}${year ? ` năm ${year}` : ''}${era ? ` ${era.trim()}` : ''}`,
    weekday && (exact(weekday) ?? viText(weekday)), clock,
  ].filter(Boolean).join(', ');
}

/** Kết quả công cụ nối nhiều câu bằng dấu chấm Latinh: 「…: penetrationState=idle. 锁已消退，顺利拔出。」 */
function translateToolLine(marker, rest) {
  const head = marker.replace(/（([^（）]*)）(?=: $)/, (_, label) => ` (${fitCase('(', label, translateLine(label))})`);
  const out = rest.split(/((?<=[a-z\d）」\u4e00-\u9fff])\.\s+)/).reduce((done, part, index) => done + (index % 2 === 1 ? part : fitCase(done, part, translateSlot(part))), head);
  return /\s$/.test(rest) ? out : out.trimEnd();
}

const NOTED = /^([^，。；：（）]+)（([^（）]*(?:（[^（）]*）[^（）]*)*)）$/;
/** 「4 颗（与身体最熟悉的 凯 交合，更容易排卵）」: lời chú trong ngoặc ở cuối là một câu riêng, không cắt theo dấu phẩy bên trong */
function translateNoted(core) {
  const match = NOTED.exec(core);
  if (!match || !/[，。；]/.test(match[2])) return null;
  const note = `（${match[2]}）`;
  const head = `${translateSlot(match[1])} `;
  return tidy(`${head}${fitCase(head, note, (exact(note) ?? applyTemplates(note, true) ?? `(${translateLine(match[2])})`).trim())}`);
}

/** 「第1、2、3胎」: dấu 、 bên trong được thay tạm để câu không bị cắt giữa danh sách */
const FETUS_COMMA = '\uE002';
const MANY_FETUSES = /第\d+(?:、\d+)+胎/g;
const joinFetusNumbers = (text) => text.replace(MANY_FETUSES, (hit) => hit.replaceAll('、', FETUS_COMMA));
const openFetusNumbers = (text) => text.replaceAll(FETUS_COMMA, ', ');

const ONE_FETUS = `第\\d+(?:${FETUS_COMMA}\\d+)*胎`;
const FETUS_LIST = new RegExp(`^([^，。；：:、（）了]{0,60}?)(腹中的?|的)?(${ONE_FETUS}(?:、${ONE_FETUS})*)$`);
/** 「凛第1胎、第2、3胎」「凛腹中第2胎」: nhiều thai cùng lúc, kèm tên người mang */
function translateFetusList(core) {
  const match = FETUS_LIST.exec(core);
  if (!match) return null;
  const owner = match[1].trim() && translateSlot(match[1]).trim();
  const list = match[3].split('、').map((item) => `thai thứ ${item.slice(1, -1)}`).join(', ');
  return owner ? `${list} ${match[2]?.startsWith('腹中') ? 'trong bụng' : 'của'} ${owner}` : list;
}

const OWNED = /^([^\u4e00-\u9fff，。；：、（）「」→·]{1,60})的(?!.*(?:第\d|自己|还没|已|被|了|正在))([\u4e00-\u9fff][^，。；：·]*)$/;
/** 「Trần Thị Hoa的胎盘」: tên người viết bằng chữ Latinh, phần sau là nhãn đã biết */
function translateOwned(core) {
  const match = OWNED.exec(core);
  if (!match || !/\p{L}/u.test(match[1])) return null;
  const owned = translateLine(match[2]);
  return CJK.test(owned) ? null : `${owned} của ${match[1].trim()}`;
}

const CHILD = /^([^，。；：:、（）]{1,40})的孩子（(女|男|未定|未知)）$/;
/** 「凯的孩子（男）」: con của ai, giới tính gì; tên cha giữ nguyên chữ Hán cũng được */
function translateChild(core) {
  const match = CHILD.exec(core);
  return match && `con của ${translateSlot(match[1]).trim()} (${fitCase('(', match[2], translateLine(match[2]))})`;
}

const EGG_LINE = /^([^：，。；]{1,60}?)的 ([!-9;-~]+)：(.+)$/;
const NEST_NAME = /^([^\u4e00-\u9fff，。；：（）→]{1,60})巢$/;
/** 「凛的 egg-1：凯抱孵，约剩 3 天」 và tên tổ dựng sẵn 「凛巢」 */
function translateEggLine(core) {
  const egg = EGG_LINE.exec(core);
  if (egg) return `${egg[2]} của ${translateSlot(egg[1]).trim()}: ${translateLine(egg[3])}`;
  const nest = NEST_NAME.exec(core);
  return nest ? `tổ của ${nest[1].trim()}` : null;
}

/** Danh sách nhãn (「·4级·人形」「精灵、人类」): chỉ nhận khi mọi mục đều là nhãn đã biết */
function translateLabelList(core) {
  const parts = core.split(LIST_MARKS);
  if (parts.length < 2) return null;
  // Khoảng trắng trong tên 「Trần Thị Hoa的胎盘」 không phải dấu ngăn cách nhãn
  if (parts.some((part, index) => index % 2 === 1 && !part.trim() && /\p{Script=Latin}$/u.test(parts[index - 1]))) return null;
  const out = [];
  for (const [index, part] of parts.entries()) {
    if (index % 2 === 1) { out.push(westernPunctuation(part)); continue; }
    const label = CJK.test(part) ? exact(part) ?? applyUnits(part) ?? viText(part) : part;
    if (CJK.test(label)) return null;
    out.push(label);
  }
  return out.reduce((done, label, index) => join(done, fitCase(done, parts[index], label)), '');
}

/** Từ vế index trở đi, ghép dài nhất có thể thành một câu có sẵn; trả về bản dịch và vế cuối đã dùng */
function translateJoined(parts, index) {
  for (let end = Math.min(parts.length - 1, index + (MAX_JOINED - 1) * 2); end > index; end -= 2) {
    const text = parts.slice(index, end + 1).join('').trim();
    if (!text || !parts[end]) continue;
    const stop = parts[end + 1]?.trim() ?? '';
    const full = stop ? exact(text + stop) ?? applyTemplates(text + stop, true, innerRules) : null;
    if (full !== null) return { vi: full, end, closed: true };
    const vi = exact(text) ?? applyTemplates(text, true, innerRules);
    if (vi !== null) return { vi, end, closed: false };
  }
  return null;
}

/** Câu ghép lúc chạy: tách dần theo dấu câu; phần nào nhận ra thì dịch phần đó */
function translateParts(core, level = 0) {
  for (let step = level; step < SPLITTERS.length; step += 1) {
    const parts = core.split(SPLITTERS[step]);
    if (parts.length < 3) continue;
    let changed = false;
    let closed = false;
    let used = -1;
    const out = parts.reduce((done, part, index) => join(done, fitCase(done, part, translatePart(part, index))), '');
    if (changed) return tidy(out);
    function translatePart(part, index) {
      if (index <= used) return '';
      if (index % 2 === 1) return closed ? part.slice(1) : westernPunctuation(part);
      closed = false;
      if (!CJK.test(part)) return part;
      const joined = step <= 1 ? translateJoined(parts, index) : null;
      if (joined) { used = joined.end; closed = joined.closed; changed = true; return joined.vi; }
      // Câu có sẵn trong bảng thường kèm cả dấu chấm
      const whole = step <= 1 && parts[index + 1] ? exact(part + parts[index + 1].trim()) ?? applyTemplates(part + parts[index + 1].trim(), true) : null;
      if (whole !== null) { closed = true; changed = true; return whole; }
      const vi = translateSlot(part);
      if (vi !== part) changed = true;
      return vi;
    }
  }
  return null;
}

function translateLine(core) {
  if (!core || !CJK.test(core)) return core;
  const cached = cache.get(core);
  if (cached !== undefined) return cached;
  const result = nfc(translateUncached(core));
  if (cache.size >= MAX_CACHE) cache.clear();
  cache.set(core, result);
  return result;
}

/** 「谨慎尝试 对自己的能力仍有疑虑…」: tên bậc tâm lý và các câu biểu hiện dựng sẵn, cách nhau một dấu cách */
function translateStage(core) {
  const at = core.indexOf(' ');
  if (at < 2 || at > 8 || !/。$/.test(core)) return null;
  const name = exact(core.slice(0, at));
  const lines = core.slice(at + 1).split(/(?<=。) /).map((line) => exact(line));
  return name === null || lines.includes(null) ? null : `${name}: ${lines.join(' ')}`;
}

function translateUncached(core) {
  const known = exact(core);
  if (known !== null) return known;
  const staged = translateStage(core);
  if (staged !== null) return staged;
  const calendar = CALENDAR.exec(core);
  if (calendar) {
    const [before, after] = [core.slice(0, calendar.index), core.slice(calendar.index + calendar[0].length)];
    return [before, after].map((part) => translateLine(part.trim())).join('\n').replace('\n', ` ${describeCalendar(calendar)} `).trim();
  }
  // Đầu dòng của danh sách và của câu trả lời công cụ giữ nguyên, phần sau dịch riêng
  const sentence = TOOL_SENTENCE.exec(core)?.[1];
  if (sentence) return translateToolLine(sentence, core.slice(sentence.length));
  const marker = /^(?:[-*•]\s+|\d+[.)]\s+|bs\w+(?: [^:：]*)?: )/.exec(core)?.[0];
  if (marker && !/^bs/.test(marker) && exact(core.slice(marker.length)) !== null) return marker + exact(core.slice(marker.length));
  const field = /^(\*?)([\u4e00-\u9fff]{2})\|(.*)$/.exec(core);
  if (field && GUIDE_NAMES[field[2]]) return `${field[1]}${GUIDE_NAMES[field[2]]}|${translateLine(field[3])}`;
  const units = applyUnits(core) ?? translateDate(core) ?? translateEarlier(core, translateLine);
  if (units !== null) return units;
  const templated = applyTemplates(core, true);
  if (templated !== null) return templated;
  if (marker?.startsWith('bs')) return translateToolLine(marker, core.slice(marker.length));
  const composed = translateFetusList(core) ?? translateEggLine(core) ?? translateChild(core) ?? translateOwned(core);
  if (composed !== null) return composed;
  // Mã nguồn nối thêm dấu chấm Latinh vào sau câu chữ Trung: 「约剩 45 天.」
  if (/[\u4e00-\u9fff）」]\.$/.test(core)) return `${translateLine(core.slice(0, -1))}.`;
  const noted = translateNoted(core);
  if (noted !== null && !CJK.test(noted)) return noted;
  const split = translateParts(core);
  if (split !== null && !CJK.test(split)) return split;
  const loose = applyTemplates(core, false);
  if (loose !== null && (split === null || countCjk(loose) < countCjk(split))) return loose;
  if (noted !== null && (split === null || countCjk(noted) < countCjk(split))) return noted;
  const code = /^[\x20-\x7e\uE000-\uF8FF]*[.:;,] (?=[\u4e00-\u9fff])/.exec(core)?.[0];
  if (code && !marker) return code + translateLine(core.slice(code.length));
  const cue = CUE_PREFIX.exec(core);
  if (cue) return `${CUE_NAMES[cue[1]]}: ${translateLine(core.slice(cue[0].length).trim())}`;
  if (marker) return marker + translateLine(core.slice(marker.length));
  const listed = translateLabelList(core);
  if (listed !== null) return listed;
  const replaced = replaceChunks(core);
  if (replaced !== null) return split !== null && countCjk(split) < countCjk(replaced) ? split : replaced;
  if (/^\[[^\]]+\][^\s]|[x×%-]/.test(core) && core.length <= 80) {
    const race = raceLabel(core);
    if (race !== null) return race;
  }
  const tool = /^bs[A-Z]\w+ registered #\d+ /.exec(core)?.[0];
  if (tool) return tool + translateLine(core.slice(tool.length));
  const label = /^bs[A-Z]/.test(core) ? core : viText(core);
  if (!CJK.test(label)) return label;
  return split ?? core;
}

/** Tên chủng tộc; phần phụ tự đặt (「修炼-金丹」) giữ nguyên, miễn là đọc ngược lại vẫn ra tên gốc */
function raceLabel(text) {
  const label = raceInputText(text);
  if (!CJK.test(label)) return label;
  const partial = text.replace(/[^[\]\s\dx×%/-]+/g, (part) => LABELS.get(part) ?? part);
  return partial !== text && readRace(partial) === text ? partial : null;
}

const maskOf = (index) => `\uE000${String.fromCharCode(0xE100 + index)}`;

/** Nhãn dài hơn có chứa tên người (「海德」 trong 「海德拉」) thì không che phần đó */
const coverCache = new Map();
function coversOf(name) {
  if (!coverCache.has(name)) coverCache.set(name, [...LABELS.keys()].filter((label) => label !== name && label.includes(name)));
  return coverCache.get(name);
}
const hide = (text, names) => names.reduce((out, name, index) => {
  const covers = coversOf(name).filter((label) => out.includes(label));
  if (!covers.length) return out.split(name).join(maskOf(index));
  return out.replace(new RegExp([...covers, name].map(escapeRegExp).join('|'), 'g'), (hit) => (hit === name ? maskOf(index) : hit));
}, text);
const reveal = (text, names) => names.reduce((out, name, index) => out.split(maskOf(index)).join(name), text);

/** Tên riêng viết bằng chữ Hán không được đụng tới: che đi trong lúc dịch rồi trả lại */
function translateWithNames(core, names) {
  const known = exact(core);
  if (known !== null) return known;
  const present = names.filter((name) => core.includes(name));
  if (!present.length) return translateLine(core);
  const whole = reveal(translateLine(hide(core, present)), present);
  // Tên một chữ (「凛」) có thể trùng với chữ nằm trong từ thường: thử thêm lần không che, bản nào còn ít chữ Hán hơn thì lấy
  const long = present.filter((name) => name.length > 1);
  if (long.length === present.length) return whole;
  const loose = reveal(translateLine(hide(core, long)), long);
  const kept = present.every((name) => loose.split(name).length === core.split(name).length);
  return countCjk(loose) < countCjk(whole) || (kept && countCjk(loose) === countCjk(whole)) ? loose : whole;
}

const usableNames = (names) => [...new Set(names || [])].map((name) => String(name || '').trim())
  .filter((name) => CJK.test(name) && exact(name) === null).sort((a, b) => b.length - a.length).slice(0, 200);

function translateBlock(text, context) {
  return text.split('\n').map((line) => {
    const core = line.trim();
    if (!core || !CJK.test(core)) return line;
    // Dòng JSON (trạng thái nhân vật trong lời nhắc của cuộc trò chuyện chính)
    if (/^[[{].*[\]}]$/.test(core) && exact(core) === null) {
      try {
        const parsed = JSON.parse(core);
        if (parsed && typeof parsed === 'object') return JSON.stringify(translateValue(parsed, '', context)).replace(/<\//g, '<\\/');
      } catch { /* không phải JSON thì dịch như câu thường */ }
    }
    const vi = exact(core) ?? openFetusNumbers(translateWithNames(joinFetusNumbers(core), context.names));
    return line.slice(0, line.indexOf(core)) + vi + line.slice(line.indexOf(core) + core.length);
  }).join('\n');
}

/** Phần chèn vào cuộc trò chuyện chính mang trạng thái nhân vật dưới dạng một dòng JSON: khóa của nó là tên nhân vật */
function namesInStates(text) {
  return text.split('\n').filter((line) => line.startsWith('{"') && line.includes('"profile":')).flatMap((line) => {
    try { return Object.entries(JSON.parse(line)).filter(([, value]) => value?.profile).map(([name]) => name); } catch { return []; }
  });
}

/** Lời nhắc hệ thống, phần chèn vào cuộc trò chuyện chính và các câu chỉ dẫn: dịch theo từng dòng */
export function toVietnamesePrompt(text, { names = [] } = {}) {
  if (typeof text !== 'string' || !CJK.test(text)) return text;
  return translateBlock(text, contextOf([...names, ...namesInStates(text)]));
}

// ─── Dữ liệu gửi kèm ────────────────────────────────────────────

/** Nguyên khối là chữ của truyện hoặc của người dùng */
const STORY_KEYS = new Set(['recent_messages', 'mainflow_context_snapshot', 'mainflow_resolved_messages', 'mainflow_resolved_system_messages', 'resolved_worldbook_prompt',
  'character_worldbook', 'global_worldbooks', 'character_worldbook_name', 'character_additional_worldbook_names', 'current_character', 'character_description', 'user_persona',
  'chat_id', 'tracked_females', 'priority_character_names', 'target_character', 'registered_females', 'previous_notes', 'checkup', 'truth',
  'emotionalMates', 'marriageMates', 'latestSexPartner', 'subject', 'holder', 'partner', 'female', 'male', 'pregnant_by', 'providerSources', 'provider', 'mother', 'registeredAs', 'output_language']);
/** Chữ tự do: chỉ dịch khi trọn câu là chữ dựng sẵn của tiện ích */
const FREE_KEYS = new Set(['name', 'description', 'content', 'note', 'notes', 'comment', 'text', 'reason', 'time', 'date', 'father', 'fathers', 'selectedFather', 
  'stageProfiles', 'mens', 'preg', 'normalDescription', 'pregnantDescription', 'sireDescription', 'diary', 'symptomFlavors', 'title', 'desc', 'era', 'id',
  'custom_notes', 'user_instruction', 'world_baseline_prompt', 'skill_baseline_prompt', 'outfit_prompt', 'initial_skill_prompt', 'wardrobe_prep_prompt', 'breeding_inference_prompt']);
const RACE_KEY = /race|bloodline|derivedType|species/i;
/** Khóa của khối này là tên nhân vật */
const NAMED_MAP_KEYS = new Set(['existing_state', 'visible_pregnancy_physiology', 'self_test_results', 'nextUpdates', 'notify']);

/** Dòng tạm mà hệ thống ghi khi tua thời gian, chờ AI viết lại */
const ROUTINE_NOTE = /^（镜头外 [^，]+，待补写）/;
/** Nhãn hệ thống đặt trước lý do của bsGrowBody; phần sau là lời AI viết, giữ nguyên */
const FIGURE_NOTE = '身材变化：';
/** Giá trị cố định của ô holder khi con non không nằm trong túi của ai */
const NOT_IN_POUCH = '不在袋里';

/** 「第3日」 */
const PROMPT_TIME = /^第\s*\d+\s*[日天]$/;


/** Chữ tự do nhưng do hệ thống ghi (「母体血脉由…转为…，腹中开始血脉排斥」): chỉ nhận khi dịch được trọn câu */
const SYSTEM_NOTE_WEIGHT = 8;
function translateSystemNote(value, context) {
  const present = context.names.filter((name) => value.includes(name));
  const masked = hide(value.trim(), present);
  if (!templateRules.some((rule) => rule.weight >= SYSTEM_NOTE_WEIGHT && rule.re.test(masked))) return null;
  const text = translateLine(masked);
  return CJK.test(text) ? null : reveal(text, present);
}

const DRUG_NOTE = ' 药效：';
function translateString(value, key, context) {
  if (!CJK.test(value)) return value;
  if (RACE_KEY.test(key)) return raceLabel(value) ?? translateBlock(value, context);
  if (context.all.has(value)) return value;
  const known = exact(value.trim());
  if (key === 'name' && known !== null) context.renamed?.set(nfc(known).toLowerCase(), value);
  if (key === 'time' || key === 'date') return known ?? translateDate(value.trim()) ?? (PROMPT_TIME.test(value.trim()) ? translateLine(value.trim()) : value);
  if (key.endsWith('_interpret')) return known ?? translateStage(value) ?? value;
  if (key === 'description' && value.includes(DRUG_NOTE)) {
    const [text, note] = value.split(DRUG_NOTE);
    return `${exact(text.trim()) ?? text} Dược hiệu: ${translateLine(note)}`;
  }
  if (key === 'content' && ROUTINE_NOTE.test(value)) return translateBlock(value, context);
  if (key === 'content' && value.startsWith(FIGURE_NOTE)) return `Thay đổi dáng người: ${value.slice(FIGURE_NOTE.length)}`;
  if (FREE_KEYS.has(key)) return known ?? translateSystemNote(value, context) ?? (value.includes('\n') ? value.split('\n').map((line) => exact(line.trim()) ?? line).join('\n') : value);
  if (known !== null) return known;
  return translateBlock(value, context);
}

const DESCRIPTION_KEY = /descriptions?$/i;
const FIELDS_BACK = new Map(Object.entries(GUIDE_NAMES).map(([zh, vi]) => [nfc(vi).toLowerCase(), zh]));
/** Tên trường và tên đồ vật dùng chung một bảng nhớ, nên tên trường có tiền tố riêng */
const fieldSlot = (label) => `field:${nfc(label).trim().toLowerCase()}`;

const translateKey = (key, parent, context) => {
  if (!CJK.test(key)) return key;
  if (RACE_KEY.test(parent)) return raceLabel(key) ?? key;
  if (NAMED_MAP_KEYS.has(parent) || context.all.has(key)) return key;
  const label = exact(key) ?? viText(key);
  if (CJK.test(label)) return key;
  // Tên trường mô tả tự đặt trùng với một chữ có trong bảng: nhớ lại để câu trả lời ghi đúng vào trường cũ
  if (DESCRIPTION_KEY.test(parent) && !GUIDE_NAMES[key]) {
    const slot = fieldSlot(label);
    if (!context.renamed || FIELDS_BACK.has(nfc(label).toLowerCase()) || (context.renamed.get(slot) ?? key) !== key) return key;
    context.renamed.set(slot, key);
  }
  return label;
};

function translateValue(value, key, context) {
  if (typeof value === 'string') return translateString(value, key, context);
  if (Array.isArray(value)) return value.map((item) => translateValue(item, key, context));
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([childKey, child]) => [
    translateKey(childKey, key, context),
    STORY_KEYS.has(childKey) ? (child === NOT_IN_POUCH ? exact(child) : child) : translateValue(child, FREE_KEYS.has(key) && typeof child === 'string' && !childKey.endsWith('_interpret') ? key : childKey, context),
  ]));
}

/** Định nghĩa công cụ: mọi chữ đều là của tiện ích; enum là nhãn */
function translateTools(value, key, context) {
  if (typeof value === 'string') return translateBlock(value, context);
  if (Array.isArray(value)) return value.map((item) => (key === 'enum' && typeof item === 'string' ? exact(item) ?? item : translateTools(item, key, context)));
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([childKey, child]) => [childKey, translateTools(child, childKey, context)]));
}

const asList = (value) => (Array.isArray(value) ? value : []);

/** Mọi tên riêng thấy được trong payload */
export function collectPromptNames(payload) {
  const source = payload && typeof payload === 'object' ? payload : {};
  return [
    ...Object.keys(source.existing_state && !source.existing_state.profile ? source.existing_state : {}),
    source.existing_state?.name, source.target_character, source.current_character?.name,
    ...asList(source.tracked_females), ...asList(source.registered_females), ...asList(source.priority_character_names),
    ...asList(source.registered_sires).map((sire) => sire?.name),
  ].filter((name) => typeof name === 'string' && name.trim());
}

const contextOf = (names, renamed = null) => ({ names: usableNames(names), all: new Set(names), renamed });

/** Phần dữ liệu gửi kèm lời nhắc hệ thống; renamed (Map) nhận các tên dựng sẵn đã đổi sang tiếng Việt (thuốc, kỹ năng, quần áo) */
export function toVietnamesePayload(payload, renamed = null) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return payload;
  const context = contextOf(collectPromptNames(payload), renamed);
  return Object.fromEntries(Object.entries(payload).map(([key, value]) => {
    if (STORY_KEYS.has(key)) return [key, value];
    return [key, key === 'available_tools' ? translateTools(value, '', context) : translateValue(value, key, context)];
  }));
}

/** Tham số tools của lời gọi công cụ gốc cùng câu chỉ dẫn đi kèm */
export function toVietnameseToolPlan(plan) {
  if (!plan) return plan;
  const context = contextOf([]);
  return { ...plan, tools: translateTools(plan.tools, '', context), instruction: toVietnamesePrompt(plan.instruction) };
}

// ─── Đọc câu trả lời ────────────────────────────────────────────

const invert = (names, extra = {}) => new Map([
  ...names.flatMap((name) => [viText(name), exact(name) ?? viText(name)].map((label) => [nfc(label).toLowerCase(), name])),
  ...Object.entries(extra),
]);
const CODES_BACK = invert([...STAGES, ...PHASES, ...EMBRYO_TYPES, ...BACK_SIDES]);
const LEVELS_BACK = invert(FAMILIARITY);
const FIRST_BACK = invert(['不明', '童贞'], { 'chưa rõ': '不明', 'còn trinh': '童贞', 'còn tân': '童贞' });
const FATHER_BACK = new Map([['chưa rõ', '未知'], ['không rõ', '未知'], ['chưa biết', '未知']]);
const WEAR_BACK = invert(['整齐']);
const GENDER_KEY = /gender|^sex$/i;
const FIRST_KEY = /virginity$/i;
const NAME_KEYS = new Set(['name', 'drug', 'skill', 'item']);
const RACE_MAP_KEYS = new Set(['breedingSeasons', 'diapauseWakes', 'derivedPeaks']);

const back = (table, value) => table.get(nfc(value).trim().toLowerCase()) ?? value;
/** 「兽耳族-Miêu Hựu x 蜥蜴人」 → bỏ khoảng trắng quanh dấu lai để so khớp như bản gốc */
const readRace = (text) => (/[a-zà-ỹ]/i.test(text) ? readRaceInput(text).replace(/\s*([xX×])\s+(?=[\u4e00-\u9fff\d])/g, '$1') : text);

/** Đơn vị đi kèm con số, kèm số lần đơn vị đó có trong một đơn vị của trường */
const AMOUNT_UNITS = {
  age: [['tuổi|năm tuổi|năm|岁|歲|年', 1], ['tháng tuổi|tháng|个月', 12], ['ngày tuổi|ngày|天', 365]],
  minute: [['phút|分钟', 1]], hour: [['giờ|tiếng|小时', 1]], day: [['ngày|天', 1]], week: [['tuần|周', 1]], month: [['tháng|个月', 1]], year: [['năm|年', 1]],
};
const AMOUNT = /^(?:(?:khoảng|chừng|hơn|trên|gần|đã|约)\s*)?(\d+(?:[.,]\d+)*)\s*([^\d\s(（][^\d(（]*?)?\s*(?:[(（].*)?$/i;
/** 「18 tuổi」, 「hơn 1.000 tuổi」, 「2 giờ」 → số; bản gốc chỉ nhận số trơn, có chữ là bỏ cả giá trị. Không chắc là một con số thì để nguyên */
function readAmount(value, key) {
  const match = AMOUNT.exec(nfc(value).trim());
  if (!match || (match[1] === value.trim() && !/[.,]/.test(value))) return value;
  const [, digits, unit] = match;
  const scale = unit ? AMOUNT_UNITS[key].find(([names]) => names.split('|').includes(unit.toLowerCase()))?.[1] : 1;
  const number = Number(/^\d{1,3}(?:[.,]\d{3})+$/.test(digits) ? digits.replace(/[.,]/g, '') : digits.replace(',', '.'));
  return scale && Number.isFinite(number) ? number / scale : value;
}

function readString(value, key, renamed) {
  if (Object.hasOwn(AMOUNT_UNITS, key)) return readAmount(value, key);
  if (GENDER_KEY.test(key)) return readGenderInput(value);
  if (RACE_KEY.test(key)) return readRace(value);
  if (FIRST_KEY.test(key)) return back(FIRST_BACK, value);
  if (key === 'level') return back(LEVELS_BACK, value);
  if (key === 'fathers' || key === 'selectedFather') return back(FATHER_BACK, value);
  if (key === 'wearState') return back(WEAR_BACK, value);
  if (NAME_KEYS.has(key)) return renamed ? back(renamed, value) : value;
  if (FREE_KEYS.has(key) || STORY_KEYS.has(key)) return value;
  return back(CODES_BACK, value);
}

const readKey = (key, parent, renamed) => {
  if (RACE_KEY.test(parent) || RACE_MAP_KEYS.has(parent)) return readRace(key);
  if (!DESCRIPTION_KEY.test(parent) && parent !== '') return key;
  const field = key.replace(/^\*\s*/, '');
  return renamed?.get(fieldSlot(field)) ?? back(FIELDS_BACK, field);
};

/**
 * Câu trả lời của mô hình → giá trị gốc mà chương trình dùng để đối chiếu: giai đoạn, giới tính, chủng tộc, tên trường mô tả…
 * Đổi theo từng khóa, nên đứa trẻ tên “Nam” không bị hiểu là giới tính. Giá trị gốc tiếng Trung vẫn nhận như cũ.
 */
export function readVietnameseReply(value, renamed = null, key = '') {
  if (typeof value === 'string') return readString(value, key, renamed);
  if (Array.isArray(value)) return value.map((item) => readVietnameseReply(item, renamed, key));
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([childKey, child]) => {
    const name = readKey(childKey, key, renamed);
    return [name, readVietnameseReply(child, renamed, childKey)];
  }));
}

usePromptTranslator((text) => toVietnamesePrompt(text));
