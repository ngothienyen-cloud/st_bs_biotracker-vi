import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { collectPromptNames, readVietnameseReply, toVietnamesePayload, toVietnamesePrompt, toVietnameseToolPlan } from '../scripts/prompts/vi_prompt.js';
import { PROMPT_TEMPLATES, PROMPT_TEXT } from '../scripts/prompts/vi_prompt_data.js';
import * as rules from '../scripts/prompts/rules.js';
import { TOOL_DEFINITIONS } from '../scripts/prompts/tool_definitions.js';
import { describeCalendarStructure } from '../scripts/calendar.js';
import { ALL_BUILTIN_RACES, DERIVED_TYPE_INTRODUCTION_LINES, DERIVED_TYPE_RACES } from '../scripts/race_config.js';
import { buildEditGateRequestBody } from '../scripts/edit_gate.js';
import { getTrackerToolDefinitions } from '../scripts/tracker.js';
import { applyRegistryResult, sanitizeSireExtractionResult } from '../scripts/registry.js';
import { createEmptyChatState } from '../scripts/state.js';
import { applyToolCall } from '../scripts/tools.js';
import { MOOD_CONSTANT_AXES, MOOD_PARENTAL_AXES, MOOD_PREGNANCY_AXES, getMoodText } from '../scripts/mood_axes.js';
import { viText } from '../scripts/i18n_vi.js';
import { GUIDE_NAMES, raceInputText } from '../scripts/vi_fields.js';
import { callOpenAICompatible } from '../scripts/api.js';

const CJK = /[\u4e00-\u9fff]/;
const REAL_FETCH = globalThis.fetch;
const REAL_HOST = globalThis.SillyTavern;
afterEach(() => {
  globalThis.fetch = REAL_FETCH;
  globalThis.SillyTavern = REAL_HOST;
});

/** Các dòng còn chữ Hán sau khi dịch */
const leftover = (text, options) => toVietnamesePrompt(text, options).split('\n').filter((line) => CJK.test(line));
const strings = (value) => (typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []);

const PREGNANT = { Alice: { name: 'Alice', profile: {
  base: { stage: '第一产程' }, pregnant: { fetuses: [{}] }, psychology: { enabled: true }, hatchingEggs: [{ id: 'x', embryoType: '卵生' }],
} } };

test('bảng dịch: chỗ chèn khớp nhau, bản dịch không còn chữ Hán hay dấu câu kiểu Trung', () => {
  const slots = (text) => [...new Set(text.match(/\{\d+\}/g) || [])].sort().join();
  for (const [zh, vi] of Object.entries(PROMPT_TEMPLATES)) assert.equal(slots(vi), slots(zh), zh);
  for (const vi of [...Object.values(PROMPT_TEXT), ...Object.values(PROMPT_TEMPLATES)]) {
    assert.doesNotMatch(vi, CJK);
    assert.doesNotMatch(vi, /[，。；：、！？（）]/, vi);
  }
});

test('mọi lời nhắc hệ thống đều sang tiếng Việt', () => {
  const flags = ['moodEnabled', 'pureSire', 'withTalents', 'includeOutfit', 'includeSkills', 'includeDiary', 'realistic'];
  for (let mask = 0; mask < 1 << flags.length; mask += 1) {
    const options = Object.fromEntries(flags.map((flag, index) => [flag, Boolean((mask >> index) & 1)]));
    for (const text of [
      rules.buildRegistrySystemPrompt({}, options), rules.buildSireExtractionSystemPrompt({}, options),
      rules.buildRegistrySkillSystemPrompt(options), rules.buildRegistryBundlePrompt(options), rules.buildWardrobePrepSystemPrompt({}, options),
      rules.buildStartingOutfitSystemPrompt(options),
    ]) assert.deepEqual(leftover(text), []);
  }
  for (const text of [rules.buildRecordNotesSystemPrompt(), rules.buildSymptomFlavorSystemPrompt(), rules.buildJsonRetryInstruction(), rules.buildFormattedOutputV4Instruction()]) {
    assert.deepEqual(leftover(text), []);
  }
  for (const existing_state of [PREGNANT, {}]) for (const narrative_perspective of ['gm', 'character', 'selective']) {
    const prompt = rules.buildTrackerSystemPrompt('', null, { existing_state, available_tools: TOOL_DEFINITIONS, narrative_perspective });
    assert.deepEqual(leftover(prompt), []);
  }
});

test('mọi công cụ, mọi tổ hợp công tắc đều sang tiếng Việt; mã và tên tham số giữ nguyên', () => {
  const bits = ['genitalDetail', 'prolapseEnabled', 'analProlapseEnabled', 'couvadeEnabled', 'pseudoPregnancyEnabled', 'timeFlowEnabled'];
  for (let mask = 0; mask < 1 << bits.length; mask += 1) {
    const settings = { diarySystemEnabled: true, wardrobeEnabled: true, skillEnabled: true, ...Object.fromEntries(bits.map((bit, index) => [bit, Boolean((mask >> index) & 1)])) };
    const tools = getTrackerToolDefinitions(settings, PREGNANT);
    const plan = toVietnameseToolPlan({ tools, instruction: '' });
    assert.deepEqual(strings(plan.tools).filter((text) => CJK.test(text)), []);
    assert.deepEqual(plan.tools.map((tool) => [tool.name, Object.keys(tool.input_schema.properties)]), tools.map((tool) => [tool.name, Object.keys(tool.input_schema.properties)]));
  }
});

test('mọi chủng tộc: phần thiết lập sang tiếng Việt, tên đọc ngược lại đúng tên gốc', () => {
  const races = [...ALL_BUILTIN_RACES, ...DERIVED_TYPE_RACES.map((type) => `[${type}]人类`)];
  for (const race of races) {
    const payload = {
      existing_state: { Alice: { name: 'Alice', profile: { base: { race, stage: '孕中期' }, pregnant: { fetuses: [{ race, embryoType: '胎生', gender: '女' }], fetusesCount: 1 } } } },
      registered_sires: [{ name: 'Bob', race, isHere: true }],
    };
    for (const build of [rules.buildRacePhysiologyPrompt, rules.buildRegistryRacePhysiologyPrompt, rules.buildEmbryoTypeLorePrompt]) assert.deepEqual(leftover(build(payload)), [], race);
    assert.equal(readVietnameseReply({ race: toVietnamesePayload(payload).registered_sires[0].race }).race, race);
  }
});

test('tên riêng, lời truyện và ghi chú của người dùng giữ nguyên từng chữ', () => {
  const payload = {
    target_character: '春',
    recent_messages: [{ name: '艾拉', text: '艾拉走进排卵期的房间。' }],
    existing_state: {
      艾拉: { name: '艾拉', profile: { base: { stage: '排卵期', race: '人类' }, experience: { latestSexPartner: '人类' }, pregnant: { fetuses: [{ fathers: '雷恩' }] } } },
      春: { name: '春', profile: { base: { stage: '卵泡期' } } },
      飞棍: { name: '飞棍', profile: { base: { stage: '黄体期', race: '飞棍' } } },
    },
    custom_notes: '她怕黑，也怕打雷。',
  };
  const before = structuredClone(payload);
  const sent = toVietnamesePayload(payload);
  assert.deepEqual(payload, before, 'không sửa dữ liệu gốc');
  assert.deepEqual(Object.keys(sent.existing_state), ['艾拉', '春', '飞棍']);
  assert.deepEqual(sent.recent_messages, payload.recent_messages);
  assert.equal(sent.custom_notes, payload.custom_notes);
  assert.equal(sent.target_character, '春');
  assert.equal(sent.existing_state.春.name, '春');
  assert.equal(sent.existing_state.艾拉.profile.experience.latestSexPartner, '人类');
  assert.equal(sent.existing_state.艾拉.profile.pregnant.fetuses[0].fathers, '雷恩');
  assert.equal(sent.existing_state.艾拉.profile.base.stage, 'Kỳ rụng trứng');
  assert.equal(sent.existing_state.艾拉.profile.base.race, 'Nhân tộc');
  assert.equal(sent.existing_state.飞棍.profile.base.race, raceInputText('飞棍'));
  assert.ok(collectPromptNames(payload).includes('艾拉'));
  const cue = toVietnamesePrompt('艾拉的反应比贝丝本人还严重（偶尔带一笔两人的反差即可，不必展开）', { names: ['艾拉', '贝丝'] });
  assert.match(cue, /^Phản ứng của 艾拉 còn nặng hơn chính 贝丝 /);
});

test('lịch tự đặt: tháng, mùa, sinh nhật sang tiếng Việt; tên tháng và tên thứ tự đặt giữ nguyên', () => {
  const seasons = [{ name: '春', month: 1, day: 1, heat: 'mild' }, { name: '夏', month: 2, day: 1, heat: 'hot' }];
  const numbered = { mode: 'custom', era: '新历', months: [{ name: '一月', days: 30 }, { name: '二月', days: 28 }], weekdays: ['日曜', '月曜'], seasons, year: 9, month: 1, day: 5, hour: 20 };
  const text = toVietnamesePrompt(describeCalendarStructure(numbered));
  assert.ok(text.includes('新历, tháng 1 có 30 ngày, tháng 2 có 28 ngày'), text);
  assert.ok(text.includes('một tuần 2 ngày (日曜, 月曜)'), text);
  assert.ok(text.includes('Xuân (từ ngày 1 tháng 1, '), text);
  assert.ok(toVietnamesePrompt('今天是 新历 9年 一月5日 月曜 20:00，春。').startsWith('Hôm nay là ngày 5 tháng 1 năm 9 新历, 月曜, 20:00, xuân'));
  assert.equal(toVietnamesePayload({ birthday: '五月5日' }).birthday, 'ngày 5 tháng 5');
  assert.equal(toVietnamesePayload({ birthday: '霜月3日' }).birthday, 'ngày 3 霜月');
});

test('loại phái sinh: lời giới thiệu sang tiếng Việt, phần phụ tự đặt giữ nguyên và đọc ngược lại được', () => {
  for (const intro of Object.values(DERIVED_TYPE_INTRODUCTION_LINES)) assert.deepEqual(leftover(intro), []);
  const sent = toVietnamesePayload({ derivedType: '修炼-金丹', race: '[修炼-金丹]人类' });
  assert.equal(sent.derivedType, 'Tu Luyện-金丹');
  assert.deepEqual(readVietnameseReply(sent), { derivedType: '修炼-金丹', race: '[修炼-金丹]人类' });
});

test('tên người nằm trong tên chủng tộc không cản việc dịch chủng tộc', () => {
  assert.equal(toVietnamesePrompt('- 胎转卵生: 西方龙、海德拉，海德来了', { names: ['海德'] }), '- Thai chuyển noãn sinh: Tây Phương Long, Hydra, 海德来了');
});

test('câu AI tự viết giữ đúng thứ tự chữ; phần hệ thống ghép kèm vẫn được dịch', () => {
  const sent = toVietnamesePayload({
    symptoms: '体内魔力被腹中往里牵，闻到甜味就反胃（孕吐、消化不良：吃了也不太解饿）',
    spermStore: '有储精囊，囊里约 16／满约 20：凯 约 9（最早1 小时前存的）、泽塔 约 5（最早2 天前存的）',
    drugs: [{ description: '性行为后尽快服用的紧急避孕药（或世界观里的等效草药、法术）。 药效：多数人有效，不保证' }],
    events: [{ content: '母体血脉由血族转为修炼，腹中开始血脉排斥' }, { content: '夜里第一次清楚感觉到胎动，像小鱼在肚子里翻身。' }],
  });
  assert.ok(sent.symptoms.startsWith('体内魔力被腹中往里牵，闻到甜味就反胃'), sent.symptoms);
  assert.ok(sent.symptoms.includes('(ốm nghén'), sent.symptoms);
  assert.equal(sent.spermStore.replace(/凯|泽塔/g, '').match(CJK), null, sent.spermStore);
  assert.doesNotMatch(sent.drugs[0].description, CJK);
  assert.doesNotMatch(sent.events[0].content, CJK);
  assert.equal(sent.events[1].content, '夜里第一次清楚感觉到胎动，像小鱼在肚子里翻身。');
});

test('giao diện: tên trường mô tả, câu tâm lý và câu hệ thống ghép lúc chạy đều hiện tiếng Việt', () => {
  for (const [zh, vi] of Object.entries(GUIDE_NAMES)) assert.equal(viText(zh), vi, zh);
  for (const axis of [MOOD_CONSTANT_AXES, MOOD_PREGNANCY_AXES, MOOD_PARENTAL_AXES].flatMap(Object.values)) {
    for (const text of [axis.label, axis.question, axis.low, axis.high]) assert.doesNotMatch(viText(text), CJK, text);
    for (const value of [null, 0, 30, 50, 70, 100]) assert.doesNotMatch(viText(getMoodText(axis, value)), CJK);
  }
  for (const text of [
    'Lan开始转化（由血族转化为修炼（uống đan）），约需 48 小时，腹中开始血脉排斥', 'Lan的身体步调新增「Ôn dưỡng」：足月约 120 天', 'Bé回到了Lan的子宫内', '踢过第2胎',
    '胎盘・后壁居中，低置（自己一份）', '共生核・腔内游离，贴近宫顶', '认知已记录；不代表内容客观正确。', 'bsSetDescription skipped for Lan（精方）: 精方只有 normalDescription。',
  ]) assert.doesNotMatch(viText(text), CJK);
});

test('giao diện: lời truyện tiếng Trung không bị dịch nửa vời', () => {
  for (const text of ['体内魔力被腹中往里牵，闻到甜味就反胃', '夜里第一次清楚感觉到胎动，像小鱼在肚子里翻身。', '艾拉握紧了表情僵硬的他的手。', '想再要一个孩子，又怕重蹈覆辙']) assert.equal(viText(text), text);
});

test('chuỗi lạ hoặc không phải tiếng Trung thì để nguyên', () => {
  assert.equal(toVietnamesePrompt('Hello {{user}}'), 'Hello {{user}}');
  assert.equal(toVietnamesePrompt('驴唇马嘴甲乙'), '驴唇马嘴甲乙');
  assert.equal(toVietnamesePrompt(undefined), undefined);
  assert.equal(toVietnamesePayload(null), null);
  assert.equal(toVietnameseToolPlan(null), null);
});

test('câu trả lời tiếng Việt đọc về đúng giá trị gốc; chữ tự do không bị đổi', () => {
  const reply = readVietnameseReply({ tool_calls: [
    { name: 'bsReproductiveIntervention', arguments: { female: 'Alice', effect: 'phase', stage: 'Kỳ kinh nguyệt' } },
    { name: 'bsAddSperm', arguments: { female: 'Alice', race: 'Tinh Linh', male: 'Nam' } },
    { name: 'bsAssistFetalPosition', arguments: { backSide: 'trái trước' } },
    { name: 'bsPhysiology', arguments: { gender: 'song tính' } },
    { name: 'bsRecordExperience', arguments: { action: 'child', name: 'Nam', content: 'Nữ', time: 'Kỳ kinh nguyệt' } },
    { name: 'bsSetDescription', arguments: { normalDescription: { 'Trạng thái': 'mệt', 'Biểu cảm': 'cười', 'Tai hồ ly': 'cụp' } } },
  ] });
  const args = reply.tool_calls.map((call) => call.arguments);
  assert.equal(args[0].stage, '月经期');
  assert.equal(args[1].race, '精灵');
  assert.equal(args[1].male, 'Nam', 'tên người không phải giới tính');
  assert.equal(args[2].backSide, '左前');
  assert.equal(args[3].gender, '双');
  assert.deepEqual(args[4], { action: 'child', name: 'Nam', content: 'Nữ', time: 'Kỳ kinh nguyệt' });
  assert.deepEqual(args[5].normalDescription, { 状态: 'mệt', 表情: 'cười', 'Tai hồ ly': 'cụp' });
  assert.equal(readVietnameseReply({ race: '[Huyết Tộc] Tinh Linh x Nhân tộc' }).race, '[血族]精灵x人类');
});

test('tên trường mô tả tự đặt gửi đi thế nào thì câu trả lời vẫn ghi đúng vào trường cũ', () => {
  const descriptions = { 外貌: '银发', 神态: '慵懒', 孕态: '圆滚', 衣着风格: '朴素' };
  const renamed = new Map();
  const sent = toVietnamesePayload({ existing_state: { A: { profile: { descriptions } } } }, renamed).existing_state.A.profile.descriptions;
  assert.equal(Object.keys(sent).length, 4);
  const reply = readVietnameseReply({ tool_calls: [{ name: 'bsSetDescription', arguments: { female: 'A', descriptions: sent } }] }, renamed);
  assert.deepEqual(reply.tool_calls[0].arguments.descriptions, descriptions);
});

test('tuổi và quãng thời gian AI viết bằng chữ được đọc thành số', () => {
  for (const [age, expected] of [
    [18, 18], ['18', '18'], ['18 tuổi', 18], ['Khoảng 18 tuổi', 18], ['18,5 tuổi', 18.5], ['hơn 1.000 tuổi', 1000], ['1200 tuổi (trông như 14)', 1200], ['18岁', 18], ['6 tháng tuổi', 0.5],
    // Không rõ một con số thì để nguyên, chương trình coi là chưa rõ như bản gốc
    ['18-20 tuổi', '18-20 tuổi'], ['không rõ', 'không rõ'], ['', ''], [null, null],
  ]) assert.deepEqual(readVietnameseReply({ age }), { age: expected });
  assert.deepEqual(readVietnameseReply({ year: '1 năm', month: '2 tháng', week: '3 tuần', day: '1,5 ngày', hour: '2 giờ', minute: '30 phút' }), { year: 1, month: 2, week: 3, day: 1.5, hour: 2, minute: 30 });
  // Sai đơn vị thì không đoán
  assert.deepEqual(readVietnameseReply({ hour: '30 phút', day: 'ngày 3' }), { hour: '30 phút', day: 'ngày 3' });
});

test('đăng ký với tuổi viết bằng chữ, rồi thời gian trôi: tuổi được lưu và tăng theo', () => {
  const chat = createEmptyChatState();
  applyRegistryResult(chat, readVietnameseReply({ name: 'A', profile: { base: { age: '18 tuổi' } } }), { random: () => 0 });
  assert.equal(chat.characters.A.profile.base.age, 18);
  assert.equal(applyToolCall(chat, readVietnameseReply({ name: 'bsPassedTime', arguments: { year: '1 năm' } })).applied, true);
  assert.ok(Math.abs(chat.characters.A.profile.base.age - 19) < 1e-6);
  assert.equal(sanitizeSireExtractionResult(readVietnameseReply({ age: '30 tuổi' })).age, 30);
});

test('giá trị gốc tiếng Trung vẫn được nhận như cũ', () => {
  const reply = { name: '艾拉', profile: { base: { race: '兽耳族-猫又x蜥蜴人', stage: '卵泡期' }, pregnant: { fetuses: [{ gender: '女', embryoType: '胎生', backSide: '右后', fathers: '未知' }] }, descriptions: { normalDescription: { 状态: '安静' } } } };
  assert.deepEqual(readVietnameseReply(reply), reply);
});

test('lựa chọn cố định của công cụ gửi bằng tiếng Việt đều đọc ngược lại được', () => {
  const walk = (zh, vi, key = '') => {
    if (Array.isArray(zh?.enum)) zh.enum.forEach((value, index) => assert.equal(readVietnameseReply({ [key]: vi.enum[index] })[key], value, `${key}: ${vi.enum[index]}`));
    for (const [name, child] of Object.entries(zh || {})) if (child && typeof child === 'object' && name !== 'enum') walk(child, vi[name], name === 'items' ? key : name);
  };
  walk(TOOL_DEFINITIONS, toVietnameseToolPlan({ tools: TOOL_DEFINITIONS, instruction: '' }).tools);
});

const SETTINGS = { apiUrl: 'https://api.example.test/v1', apiKey: 'k', model: 'm' };
const PAYLOAD = {
  existing_state: { Alice: { name: 'Alice', profile: { base: { stage: '排卵期', race: '精灵' } } } },
  existing_drug_catalog: [{ name: '调经药', effect: 'phase', stage: '月经期' }],
};

function reply(message) {
  const bodies = [];
  globalThis.fetch = async (_url, init) => {
    bodies.push(JSON.parse(init.body));
    const text = JSON.stringify({ choices: [{ message }] });
    return { ok: true, status: 200, headers: new Map(), async text() { return text; }, async json() { return JSON.parse(text); } };
  };
  return bodies;
}

test('gọi AI: gửi đi tiếng Việt, câu trả lời JSON đọc về giá trị gốc, tên thuốc dựng sẵn khớp lại được', async () => {
  const bodies = reply({ content: JSON.stringify({ race: 'Nhân tộc', stage: 'Kỳ rụng trứng' }) });
  const system = rules.buildRegistrySystemPrompt({}, {});
  assert.deepEqual(await callOpenAICompatible(SETTINGS, PAYLOAD, system, { flow: 'registry' }), { race: '人类', stage: '排卵期' });
  assert.deepEqual(strings(bodies[0].messages).filter((text) => CJK.test(text)), []);

  const drug = JSON.parse(bodies[0].messages[1].content).existing_drug_catalog[0].name;
  assert.doesNotMatch(drug, CJK);
  reply({ content: JSON.stringify({ tool_calls: [{ name: 'bsReproductiveIntervention', arguments: { female: 'Alice', drug } }] }) });
  const result = await callOpenAICompatible(SETTINGS, PAYLOAD, 'SYSTEM', { flow: 'tracker' });
  assert.equal(result.tool_calls[0].arguments.drug, '调经药');
});

test('gọi công cụ gốc: định nghĩa gửi bằng tiếng Việt, tham số đọc về giá trị gốc', async () => {
  const call = (name, args) => ({ type: 'function', id: name, function: { name, arguments: JSON.stringify(args) } });
  const bodies = reply({ content: '', tool_calls: [
    call('bsReproductiveIntervention', { female: 'Alice', effect: 'phase', stage: 'Kỳ kinh nguyệt' }),
    call('bsReportCharacterChecks', { character_checks: [{ female: 'Alice', status: 'updated' }] }),
  ] });
  const payload = { ...PAYLOAD, available_tools: TOOL_DEFINITIONS, tracked_females: ['Alice'] };
  const result = await callOpenAICompatible({ ...SETTINGS, replyFormat: 'tools' }, payload, 'SYSTEM', { flow: 'tracker', nativeTools: true });
  assert.ok(bodies[0].tools?.length > 10);
  assert.deepEqual(strings(bodies[0]).filter((text) => CJK.test(text)), []);
  assert.equal(result.tool_calls[0].arguments.stage, '月经期');
});

test('đi theo thiết đặt của SillyTavern: cũng gửi tiếng Việt và đọc về giá trị gốc', async () => {
  const sent = [];
  globalThis.SillyTavern = { getContext: () => ({ generateRaw: async (args) => {
    sent.push(args);
    return sent.length === 1 ? 'không phải JSON' : JSON.stringify({ stage: 'Kỳ rụng trứng' });
  } }) };
  const result = await callOpenAICompatible({ apiUrl: '', apiKey: '', model: '', apiFormat: 'follow_host' }, PAYLOAD, rules.buildRegistrySystemPrompt({}, {}), { flow: 'registry' });
  assert.deepEqual(result, { stage: '排卵期' });
  assert.equal(sent.length, 2, 'lần hai là lời nhắc sửa JSON');
  assert.deepEqual(strings(sent).filter((text) => CJK.test(text)), []);
});

test('câu hỏi “lời sửa có đổi sự thật không” gửi bằng tiếng Việt', () => {
  const body = buildEditGateRequestBody('m', 'She sleeps.', 'She wakes.');
  assert.doesNotMatch(JSON.stringify(body), CJK);
});
