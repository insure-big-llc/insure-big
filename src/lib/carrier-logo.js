/**
 * Logo sizing shared by the carrier directory and the logo row. Mirrors CarrierStrip.astro:
 * tall and wide marks get a smaller height than square shields, so a row of logos reads as one
 * line of equal visual weight. A carrier with no logo file falls back to a text tile.
 */
const TALL_WORDMARKS = new Set([
  'farmers', 'bristol-west', 'safeco', 'travelers', 'national-general',
  'allstate', 'liberty-mutual', 'nationwide', 'the-hartford', 'cna',
  'guideone', 'homeowners-of-america', 'aegis', 'american-modern',
]);

export const logoClass = (slug) =>
  TALL_WORDMARKS.has(slug)
    ? 'h-9 aspect-[5/2] max-w-full object-contain'
    : 'h-11 aspect-[5/2] max-w-full object-contain';
