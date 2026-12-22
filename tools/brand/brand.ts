// Ikona appky „Prapor“: zdrojové SVG pro všechny cíle (Android, iOS, web, favicona) a varianty appky.
// Vlastní kresba v paletě appky, bez symbolů a artworku Games Workshop. Vykreslení do PNG: render.mjs.
import { VARIANT_BRAND } from "../../apps/mobile/variants.ts";

export const INK = "#2A2118";
const PARCHMENT = "#F4ECDC";
const CRIMSON = "#8B1E1E";
const GOLD = "#A07A2C";

/** Prapor ve čtverci 64×64: kopí s hrotem, zlatá příčka, karmínová korouhev s krokví. */
function banner({ pole, cloth, gold, chevron, trim }) {
  const stroke = trim ? ` stroke="${trim}" stroke-width="1.6" stroke-linejoin="round"` : "";
  return (
    (pole ? `<path d="M32 13V60" stroke="${pole}" stroke-width="3.6" stroke-linecap="round"/>` : "") +
    `<path d="M32 2.5L36 11.5H28Z" fill="${gold}"/>` +
    `<path d="M16 13H48" stroke="${gold}" stroke-width="3.2" stroke-linecap="round"/>` +
    `<path d="M18.5 15H45.5V46L32 38.5L18.5 46Z" fill="${cloth}"${stroke}/>` +
    `<path d="M24 23.5L32 29.5L40 23.5" stroke="${chevron}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  );
}

const svg = (viewBox, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>\n`;
const label = (x, y, w, h, text, size) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${INK}"/>` +
  `<text x="${x + w / 2}" y="${y + h * 0.72}" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="${size}" fill="#FFFFFF">${text}</text>`;
const labelSize = (text) => (text.length > 4 ? 6.2 : 8.2);
const colors = (variant) => ({ pole: variant === "development" ? "#EDE3D0" : INK, cloth: CRIMSON, gold: GOLD, chevron: PARCHMENT, trim: GOLD });

/**
 * Android adaptive icon, popředí (průhledné, plátno 108×108). Systém ho ořízne maskou na vnitřních 72
 * a bezpečná zóna je kruh o poloměru 33 uprostřed: prapor i štítek leží uvnitř.
 */
export function androidForeground(variant) {
  const lab = VARIANT_BRAND[variant].label;
  const s = lab ? 0.8 : 0.98;
  const top = lab ? 18 : 54 - 31 * s;
  return svg("0 0 108 108", `<g transform="translate(${54 - 32 * s} ${top}) scale(${s})">${banner(colors(variant))}</g>` + (lab ? label(33, 69.5, 42, 11, lab, labelSize(lab)) : ""));
}

/** Android 13+ „themed icon“: jen silueta (systém ji obarví), krokev vyříznutá, bez štítku. */
export function androidMonochrome() {
  const s = 0.98;
  const body = `<mask id="m"><rect width="108" height="108" fill="#fff"/><g transform="translate(${54 - 32 * s} ${54 - 31 * s}) scale(${s})"><path d="M24 23.5L32 29.5L40 23.5" stroke="#000" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></mask>`;
  return svg("0 0 108 108", `<defs>${body}</defs><g mask="url(#m)"><g transform="translate(${54 - 32 * s} ${54 - 31 * s}) scale(${s})">${banner({ pole: "#000", cloth: "#000", gold: "#000", chevron: "#000" })}</g></g>`);
}

/** Úvodní obrazovka při startu: jen prapor bez pozadí a štítku; barvu pod ním dává VARIANT_BRAND. */
export function splash(variant) {
  return svg("0 0 64 64", banner(colors(variant)));
}

/** iOS a web (celoplošný čtverec bez průhlednosti; rohy zaobluje systém). */
export function fullIcon(variant) {
  const { background, label: lab } = VARIANT_BRAND[variant];
  const s = lab ? 0.74 : 0.9;
  const t = `translate(${32 - 32 * s} ${lab ? 3 : 32 - 31 * s}) scale(${s})`;
  const glow = `<defs><radialGradient id="g" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></radialGradient></defs>`;
  return svg("0 0 64 64", glow + `<rect width="64" height="64" fill="${background}"/><rect width="64" height="64" fill="url(#g)"/><g transform="${t}">${banner(colors(variant))}</g>` + (lab ? label(10, 50, 44, 10, lab, labelSize(lab) * 0.95) : ""));
}

/** Favicona: jen korouhev s příčkou a hrotem, světlá na karmínovém (ve variantách barevném) čtverečku. */
export function favicon(variant) {
  const bg = variant === "production" ? CRIMSON : VARIANT_BRAND[variant].background;
  const art = banner({ cloth: PARCHMENT, gold: "#E9C878", chevron: bg });
  return svg("0 0 64 64", `<rect width="64" height="64" rx="12" fill="${bg}"/><svg x="3" y="3" width="58" height="58" viewBox="8 1 48 48">${art}</svg>`);
}
