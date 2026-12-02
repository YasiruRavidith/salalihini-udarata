import { toLegacy } from '../utils/sinhalaLegacy.js';

// Renders Sinhala in the supplied THARU DIGITAL RUSIRU font.
// Screen readers get the real Unicode text; sighted users get the legacy-encoded glyphs.
// If the text uses something the converter does not cover, a Unicode Sinhala font is used.
export default function Sinhala({ text, as: Tag = 'span', className = '' }) {
  const legacy = toLegacy(text);
  if (legacy === null) {
    return (
      <Tag className={`si-fallback ${className}`} lang="si">
        {text}
      </Tag>
    );
  }
  return (
    <Tag className={className}>
      <span className="si-art" aria-hidden="true">
        {legacy}
      </span>
      <span className="sr-only" lang="si">
        {text}
      </span>
    </Tag>
  );
}
