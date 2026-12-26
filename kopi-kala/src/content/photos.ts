/** Photos from Unsplash (free commercial licence). id = the part after "photo-" in the image address. */
export type Photo = { id: string; tone: string; focus?: string };

const p = (id: string, tone: string, focus?: string): Photo => ({ id, tone, focus });

export const photos = {
  hero: p("1655740005902-2436216b82b8", "#250c00", "70% 50%"),
  spread: p("1539755530862-00f623c00f52", "#c87646"),
  table: p("1680169590313-9a14f3cd8148", "#8a5a36"),
  sate: p("1696385793104-745d4dd65c5a", "#ceb1a1"),
  tempe: p("1716801564904-5605f562b664", "#fa9f4e", "60% 50%"),
  tahu: p("1644143452702-e883f31d7476", "#f3c490"),
  martabak: p("1543392883-914cfa6f9ed4", "#381900"),
  nasgor: p("1680674814945-7945d913319c", "#9b6a28"),
  rendang: p("1766567461692-32c352d198d4", "#59402a"),
  soto: p("1677029969063-23ecbb98d0af", "#b9af71", "50% 45%"),
  campur: p("1767429013111-494a1e03f70f", "#523a3e"),
  mie: p("1612929633738-8fe44f7ec841", "#ae6d2b"),
  ikan: p("1661939252817-ebb73304f4c7", "#a78061"),
  bebek: p("1765441012353-10fb4701a276", "#984e21"),
  iga: p("1593030668930-8130abedd2b0", "#5a5f29"),
  udang: p("1574656133595-ac4f2d946017", "#65472b", "50% 62%"),
  pisang: p("1762941904142-9d91ca413e66", "#722509"),
  mangga: p("1795696485064-1d3128622064", "#a5a1a2"),
  dadar: p("1762637449801-dfa656b5ca73", "#a4bd69"),
  eskopi: p("1642647391072-6a2416f048e5", "#613216", "50% 65%"),
  v60: p("1759259639356-7c6e74eed1ec", "#7b7d70"),
  jamu: p("1459933083533-46381576caa9", "#d8b978"),
  kopisusu: p("1771736385651-c071580a9d78", "#b79977", "50% 60%"),
  bar: p("1726835498689-b4f6dbcdbdfb", "#2d1e17"),
  hall: p("1531973968078-9bb02785f13d", "#161f1e"),
  corner: p("1602232037779-30b01ac3c457", "#ae906c"),
  booth: p("1583354608715-177553a4035e", "#503627"),
  chef: p("1722152667178-be659e54bffc", "#7e5736"),
  grill: p("1742808838159-1848c1a36209", "#604333"),
  spice: p("1721138569305-bb394cb28029", "#86746a"),
  chilli: p("1728309375543-c5906f8dbf60", "#63271c"),
} satisfies Record<string, Photo>;
