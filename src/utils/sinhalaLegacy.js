// The supplied font (THARU DIGITAL RUSIRU) is a legacy "FM-style" Sinhala font:
// it draws Sinhala glyphs on ordinary Latin keys instead of Unicode Sinhala code points.
// This helper converts Unicode Sinhala text into the key sequence the font expects.
// It covers common letters and vowel signs. Conjuncts (yansaya, rakaransaya) and any
// character not listed return null, so the caller can fall back to a Unicode font.

const CONS = {
  ක: 'l', ඛ: 'L', ග: '.', ඝ: '>', ච: 'p', ඡ: 'P', ජ: 'c', ට: 'g', ඨ: 'G',
  ඩ: 'v', ඪ: 'V', ණ: 'K', ත: ';', ථ: ':', ද: 'o', ධ: 'O', න: 'k', ප: 'm',
  ඵ: 'M', බ: 'n', භ: 'N', ම: 'u', ඹ: 'U', ය: 'h', ර: 'r', ල: ',', ව: 'j',
  ශ: 'Y', ෂ: 'I', ස: 'i', හ: 'y', ළ: '<', ෆ: '*',
};

const VOWELS = { අ: 'w', ආ: 'wd', ඇ: 'we', ඉ: 'b', ඊ: 'B', උ: 'W', එ: 't', ඔ: 'T' };

// Signs written after the consonant
const POST = { 'ා': 'd', 'ැ': 'e', 'ෑ': 'E', 'ි': 's', 'ී': 'S', 'ු': 'q', 'ූ': 'Q', 'ෘ': 'D', '්': 'a' };

// Signs drawn around the consonant: [before, after]
const AROUND = { 'ෙ': ['f', ''], 'ේ': ['f', 'a'], 'ො': ['f', 'd'], 'ෝ': ['f', 'da'], 'ෛ': ['ff', ''] };

const MARKS = { 'ං': 'x', 'ඃ': 'H' };

export function toLegacy(text) {
  const chars = [...text];
  let out = '';
  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    if (ch === ' ' || /[0-9]/.test(ch)) {
      out += ch;
      continue;
    }
    if (VOWELS[ch]) {
      out += VOWELS[ch];
    } else if (CONS[ch]) {
      let before = '';
      let after = '';
      const next = chars[i + 1];
      if (next === '\u200D') return null;
      if (AROUND[next]) {
        [before, after] = AROUND[next];
        i += 1;
      } else if (POST[next]) {
        after = POST[next];
        i += 1;
      }
      out += before + CONS[ch] + after;
    } else {
      return null;
    }
    if (MARKS[chars[i + 1]]) {
      out += MARKS[chars[i + 1]];
      i += 1;
    }
  }
  return out;
}
