/**
 * All site copy and screenshot settings live here.
 *
 * Swapping in a real screenshot: save the image in /public/screens and set `src`
 * on the matching entry in `screens`. Leave `src` as null to show the built mock.
 */

export type Screen = {
  /** Path under /public, e.g. "/screens/inbox.png". null shows the coded mock. */
  src: string | null;
  /** Optional separate image for dark mode. Falls back to `src`. */
  darkSrc?: string | null;
  /** Describes the screen to people using a screen reader. */
  alt: string;
  /** Text in the frame's title bar. */
  title: string;
};

export const screens = {
  inbox: {
    src: null,
    alt: "SalesFlow inbox: Priya Shah's enquiry answered in 6 seconds and a test drive booked for Thursday at 10:30 with Sam Reid.",
    title: "Inbox",
  },
  pipeline: {
    src: null,
    alt: "SalesFlow pipeline: enquiries grouped by stage, with one stalled enquiry flagged.",
    title: "Pipeline",
  },
  leadResponse: {
    src: null,
    alt: "The lead response agent answers Priya's website form and books a test drive.",
    title: "Website form",
  },
  webChat: {
    src: null,
    alt: "The website chat agent recognises Priya's booking and offers a guide part-exchange value.",
    title: "Website chat",
  },
  followUp: {
    src: null,
    alt: "The follow-up agent texts Priya the evening before the test drive.",
    title: "SMS",
  },
  record: {
    src: null,
    alt: "Priya's customer record, ready for Sam Reid: source, part-exchange value, channels and stage.",
    title: "Customer record",
  },
} satisfies Record<string, Screen>;

export const meta = {
  title: "SalesFlow | The dealer CRM with three AI agents inside",
  description:
    "SalesFlow is the dealer CRM with three AI agents inside. They reply to car enquiries in seconds, stay in touch until the buyer is ready to visit, then pass them to your sales team.",
};

export const nav = {
  links: [
    { label: "What you get", href: "#what-you-get" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Proof", href: "#proof" },
    { label: "Pricing", href: "#pricing" },
  ],
  cta: { label: "Book a demo", href: "#demo" },
};

export const hero = {
  headline: "Keep every enquiry in flow.",
  body: "The dealer CRM with three AI agents that answer every enquiry in seconds.",
  primary: { label: "Book a demo", href: "#demo" },
  secondary: { label: "See how it flows", href: "#how-it-works" },
  // Shown either side of the CRM window, top to bottom.
  chips: {
    left: ["Replied in 6s", "Part-exchange noted"],
    right: ["Test drive booked", "Follow-up scheduled", "Salesperson briefed"],
  },
};

export const problem = {
  // Each phrase stays whole. The last one always starts a new line.
  headline: ["Sunday, 9pm.", "A buyer enquires.", "Who answers?"],
  // Bodies written as a list show every sentence on desktop and one on phones.
  body: ["Your team cares about every buyer, but they can't reply the moment each enquiry lands.", "Most dealer CRMs record the enquiry and leave the rest to you."],
  label: "Without SalesFlow",
  breakLabel: "The flow breaks",
  // One chain of cause and effect. The flow breaks at the second step.
  steps: [
    {
      time: "Sunday, 9:41pm",
      title: "The enquiry lands",
      text: "A buyer asks about a car on your website. The showroom is closed.",
    },
    {
      time: "Sunday night",
      title: "Nobody replies",
      text: "Your team is off until morning, so the enquiry sits unanswered in the inbox.",
    },
    {
      time: "Overnight",
      title: "The buyer stops waiting",
      text: "With no answer from you, they message three other dealers.",
    },
    {
      time: "Monday morning",
      title: "Your reply is too late",
      text: "Your team gets back to them, but they may already have bought from a dealer who answered first.",
    },
  ],
  // The same night again, step for step, with an unbroken flow.
  solved: {
    label: "With SalesFlow",
    headline: ["The same Sunday,", "with SalesFlow."],
    steps: [
      {
        time: "Sunday, 9:41pm",
        title: "The enquiry lands",
        text: "The same buyer asks about the same car. The showroom is still closed.",
      },
      {
        time: "Seconds later",
        title: "SalesFlow replies",
        text: "An agent confirms the car is in stock and offers times for a test drive.",
      },
      {
        time: "Sunday, 9:42pm",
        title: "Test drive booked",
        text: "The buyer picks Thursday at 10:30 and has no reason to message anyone else.",
      },
      {
        time: "Monday morning",
        title: "Salesperson briefed",
        text: "They start the day with the whole conversation already on the record.",
      },
    ],
  },
};

export const whatYouGet = {
  headline: "Everything flows into one record.",
  body: ["The agents work inside the CRM, on the same customer record your sales team uses.", "Nothing slips between the first message, the test drive and the handover."],
  crm: {
    title: "A CRM for the showroom floor",
    body: "Made for sales teams who spend their day on the phone and in the inbox.",
    points: [
      { title: "Deals that keep moving", text: "Next steps are created for you, and stalled enquiries get flagged." },
      { title: "Every channel in one thread", text: "Email, SMS, WhatsApp, web chat, calls and lead providers." },
      { title: "Straight to the right person", text: "Enquiries route instantly. An agent covers when everyone is on the pitch." },
      { title: "Reports with a straight answer", text: "See whether you are going to hit the month." },
    ],
  },
  agents: [
    {
      title: "Instant lead response",
      text: "Replies to each new enquiry in seconds, confirms the car is still available, qualifies the buyer and books the test drive.",
    },
    {
      title: "Website chat",
      text: "Handles real questions on stock, finance and part-exchange around the clock, and takes the buyer's details.",
    },
    {
      title: "Follow-up and re-engagement",
      text: "Chases quotes, picks up with buyers who went quiet and invites past customers back when they are due a change. It stops as soon as a salesperson steps in.",
    },
  ],
  rule: {
    title: "Your stock. Your knowledge. Your tone of voice.",
    text: "That is all the agents answer from, and they hand over by the rules you set.",
  },
};

export const howItWorks = {
  headline: "Follow one enquiry from first message to test drive.",
  cta: "Want to see this on one of your own enquiries?",
  swipe: "Swipe to follow the journey",
  body: "Priya has one conversation. Behind it, three agents and your sales team share the same record.",
  steps: [
    {
      agent: "Instant lead response",
      when: "Website form, Sunday 9:41pm",
      title: "The first reply lands in seconds",
      text: "Priya asks about a blue hatchback. The agent confirms it is in stock, offers two days for a test drive and asks about a part-exchange.",
      screen: "leadResponse",
    },
    {
      agent: "Website chat",
      when: "Website chat, Tuesday 12:40pm",
      title: "The chat already knows about Thursday",
      text: "Priya wants a rough part-exchange value. The agent can see the booking, so it adds a guide figure to the same record.",
      screen: "webChat",
    },
    {
      agent: "Follow-up",
      when: "SMS, Wednesday 6:00pm",
      title: "A reminder at the right moment",
      text: "The evening before, a text confirms the time, the car and the guide figure. Nothing on the day comes as a surprise.",
      screen: "followUp",
    },
    {
      agent: "Your sales team",
      when: "CRM, Thursday 10:25am",
      title: "Sam walks out already briefed",
      text: "The whole conversation is waiting on one record. Sam Reid picks up where the agents left off, and Priya repeats nothing.",
      screen: "record",
    },
  ] as const,
};

export const comparison = {
  headline: ["A chatbot answers.", "SalesFlow books the test drive."],
  body: ["A bolt-on chatbot forgets the buyer once the chat closes.", "A lead-provider inbox only tells you someone enquired.", "In SalesFlow, every reply, test drive and follow-up lands on the record your team already works from."],
  // `short` is the wording phones show instead.
  columns: { them: "Typical dealer CRM plus a bolt-on chatbot", themShort: "CRM plus chatbot", us: "SalesFlow" },
  rows: [
    { text: "Answers every enquiry in seconds, including nights and weekends", short: "Replies in seconds, 24/7" },
    { text: "AI agents and sales team share one customer record", short: "One shared record" },
    { text: "Follows up until the buyer is ready to visit, then hands over and stops", short: "Follows up, then hands over" },
    { text: "Shows your team who to close next, and why", short: "Shows who to close next" },
    { text: "Live in days, with no developer needed", short: "Live in days, no developer" },
  ],
};

export const proof = {
  headline: "Already working with real car buyers.",
  body: "The agents learned the job inside Car\u00a0Finance\u00a0247.",
  stats: [
    { value: 40000, prefix: "", suffix: "+", label: "car-buyer conversations handled by the agents each month" },
    { value: 70, prefix: "", suffix: "%", label: "of those conversations turn into a lead" },
    { value: 48, prefix: "+", suffix: "%", label: "uplift in allocation rate, the key conversion measure at Car\u00a0Finance\u00a0247" },
  ],
};

export const pricing = {
  headline: "Big-group capability, priced for a dealership.",
  body: ["No seven-figure rollout, and no per-user pricing designed for groups ten times your size.", "SalesFlow is priced around what dealers really spend on tools."],
  points: [
    { title: "Live in days", text: "Connect your website, lead providers, inbox and phone. There is no integration project to run." },
    { title: "No seats to count", text: "Every salesperson on every site works with the same three agents, so there is no licence maths." },
    { title: "Your team in control", text: "Set the handover rules, add approvals if you want them and read the full transcript of any conversation." },
  ],
};

export const demo = {
  headline: "Bring us a real enquiry.",
  body: ["In 30 minutes we'll run the agents on car enquiries like yours.", "You'll see how they reply, how your team picks up and what changes in your diary."],
  points: ["We reply within one working day to fix a time", "Bring a typical enquiry and we'll run it live", "No commitment"],
  submit: "Book a demo",
  privacy: "We only use your details to arrange the demo.",
  success: "You're in the flow.",
  // Remove this line once the form is connected to an inbox, CRM or calendar.
  previewNote: "Preview only: this form isn't connected yet, so nothing has been sent.",
};

/** Placeholders. Replace each value once confirmed. */
export const footer = {
  email: "[SalesFlow email]",
  legal: "[Legal company line]",
  links: ["[Privacy]", "[Terms]"],
};
