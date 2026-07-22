// Small hand-built SVG glyphs. These are stylised look-alikes (shape + color
// language) of each service's real icon, not copied brand assets — kept
// deliberately simple so the page stays dependency-free and fast.

const ICON_SVGS = {
  diamond: `<svg viewBox="0 0 24 24"><polygon points="12,2 21,9 12,22 3,9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><polygon points="12,2 21,9 3,9" fill="currentColor" opacity="0.35"/></svg>`,

  "diamond-outline": `<svg viewBox="0 0 24 24"><polygon points="12,2 21,9 12,22 3,9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,

  walletcard: `<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 10h18" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="14.2" r="1.3" fill="currentColor"/></svg>`,

  chartmark: `<svg viewBox="0 0 24 24"><path d="M4 17l5-6 4 3 7-9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="5" r="1.6" fill="currentColor"/></svg>`,

  "bolt-zigzag": `<svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="currentColor"/></svg>`,

  bolt: `<svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="currentColor"/></svg>`,

  swirl: `<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18 7 7 0 01-2-13.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="12" r="2.3" fill="currentColor"/></svg>`,

  "mountain-m": `<svg viewBox="0 0 24 24"><path d="M3 18l5-10 4 6 3-5 6 9z" fill="currentColor"/></svg>`,

  "duo-drop": `<svg viewBox="0 0 24 24"><path d="M12 3c3.5 4 6 7 6 10.5A6 6 0 016 13.5C6 10 8.5 7 12 3z" fill="currentColor" opacity="0.9"/></svg>`,

  "layers-e": `<svg viewBox="0 0 24 24"><path d="M12 2L3 7l9 5 9-5-9-5z" fill="currentColor" opacity="0.9"/><path d="M3 12l9 5 9-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 17l9 5 9-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,

  blob: `<svg viewBox="0 0 24 24"><path d="M12 3c4 0 8 2.5 8 7s-3 9-8 9-8-4-8-9 4-7 8-7z" fill="currentColor" opacity="0.85"/></svg>`,

  cube3d: `<svg viewBox="0 0 24 24"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><polygon points="12,2 21,7 12,12 3,7" fill="currentColor" opacity="0.35"/><line x1="12" y1="12" x2="12" y2="22" stroke="currentColor" stroke-width="1.5"/></svg>`,

  "diamond-sword": `<svg viewBox="0 0 24 24"><polygon points="12,2 21,9 12,22 3,9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><line x1="7" y1="16" x2="17" y2="8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,

  chartline: `<svg viewBox="0 0 24 24"><path d="M3 15l5-5 4 3 8-9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 19h18" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,

  "shield-diamond": `<svg viewBox="0 0 24 24"><path d="M12 2l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V5l7-3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><polygon points="12,8 15,11 12,16 9,11" fill="currentColor" opacity="0.8"/></svg>`,

  husky: `<svg viewBox="0 0 24 24"><path d="M6 9l-2-4 4 1.5L12 4l4 2.5 4-1.5-2 4" fill="currentColor" opacity="0.9"/><path d="M6 9c0 5 2.5 9 6 9s6-4 6-9-2.5-4-6-4-6-1-6 4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="9.5" cy="11" r="1" fill="currentColor"/><circle cx="14.5" cy="11" r="1" fill="currentColor"/></svg>`,

  ring: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>`,

  dogface: `<svg viewBox="0 0 24 24"><ellipse cx="12" cy="13" rx="7" ry="6.5" fill="currentColor" opacity="0.9"/><path d="M6 8L3 4M18 8l3-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="9.3" cy="12.5" r="1.1" fill="#fff"/><circle cx="14.7" cy="12.5" r="1.1" fill="#fff"/></svg>`,

  telegram: `<svg viewBox="0 0 24 24"><path d="M21 4L2.5 11.5l6 2 1.7 5.7L14 15l4.8 3.6L21 4z" fill="currentColor"/><path d="M8.5 13.5L18 7l-8 7.5" fill="none" stroke="#1B2A3D" stroke-width="0.9"/></svg>`,

  "telegram-at": `<svg viewBox="0 0 24 24"><path d="M21 4L2.5 11.5l6 2 1.7 5.7L14 15l4.8 3.6L21 4z" fill="currentColor"/></svg>`,

  "chat-build": `<svg viewBox="0 0 24 24"><path d="M4 5h16v10H9l-4 4V5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 9h8M8 12h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,

  nodes: `<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.2" fill="currentColor"/><circle cx="18" cy="6" r="2.2" fill="currentColor"/><circle cx="12" cy="13" r="2.2" fill="currentColor"/><circle cx="12" cy="20" r="2.2" fill="currentColor"/><path d="M7.6 7.4L10.6 11.6M16.4 7.4L13.4 11.6M12 15.2V17.8" stroke="currentColor" stroke-width="1.4"/></svg>`,

  "arrow-out": `<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  radar: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.5"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.7"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>`,

  gear: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 3v2.4M12 18.6V21M21 12h-2.4M5.4 12H3M18.1 5.9l-1.7 1.7M7.6 16.4l-1.7 1.7M18.1 18.1l-1.7-1.7M7.6 7.6L5.9 5.9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,

  "layers-stack": `<svg viewBox="0 0 24 24"><path d="M12 2L3 7l9 5 9-5-9-5z" fill="currentColor" opacity="0.9"/><path d="M3 12l9 5 9-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 17l9 5 9-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,

  "block-stack": `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="4.5" rx="1" fill="currentColor" opacity="0.9"/><rect x="4" y="10" width="16" height="4.5" rx="1" fill="currentColor" opacity="0.65"/><rect x="4" y="16" width="16" height="4.5" rx="1" fill="currentColor" opacity="0.4"/></svg>`,

  "arrows-updown": `<svg viewBox="0 0 24 24"><path d="M7 3v14M7 17l-3-3M7 17l3-3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 21V7M17 7l-3 3M17 7l3 3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

function iconMarkup(key){
  return ICON_SVGS[key] || `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
}
