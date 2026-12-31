/** Písmena, která Unicode nerozkládá na základní písmeno a znaménko (napříč jazyky). */
const LETTERS: Record<string, string> = {
  ß: "ss", æ: "ae", œ: "oe", ø: "o", ł: "l", đ: "d", ð: "d", þ: "th", ħ: "h", ŧ: "t", ı: "i", ĸ: "k", ŋ: "n",
  ς: "σ", // řecké koncové sigma
  "’": "'", "‘": "'", "ʼ": "'", "‐": "-", "‑": "-", "–": "-",
};
const LETTERS_RE = new RegExp(`[${Object.keys(LETTERS).join("")}]`, "g");

/** Přepisy hlásek dvěma písmeny, jak se píší bez národní klávesnice (německé ä = ae, severské å = aa, ø = oe). */
const DIGRAPHS: Record<string, string> = { ä: "ae", ö: "oe", ü: "ue", å: "aa", ø: "oe" };

// Znaménka vypsaná rozsahy místo \p{M}: písma, kde jsou znaménka samohláskami (např. indická), zůstávají beze změny.
// Latinka, řečtina a azbuka; hebrejské a arabské značky samohlásek.
const MARKS = /[\u0300-\u036f\u1ab0-\u1aff\u1dc0-\u1dff\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u064b-\u065f\u0670]/g;

/** Text pro porovnávání při hledání: malá písmena bez diakritiky, sjednocené mezery, apostrofy a pomlčky. */
export const searchKey = (s: string): string =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(MARKS, "")
    .replace(LETTERS_RE, (c) => LETTERS[c]!)
    .replace(/\s+/g, " ");

const digraphKey = (s: string): string => searchKey(s.toLowerCase().normalize("NFC").replace(/[äöüåø]/g, (c) => DIGRAPHS[c]!));

/**
 * Hledání podle části textu bez ohledu na velikost písmen a diakritiku v libovolném jazyce
 * ("cisa" i "císa" najde Císařství, "konig" i "koenig" najde König).
 * Vrací funkci, která projde, když aspoň jeden z textů obsahuje dotaz. Prázdný dotaz projde vždy.
 */
export function searchMatcher(query: string): (...texts: (string | undefined)[]) => boolean {
  const q = searchKey(query).trim();
  const qd = digraphKey(query).trim();
  return (...texts) => !q || texts.some((s) => s !== undefined && (searchKey(s).includes(q) || digraphKey(s).includes(qd)));
}
