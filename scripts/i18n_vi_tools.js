/**
 * Bản Việt hóa: câu trả lời của công cụ khi người dùng bấm nút trong giao diện (gỡ lỗi, tủ đồ, kỹ năng…).
 * Bản gốc viết các câu này bằng tiếng Anh cho mô hình đọc (「bsAddWardrobeItem applied to Ada: …」),
 * nên chỉ đổi lúc hiện ra thông báo; mô hình vẫn nhận nguyên văn.
 */
import { fitCase } from './vi_case.js';

const TOOL_LABELS = Object.freeze({
  bsAddWardrobeItem: 'Thêm y phục',
  bsRemoveWardrobeItem: 'Xóa y phục',
  bsChangeOutfit: 'Đổi trang phục',
  bsDebugClearContainers: 'Dọn dữ liệu',
  bsDebugFetalActivity: 'Tạo hoạt động thai',
  bsDebugInjectPregnancy: 'Tiêm thai kỳ',
  bsDebugSetAfterbirth: 'Chỉnh nhau thai còn lại',
  bsDebugSetFetalPosition: 'Chỉnh ngôi thai',
  bsDebugSetGestationFluid: 'Chỉnh dịch thai',
  bsDebugSetGestationModifier: 'Đặt hiệu ứng tốc độ thai',
  bsDebugSetProdromal: 'Chỉnh tiền triệu sinh',
  bsExtendPregnancy: 'Diên sản',
  bsIncubateEgg: 'Chăm trứng',
  bsPassedTime: 'Trôi thời gian',
  bsRegisterSkillDefinition: 'Đăng ký kỹ năng',
  bsReproductiveIntervention: 'Dùng thuốc',
  bsSetCharacterPresence: 'Đổi trạng thái có mặt',
  bsUpdateCharacterStatus: 'Đổi trạng thái',
  bsSetMenstrualPhases: 'Đổi giai đoạn',
  bsTransferEgg: 'Chuyển trứng / con non',
});

/** Phần sau dấu hai chấm: lý do bỏ qua hoặc kết quả */
const REASONS = [
  [/^unknown character (.+)$/, 'không tìm thấy nhân vật $1'],
  [/^unknown character$/, 'không tìm thấy nhân vật'],
  [/^action must be extend or induce$/, 'thao tác phải là diên sản hoặc giục sinh'],
  [/^no implanted fetuses$/, 'chưa có thai nào làm tổ'],
  [/^no positive duration$/, 'thời lượng phải lớn hơn 0'],
  [/^invalid item$/, 'món đồ không hợp lệ'],
  [/^id=0 is reserved$/, 'mã 0 đã dành riêng'],
  [/^unknown main item (.+)$/, 'không tìm thấy y phục chính $1'],
  [/^unknown accessory item (.+)$/, 'không tìm thấy phụ kiện $1'],
  [/^(.+) already exists as #(\d+)$/, '$1 đã có sẵn ở mục #$2'],
  [/^empty stage$/, 'chưa chọn giai đoạn'],
  [/^invalid stage (.+)$/, (_, stage, vi) => `giai đoạn không hợp lệ: ${vi(stage)}`],
  [/^active conception or pregnancy state must not be overridden$/, 'đang thụ thai hoặc mang thai, không thể ghi đè'],
  [/^unsupported mode (.+)$/, 'không hỗ trợ cách thức $1'],
  [/^pregnancy\/conception state already exists$/, 'đã có trạng thái thụ thai hoặc mang thai'],
  [/^an implanted fetus is required$/, 'cần có ít nhất một thai đã làm tổ'],
  [/^the superfetation window has closed$/, 'đã qua thời điểm có thể dị kỳ phục thai'],
  [/^forced chimera is only available for normal or surrogacy conception$/, 'chỉ thụ thai thường hoặc mang thai hộ mới ép khảm hợp được'],
  [/^forced chimera requires at least 2 base embryos$/, 'ép khảm hợp cần ít nhất 2 phôi gốc'],
  [/^womb return gender must be one supported value$/, 'thai nội hồi quy chỉ nhận một giới tính hợp lệ'],
  [/^genders count must be 1 or match fetusCount$/, 'số giới tính phải là 1 hoặc bằng số thai'],
  [/^fathers count must be 1 or match fetusCount$/, 'số người cha phải là 1 hoặc bằng số thai'],
  [/^races count must be 1 or match fetusCount$/, 'số chủng tộc phải là 1 hoặc bằng số thai'],
  [/^unsupported gender value$/, 'giới tính không hợp lệ; hãy ghi Nam, Nữ, Song tính hoặc Không'],
  [/^provider is required for surrogacy$/, 'mang thai hộ phải ghi người cho noãn'],
  [/^provider must differ from carrier$/, 'người cho noãn phải khác người mang thai'],
  [/^secondary provider must differ from carrier$/, 'người cho noãn thứ hai phải khác người mang thai'],
  [/^secondary provider must differ from the first provider$/, 'người cho noãn thứ hai phải khác người thứ nhất'],
  [/^choose a valid host fetus$/, 'hãy chọn một thai vật chủ hợp lệ'],
  [/^host fetus must already be implanted$/, 'thai vật chủ phải đã làm tổ'],
  [/^unsupported container (.+)$/, 'không hỗ trợ loại dữ liệu $1'],
  [/^no sperms$/, 'không có tinh dịch để dọn'],
  [/^no children$/, 'không có con để dọn'],
  [/^no fetuses or conception state$/, 'không có thai hay trạng thái thụ thai để dọn'],
  [/^empty name$/, 'chưa ghi tên'],
  [/^empty activity text$/, 'chưa ghi nội dung hoạt động'],
  [/^fetal activity requires an active pregnancy or labor state with fetuses$/, 'phải đang mang thai hoặc lâm bồn và có thai nhi'],
  [/^invalid fetusIndex$/, 'số thứ tự thai không hợp lệ'],
  [/^that embryo is not implanted and has no position$/, 'phôi này chưa làm tổ nên chưa có ngôi thai'],
  [/^that fetus is inside its host and follows the host position$/, 'thai này nằm trong thai vật chủ nên theo ngôi của vật chủ'],
  [/^backSide must be one of .+$/, 'hướng lưng thai không hợp lệ'],
  [/^pathological inlet states only exist in realistic labor mode$/, 'kẹt ở eo trên chỉ có trong chế độ sinh nở tả thực'],
  [/^a different presenting fetus must already be engaged at the inlet \(0\)$/, 'phải có một thai dẫn đầu khác đã lọt eo trên (0)'],
  [/^locked twins need a breech presenting fetus.*$/, 'song thai móc nhau cần thai dẫn đầu ngôi mông (khoảng 180°) và thai này ngôi đầu (khoảng 0°)'],
  [/^stage must be late pregnancy, term, overdue, or prodromal$/, 'chỉ dùng được ở thai kỳ cuối, đủ tháng, quá ngày hoặc tiền triệu sinh'],
  [/^only in the second or third stage of labor$/, 'chỉ dùng được ở giai đoạn hai hoặc ba của cuộc sinh'],
  [/^not pregnant$/, 'không mang thai'],
  [/^nothing to set$/, 'không có gì để chỉnh'],
  [/^(\d+) item\(s\)$/, '$1 mục'],
  [/^extension #(\d+), until effective day (\d+) \(week ([\d.]+)\), uterine atony (.+)$/, 'lần $1, kéo dài đến ngày thai hiệu lực $2 (tuần $3), mức đờ tử cung $4'],
];

const TOOL_NAME = Object.keys(TOOL_LABELS).join('|');
export const TOOL_MESSAGE_RE = new RegExp(`^(\\[BS BioTracker\\] )?(${TOOL_NAME}) (applied|skipped|cleared|registered)\\b`);

const CJK = /[\u4e00-\u9fff]/;
const countCjk = (text) => (text.match(/[\u4e00-\u9fff]/g) || []).length;
const fewest = (texts) => texts.reduce((best, text) => (countCjk(text) < countCjk(best) ? text : best));

const CLEARED = Object.freeze({
  sperms: 'tinh dịch',
  children: 'danh sách con',
  'implanted pregnancy': 'thai kỳ đã làm tổ',
  'pre-implantation conception': 'trạng thái thụ thai chưa làm tổ',
});

/** Dịch được thì trả câu tiếng Việt, không nhận ra thì trả null; vi là hàm dịch chung cho phần còn chữ Trung */
export function translateToolMessage(raw, vi = (text) => text) {
  const head = raw.match(TOOL_MESSAGE_RE);
  if (!head) return null;
  const prefix = head[1] || '';
  const label = TOOL_LABELS[head[2]];
  const rest = raw.slice(head[0].length).trim().replace(/[.。]$/, '');
  const reasonOf = (text) => {
    for (const [pattern, reply] of REASONS) {
      const match = text.match(pattern);
      if (match) return typeof reply === 'function' ? reply(...match, vi) : text.replace(pattern, reply).replace("'(empty)'", '(trống)').replace('(empty)', '(trống)');
    }
    // Từ điển có câu ghi cả dấu chấm cuối, có câu không; lấy bản dịch trọn hơn
    return fewest([vi(text), vi(`${text}。`).replace(/[.。]$/, '')]);
  };
  const listOf = (text) => {
    const whole = reasonOf(text);
    return CJK.test(whole) && /[；、]/.test(text) ? fewest([whole, text.split(/[；、]/).reduce((done, part) => (done ? `${done}; ${fitCase(`${done}; `, part, reasonOf(part))}` : reasonOf(part)), '')]) : whole;
  };
  let match;
  if (head[3] === 'applied' && /^: /.test(raw.slice(head[0].length))) return `${prefix}${label}: ${listOf(rest.replace(/^:\s*/, ''))}.`;
  if (head[3] === 'skipped') {
    match = rest.match(/^(?:for (.+?))?:\s*([\s\S]+)$/);
    if (!match) return null;
    return `${prefix}${label}${match[1] ? ` cho ${match[1].replace(/^'?\(empty\)'?$/, '(trống)')}` : ''} không thực hiện được: ${reasonOf(match[2])}.`;
  }
  if (head[3] === 'cleared') {
    match = rest.match(/^(.+) for (.+)$/);
    return match && CLEARED[match[1]] ? `${prefix}Đã dọn ${CLEARED[match[1]]} của ${match[2]}.` : null;
  }
  if (head[3] === 'registered') {
    match = rest.match(/^#(\d+) (.+)$/);
    return match ? `${prefix}Đã đăng ký kỹ năng #${match[1]} ${vi(match[2])}.` : null;
  }
  match = rest.match(/^(\d+(?:\.\d+)?) minutes; accumulated (\d+(?:\.\d+)?) minutes$/);
  if (match) return `${prefix}Đã trôi ${match[1]} phút; tổng cộng ${match[2]} phút.`;
  match = rest.match(/^(?:.+? )?to ([^:;]+?)(?:([:;])\s*([\s\S]+))?$/);
  if (!match) return null;
  const [, target, , detail] = match;
  const labelled = target.match(/^(.+?)（(.+)）$/);
  const name = labelled ? `${labelled[1]} (${fitCase('(', labelled[2], vi(labelled[2]))})` : target;
  if (!detail) return `${prefix}${label} cho ${name}: xong.`;
  const presence = detail.match(/^isHere=(true|false)(?:\.\s*([\s\S]+))?$/);
  if (presence) return `${prefix}${name} ${presence[1] === 'true' ? 'đang có mặt' : 'đã rời cảnh'}.${presence[2] ? ` ${vi(`${presence[2]}。`)}` : ''}`;
  const discarded = detail.match(/^discarded (.+)$/);
  if (discarded) return `${prefix}${label} cho ${name}: xong; đã bỏ ${discarded[1]}.`;
  return `${prefix}${label} cho ${name}: ${listOf(detail)}.`;
}
