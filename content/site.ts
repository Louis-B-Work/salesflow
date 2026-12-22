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
    alt: "Priya's record at the Handover stage: Sam Reid sends the documents by WhatsApp, and Priya signs them.",
  },
  report: {
    src: null,
    alt: "SalesFlow sales report: vehicles sold, average selling price, finance penetration and gross profit for the month.",
  },
  leadResponse: {
    src: null,
    alt: "Priya's new record in the CRM, at the New lead stage: the website enquiry has a reply, and Priya has picked a day to visit.",
  },
  allocated: {
    src: null,
    alt: "Priya's record at the Allocated stage: the lead now belongs to Sam Reid, with the visit and part-exchange noted.",
  },
  followUp: {
    src: null,
    alt: "Priya's record at the Appointment stage: a reminder has gone out and Priya has confirmed the test drive.",
  },
  buildDeal: {
    src: null,
    alt: "Priya's record at the Build deal stage: car price, part-exchange and balance, with the figures agreed.",
  },
  record: {
    src: null,
    alt: "Priya's record at the Sold stage: figures agreed, documents signed and the car collected.",
  },
} satisfies Record<string, Screen>;

export const meta = {
  tab: "SalesFlow",
  // Not on the page yet: these two show as preview text when the link is shared.
  title: "SalesFlow | The dealer CRM that keeps every deal in flow",
  description:
    "SalesFlow is the dealer CRM that takes every buyer from first enquiry to sold, with every message, figure and document on one record.",
};

export const nav = {
  links: [
    { label: "The flow", href: "#how-it-works" },
    { label: "The CRM", href: "#sales-crm" },
    { label: "Proof", href: "#proof" },
    { label: "Pricing", href: "#pricing" },
  ],
  cta: { label: "Book a demo", href: "#demo" },
};

export const hero = {
  headline: "Keep every deal in flow.",
  body: "The dealer CRM that takes every buyer from first enquiry to sold.",
  primary: { label: "Book a demo", href: "#demo" },
  secondary: { label: "See how it flows", href: "#crm" },
  // Shown either side of the CRM window, top to bottom.
  chips: {
    left: ["Lead allocated", "Test drive booked"],
    right: ["Figures agreed", "Documents signed", "Car sold"],
  },
};

export const problem = {
  // Each phrase stays whole. The last one always starts a new line.
  headline: ["Sunday, 9pm.", "A buyer enquires.", "Who picks it up?"],
  // Bodies written as a list show every sentence on desktop and one on phones.
  body: ["Your team cares about every buyer, but enquiries land at all hours and in different places.", "Most dealer CRMs record the enquiry and leave the rest to you."],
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
      time: "Monday morning",
      title: "Nobody owns it",
      text: "The enquiry sits unallocated, and everyone thinks someone else has it.",
    },
    {
      time: "Tuesday",
      title: "Nobody follows up",
      text: "The buyer wanted to visit on Thursday, but it never made the diary.",
    },
    {
      time: "Thursday",
      title: "The buyer goes elsewhere",
      text: "They test drive the same car at another dealer, and buy it there.",
    },
  ],
  // The same enquiry again, step for step, with an unbroken flow.
  solved: {
    label: "With SalesFlow",
    headline: ["The same buyer,", "with SalesFlow."],
    steps: [
      {
        time: "Sunday, 9:41pm",
        title: "The enquiry lands",
        text: "The same buyer asks about the same car. The showroom is still closed.",
      },
      {
        time: "Seconds later",
        title: "A record opens",
        text: "The question is logged, and the buyer gets a reply with times to visit.",
      },
      {
        time: "Monday morning",
        title: "Sam picks it up",
        text: "Sam, on your sales team, has the lead and the whole conversation to hand.",
      },
      {
        time: "Thursday",
        title: "The deal keeps moving",
        text: "Test drive, figures and documents all go on the same record.",
      },
    ],
  },
};

export const salesCrm = {
  headline: "A CRM built to sell more cars.",
  body: "See who needs you next, keep every deal moving and close it in one place.",
  // `tab` is the short name phones show.
  views: [
    { screen: "customers", tab: "Customers", title: "Spot deals going cold", text: "Every buyer sits in a clear stage, with overdue test drives and unallocated leads flagged." },
    { screen: "conversation", tab: "Messages", title: "Every message in one place", text: "SMS, WhatsApp and email all sit on the customer's record, so anyone can pick up the deal." },
    { screen: "report", tab: "Reports", title: "See where the month stands", text: "Cars sold, finance and gross profit, for the group or a single branch." },
  ] as const,
};

export const ai = {
  title: "AI takes care of the routine.",
  // Phones show the first sentence.
  text: ["It replies out of hours, sends reminders and picks up with buyers who went quiet.", "It works from your stock and your rules, and stops when your team steps in."],
};

export const howItWorks = {
  headline: "One enquiry, one record, all the way to sale.",
  cta: "Want to see this on one of your own enquiries?",
  swipe: "Swipe to follow the flow",
  body: "Every message, booking and figure lands on Priya's record, so your team always knows where the deal stands.",
  // One step for each stage in the CRM, in order.
  steps: [
    {
      when: "Sunday, 9:41pm",
      title: "New lead",
      text: "Priya's enquiry opens a record, and she gets a reply in seconds.",
      screen: "leadResponse",
    },
    {
      when: "Monday, 8:45am",
      title: "Allocated",
      text: "Sam gets the lead, with the car and the whole conversation attached.",
      screen: "allocated",
    },
    {
      when: "Wednesday, 6:00pm",
      title: "Appointment",
      text: "The test drive is in the diary, and Priya has replied to her reminder.",
      screen: "followUp",
    },
    {
      when: "Thursday, 11:45am",
      title: "Build deal",
      text: "Part-exchange and figures go on the record, and Priya agrees them.",
      screen: "buildDeal",
    },
    {
      when: "Thursday, 3:20pm",
      title: "Handover",
      text: "Sam sends the documents by WhatsApp, and Priya signs them.",
      screen: "closing",
    },
    {
      when: "Saturday, 11:00am",
      title: "Sold",
      text: "Priya collects the car, and the whole story stays on one record.",
      screen: "record",
    },
  ] as const,
};

export const comparison = {
  headline: ["Most CRMs", "record the deal.", "SalesFlow keeps it moving."],
  body: ["A typical CRM waits for someone to update it.", "SalesFlow shows your team what comes next and keeps the buyer warm."],
  // `short` is the wording phones show instead.
  columns: { them: "Typical dealer CRM", themShort: "Typical CRM", us: "SalesFlow" },
  rows: [
    { text: "Answers every enquiry in seconds, including nights and weekends", short: "Replies in seconds, 24/7" },
    { text: "Shows your team who to close next, and why", short: "Shows who to close next" },
    { text: "Messages, figures and signed documents on one record", short: "Everything on one record" },
    { text: "Follows up until the buyer is ready to visit, then hands over and stops", short: "Follows up, then hands over" },
    { text: "Live in days, with no developer needed", short: "Live in days, no developer" },
  ],
};

export const proof = {
  headline: "Already working with real car buyers.",
  body: "Built on what works inside Car\u00a0Finance\u00a0247.",
  stats: [
    { value: 40000, prefix: "", suffix: "+", label: "car-buyer conversations handled by our AI each month" },
    { value: 70, prefix: "", suffix: "%", label: "of those conversations turn into a lead" },
    { value: 48, prefix: "+", suffix: "%", label: "uplift in allocation rate" },
  ],
};

export const pricing = {
  headline: "Big-group capability, priced for a dealership.",
  body: "Based on what dealers really spend on tools.",
  points: [
    { title: "Live in days", text: "Connect your website, lead providers, inbox and phone. There is no integration project to run." },
    { title: "No seats to count", text: "Every salesperson on every site works from the same CRM, so there is no licence maths." },
    { title: "Your team in control", text: "Decide what SalesFlow sends for you, what needs approval and when your team takes over." },
  ],
};

export const demo = {
  headline: "Bring us a real enquiry.",
  body: ["In 30 minutes we'll take a car enquiry like yours through the whole flow.", "You'll see it answered, allocated, followed up and sold, all on one record."],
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
