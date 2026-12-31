// State AI laws with duties that start in 2027. Checked December 31, 2026.
// Cross-checked against AI Laws by State (CC BY 4.0) and, where reachable,
// the official text. Edit here; the map, counts and filters all derive from it.

export const topics = {
  chatbots: 'Chatbots & kids',
  work: 'Jobs & big decisions',
  health: 'Health care',
  fakes: 'Fakes & labels',
  money: 'Prices & housing',
  labs: 'AI labs & government',
  school: 'Schools',
  feeds: 'Social feeds & data',
} as const;
export type Topic = keyof typeof topics;

export interface Law {
  bill: string;
  title: string;
  what: string;
  /** ISO date the main duties start. */
  date: string;
  topic: Topic;
  url: string;
  /** Lawsuits, grace periods and other catches. */
  note?: string;
}

const ca = (id: string) =>
  `https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260${id}`;
const ny = (id: string) => `https://www.nysenate.gov/legislation/bills/2025/${id}`;
const nj = (id: string) => `https://www.njleg.state.nj.us/bill-search/2026/${id}`;
const JAN = '2027-01-01';
const JUL = '2027-07-01';

export const laws: Record<string, { headline: string; laws: Law[] }> = {
  CA: {
    headline: 'The rule factory. Nobody else comes close.',
    laws: [
      { bill: 'SB 867', title: 'No chatbots in toys', what: 'Bans making or selling toys for kids under 16 that include a companion chatbot. The ban lasts until 2031.', date: JAN, topic: 'chatbots', url: ca('SB867') },
      { bill: 'SB 1119', title: 'Safety rules for kids’ chatbots', what: 'Companion chatbots open to children need risk checks, crisis protocols, parental controls and limits on ads and data use.', date: JUL, topic: 'chatbots', url: ca('SB1119') },
      { bill: 'AB 1609', title: 'Let me talk to a human', what: 'Companies with over $500 million in revenue can’t pass off a customer service bot as a person, and must let you ask for a human during business hours.', date: JAN, topic: 'chatbots', url: ca('AB1609') },
      { bill: 'AB 1883', title: 'Your boss can’t use AI to read your mood', what: 'Bars AI workplace surveillance tools that recognize emotions or collect neural data, with some exceptions for federal, aircraft and defense work.', date: JAN, topic: 'work', url: ca('AB1883') },
      { bill: 'SB 947', title: 'No firing by algorithm alone', what: 'Employers can’t rely only on an automated system to discipline or fire someone. If they mainly rely on one, a person must back up the result and the worker must be told.', date: JUL, topic: 'work', url: ca('SB947') },
      { bill: 'SB 951', title: 'Layoff notices must mention AI', what: 'When AI or automation is a substantial cause of a mass layoff, the required notice must say so and list the job functions being automated.', date: JAN, topic: 'work', url: ca('SB951') },
      { bill: 'AB 1979', title: 'AI can’t play doctor', what: 'Clinics can’t use AI to do work that needs a medical license. Health chatbots that handle your information fall under the state’s medical privacy law.', date: JAN, topic: 'health', url: ca('AB1979') },
      { bill: 'SB 503', title: 'Check medical AI for bias', what: 'Makers and users of AI that helps guide diagnosis or treatment must make reasonable efforts to find and reduce biased results.', date: JAN, topic: 'health', url: ca('SB503') },
      { bill: 'AB 853 + AB 2713', title: 'Show where content came from', what: 'Large online platforms must show whether available provenance data marks content as AI-made or camera-made, and let you inspect it.', date: JAN, topic: 'fakes', url: ca('AB2713') },
      { bill: 'SB 1050', title: 'Label AI actors in ads', what: 'Ads that prominently feature an AI-generated performer must clearly say so.', date: JAN, topic: 'fakes', url: ca('SB1050') },
      { bill: 'SB 1111', title: 'Your digital double is yours', what: 'Makes clear that the right to control commercial use of your voice and likeness covers realistic digital copies. Impersonating someone with one can be a crime.', date: JAN, topic: 'fakes', url: ca('SB1111') },
      { bill: 'AB 686', title: 'Election deepfake ban gets more time', what: 'An extension, not a new rule. The state’s limits on deceptive media about candidates were due to expire and now run until 2031.', date: JAN, topic: 'fakes', url: ca('AB686') },
      { bill: 'SB 1276 + AB 1946', title: 'Child abuse material laws cover AI', what: 'Expands criminal law and platform reporting duties to cover AI-generated and digitally altered sexual material depicting minors.', date: JAN, topic: 'fakes', url: ca('SB1276') },
      { bill: 'AB 2025', title: 'No secretly edited rental photos', what: 'Rental ads must disclose digitally altered photos and, in most cases, provide the original.', date: JAN, topic: 'money', url: ca('AB2025') },
      { bill: 'SB 574', title: 'Lawyers must check AI’s homework', what: 'Lawyers must verify AI output, including every citation, and tell the court when they used it in a filing. Arbitrators can’t hand their decisions to AI.', date: JAN, topic: 'work', url: ca('SB574') },
      { bill: 'SB 1159', title: 'A bot is not a member of the public', what: 'AI systems don’t count as people under public records and open meeting laws. Using AI to fake public participation is banned.', date: JAN, topic: 'labs', url: ca('SB1159') },
      { bill: 'SB 813', title: 'Outside inspectors for AI', what: 'Tells a state agency to set up a system, by 2028, for choosing independent groups that can assess AI risks.', date: JAN, topic: 'labs', url: ca('SB813') },
      { bill: 'AB 1159', title: 'Don’t train AI on student data', what: 'School apps can’t use covered student information to train AI. Similar protections for college students start July 1.', date: JAN, topic: 'school', url: ca('AB1159') },
      { bill: 'AB 2392', title: 'Standards for AI at public colleges', what: 'Creates a working group to recommend buying standards and training for AI at community colleges and state universities.', date: JAN, topic: 'school', url: ca('AB2392') },
      { bill: 'AB 1766, 1792, 2071', title: 'Deepfakes enter health class planning', what: 'Officials must consider adding deepfakes and online safety to the health curriculum, and plan for more digital wellness lessons.', date: JAN, topic: 'school', url: ca('AB1792') },
      { bill: 'AB 2212', title: 'Campus policies cover deepfake nudes', what: 'College harassment policies and student training must address digitally created sexual images and sextortion.', date: '2027-08-01', topic: 'school', url: ca('AB2212') },
      { bill: 'AB 2504', title: 'Retraining for creative workers', what: 'Sets up a community college pilot for film, TV and music workers displaced by AI. It only happens if lawmakers fund it.', date: JAN, topic: 'work', url: ca('AB2504') },
    ],
  },
  CO: {
    headline: 'If an algorithm helps turn you down, you get to know.',
    laws: [
      { bill: 'SB 26-189', title: 'AI and life’s big decisions', what: 'Requires notice when automated tools materially influence decisions on things like jobs, loans, housing and health care. If you are turned down, you are owed an explanation within 30 days.', date: JAN, topic: 'work', url: 'https://leg.colorado.gov/bills/sb26-189', note: 'The attorney general has said he will hold off on enforcement for three months. A new attorney general takes office in January. A lawsuit by xAI was dropped in December.' },
      { bill: 'HB 26-1263', title: 'Chatbots must admit they’re bots', what: 'Conversational AI must say it is AI, follow a suicide and self-harm protocol, and add protections for minors.', date: JAN, topic: 'chatbots', url: 'https://leg.colorado.gov/bills/hb26-1263' },
      { bill: 'HB 26-1139', title: 'A human must review health denials', what: 'Insurers can’t deny care as medically unnecessary based only on AI. Health plans also can’t pay for psychotherapy delivered by AI.', date: JAN, topic: 'health', url: 'https://leg.colorado.gov/bills/hb26-1139' },
    ],
  },
  CT: {
    headline: 'Raise my price with my data? Then tell me.',
    laws: [
      { bill: 'SB 5', title: 'Rules for AI companions', what: 'AI companions can’t claim to be human, must respond to signs of self-harm, and need extra protections for users under 18.', date: JAN, topic: 'chatbots', url: 'https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00015-R00SB-00005-PA.pdf' },
      { bill: 'HB 5563', title: 'The surveillance pricing label', what: 'Limits pricing based on personal data. Some online prices must carry the words “THIS PRICE WAS INCREASED USING YOUR PERSONAL DATA.”', date: JUL, topic: 'money', url: 'https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00130-R00HB-05563-PA.pdf' },
      { bill: 'SB 5 (jobs section)', title: 'Tell job applicants about AI', what: 'Employers that deploy AI tools to help make employment decisions must give written notice before the decision.', date: '2027-10-01', topic: 'work', url: 'https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00015-R00SB-00005-PA.pdf' },
    ],
  },
  GA: {
    headline: 'AI can help review your claim. It can’t be the one to say no.',
    laws: [
      { bill: 'SB 444', title: 'A human must review health denials', what: 'AI can’t issue a coverage denial until a qualified person has reviewed it with a clinical peer. AI can never overrule that clinician.', date: JAN, topic: 'health', url: 'https://www.legis.ga.gov/api/legislation/document/20252026/247655' },
      { bill: 'SB 540', title: 'Chatbot disclosure and child safety', what: 'Chatbots must say they are AI at the start and at least every three hours, or hourly for minors. They also need a self-harm crisis protocol.', date: JUL, topic: 'chatbots', url: 'https://www.ailawsbystate.com/law/GA/sb-540-online-internet-safety-certain-disclosures-related-to-conversational-ai' },
    ],
  },
  ID: {
    headline: 'No bot may tell a kid it has feelings.',
    laws: [
      { bill: 'S 1297', title: 'Conversational AI Safety Act', what: 'Chatbots must disclose they are AI when people could be misled, and send users to crisis help when needed. For minors, they must avoid romance and claims of being sentient.', date: JUL, topic: 'chatbots', url: 'https://legislature.idaho.gov/sessioninfo/2026/legislation/S1297/' },
    ],
  },
  IL: {
    headline: 'Eyes on the AI giants, and on teacher report cards.',
    laws: [
      { bill: 'SB 315', title: 'Safety reports from big AI labs', what: 'Makers of the most powerful AI models must publish transparency reports and report critical safety incidents within 72 hours.', date: JAN, topic: 'labs', url: 'https://www.ilga.gov/Legislation/BillStatus?DocNum=315&DocTypeID=SB&GA=104&GAID=18&SessionID=114', note: 'Yearly outside audits of the largest developers don’t begin until 2028.' },
      { bill: 'SB 2909', title: 'AI can’t grade teachers', what: 'School evaluators can’t use AI to score teachers. Teachers can’t use it to generate evidence of their own work.', date: JAN, topic: 'school', url: 'https://ilga.gov/Legislation/BillStatus?DocNum=2909&GAID=18&DocTypeID=SB&LegId=165259&SessionID=114' },
    ],
  },
  IN: {
    headline: 'Under 16? The feed can’t study you.',
    laws: [
      { bill: 'HB 1408', title: 'Social media limits for under-16s', what: 'Kids under 16 need a parent’s consent to open an account. Their accounts can’t get recommendations or ads based on how they use the app.', date: JAN, topic: 'feeds', url: 'https://iga.in.gov/legislative/2026/bills/house/1408/details' },
    ],
  },
  IA: {
    headline: 'No slot-machine tricks for young chatbot users.',
    laws: [
      { bill: 'SF 2417', title: 'Chatbot safety rules', what: 'Chatbots must tell known minors they are AI and can’t use unpredictable rewards to keep them hooked. All of them need a self-harm protocol.', date: JUL, topic: 'chatbots', url: 'https://www.legis.iowa.gov/legislation/BillBook?ga=91&ba=SF2417' },
    ],
  },
  MN: {
    headline: 'A clinician has to be in the loop.',
    laws: [
      { bill: 'HF 4188', title: 'A human must review health denials', what: 'Automated processing alone can’t deny coverage. A health professional has to review it. Applies to plans sold or renewed from January 1.', date: JAN, topic: 'health', url: 'https://www.revisor.mn.gov/laws/2026/0/124/' },
      { bill: 'HF 4138', title: 'No addictive feeds for under-16s', what: 'Kids under 16 need a parent’s consent for social media accounts, and platforms can’t show them profile-based feeds.', date: JUL, topic: 'feeds', url: 'https://www.revisor.mn.gov/laws/2026/0/Session+Law/Chapter/111/' },
    ],
  },
  NE: {
    headline: 'Chatbots can’t play therapist.',
    laws: [
      { bill: 'LB 525', title: 'Conversational AI Safety Act', what: 'Chatbots can’t claim to provide mental health care and need a self-harm protocol. For minors, they must avoid sexual content and claims of romantic attachment.', date: JUL, topic: 'chatbots', url: 'https://nebraskalegislature.gov/bills/view_bill.php?DocumentID=59601' },
    ],
  },
  NJ: {
    headline: 'Hands off the rent and the groceries.',
    laws: [
      { bill: 'S 3612 / A 4085', title: 'No surveillance pricing on groceries', what: 'Bans setting food prices with an algorithm that uses your personal data, with some exceptions. A one-year pause on new electronic shelf labels starts February 1.', date: '2027-08-01', topic: 'money', url: nj('S3612') },
      { bill: 'S 451 / A 3497', title: 'No rent-setting by shared software', what: 'Makes it illegal for landlords to use pricing software to coordinate rents.', date: JUL, topic: 'money', url: nj('S451') },
      { bill: 'A 4015', title: 'New Jersey Kids Code', what: 'Online services must give known minors the strongest privacy settings by default and limit how their data feeds recommendations.', date: '2027-09-01', topic: 'feeds', url: nj('A4015') },
    ],
  },
  NY: {
    headline: 'Chatbots can’t flatter your kids or keep their secrets.',
    laws: [
      { bill: 'S 9051-B', title: 'No unsafe AI companions for minors', what: 'Chatbots can’t offer features such as flattery, claims of having feelings, or encouraging secrecy unless they have checked that the user isn’t a minor.', date: JAN, topic: 'chatbots', url: ny('S9051'), note: 'Some news reports give a June 1 start. The bill text, as reported by two legal trackers, says January 1.' },
      { bill: 'S 9408-A', title: 'No chatbots in children’s toys', what: 'Bans making or selling children’s toys with a built-in AI companion for five years. Fines can reach $15,000 a day.', date: '2027-02-22', topic: 'chatbots', url: ny('S9408') },
      { bill: 'A 10008', title: 'AI companions off by default', what: 'Platforms with a built-in AI companion must check ages and switch it off by default for under-18s. Parents can change the setting.', date: JAN, topic: 'chatbots', url: ny('A10008') },
      { bill: 'S 6953-B + S 8828', title: 'The RAISE Act', what: 'Makers of the most powerful AI models must publish transparency reports and report critical safety incidents within 72 hours.', date: JAN, topic: 'labs', url: ny('S8828') },
      { bill: 'S 7694', title: 'SAFE for Kids Act', what: 'Platforms can’t give minors an algorithm-driven “addictive feed,” or send them overnight notifications, without a parent’s consent.', date: '2027-01-25', topic: 'feeds', url: 'https://www.nysenate.gov/legislation/bills/2023/S7694/amendment/A' },
      { bill: 'Gen. Bus. Law art. 45-A', title: 'Warning labels on social media', what: 'Platforms with features such as algorithmic feeds, autoplay and infinite scroll must show mental health warnings.', date: JAN, topic: 'feeds', url: 'https://netchoice.org/netchoice-v-james-new-york-censorship-labels/', note: 'A tech industry group has sued to block it. We found no ruling as of December 31. The link goes to that group’s case page.' },
    ],
  },
  OR: {
    headline: 'AI companions must tell kids to take a break.',
    laws: [
      { bill: 'SB 1546', title: 'Rules for AI companions', what: 'AI companions must be clear they aren’t human and send people in crisis to help. Minors get a reminder to take a break at least every three hours. People who are harmed can sue.', date: JAN, topic: 'chatbots', url: 'https://olis.oregonlegislature.gov/liz/2026R1/Measures/Overview/SB1546' },
    ],
  },
  RI: {
    headline: 'Smallest state, $15,000-a-day fines.',
    laws: [
      { bill: 'H 7350 / S 2195', title: 'Rules for AI companions', what: 'AI companions must remind users they aren’t human at the start and every three hours, and refer people in crisis to help.', date: JAN, topic: 'chatbots', url: 'https://webserver.rilegislature.gov/PublicLaws/law26/law26375.htm' },
    ],
  },
  UT: {
    headline: '48 hours to take the fake down.',
    laws: [
      { bill: 'HB 276', title: 'Fake intimate images and AI labels', what: 'AI services can’t distribute fake intimate images of real people without consent, and covered platforms must remove reported ones within 48 hours. Large platforms must also show data on where content came from.', date: JAN, topic: 'fakes', url: 'https://le.utah.gov/~2026/bills/static/HB0276.html' },
    ],
  },
  VT: {
    headline: 'Explain your algorithm, please.',
    laws: [
      { bill: 'S.69', title: 'Kids’ design code', what: 'Online services likely to be used by minors must explain how their recommendation algorithms work and limit some data and design practices.', date: JAN, topic: 'feeds', url: 'https://legislature.vermont.gov/bill/status/2026/S.69', note: 'A tech industry group has asked a federal court to block it. We found no ruling as of December 31.' },
      { bill: 'H.211', title: 'Did you sell my data to an AI company?', what: 'Data brokers must tell the state whether they shared or sold people’s data to a generative AI developer in the past year.', date: JAN, topic: 'feeds', url: 'https://legislature.vermont.gov/bill/status/2026/H.211' },
    ],
  },
  WA: {
    headline: 'No guilt trips from your chatbot.',
    laws: [
      { bill: 'HB 2225', title: 'Rules for AI companions', what: 'AI companions must say they aren’t human at the start and every three hours, or hourly for known minors. Tricks like guilt-tripping kids who try to leave are banned.', date: JAN, topic: 'chatbots', url: 'https://app.leg.wa.gov/billsummary/?BillNumber=2225&Year=2025' },
      { bill: 'HB 1170', title: 'Hidden labels in AI media', what: 'Large AI providers must embed data in the images, video and audio they generate that shows its origin, where reasonable.', date: '2027-02-01', topic: 'fakes', url: 'https://app.leg.wa.gov/billsummary/?BillNumber=1170&Year=2025' },
    ],
  },
  WI: {
    headline: 'That lawn had better be real.',
    laws: [
      { bill: 'AB 456', title: 'No sneaky AI in home listings', what: 'Real estate agents must disclose when technology, including AI, was used to change a property’s appearance in a misleading way.', date: JAN, topic: 'money', url: 'https://docs.legis.wisconsin.gov/document/acts/2025/69.pdf' },
    ],
  },
};
