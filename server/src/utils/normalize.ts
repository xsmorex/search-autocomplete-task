const DIACRITIC_REGEX = /[\u0300-\u036f]/g;
const SEPARATOR_REGEX = /[\s,.;:/\\-]+/g;
const EXTRA_CHAR_MAP: Record<string, string> = {
  æ: 'ae',
  Æ: 'ae',
  ø: 'o',
  Ø: 'o',
  å: 'a',
  Å: 'a',
  ä: 'a',
  Ä: 'a',
  ö: 'o',
  Ö: 'o',
  ü: 'u',
  Ü: 'u',
  ß: 'ss',
  ñ: 'n',
  Ñ: 'n',
};

export const normalizeText = (value: string): string => {
  const stripped = value
    .normalize('NFKD')
    .replace(DIACRITIC_REGEX, '')
    .split('')
    .map((char) => EXTRA_CHAR_MAP[char] ?? char)
    .join('');

  return stripped
    .replace(/[^0-9a-zA-Z\s-]/g, '')
    .toLowerCase()
    .trim();
};

export const tokenize = (value: string): string[] =>
  normalizeText(value)
    .split(SEPARATOR_REGEX)
    .filter(Boolean);

