import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sanitizeWorldbookEntryDisplayName, worldbookSelectionMatches, normalizeWorldbookMode } from '../scripts/state.js';

// Trang loại trừ mục sách thế giới: một lần chạm phải đổi dấu chọn đúng một lần
const source = readFileSync(new URL('../index.js', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const take = (pattern) => {
  const found = pattern.exec(source);
  assert.ok(found, String(pattern));
  return found[0];
};
const fn = (name) => take(new RegExp(`(?:async )?function ${name}\\([\\s\\S]*?\\n\\}\\n`));

/** DOM tối thiểu: đủ cho danh sách, nhãn và ô đánh dấu */
class FakeNode {
  constructor(tag) { Object.assign(this, { tag, children: [], style: {}, handlers: {}, value: '', checked: false, textContent: '' }); }
  set innerHTML(_) { this.children = []; }
  appendChild(node) { this.children.push(node); return node; }
  addEventListener(type, handler) { (this.handlers[type] ??= []).push(handler); }
  querySelectorAll() { return this.children.flatMap((row) => row.children.filter((node) => node.type === 'checkbox')); }
  fire(type, init = {}) {
    const event = { type, target: this, prevented: false, preventDefault() { this.prevented = true; }, stopPropagation() {}, ...init };
    const done = (this.handlers[type] || []).map((handler) => handler(event));
    return { event, done: Promise.all(done) };
  }
}

function openPage(entries, settings) {
  const nodes = {};
  for (const id of ['bs-bt-worldbook-entry-list', 'bs-bt-worldbook-filter-input', 'bs-bt-global-worldbook-filter-input', 'bs-bt-tracker-worldbook-mode']) nodes[id] = new FakeNode('div');
  const document = { getElementById: (id) => nodes[id] || null, querySelector: () => null, createElement: (tag) => new FakeNode(tag) };
  const code = [
    'let latestWorldbookEntries = []; let latestGlobalWorldbookEntries = []; const worldbookEntrySearch = ""; const globalWorldbookEntrySearch = "";',
    /const worldbookListRows = .*\n/.exec(source)?.[0] || '',
    ...['parseWorldbookExcludeNamesInput', 'normalizeWorldbookNameList', 'getWorldbookFilterInputNames', 'getGlobalWorldbookFilterInputNames', 'formatGlobalWorldbookSelectionName', 'syncWorldbookFilterInput',
      'saveWorldbookExcludeNamesFromList', 'saveWorldbookIncludeNamesFromList', 'applyWorldbookFilterSelection', 'renderWorldbookEntryList', 'clearCurrentWorldbookExcludeSelections'].map(fn),
    take(/ {2}document\.getElementById\('bs-bt-tracker-worldbook-mode'\)\?\.addEventListener\('change'[\s\S]*?\n {2}\}\);\n/),
    'return { applyWorldbookFilterSelection, clearCurrentWorldbookExcludeSelections };',
  ].join('\n');
  const readSettingsFromForm = () => {
    settings.trackerWorldbookMode = normalizeWorldbookMode(nodes['bs-bt-tracker-worldbook-mode'].value);
    settings[settings.trackerWorldbookMode === 'allowlist_all' ? 'trackerWorldbookIncludeNames' : 'trackerWorldbookExcludeNames'] = nodes['bs-bt-worldbook-filter-input'].value;
  };
  const noop = () => {};
  const deps = { ctx: {}, document, getSettings: () => settings, sanitizeWorldbookEntryDisplayName, worldbookSelectionMatches, normalizeWorldbookMode, saveSettings: noop, updateMainFlowPrompt: noop, resetPoller: noop, trackerDeps: {},
    readSettingsFromForm, refreshWorldbookFilterPage: async () => page.applyWorldbookFilterSelection({}, entries), inspectCurrentCharacterWorldbook: async () => ({ foundEntries: entries }) };
  const page = new Function(...Object.keys(deps), code)(...Object.values(deps));
  page.applyWorldbookFilterSelection({}, entries);
  const list = nodes['bs-bt-worldbook-entry-list'];
  const boxes = () => list.querySelectorAll();
  return {
    page, nodes, checked: () => boxes().map((box) => box.checked),
    /** Một lần chạm: pointerup, rồi click ở cùng vị trí (hàng có thể đã được dựng lại); không bị chặn thì ô đánh dấu tự đổi và báo change */
    tap(index) {
      list.children[index].fire('pointerup', { pointerType: 'touch' });
      const { event } = list.children[index].fire('click', { pointerType: 'touch' });
      if (event.prevented) return;
      const box = boxes()[index];
      box.checked = !box.checked;
      box.fire('change');
    },
  };
}

const ENTRIES = [{ name: 'Hayakawa Rin', source: 'primary' }, { name: 'Tủ đồ', bookName: 'Sách phụ', source: 'additional' }];
const settingsWith = (extra = {}) => ({ trackerWorldbookMode: 'mainflow', trackerWorldbookExcludeNames: '', trackerWorldbookIncludeNames: '', ...extra });

test('chạm một lần thì chọn, chạm lần nữa thì bỏ chọn', () => {
  const settings = settingsWith();
  const view = openPage(ENTRIES, settings);
  view.tap(0);
  assert.deepEqual(view.checked(), [true, false]);
  assert.equal(settings.trackerWorldbookExcludeNames, 'Hayakawa Rin');
  view.tap(1);
  assert.equal(settings.trackerWorldbookExcludeNames, 'Hayakawa Rin\nSách phụ :: Tủ đồ');
  view.tap(0);
  assert.deepEqual(view.checked(), [false, true]);
  assert.equal(settings.trackerWorldbookExcludeNames, 'Sách phụ :: Tủ đồ');
});

test('làm mới trang mà mục không đổi thì giữ nguyên hàng, chỉ cập nhật dấu chọn', () => {
  const settings = settingsWith();
  const view = openPage(ENTRIES, settings);
  const [row] = view.nodes['bs-bt-worldbook-entry-list'].children;
  settings.trackerWorldbookExcludeNames = 'Hayakawa Rin';
  view.page.applyWorldbookFilterSelection({}, ENTRIES);
  assert.equal(view.nodes['bs-bt-worldbook-entry-list'].children[0], row);
  assert.deepEqual(view.checked(), [true, false]);
});

test('nút xóa trắng gỡ cả mục của sách đính kèm, giữ mục của nhân vật khác', async () => {
  const settings = settingsWith({ trackerWorldbookExcludeNames: 'Hayakawa Rin\nSách phụ :: Tủ đồ\nNhân vật khác' });
  await openPage(ENTRIES, settings).page.clearCurrentWorldbookExcludeSelections({});
  assert.equal(settings.trackerWorldbookExcludeNames, 'Nhân vật khác');
});

test('đổi chế độ truyền tải không chép danh sách loại trừ sang danh sách tham khảo', async () => {
  const settings = settingsWith({ trackerWorldbookExcludeNames: 'Hayakawa Rin', trackerWorldbookIncludeNames: 'Sách phụ :: Tủ đồ' });
  const view = openPage(ENTRIES, settings);
  const select = view.nodes['bs-bt-tracker-worldbook-mode'];
  view.nodes['bs-bt-worldbook-filter-input'].value = 'Hayakawa Rin';
  for (const mode of ['allowlist_all', 'mainflow']) {
    select.value = mode;
    await select.fire('change').done;
    assert.equal(settings.trackerWorldbookMode, mode);
    assert.equal(settings.trackerWorldbookExcludeNames, 'Hayakawa Rin');
    assert.equal(settings.trackerWorldbookIncludeNames, 'Sách phụ :: Tủ đồ');
  }
});
