const FONT_LINK_ID = 'bs-bt-optional-fonts';

/**
 * Nạp phông bên ngoài bằng một thẻ <link> riêng. Không đặt @import trong style.css vì SillyTavern coi cả
 * tiện ích là lỗi ("failed to load: [object Event]") khi một @import trong đó không tải được.
 * Phông thiếu thì các chủ đề tự dùng phông dự phòng của máy.
 */
export function loadOptionalFonts(doc = globalThis.document) {
  if (!doc?.head) return null;
  const existing = doc.getElementById(FONT_LINK_ID);
  if (existing) return existing;
  const link = doc.createElement('link');
  link.id = FONT_LINK_ID;
  link.rel = 'stylesheet';
  link.href = new URL('../fonts.css', import.meta.url).href;
  link.addEventListener('error', () => {
    console.warn('[BS BioTracker] Có phông bên ngoài không tải được, dùng phông của máy thay thế.');
  });
  doc.head.appendChild(link);
  return link;
}
