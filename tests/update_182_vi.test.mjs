// Bản Việt hóa của 1.8.2: chữ tiếng Việt do AI và người dùng viết phải được hiểu như chữ gốc
import test from 'node:test';
import assert from 'node:assert/strict';
import { viText } from '../scripts/i18n_vi.js';
import { toVietnamesePayload, toVietnamesePrompt } from '../scripts/prompts/vi_prompt.js';
import { ALL_BUILTIN_RACES, canonicalizeRaceDescriptor } from '../scripts/race_config.js';
import { describeClothing, isWearOpened, normalizeWardrobeItem } from '../scripts/wardrobe_config.js';

const CJK = /[\u4e00-\u9fff]/;
const warmth = (name, parts = []) => describeClothing({ items: [normalizeWardrobeItem({ id: 1, name, slot: 'main', parts })] }).thermal.clothWarmth;

test('độ giữ ấm đoán được từ tên đồ tiếng Việt', () => {
  for (const name of ['Áo len cổ lọ', 'Áo khoác dày', 'Áo phao', 'Áo choàng lông cáo', 'Áo dạ dài', 'Áo bông', '毛衣']) assert.equal(warmth(name), 3, name);
  for (const name of ['Váy voan mỏng', 'Áo ren', 'Áo hai dây', 'Đồ bơi', 'Áo ba lỗ', 'Yếm đào', '薄纱裙']) assert.equal(warmth(name), 1, name);
  for (const name of ['Áo sơ mi', 'Váy dạ hội', 'Váy bầu', 'Giày da', 'Áo len mỏng', 'Đầm vải bông', '衬衫']) assert.equal(warmth(name), 2, name);
  assert.equal(warmth('Bộ đồ đi rừng', ['áo khoác dày', 'quần dài']), 3);
});

test('trạng thái mặc đang vén, mở hay cởi dở bằng tiếng Việt', () => {
  for (const text of ['vén váy tới eo', 'Áo phanh ngực', 'mở hai cúc trên', 'đã cởi cúc', 'cởi một nửa', 'để mở vạt trước', 'tuột khỏi vai', 'kéo lên tận ngực', 'không vén mà chỉ mở cúc', '敞开']) assert.equal(isWearOpened(text), true, text);
  for (const text of ['chỉnh tề', 'chưa cởi cúc', 'không mở cúc', 'không bị vén lên', 'cài kín', 'mới mặc', 'cởi giày', '未解扣', '']) assert.equal(isWearOpened(text), false, text);
});

test('tên chủng tộc cũ đọc ra tên mới; đủ 199 tộc có tên Việt', () => {
  assert.equal(canonicalizeRaceDescriptor('Giáp Xác tộc'), '虾蟹族');
  assert.equal(canonicalizeRaceDescriptor('Hà Giải tộc'), '虾蟹族');
  assert.equal(canonicalizeRaceDescriptor('Văn tộc (Muỗi)'), '蚊魔');
  assert.equal(canonicalizeRaceDescriptor('Nhân tộc 50% x Giáp Xác tộc 50%').replace(/\s/g, ''), '人类50%x虾蟹族50%');
  assert.equal(ALL_BUILTIN_RACES.length, 199);
  for (const race of ALL_BUILTIN_RACES) {
    assert.doesNotMatch(viText(race), CJK, race);
    assert.equal(canonicalizeRaceDescriptor(viText(race)), race, race);
  }
});

test('trứng, tổ, túi ấp và dòng chờ viết bù gửi đi bằng tiếng Việt, tên người giữ nguyên', () => {
  const sent = toVietnamesePayload({ existing_state: { Rin: { profile: {
    environment: '热（剧情设定，到今天结束）',
    hatchingEggList: [{ id: 'a', race: '鳄族', care: '环境孵（Hang ấm，设备热），冷', nestId: 'nest-1', secret: '被人暗中移动过，Rin还不知道（知情：Kai）' }],
    pouchChildList: [{ id: 'c', gender: '女', race: '袋兽族', holder: '不在袋里' }, { id: 'd', gender: '男', race: '袋兽族', holder: 'Aki' }],
    pregnant: { fetalEvents: [{ content: '（镜头外 3 天，待补写）休养 1、过劳 1' }] },
  } } } });
  assert.doesNotMatch(JSON.stringify(sent), CJK);
  const { profile } = sent.existing_state.Rin;
  assert.equal(profile.hatchingEggList[0].care, 'Ấp môi trường (Hang ấm, thiết bị nóng), riêng quả này lạnh');
  assert.match(profile.hatchingEggList[0].secret, /Rin .*Kai/);
  assert.deepEqual(profile.pouchChildList.map((child) => child.holder), ['không ở trong túi', 'Aki']);
});

test('câu tỷ lệ giới tính theo nóng lạnh không lẫn chữ hoa giữa câu', () => {
  const text = toVietnamesePrompt('- 性别比: 性别比接近 1:1。体外孵化中段的冷热会改变性别比：全程偏冷时雄性少 30 个百分点、偏热时雄性多 30 个百分点，破壳才揭晓。');
  assert.doesNotMatch(text, CJK);
  assert.match(text, /hơi lạnh thì giống đực ít hơn 30 điểm phần trăm, hơi nóng thì nhiều hơn 30/);
});

test('câu xác nhận hủy đăng ký và tên hàng túi ấp đọc trôi bằng tiếng Việt', () => {
  assert.equal(viText('确定要注销角色 Rin 吗？名下的 2 个孩子、1 枚待孵蛋、1 个胎儿、2 个沉睡胚胎会一并删除，包括正由别人育幼的 1 名。'),
    'Xác nhận hủy đăng ký nhân vật Rin? 2 đứa con, 1 trứng chờ nở, 1 thai nhi, 2 phôi ngủ đông đứng tên nhân vật này sẽ bị xóa theo, gồm cả 1 đứa đang được người khác nuôi.');
  assert.equal(viText('育儿袋 · 幼体 2 名、团块 1 团、待孵蛋 1 枚'), 'Túi ấp · 2 ấu thể, 1 khối mềm, 1 trứng chờ nở');
});

test('nhiều câu nhắc nối bằng dấu chấm phẩy vẫn dịch trọn, kể cả câu có dấu chấm phẩy ở giữa', () => {
  const cues = [
    'Mio子宫压力过高，有提前发动产程的风险；若下次时间推进时仍未缓解，可能会进入产兆前驱',
    '剖腹等手术产不受此限，可以照剧情写。若剧情已经写出自然分娩，以 bsChildbirth（mode=natural）同步',
    'Mio第2胎的胎囊尚未破水（膜耐性还有100%）：禁止描写这一囊破水、羊水流出或羊膜破裂。此阶段无法破水，必须先进入产兆前驱',
    'Mio正处于产兆前驱阶段；若剧情明确把胎儿往上托，可用 bsAssistFetalPosition（action=lift）延后分娩，需要足够活力',
  ];
  for (const order of [cues, [...cues].reverse(), [cues[2], cues[0], cues[3], cues[1]]]) {
    const sent = toVietnamesePayload({ existing_state: { Mio: { profile: { notify: { secondly: order.join('；') } } } } });
    const text = sent.existing_state.Mio.profile.notify.secondly;
    assert.doesNotMatch(text, CJK);
    assert.equal(text.match(/Mio/g).length, 3, text);
  }
});
