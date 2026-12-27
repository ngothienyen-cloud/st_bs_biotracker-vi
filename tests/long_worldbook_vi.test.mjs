import test from 'node:test';
import assert from 'node:assert/strict';
import { viText } from '../scripts/i18n_vi.js';
import { toVietnamesePrompt } from '../scripts/prompts/vi_prompt.js';
import { findWorldInfoMissingFromSnapshot, stripExcludedFromSnapshot } from '../scripts/worldinfo_resolve.js';

// Mục sách thế giới dài vài chục nghìn ký tự từng làm cả lượt theo dõi hỏng với “Invalid regular expression … Stack overflow”
const longEntry = (size) => {
  let content = '<Hayakawa Rin>\n# Hayakawa Rin\n## 1. Thông tin cơ bản và ấn tượng cốt lõi\n';
  for (let index = 0; content.length < size; index += 1) content += `- Mục ${index}: giọng nói nhỏ (hơi khàn), giá [1.000$] + 5% \\ khác?\n`;
  return `${content}</Hayakawa Rin>`;
};
/** Máy chủ ghép lời nhắc hay đổi thụt đầu dòng và dòng trống */
const respaced = (text) => text.replace(/\n/g, '\r\n\r\n   ');

for (const size of [2000, 60000, 400000]) {
  test(`mục sách thế giới ${size} ký tự: so khớp và xóa được, bỏ qua khác biệt khoảng trắng`, () => {
    const content = longEntry(size);
    const entry = { comment: 'Rin', content };
    const snapshot = { messages: [{ role: 'system', content: `mở đầu ${respaced(content)} giữa ${content} kết` }, { role: 'user', content: 'chào' }] };
    const result = stripExcludedFromSnapshot({}, snapshot, [entry]);
    assert.deepEqual(result.stripped, ['Rin']);
    assert.deepEqual(result.snapshot.messages.map((message) => message.content), ['mở đầu  giữa  kết', 'chào']);
    const resolved = { activationText: respaced(content), candidateEntries: [entry] };
    assert.deepEqual(findWorldInfoMissingFromSnapshot({}, snapshot, resolved), []);
    assert.deepEqual(findWorldInfoMissingFromSnapshot({}, result.snapshot, resolved).map((item) => item.name), ['Rin']);
  });
}

test('mục chỉ khớp một phần thì không bị coi là có mặt', () => {
  const content = longEntry(60000);
  const snapshot = { messages: [{ role: 'system', content: content.slice(0, -20) }] };
  assert.deepEqual(stripExcludedFromSnapshot({}, snapshot, [{ comment: 'Rin', content }]).stripped, []);
});

test('một dòng tiếng Trung dài vài chục nghìn chữ không làm bộ dịch tràn ngăn xếp', () => {
  const text = '她把手放在肚子上，轻声说：「没事的（真的）。」然后看向窗外；'.repeat(2000);
  assert.equal(viText(text), text);
  assert.ok(toVietnamesePrompt(text).includes('她把手放在肚子上'));
});
