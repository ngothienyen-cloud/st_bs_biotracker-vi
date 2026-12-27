import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { viText } from '../scripts/i18n_vi.js';

// Nhãn ở trang Thai kỳ phải khớp với Giai đoạn ở trang Tổng quan
const source = readFileSync(new URL('../index.js', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const fn = (name) => {
  const code = new RegExp(`function ${name}\\([\\s\\S]*?\\n\\}\\n`).exec(source)?.[0];
  assert.ok(code, `thiếu ${name}`);
  return code;
};
const badge = new Function(`${fn('isAwaitingImplantation')} ${fn('getFertilityBadge')} return getFertilityBadge;`)();
const empty = { eggs: 0, fertilizationDays: 0, hasFertilizedEmbryo: false, showPregnantFields: false };

test('kỳ rụng trứng luôn là kỳ nguy hiểm, kể cả ngày đầu khi trứng chưa rụng', () => {
  assert.equal(badge('排卵期', empty), '危险期');
  assert.equal(viText(badge('排卵期', empty)), 'Kỳ nguy hiểm');
  assert.equal(badge('排卵期', { ...empty, eggs: 1 }), '危险期');
});

test('các giai đoạn khác giữ nguyên: nhìn trứng và ngày thụ tinh', () => {
  for (const stage of ['卵泡期', '黄体期', '月经期', '乏情期', '产后恢复', '假孕期', '无经期']) {
    assert.equal(badge(stage, empty), '安全期', stage);
    assert.equal(badge(stage, { ...empty, eggs: 1 }), '危险期', stage);
    assert.equal(badge(stage, { ...empty, fertilizationDays: 2 }), '危险期', stage);
  }
  assert.equal(badge('孕中期', { ...empty, showPregnantFields: true }), '已怀孕');
});

test('trang Thai kỳ dùng nhãn này với giai đoạn của nhân vật', () => {
  assert.match(source, /const fertilityBadge = getFertilityBadge\(viewModel\.base\?\.stage, data\);/);
});

test('đã thụ tinh nhưng chưa làm tổ: trang Thai kỳ và Tổng quan cùng ghi "Chờ làm tổ"', () => {
  for (const stage of ['卵泡期', '排卵期', '黄体期']) assert.equal(badge(stage, { ...empty, hasFertilizedEmbryo: true }), '待着床', stage);
  assert.equal(viText('待着床'), 'Chờ làm tổ');
  // người hồi quy trong tử cung không phải phôi chờ làm tổ
  assert.equal(badge('回归期', { ...empty, hasFertilizedEmbryo: true }), '危险期');
  const overview = fn('renderTrackOverview');
  assert.match(overview, /const pendingBadge = isAwaitingImplantation\(currentStage, viewModel\.pregnancy\) \? '待着床' : '';/);
  assert.equal(overview.match(/renderTrackTitle\('阶段', (?:pendingBadge|\[stageBadge, pendingBadge\])\)/g)?.length, 2);
});

test('gỡ lỗi: tiêm phôi 0 ngày thì nói rõ là giai đoạn chưa đổi', () => {
  const inject = fn('injectSelectedTrackPregnancy');
  assert.match(inject, /if \(isPregnantStage\(/);
  const text = viText('[BS BioTracker] 已为 Aila 注入刚受精的胚胎，尚未着床，阶段暂时不变；要直接进入妊娠，孕龄天数请填大于 0');
  assert.match(text, /Aila, chưa làm tổ nên giai đoạn chưa đổi/);
  assert.doesNotMatch(text, /[\u4e00-\u9fff]/);
});

test('gỡ lỗi: loại thụ thai tạm thay khi đang mang thai không ghi đè lựa chọn của người dùng', () => {
  assert.doesNotMatch(source, /debugInjectDraft\.mode = conceptionMode;/);
});

test('gỡ lỗi: câu báo từ chối đều là tiếng Việt', () => {
  for (const message of [
    '恢复/假孕须先进入月经，不能跳过周期刷新植入妊娠。',
    '产后恢复期间不能强制假孕。',
    '强制假孕请用 days 指定 1～84 整天，不填 hours。',
    'bsWombReturn skipped for Aila: returner 不可为空。',
    'bsWombReturn skipped for Aila: 角色不能回归自己的子宫。',
    'bsWombReturn skipped for Aila: 她本人正在 Eve 体内作为胎儿，不能同时作为承载者。',
    'bsWombReturn skipped for Aila: Bob 已经在 Eve 体内，不能重复回归。',
    'bsWombReturn skipped for Aila: 已经在回归期，不能重复回归。',
    'bsWombReturn skipped for Aila: 当前阶段为 孕早期，只有月经阶段或无经期才能接受胎内回归。',
    'bsWombReturn skipped for Aila: hours 必须是不小于 0 的数字。',
    'bsDebugInjectPregnancy skipped for Aila: 卵生 的胎儿不能当孕中孕宿主。',
  ]) {
    assert.doesNotMatch(viText(message), /[\u4e00-\u9fff]/, message);
  }
});
