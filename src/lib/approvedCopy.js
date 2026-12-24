// Approved homepage and /exotic-car-financing copy. Applied after the Sanity
// fetch so the visible pages, FAQ text, and FAQPage JSON-LD stay in lockstep
// until the same strings are published in Studio.

const HOME_EYEBROW = 'Exotic & luxury car financing';
const HOME_SECTION_HEADING = 'What exotic car financing looks like here';
const HOME_FAQ_QUESTION = 'What is exotic car financing?';
const HOME_FAQ_ANSWER = "It's specialized financing for supercars, hypercars, and top-end luxury vehicles that standard lenders struggle to value. We underwrite each car's exact spec, history, and real market comps across dealer, private-party, auction, lease buyout, and refinance deals.";

const EXOTIC_EYEBROW = 'How it works';
const EXOTIC_DETAILS_INTRO = "An exotic car loan lives and dies on the details, so expect questions a normal auto lender wouldn't ask:";
const EXOTIC_DETAILS_HEADING = "What we'll want to know about the car";

function span(key, text, marks = []) {
  return { _key: key, _type: 'span', marks, text };
}

function block(key, children, markDefs = []) {
  return { _key: key, _type: 'block', style: 'normal', markDefs, children };
}

function pageLink(key, pageSlug) {
  return { _key: key, _type: 'link', linkType: 'page', pageSlug };
}

function faqAnswer(text) {
  return [block('faqWhatIsExoticA', [span('faqWhatIsExoticAs', text)])];
}

const HOME_SECTION = {
  _key: 'homeExoticFinancingOverview',
  _type: 'highlightsBlock',
  heading: HOME_SECTION_HEADING,
  description: [
    block('homeExoticP1', [span('homeExoticP1s', 'Exotic and luxury car financing works best when the lender knows the car. Instead of relying on generic book values, we look at the exact spec, options, service history, and real comparable sales.')]),
    block('homeExoticP2', [span('homeExoticP2s', 'We finance Ferrari, Lamborghini, Porsche, McLaren, Bentley, Aston Martin, Rolls-Royce, and hypercars across dealer, private-party, and auction purchases, plus lease buyouts and cash-out refinances.')]),
    block(
      'homeExoticP3',
      [span('homeExoticP3s1', 'See the full list on our '), span('homeExoticP3s2', 'vehicles page', ['homeExoticLinkVehicles']), span('homeExoticP3s3', ', or read '), span('homeExoticP3s4', 'how an exotic car loan works', ['homeExoticLinkHub']), span('homeExoticP3s5', ' for the full breakdown.')],
      [pageLink('homeExoticLinkVehicles', 'vehicles'), pageLink('homeExoticLinkHub', 'exotic-car-financing')],
    ),
  ],
};

const HOME_FAQ_ITEM = {
  _key: 'faqWhatIsExotic',
  _type: 'faqItem',
  question: HOME_FAQ_QUESTION,
  answer: faqAnswer(HOME_FAQ_ANSWER),
};

const EXOTIC_INTRO = [
  block(
    'exoticIntroP1',
    [span('exoticIntroS1', "Most lenders see a depreciating asset. We see an F40. Here's how an exotic car loan works at Rizz, from what we finance to what to have ready. For the quick overview, see our "), span('exoticIntroS2', 'exotic car financing', ['exoticIntroLinkHome']), span('exoticIntroS3', ' homepage.')],
    [pageLink('exoticIntroLinkHome', 'home')],
  ),
];

function applyHome(blocks) {
  const withEyebrow = blocks.map((item) => (item._type === 'hero' ? { ...item, eyebrow: HOME_EYEBROW } : item));
  const hasSection = withEyebrow.some((item) => item.heading === HOME_SECTION_HEADING);
  const speaksCarIndex = withEyebrow.findIndex((item) => item._type === 'highlightsBlock' && item.heading === 'A lender that speaks car.');
  const testimonialsIndex = withEyebrow.findIndex((item) => item._type === 'testimonialsBlock');
  const insertAt = speaksCarIndex >= 0 ? speaksCarIndex + 1 : testimonialsIndex;
  const withSection = hasSection || insertAt < 0 ? withEyebrow : [...withEyebrow.slice(0, insertAt), HOME_SECTION, ...withEyebrow.slice(insertAt)];

  return withSection.map((item) => {
    if (item._type !== 'faqBlock') return item;
    const items = item.items ?? [];
    if (items.some((faq) => faq.question === HOME_FAQ_QUESTION)) {
      return { ...item, items: items.map((faq) => (faq.question === HOME_FAQ_QUESTION ? { ...faq, answer: faqAnswer(HOME_FAQ_ANSWER) } : faq)) };
    }
    return { ...item, items: [HOME_FAQ_ITEM, ...items] };
  });
}

function applyExotic(blocks) {
  return blocks.map((item) => {
    if (item._type === 'textHero') return { ...item, eyebrow: EXOTIC_EYEBROW, richSubText: EXOTIC_INTRO };
    if (item._type === 'iconCardsBlock' && item.heading === EXOTIC_DETAILS_HEADING) return { ...item, description: EXOTIC_DETAILS_INTRO };
    return item;
  });
}

export function applyApprovedCopy(slug, page) {
  if (!page?.pageBuilder) return page;
  if (slug === 'home') return { ...page, pageBuilder: applyHome(page.pageBuilder) };
  if (slug === 'exotic-car-financing') return { ...page, pageBuilder: applyExotic(page.pageBuilder) };
  return page;
}
