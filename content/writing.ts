import type { Locale } from "@/lib/i18n";
import type { ArticleSlug } from "@/lib/articles";
import { facts } from "@/lib/facts";
import { storeContent, type StoreContent } from "./store";

// Guides to the iYouth Store. Every fact comes from the store brochure (content/store.ts);
// lists and the notices are read from there so the two cannot drift apart.

/** Shown on each article and sent to search engines; bump only when an article's text changes. */
export const PUBLISHED = "2026-12-17T00:00:00+05:30";


export type ArticleSection = {
  heading: string;
  body?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
};

export type Article = { slug: ArticleSlug; title: string; description: string; lead: string; sections: ArticleSection[] };

export type WritingContent = {
  meta: { title: string; description: string };
  hero: { kicker: string; title: string; note: string };
  labels: { published: string; source: string; sourceName: string; store: string; more: string; all: string };
  articles: Article[];
};

const n = facts.liveStores;
const pair = (items: { title: string; body: string }[]) => items.map((i) => `${i.title}: ${i.body}`);

const enText = {
  what: {
    title: "What is an iYouth Store?",
    description: `An iYouth Store is a multi-category retail store that its owner runs, on a model built by iYouth Pvt. Ltd. More than ${n} run in Bilaspur district.`,
    lead: "An iYouth Store is a retail shop that sells products from many categories under one roof. The owner runs it as their own business. iYouth Pvt. Ltd. provides the model, the store setup, the supply and the training.",
    startH: "Where it started",
    villages: "Stores are open in villages including Khairi, Moru (Takhatpur), Chatouna, Belgahana and Khurdur.",
    open: "The pilot is complete. Anyone aged 18 or over can now open a store, in a village or in Bilaspur city.",
    who: "iYouth Store runs in partnership with District Administration, Bilaspur and the Chhattisgarh Youth Federation. It is run by iYouth Pvt. Ltd., a private company, and is not a government scheme.",
    modelH: "What the model includes",
    modelP: "Every store is built on the same six parts.",
    peopleH: "Who can open one",
    needsH: "What an owner needs",
    stepsH: "Nine steps from application to opening",
    supportH: "After the store opens",
    applyH: "How to apply",
  },
  cost: {
    title: "What an iYouth Store costs: ₹3.50 lakh or ₹5.00 lakh",
    description: "An iYouth Store costs ₹3.50 lakh in the Basic format or ₹5.00 lakh in the Standard format. Each amount covers the store setup and the first inventory.",
    lead: "There are two formats. The Basic Store needs a total investment of ₹3.50 lakh and the Standard Store ₹5.00 lakh. Each amount covers setting up the store and buying its first inventory.",
    splitH: "How each amount is split",
    tableH: "The two formats side by side",
    stockH: "What the inventory budget buys",
    besidesH: "What an owner needs besides the money",
    besides: "The owner provides the shop: their own or a rented space of at least 150 to 200 sq ft. The owner must be 18 or older.",
    incomeH: "No income is guaranteed",
  },
  questions: {
    title: "iYouth Store: questions people ask before applying",
    description: "Plain answers on who can open an iYouth Store, the space it needs, the sample kit, choosing stock, support after opening and how to apply.",
    lead: "These are the questions that come up before someone applies for an iYouth Store, answered from the current store brochure.",
    who: "Who can open an iYouth Store?",
    space: "How much space does a store need?",
    spaceA: "A shop of at least 150 to 200 sq ft. It can be your own or rented.",
    family: "Can a family run a store together?",
    familyA: "Yes. A husband and wife, or a family, can run the store together.",
    existing: "Can an existing shop become an iYouth Store?",
    existingA: "Yes. An existing shopkeeper can turn their shop into a multi-category retail store.",
    cost: "How much does it cost?",
    kit: "What is the sample kit?",
    stock: "How do I choose my stock?",
    after: "What help is there after the store opens?",
    where: "Where are stores running now?",
    scheme: "Is it a government scheme?",
    income: "Is income guaranteed?",
    apply: "How do I apply?",
  },
  apply: `Applications are taken on info.iyouthstore.in. The store helpline is ${facts.storeHelpline}.`,
};

const hiText: typeof enText = {
  what: {
    title: "iYouth Store क्या है?",
    description: `iYouth Store एक मल्टी-कैटेगरी रिटेल स्टोर है जिसे उद्यमी खुद चलाता है। मॉडल iYouth Pvt. Ltd. ने तैयार किया है। बिलासपुर जिले में ${n} से अधिक स्टोर चल रहे हैं।`,
    lead: "iYouth Store एक रिटेल दुकान है जहाँ एक ही छत के नीचे कई श्रेणियों के उत्पाद मिलते हैं। उद्यमी इसे अपने व्यवसाय के रूप में चलाता है। iYouth Pvt. Ltd. मॉडल, स्टोर सेटअप, आपूर्ति और प्रशिक्षण देता है।",
    startH: "शुरुआत कहाँ से हुई",
    villages: "खैरी, मोरू (तखतपुर), चटौना, बेलगहना और खुर्दूर सहित कई गाँवों में स्टोर खुल चुके हैं।",
    open: "पायलट फेज़ पूरा हो चुका है। अब 18 वर्ष या उससे अधिक उम्र का कोई भी व्यक्ति स्टोर खोल सकता है, गाँव में हो या बिलासपुर शहर में।",
    who: "iYouth Store जिला प्रशासन, बिलासपुर और छत्तीसगढ़ यूथ फेडरेशन के साथ साझेदारी में चलता है। इसे iYouth Pvt. Ltd. नाम की प्राइवेट कंपनी चलाती है; यह सरकारी योजना नहीं है।",
    modelH: "मॉडल में क्या शामिल है",
    modelP: "हर स्टोर इन्हीं छह बातों पर बना है।",
    peopleH: "कौन खोल सकता है",
    needsH: "उद्यमी को क्या चाहिए",
    stepsH: "आवेदन से शुरुआत तक नौ कदम",
    supportH: "स्टोर खुलने के बाद",
    applyH: "आवेदन कैसे करें",
  },
  cost: {
    title: "iYouth Store की लागत: ₹3.50 लाख या ₹5.00 लाख",
    description: "iYouth Store की लागत बेसिक फॉर्मेट में ₹3.50 लाख और स्टैंडर्ड फॉर्मेट में ₹5.00 लाख है। इस राशि में स्टोर सेटअप और पहली इन्वेंटरी दोनों शामिल हैं।",
    lead: "दो फॉर्मेट हैं। बेसिक स्टोर में कुल निवेश ₹3.50 लाख है और स्टैंडर्ड स्टोर में ₹5.00 लाख। इस राशि में स्टोर का सेटअप और पहली इन्वेंटरी दोनों शामिल हैं।",
    splitH: "राशि कैसे बँटती है",
    tableH: "दोनों फॉर्मेट की तुलना",
    stockH: "इन्वेंटरी बजट से क्या मिलता है",
    besidesH: "पूँजी के अलावा क्या चाहिए",
    besides: "दुकान की जगह उद्यमी की होती है: अपनी या किराए की, कम से कम 150-200 sq ft। उम्र 18 वर्ष या उससे अधिक होनी चाहिए।",
    incomeH: "आय की कोई गारंटी नहीं",
  },
  questions: {
    title: "iYouth Store: आवेदन से पहले पूछे जाने वाले सवाल",
    description: "कौन iYouth Store खोल सकता है, कितनी जगह चाहिए, सैंपल किट क्या है, उत्पाद कैसे चुनें, खुलने के बाद क्या सहयोग मिलता है और आवेदन कैसे करें: सीधे जवाब।",
    lead: "ये वे सवाल हैं जो iYouth Store के लिए आवेदन करने से पहले पूछे जाते हैं। जवाब स्टोर के मौजूदा ब्रोशर से लिए गए हैं।",
    who: "iYouth Store कौन खोल सकता है?",
    space: "स्टोर के लिए कितनी जगह चाहिए?",
    spaceA: "कम से कम 150-200 sq ft की दुकान। यह अपनी हो सकती है या किराए की।",
    family: "क्या परिवार मिलकर स्टोर चला सकता है?",
    familyA: "हाँ। पति-पत्नी या परिवार मिलकर भी यह स्टोर चला सकते हैं।",
    existing: "क्या मौजूदा दुकान iYouth Store बन सकती है?",
    existingA: "हाँ। मौजूदा दुकानदार अपनी दुकान को मल्टी-कैटेगरी रिटेल स्टोर में अपग्रेड कर सकते हैं।",
    cost: "कितना खर्च आता है?",
    kit: "सैंपल किट क्या है?",
    stock: "मैं अपने उत्पाद कैसे चुनूँ?",
    after: "स्टोर खुलने के बाद क्या सहयोग मिलता है?",
    where: "अभी स्टोर कहाँ चल रहे हैं?",
    scheme: "क्या यह सरकारी योजना है?",
    income: "क्या आय की गारंटी है?",
    apply: "आवेदन कैसे करें?",
  },
  apply: `आवेदन info.iyouthstore.in पर लिए जाते हैं। स्टोर हेल्पलाइन: ${facts.storeHelpline}।`,
};

function build(s: StoreContent, t: typeof enText): Article[] {
  const [, , , incomeFaq, schemeFaq] = s.faq.items;
  const costFaq = s.faq.items[1];
  return [
    {
      slug: "what-is-iyouth-store",
      title: t.what.title,
      description: t.what.description,
      lead: t.what.lead,
      sections: [
        { heading: t.what.startH, body: [s.pilot.body, t.what.villages, t.what.open, t.what.who] },
        { heading: t.what.modelH, body: [t.what.modelP], list: pair(s.model.items) },
        { heading: t.what.peopleH, body: [s.who.lead], list: pair(s.who.people) },
        { heading: t.what.needsH, list: pair(s.who.needs) },
        { heading: t.what.stepsH, list: pair(s.steps.items), ordered: true },
        { heading: t.what.supportH, body: [s.support.lead], list: pair(s.support.items) },
        { heading: t.what.applyH, body: [t.apply] },
      ],
    },
    {
      slug: "iyouth-store-cost",
      title: t.cost.title,
      description: t.cost.description,
      lead: t.cost.lead,
      sections: [
        { heading: t.cost.splitH, list: s.formats.summary.map((f) => `${f.name}: ${f.sum}`) },
        { heading: t.cost.tableH, table: { head: s.formats.head, rows: s.formats.rows }, body: [s.formats.difference] },
        { heading: t.cost.stockH, body: [s.inventory.lead, s.inventory.kit] },
        { heading: t.cost.besidesH, body: [t.cost.besides] },
        { heading: t.cost.incomeH, body: [s.formats.disclaimer] },
      ],
    },
    {
      slug: "iyouth-store-questions",
      title: t.questions.title,
      description: t.questions.description,
      lead: t.questions.lead,
      sections: [
        { heading: t.questions.who, body: [t.what.open, s.who.lead] },
        { heading: t.questions.space, body: [t.questions.spaceA] },
        { heading: t.questions.family, body: [t.questions.familyA] },
        { heading: t.questions.existing, body: [t.questions.existingA] },
        { heading: t.questions.cost, body: [costFaq.a] },
        { heading: t.questions.kit, body: [s.inventory.kit] },
        { heading: t.questions.stock, body: [s.inventory.lead], list: pair(s.inventory.steps), ordered: true },
        { heading: t.questions.after, body: [s.support.lead] },
        { heading: t.questions.where, body: [s.pilot.body, t.what.villages] },
        { heading: t.questions.scheme, body: [schemeFaq.a] },
        { heading: t.questions.income, body: [incomeFaq.a, s.formats.disclaimer] },
        { heading: t.questions.apply, body: [t.apply] },
      ],
    },
  ];
}

const en: WritingContent = {
  meta: {
    title: "Writing: plain guides to the iYouth Store",
    description: "Short guides to the iYouth Store: what it is, what the Basic and Standard formats cost, and what people ask before they apply, with figures from the brochure.",
  },
  hero: {
    kicker: "Writing",
    title: "Plain guides to the iYouth Store",
    note: "What the store is, what it costs and what people ask before they apply. Every figure comes from the current store brochure.",
  },
  labels: {
    published: "Published",
    source: "Source",
    sourceName: "iYouth Store brochure, November 2026 (PDF)",
    store: "See the iYouth Store page",
    more: "More guides",
    all: "All guides",
  },
  articles: build(storeContent.en, enText),
};

const hi: WritingContent = {
  meta: {
    title: "लेख: iYouth Store की सीधी जानकारी",
    description: "iYouth Store पर छोटे लेख: स्टोर क्या है, बेसिक और स्टैंडर्ड फॉर्मेट की लागत कितनी है और आवेदन से पहले लोग क्या पूछते हैं। आँकड़े स्टोर के ब्रोशर से हैं।",
  },
  hero: {
    kicker: "लेख",
    title: "iYouth Store की सीधी जानकारी",
    note: "स्टोर क्या है, लागत कितनी है और आवेदन से पहले लोग क्या पूछते हैं। हर आँकड़ा स्टोर के मौजूदा ब्रोशर से लिया गया है।",
  },
  labels: {
    published: "प्रकाशित",
    source: "स्रोत",
    sourceName: "iYouth Store ब्रोशर, नवंबर 2026 (PDF)",
    store: "iYouth Store पेज देखें",
    more: "और लेख",
    all: "सभी लेख",
  },
  articles: build(storeContent.hi, hiText),
};

export const writingContent: Record<Locale, WritingContent> = { en, hi };
