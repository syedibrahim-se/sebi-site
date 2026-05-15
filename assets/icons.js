// Crisp SVG icons (lucide-style) used across the app.
// Use: SCORES_ICONS.svg('zap', 22, 'white')
const ICON_PATHS = {
  zap:        '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  check:      '<path d="M20 6L9 17l-5-5"/>',
  refresh:    '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/>',
  clock:      '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  inbox:      '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
  cpu:        '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  bolt:       '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  shield:     '<path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/>',
  alert:      '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>',
  trending:   '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  pulse:      '<path d="M3 12h4l3-9 4 18 3-9h4"/>',
  brain:      '<path d="M9 3a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5 3 3 0 0 0 2 5v1a3 3 0 0 0 6 0V3z"/><path d="M15 3a3 3 0 0 1 3 3v1a3 3 0 0 1 2 5 3 3 0 0 1-2 5v1a3 3 0 0 1-6 0V3z"/>',
  spark:     '<path d="M12 2l1.8 5.5L19 9.3l-4.5 3.4L16 19l-4-3-4 3 1.5-6.3L5 9.3l5.2-1.8z"/>',
  doc:        '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  globe:      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  chart:      '<path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-7"/>',
  msg:        '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  lock:       '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  users:      '<circle cx="9" cy="8" r="3"/><path d="M2 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/><circle cx="17" cy="8" r="3"/><path d="M22 21v-1a4 4 0 0 0-3-3.87"/>',
  download:   '<path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/>',
};
function svg(name, size = 20, stroke = 'currentColor') {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name] || ''}</svg>`;
}
window.SCORES_ICONS = { svg, paths: ICON_PATHS };
