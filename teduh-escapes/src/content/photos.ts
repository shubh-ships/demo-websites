/** Photos from Unsplash (free commercial licence). id = the part after "photo-" in the image address. */
export type Photo = { id: string; tone: string; focus?: string };

const p = (id: string, tone: string, focus?: string): Photo => ({ id, tone, focus });

export const photos = {
  hero: p("1759372945658-1e9f56e751bd", "#2b2a22", "50% 55%"),
  forestPool: p("1668957065301-bc8cc8691c5f", "#1b1e14", "50% 75%"),
  intro: p("1675657144361-98ae33e6b6f9", "#404520"),
  courtyard: p("1692736933760-8a8a9b8c1b6f", "#c4a98e"),
  gardenBed: p("1651108066208-c5ee56cdffc7", "#ddbcad"),
  gardenBath: p("1752769041878-f24e37fd6aea", "#c0c8bd"),
  forest: p("1638356435991-4c79b00ebef3", "#3f3638"),
  forestBed: p("1774280954999-9758f11f3d41", "#563c2f"),
  stoneBath: p("1781795035627-fa93f2863bba", "#d8cfc6"),
  cliffLiving: p("1759472077408-a4cdfd4ff3dd", "#70736c"),
  cliffBed: p("1613553474179-e1eda3ea5734", "#8e8f8a"),
  cliffTerrace: p("1790276319085-f29666cd008c", "#b5aca5"),
  house: p("1759389964108-1940ff61db0e", "#958d76"),
  houseBed: p("1612231393559-9414dc467ef7", "#cfbbbc"),
  houseDining: p("1790276319469-e495208bfd45", "#498085"),
  deck: p("1675657144410-0f601cf4edbd", "#6f5b4a"),
  pool: p("1551918120-9739cb430c6d", "#b1adaa"),
  sunsetTable: p("1639244132045-94c307ff4bfc", "#745759"),
  dance: p("1741272689174-f7f03b09a0ab", "#572e1a"),
  offerings: p("1565970141239-7836886ade57", "#726c65"),
  terraces: p("1558005530-a7958896ec60", "#828162"),
  plate: p("1676471926534-d5c9771909fa", "#b8a79d"),
  plating: p("1621494268492-d01b98eba7e4", "#c1a37d"),
  breakfast: p("1756115374220-c43b04be3a53", "#8aacb5"),
  arch: p("1720161263981-84281892ee4b", "#c7c4bf"),
  garden: p("1651108066220-f61c22fc281f", "#637461"),
  doors: p("1651108066162-40a78ed6bedb", "#8b6040"),
  linen: p("1643867144950-a2af9f6d5dc8", "#c3bfb4"),
  cliff: p("1664571024242-0a17afe28c92", "#959595"),
  shadowBath: p("1668276489831-7e0dd93b78b3", "#8a8178"),
} satisfies Record<string, Photo>;
