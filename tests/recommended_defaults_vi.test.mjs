import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolveApiTimeoutMs, resolveMainflowCopyCharLimit } from '../scripts/api.js';
import { DEFAULT_SETTINGS } from '../scripts/state.js';

test('mặc định mới khớp nhau giữa cài đặt, bộ gửi API và lời ghi trên nút', () => {
  assert.equal(DEFAULT_SETTINGS.mainflowCopyCharLimit, 600000);
  assert.equal(DEFAULT_SETTINGS.apiTimeoutMs, 300000);
  assert.equal(resolveMainflowCopyCharLimit({}), DEFAULT_SETTINGS.mainflowCopyCharLimit);
  assert.equal(resolveApiTimeoutMs({}), DEFAULT_SETTINGS.apiTimeoutMs);
  const html = readFileSync(new URL('../settings.html', import.meta.url), 'utf8');
  assert.match(html, /id="bs-bt-apply-recommended"[\s\S]{0,200}600000[\s\S]{0,60}300 giây/);
});
