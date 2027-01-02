import test from 'node:test';
import assert from 'node:assert/strict';
import { fitCase } from '../scripts/vi_case.js';
import { viText } from '../scripts/i18n_vi.js';
import { readVietnameseReply, toVietnamesePayload, toVietnamesePrompt } from '../scripts/prompts/vi_prompt.js';
import { VI_EXACT, VI_TEMPLATES } from '../scripts/i18n_vi_data.js';
import { ALL_BUILTIN_RACES } from '../scripts/race_config.js';

const both = (source, expected) => {
  assert.equal(toVietnamesePrompt(source), expected, source);
  assert.equal(viText(source), expected, source);
};

test('nhãn chèn vào giữa câu viết thường, nhãn đứng riêng vẫn viết hoa', () => {
  both('Lan进入了排卵期', 'Lan đã vào kỳ rụng trứng');
  both('排卵期', 'Kỳ rụng trứng');
  both('Lan腹中第8胎下降到子宫低位；Lan的痔疮加重到I 度·肛内坠胀', 'Trong bụng Lan, thai thứ 8 xuống tới phần thấp tử cung; trĩ của Lan nặng lên độ I · trĩu trong hậu môn');
  both('冒险者进入了胚前期；冒险者的受精卵著床，进入了胚前期', '冒险者 đã vào tiền phôi kỳ; trứng đã thụ tinh của 冒险者 đã làm tổ, vào tiền phôi kỳ');
});

test('mẩu đứng đầu câu viết hoa', () => {
  both('Lan的胎盘还没出来', 'Nhau thai của Lan còn chưa ra');
  assert.match(toVietnamesePrompt('bsAssistFetalPosition sibling applied to A. A腹中第1胎踢了第2胎一脚，第2胎被踢得偏转了一些'), /applied to A\. Thai thứ 1 trong bụng A đạp/);
});

test('tên người, tên chủng tộc, tên trang không bị viết thường', () => {
  for (const name of ['Nam', 'Mai', 'Trần Thị Hoa', 'Độ']) assert.ok(toVietnamesePrompt(`${name}进入了排卵期`).startsWith(`${name} đã vào`), name);
  for (const name of ['Nam', 'Mai', 'Hoa']) assert.ok(viText(`由${name}随身带着 → 由Lan随身带着`).startsWith(`${name} mang theo`), name);
  for (const race of ALL_BUILTIN_RACES) {
    const label = viText(race);
    assert.equal(fitCase('Lan là ', race, label), label, race);
  }
  assert.equal(fitCase('hãy chỉnh ở trang ', '日记', 'Nhật ký'), 'Nhật ký');
});

test('quy tắc ghép: dấu đứng trước quyết định hoa hay thường', () => {
  const put = (before) => fitCase(before, '排卵期', 'Kỳ rụng trứng');
  for (const before of ['', 'Giai đoạn: ', '“', 'cấp 4·', 'a / ', 'xong.\n']) assert.equal(put(before), 'Kỳ rụng trứng', before);
  for (const before of ['đã vào ', 'một, ', 'hai; ', 'Lan (', 'Lan (ghi chú: ']) assert.equal(put(before), 'kỳ rụng trứng', before);
  assert.equal(fitCase('Xong. ', '第1胎', 'thai thứ 1'), 'Thai thứ 1');
  assert.equal(fitCase('1. ', '第1胎', 'thai thứ 1'), 'thai thứ 1');
  assert.equal(fitCase('gọi ', 'bsPassedTime', 'bsPassedTime'), 'bsPassedTime');
});

test('mô hình chép lại nhãn viết thường vẫn được đọc đúng', () => {
  for (const stage of ['排卵期', '黄体期', '孕中期', '产兆前驱', '第一产程']) {
    const label = toVietnamesePayload({ stage }).stage;
    assert.match(label, /^\p{Lu}/u);
    assert.equal(readVietnameseReply({ stage: label[0].toLowerCase() + label.slice(1) }).stage, stage);
  }
});

test('bảng dịch giao diện không còn viết hoa tinh phương, noãn phương giữa câu', () => {
  for (const [source, text] of Object.entries({ ...VI_EXACT, ...VI_TEMPLATES })) assert.doesNotMatch(text, /(?<!(?:trang|thẻ|mục) )(?<=\p{Ll} )(?:Tinh|Noãn|Mẫu|Phụ) phương/u, source);
});
