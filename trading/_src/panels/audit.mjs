// Glyphs are shared by the twelve small buttons; app/play/audit.js picks one per call.
const glyph = {
  won: '<path d="M4 12.5l5.5 6L20 6"/>',
  lost: '<path d="M6 6l12 12M18 6L6 18"/>',
  edited: '<path d="M4.5 19.5l1-4.5L16 4.5l3.5 3.5L9 18.5zM13.5 7l3.5 3.5"/>',
  nostop: '<path d="M8.5 3.5h7l5 5v7l-5 5h-7l-5-5v-7zM6 6l12 12"/>',
  late: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2.5"/>',
};
const defs = Object.entries(glyph).map(([k, d]) => `<symbol id="au-${k}" viewBox="0 0 24 24">${d}</symbol>`).join("");
const call = (_, i) => `<button type="button" data-call="${i}" aria-label="Call ${i + 1}"><svg aria-hidden="true"><use href="#au-won"/></svg></button>`;
export default `<svg class="defs" aria-hidden="true">${defs}</svg><output class="big"><b data-count>9 of 12</b><span class="side"><span data-word>won, as posted.</span><span class="eg">Example channel</span></span></output><div class="calls fine" role="toolbar" aria-label="The twelve calls">${Array.from({ length: 12 }, call).join("")}</div><div class="run"><button type="button" data-all>Check them all</button><output data-finding>Lift one. Look underneath.</output></div>`;
