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
  assert.equal(toVietnamesePrompt('女体格，骨架宽厚，健美，C罩杯，臀部适中'), 'Vóc nữ, khung xương rộng dày, khỏe đẹp, ngực cỡ C, mông vừa phải');
  assert.equal(toVietnamesePrompt('男体格，骨架标准，匀称，平胸，臀部适中'), 'Vóc nam, khung xương tiêu chuẩn, cân đối, ngực phẳng, mông vừa phải');
  assert.equal(toVietnamesePrompt('男体格，骨架标准，匀称，AA罩杯（比孕前大了约1个罩杯），臀部适中'),
    'Vóc nam, khung xương tiêu chuẩn, cân đối, ngực cỡ AA (to hơn trước khi mang thai khoảng 1 cỡ), mông vừa phải');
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

const COMPOSED = [
  // tên có khoảng trắng không bị xé đôi, phần sở hữu đứng trước tên
  ['Trần Thị Hoa的胎盘', 'Nhau thai của Trần Thị Hoa'],
  ['Trần Thị Hoa的胎盘还没出来', 'Nhau thai của Trần Thị Hoa còn chưa ra'],
  ['Lan的第2胎自己钻下入盆，分娩正式开始', 'Thai thứ 2 của Lan tự chui xuống vào khung chậu, chuyển dạ chính thức bắt đầu'],
  ['Lan正处于第一产程的活跃期', 'Lan đang ở kỳ hoạt động của giai đoạn chuyển dạ 1'],
  ['Lan腹中第3胎的健康已到危急', 'Sức khỏe của thai thứ 3 trong bụng Lan đã tới mức nguy cấp'],
  // tên chữ Hán giữ nguyên, phần còn lại của câu vẫn phải dịch
  ['远坂凛进入了排卵期', '远坂凛 đã vào kỳ rụng trứng'],
  ['由岳随身带着 → 由澄随身带着', '岳 mang theo người → 澄 mang theo người'],
  // nhiều câu nối bằng ； không nuốt lẫn nhau
  ['Lan腹中第8胎下降到子宫低位；Lan的痔疮加重到I 度·肛内坠胀', 'Trong bụng Lan, thai thứ 8 xuống tới phần thấp tử cung; trĩ của Lan nặng lên độ I · trĩu trong hậu môn'],
];

test('câu ghép lúc chạy: lời nhắc và giao diện cho cùng một bản dịch trọn câu', () => {
  for (const [source, expected] of COMPOSED) {
    assert.equal(toVietnamesePrompt(source), expected, source);
    assert.equal(viText(source), expected, source);
  }
  assert.match(toVietnamesePrompt('士郎的孩子（女）'), /^con của 士郎 \(Nữ\)$/i);
});

test('kết quả công cụ: tên công cụ không bị coi là tên nhân vật, số thai không bị cắt', () => {
  const cases = [
    ['bsIncubateEgg applied: An的 a：Lan抱孵，约剩 28 天.', 'bsIncubateEgg applied: a của An: Lan ấp ôm, còn khoảng 28 ngày.'],
    ['bsFetalEvent applied to A: fluid_decrease significant_decrease（第1、2胎 -323.3 mL）.', 'bsFetalEvent applied to A: fluid_decrease significant_decrease (thai thứ 1, 2 -323.3 mL).'],
    ['bsAssistFetalPosition sibling applied to A. A腹中第1胎踢了第2胎一脚，第2胎被踢得偏转了一些', 'bsAssistFetalPosition sibling applied to A. Thai thứ 1 trong bụng A đạp thai thứ 2 một cái, thai thứ 2 bị đạp lệch đi một chút'],
    ['bsReproductiveIntervention applied to Lan（增重药）: 增重（30 天）.', 'bsReproductiveIntervention applied to Lan (thuốc tăng cân): Tăng cân (30 ngày).'],
    ['bsAddSperm skipped for A: 蛇 的双剑正占着产道与肛门，先 withdraw。', 'bsAddSperm skipped for A: Song kiếm của 蛇 đang chiếm cả đường sinh dục và hậu môn, hãy withdraw trước.'],
  ];
  for (const [source, expected] of cases) assert.equal(toVietnamesePrompt(source), expected);
});

test('chữ người chơi hoặc AI viết không bị dịch nửa vời', () => {
  for (const text of ['她在雨中等了很久，很冷。', '昨晚和凯在温泉共浴，很开心', '只有我知道', '旅途第3日']) assert.equal(viText(text), text);
});

test('giao diện: các câu chỉ hiện trong vài tình huống cũng đã có bản dịch', () => {
  const han = /[\u3400-\u9fff]/;
  for (const text of ['[衍生] 血族（名录外）', '良好（这一轮偏弱）', '已完成轻修修壳', '存量 80% · 恢复 ×1.50（半衰期 12.0h） · 上次射精约 7 天前', '正在注册 Hoa（含着衣、日记、技能）...', '推进方向：父方（负轴）（这一方没有衍生，越线就是不遗传）', '提前破壳（发育约 92%，虚弱期 5 天）', 'Lan离开了追踪名单，袋里的2名幼体没有人能接手，不再留在育儿袋里', 'Kiếm thuật（擅长 Lv2，隐性）']) assert.doesNotMatch(viText(text), han, text);
});

test('dòng tóm tắt ghi chép cũ: nhãn và khoảng ngày được dịch, lời đã ghi giữ nguyên', () => {
  const line = '更早 3 条：猜测／自算1、过劳或剧烈运动2（新历9年 一月5日～新历9年 一月20日）。要点：月事迟了十来天';
  assert.equal(viText(line), '3 mục cũ hơn: Suy đoán / tự tính 1, quá sức hoặc vận động mạnh 2 (5 tháng 1 năm 9 新历 – 20 tháng 1 năm 9 新历). Điểm chính: 月事迟了十来天');
  assert.equal(toVietnamesePrompt(line), '3 mục cũ hơn: Suy đoán / tự tính 1, quá sức hoặc vận động mạnh 2 (ngày 5 tháng 1 năm 9 新历 – ngày 20 tháng 1 năm 9 新历). Điểm chính: 月事迟了十来天');
  assert.equal(viText('新历9年 一月5日 20:00'), '5 tháng 1 năm 9 新历, 20:00');
});
