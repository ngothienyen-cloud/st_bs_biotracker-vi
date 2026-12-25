import test from 'node:test';
import assert from 'node:assert/strict';
import { callOpenAICompatible, extractJson } from '../scripts/api.js';
import { API_FORMATS } from '../scripts/state.js';
import { ALL_BUILTIN_RACES, DERIVED_TYPE_RACES, canonicalizeRaceName, parseRaceDescriptor } from '../scripts/race_config.js';
import { RACE_NAMES_VI, viText } from '../scripts/i18n_vi.js';

const sample = {
  name: 'Kanzaki Rei',
  profile: {
    base: { age: null, race: '人类', bodySize: -4.1, selfCareLevel: 'enduring', eggQuality: 1.2, libido: 88, pouch: false },
    note: 'Dòng một.\nDòng "hai" \\ hết. {ngoặc}',
    list: [1, 20, 300],
  },
};

test('phản hồi bị chèn dòng trống vào bất cứ chỗ nào vẫn đọc lại đúng nguyên văn', () => {
  const text = JSON.stringify(sample, null, 2);
  // Một chỗ chèn duy nhất nằm trong lời văn thì không phân biệt được với xuống dòng thật, nên chỉ xét ngoài đó
  const noteStart = text.indexOf('"Dòng một');
  const noteEnd = text.indexOf('{ngoặc}"') + 8;
  for (let i = 0; i <= text.length; i += 1) {
    if (i > noteStart && i < noteEnd) continue;
    if (/^\s*"(name|race|selfCareLevel)": "/.test(text.slice(text.lastIndexOf('\n', i - 1) + 1, i))) continue;
    assert.deepEqual(extractJson(`${text.slice(0, i)}\n\n${text.slice(i)}`), sample, `vị trí ${i}`);
  }
  for (const size of [1, 3, 7, 40]) {
    const pieces = text.match(new RegExp(`[\\s\\S]{1,${size}}`, 'g'));
    assert.deepEqual(extractJson(pieces.join('\n\n')), sample, `mảnh ${size}`);
    assert.deepEqual(extractJson(`Kết quả:\n\`\`\`json\n${pieces.join('\r\n\r\n')}\n\`\`\``), sample, `rào mã ${size}`);
  }
});

test('mô hình tự xuống dòng thật trong chuỗi thì giữ xuống dòng, không dính chữ', () => {
  assert.deepEqual(extractJson('{\n  "a": "Dòng một.\nDòng hai.",\n  "b": 12\n}'), { a: 'Dòng một.\nDòng hai.', b: 12 });
});

test('JSON hỏng vì lý do khác hoặc bị cắt cụt vẫn bị từ chối', () => {
  for (const bad of ['{"a": 1 "b": 2}', '{"a": [1\n  2]}', '{"a": {"b": 1}', '{"a": 8 8}', 'không có JSON', '']) assert.equal(extractJson(bad), null, bad);
});

test('tên chủng tộc và loại phái sinh viết tiếng Việt được đổi về tên chuẩn', () => {
  assert.equal(parseRaceDescriptor('Nhân tộc').race, '人类');
  assert.equal(parseRaceDescriptor('nhân tộc').race, '人类');
  assert.equal(parseRaceDescriptor('Drow').race, '卓尔');
  const mixed = parseRaceDescriptor('[Huyết Tộc]1/4Tinh Linh x 3/4Nhân tộc');
  assert.equal(mixed.derivedType, '血族');
  assert.equal(mixed.race, parseRaceDescriptor('[血族]1/4精灵x3/4人类').race);
  assert.deepEqual(mixed.bloodline, parseRaceDescriptor('[血族]1/4精灵x3/4人类').bloodline);
  for (const race of ALL_BUILTIN_RACES) {
    const vi = RACE_NAMES_VI[race];
    if (vi) assert.equal(parseRaceDescriptor(vi).race, race, vi);
    assert.equal(canonicalizeRaceName(race), race);
  }
  for (const type of DERIVED_TYPE_RACES) assert.equal(parseRaceDescriptor(`[${viText(type)}]Nhân tộc`).derivedType, type, viText(type));
  assert.equal(parseRaceDescriptor('Tộc Tự Bịa').race, 'Tộc Tự Bịa');
});

test('luồng "Theo cài đặt SillyTavern" nhận phản hồi bị chèn dòng trống ngay lần đầu', async () => {
  const previous = globalThis.SillyTavern;
  let calls = 0;
  const reply = JSON.stringify(sample, null, 2).match(/[\s\S]{1,13}/g).join('\n\n');
  globalThis.SillyTavern = { getContext: () => ({ generateRaw: async () => { calls += 1; return reply; } }) };
  try {
    const result = await callOpenAICompatible({ apiFormat: API_FORMATS.FOLLOW_HOST }, { target_character: 'Kanzaki Rei' }, 'SYSTEM', { flow: 'registry' });
    assert.deepEqual(result, sample);
    assert.equal(calls, 1);
  } finally { globalThis.SillyTavern = previous; }
});
