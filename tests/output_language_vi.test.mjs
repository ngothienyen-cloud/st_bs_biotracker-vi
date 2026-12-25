import test from 'node:test';
import assert from 'node:assert/strict';
import { withOutputLanguageReminder, withOutputLanguageRule, MAINFLOW_LANGUAGE_NOTE } from '../scripts/prompts/output_language.js';
import { callOpenAICompatible } from '../scripts/api.js';
import { buildMainFlowCueBlock } from '../scripts/prompts/rules.js';
import { sanitizeWearState } from '../scripts/wardrobe_config.js';

async function capture(settings, payload, options) {
  const original = globalThis.fetch;
  const bodies = [];
  globalThis.fetch = async (_url, init) => {
    bodies.push(JSON.parse(init.body));
    const text = JSON.stringify({ choices: [{ message: { content: '{"tool_calls":[]}' } }] });
    return { ok: true, status: 200, headers: new Map(), async text() { return text; }, async json() { return JSON.parse(text); } };
  };
  try { await callOpenAICompatible(settings, payload, 'SYSTEM', options); } finally { globalThis.fetch = original; }
  return bodies[0];
}

test('mọi luồng gửi AI đều mang quy tắc viết tiếng Việt, và lời nhắc nằm cuối payload', async () => {
  const settings = { apiUrl: 'https://api.example.test/v1', apiKey: 'k', model: 'm' };
  for (const [payload, flow] of [[{ recent_messages: [] }, 'tracker'], [{ target_character: '艾拉' }, 'diary'], [{ target_character: '艾拉' }, 'symptoms']]) {
    const body = await capture(settings, payload, { flow });
    assert.ok(body.messages[0].content.startsWith(withOutputLanguageRule('SYSTEM')), flow);
    const sent = JSON.parse(body.messages.at(-1).content);
    assert.equal(Object.keys(sent).at(-1), 'output_language', flow);
  }
});

test('lời nhắc không sửa payload gốc và bỏ qua giá trị không phải đối tượng', () => {
  const payload = { a: 1 };
  withOutputLanguageReminder(payload);
  assert.deepEqual(payload, { a: 1 });
  assert.equal(withOutputLanguageReminder(null), null);
});

test('gợi ý chèn vào chính văn dặn giữ ngôn ngữ của cuộc trò chuyện', () => {
  assert.ok(buildMainFlowCueBlock(['刚刚发生：测试']).includes(MAINFLOW_LANGUAGE_NOTE));
});

test('trạng thái mặc bằng tiếng Việt không bị cắt giữa chừng', () => {
  const text = 'áo ướt sũng dính sát người, cúc áo căng chặt';
  assert.equal(sanitizeWearState(text), text);
});
