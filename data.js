/* MADAR — data model.
   Units, plots, masterplan geometry, floor-plan specs, amenities, journal.
   All dimensions in metres. Currency in SAR. */

export const BRAND = {
  name: { ar: "مدار", en: "MADAR" },
  latin: "MADAR",
  tagline: { ar: "مطوّر سكني · الرياض", en: "Residential developer · Riyadh" },
  community: { ar: "مدار النرجس", en: "MADAR Al Narjis" },
  phone: "+966 11 488 3020",
  whatsapp: "+966 55 018 4470",
  email: "sales@madar.sa",
  address: {
    ar: "مركز البيع، طريق أنس بن مالك، حي النرجس، الرياض 13327",
    en: "Sales centre, Anas Bin Malik Road, Al Narjis, Riyadh 13327",
  },
  hours: { ar: "الأحد – الخميس ٩ص – ٦م · السبت ١٠ص – ٤م", en: "Sun–Thu 9am–6pm · Sat 10am–4pm" },
};

export const SITE = {
  hectares: 11.4,
  plots: 46,
  units: 46,
  phases: 2,
  handover: { ar: "الربع الرابع ٢٠٢٨", en: "Q4 2028" },
  greenPct: 31,
  density: { ar: "٦٫٧ وحدة / هكتار", en: "6.7 units / hectare" },
};

/* ---------------- unit types ---------------- */
export const UNITS = [
  {
    id: "villa-a",
    code: "V-A",
    name: { ar: "فيلا أ", en: "Villa A" },
    kind: "villa",
    beds: 4,
    baths: 4,
    parking: 2,
    plot: 480,
    bua: 385,
    priceFrom: 3350000,
    priceTo: 3750000,
    count: 6,
    blurb: {
      ar: "فيلا مستقلة على قطعة ٤٨٠ م²، بتخطيط أفقي يفتح المعيشة على فناء خلفي وصحن ماء ضحل.",
      en: "A detached villa on a 480 m² plot, with a lateral plan that opens the living rooms onto a rear court and shallow water basin.",
    },
    specs: [
      { k: { ar: "الهيكل", en: "Structure" }, v: { ar: "خرسانة مسلحة، بلاطات مسطحة ٣٫٢ م", en: "Reinforced concrete, 3.2 m flat slabs" } },
      { k: { ar: "الواجهة", en: "Facade" }, v: { ar: "حجر جيري رياضي ٣ سم + خرسانة مصبوغة", en: "30 mm Riyadh limestone, pigmented concrete" } },
      { k: { ar: "الزجاج", en: "Glazing" }, v: { ar: "ألمنيوم مكسور حرارياً، زجاج مزدوج Low-E", en: "Thermally broken aluminium, double Low-E" } },
      { k: { ar: "التكييف", en: "HVAC" }, v: { ar: "مخفي مركزي، مناطق مستقلة لكل دور", en: "Ducted central, zoned per floor" } },
      { k: { ar: "المطبخ", en: "Kitchen" }, v: { ar: "مطبخان: رئيسي وغرفة خدمة", en: "Two kitchens: main and service" } },
      { k: { ar: "الأسقف", en: "Ceilings" }, v: { ar: "٣٫٢ م أرضي · ٣٫٠ م أول", en: "3.2 m ground · 3.0 m first" } },
    ],
  },
  {
    id: "villa-b",
    code: "V-B",
    name: { ar: "فيلا ب", en: "Villa B" },
    kind: "villa",
    beds: 5,
    baths: 5,
    parking: 3,
    plot: 600,
    bua: 470,
    priceFrom: 4100000,
    priceTo: 4600000,
    count: 6,
    blurb: {
      ar: "أكبر قطع الحي، بجناح رئيسي كامل في الدور الأول ومجلس مستقل بمدخل منفصل.",
      en: "The estate's largest plots, with a full master suite upstairs and a separately entered formal majlis.",
    },
    specs: [
      { k: { ar: "الهيكل", en: "Structure" }, v: { ar: "خرسانة مسلحة، بحور ٦٫٤ م", en: "Reinforced concrete, 6.4 m spans" } },
      { k: { ar: "الواجهة", en: "Facade" }, v: { ar: "حجر جيري + شرائح برونزية", en: "Limestone with bronze fins" } },
      { k: { ar: "الزجاج", en: "Glazing" }, v: { ar: "زجاج مزدوج، إطارات مخفية", en: "Double glazed, concealed frames" } },
      { k: { ar: "التكييف", en: "HVAC" }, v: { ar: "مخفي مركزي + تحكم بالغرف", en: "Ducted central with room control" } },
      { k: { ar: "المطبخ", en: "Kitchen" }, v: { ar: "مطبخ مفتوح + مطبخ خدمة + مخزن", en: "Open kitchen, service kitchen, pantry" } },
      { k: { ar: "خاص", en: "Extras" }, v: { ar: "مصعد خاص اختياري، مسبح خاص اختياري", en: "Optional private lift and pool" } },
    ],
  },
  {
    id: "townhouse-c",
    code: "T-C",
    name: { ar: "تاون هاوس ج", en: "Townhouse C" },
    kind: "townhouse",
    beds: 3,
    baths: 3,
    parking: 2,
    plot: 260,
    bua: 235,
    priceFrom: 1950000,
    priceTo: 2150000,
    count: 12,
    blurb: {
      ar: "أول دخول للحي: ثلاثة أدوار مضغوطة بذكاء على قطعة ٢٦٠ م²، بسطح خاص.",
      en: "The entry point to the community: three tight, well-resolved floors on a 260 m² plot, with a private roof terrace.",
    },
    specs: [
      { k: { ar: "الهيكل", en: "Structure" }, v: { ar: "خرسانة مسلحة، جدران مشتركة معزولة", en: "Reinforced concrete, insulated party walls" } },
      { k: { ar: "الواجهة", en: "Facade" }, v: { ar: "خرسانة مصبوغة + حجر جيري في المدخل", en: "Pigmented concrete with limestone at entry" } },
      { k: { ar: "الزجاج", en: "Glazing" }, v: { ar: "ألمنيوم داكن، زجاج مزدوج", en: "Dark aluminium, double glazed" } },
      { k: { ar: "التكييف", en: "HVAC" }, v: { ar: "وحدات سبليت مخفية لكل دور", en: "Concealed split units per floor" } },
      { k: { ar: "المطبخ", en: "Kitchen" }, v: { ar: "مطبخ مغلق بجزيرة", en: "Closed kitchen with island" } },
      { k: { ar: "السطح", en: "Roof" }, v: { ar: "سطح خاص ٣٨ م² بجدار خصوصية", en: "38 m² private roof with privacy wall" } },
    ],
  },
  {
    id: "townhouse-d",
    code: "T-D",
    name: { ar: "تاون هاوس د", en: "Townhouse D" },
    kind: "townhouse",
    beds: 4,
    baths: 4,
    parking: 2,
    plot: 300,
    bua: 285,
    priceFrom: 2300000,
    priceTo: 2550000,
    count: 12,
    blurb: {
      ar: "أربع غرف نوم على ثلاث أدوار، بفناء داخلي صغير يمنح المعيشة ضوءاً من جهتين.",
      en: "Four bedrooms across three floors, with a small internal court giving the living floor light from two sides.",
    },
    specs: [
      { k: { ar: "الهيكل", en: "Structure" }, v: { ar: "خرسانة مسلحة، جدران مشتركة معزولة", en: "Reinforced concrete, insulated party walls" } },
      { k: { ar: "الواجهة", en: "Facade" }, v: { ar: "حجر جيري وشرائح خشبية معالجة", en: "Limestone with treated timber fins" } },
      { k: { ar: "الزجاج", en: "Glazing" }, v: { ar: "ألمنيوم داكن، زجاج مزدوج", en: "Dark aluminium, double glazed" } },
      { k: { ar: "التكييف", en: "HVAC" }, v: { ar: "وحدات سبليت مخفية لكل دور", en: "Concealed split units per floor" } },
      { k: { ar: "المطبخ", en: "Kitchen" }, v: { ar: "مطبخ مغلق + غرفة غسيل", en: "Closed kitchen with utility room" } },
      { k: { ar: "السطح", en: "Roof" }, v: { ar: "سطح خاص ٤٢ م²", en: "42 m² private roof" } },
    ],
  },
  {
    id: "townhouse-e",
    code: "T-E",
    name: { ar: "تاون هاوس هـ", en: "Townhouse E" },
    kind: "townhouse",
    beds: 3,
    baths: 3,
    parking: 2,
    plot: 275,
    bua: 250,
    priceFrom: 2050000,
    priceTo: 2250000,
    count: 10,
    blurb: {
      ar: "نسخة المكتب: ثلاث غرف نوم ومكتب مستقل في الدور الأرضي، على حديقة الحي.",
      en: "The study version: three bedrooms plus a separate ground-floor study, set against the community garden.",
    },
    specs: [
      { k: { ar: "الهيكل", en: "Structure" }, v: { ar: "خرسانة مسلحة، جدران مشتركة معزولة", en: "Reinforced concrete, insulated party walls" } },
      { k: { ar: "الواجهة", en: "Facade" }, v: { ar: "خرسانة مصبوغة + برونز", en: "Pigmented concrete with bronze" } },
      { k: { ar: "الزجاج", en: "Glazing" }, v: { ar: "ألمنيوم داكن، زجاج مزدوج", en: "Dark aluminium, double glazed" } },
      { k: { ar: "التكييف", en: "HVAC" }, v: { ar: "وحدات سبليت مخفية لكل دور", en: "Concealed split units per floor" } },
      { k: { ar: "المكتب", en: "Study" }, v: { ar: "مكتب ١٢ م² بمدخل مستقل", en: "12 m² study with separate entry" } },
      { k: { ar: "السطح", en: "Roof" }, v: { ar: "سطح خاص ٤٠ م²", en: "40 m² private roof" } },
    ],
  },
];

export const unitById = (id) => UNITS.find((u) => u.id === id);

/* ---------------- floor plans ----------------
   A plan is a slicing tree: {w,h,dir,at[],kids[]} where `at` are absolute
   metre boundaries measured from the plan origin. Every level must sum to
   the parent's dimension — the renderer draws what the data says, and
   build-time validation rejects a plan whose rooms do not tile. */

const R = (ar, en, extra = {}) => ({ room: { ar, en }, ...extra });
const S = (dir, at, kids) => ({ dir, at, kids });

export const PLANS = {
  "villa-a": {
    ground: {
      w: 14, h: 15,
      tree: S("h", [5.4, 10.6], [
        S("v", [5.2, 7.4, 10.8, 14], [
          R("مجلس", "Majlis"),
          S("h", [2.4], [R("دورة ضيوف", "Guest WC"), R("خزانة", "Closet")]),
          R("مدخل", "Entry"),
          R("سلم", "Stair"),
        ]),
        S("v", [4.4, 9.0, 14], [R("مطبخ", "Kitchen"), R("طعام", "Dining"), R("معيشة", "Living")]),
        S("v", [6.0, 8.4, 10.4, 14], [
          R("معيشة عائلية", "Family living"),
          R("غرفة عاملة", "Maid"),
          S("h", [2.4], [R("حمام", "Bath"), R("مخزن", "Store")]),
          S("h", [2.2], [R("غسيل", "Laundry"), R("خدمة", "Service")]),
        ]),
      ]),
    },
    first: {
      w: 14, h: 12.5,
      tree: S("h", [4.6, 9.0], [
        S("v", [5.6, 8.2, 10.6, 14], [
          R("غرفة رئيسية", "Master bedroom"),
          R("حمام رئيسي", "Master bath"),
          R("ملابس", "Dressing"),
          R("فراغ السلم", "Stair void"),
        ]),
        S("v", [4.6, 9.2, 11.6, 14], [R("غرفة ٢", "Bedroom 2"), R("غرفة ٣", "Bedroom 3"), R("حمام", "Bath"), R("ممر", "Landing")]),
        S("v", [4.8, 7.4, 14], [R("غرفة ٤", "Bedroom 4"), R("حمام", "Bath"), R("تراس", "Terrace")]),
      ]),
    },
  },
  "villa-b": {
    ground: {
      w: 15.5, h: 16.5,
      tree: S("h", [6.0, 11.6], [
        S("v", [6.4, 8.8, 12.4, 15.5], [
          R("مجلس", "Majlis"),
          R("دورة ضيوف", "Guest WC"),
          R("مدخل", "Entry"),
          R("سلم", "Stair"),
        ]),
        S("v", [5.2, 9.6, 15.5], [R("مطبخ", "Kitchen"), R("طعام", "Dining"), R("معيشة", "Living")]),
        S("v", [7.0, 9.6, 12.4, 15.5], [
          R("معيشة عائلية", "Family living"),
          R("غرفة عاملة", "Maid"),
          S("h", [2.6], [R("حمام", "Bath"), R("مخزن", "Store")]),
          S("h", [2.4], [R("غسيل", "Laundry"), R("خدمة", "Service")]),
        ]),
      ]),
    },
    first: {
      w: 15.5, h: 14,
      tree: S("h", [6.4, 10.4], [
        S("v", [6.6, 9.6, 12.4, 15.5], [
          R("غرفة رئيسية", "Master bedroom"),
          R("حمام رئيسي", "Master bath"),
          R("ملابس", "Dressing"),
          R("فراغ السلم", "Stair void"),
        ]),
        S("v", [4.8, 9.6, 12.6, 15.5], [R("غرفة ٢", "Bedroom 2"), R("غرفة ٣", "Bedroom 3"), R("حمام", "Bath"), R("ممر", "Landing")]),
        S("v", [5.0, 7.6, 10.6, 15.5], [R("غرفة ٤", "Bedroom 4"), R("غرفة ٥", "Bedroom 5"), R("حمام", "Bath"), R("تراس", "Terrace")]),
      ]),
    },
  },
  "townhouse-c": {
    ground: {
      w: 9.6, h: 12.2,
      tree: S("h", [4.2, 8.2], [
        S("v", [4.4, 6.8, 9.6], [R("مدخل", "Entry"), R("دورة ضيوف", "Guest WC"), R("سلم", "Stair")]),
        S("v", [5.4, 9.6], [R("مطبخ", "Kitchen"), R("طعام", "Dining")]),
        S("v", [9.6], [R("معيشة", "Living")]),
      ]),
    },
    first: {
      w: 9.6, h: 12.2,
      tree: S("h", [4.4, 8.4], [
        S("v", [4.6, 9.6], [R("غرفة رئيسية", "Master bedroom"), R("حمام رئيسي", "Master bath")]),
        S("v", [4.4, 9.6], [R("غرفة ٢", "Bedroom 2"), R("حمام", "Bath")]),
        S("v", [4.6, 9.6], [R("غرفة ٣", "Bedroom 3"), R("غسيل", "Laundry")]),
      ]),
    },
  },
  "townhouse-d": {
    ground: {
      w: 10.8, h: 13.2,
      tree: S("h", [4.4, 8.6], [
        S("v", [4.6, 7.4, 10.8], [R("مدخل", "Entry"), R("دورة ضيوف", "Guest WC"), R("سلم", "Stair")]),
        S("v", [5.8, 10.8], [R("مطبخ", "Kitchen"), R("طعام", "Dining")]),
        S("v", [6.4, 10.8], [R("معيشة", "Living"), R("فناء", "Court")]),
      ]),
    },
    first: {
      w: 10.8, h: 13.2,
      tree: S("h", [4.8, 9.0], [
        S("v", [5.2, 10.8], [R("غرفة رئيسية", "Master bedroom"), R("حمام رئيسي", "Master bath")]),
        S("v", [4.8, 8.0, 10.8], [R("غرفة ٢", "Bedroom 2"), R("حمام", "Bath"), R("ممر", "Landing")]),
        S("v", [5.0, 10.8], [R("غرفة ٣", "Bedroom 3"), R("غرفة ٤", "Bedroom 4")]),
      ]),
    },
  },
  "townhouse-e": {
    ground: {
      w: 10.2, h: 12.3,
      tree: S("h", [4.2, 8.4], [
        S("v", [4.4, 7.2, 10.2], [R("مدخل", "Entry"), R("دورة ضيوف", "Guest WC"), R("سلم", "Stair")]),
        S("v", [5.6, 10.2], [R("مطبخ", "Kitchen"), R("طعام", "Dining")]),
        S("v", [6.2, 10.2], [R("معيشة", "Living"), R("مكتب", "Study")]),
      ]),
    },
    first: {
      w: 10.2, h: 12.3,
      tree: S("h", [4.6, 8.6], [
        S("v", [4.8, 10.2], [R("غرفة رئيسية", "Master bedroom"), R("حمام رئيسي", "Master bath")]),
        S("v", [4.6, 10.2], [R("غرفة ٢", "Bedroom 2"), R("حمام", "Bath")]),
        S("v", [5.2, 10.2], [R("غرفة ٣", "Bedroom 3"), R("غسيل", "Laundry")]),
      ]),
    },
  },
};

/* ---------------- masterplan ----------------
   Site coordinates in metres, origin at the south-west corner.
   The gate is on the south edge; the mosque and school sit in the
   eastern half; retail lines the approach. */
export const SITE_PLAN = {
  w: 380, h: 260,
  boundary: [[12, 12], [368, 12], [368, 248], [12, 248]],
  roads: [
    { x: 176, y: 12, w: 16, h: 236, kind: "spine" },
    { x: 12, y: 118, w: 356, h: 12, kind: "cross" },
    { x: 28, y: 28, w: 340, h: 10, kind: "loop" },
    { x: 28, y: 232, w: 340, h: 10, kind: "loop" },
  ],
  gate: { x: 184, y: 248 },
  green: [
    { x: 196, y: 26, w: 84, h: 88, kind: "park", name: { ar: "الحديقة المركزية", en: "Central park" } },
    { x: 36, y: 132, w: 60, h: 44, kind: "park", name: { ar: "حديقة الحي", en: "Neighbourhood garden" } },
    { x: 300, y: 132, w: 56, h: 96, kind: "park", name: { ar: "وادي الظل", en: "Shade wadi" } },
  ],
  amenities: [
    { x: 292, y: 26, w: 34, h: 40, kind: "mosque", name: { ar: "المسجد", en: "Mosque" } },
    { x: 200, y: 150, w: 76, h: 56, kind: "school", name: { ar: "المدرسة", en: "School" } },
    { x: 132, y: 150, w: 34, h: 40, kind: "pool", name: { ar: "المسبح والنادي", en: "Pool & club" } },
    { x: 132, y: 196, w: 34, h: 30, kind: "retail", name: { ar: "المتاجر", en: "Retail strip" } },
    { x: 36, y: 196, w: 60, h: 30, kind: "parking", name: { ar: "مواقف الزوار", en: "Visitor parking" } },
  ],
  blocks: [
    { id: "A", x: 36, y: 42, cols: 3, rows: 3, pw: 22, ph: 24, gx: 4, gy: 4, type: "villa-a" },
    { id: "B", x: 300, y: 76, cols: 2, rows: 3, pw: 22, ph: 24, gx: 4, gy: 4, type: "villa-b" },
    { id: "C", x: 36, y: 132, cols: 4, rows: 2, pw: 13, ph: 20, gx: 3, gy: 4, type: "townhouse-c" },
    { id: "D", x: 196, y: 196, cols: 5, rows: 2, pw: 13, ph: 16, gx: 3, gy: 4, type: "townhouse-d" },
    { id: "E", x: 100, y: 42, cols: 3, rows: 3, pw: 14, ph: 20, gx: 3, gy: 4, type: "townhouse-e" },
    { id: "F", x: 100, y: 196, cols: 2, rows: 2, pw: 13, ph: 14, gx: 3, gy: 4, type: "townhouse-c" },
  ],
};

/* ---------------- amenities ---------------- */
export const AMENITIES = [
  {
    id: "mosque",
    name: { ar: "المسجد", en: "The mosque" },
    area: { ar: "٦٤٠ م²", en: "640 m²" },
    text: {
      ar: "مسجد الحي على الطرف الشمالي الشرقي، بسعة ٤٠٠ مصلٍّ ومصلى للنساء بمدخل منفصل. صمم بمناور علوية تُدخل ضوءاً غير مباشر على صحن الصلاة.",
      en: "The neighbourhood mosque sits on the north-east edge: 400 worshippers, a women's prayer hall with its own entrance, and high clerestories that drop indirect light onto the prayer floor.",
    },
    drawn: "mosque",
  },
  {
    id: "school",
    name: { ar: "المدرسة", en: "The school" },
    area: { ar: "٣٬٢٠٠ م²", en: "3,200 m²" },
    text: {
      ar: "مدرسة أهلية بمرحلتي الروضة والابتدائي، داخل السور لكن بمدخل منفصل على الطريق الشرقي، لتخفيف الحركة الصباحية عن داخل الحي.",
      en: "A private kindergarten and primary school inside the wall, with its own entrance on the eastern road so the morning drop-off never enters the residential streets.",
    },
    drawn: "school",
  },
  {
    id: "pool",
    name: { ar: "المسبح والنادي", en: "Pool & club" },
    area: { ar: "٩٨٠ م²", en: "980 m²" },
    text: {
      ar: "مسبح ٢٥ م بحارتين، مسبح أطفال منفصل، وصالة رياضية ١٨٠ م². المبنى مفتوح على الحديقة المركزية بجدار زجاجي كامل.",
      en: "A 25 m two-lane pool, a separate children's pool and a 180 m² gym. The clubhouse opens onto the central park through a full-height glass wall.",
    },
    drawn: "pool",
  },
  {
    id: "retail",
    name: { ar: "شريط المتاجر", en: "The retail strip" },
    area: { ar: "١٬١٠٠ م²", en: "1,100 m²" },
    text: {
      ar: "ثماني وحدات تجارية على مدخل الحي: مقهى، بقالة صغيرة، صيدلية، مغسلة. مواقف منفصلة للزوار حتى لا تدخل السيارات التجارية إلى الأحياء السكنية.",
      en: "Eight units at the gate: a café, a small grocer, a pharmacy, a laundry. Visitor parking is separated so commercial traffic never reaches the residential streets.",
    },
    drawn: "retail",
  },
  {
    id: "parks",
    name: { ar: "الحدائق والممرات", en: "Parks & walks" },
    area: { ar: "٣٫٥ هكتار", en: "3.5 hectares" },
    text: {
      ar: "ثلاث حدائق متصلة بممر مشاة ١٫٢ كم، ظليل بأشجار النيم والسدر، مع مسار جري ٨٠٠ م وإضاءة منخفضة.",
      en: "Three parks linked by 1.2 km of shaded walking route, planted with neem and sidr, with an 800 m running loop and low-level lighting.",
    },
    drawn: "parks",
  },
  {
    id: "security",
    name: { ar: "الأمن والبوابة", en: "Gate & security" },
    area: { ar: "بوابة واحدة", en: "Single gate" },
    text: {
      ar: "بوابة واحدة بمسارين، تحقق تلقائي بلوحات السيارات، وغرفة أمن ٢٤ ساعة. جدار محيطي ٢٫٤ م بحواجز زراعية.",
      en: "One gate, two lanes, automatic plate recognition and a 24-hour security room. A 2.4 m perimeter wall with planted setbacks.",
    },
    drawn: "security",
  },
];

/* ---------------- location ---------------- */
export const TRAVEL = [
  { name: { ar: "مطار الملك خالد الدولي", en: "King Khalid International" }, km: 24, min: 24 },
  { name: { ar: "مركز الملك عبدالله المالي (كافد)", en: "King Abdullah Financial District" }, km: 19, min: 20 },
  { name: { ar: "بوليفارد الرياض", en: "Riyadh Boulevard" }, km: 11, min: 13 },
  { name: { ar: "الدرعية", en: "Diriyah" }, km: 26, min: 28 },
  { name: { ar: "مركز المملكة", en: "Kingdom Centre" }, km: 21, min: 23 },
  { name: { ar: "جامعة الملك سعود", en: "King Saud University" }, km: 17, min: 18 },
];

/* ---------------- journal ---------------- */
export const JOURNAL = [
  {
    id: "stone",
    date: { ar: "١٢ نوفمبر ٢٠٢٦", en: "12 November 2026" },
    tag: { ar: "المواد", en: "Materials" },
    title: {
      ar: "الحجر قبل الصورة: كيف اخترنا واجهات مدار",
      en: "Stone before image: how we chose MADAR's facades",
    },
    lede: {
      ar: "قبل أن نرسم أي واجهة، ذهبنا إلى محجرين في الرياض ودرسنا كيف يتصرف الحجر الجيري بعد عشر سنوات من الشمس.",
      en: "Before drawing a single facade we went to two quarries outside Riyadh and looked at how limestone behaves after ten years of sun.",
    },
    body: [
      {
        ar: "الحجر الجيري المحلي الذي اخترناه يتغير لونه قليلاً في أول ثلاث سنوات ثم يثبت. هذا التغير هو ما نريده: الواجهة لا تبقى بيضاء معقمة، بل تأخذ لون الأرض حولها. لذلك رفضنا الحجر المستورد الأفتح، رغم أنه أرخص وأسهل في التوريد.",
        en: "The local limestone we chose shifts tone slightly over its first three years, then settles. That shift is the point: the facade does not stay clinically white, it takes the colour of the ground around it. It is why we rejected the paler imported stone, even though it was cheaper and easier to supply.",
      },
      {
        ar: "اخترنا قصاً خشناً بسمك ٣ سم في الأجزاء القريبة من الأرض، وقصاً أملس في الأعلى. اليد تلمس الحجر، والعين ترى الفرق قبل أن تصل إليه.",
        en: "We specified a bush-hammered face at 30 mm for the parts you can touch, and a smooth face above. The hand meets the stone; the eye reads the difference before you get there.",
      },
    ],
  },
  {
    id: "shade",
    date: { ar: "٢ أكتوبر ٢٠٢٦", en: "2 October 2026" },
    tag: { ar: "المناخ", en: "Climate" },
    title: {
      ar: "دراسة الظل: ٣٢٪ من الأرض في الظل عند الثالثة عصراً",
      en: "The shadow study: 32% of the ground in shade at 3pm",
    },
    lede: {
      ar: "الرياض ليست حارة فقط، بل حارة بزاوية معينة. رتبنا الكتل بحيث يقع أطول ظل على الممرات لا على الفراغات الخلفية.",
      en: "Riyadh is not just hot, it is hot at a particular angle. We arranged the blocks so the longest shadow falls on the walkways, not on the back gardens.",
    },
    body: [
      {
        ar: "أخذنا الظل عند الساعة الثالثة، لا الظهر. الظهر يعطي رقماً جميلاً لكنه لا يفيد أحداً، لأن الناس لا يمشون في الشارع في الظهر. عند الثالثة يقع ظل كتلة الفيلات على ممر المشاة الرئيسي بين الساعة الثانية والنصف والخامسة.",
        en: "We measured shade at 3pm, not at noon. Noon gives a flattering number nobody uses; people are not walking at noon. At 3pm the villa block throws shade across the main pedestrian route from half past two until five.",
      },
      {
        ar: "النتيجة العملية: زرعنا الأشجار على الجانب الغربي من الممر، لا الشرقي، لأن الظل يأتي من الغرب بعد الظهر.",
        en: "The practical result: trees on the western side of the walk, not the eastern, because the afternoon shade arrives from the west.",
      },
    ],
  },
  {
    id: "phase",
    date: { ar: "٨ سبتمبر ٢٠٢٦", en: "8 September 2026" },
    tag: { ar: "البناء", en: "Construction" },
    title: {
      ar: "لماذا نبدأ بالبنية التحتية قبل بيع أول فيلا",
      en: "Why we build the infrastructure before selling the first villa",
    },
    lede: {
      ar: "بدأنا بالطرق والشبكات والحدائق، قبل أن يبدأ هيكل أي وحدة. هذا قرار مكلف، وقرار نتمسك به.",
      en: "We started with roads, networks and planting before a single structure went up. It is an expensive decision, and one we are keeping.",
    },
    body: [
      {
        ar: "المطورون عادة يبنون الوحدات أولاً ويؤجلون الشبابك إلى المرحلة الأخيرة، لأن ذلك يسرّع التدفق النقدي. المشكلة أن المرحلة الأخيرة هي أول ما يُؤجل عند أي ضغط. في مدار، ٧٠٪ من أعمال الموقع منجزة قبل بيع الوحدة الأولى.",
        en: "Developers usually build units first and leave the networks to the final phase, because it speeds up cash flow. The problem is that the final phase is the first thing to slip under pressure. At MADAR, 70% of the site works are complete before the first unit is sold.",
      },
      {
        ar: "هذا يعني أن المشتري يرى الشارع والحديقة والإنارة قبل أن يوقع، لا في صورة على لوحة.",
        en: "It means a buyer sees the street, the garden and the lighting before signing, not in a rendering on a board.",
      },
    ],
  },
];

/* ---------------- materials ---------------- */
export const MATERIALS = [
  { id: "limestone", name: { ar: "حجر جيري رياضي", en: "Riyadh limestone" }, code: "ST-01", swatch: "limestone" },
  { id: "concrete", name: { ar: "خرسانة مصبوغة", en: "Pigmented concrete" }, code: "CN-02", swatch: "concrete" },
  { id: "green", name: { ar: "أخضر داكن", en: "Deep green" }, code: "PT-03", swatch: "green" },
  { id: "brass", name: { ar: "برونز مصقول", en: "Brushed brass" }, code: "MT-04", swatch: "brass" },
  { id: "oak", name: { ar: "بلوط معالج", en: "Treated oak" }, code: "WD-05", swatch: "oak" },
];

/* ---------------- payment plans ---------------- */
export const PAYMENT_PLANS = [
  {
    id: "plan-a",
    name: { ar: "خطة البناء", en: "The build plan" },
    down: 10, during: 50, handover: 40, months: 30,
    text: {
      ar: "١٠٪ عند الحجز، ٥٠٪ على ٣٠ شهراً أثناء البناء، ٤٠٪ عند التسليم.",
      en: "10% on booking, 50% across 30 months of construction, 40% at handover.",
    },
  },
  {
    id: "plan-b",
    name: { ar: "خطة التسليم", en: "The handover plan" },
    down: 15, during: 65, handover: 20, months: 30,
    text: {
      ar: "١٥٪ عند الحجز، ٦٥٪ على ٣٠ شهراً، ٢٠٪ عند التسليم.",
      en: "15% on booking, 65% over 30 months, 20% at handover.",
    },
  },
  {
    id: "plan-c",
    name: { ar: "خطة التمويل", en: "The finance plan" },
    down: 20, during: 30, handover: 50, months: 24,
    text: {
      ar: "٢٠٪ عند الحجز، ٣٠٪ على ٢٤ شهراً، ٥٠٪ عند التسليم بتمويل بنكي.",
      en: "20% on booking, 30% over 24 months, 50% at handover through bank finance.",
    },
  },
];
