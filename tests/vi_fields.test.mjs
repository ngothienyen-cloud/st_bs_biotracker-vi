/** Bản Việt hóa: ô nhập hiện tiếng Việt, đọc ra vẫn là giá trị gốc mà dữ liệu và prompt dùng. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ALL_BUILTIN_RACES } from '../scripts/race_config.js';
import { DEFAULT_DIARY_WRITING_PROMPT, DEFAULT_REGISTRY_DESCRIPTION_GUIDES } from '../scripts/prompts/rules.js';
import { DEFAULT_DRUG_CATALOG } from '../scripts/repro_effects.js';
import { dateAt, formatCalendarDate, normalizeCalendar } from '../scripts/calendar.js';
import { viText } from '../scripts/i18n_vi.js';
import {
  diaryPromptInputText, genderInputText, guideInputText, monthInputText, raceInputText,
  readDiaryPromptInput, readGenderInput, readGuideInput, readMonthInput, readRaceInput, readTranslatedInput, seasonMonthInputText,
} from '../scripts/vi_fields.js';

const CJK = /[\u4e00-\u9fff]/;

test('mọi chủng tộc hiện tiếng Việt và đọc lại đúng tên gốc, kể cả lai, dẫn xuất, danh sách', () => {
  for (const race of ALL_BUILTIN_RACES) {
    for (const value of [race, `${race}50%x人类50%`, `1/4${race}x3/4人类`, `[血族]${race}`, `${race},人类`]) {
      const shown = raceInputText(value);
      assert.doesNotMatch(shown, CJK, value);
      assert.equal(readRaceInput(shown), value, shown);
    }
  }
  assert.equal(raceInputText('人类'), 'Nhân tộc');
});

test('gõ tay tiếng Việt, tiếng Trung hay tên tự đặt đều đọc được', () => {
  assert.equal(readRaceInput('nhân tộc 50% x tinh linh 50%'), '人类50%x精灵50%');
  assert.equal(readRaceInput('[Huyết Tộc] Nhân tộc'), '[血族]人类');
  assert.equal(readRaceInput(' 人类 '), '人类');
  assert.equal(readRaceInput(''), '');
  assert.equal(readRaceInput('Tộc Của Ta'), 'Tộc Của Ta');
  assert.equal(raceInputText('我的种族'), '我的种族');
});

test('quy tắc mô tả và nhật ký mặc định: hiện tiếng Việt, lưu lại nguyên bản gốc', () => {
  for (const guide of Object.values(DEFAULT_REGISTRY_DESCRIPTION_GUIDES)) {
    const source = guide.split('\n').map((line) => line.trim()).filter(Boolean).join('\n');
    const shown = guideInputText(source);
    assert.doesNotMatch(shown, CJK);
    assert.equal(readGuideInput(shown), source);
  }
  assert.doesNotMatch(diaryPromptInputText(DEFAULT_DIARY_WRITING_PROMPT), CJK);
  assert.equal(readDiaryPromptInput(diaryPromptInputText(DEFAULT_DIARY_WRITING_PROMPT)), DEFAULT_DIARY_WRITING_PROMPT);
  assert.equal(readDiaryPromptInput('Viết ngắn.'), 'Viết ngắn.');
});

test('sửa nội dung quy tắc thì giữ chữ đã sửa, tên trường vẫn về tên gốc', () => {
  assert.equal(readGuideInput('*Biểu cảm|Viết theo ý ta\nCánh|Màu cánh'), '*表情|Viết theo ý ta\nCánh|Màu cánh');
});

test('thuốc, giới tính, tháng', () => {
  for (const drug of DEFAULT_DRUG_CATALOG) {
    for (const text of [drug.name, drug.description]) {
      assert.doesNotMatch(viText(text), CJK);
      assert.equal(readTranslatedInput(viText(text), text), text);
    }
  }
  assert.equal(readTranslatedInput('Thuốc mới', '避孕药'), 'Thuốc mới');
  assert.equal(genderInputText('男,女'), 'Nam,Nữ');
  assert.equal(readGenderInput('nam, Nữ,song tính,无'), '男,女,双,无');
  assert.equal(monthInputText('3月'), 'Tháng 3');
  assert.equal(readMonthInput('Tháng 3'), '3月');
  assert.equal(monthInputText('Sương Nguyệt'), 'Sương Nguyệt');
  assert.equal(seasonMonthInputText('3月', 3), '3');
});

test('settings.html không còn giá trị ô nhập tiếng Trung', () => {
  const html = fs.readFileSync(new URL('../settings.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /<input[^>]*\bvalue="[^"]*[\u4e00-\u9fff]/);
});

test('ngày của lịch truyện hiện tiếng Việt, chuỗi gốc cho prompt giữ nguyên', () => {
  const calendar = normalizeCalendar({
    mode: 'custom', era: 'Lịch Mới', months: [{ name: 'Sương Nguyệt', days: 40 }, { name: '2月', days: 40 }],
    weekdays: ['Nhật', 'Nguyệt'], start: { year: 9, month: 1, day: 5, hour: 20, minute: 0, weekday: 1 },
  });
  const full = formatCalendarDate(calendar, dateAt(calendar, 0), { withTime: true, withWeekday: true });
  assert.equal(full, 'Lịch Mới 9年 Sương Nguyệt5日 Nguyệt 20:00');
  const shown = '5 Sương Nguyệt năm 9 Lịch Mới, Nguyệt 20:00';
  assert.equal(viText(full), shown);
  assert.equal(viText(`故事开始：${full}`), `Truyện bắt đầu: ${shown}`);
  assert.equal(viText(`现在（故事第 1 天）：${full}，Xuân`), `Hiện tại (ngày truyện thứ 1): ${shown}, Xuân`);
  assert.equal(viText(`${full}（故事第 1 天）`), `${shown} (ngày truyện thứ 1)`);
  assert.equal(viText('Sương Nguyệt5日'), '5 Sương Nguyệt');
  assert.equal(viText('霜月5日'), '5 霜月');
  assert.equal(viText('2月5日'), '5 tháng 2');
  assert.equal(viText('9年 一月5日'), '5 tháng 1 năm 9');
  assert.equal(viText('2026年3月9日'), '9 tháng 3 năm 2026');
  assert.equal(viText('Lịch Mới 9年 Sương Nguyệt'), 'Sương Nguyệt năm 9 Lịch Mới');
  assert.equal(viText('20 岁・生日 Sương Nguyệt5日'), '20 tuổi · sinh nhật 5 Sương Nguyệt');
  assert.equal(viText('[BS BioTracker] Ada 的生日改成 Sương Nguyệt5日'), '[BS BioTracker] Sinh nhật của Ada đổi thành 5 Sương Nguyệt');
  for (const text of ['旅途第6日', '约3日', '药效 3日']) assert.equal(viText(text), text);
  assert.equal(viText('1年2月'), '1 năm 2 tháng');
});

test('đồng hồ dương lịch ghi ngày/tháng', () => {
  const source = fs.readFileSync(new URL('../index.js', import.meta.url), 'utf8');
  assert.ok(source.includes('`${date.day}/${date.month}`'));
  assert.ok(!source.includes('`${date.month}/${date.day}`'));
});
