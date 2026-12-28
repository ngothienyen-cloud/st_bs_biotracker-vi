import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

// SillyTavern báo "failed to load: [object Event]" khi thẻ <link> của style.css lỗi, và thẻ ấy lỗi
// chỉ vì một @import bên trong không tải được. Phông bên ngoài vì vậy phải nằm ngoài style.css.
const url = (path) => new URL(path, import.meta.url);
const read = (path) => readFileSync(url(path), 'utf8').replace(/\r\n/g, '\n');
const manifest = JSON.parse(read('../manifest.json'));

test('tệp CSS trong manifest không phụ thuộc máy chủ bên ngoài', () => {
  const style = read(`../${manifest.css}`);
  assert.doesNotMatch(style, /@import/);
  assert.doesNotMatch(style, /url\(\s*['"]?(?:https?:)?\/\//);
});

test('fonts.css giữ đủ 17 bộ phông', () => {
  const imports = read('../fonts.css').match(/^@import url\('https:\/\/[^']+'\);$/gm) || [];
  assert.equal(imports.length, 17);
  assert.equal(new Set(imports).size, 17);
});

test('phông được nạp bằng thẻ riêng, chỉ một lần, lỗi thì chỉ ghi console', async () => {
  const { loadOptionalFonts } = await import('../scripts/optional_fonts.js');
  const nodes = [];
  const doc = {
    head: { appendChild: (node) => nodes.push(node) },
    getElementById: (id) => nodes.find((node) => node.id === id) || null,
    createElement: (tag) => ({ tag, handlers: {}, addEventListener(type, handler) { this.handlers[type] = handler; } }),
  };
  const link = loadOptionalFonts(doc);
  loadOptionalFonts(doc);
  assert.equal(nodes.length, 1);
  assert.equal(link.tag, 'link');
  assert.equal(link.rel, 'stylesheet');
  assert.equal(link.href, url('../fonts.css').href);
  assert.ok(existsSync(new URL(link.href)));

  const warn = console.warn;
  const logs = [];
  console.warn = (...args) => logs.push(args.join(' '));
  try { assert.doesNotThrow(() => link.handlers.error({ type: 'error' })); } finally { console.warn = warn; }
  assert.equal(logs.length, 1);
  assert.doesNotThrow(() => loadOptionalFonts(undefined));
});

test('index.js nạp phông lúc dựng bảng, không chờ kết quả', () => {
  const source = read('../index.js');
  assert.match(source, /import \{ loadOptionalFonts \} from '\.\/scripts\/optional_fonts\.js';/);
  const body = /async function ensureModal\(ctx\) \{[\s\S]*?\n\}\n/.exec(source)?.[0] || '';
  assert.match(body, /\n {2}loadOptionalFonts\(\);\n/);
  assert.doesNotMatch(source, /await loadOptionalFonts/);
});
