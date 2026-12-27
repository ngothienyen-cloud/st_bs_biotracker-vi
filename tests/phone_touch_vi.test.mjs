import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { viText } from '../scripts/i18n_vi.js';

// Nút bấm trên điện thoại: cú chạm bị hệ thống hủy, ô chi tiết nổi, trang Lịch vẽ lại mỗi giây
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const source = read('../index.js');
const style = read('../style.css');
const take = (pattern) => {
  const found = pattern.exec(source);
  assert.ok(found, String(pattern));
  return found[0];
};
const fn = (name) => take(new RegExp(`function ${name}\\([\\s\\S]*?\\n\\}\\n`));

class Target {
  constructor() { this.handlers = {}; this.style = {}; this.classes = new Set(); this.dataset = {}; this.offsetWidth = 56; this.offsetHeight = 56;
    this.classList = { add: (...names) => names.forEach((name) => this.classes.add(name)), remove: (...names) => names.forEach((name) => this.classes.delete(name)), contains: (name) => this.classes.has(name), toggle: () => {} }; }
  addEventListener(type, handler) { (this.handlers[type] ??= new Set()).add(handler); }
  removeEventListener(type, handler) { this.handlers[type]?.delete(handler); }
  fire(type, init = {}) { for (const handler of [...(this.handlers[type] || [])]) handler({ type, target: this, button: 0, pointerId: 1, pointerType: 'touch', clientX: 0, clientY: 0, preventDefault() {}, stopPropagation() {}, ...init }); }
  getBoundingClientRect() { return { left: parseFloat(this.style.left) || 0, top: parseFloat(this.style.top) || 0, width: 56, height: 56 }; }
  setPointerCapture() {}
  closest() { return null; }
  querySelector() { return null; }
}

/** Chạy mã thật của quả cầu / bảng với cửa sổ giả; các hàm phụ không liên quan trả về rỗng */
function mount(name, target, extra = {}) {
  const window = Object.assign(new Target(), { innerWidth: 412, innerHeight: 892 });
  const timers = new Map();
  const calls = [];
  const known = {
    window, target, calls, FLOATING_SPHERE_LONG_PRESS_MS: 650,
    setTimeout: (run) => { const id = timers.size + 1; timers.set(id, run); return id; },
    clearTimeout: (id) => timers.delete(id),
    ...extra,
  };
  const scope = new Proxy(known, {
    has: (_, key) => typeof key === 'string' && !(key in globalThis && !(key in known)),
    get: (object, key) => (key === Symbol.unscopables ? undefined : key in object ? object[key] : (...args) => { calls.push(String(key)); return args[0]; }),
  });
  new Function('scope', `with (scope) { ${fn(name)} ${name}(target, {}); }`)(scope);
  return { window, calls, runTimers: () => [...timers].forEach(([id, run]) => { timers.delete(id); run(); }) };
}

test('quả cầu nổi: hệ thống hủy cú chạm thì không bị coi là nhấn giữ rồi tự ẩn', () => {
  const sphere = new Target();
  const page = mount('initDraggableSphere', sphere);
  sphere.fire('pointerdown', { clientX: 20, clientY: 20 });
  page.window.fire('pointercancel');
  page.runTimers();
  assert.notEqual(sphere.style.display, 'none');
  assert.equal(sphere.classes.has('is-shrinking'), false);
  assert.equal(sphere.classes.has('is-dragging'), false);
  for (const type of ['pointermove', 'pointerup', 'pointercancel']) assert.equal(page.window.handlers[type]?.size || 0, 0, type);
});

test('quả cầu nổi: nhấn giữ thật sự vẫn ẩn quả cầu', () => {
  const sphere = new Target();
  const page = mount('initDraggableSphere', sphere);
  sphere.fire('pointerdown', { clientX: 20, clientY: 20 });
  page.runTimers();
  assert.equal(sphere.classes.has('is-shrinking'), true);
});

test('kéo bảng bị hủy giữa chừng: bảng không chạy theo ngón tay ở chỗ khác nữa', () => {
  const body = fn('initDraggableModal');
  const cancel = /window\.addEventListener\('pointercancel', (\w+)\);/.exec(body);
  const up = /window\.addEventListener\('pointerup', (\w+)\);/.exec(body);
  assert.ok(cancel, 'thiếu pointercancel');
  assert.equal(cancel[1], up[1]);
});

test('ô chi tiết nổi không bị quy tắc của giao diện đẩy ra ngoài khung máy', () => {
  assert.match(style, /\n\.bs-bt-wardrobe-detail-bubble \{\n {2}position: fixed !important;/);
  // khung có bộ lọc thì `fixed` tính từ khung: phải bù lại theo chỗ thật sự rơi xuống
  const screen = { getBoundingClientRect: () => ({ top: 80, left: 40, right: 370, bottom: 440, width: 330 }) };
  const bubble = { style: {}, getBoundingClientRect() { return { top: (parseFloat(this.style.top) || 0) + 24, left: (parseFloat(this.style.left) || 0) + 12, width: 120, height: 60 }; } };
  const anchor = { getBoundingClientRect: () => ({ top: 200, bottom: 250, left: 60, width: 200 }) };
  new Function('document', 'window', 'bubble', 'anchor', `${fn('positionWardrobeItemBubble')} positionWardrobeItemBubble(bubble, anchor);`)({ getElementById: () => screen }, {}, bubble, anchor);
  assert.equal(bubble.getBoundingClientRect().top, 258);
  assert.equal(bubble.getBoundingClientRect().left, 84);
});

test('món trong tủ đồ: chạm để mở, không còn chỉ hiện lúc giữ tay', () => {
  assert.doesNotMatch(source, /wardrobeList\?\.addEventListener\('pointer(?:up|leave|cancel)', closeWardrobeItemBubble\)/);
  const block = take(/ {2}wardrobeList\?\.addEventListener\('click', \(event\) => \{\n {4}const itemButton[\s\S]*?\n {2}\}\);\n/);
  const log = [];
  class Element { constructor(id) { this.id = id; } closest() { return this; } getAttribute() { return this.id; } }
  let handler = null;
  const run = new Function('wardrobeList', 'Element', 'log', `const ctx = {}; const selectedWardrobeName = 'A'; let openWardrobeBubbleId = '';
    const closeWardrobeItemBubble = () => { openWardrobeBubbleId = ''; log.push('đóng'); };
    const showWardrobeItemBubble = (_ctx, _name, id) => { openWardrobeBubbleId = id; log.push('mở ' + id); };
    ${block}`);
  run({ addEventListener: (_, listener) => { handler = listener; } }, Element, log);
  for (const id of ['1', '2', '2', '1']) handler({ target: new Element(id) });
  assert.deepEqual(log, ['mở 1', 'mở 2', 'đóng', 'mở 1']);
});

test('đang đọc ô triệu chứng mà nội dung không đổi thì trang không vẽ lại', () => {
  assert.match(source, /querySelector\('\.bs-bt-pace\[open\], \[data-symptom-badge\]\.is-open'\)\) return;/);
});

test('trang Lịch chỉ dựng lại khi nội dung đổi', () => {
  const set = new Function(`${take(/const renderedMarkup = .*\n/)} ${fn('setMarkupIfChanged')} return setMarkupIfChanged;`)();
  let writes = 0;
  const node = { set innerHTML(_) { writes += 1; } };
  set(node, 'a'); set(node, 'a'); set(node, 'b');
  assert.equal(writes, 2);
  assert.doesNotMatch(fn('renderStoryCalendarPage'), /\.innerHTML = /);
});

test('màn cảm ứng: nút nhỏ có vùng chạm rộng hơn', () => {
  const block = /@media \(pointer: coarse\) \{\n[\s\S]*?\n\}\n/.exec(style)?.[0] || '';
  for (const name of ['bs-bt-help-button', 'bs-bt-signal-button', 'bs-bt-track-help', 'bs-bt-doc-link', 'bs-bt-side-key']) assert.ok(block.includes(name), name);
});

test('thêm chủng tộc đã có thì báo cho người dùng', () => {
  assert.equal(source.match(/if \(!appendRacePaletteTag\(/g)?.length, 4);
  assert.equal(viText('[BS BioTracker] 这个种族已经在列表里了'), '[BS BioTracker] Chủng tộc này đã có trong danh sách');
});
