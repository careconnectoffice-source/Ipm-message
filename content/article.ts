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
    "ഏതൊരു സമൂഹത്തിലും 10–15% ആളുകൾ മാത്രമാണ് അപ്രതീക്ഷിതമായി, പെട്ടന്ന് മരണപ്പെടുന്നത്. ബാക്കിയുള്ളവരിൽ മിക്കപേർക്കും ജീവിതത്തിന്റെ അവസാന ഘട്ടത്തിൽ ഗുരുതര രോഗങ്ങളോടും അവയുണ്ടാക്കുന്ന പ്രയാസങ്ങളോടും ഒപ്പം ജീവിക്കേണ്ടി വരും. അത്തരം സാഹചര്യങ്ങളിൽ രോഗിക്കും കുടുംബത്തിനും കരുതലും പിന്തുണയും ആവശ്യമാണ്.",
  ],
  question:
    "നാളെ നമ്മുടെ വീട്ടിലും, നമ്മുടെ പ്രിയപ്പെട്ടവരിൽ ഒരാൾക്കെങ്കിലും പാലിയേറ്റീവ് കെയർ ആവശ്യമായി വരും. അങ്ങനെയൊരാളെ പരിചരിക്കാൻ നമുക്ക് അറിയാമോ?",
  questionHighlight: "പരിചരിക്കാൻ",
  sections: [
    {
      illustration: "care",
      heading: "പരിചരണം ഒരു ജീവിത നൈപുണിയാണ് (life skill), ഐ പി എം താങ്കൾക്ക് അതിനുള്ള പരിശീലനം നൽകും",
      highlight: "ജീവിത നൈപുണിയാണ്",
      body: [
        "കുട്ടികളെ നോക്കുക, ഭക്ഷണം പാകം ചെയ്യുക തുടങ്ങി ഒരു കുടുംബം മുന്നോട്ടു പോവാൻ അവശ്യം വേണ്ട നിരവധി കഴിവുകളുണ്ട്. അതുപോലെതന്നെയാണ് കിടപ്പുരോഗിയെ പരിചരിക്കാനുള്ള കഴിവും. IPM-ൽ സംഘടിപ്പിക്കുന്ന പരിചരണ പരിശീലനങ്ങളിൽ വഴി പരിചരണത്തിനുള്ള പ്രാപ്തി നേടാം",
        "ഒരു കാര്യം ഓർക്കുക: ഒരു മുഴുവൻ സമയ പരിചാരകനോ പരിചാരകയോ ആയി മാറിക്കഴിഞ്ഞാൽ പിന്നെ പരിശീലനത്തിനായി സമയം മാറ്റിവയ്ക്കാൻ ഉണ്ടാവണമെന്നില്ല. അതിനാൽ പരിചരണത്തെ കുറിച്ചുള്ള അറിവുകൾ എത്രയും നേരത്തെ നേടാൻ ആയാൽ അത്രയും നല്ലത്!",
        "പരിശീലനത്തിനുശേഷം IPM-ന്റെ OP, IP, Home Care പ്രവർത്തനങ്ങളിൽ സന്നദ്ധപ്രവർത്തകരായി പങ്കുചേരാനും അവസരം ഉണ്ടാകും.",
      ],
    },
    {
      illustration: "companion",
      highlight: "നിൽക്കാനും",
      heading: "പ്രിയപ്പെട്ടവരെ നഷ്ടപ്പെട്ടവർക്കൊപ്പം നിൽക്കാനും നമുക്ക് പഠിക്കാം",
      body: [
        "മരണം ഒരാളുടെ ജീവിതം അവസാനിപ്പിക്കുമ്പോൾ, അത് പ്രിയപ്പെട്ടവരുടെ ജീവിതത്തിൽ വലിയൊരു ശൂന്യത അവശേഷിപ്പിക്കുന്നു.",
        "പ്രിയപ്പെട്ടവരെ നഷ്ടപ്പെട്ടവരോട് എങ്ങനെ സംസാരിക്കാം? അവരുടെ ദുഃഖത്തെ എങ്ങനെ മനസ്സിലാക്കാം? അവർക്ക് പ്രായോഗികവും വൈകാരികവുമായ പിന്തുണ എങ്ങനെ നൽകാം?",
        "ഇതെല്ലാം പഠിക്കാനുള്ള അവസരങ്ങൾ IPM-ലുണ്ട്. Bereavement Companionship പരിശീലനങ്ങളിലൂടെയും മറ്റ് പ്രവർത്തനങ്ങളിലൂടെയും മരണ ദുഃഖം പേറുന്ന മനുഷ്യർക്കൊപ്പം നിൽക്കാനുള്ള കഴിവ് നമുക്ക് വളർത്തിയെടുക്കാം.",
      ],
    },
    {
      illustration: "cafe",
      highlight: "സംസാരിക്കാം.",
      heading: "മരണത്തെക്കുറിച്ച് സംസാരിക്കാം. ജീവിതത്തെ കൂടുതൽ മനസ്സിലാക്കാം.",
      notes: [
        {
          label: "Death Café",
          text: "മരണം, മരണത്തെ നേരിടൽ, ജീവിതത്തിന്റെ അർത്ഥം തുടങ്ങിയ വിഷയങ്ങൾ തുറന്ന മനസ്സോടെ സംസാരിക്കാനും ചർച്ച ചെയ്യാനുമുള്ള വേദി.",
        },
      ],
    },
    {
      illustration: "tracks",
      highlight: "3 രൂപ",
      heading: "ഒരു ദിവസം വെറും 3 രൂപ മതി, ഒരാളുടെ വേദനക്ക് ശമനം കാണാൻ!!",
      notes: [
        {
          label: "TRACKS WE LEAVE – നമ്മൾ അവശേഷിപ്പിക്കുന്ന കാൽപ്പാടുകൾ",
          text: "ദിവസം വെറും മൂന്ന് രൂപ മാറ്റി വെച്ച്, വേദനക്ക് ശമനം കാണാനുള്ള ഐ പി എമ്മിന്റെ പരിശ്രമങ്ങളിൽ പങ്കാളിയായി, കരുണാർദ്രതയുടെയും സഹാനുഭൂതിയുടെയും വഴിയിൽ സ്ഥിരമായൊരു അടയാളം അവശേഷിപ്പിക്കാനുള്ള അവസരം.",
        },
      ],
    },
  ],
  contact: {
    heading: "ഐ പി എമ്മിന്റെ പ്രവർത്തനങ്ങളെ കുറിച്ച് കൂടുതൽ അറിയാനും, പങ്കെടുക്കാനും:",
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
    "In any society, only 10–15% of people die suddenly and unexpectedly. Most of the rest will have to live through serious illnesses, and the difficulties they bring, in the final stage of life. In such situations, both the patient and the family need care and support.",
  ],
  question:
    "Tomorrow, someone in our own home, at least one of our loved ones, will need palliative care. Do we know how to care for such a person?",
  questionHighlight: "how to care",
  sections: [
    {
      illustration: "care",
      heading: "Caregiving is a life skill, and IPM will train you in it.",
      highlight: "a life skill",
      body: [
        "Caring for children and cooking are among the many skills a family needs to keep going. The ability to care for a bedridden patient is just like that. You can gain this ability through the caregiving trainings organized at IPM.",
        "One thing to remember: Once you become a full-time caregiver, you may not have time left for training. So the earlier you can acquire knowledge about caregiving, the better!",
        "After the training, there will also be an opportunity to join IPM's OP (outpatient), IP (inpatient) and Home Care activities as a volunteer.",
      ],
    },
    {
      illustration: "companion",
      highlight: "stand with",
      heading: "Let us also learn to stand with those who have lost loved ones",
      body: [
        "When death ends a person's life, it leaves a great void in the lives of their loved ones.",
        "How can we talk to those who have lost loved ones? How can we understand their grief? How can we give them practical and emotional support?",
        "IPM offers opportunities to learn all of this. Through Bereavement Companionship trainings and other activities, we can develop the ability to stand alongside people who carry the grief of loss.",
      ],
    },
    {
      illustration: "cafe",
      highlight: "understand life",
      heading: "Let's talk about death. Let's understand life better.",
      notes: [
        {
          label: "Death Café",
          text: "A forum to talk and discuss openly about death, coping with death, the meaning of life and similar topics.",
        },
      ],
    },
    {
      illustration: "tracks",
      highlight: "₹3 a day",
      heading: "Just ₹3 a day is enough to bring relief to someone's pain!!",
      notes: [
        {
          label: "TRACKS WE LEAVE",
          text: "An opportunity to set aside just three rupees a day, join IPM's efforts to bring relief from pain, and leave a lasting mark on the path of compassion and empathy.",
        },
      ],
    },
  ],
  contact: {
    heading: "To know more about IPM's activities and to participate:",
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
    cta: "Join / Contact IPM",
    ctaHref: "mailto:palliativecare@gmail.com",
    copyright: "Institute of Palliative Medicine, Kozhikode",
  },
};

export const article: Record<Lang, ArticleContent> = { ml, en };
