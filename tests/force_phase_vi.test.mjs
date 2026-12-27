// Nút "Cưỡng chế chuyển chu kỳ sinh lý" trong trang gỡ lỗi
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as state from '../scripts/state.js';
import { applyToolCall } from '../scripts/tools.js';
import { enablePooledConception } from '../scripts/pooled_reproduction.js';
import { getRacePhysiologyProfile } from '../scripts/race_config.js';
import { viText } from '../scripts/i18n_vi.js';

const DAY = 1440;
const make = (stage, { race = '人类', base = {}, cooldown = {} } = {}) => {
  const chat = state.createEmptyChatState();
  const her = state.createDefaultFemaleState('Aila');
  her.initialized = true;
  Object.assign(her.profile.base, { age: 24, race, bodySize: 4, stage, days: 1, eggs: 0, ...base });
  Object.assign(her.profile.bio, getRacePhysiologyProfile(race));
  Object.assign(her.profile.cooldown, cooldown);
  her.runtime = { dayCarryMinutes: 0, hourCarryMinutes: 0, lifestyleWeekCarryMinutes: 0 };
  chat.characters.Aila = her;
  enablePooledConception(her.profile.base, 0, { seed: 'force-phase' });
  return chat;
};
const P = (chat) => chat.characters.Aila.profile;
const force = (chat, stage) => applyToolCall(chat, { name: 'bsSetMenstrualPhases', arguments: { female: 'Aila', stage } });
const pass = (chat, days) => applyToolCall(chat, { name: 'bsPassedTime', arguments: { minute: days * DAY } });

test('ép lại kỳ rụng trứng khi trứng của chu kỳ đã mất: một ngày sau vẫn rụng trứng mới', () => {
  const chat = make('排卵期', { cooldown: { naturalOvulationUsed: true } });
  assert.equal(force(chat, '排卵期').applied, true);
  assert.equal(P(chat).base.days, 0);
  pass(chat, 1.25);
  assert.equal(P(chat).base.eggs, 1);
});

test('ép lại kỳ rụng trứng khi trứng còn sống: giữ một trứng, không cộng dồn', () => {
  const chat = make('排卵期', { base: { eggs: 1 }, cooldown: { naturalOvulationUsed: true } });
  for (let i = 0; i < 3; i += 1) force(chat, '排卵期');
  pass(chat, 1.25);
  assert.equal(P(chat).base.eggs, 1);
});

test('tộc người bị ép "kỳ nghỉ tình" (được chuyển thành nang noãn): chu kỳ sau vẫn rụng trứng', () => {
  const chat = make('排卵期', { cooldown: { naturalOvulationUsed: true } });
  force(chat, '乏情期');
  assert.equal(P(chat).base.stage, '卵泡期');
  assert.equal(P(chat).cooldown.naturalOvulationUsed, false);
  let most = 0;
  for (let i = 0; i < 14; i += 1) { pass(chat, 1); most = Math.max(most, P(chat).base.eggs); }
  assert.equal(most, 1);
});

test('ép sang giai đoạn không có trứng thì trứng cũ mất, kỳ rụng trứng và hoàng thể thì giữ', () => {
  for (const stage of ['月经期', '卵泡期', '乏情期', '假孕期', '产后恢复']) {
    const chat = make('排卵期', { base: { eggs: 1 } });
    assert.equal(force(chat, stage).applied, true, stage);
    assert.equal(P(chat).base.eggs, 0, stage);
  }
  for (const stage of ['排卵期', '黄体期']) {
    const chat = make('卵泡期', { base: { eggs: 2 } });
    force(chat, stage);
    assert.equal(P(chat).base.eggs, 2, stage);
  }
});

const source = fs.readFileSync(new URL('../index.js', import.meta.url), 'utf8');
const code = /function forceTrackPhase\([\s\S]*?\n\}\n/.exec(source)?.[0];
const forceTrackPhase = code && new Function('applyToolCall', `${code} return forceTrackPhase;`)(applyToolCall);

test('gỡ lỗi: từ hồi phục hậu sản hay giả thai kỳ vẫn tới đúng giai đoạn đã chọn', () => {
  assert.ok(forceTrackPhase, 'thiếu forceTrackPhase');
  for (const from of ['产后恢复', '假孕期']) {
    for (const stage of ['卵泡期', '排卵期', '黄体期', '月经期']) {
      const chat = make(from, { base: { uterineAtony: 0 } });
      if (from === '假孕期') Object.assign(P(chat).pregnant, { pregnantDays: 5, effectivePregnantDays: 5, pseudoDurationDays: 40, pseudoKey: 'x' });
      const result = forceTrackPhase(chat, 'Aila', stage);
      assert.equal(result.applied, true, `${from} → ${stage}: ${result.message}`);
      assert.equal(result.stage, stage);
      assert.equal(P(chat).base.stage, stage, `${from} → ${stage}`);
      assert.equal(P(chat).pregnant.pregnantDays, 0);
      assert.equal('pseudoDurationDays' in P(chat).pregnant, false);
    }
  }
});

test('gỡ lỗi: tộc không có kỳ nghỉ tình thì trả về giai đoạn thật để thông báo đúng', () => {
  assert.equal(forceTrackPhase(make('月经期'), 'Aila', '乏情期').stage, '卵泡期');
  assert.equal(forceTrackPhase(make('月经期', { race: '精灵' }), 'Aila', '乏情期').stage, '乏情期');
  const pregnant = make('孕早期');
  assert.equal(forceTrackPhase(pregnant, 'Aila', '排卵期').applied, false);
  assert.equal(P(pregnant).base.stage, '孕早期');
});

test('gỡ lỗi: cả hai nơi có nút dùng chung một hàm, thông báo là tiếng Việt', () => {
  assert.equal(source.match(/forceSelectedTrackPhase\(ctx, /g)?.length, 3);
  assert.doesNotMatch(source, /已强制将 \$\{selectedTrackName\} 切換至 \$\{stage\}/);
  for (const text of [
    '[BS BioTracker] 已强制将 Aila 切換至 排卵期',
    '[BS BioTracker] Aila 的种族没有乏情期，已改为 卵泡期',
  ]) assert.doesNotMatch(viText(text), /[\u4e00-\u9fff]/, viText(text));
  assert.equal(viText('[BS BioTracker] 已强制将 Aila 切換至 排卵期'), '[BS BioTracker] Đã cưỡng chế chuyển Aila sang Kỳ rụng trứng');
  assert.equal(viText('[BS BioTracker] Aila 的种族没有乏情期，已改为 卵泡期'),
    `[BS BioTracker] Chủng tộc của Aila không có ${viText('乏情期')}, đã chuyển sang ${viText('卵泡期')}`);
});
