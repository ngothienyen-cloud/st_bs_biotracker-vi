// Bản Việt hóa: chữ hoa đầu cụm khi ghép nhiều mẩu đã dịch thành một câu.
//
// Nhãn đứng riêng viết hoa chữ đầu (「Kỳ rụng trứng」); cùng nhãn đó chèn vào giữa câu thì viết thường
// (「Lan đã vào kỳ rụng trứng」), và mẩu đứng đầu câu mới thì viết hoa. Tên người, tên chủng tộc, tên trang giữ nguyên.
const CJK = /[\u4e00-\u9fff]/;
const LEAD = /^([\s,;(]*)(\p{L}[\p{L}\p{M}]*)/u;
/** 「Huyết Tộc」「Nhân tộc」「Thứ Hai」: từ kế tiếp cũng viết hoa, hoặc là tên một tộc */
const NAME_SHAPE = /^(?!(?:Chủng|Phân|Thể|Dân) )\p{Lu}\p{Ll}*(?: \p{Lu}\p{Ll}| ?-| (?:tộc|loại)(?!\p{L}))/u;
/** 「ở trang Nhật ký」「thẻ Gỡ lỗi」: tên của trang, thẻ, nút trên giao diện */
const UI_PLACE = /(?:trang|thẻ|mục|nút|tab|ô|cột) $/i;

const properNames = new Set();
let properStart = null;
/** Tên riêng trong bản dịch (chủng tộc, loại phái sinh) mà hình dạng chữ không tự cho biết, như 「Mị Ma」「Scylla」 */
export function registerProperNames(names) {
  // 「Barometz (Thực Vật Dương)」 cũng hay đứng một mình thành 「Barometz」
  for (const name of names) if (/^\p{Lu}/u.test(name)) properNames.add(name).add(name.replace(/ ?\(.*$/, ''));
  const list = [...properNames].sort((a, b) => b.length - a.length).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  properStart = list.length ? new RegExp(`^(?:${list.join('|')})(?!\\p{L})`, 'u') : null;
}

const insideParens = (text) => text.lastIndexOf('(') > text.lastIndexOf(')');

/** Chỉnh chữ cái đầu của text (dịch từ source) để nối vào sau before */
export function fitCase(before, source, text) {
  const match = CJK.test(source) && LEAD.exec(text);
  if (!match) return text;
  const [, lead, word] = match;
  // Chữ Latinh có sẵn trong câu gốc là tên hoặc mã, không phải chữ vừa dịch
  if (source.includes(word)) return text;
  const context = before + lead;
  const last = context.trimEnd().at(-1);
  if (!last) return text;
  const rest = text.slice(lead.length);
  if (/[.!?]/.test(last) && !/(?:^|\s)\d+[.]\s*$/.test(context)) return lead + rest[0].toUpperCase() + rest.slice(1);
  if (/["“‘[\]{|·/→+~–\n]/.test(last) || (last === ':' && !insideParens(context))) return text;
  if (UI_PLACE.test(context) || NAME_SHAPE.test(rest) || properStart?.test(rest) || /^\p{Lu}{2}/u.test(rest)) return text;
  return lead + rest[0].toLowerCase() + rest.slice(1);
}
