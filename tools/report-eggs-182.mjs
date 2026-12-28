// node tools/report-eggs-182.mjs [--write]: chỉ cập nhật phần tính thử hiện hành, giữ nguyên ghi chép thí nghiệm của bản cũ.
// Bản Việt hóa: ba bài viết và tên chủng tộc trong bảng đều xuất bằng tiếng Việt.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { OVIPAROUS_RACES } from '../scripts/race_config.js';
import { viText } from '../scripts/i18n_vi.js';
import { EGG_SITES, startEggTiming, getEggHatchMinute, getEggMembrane, resolveEgg } from '../scripts/egg_incubation.js';

assert.equal(OVIPAROUS_RACES.length, 50);
assert.equal(EGG_SITES.pouch.speed, 2);
assert.equal(EGG_SITES.pouch.wear, 0.5);
const day = 1440;
const raceName = (race) => viText(race).replace(/\s*\(.*\)$/, '');
function run(race, site, count, shells, integrity = 1) {
  const members = Array.from({ length: count }, (_, i) => ({ race, embryoId: i + 1, health: 90, reserve: 1 }));
  const egg = startEggTiming({ members, shellIntegrity: integrity, membrane: 1, care: { site } }, 0);
  const at = getEggHatchMinute(egg);
  const hatched = Array.from({ length: shells }, (_, i) =>
    resolveEgg({ ...egg, id: `egg-${i}` }, at, 'người chăm').hatched).flat();
  assert.equal(hatched.length, count * shells);
  assert.ok(hatched.every(item => item.at === at));
  return { days: at / day, total: hatched.length, wear: 1 - getEggMembrane(egg, at) };
}

const marker = '<!-- v182-end -->';
for (const [file, title, count, shells] of [
  ['egg-calibration', 'trứng đơn thai và thương vỏ', 1, 1],
  ['clutch', 'bốn trứng cùng lứa', 1, 4],
  ['double-yolk', 'trứng hai lòng đỏ', 2, 1],
]) {
  const url = new URL(`../docs/v180-${file}.md`, import.meta.url);
  const source = readFileSync(url, 'utf8');
  const history = source.slice(source.includes(marker) ? source.indexOf(marker) + marker.length : 0).trimStart();
  const lines = [
    `# 1.8.2: tính thử ${title}`, '',
    '50 tộc noãn sinh, mỗi tộc lấy mẫu đủ tháng, cùng tộc, sức khỏe 90, dự trữ noãn hoàng 1, màng trong ban đầu nguyên vẹn. Tính giờ từ lúc đẻ; ấp tổ không có thiết bị, ấp túi giả định nhân vật có túi chăm trọn kỳ. Ấp túi nhanh gấp 2 lần, mỗi đơn vị phát triển hao màng bằng 0.5 lần ấp tổ.', '',
    'Mỗi tộc đo riêng hai tình huống: vỏ nguyên và vỏ chỉ còn 50%. Cả hai đều rời vỏ đủ kỳ, bảng ghi tỷ lệ hao màng của trứng bị thương. Vỏ nguyên thì không hao màng. Đây là phép đối chiếu với điều kiện cố định, không dùng để suy ra tỷ lệ sống sót của các lần chuyển dạ ngẫu nhiên.', '',
    shells > 1 ? 'Mỗi lứa bốn trứng đơn thai giống nhau bắt đầu cùng lúc, kết toán từng quả rồi cộng số ấu thể. Không xếp hàng theo dung lượng, cũng không thêm noãn kèm.' :
      count > 1 ? 'Mỗi quả có hai thành viên, dùng chung một đồng hồ ấp, lúc rời vỏ thì kiểm tra từng thành viên.' : 'Mỗi quả chỉ có một thành viên. Số ngày không gồm thai kỳ và chuyển dạ.', '',
    '| Chủng tộc chính | Số ngày ấp tổ | Số ngày ấp túi | Hao màng khi ấp tổ | Hao màng khi ấp túi | Số ấu thể rời vỏ mỗi nhóm |',
    '|---|---:|---:|---:|---:|---:|',
  ];
  for (const race of OVIPAROUS_RACES) {
    for (const integrity of [1, 0.5]) {
      const nest = run(race, 'environment', count, shells, integrity);
      const pouch = run(race, 'pouch', count, shells, integrity);
      assert.equal(nest.days, pouch.days * 2);
      assert.ok(Math.abs(nest.wear - pouch.wear * 2) < 1e-9);
      if (integrity === 1) assert.equal(nest.wear, 0);
      else lines.push(`| ${raceName(race)} | ${nest.days} | ${pouch.days} | ${(nest.wear * 100).toFixed(2)}% | ${(pouch.wear * 100).toFixed(2)}% | ${pouch.total} |`);
    }
  }
  lines.push('', 'Chạy `node tools/report-eggs-182.mjs` để kiểm tra ba bài tính thử, thêm `--write` để cập nhật bảng.', '',
    '---', '', '**Tư liệu lịch sử**: phần dưới giữ nguyên bài tính thử chuyển dạ, tổn thương và ấp nở gốc của 1.8.0. Chữ “hiện tại” bên dưới đều chỉ phiên bản lúc đó; bội số và tỷ lệ thất bại cũ không áp dụng cho 1.8.2.', '', marker, '');
  const output = [...lines, history].join('\n');
  if (process.argv.includes('--write')) writeFileSync(url, output);
  else assert.equal(source.replaceAll('\r\n', '\n'), output.replaceAll('\r\n', '\n'));
  console.log(file, '50 races OK');
}
