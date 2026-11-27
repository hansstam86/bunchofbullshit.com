// Auto-moderation: returns a reason string if the text must be held for review, else null.
// Philosophy: hold, don't delete. The assistant (or Hans) looks at the queue daily.

const SLURS = [
  // kept deliberately short + obfuscation-tolerant; the human/assistant review catches the rest
  /\bn[i1!]gg+(er|a)s?\b/i, /\bf[a@]gg?[o0]ts?\b/i, /\bk[i1]ke\b/i, /\bch[i1]nks?\b/i, /\btr[a@]nn(y|ies)\b/i,
  /\bsp[i1]cs?\b/i, /\bretard(ed|s)?\b/i, /\bwetbacks?\b/i, /\bgas the\b/i, /\bkill (all|every) (jews|muslims|blacks|gays|immigrants|women|men)\b/i,
];
const SEXUAL = [
  /\b(porn|porno|xxx|nsfw|onlyfans|nudes?|blowjob|handjob|cumshot|hentai|fetish|escort(s| service)?)\b/i,
  /\b(sex(ual)? (video|chat|tape)|dick pic|cock|pussy|tits)\b/i,
];
const DOXX = [
  /(?<![\d.])(\+|00)\d{1,3}[\s().-]*\d{2,4}[\s().-]*\d{3,4}[\s.-]*\d{2,5}(?![\d])/,         // intl phone
  /(?<!\d)0\d{2,4}[\s/-]\d{5,9}(?!\d)/,                                                      // local phone
  /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/,                                           // email
  /\b\d{1,4}\s?[a-z]?\s+[A-Za-zÄÖÜäöüß.\- ]{3,30}\s(street|st\.|road|rd\.|avenue|ave\.|lane|drive|blvd)\b/i, // US/UK street address
  /\b[A-ZÄÖÜ][a-zäöüß]+(straße|strasse|str\.|weg|allee|platz|gasse)\s+\d{1,4}[a-z]?\b/i,      // German address
  /\b\d{5}\s+[A-ZÄÖÜ][a-zäöüß]{3,}\b/,                                                       // postcode + town
  /\b(home address|lives at|his address|her address|their address|doxx?(ed|ing)?)\b/i,
  /\b\d{3}-\d{2}-\d{4}\b/,                                                                    // SSN-like
  /\b(?:\d[ -]?){13,19}\b/,                                                                   // card-number-like
];
const SPAM = [
  /\b(crypto|bitcoin|forex|casino|viagra|cialis|loan|betting|airdrop|giveaway|whatsapp me|dm me for|click here|buy now|limited offer|seo services|backlinks?)\b/i,
  /(.)\1{14,}/,                                      // aaaaaaaaaaaaaaa
  /(\b\w+\b)(\s+\1){6,}/i,                           // word word word word...
];
const BAD_HOSTS = /(bit\.ly|tinyurl|t\.co|goo\.gl|is\.gd|cutt\.ly|rb\.gy|shorturl|ow\.ly|buff\.ly|t\.me|discord\.gg|wa\.me|\.(ru|tk|ml|ga|cf|gq|top|xyz|click|zip|mov|su)(\/|$|:))/i;

export function extractLinks(text) {
  return text.match(/https?:\/\/[^\s<>"')\]]+/gi) || [];
}

export function checkText(text, { maxLinks = 2 } = {}) {
  if (!text) return null;
  const t = text.normalize('NFKC');
  for (const r of SLURS) if (r.test(t)) return 'blocklist: slur/hate';
  for (const r of SEXUAL) if (r.test(t)) return 'blocklist: sexual content';
  for (const r of DOXX) if (r.test(t)) return 'blocklist: personal data (phone/email/address/card)';
  for (const r of SPAM) if (r.test(t)) return 'blocklist: spam pattern';
  const links = extractLinks(t);
  if (links.length > maxLinks) return `spam: ${links.length} links`;
  for (const l of links) {
    let host = ''; try { host = new URL(l).host; } catch { return 'spam: malformed link'; }
    if (BAD_HOSTS.test(host + '/')) return 'spam: link host ' + host;
    if (/^\d+\.\d+\.\d+\.\d+/.test(host)) return 'spam: IP link';
  }
  return null;
}
