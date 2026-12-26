/** Photos from Unsplash (free commercial licence). id = the part after "photo-" in the image address. */
export type Photo = { id: string; tone: string; focus?: string };

const p = (id: string, tone: string, focus?: string): Photo => ({ id, tone, focus });

export const photos = {
  hero: p("1577717903315-1691ae25ab3f", "#016d65", "55% 60%"),
  terraces: p("1558005530-a7958896ec60", "#828162"),
  palace: p("1643346173514-74a489cedccf", "#866f5f"),
  gate: p("1772817522082-2423016a5b91", "#94602e"),
  swing: p("1559637377-eabfd1b283bc", "#628368"),
  aerial: p("1711948699135-779c6ba1f805", "#625d73"),
  pura: p("1604842937136-1648761a6256", "#a0673c", "50% 60%"),
  kecak: p("1720518816836-e351848c5357", "#5f1e0c", "50% 65%"),
  bougain: p("1598751240191-fbe4a9a30e02", "#aad7dd"),
  kelingking: p("1761154919797-c0fc58e464df", "#857b3e"),
  broken: p("1604500693431-647f9e76dafc", "#047f87"),
  manta: p("1623468020653-b0682380e56b", "#00a6df"),
  aboveClouds: p("1691505496303-4554525e70f0", "#bfdae3"),
  batur: p("1712078953326-346a472bddb0", "#2d2731"),
  lake: p("1711609110590-5ad5c4599e56", "#1d1f12"),
  surfer: p("1567491764093-be7719ad441d", "#44312a", "50% 55%"),
  beachclub: p("1546484458-6904289cd4f0", "#947280"),
  scooters: p("1578724859357-7cbb8670ccdc", "#605b58"),
  lineup: p("1527731149372-fae504a1185f", "#1c7875"),
  waterfall: p("1618903919311-2ffdcf85aac5", "#8d8d8d"),
  market: p("1544486383-5a7dd6a60932", "#9d7a67"),
  scooter: p("1712213248719-aade0e02a591", "#6d6a47"),
  boat: p("1641524678718-166e36f52c60", "#986851"),
  palms: p("1543854474-1894d5ad1360", "#70674a"),
  wave: p("1564221549673-b43c122d1c29", "#d9bc9d"),
  procession: p("1542897643-8158da5b4607", "#9b6f52"),
  diamond: p("1651157630480-f77cc6a73afe", "#368282"),
} satisfies Record<string, Photo>;
