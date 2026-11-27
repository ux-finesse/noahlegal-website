/**
 * Every fixed piece of wording on the site, editable in Sanity under "Page text".
 * The values below are the defaults used until (or unless) they are changed in Sanity.
 *
 * Wrap words in *asterisks* to show them in the site's italic accent style,
 * e.g. "Thinking ahead of *the market.*"
 */

export type Pair = { title: string; text: string };

type FieldKind = "string" | "text" | "list" | "pairs";
type Group = "global" | "home" | "firm" | "expertise" | "practice" | "people" | "insights" | "careers" | "contact" | "seo";

type Spec = { kind: FieldKind; group: Group; title: string; help?: string };

const s = (group: Group, title: string, help?: string): Spec => ({ kind: "string", group, title, help });
const t = (group: Group, title: string, help?: string): Spec => ({ kind: "text", group, title, help });

/** Field definitions — used to build the Sanity schema and the TypeScript type. */
export const copySpec = {
  // Navigation & footer
  navExpertise: s("global", "Nav: Expertise"),
  navFirm: s("global", "Nav: The Firm"),
  navPeople: s("global", "Nav: Our People"),
  navInsights: s("global", "Nav: Insights"),
  navCareers: s("global", "Nav: Careers"),
  ctaLabel: s("global", "Main button label", "Used for the meeting button in the header and across the site."),
  footerNewsletter: s("global", "Footer: newsletter line"),
  footerExpertiseHeading: s("global", "Footer: Expertise heading"),
  footerFirmHeading: s("global", "Footer: Firm heading"),
  footerOfficeHeading: s("global", "Footer: Office heading"),
  footerAbout: s("global", "Footer: About link"),
  footerContact: s("global", "Footer: Contact link"),

  // Home
  homeHeroTitle: s("home", "Hero heading"),
  homeHeroIntro: t("home", "Hero paragraph"),
  homeHeroPrimary: s("home", "Hero: first button"),
  homeHeroSecondary: s("home", "Hero: second button"),
  homeFirmEyebrow: s("home", "Firm section: label"),
  homeFirmStatement: t("home", "Firm section: statement"),
  homeFirmLink: s("home", "Firm section: link"),
  homeExpertiseEyebrow: s("home", "Expertise section: label"),
  homeExpertiseTitle: s("home", "Expertise section: heading"),
  homeExpertiseLink: s("home", "Expertise section: link"),
  homePeopleEyebrow: s("home", "People section: label"),
  homePeopleTitle: s("home", "People section: heading"),
  homePeopleLink: s("home", "People section: link"),
  homeInsightsEyebrow: s("home", "Insights section: label"),
  homeInsightsTitle: s("home", "Insights section: heading"),
  homeInsightsLink: s("home", "Insights section: link"),
  homeRecognitionLabel: s("home", "Recognition strip: label"),
  homeCtaTitle: t("home", "Closing heading"),
  homeCtaSecondary: s("home", "Closing: second button"),

  // The Firm
  firmEyebrow: s("firm", "Page label"),
  firmTitle: s("firm", "Page heading"),
  firmStoryEyebrow: s("firm", "Story: label"),
  firmStoryStatement: t("firm", "Story: statement"),
  firmValuesEyebrow: s("firm", "Values: label"),
  firmValuesTitle: s("firm", "Values: heading"),
  firmValues: { kind: "pairs", group: "firm", title: "Values" },
  firmQuoteEyebrow: s("firm", "Senior partner: label"),
  firmCtaTitle: s("firm", "Closing heading"),
  firmCtaButton: s("firm", "Closing button"),

  // Expertise
  expertiseEyebrow: s("expertise", "Page label"),
  expertiseTitle: s("expertise", "Page heading", "Use {count} to show the number of practice areas."),
  expertiseIntro: t("expertise", "Page intro"),
  sectorsEyebrow: s("expertise", "Sectors: label"),
  sectorsTitle: s("expertise", "Sectors: heading"),
  sectors: { kind: "list", group: "expertise", title: "Sectors" },
  expertiseCtaTitle: s("expertise", "Closing heading"),

  // Practice area pages
  practiceOverviewHeading: s("practice", "Overview heading"),
  practiceContactsHeading: s("practice", "Key contacts heading"),
  practiceQuestionsTitle: s("practice", "Contacts card: question"),
  practiceQuestionsText: s("practice", "Contacts card: text"),
  practiceExperienceHeading: s("practice", "Representative experience heading"),
  practiceRelatedHeading: s("practice", "Related insights heading"),
  practiceCtaTitle: s("practice", "Closing heading", "Use {area} for the practice area's name."),

  // Our People
  peopleEyebrow: s("people", "Page label"),
  peopleTitle: s("people", "Page heading"),
  peopleIntro: t("people", "Page intro"),
  personBioHeading: s("people", "Profile: Biography heading"),
  personEducationHeading: s("people", "Profile: Education heading"),
  personBarsHeading: s("people", "Profile: Bars heading"),
  personMembershipHeading: s("people", "Profile: Membership heading"),
  personPracticesHeading: s("people", "Profile: Practice areas heading"),
  personPublicationsHeading: s("people", "Profile: Publications heading"),
  personMorePeopleHeading: s("people", "Profile: More people heading"),

  // Insights
  insightsEyebrow: s("insights", "Page label"),
  insightsTitle: s("insights", "Page heading"),
  insightsNewsletterTitle: s("insights", "Newsletter heading"),
  articleDisclaimer: t("insights", "Article: disclaimer"),
  articleMoreTitle: s("insights", "Article: 'More on' heading", "Use {topic} for the practice area."),
  articleMoreButton: s("insights", "Article: 'More on' button"),
  articleNewsletterTitle: s("insights", "Article: newsletter heading"),

  // Careers
  careersEyebrow: s("careers", "Page label"),
  careersTitle: s("careers", "Page heading"),
  careersIntro: t("careers", "Page intro"),
  careersButton: s("careers", "Hero button"),
  careersWhyEyebrow: s("careers", "Benefits: label"),
  careersWhyTitle: s("careers", "Benefits: heading"),
  careersPerks: { kind: "pairs", group: "careers", title: "Benefits" },
  careersRolesEyebrow: s("careers", "Open roles: label"),
  careersRolesTitle: s("careers", "Open roles: heading"),
  careersCtaTitle: s("careers", "Closing heading"),
  careersCtaText: t("careers", "Closing text"),
  careersCtaButton: s("careers", "Closing button"),

  // Contact
  contactEyebrow: s("contact", "Page label"),
  contactTitle: s("contact", "Page heading"),

  // Search & sharing (Google results and link previews)
  seoHomeTitle: s("seo", "Home: search title", "Shown in Google and link previews. Aim for under 60 characters."),
  seoHomeDescription: t("seo", "Home: search description", "Also used for any page without its own description. Aim for 120–160 characters."),
  seoFirmDescription: t("seo", "The Firm: search description"),
  seoExpertiseDescription: t("seo", "Expertise: search description"),
  seoPeopleDescription: t("seo", "Our People: search description"),
  seoInsightsDescription: t("seo", "Insights: search description"),
  seoCareersDescription: t("seo", "Careers: search description"),
  seoContactDescription: t("seo", "Contact: search description"),
} satisfies Record<string, Spec>;

type SpecMap = typeof copySpec;
export type Copy = {
  [K in keyof SpecMap]: SpecMap[K]["kind"] extends "list" ? string[] : SpecMap[K]["kind"] extends "pairs" ? Pair[] : string;
};

export const copyGroups: { name: Group; title: string }[] = [
  { name: "global", title: "Navigation & footer" },
  { name: "home", title: "Home" },
  { name: "firm", title: "The Firm" },
  { name: "expertise", title: "Expertise" },
  { name: "practice", title: "Practice area pages" },
  { name: "people", title: "Our People" },
  { name: "insights", title: "Insights" },
  { name: "careers", title: "Careers" },
  { name: "contact", title: "Contact" },
  { name: "seo", title: "Search & sharing" },
];

export const defaultCopy: Copy = {
  navExpertise: "Expertise",
  navFirm: "The Firm",
  navPeople: "Our People",
  navInsights: "Latest insights",
  navCareers: "Careers",
  ctaLabel: "Request a meeting",
  footerNewsletter: "Legal updates and insights, delivered monthly.",
  footerExpertiseHeading: "Expertise",
  footerFirmHeading: "Firm",
  footerOfficeHeading: "Office",
  footerAbout: "About",
  footerContact: "Contact",

  homeHeroTitle: "Clear counsel.",
  homeHeroIntro: "NOAH LEGAL advises businesses, lenders and investors on the transactions, disputes and regulation that shape their growth.",
  homeHeroPrimary: "About us",
  homeHeroSecondary: "Our expertise",
  homeFirmEyebrow: "The Firm",
  homeFirmStatement: "We take on complex matters and make them *simple to act on* — with discretion, rigour and a commercial eye.",
  homeFirmLink: "About the firm",
  homeExpertiseEyebrow: "Expertise",
  homeExpertiseTitle: "Where we *practise*",
  homeExpertiseLink: "All practice areas",
  homePeopleEyebrow: "Our People",
  homePeopleTitle: "The *counsel* behind the work",
  homePeopleLink: "All lawyers",
  homeInsightsEyebrow: "Latest insights",
  homeInsightsTitle: "Thinking ahead of *the market*",
  homeInsightsLink: "All insights",
  homeRecognitionLabel: "Memberships & recognition",
  homeCtaTitle: "Bring us the hard question. We’ll bring a *clear answer.*",
  homeCtaSecondary: "Contact us",

  firmEyebrow: "The Firm",
  firmTitle: "A firm built for the *long view.*",
  firmStoryEyebrow: "Our story",
  firmStoryStatement: "[One-sentence statement of why the firm was founded and who it serves.]",
  firmValuesEyebrow: "What guides us",
  firmValuesTitle: "Our *values*",
  firmValues: [
    { title: "Clarity", text: "Advice a board can act on, written in plain language." },
    { title: "Discretion", text: "Client matters stay confidential, always." },
    { title: "Rigour", text: "Every position tested before it reaches the client." },
    { title: "Commercial sense", text: "The law in service of the deal, not in its way." },
  ],
  firmQuoteEyebrow: "From the senior partner",
  firmCtaTitle: "Meet the people *behind the work.*",
  firmCtaButton: "Our people",

  expertiseEyebrow: "Expertise",
  expertiseTitle: "{count} practices. *One* standard.",
  expertiseIntro: "Partner-led teams that work across practices, so clients get one joined-up answer rather than a dozen separate opinions.",
  sectorsEyebrow: "Sectors",
  sectorsTitle: "Industries we *know well*",
  sectors: ["Financial services", "Fintech", "Oil & gas", "Power & renewables", "Telecoms", "Real estate", "Aviation", "Manufacturing", "Public sector"],
  expertiseCtaTitle: "Not sure which practice fits? *Start with a conversation.*",

  practiceOverviewHeading: "Overview",
  practiceContactsHeading: "Key contacts",
  practiceQuestionsTitle: "Have questions?",
  practiceQuestionsText: "For definitive guidance, schedule a conversation.",
  practiceExperienceHeading: "Representative experience",
  practiceRelatedHeading: "Related insights",
  practiceCtaTitle: "Talk to our {area} team.",

  peopleEyebrow: "Our People",
  peopleTitle: "The *counsel* behind the work.",
  peopleIntro: "Partners, associates and specialists who stay with a matter from first call to close.",
  personBioHeading: "Biography",
  personEducationHeading: "Education",
  personBarsHeading: "Bars",
  personMembershipHeading: "Membership",
  personPracticesHeading: "Practice areas",
  personPublicationsHeading: "Authored publications",
  personMorePeopleHeading: "Meet more of our people",

  insightsEyebrow: "Latest insights",
  insightsTitle: "Thinking ahead of *the market.*",
  insightsNewsletterTitle: "Get insights in your inbox, *monthly.*",
  articleDisclaimer: "This article is for general information only and is not legal advice.",
  articleMoreTitle: "More on *{topic}*",
  articleMoreButton: "Speak with a partner",
  articleNewsletterTitle: "Get insights like this *in your inbox.*",

  careersEyebrow: "Careers",
  careersTitle: "Do the best work *of your career.*",
  careersIntro: "Real responsibility early, partners who teach, and matters that shape industries.",
  careersButton: "See open roles",
  careersWhyEyebrow: "Why NOAH",
  careersWhyTitle: "What you *get here*",
  careersPerks: [
    { title: "Real matters, early", text: "Junior lawyers sit on live transactions and disputes from the first month." },
    { title: "Mentorship", text: "Every associate is paired with a partner who reviews their growth." },
    { title: "Learning", text: "[Training, CPD and certification support offered.]" },
    { title: "Wellbeing", text: "[Health cover, leave and flexibility benefits.]" },
  ],
  careersRolesEyebrow: "Open roles",
  careersRolesTitle: "Join the *team*",
  careersCtaTitle: "Don’t see your role? *Write to us anyway.*",
  careersCtaText: "Send your CV and a short note to careers@noahlegal.org.",
  careersCtaButton: "Send your CV",

  contactEyebrow: "Contact",
  contactTitle: "Tell us what you’re *working on.*",
  seoHomeTitle: "NOAH LEGAL — Commercial Law Firm in Lagos, Nigeria",
  seoHomeDescription:
    "NOAH LEGAL is a commercial law firm in Victoria Island, Lagos, advising businesses, lenders and investors on transactions, disputes and regulation.",
  seoFirmDescription: "About NOAH LEGAL: a commercial law firm in Victoria Island, Lagos — our story, approach and the team behind the work.",
  seoExpertiseDescription:
    "NOAH LEGAL's practice areas: banking and finance, corporate and commercial, disputes and arbitration, energy, data protection, tax, real estate and more.",
  seoPeopleDescription: "Meet the partners, associates and specialists at NOAH LEGAL, a commercial law firm in Lagos, Nigeria.",
  seoInsightsDescription: "Legal updates, articles and analysis from NOAH LEGAL on Nigerian business law, regulation and disputes.",
  seoCareersDescription: "Careers at NOAH LEGAL: open roles for lawyers, interns and business services staff at our Lagos office.",
  seoContactDescription: "Contact NOAH LEGAL at 97 Adeola Odeku Street, Victoria Island, Lagos. Call, email or send us a request for a meeting.",
};

/** Swap {placeholders} in a copy string, e.g. fill("Talk to our {area} team.", { area: "Tax" }). */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}
