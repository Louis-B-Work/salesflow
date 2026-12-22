/**
 * All site copy and screenshot settings live here.
 *
 * Swapping in a real screenshot: save the image in /public/screens and set `src`
 * on the matching entry in `screens`. Leave `src` as null to show the built mock.
 */

export type Screen = {
  /** Path under /public, e.g. "/screens/dashboard.png". null shows the coded mock. */
  src: string | null;
  /** Optional separate image for dark mode. Falls back to `src`. */
  darkSrc?: string | null;
  /** Describes the screen to people using a screen reader. */
  alt: string;
};

export const screens = {
  conversation: {
    src: null,
    alt: "Priya Shah's record in the SalesFlow CRM: the enquiry was answered in 6 seconds and a test drive is booked for Thursday at 10:30 with Sam Reid.",
  },
  dashboard: {
    src: null,
    alt: "SalesFlow dashboard: customers, unallocated leads, appointments, priority queue, and the proposals waiting for action.",
  },
  customers: {
    src: null,
    alt: "SalesFlow customer list: buyers counted by stage, with overdue test drives and unallocated leads flagged.",
  },
  closing: {
    src: null,
    alt: "Sam Reid sends Priya her documents by WhatsApp from her customer record, and she signs them.",
  },
  report: {
    src: null,
    alt: "SalesFlow sales report: vehicles sold, average selling price, finance penetration and gross profit for the month.",
  },
  leadResponse: {
    src: null,
    alt: "Priya's new record in the CRM, at the New lead stage: the agent has replied to the website enquiry and booked a test drive.",
  },
  webChat: {
    src: null,
    alt: "Priya's record at the Appointment stage: the website chat has added the part-exchange details next to the test drive.",
  },
  followUp: {
    src: null,
    alt: "Priya's record at the Appointment stage: the follow-up agent has sent a reminder and Priya has confirmed.",
  },
  record: {
    src: null,
    alt: "Priya's record at the Sold stage: figures agreed, documents signed and collection booked.",
  },
} satisfies Record<string, Screen>;

export const meta = {
  tab: "SalesFlow",
  // Not on the page yet: these two show as preview text when the link is shared.
  title: "SalesFlow | The dealer CRM with three AI agents inside",
  description:
    "SalesFlow is the dealer CRM with three AI agents inside. They reply to car enquiries in seconds, stay in touch until the buyer is ready to visit, then pass them to your sales team.",
};

export const nav = {
  links: [
    { label: "The CRM", href: "#sales-crm" },
    { label: "AI agents", href: "#agents" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Proof", href: "#proof" },
    { label: "Pricing", href: "#pricing" },
  ],
  cta: { label: "Book a demo", href: "#demo" },
};

export const hero = {
  headline: "Keep every enquiry in flow.",
  body: "The CRM that helps your sales team sell more cars, with three AI agents built in.",
  primary: { label: "Book a demo", href: "#demo" },
  secondary: { label: "See how it flows", href: "#crm" },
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

export const salesCrm = {
  headline: "A CRM built to sell more cars.",
  body: "See who needs you next, keep every deal moving and close it in one place.",
  // `tab` is the short name phones show.
  views: [
    { screen: "dashboard", tab: "Dashboard", title: "Know who needs you next", text: "Unallocated leads, priority customers and proposals to action, on one screen." },
    { screen: "customers", tab: "Customers", title: "Spot deals going cold", text: "Every buyer sits in a clear stage, with overdue test drives flagged." },
    { screen: "closing", tab: "Messages", title: "Close from one record", text: "SMS, WhatsApp, email and documents to sign, without switching apps." },
    { screen: "report", tab: "Reports", title: "See where the month stands", text: "Cars sold, finance and gross profit, for the group or a single branch." },
  ] as const,
};

export const agents = {
  headline: "Three agents keep it flowing.",
  body: ["They work inside the CRM, on the same customer record your sales team uses.", "Nothing slips between the first message, the test drive and the handover."],
  list: [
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
  headline: "One enquiry, one record, all the way to sale.",
  cta: "Want to see this on one of your own enquiries?",
  swipe: "Swipe to follow the journey",
  body: "Every message and booking lands on Priya's record, so your team always knows where the deal stands.",
  steps: [
    {
      when: "Sunday, 9:41pm",
      title: "The enquiry becomes a record",
      text: "Priya asks about a blue Jazz on your website. The agent replies in seconds and books a test drive, and it is all in the CRM.",
      screen: "leadResponse",
    },
    {
      when: "Tuesday, 12:40pm",
      title: "Every chat adds to it",
      text: "Priya asks the website chat about a part-exchange. The details go on the same record, ready for Sam.",
      screen: "webChat",
    },
    {
      when: "Wednesday, 6:00pm",
      title: "Nobody has to remember to chase",
      text: "The follow-up agent texts a reminder the evening before. Sam can see it was sent and that Priya confirmed.",
      screen: "followUp",
    },
    {
      when: "Thursday, 3:20pm",
      title: "Sam closes the deal",
      text: "Sam agrees the figures, sends the documents to sign and marks the car as sold, all from the same record.",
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
    { text: "Shows your team who to close next, and why", short: "Shows who to close next" },
    { text: "AI agents and sales team share one customer record", short: "One shared record" },
    { text: "Follows up until the buyer is ready to visit, then hands over and stops", short: "Follows up, then hands over" },
    { text: "Live in days, with no developer needed", short: "Live in days, no developer" },
  ],
};

export const proof = {
  headline: "Already working with real car buyers.",
  body: "The agents learned the job inside Car\u00a0Finance\u00a0247.",
  stats: [
    { value: 40000, prefix: "", suffix: "+", label: "car-buyer conversations handled by the agents each month" },
    { value: 70, prefix: "", suffix: "%", label: "of those conversations turn into a lead" },
    { value: 48, prefix: "+", suffix: "%", label: "uplift in allocation rate" },
  ],
};

export const pricing = {
  headline: "Big-group capability, priced for a dealership.",
  body: "Based on what dealers really spend on tools.",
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
