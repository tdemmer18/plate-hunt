// Real-looking plates: each state's current standard passenger plate (as of 2026),
// redrawn in simplified form. Colors, header, slogans and serial format follow the
// real design; the artwork is a stylized hint (mountains, waves, a peach) rather
// than a copy of the state's art. Sources: Wikipedia, "United States license plate
// designs and serial formats" (read Dec 2026) and state DMV announcements.
//
// Fields: bg (CSS background), fg (serial color), nc (header color), name (header
// text), top / bot (small lines above the header / below the serial), ser (sample
// serial; "*" marks the separator graphic), sep (separator graphic), art (scene
// layers "motif:color", joined by "|"), script (header in script), bar (header sits
// on a colored bar), border (rim color), yr (year this design first went out).
const REAL_PLATES = {
  AL: { yr: 2022, bg: "linear-gradient(180deg,#a9d6f0 0%,#e8f5fb 40%,#fff 58%,#fff 72%,#5f9fd1 100%)", fg: "#13284d", nc: "#13284d", name: "ALABAMA", top: "Heart of Dixie", bot: "Alabama.travel", ser: "1A 2B34", art: "waves:#3f7fb8" },
  AK: { yr: 2010, bg: "#f2c230", fg: "#1d3f8f", nc: "#1d3f8f", name: "ALASKA", bot: "The Last Frontier", ser: "ABC*123", sep: "akflag" },
  AZ: { yr: 2008, bg: "linear-gradient(180deg,#f3a35c 0%,#f8cf8f 30%,#f6e7c8 55%,#fff 75%)", fg: "#1e4d2b", nc: "#7a2420", name: "ARIZONA", bot: "Grand Canyon State", ser: "CNB 7FK", art: "mesa:#b5582e|cactus:#2e5f3e" },
  AR: { yr: 2006, bg: "linear-gradient(180deg,#fff 0%,#eef3f8 100%)", fg: "#111", nc: "#1d3f8f", name: "ARKANSAS", bot: "The Natural State", ser: "ABC 12D", art: "diamond:#3c6fb0" },
  CA: { yr: 1993, bg: "#fff", fg: "#1a2a6c", nc: "#c8102e", name: "California", script: true, bot: "dmv.ca.gov", botc: "#c8102e", ser: "123ABC1" },
  CO: { yr: 2000, bg: "linear-gradient(180deg,#fff 40%,#e3e9e4 100%)", fg: "#1f6b3a", nc: "#fff", name: "COLORADO", ser: "ABC-D12", art: "mtntop:#1f6b3a" },
  CT: { yr: 2000, bg: "linear-gradient(180deg,#8fbbe3 0%,#cfe2f3 40%,#fff 75%)", fg: "#13284d", nc: "#13284d", name: "Connecticut", bot: "Constitution State", ser: "AB*12345", sep: "dot" },
  DE: { yr: 1969, bg: "#1b2a55", fg: "#e8c15a", nc: "#e8c15a", name: "DELAWARE", bot: "THE FIRST STATE", ser: "123456" },
  DC: { yr: 2017, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "Washington, DC", bot: "End Taxation without Representation", botc: "#c8102e", ser: "AB*1234", sep: "dcflag" },
  FL: { yr: 2003, bg: "#fff", fg: "#1e5b3a", nc: "#1e5b3a", name: "FLORIDA", bot: "Sunshine State", ser: "ABC*D12", sep: "orange" },
  GA: { yr: 2012, bg: "#fff", fg: "#111", nc: "#111", name: "GEORGIA", bot: "Peach State", ser: "ABC*1234", sep: "peach" },
  HI: { yr: 1991, bg: "#fff", fg: "#111", nc: "#111", name: "HAWAII", bot: "Aloha State", ser: "HBC 123", art: "rainbow" },
  ID: { yr: 2008, bg: "linear-gradient(180deg,#d22b3c 0%,#f2b8c0 18%,#fff 40%)", fg: "#111", nc: "#13284d", name: "IDAHO", top: "Scenic", bot: "Famous Potatoes", ser: "1A 2345U", art: "mtn:#13284d" },
  IL: { yr: 2017, bg: "linear-gradient(180deg,#9cc0e6 0%,#d8e7f5 45%,#fff 80%)", fg: "#9b1b26", nc: "#111", name: "Illinois", bot: "Land of Lincoln", ser: "AB 12345", art: "skyline:#ffffff" },
  IN: { yr: 2017, bg: "linear-gradient(180deg,#d6e8f5 0%,#fff 45%,#eef3e6 100%)", fg: "#1d3f8f", nc: "#1d3f8f", name: "INDIANA", ser: "123ABC", art: "hills:#7fa56a|bridge:#b8452e" },
  IA: { yr: 2018, bg: "linear-gradient(180deg,#4f97d4 0%,#a9d0ee 40%,#eef6fb 62%,#cfe3b0 82%,#6b9a46 100%)", fg: "#111", nc: "#fff", name: "IOWA", bot: "Story", ser: "ABC 123", art: "hills:#5b8f3a|turbine:#ffffff" },
  KS: { yr: 2024, bg: "linear-gradient(180deg,#a9d3ee 0%,#e9f4fb 45%,#fff 60%,#f1d589 100%)", fg: "#2b2b2b", nc: "#2b2b2b", name: "KANSAS", bot: "To The Stars", ser: "123ABC4", border: "#4a4a4a" },
  KY: { yr: 2020, bg: "linear-gradient(180deg,#a9cdec 0%,#e3eff9 55%,#fff 85%)", fg: "#13284d", nc: "#13284d", name: "Kentucky", script: true, ser: "A1B234" },
  LA: { yr: 2025, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "LOUISIANA", bot: "Sportsman's Paradise", ser: "123*ABC", sep: "star250" },
  ME: { yr: 2025, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "MAINE", bot: "Vacationland", ser: "123*ABC", sep: "dot", art: "pine:#1e5b3a" },
  MD: { yr: 2016, bg: "#fff", fg: "#111", nc: "#111", name: "Maryland", script: true, bot: "Maryland Proud", ser: "1AB2345", art: "mdflag" },
  MA: { yr: 1988, bg: "#fff", fg: "#c8102e", nc: "#1d3f8f", name: "Massachusetts", bot: "The Spirit of America", botc: "#1d3f8f", ser: "1ABC 23" },
  MI: { yr: 2013, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "Pure Michigan", bot: "michigan.org", ser: "ABC 1234", art: "wave:#1d3f8f" },
  MN: { yr: 2009, bg: "linear-gradient(180deg,#fff 0%,#fff 55%,#cfe2f0 100%)", fg: "#111", nc: "#1d3f8f", name: "MINNESOTA", top: "Explore Minnesota.com", bot: "10,000 Lakes", ser: "ABC-123", art: "lake:#5a8fc9|pines:#2e6b4a" },
  MS: { yr: 2024, bg: "#fff", fg: "#13284d", nc: "#13284d", name: "MISSISSIPPI", ser: "ABC*123", sep: "magnolia" },
  MO: { yr: 2018, bg: "#fff", fg: "#13284d", nc: "#13284d", name: "MISSOURI", bot: "Show Me State", botc: "#c8102e", ser: "AB1 C2D", art: "mowaves" },
  MT: { yr: 2010, bg: "#1f3a5f", fg: "#fff", nc: "#fff", name: "MONTANA", bot: "Treasure State", ser: "1-AB1234" },
  NE: { yr: 2023, bg: "radial-gradient(ellipse at 50% 60%,#f3e6c6 0%,#fbf6ea 45%,#fff 75%)", fg: "#13284d", nc: "#13284d", name: "NEBRASKA", ser: "1-A1234", art: "rays:#e0c48a" },
  NV: { yr: 2016, bg: "linear-gradient(180deg,#8fc1e8 0%,#cfe6f7 55%,#fff 100%)", fg: "#111", nc: "#13284d", name: "NEVADA", bot: "Home Means Nevada", ser: "432*1A5", sep: "dot", art: "mtn:#7a5aa0|mtn2:#e08a3c" },
  NH: { yr: 1999, bg: "linear-gradient(180deg,#fff 0%,#eef4f0 100%)", fg: "#0f5a35", nc: "#0f5a35", name: "NEW HAMPSHIRE", bot: "Live Free or Die", ser: "123 4567", art: "cliff:#a9c2b2" },
  NJ: { yr: 2014, bg: "linear-gradient(180deg,#f3df7f 0%,#f8edba 45%,#fff 90%)", fg: "#111", nc: "#111", name: "New Jersey", bot: "Garden State", ser: "D12-ABC" },
  NM: { yr: 1989, bg: "#f4cf3c", fg: "#c0262d", nc: "#c0262d", name: "NEW MEXICO", top: "USA", bot: "Land of Enchantment", ser: "123*ABC", sep: "zia", art: "yucca:#2aa198" },
  NY: { yr: 2020, bg: "linear-gradient(180deg,#fff 0%,#fff 62%,#f6d08a 100%)", fg: "#1d3f8f", nc: "#1d3f8f", name: "NEW YORK", bot: "Excelsior", ser: "ABC-1234", art: "skyline:#3d68b0" },
  NC: { yr: 1982, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "NORTH CAROLINA", top: "FIRST IN FLIGHT", topc: "#c8102e", ser: "ABC-1234", art: "flyer:#c9d3e3" },
  ND: { yr: 2016, bg: "linear-gradient(180deg,#8fc0e6 0%,#dbe9f2 40%,#f6cf96 66%,#c99a5e 100%)", fg: "#111", nc: "#13284d", name: "North Dakota", top: "Legendary", bot: "Peace Garden State", ser: "123 ABC", art: "hills:#8a6a3a" },
  OH: { yr: 2021, bg: "linear-gradient(180deg,#f9c86a 0%,#fde3ad 35%,#fff 62%)", fg: "#13284d", nc: "#c8102e", name: "OHIO", bot: "Birthplace of Aviation", ser: "ABC 1234", art: "hills:#8fbf7a" },
  OK: { yr: 2024, bg: "#c8102e", fg: "#fff", nc: "#fff", name: "OKLAHOMA", bot: "Imagine That", ser: "ABC*123", sep: "star" },
  OR: { yr: 1990, bg: "linear-gradient(180deg,#dfeaf1 0%,#fff 70%)", fg: "#13284d", nc: "#13284d", name: "OREGON", ser: "123 ABC", art: "mtn:#b9c7d2|fir:#1d6b46" },
  PA: { yr: 2025, bg: "#fff", fg: "#13284d", nc: "#13284d", name: "PENNSYLVANIA", bot: "Let Freedom Ring", ser: "ABC1234", art: "bell:#e3d6ae" },
  RI: { yr: 2023, bg: "linear-gradient(180deg,#e3f1fa 0%,#bfdcf0 100%)", fg: "#13284d", nc: "#13284d", name: "Rhode Island", bot: "Ocean State", ser: "1AB 234", art: "waves:#2b6fb0|anchor:#13284d" },
  SC: { yr: 2026, bg: "#fff", fg: "#111", nc: "#1b2f63", name: "SOUTH CAROLINA", bot: "Where The Revolutionary War Was Won", ser: "123ABC", art: "scflag" },
  SD: { yr: 2023, bg: "linear-gradient(180deg,#fff 0%,#eef2f6 100%)", fg: "#1d3f8f", nc: "#1d3f8f", name: "South Dakota", bot: "Great Faces. Great Places.", ser: "1A1 234", art: "mtn:#c3cbd4" },
  TN: { yr: 2023, bg: "linear-gradient(180deg,#0f2c63 0%,#2a5aa8 100%)", fg: "#fff", nc: "#fff", name: "TENNESSEE", top: "The Volunteer State", ser: "ABC 1234", art: "tristar" },
  TX: { yr: 2012, bg: "linear-gradient(180deg,#fff 0%,#f2f2f0 100%)", fg: "#111", nc: "#111", name: "TEXAS", bot: "The Lone Star State", ser: "ABC-1234", art: "star:#111" },
  UT: { yr: 2007, bg: "linear-gradient(180deg,#c6dcef 0%,#eef5fb 45%,#fff 70%)", fg: "#13284d", nc: "#13284d", name: "UTAH", top: "Life Elevated", bot: "Greatest Snow on Earth", ser: "A12 3BC", art: "mtn:#9fb8d0" },
  VT: { yr: 1985, bg: "#1e5b3a", fg: "#fff", nc: "#fff", name: "VERMONT", bot: "Green Mountain State", ser: "ABC 123", art: "pine:#ffffff" },
  VA: { yr: 2014, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "Virginia", script: true, bot: "Virginia is for Lovers", ser: "ABC-1234" },
  WA: { yr: 1998, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "Washington", script: true, bot: "Evergreen State", ser: "ABC1234", art: "mtn:#b3cde9" },
  WV: { yr: 2023, bg: "#fff", fg: "#1d3f8f", nc: "#fff", bar: "#13284d", name: "WEST VIRGINIA", bot: "Wild, Wonderful", ser: "1AB 2345" },
  WI: { yr: 2000, bg: "linear-gradient(180deg,#fff 0%,#fff 55%,#dce9f3 100%)", fg: "#111", nc: "#1f3f8f", name: "WISCONSIN", bot: "America's Dairyland", ser: "ABC-1234", art: "lake:#7fb0d8|hills:#9cc28a" },
  WY: { yr: 2024, bg: "linear-gradient(180deg,#1b2f63 0%,#3d4b66 60%,#7a828e 100%)", fg: "#fff", nc: "#fff", name: "WYOMING", bot: "That's WY", ser: "1-1234A", border: "#c8102e", art: "bison:#c7ccd4" },
  // Canada
  ON: { yr: 1973, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "ONTARIO", bot: "Yours to Discover", ser: "ABCD*123", sep: "crown" },
  QC: { yr: 1978, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "QUÉBEC", bot: "Je me souviens", ser: "A12 BCD", art: "fleur:#1d3f8f" },
  NS: { yr: 1989, bg: "#fff", fg: "#1d3f8f", nc: "#c8102e", name: "Nova Scotia", script: true, bot: "Canada's Ocean Playground", ser: "ABC 123", art: "waves:#8fb6dc" },
  NB: { yr: 2008, bg: "#fff", fg: "#1b2f63", nc: "#1b2f63", name: "New Brunswick", bot: "Canada", ser: "ABC-123", art: "waves:#9fc1e0" },
  MB: { yr: 1976, bg: "#fff", fg: "#1f3f8f", nc: "#1f3f8f", name: "MANITOBA", bot: "Friendly Manitoba", ser: "ABC 123" },
  BC: { yr: 1985, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "BRITISH COLUMBIA", bot: "Beautiful British Columbia", ser: "AB1 23C", art: "sun:#f2b632|waves:#1d3f8f" },
  PE: { yr: 2014, bg: "#fff", fg: "#8a1c1c", nc: "#1e5b3a", name: "Prince Edward Island", bot: "Birthplace of Confederation", ser: "123AB", art: "hills:#a8cf8a" },
  SK: { yr: 1999, bg: "linear-gradient(180deg,#fff 0%,#fff 55%,#e8f0dc 100%)", fg: "#1f6b3a", nc: "#1f6b3a", name: "SASKATCHEWAN", bot: "Land of Living Skies", ser: "123 ABC", art: "hills:#e3c25a" },
  AB: { yr: 1983, bg: "#fff", fg: "#c8102e", nc: "#c8102e", name: "ALBERTA", bot: "Wild Rose Country", ser: "ABC-1234" },
  NL: { yr: 1992, bg: "#fff", fg: "#1d3f8f", nc: "#1d3f8f", name: "Newfoundland Labrador", bot: "Canada", botc: "#c8102e", ser: "ABC 123" },
  YT: { yr: 1997, bg: "linear-gradient(180deg,#fff 0%,#fbf0c8 100%)", fg: "#1b2f63", nc: "#1b2f63", name: "YUKON", bot: "The Klondike", ser: "ABC12", art: "sun:#e8b21d|mtn:#e3c270" },
  NT: { yr: 2013, bg: "linear-gradient(180deg,#d9ecf8 0%,#fff 70%)", fg: "#1d3f8f", nc: "#1d3f8f", name: "NWT", bot: "Spectacular", ser: "123456", art: "aurora:#3fb58c" },
  NU: { yr: 2012, bg: "#fff", fg: "#1b2f63", nc: "#1b2f63", name: "NUNAVUT", bot: "Explore Canada's Arctic", ser: "123456", art: "inuksuk:#9aa7b8" },
};

// Scene layers drawn on a 200 x 100 box that fills the plate.
const REAL_ART = {
  mtn: c => `<path d="M0 100V72l28-24 18 14 32-30 24 26 26-18 30 26 18-12 24 14v32z" fill="${c}" opacity=".28"/>`,
  mtn2: c => `<path d="M0 100V84l40-16 30 10 40-20 34 18 30-10 26 14v20z" fill="${c}" opacity=".55"/>`,
  mtntop: c => `<path d="M0 0h200v32l-14-6-16 8-20-10-18 8-20-12-18 10-20-8-18 10-18-8-18 10-20-6z" fill="${c}"/>`,
  hills: c => `<path d="M0 100V80q50-18 100-4t100-6v30z" fill="${c}" opacity=".55"/>`,
  waves: c => `<g fill="none" stroke="${c}" stroke-width="2" opacity=".5"><path d="M0 86q12-6 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0"/><path d="M0 94q12-6 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0"/></g>`,
  wave: c => `<path d="M0 100V96q50-8 100 0t100-1v5z" fill="${c}"/>`,
  mowaves: () => `<path d="M0 0h200v6q-50 8-100 0T0 6z" fill="#c8102e"/><path d="M0 100V92q50-10 100 0t100 0v8z" fill="#13284d"/><path d="M0 92q50-10 100 0t100 0" stroke="#c8102e" stroke-width="2" fill="none"/>`,
  lake: c => `<ellipse cx="100" cy="100" rx="120" ry="14" fill="${c}" opacity=".5"/>`,
  pines: c => `<g fill="${c}" opacity=".6"><path d="M8 92l7-20 7 20z"/><path d="M180 92l7-22 7 22z"/></g>`,
  skyline: c => `<g fill="${c}" opacity=".3" transform="translate(0 50) scale(1 .5)"><path d="M30 100V84h8v-6h6v22zM48 100V76h10v24zM62 100V80h5V66h4v14h5v20zM80 100V82h9v18zM110 100V78h10v22zM124 100V70h7v-6h3v6h7v36zM146 100V84h12v16zM162 100V80h8v20z"/></g>`,
  star: c => `<path d="M22 14l3.2 9.6h10.1l-8.2 6 3.1 9.6-8.2-5.9-8.2 5.9 3.1-9.6-8.2-6h10.1z" fill="${c}"/>`,
  pine: c => `<path d="M16 28l9 0-7-8 5 0-7-9-7 9 5 0-7 8 9 0v5h2z" fill="${c}" transform="translate(-2 4) scale(1.15)"/><path d="M30 12l1.2 3 3 .2-2.4 2 .8 3-2.6-1.7-2.6 1.7.8-3-2.4-2 3-.2z" fill="${c}"/>`,
  fir: c => `<path d="M100 26l16 26h-8l14 22h-10l12 18H86l12-18H88l14-22h-8z" fill="${c}" opacity=".35"/>`,
  rainbow: () => `<g fill="none" stroke-width="3" opacity=".8"><path d="M58 40a42 30 0 0 1 84 0" stroke="#e23b3b"/><path d="M62 40a38 26 0 0 1 76 0" stroke="#f29a2e"/><path d="M66 40a34 22 0 0 1 68 0" stroke="#f2d22e"/><path d="M70 40a30 18 0 0 1 60 0" stroke="#3fa34d"/><path d="M74 40a26 14 0 0 1 52 0" stroke="#2f6fd0"/></g>`,
  bell: c => `<path opacity=".55" d="M100 30c-14 0-18 12-18 28 0 10-6 16-8 20h52c-2-4-8-10-8-20 0-16-4-28-18-28zm-4-6h8v6h-8z" fill="${c}"/><path d="M100 44l-2 10 3 8-2 10" stroke="#fff" stroke-width="1.4" fill="none"/>`,
  diamond: c => `<path d="M100 32l20 22-20 26-20-26z M80 54h40 M92 32l8 22 8-22" fill="none" stroke="${c}" stroke-width="2" opacity=".35"/>`,
  sun: c => `<g fill="${c}" stroke="${c}" stroke-width="2" opacity=".85"><circle cx="22" cy="20" r="6"/><path d="M22 9v-4M22 31v4M11 20H7M33 20h4M14 12l-3-3M30 12l3-3M14 28l-3 3M30 28l3 3"/></g>`,
  mesa: c => `<path d="M0 100V78h18l6-10h30l6 10h40l4-6h26l4 6h66v22z" fill="${c}" opacity=".5"/>`,
  cactus: c => `<path d="M168 92V62q0-4 4-4t4 4v30zm-8-18q0-3 3-3h5v6h-4v-3zm16 6h5q3 0 3-3v-10h-4v8h-4z" fill="${c}" opacity=".8"/>`,
  turbine: c => `<g stroke="${c}" stroke-width="1.5" opacity=".9"><path d="M168 86V52M168 52l-10-8M168 52l12-2M168 52l-2 13"/></g>`,
  bridge: c => `<path d="M150 88V76l12-8 12 8v12z" fill="${c}" opacity=".6"/>`,
  cliff: c => `<path d="M168 100V40l6-6 4 4-2 6 6 4-4 6 6 6-4 8 6 6-2 26z" fill="${c}"/>`,
  rays: c => `<g stroke="${c}" stroke-width="1.4" opacity=".6"><path d="M100 60L20 14M100 60L60 6M100 60L100 4M100 60L140 6M100 60L180 14M100 60L196 40M100 60L4 40"/></g>`,
  flyer: c => `<g fill="none" stroke="${c}" stroke-width="2"><path d="M60 52h80M64 60h72M70 52v8M100 52v8M130 52v8"/></g>`,
  yucca: c => `<g stroke="${c}" stroke-width="2" opacity=".7"><path d="M16 90v-26M16 64l-6-10M16 64l6-10M16 70l-8-4M16 70l8-4M184 90v-26M184 64l-6-10M184 64l6-10M184 70l-8-4M184 70l8-4"/></g>`,
  anchor: c => `<g fill="none" stroke="${c}" stroke-width="2.2"><circle cx="20" cy="11" r="3"/><path d="M20 14v20M14 20h12M12 28q8 10 16 0"/></g>`,
  tristar: () => `<g transform="translate(100 82)"><circle r="8" fill="#c8102e"/><circle r="6.6" fill="#1d3f8f"/><g fill="#fff"><circle cx="0" cy="-3" r="1.6"/><circle cx="-2.7" cy="2" r="1.6"/><circle cx="2.7" cy="2" r="1.6"/></g></g>`,
  mdflag: () => `<g transform="translate(10 10)"><rect width="22" height="15" fill="#e8b21d"/><path d="M0 0h11v7.5H0zM11 7.5h11V15H11z" fill="#111" opacity=".9"/><path d="M11 0h11v7.5H11zM0 7.5h11V15H0z" fill="#c8102e"/><path d="M13 0h2v7.5h-2zM2 7.5h2V15H2z" fill="#fff"/></g>`,
  scflag: () => `<g transform="translate(9 34)"><rect width="26" height="32" rx="2" fill="#1b2f63"/><path d="M13 9v17M13 9l-6 3M13 9l6 3M13 10l-5 5M13 10l5 5" stroke="#fff" stroke-width="1.6"/><path d="M5 4a4 4 0 1 0 4 4 3 3 0 1 1-4-4z" fill="#fff"/></g>`,
  bison: c => `<path d="M150 88v-8q-4-2-4-8t6-8q4-6 14-6 10 0 16 6 6 2 6 10v14h-4v-8h-20v8z" fill="${c}" opacity=".22"/>`,
  fleur: c => `<g fill="${c}" opacity=".85"><path d="M18 12q4 6 0 14-4-8 0-14zM14 20q-6 0-4 6 2-2 6-2zM22 20q6 0 4 6-2-2-6-2zM12 26h12v2H12z"/></g>`,
  aurora: c => `<path d="M0 30q50-24 100-6t100-10v10q-50 14-100 2T0 40z" fill="${c}" opacity=".35"/>`,
  inuksuk: c => `<path d="M168 92V78h-6v-6h6v-6h-8v-4h24v4h-8v6h6v6h-6v14h-3V78h-2v14z" fill="${c}"/>`,
};

// Separator graphics that sit inside the serial.
const REAL_SEP = {
  dot: () => `<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="2.2" fill="currentColor"/></svg>`,
  star: () => `<svg viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.6 4.6 2 7.4-6.4-4.4-6.4 4.4 2-7.4L2 9h7z" fill="currentColor"/></svg>`,
  star250: () => `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#c8102e"/><circle cx="12" cy="12" r="8.4" fill="#fff"/><path d="M12 5l1.9 4.4h4.7l-3.8 2.9 1.4 4.6-4.2-2.8-4.2 2.8 1.4-4.6-3.8-2.9h4.7z" fill="#1d3f8f"/></svg>`,
  peach: () => `<svg viewBox="0 0 24 24"><path d="M12 6c-5 0-8 3.5-8 8s3.6 8 8 8 8-3.5 8-8-3-8-8-8z" fill="#f59a5b"/><path d="M12 7c-1.4 3-1.4 9 0 14" stroke="#e0703a" stroke-width="1.2" fill="none"/><path d="M12 6c1-3 4-4 7-3-1 3-4 4-7 3z" fill="#3f8a3a"/></svg>`,
  orange: () => `<svg viewBox="0 0 24 24"><circle cx="12" cy="14" r="8" fill="#f28a1c"/><path d="M12 6c1-3 4-4 7-3-1 3-4 4-7 3z" fill="#2e7d32"/></svg>`,
  magnolia: () => `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1d3f8f"/><g fill="#fff"><ellipse cx="12" cy="7.5" rx="2.6" ry="4.5"/><ellipse cx="7.5" cy="12.5" rx="4.5" ry="2.6" transform="rotate(-30 7.5 12.5)"/><ellipse cx="16.5" cy="12.5" rx="4.5" ry="2.6" transform="rotate(30 16.5 12.5)"/></g><circle cx="12" cy="12.5" r="2" fill="#e8b21d"/></svg>`,
  zia: () => `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4"/><path d="M11 2h2v5h-2zM8 2h1.4v5H8zM14.6 2H16v5h-1.4zM11 17h2v5h-2zM8 17h1.4v5H8zM14.6 17H16v5h-1.4zM2 11h5v2H2zM2 8h5v1.4H2zM2 14.6h5V16H2zM17 11h5v2h-5zM17 8h5v1.4h-5zM17 14.6h5V16h-5z"/></svg>`,
  akflag: () => `<svg viewBox="0 0 24 18"><rect width="24" height="18" rx="1.5" fill="#1d3f8f"/><g fill="#f2c230"><circle cx="5" cy="11" r="1"/><circle cx="8" cy="10" r="1"/><circle cx="10.5" cy="10.5" r="1"/><circle cx="13" cy="11.5" r="1"/><circle cx="13.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/><circle cx="20" cy="4" r="1.3"/></g></svg>`,
  dcflag: () => `<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#fff"/><path d="M0 7h24v3H0zM0 12h24v3H0z" fill="#c8102e"/><g fill="#c8102e"><path d="M5 1.5l.9 2h2.1l-1.7 1.3.6 2-1.9-1.2-1.9 1.2.6-2L2 3.5h2.1z"/><path d="M12 1.5l.9 2h2.1l-1.7 1.3.6 2-1.9-1.2-1.9 1.2.6-2L9 3.5h2.1z"/><path d="M19 1.5l.9 2h2.1l-1.7 1.3.6 2-1.9-1.2-1.9 1.2.6-2L16 3.5h2.1z"/></g></svg>`,
  crown: () => `<svg viewBox="0 0 24 24"><path d="M3 18l1.5-10 4.5 5 3-7 3 7 4.5-5L21 18z" fill="#c8102e"/><rect x="3" y="19" width="18" height="2.5" fill="#c8102e"/></svg>`,
};

function realPlateHTML(s, teamsL, teamsR) {
  const p = REAL_PLATES[s.abbr];
  if (!p) return null;
  const e = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const art = (p.art || "").split("|").filter(Boolean).map(a => { const [k, c] = a.split(":"); return REAL_ART[k] ? REAL_ART[k](c) : ""; }).join("");
  const sep = REAL_SEP[p.sep] ? `<span class="rp-sep">${REAL_SEP[p.sep]()}</span>` : " ";
  const ser = p.ser.split("*").map(e).join(sep);
  const long = p.ser.replace("*", "").length >= 8;
  return `<div class="plate real ${teamsL ? "has-l" : ""} ${teamsR ? "has-r" : ""}" style="--pbg:#fff;--pfg:${p.fg};--pac:${p.nc};--rbg:${p.bg};--rnc:${p.nc};--rbord:${p.border || "rgba(0,0,0,.28)"}">
    ${art ? `<svg class="rp-art" viewBox="0 0 200 100" aria-hidden="true">${art}</svg>` : ""}${teamsL}${teamsR}
    <span class="bolt l"></span><span class="bolt r"></span>
    <div class="rp-head">${p.top ? `<div class="rp-top" ${p.topc ? `style="color:${p.topc}"` : ""}>${e(p.top)}</div>` : ""}<div class="rp-name ${p.script ? "script" : ""} ${p.name.length > 13 ? "long" : ""}" ${p.bar ? `style="background:${p.bar}"` : ""}>${e(p.name)}</div></div>
    <div class="rp-serial ${long ? "long" : ""}">${ser}</div>
    <div class="rp-bot" ${p.botc ? `style="color:${p.botc}"` : ""}>${p.bot ? e(p.bot) : ""}</div>
  </div>`;
}
