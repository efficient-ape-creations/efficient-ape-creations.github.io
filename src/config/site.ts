export const SITE = {
  name: 'Efficient Ape Creations',
  shortName: 'EAC',
  tagline: 'Lightweight, low-latency VST3 plugins for Ableton Live.',
  description:
    'Lightweight, low-latency native VST3 audio effects, instruments, and MIDI tools for Ableton Live — no Max for Live required. Built in Rust with full GPLv3 source included.',
  githubOrgUrl: 'https://github.com/efficient-ape-creations',
  noMaxRepoUrl: 'https://github.com/efficient-ape-creations/no-max',
  // Set to true once the Gumroad store exists at gumroadStoreUrl. While false,
  // every store link is hidden, so visitors never reach a dead page.
  storeOpen: false,
  gumroadStoreUrl: 'https://efficientapecreations.gumroad.com/',
  kofiUrl: 'https://ko-fi.com/efficientapecreations',
  compatibilityShort:
    'Works in every edition of Ableton Live from 10.1 on, including Intro and Lite. No Max for Live needed.',
  compatibilityFull:
    'Works in every edition of Ableton Live from 10.1 on, including Intro and Lite. No Max for Live needed. Windows 64-bit only (CPU from ~2013 or newer with AVX2). VST3.',
  trademarkNotice:
    'Not affiliated with or endorsed by Ableton or Cycling \'74. Ableton and Live are trademarks of Ableton AG; Max for Live is a trademark of Ableton and Cycling \'74. VST is a trademark of Steinberg Media Technologies GmbH.',
} as const;

export function isIndividualGumroadProduct(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.hostname.endsWith('gumroad.com') &&
      parsed.pathname.startsWith('/l/') &&
      parsed.pathname.length > 3
    );
  } catch {
    return false;
  }
}
