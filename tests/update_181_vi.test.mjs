import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCalendar, SEASON_HEATS_VI } from '../scripts/calendar.js';
import { ALL_BUILTIN_RACES, parseRaceDescriptor } from '../scripts/race_config.js';
import { viText } from '../scripts/i18n_vi.js';
import { WORLD_PRESETS } from '../scripts/world_presets.js';

test('mùa ghi tên tiếng Việt vẫn tự phán nóng lạnh, giá trị ghi rõ được ưu tiên', () => {
  const heats = (names) => normalizeCalendar({ mode: 'gregorian', seasons: names.map((name, index) => ({ name, month: index * 3 + 1, day: 1 })) }).seasons.map((item) => item.heat);
  assert.deepEqual(heats(['Xuân', 'Hạ', 'Thu', 'Đông']), ['mild', 'hot', 'mild', 'cool']);
  assert.deepEqual(heats(['Mùa hè', 'Mùa đông', '冬']), ['hot', 'cool', 'cool']);
  assert.equal(normalizeCalendar({ mode: 'gregorian', seasons: [{ name: 'Đông', month: 1, day: 1, heat: 'hot' }] }).seasons[0].heat, 'hot');
  for (const value of Object.values(SEASON_HEATS_VI)) assert.doesNotMatch(value, /\s/);
});

test('mọi chủng tộc và bộ thế giới quan đều có chữ tiếng Việt, tên Việt đổi ngược về tên chuẩn', () => {
  const han = /[\u4e00-\u9fff]/;
  for (const race of ALL_BUILTIN_RACES) {
    assert.doesNotMatch(viText(race), han, race);
    assert.equal(parseRaceDescriptor(viText(race)).race, race, viText(race));
  }
  for (const preset of WORLD_PRESETS) for (const text of [preset.label, preset.summary, ...preset.drugs.flatMap((drug) => [drug.name, drug.description])]) assert.doesNotMatch(viText(text), han, text);
});
