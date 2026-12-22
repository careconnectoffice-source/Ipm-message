/**
 * All article text lives here, in both languages.
 * Edit the strings freely — components never contain copy.
 */
export type Lang = "ml" | "en";
export const DEFAULT_LANG: Lang = "ml";
export const STORAGE_KEY = "ipm-lang";

/** Language switch buttons: each label is written in its own language. */
export const LANG_OPTIONS: { code: Lang; label: string; aria: string }[] = [
  { code: "ml", label: "മലയാളം", aria: "മലയാളത്തിൽ വായിക്കുക" },
  { code: "en", label: "English", aria: "Read in English" },
];

export interface Note { label: string; text: string }

/** Which hand-drawn illustration sits beside a section (see components/illustrations). */
export type IllustrationName = "home" | "care" | "companion" | "cafe" | "tracks" | "footer";

export interface Section {
  illustration: IllustrationName;
  heading: string;
  /** Exact phrase inside `heading` that gets the hand-drawn highlighter / underline. */
  highlight?: string;
  body?: string[];
  /** Short named items (e.g. Death Café), shown as open editorial notes. */
  notes?: Note[];
}
export interface ContactItem {
  label: string;
  values: { text: string; href?: string }[];
}
export interface ArticleContent {
  htmlLang: string;
  meta: { title: string; description: string };
  ui: { siteName: string; switchAria: string; skipLink: string; numberLabel: string; languageGroup: string };
  /** Hero banner: small line above the title, subtitle under it, alt text for the building image. */
  hero: { kicker: string; subtitle: string; imageAlt: string };
  title: string;
  /** Exact phrase inside `title` that gets a hand-drawn underline. */
  titleHighlight: string;
  intro: string[];
  /** Highlighted question that closes the intro. */
  question: string;
  /** Exact phrase inside `question` that gets a hand-drawn circle. */
  questionHighlight: string;
  sections: Section[];
  contact: { heading: string; items: ContactItem[] };
  footer: { closing: string; cta: string; ctaHref: string; copyright: string };
}

const ml: ArticleContent = {
  htmlLang: "ml",
  meta: {
    title: "IPM – താങ്കൾക്കായി ഒരു സ്നേഹസന്ദേശം",
    description:
      "പാലിയേറ്റീവ് കെയർ, പരിചരണ പരിശീലനം, Bereavement Companionship, Death Café — Institute of Palliative Medicine-ന്റെ സന്ദേശം.",
  },
  ui: {
    siteName: "IPM",
    switchAria: "ഭാഷ ഇംഗ്ലീഷിലേക്ക് മാറ്റുക",
    skipLink: "ഉള്ളടക്കത്തിലേക്ക് പോകുക",
    numberLabel: "പോയിന്റ്",
    languageGroup: "ഭാഷ",
  },
  hero: {
    kicker: "ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് പാലിയേറ്റീവ് മെഡിസിൻ, കോഴിക്കോട്",
    subtitle: "നമ്മളിൽ ഭൂരിഭാഗം പേർക്കും ജീവിതത്തിലെ ഏതെങ്കിലും ഘട്ടത്തിൽ പാലിയേറ്റീവ് കെയർ ആവശ്യമായി വന്നേക്കാം.",
    imageAlt: "തെളിഞ്ഞ ആകാശത്തിനു താഴെ, കോഴിക്കോട്ടെ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് പാലിയേറ്റീവ് മെഡിസിൻ കെട്ടിടം",
  },
  title: "ഇതാ, താങ്കൾക്കായി IPM നൽകുന്ന സ്നേഹസന്ദേശം!",
  titleHighlight: "സ്നേഹസന്ദേശം",
  intro: [
    "ഗുരുതരമായ രോഗങ്ങളാൽ ബുദ്ധിമുട്ടുന്നവരുടെ വേദനകളും ദുരിതങ്ങളും ലഘൂകരിക്കാനും, സമാധാനപരവും അന്തസ്സുള്ളതുമായ മരണം ഉറപ്പാക്കാനും നടത്തുന്ന ശ്രമങ്ങളാണ് പാലിയേറ്റീവ് കെയർ.",
    "പെട്ടെന്നുള്ള മരണം സംഭവിക്കുന്നത് 10–15% പേർക്ക് മാത്രം. ബഹുഭൂരിപക്ഷം പേരും ജീവിതത്തിന്റെ അവസാന ഘട്ടത്തിൽ ഗുരുതര രോഗങ്ങളോടും അവയുടെ പ്രയാസങ്ങളോടും കൂടിയാണ് ജീവിക്കുന്നത്.",
  ],
  question:
    "നാളെ നമ്മുടെ വീട്ടിലും ഒരാൾക്ക് പാലിയേറ്റീവ് കെയർ ആവശ്യമായി വന്നേക്കാം. അങ്ങനെയൊരാളെ പരിചരിക്കാൻ നമുക്ക് അറിയാമോ?",
  questionHighlight: "പരിചരിക്കാൻ",
  sections: [
    {
      illustration: "care",
      heading: "പരിചരണം എന്ന ജീവിത നൈപുണി(ലൈഫ് സ്കിൽ)!",
      highlight: "പരിചരണം",
      body: [
        "Learning to care",
        "കിടപ്പിലായി പോയേക്കാവുന്ന പ്രിയപ്പെട്ടവരെ പരിചരിക്കാനുള്ള അറിവും കഴിവും നമുക്കെല്ലാവർക്കും ആവശ്യമാണ്. IPM-ന്റെ പരിശീലനത്തിലൂടെ പരിചരണം പഠിക്കാം, സന്നദ്ധപ്രവർത്തനത്തിന്റെ ഭാഗമാകാം.",
      ],
    },
    {
      illustration: "companion",
      heading: "മരണ ദുഃഖത്തിൽ കരുതലോടെ കൂടെ നിൽക്കാം!",
      highlight: "നിൽക്കാം",
      body: [
        "പ്രിയപ്പെട്ടവരുടെ വേർപാടിൽ ദുഃഖിക്കുന്നവർക്ക് വൈകാരികവും പ്രായോഗികവുമായ പിന്തുണ നൽകാൻ Bereavement Companionship Programme (BCP) വഴി പരിശീലനം നേടാം.",
      ],
    },
    {
      illustration: "tracks",
      heading: "ദിവസം വെറും 3 രൂപ!",
      highlight: "3 രൂപ",
      body: [
        "പ്രയാസമനുഭവിക്കുന്നവരുടെ വേദന ലഘൂകരിക്കാനുള്ള IPM-ന്റെ ശ്രമങ്ങളുടെ ഭാഗമാവാനും , കരുണാർദ്രതെയുടെ പാതയിൽ സുസ്ഥിരമായ കാൽപാടുകൾ പതിപ്പിച്ചു മുന്നേറാനും TRACKS WE LEAVE അവസരമൊരുക്കുന്നു .",
      ],
    },
    {
      illustration: "cafe",
      heading: "മരണത്തെക്കുറിച്ച് സംസാരിക്കാം, ജീവിതം കൂടുതൽ അർത്ഥപൂർണ്ണമാക്കാം!",
      highlight: "സംസാരിക്കാം",
      body: [
        "ജീവിതത്തിന്റെ അനിവാര്യതയാണ് മരണം! Death Café യിൽ നമുക്ക് തുറന്ന മനസ്സോടെ മരണത്തെ കുറിച്ച് സംസാരിക്കാം. ജീവിതം കൂടുതൽ അർത്ഥപൂർണ്ണമാക്കുന്നതിനെ കുറിച്ച് ആലോചിക്കാം",
      ],
    },
  ],
  contact: {
    heading: "കൂടുതൽ അറിയുന്നതിനും , IPM ന്റെ പ്രവർത്തനങ്ങളുടെ ഭാഗമാകുന്നതിനും ബന്ധപ്പെടൂ ...",
    items: [
      {
        label: "ഫോൺ",
        values: [
          { text: "+91 495 2354166", href: "tel:+914952354166" },
          { text: "7034062364", href: "tel:+917034062364" },
        ],
      },
      { label: "ഇ-മെയിൽ", values: [{ text: "palliativecare@gmail.com", href: "mailto:palliativecare@gmail.com" }] },
      {
        label: "വെബ്സൈറ്റ്",
        values: [{ text: "instituteofpalliativemedicine.org", href: "https://instituteofpalliativemedicine.org/" }],
      },
      { label: "വിലാസം", values: [{ text: "Institute of Palliative Medicine, Medical College, Kozhikkode - 673008" }] },
    ],
  },
  footer: {
    closing: "പരിചരിക്കാൻ നമുക്കെല്ലാം പഠിക്കാം. വരൂ, ഈ കരുതലിന്റെ ഭാഗമാകൂ.",
    cta: "IPM-നെ ബന്ധപ്പെടുക",
    ctaHref: "mailto:palliativecare@gmail.com",
    copyright: "ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് പാലിയേറ്റീവ് മെഡിസിൻ, കോഴിക്കോട്",
  },
};

const en: ArticleContent = {
  htmlLang: "en",
  meta: {
    title: "IPM – A message of love, just for you",
    description:
      "Palliative care, caregiver training, Bereavement Companionship and Death Café — a message from the Institute of Palliative Medicine.",
  },
  ui: {
    siteName: "IPM",
    switchAria: "Switch language to Malayalam",
    skipLink: "Skip to content",
    numberLabel: "Point",
    languageGroup: "Language",
  },
  hero: {
    kicker: "Institute of Palliative Medicine, Kozhikode",
    subtitle: "Most of us may need palliative care at some point in our lives.",
    imageAlt: "The Institute of Palliative Medicine building in Kozhikode, under a clear sky",
  },
  title: "Here is a message of love from IPM, just for you!",
  titleHighlight: "message of love",
  intro: [
    "Palliative care is an effort to relieve the suffering of people living with serious illnesses and to support them towards a peaceful and dignified death.",
    "In any community, only 10–15% of people die suddenly and unexpectedly. Most people live with serious illnesses and the challenges that come with them, especially in the later stages of life.",
  ],
  question:
    "At some point, someone close to us may need palliative care. Will we know how to care for them?",
  questionHighlight: "how to care",
  sections: [
    {
      illustration: "care",
      heading: "Caring is a Life SKill!",
      highlight: "Life SKill",
      body: [
        "Just as we learn to drive and cook, learning to care for someone who is seriously ill is an essential life skill.",
        "IPM’s caregiver training gives you the knowledge and confidence to care for a loved one. Learn these skills before you become a full-time caregiver, and be ready to volunteer with IPM’s patient care services",
      ],
    },
    {
      illustration: "companion",
      heading: "Learn to stand alongside those who have lost a loved one!",
      highlight: "stand alongside",
      body: [
        "When someone dies, their loved ones are left with a deep void in their lives.",
        "Through the Bereavement Companionship Programme (BCP), you can learn how to offer them emotional and practical support during this difficult time.",
      ],
    },
    {
      illustration: "tracks",
      heading: "Just ₹3 a day!",
      highlight: "₹3 a day",
      body: [
        "A small daily contribution can help ease the suffering of people living with serious illnesses and strengthen IPM’s efforts to care for them. In doing so, you leave lasting tracks of kindness and compassion.",
      ],
    },
    {
      illustration: "cafe",
      heading: "Let’s talk about death. Let’s make life more meaningful!",
      highlight: "talk about death",
      body: [
        "Death is a natural and inevitable part of life, we often hesitate to talk about it openly.",
        "At Death Café, we can break that silence, share our thoughts about death with open minds, and reflect on how we can make our lives more meaningful.",
      ],
    },
  ],
  contact: {
    heading: "To learn more or become part of IPM’s journey of care, get in touch with us.",
    items: [
      {
        label: "Phone",
        values: [
          { text: "+91 495 2354166", href: "tel:+914952354166" },
          { text: "7034062364", href: "tel:+917034062364" },
        ],
      },
      { label: "Email", values: [{ text: "palliativecare@gmail.com", href: "mailto:palliativecare@gmail.com" }] },
      {
        label: "Website",
        values: [{ text: "instituteofpalliativemedicine.org", href: "https://instituteofpalliativemedicine.org/" }],
      },
      { label: "Address", values: [{ text: "Institute of Palliative Medicine, Medical College, Kozhikode - 673008" }] },
    ],
  },
  footer: {
    closing: "Every one of us can learn to care. Come, be a part of it.",
    cta: "Contact",
    ctaHref: "mailto:palliativecare@gmail.com",
    copyright: "Institute of Palliative Medicine, Kozhikode",
  },
};

export const article: Record<Lang, ArticleContent> = { ml, en };
