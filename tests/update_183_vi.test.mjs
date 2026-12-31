// Bản Việt hóa của 1.8.3: vóc dáng, tâm trạng sinh sản, thông báo và biểu đồ radar đều đọc trôi bằng tiếng Việt
import test from 'node:test';
import assert from 'node:assert/strict';
import { viText } from '../scripts/i18n_vi.js';
import { toVietnamesePayload, toVietnamesePrompt } from '../scripts/prompts/vi_prompt.js';
import { MOOD_CONSTANT_AXES, MOOD_PARENTAL_AXES, MOOD_PREGNANCY_AXES } from '../scripts/mood_axes.js';
import { buildV183RadarSvg, getNormalMoodAxes, OWN_PREGNANCY_AXES, PARENTAL_VIEW_AXES } from '../scripts/ui_v183_mood.js';
import { EDIT_GATE_TOPIC_LABELS } from '../scripts/edit_gate.js';

const CJK = /[\u4e00-\u9fff]/;

test('chữ dáng người gửi mô hình giữ đúng thứ tự: vóc, khung xương, thể hình, ngực, mông', () => {
  assert.equal(toVietnamesePrompt('女体格，骨架宽厚，健美，C罩杯，臀部适中'), 'Vóc nữ, khung xương Rộng dày, Khỏe đẹp, ngực cỡ C, mông Vừa phải');
  assert.equal(toVietnamesePrompt('男体格，骨架标准，匀称，平胸，臀部适中'), 'Vóc nam, khung xương Tiêu chuẩn, Cân đối, ngực phẳng, mông Vừa phải');
  assert.equal(toVietnamesePrompt('男体格，骨架标准，匀称，AA罩杯（比孕前大了约1个罩杯），臀部适中'),
    'Vóc nam, khung xương Tiêu chuẩn, Cân đối, ngực cỡ AA (to hơn trước khi mang thai khoảng 1 cỡ), mông Vừa phải');
});

test('nhận thức về thay đổi dáng người do hệ thống ghi được dịch, lý do của người viết giữ nguyên', () => {
  const sent = toVietnamesePayload({ existing_state: { Kai: { profile: { cognitionRecords: [{ time: 'd2', method: 'experience', content: '身材变化：tập tạ mỗi sáng' }] } } } });
  assert.equal(sent.existing_state.Kai.profile.cognitionRecords[0].content, 'Thay đổi dáng người: tập tạ mỗi sáng');
});

test('mọi trục tâm trạng và chữ phân cấp đều có tiếng Việt', () => {
  const axes = [MOOD_CONSTANT_AXES, MOOD_PREGNANCY_AXES, MOOD_PARENTAL_AXES].flatMap((group) => Object.values(group));
  assert.ok(axes.length >= 14);
  for (const text of JSON.stringify(axes).match(/"[^"]*[\u4e00-\u9fff][^"]*"/g) || []) assert.doesNotMatch(viText(text.slice(1, -1)), CJK, text);
  for (const label of Object.values(EDIT_GATE_TOPIC_LABELS)) assert.doesNotMatch(viText(label), CJK, label);
});

test('nhãn radar dài được chia hai dòng, trục chưa rõ không vẽ thành 0', () => {
  for (const axes of [getNormalMoodAxes({}), OWN_PREGNANCY_AXES, PARENTAL_VIEW_AXES]) {
    const svg = buildV183RadarSvg(axes.map((axis, index) => ({ ...axis, value: index ? 40 : null })));
    const lines = [...svg.matchAll(/<tspan[^>]*>([^<]+)<\/tspan>|<text[^>]*>([^<]+)<\/text>/g)].map((match) => match[1] || match[2]);
    assert.ok(lines.length >= axes.length);
    for (const line of lines) {
      assert.doesNotMatch(line, CJK, line);
      assert.ok(line.length <= 15, line);
    }
    assert.match(svg, /data-radar-known="false"/);
  }
});

test('thông báo có tên nhân vật chữ Trung vẫn dịch, tên giữ nguyên', () => {
  assert.equal(viText('[BS BioTracker] 已更新 凯 的经历'), '[BS BioTracker] Đã cập nhật trải nghiệm của 凯');
  assert.equal(viText('[BS BioTracker] 晴岚 的繁育心情已关闭'), '[BS BioTracker] Tâm trạng sinh sản của 晴岚 đã tắt');
  assert.equal(viText('[BS BioTracker] 已完成 晴岚 的注册'), '[BS BioTracker] Đã đăng ký xong 晴岚');
  const line = viText('bsAddSperm skipped for 晴岚: withdraw 的 amount 必须为 0。');
  assert.doesNotMatch(line.replace('晴岚', ''), CJK, line);
});

test('lời truyện chữ Trung không bị dịch nửa vời', () => {
  const story = '认领月衡腹中的孩子并细心照顾。';
  assert.equal(viText(story), story);
});
