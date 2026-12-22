import type { ReactNode } from "react";
import { Disc } from "@/components/Wordmark";
import { SentNote, Avatar, Booking, Bubble } from "./parts";

/*
 * The SalesFlow CRM, drawn to match the real product: same menu, stages,
 * columns and tabs. All people, cars and figures are made up.
 * Sizes follow the frame (@container), not the page.
 */

const icons = {
  dashboard: "M3 3h5.5v5.5H3zM11.5 3H17v5.5h-5.5zM3 11.5h5.5V17H3zM11.5 11.5H17V17h-5.5z",
  bell: "M5 8.5a5 5 0 0 1 10 0c0 4 1.7 5.5 1.7 5.5H3.3S5 12.5 5 8.5M8.5 17h3",
  chart: "M4 17v-5h3v5M8.5 17V8h3v9M13 17V4h3v13M2.5 17h15",
  people: "M7.5 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2 16.5c.4-3 2.3-4.5 5.5-4.5s5.1 1.5 5.5 4.5M13 3.8a3 3 0 0 1 0 5.4M15 12.3c1.7.6 2.7 2 3 4.2",
  person: "M8.5 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3 16.5c.4-3 2.3-4.5 5.5-4.5 1.5 0 2.8.3 3.7 1M15.5 11v5M13 13.5h5",
  calendar: "M3.5 5h13v12h-13zM3.5 8.8h13M7 3v3.5M13 3v3.5",
  overdue: "M3.5 5h13v12h-13zM3.5 8.5h13M7 3v3.5M13 3v3.5M8.3 11.2l3.4 3.4M11.7 11.2l-3.4 3.4",
  proposal: "M5 2.5h6.5L15 6v11.5H5zM8 10h4M8 13.5h4",
  car: "M3 11.5 4.9 6h10.2l1.9 5.5V16H3zM3 11.5h14M5 16v1.5M15 16v1.5",
  box: "M3 4h14v3.5H3zM4.5 7.5v9h11v-9M8 10.5h4",
  card: "M2.5 5h15v10.5h-15zM2.5 8.5h15M5.5 12.5h3",
  chat: "M3 4h14v10H9l-3.5 3v-3H3zM7 9h.01M10 9h.01M13 9h.01",
  settings: "M3 6h7M14 6h3M3 14h3M10 14h7M12 4v4M8 12v4",
  help: "M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15M7.8 7.9a2.2 2.2 0 1 1 3.2 2c-.7.4-1 .8-1 1.5M10 14h.01",
  flag: "M5 17.5v-14h9.5l-2 3.5 2 3.5H5",
  search: "M9 15A6 6 0 1 0 9 3a6 6 0 0 0 0 12M13.5 13.5 17 17",
  pound: "M14 5.5C13 3 8 3 8 7v6c0 2-1 3.5-2.5 3.5h9M5.5 10.5H11",
  percent: "M5 15 15 5M6.5 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M13.5 15a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3",
  tag: "M3 3h7l7 7-7 7-7-7zM6.5 6.5h.01",
  trend: "M3 14l4-5 3.5 3L17 5M12.5 5H17v4.5",
};
type IconName = keyof typeof icons;

function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={icons[name]} />
    </svg>
  );
}

const menu: { group?: string; items: [string, IconName, number?][] }[] = [
  { items: [["Dashboard", "dashboard"], ["Notifications", "bell", 12], ["Reports", "chart"]] },
  { group: "Customers", items: [["Customers", "people"], ["Calendar", "calendar"], ["Proposals", "proposal", 4]] },
  { group: "Admin", items: [["Stock", "car"], ["Sold stock", "box"], ["Payments", "card"]] },
  { group: "More", items: [["Chatbot", "chat"], ["Settings", "settings"], ["Help", "help"]] },
];

/** Menu, top bar and content area. The menu shrinks to icons, then goes, as the frame narrows. */
function Shell({ active, crumbs, aside, children }: { active: string; crumbs: string[]; aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex h-full text-[0.8125rem] leading-snug">
      <div className="hidden w-13 shrink-0 flex-col border-r border-line @lg:flex @3xl:w-[11.75rem]">
        <div className="flex h-12 shrink-0 items-center gap-2.5 border-b border-line px-3">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-surface-2">
            <Disc className="h-3.5 w-3.5" />
          </span>
          <span className="hidden leading-tight @3xl:block">
            <span className="block text-[0.6875rem] text-muted">Your dealership</span>
            <span className="block font-semibold">All branches</span>
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden p-2">
          {menu.map(({ group, items }) => (
            <div key={group ?? "top"} className={group ? "mt-1.5" : ""}>
              {group && <p className="hidden px-2 py-1 text-[0.6875rem] font-semibold text-muted @3xl:block">{group}</p>}
              {items.map(([label, icon, count]) => (
                <p key={label} className={`flex h-7 items-center gap-2.5 rounded-lg px-2.5 font-semibold @3xl:px-2 ${label === active ? "bg-surface-2" : ""}`}>
                  <Icon name={icon} />
                  <span className="hidden flex-1 @3xl:block">{label}</span>
                  {count && <span className="hidden rounded-full bg-danger px-1.5 text-[0.6875rem] leading-[1.125rem] text-surface @3xl:block">{count}</span>}
                </p>
              ))}
            </div>
          ))}
        </div>
        <div className="flex h-12 shrink-0 items-center gap-2.5 border-t border-line px-2.5">
          <Avatar initials="SR" small />
          <span className="hidden leading-tight @3xl:block">
            <span className="block font-semibold">Sam Reid</span>
            <span className="block text-[0.6875rem] text-muted">Sales</span>
          </span>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line px-4 @lg:px-5">
          <p className="flex min-w-0 items-center gap-1.5 whitespace-nowrap">
            {crumbs.map((c, i) => (
              <span key={c} className={i === crumbs.length - 1 ? "font-semibold" : "text-muted"}>
                {c}
                {i < crumbs.length - 1 && <span className="ml-1.5">›</span>}
              </span>
            ))}
          </p>
          {aside}
        </div>
        <div className="min-h-0 flex-1 overflow-hidden bg-bg">{children}</div>
      </div>
    </div>
  );
}

const Search = () => (
  <span className="hidden items-center gap-2 rounded-lg border border-line px-2.5 py-1.5 text-muted @lg:flex">
    <Icon name="search" className="h-3.5 w-3.5" />
    All branches
  </span>
);

const stageTone = {
  "New lead": "text-st-new",
  Allocated: "text-st-new",
  Appointment: "text-st-visit",
  "Build deal": "text-st-deal",
  Handover: "text-st-deal",
  Sold: "text-st-won",
};
export type Stage = keyof typeof stageTone;

function Pill({ tone, children }: { tone: string; children: ReactNode }) {
  return <span className={`pill w-fit shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 text-[0.75rem] font-semibold leading-tight ${tone}`}>{children}</span>;
}
const StagePill = ({ stage }: { stage: Stage }) => <Pill tone={stageTone[stage]}>{stage}</Pill>;

function Stat({ label, value, icon }: { label: string; value: string; icon: IconName }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface px-2.5 py-2 @xs:px-3 @3xl:py-2.5 @5xl:px-4">
      <div className="min-w-0">
        <p className="truncate text-[0.6875rem] font-semibold @xs:text-[0.75rem] text-muted">{label}</p>
        <p className="text-lg font-semibold leading-tight tracking-[-0.02em] @3xl:text-xl">{value}</p>
      </div>
      <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-full bg-surface-2 @lg:grid">
        <Icon name={icon} />
      </span>
    </div>
  );
}

/** Phones skip this: the top bar already names the screen. */
const Heading = ({ title, sub }: { title: string; sub: string }) => (
  <div className="hidden @lg:block">
    <p className="text-xl font-semibold leading-tight tracking-[-0.03em] @lg:text-2xl">{title}</p>
    <p className="text-muted">{sub}</p>
  </div>
);

const headRow = "bg-surface-2 text-[0.75rem] font-semibold text-muted";
const row = "grid items-center gap-x-3 border-t border-line px-3 @lg:px-4";

/* ---------------------------------------------------------------- Dashboard */

const proposals = [
  { name: "Ellie Marsh", car: "Vauxhall Corsa", status: "Awaiting figures", wait: "2h ago", who: "Sam Reid" },
  { name: "Riya Kaur", car: "Kia Sorento", status: "Awaiting figures", wait: "Yesterday", who: "Asha Patel" },
  { name: "Amir Aziz", car: "BMW 4 Series", status: "Awaiting approval", wait: "Yesterday", who: "Sam Reid" },
  { name: "Cat Doyle", car: "Skoda Superb", status: "Awaiting approval", wait: "2d ago", who: "Asha Patel" },
];

export function DashboardMock() {
  const cols = "grid-cols-[1fr_auto] @lg:grid-cols-[1.1fr_1.1fr_9rem_6rem] @4xl:grid-cols-[1.2fr_1.2fr_10rem_7rem_7rem]";
  return (
    <Shell active="Dashboard" crumbs={["Dashboard"]} aside={<Search />}>
      <div className="mx-auto max-w-[56rem] p-4 @lg:p-5 @4xl:pt-7">
        <Heading title="Dashboard" sub="All branches" />
        <div className="grid grid-cols-2 gap-2 @lg:mt-4 @lg:grid-cols-3">
          <Stat label="Customers" value="128" icon="people" />
          <Stat label="Unallocated" value="3" icon="person" />
          <Stat label="Appointments" value="8" icon="calendar" />
          <Stat label="Proposals to action" value="4" icon="proposal" />
          <Stat label="Priority queue" value="9" icon="flag" />
          <Stat label="Awaiting response" value="5" icon="chat" />
        </div>
        <p className="mt-4 text-base font-semibold @lg:mt-6">Proposals to action</p>
        <div className="mt-2 overflow-hidden rounded-xl border border-line bg-surface">
          <div className={`${row} ${headRow} ${cols} !border-t-0 py-2`}>
            <span>Customer</span>
            <span className="hidden @lg:block">Vehicle</span>
            <span>Status</span>
            <span className="hidden @lg:block">Waiting since</span>
            <span className="hidden @4xl:block">Allocated to</span>
          </div>
          {proposals.map((p) => (
            <div key={p.name} className={`${row} ${cols} py-2.5`}>
              <span className="font-semibold">{p.name}</span>
              <span className="hidden @lg:block">{p.car}</span>
              <Pill tone="text-st-visit">{p.status}</Pill>
              <span className="hidden text-muted @lg:block">{p.wait}</span>
              <span className="hidden @4xl:block">{p.who}</span>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

/* ---------------------------------------------------------------- Customers */

const stages: [string, number][] = [
  ["All", 128],
  ["New lead", 14],
  ["Allocated", 35],
  ["Appointment", 12],
  ["Build deal", 31],
  ["Handover", 20],
  ["Sold", 10],
  ["Lost", 6],
];

const customers: { name: string; source: string; car: string; stage: Stage; flag?: [string, IconName]; who: string; last: string; when: string }[] = [
  { name: "Ellie Marsh", source: "Walk-in", car: "Vauxhall Corsa", stage: "Build deal", flag: ["Test drive overdue", "overdue"], who: "Sam Reid", last: "SMS", when: "2h ago" },
  { name: "Dan Okoro", source: "Website", car: "Skoda Superb", stage: "New lead", flag: ["Unallocated", "person"], who: "-", last: "Email", when: "3h ago" },
  { name: "Riya Kaur", source: "Walk-in", car: "Kia Sorento", stage: "Build deal", flag: ["Showroom appointment overdue", "overdue"], who: "Asha Patel", last: "Email", when: "Yesterday" },
  { name: "Priya Shah", source: "Website", car: "Honda Jazz", stage: "Appointment", who: "Sam Reid", last: "Appointment booked", when: "Yesterday" },
  { name: "Tom Whelan", source: "Website", car: "BMW 4 Series", stage: "Allocated", who: "Asha Patel", last: "WhatsApp", when: "Yesterday" },
  { name: "Jo Barnes", source: "Walk-in", car: "Audi Q3", stage: "Handover", who: "Sam Reid", last: "Document approved", when: "2d ago" },
  { name: "Cat Doyle", source: "Website", car: "Renault Clio", stage: "Sold", who: "Asha Patel", last: "Status changed", when: "2d ago" },
  { name: "Amir Aziz", source: "Walk-in", car: "Ford Focus", stage: "Allocated", who: "Sam Reid", last: "Email", when: "3d ago" },
];

export function CustomersMock() {
  const cols = "grid-cols-[1fr_auto] @lg:grid-cols-[1fr_6.5rem_1.5fr] @3xl:grid-cols-[1fr_1fr_6.5rem_1.5fr] @4xl:grid-cols-[1fr_1fr_6.5rem_1.7fr_.8fr_1.1fr]";
  return (
    <Shell
      active="Customers"
      crumbs={["Customers"]}
      aside={<span className="whitespace-nowrap rounded-lg bg-accent px-3 py-1.5 font-semibold text-on-accent">+ Add customer</span>}
    >
      <div className="p-4 @lg:p-5">
        <div className="flex gap-2 overflow-hidden">
          {stages.map(([label, n], i) => (
            <div key={label} className={`min-w-[5.75rem] flex-1 rounded-xl border bg-surface px-3 py-2 @2xl:min-w-0 @2xl:flex-auto @2xl:px-2.5 @5xl:flex-1 @5xl:px-3 ${i === 0 ? "border-ink" : "border-line"}`}>
              <p className="whitespace-nowrap text-[0.75rem] text-muted">{label}</p>
              <p className="text-base font-semibold leading-tight">{n}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 overflow-hidden rounded-xl border border-line bg-surface @lg:mt-4">
          <div className={`${row} ${headRow} ${cols} !border-t-0 py-2`}>
            <span>Customer</span>
            <span className="hidden @3xl:block">Vehicle</span>
            <span>Status</span>
            <span className="hidden @lg:block">Attention</span>
            <span className="hidden @4xl:block">Allocated to</span>
            <span className="hidden @4xl:block">Last activity</span>
          </div>
          {customers.map((c, i) => {
            const flag = c.flag && (
              <span className={`flex items-center gap-1.5 ${c.flag[1] === "overdue" ? "text-danger" : "text-st-visit"}`}>
                <Icon name={c.flag[1]} className="h-3.5 w-3.5" />
                <span className="font-semibold">{c.flag[0]}</span>
              </span>
            );
            return (
              <div key={c.name} className={`${row} ${cols} py-2 ${i === 7 ? "@lg:hidden @5xl:grid" : ""}`}>
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <div className="text-[0.75rem] text-muted">
                    <span className={flag ? "hidden @lg:inline" : ""}>{c.source}</span>
                    <span className="@lg:hidden">{flag}</span>
                  </div>
                </div>
                <span className="hidden @3xl:block">{c.car}</span>
                <StagePill stage={c.stage} />
                <span className="hidden @lg:block">{flag ?? <span className="text-muted">-</span>}</span>
                <span className="hidden @4xl:block">{c.who}</span>
                <span className="hidden @4xl:block">
                  {c.last}
                  <span className="block text-[0.75rem] text-muted">{c.when}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}

/* ----------------------------------------------------------- Customer record */

const Tabs = ({ active }: { active: string }) => (
  <div className="flex h-10 shrink-0 gap-5 border-b border-line bg-surface px-4 @lg:px-5">
    {["Overview", "Messages", "Files"].map((t) => (
      <span key={t} className={`flex items-center border-b-2 font-semibold ${t === active ? "border-primary" : "border-transparent text-muted"}`}>
        {t}
      </span>
    ))}
  </div>
);

/** Label and value rows. `fresh` tints the rows this step changed. */
const Facts = ({ rows, fresh = [] }: { rows: string[][]; fresh?: string[] }) => (
  <dl className="divide-y divide-line">
    {rows.map(([k, v]) => (
      <div key={k} className={`flex justify-between gap-3 py-2 ${fresh.includes(k) ? "-mx-2 rounded-lg bg-surface-2 px-2" : ""}`}>
        <dt className="text-muted">{k}</dt>
        <dd className="text-right font-semibold">{v}</dd>
      </div>
    ))}
  </dl>
);

const journey: Stage[] = ["New lead", "Allocated", "Appointment", "Build deal", "Handover", "Sold"];

/** Where the deal is, along the top of the record. Phones show the bars only. */
function StageStrip({ stage }: { stage: Stage }) {
  const at = journey.indexOf(stage);
  return (
    <div className="flex shrink-0 gap-1.5 border-b border-line bg-surface px-4 py-2.5 @lg:px-5">
      {journey.map((s, i) => (
        <div key={s} className="flex-1">
          <span className={`block h-1.5 rounded-full ${i <= at ? "bg-primary" : "bg-line"}`} />
          <span className={`mt-1 hidden whitespace-nowrap text-[0.6875rem] font-semibold @lg:block ${i === at ? "" : "text-muted"}`}>{s}</span>
        </div>
      ))}
    </div>
  );
}

/** Messages tab of Priya's record. `strip` shows the deal stages along the top. */
function MessagesScreen({ stage, channel, composer = false, strip = false, children }: { stage: Stage; channel: "SMS" | "WhatsApp"; composer?: boolean; strip?: boolean; children: ReactNode }) {
  return (
    <Shell active="Customers" crumbs={["Customers", "Priya Shah"]} aside={<StagePill stage={stage} />}>
      <div className="flex h-full">
        <div className="hidden w-[14.5rem] shrink-0 border-r border-line bg-surface p-4 @4xl:block">
          <p className="text-lg font-semibold leading-tight tracking-[-0.02em]">Priya Shah</p>
          <p className="mb-3 text-muted">Honda Jazz, 2022, blue</p>
          <Facts
            rows={[
              ["Source", "Website"],
              ["Test drive", stage === "New lead" ? "To book" : "Thu 10:30"],
              ["Part-exchange", "Yes"],
              ["Allocated to", stage === "New lead" ? "Unallocated" : "Sam Reid"],
            ]}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          {strip && <StageStrip stage={stage} />}
          <Tabs active="Messages" />
          <div className="hidden shrink-0 justify-center gap-1 border-b border-line bg-surface-2 p-1.5 @lg:flex">
            {["SMS", "WhatsApp", "Email"].map((c) => (
              <span key={c} className={`rounded-lg px-3 py-1 font-semibold ${c === channel ? "bg-surface" : "text-muted"}`}>
                {c}
              </span>
            ))}
          </div>
          <div className="mx-auto flex min-h-0 w-full max-w-[40rem] flex-1 flex-col justify-center gap-3 overflow-hidden px-4 py-3 @lg:px-5">{children}</div>
          {composer && (
            <div className="mx-5 mb-4 hidden shrink-0 items-center justify-between rounded-xl border border-line bg-surface py-2 pl-4 pr-2 text-muted @lg:flex">
              Type a message…
              <span className="rounded-lg bg-primary px-3 py-1.5 font-semibold text-on-primary">Send {channel}</span>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}

const LeadThread = () => (
  <>
    <Bubble from="buyer" short="Is the blue 2022 Jazz still available?">
      Hi, I&apos;ve seen the blue 2022 Jazz on your website. Is it still available, and could I book a test drive this week?
    </Bubble>
    <Bubble from="dealer" short="Hi Priya, yes. Tuesday or Thursday for a test drive?">
      Hi Priya, yes, it&apos;s still in stock. Would Tuesday or Thursday suit you for a test drive? And will you have a car to part-exchange?
    </Bubble>
    <SentNote>Sent by SalesFlow in 6 seconds</SentNote>
    <Bubble from="buyer" short="Thursday, 10:30 please.">
      Thursday morning works. Around 10:30? And yes, I&apos;d want to part-exchange.
    </Bubble>
  </>
);

export const ConversationMock = () => (
  <MessagesScreen stage="Appointment" channel="SMS" composer>
    <LeadThread />
    <Booking>Test drive, Thu 10:30 with Sam Reid</Booking>
  </MessagesScreen>
);

/* The walkthrough: Priya's record at each stage, from new lead to sold. */

export const LeadResponseMock = () => (
  <MessagesScreen stage="New lead" channel="SMS" strip>
    <LeadThread />
  </MessagesScreen>
);

export const FollowUpMock = () => (
  <MessagesScreen stage="Appointment" channel="SMS" strip>
    <Bubble from="dealer" short="See you tomorrow at 10:30, Priya. Your car is set aside.">
      Hi Priya, looking forward to seeing you tomorrow at 10:30. The Jazz is set aside for your test drive, and Sam has your part-exchange details ready.
    </Bubble>
    <SentNote>Sent by SalesFlow, Wed 6:00pm</SentNote>
    <Bubble from="buyer">Great, see you then</Bubble>
    <Booking icon="tick">Test drive confirmed, Thu 10:30</Booking>
  </MessagesScreen>
);

export const ClosingMock = () => (
  <MessagesScreen stage="Handover" channel="WhatsApp" strip>
    <Bubble from="buyer" short="Loved the Jazz. Happy with the figures.">
      Loved the Jazz today. We&apos;re happy with the figures, so what happens next?
    </Bubble>
    <Bubble from="dealer" short="Great news. Your documents are ready to sign here.">
      Great news, Priya. Your documents are ready to sign, and I&apos;ve added the link here. You can collect the car on Saturday.
    </Bubble>
    <SentNote>Sam Reid, WhatsApp</SentNote>
    <Bubble from="buyer" short="All signed!">
      All signed. See you Saturday!
    </Bubble>
    <Booking icon="tick">Documents signed</Booking>
  </MessagesScreen>
);

/** Overview tab of Priya's record: the details, and what has happened so far. */
function OverviewScreen({ stage, facts, fresh, activity }: { stage: Stage; facts: string[][]; fresh: string[]; activity: { icon: IconName; what: string; who: string; when: string }[] }) {
  return (
    <Shell active="Customers" crumbs={["Customers", "Priya Shah"]} aside={<StagePill stage={stage} />}>
      <div className="flex h-full flex-col">
        <StageStrip stage={stage} />
        <Tabs active="Overview" />
        <div className="flex min-h-0 flex-1 flex-col p-4 @lg:px-5">
          <div className="mb-3 hidden items-center gap-3 @lg:flex">
            <Avatar initials="PS" solid />
            <div>
              <p className="text-lg font-semibold leading-tight">Priya Shah</p>
              <p className="text-muted">Honda Jazz, 2022, blue</p>
            </div>
          </div>
          <div className="grid gap-3">
            <div className="rounded-xl border border-line bg-surface px-4 py-1.5">
              <Facts rows={facts} fresh={fresh} />
            </div>
            <ul className="rounded-xl border border-line bg-surface px-4 py-1">
              {activity.map((a, i) => (
                <li key={a.what} className={`items-center gap-3 border-line py-2 ${i ? "border-t" : ""} ${i > 1 ? "hidden @lg:flex" : "flex"}`}>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${i === 0 ? "bg-primary text-on-primary" : "bg-surface-2"}`}>
                    <Icon name={a.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{a.what}</span>
                    <span className="block text-[0.75rem] text-muted">
                      {a.who}, {a.when}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Shell>
  );
}

export const AllocatedMock = () => (
  <OverviewScreen
    stage="Allocated"
    facts={[
      ["Wants to visit", "Thu 10:30"],
      ["Part-exchange", "Yes"],
      ["Allocated to", "Sam Reid"],
    ]}
    fresh={["Allocated to"]}
    activity={[
      { icon: "person", what: "Allocated to Sam Reid", who: "Asha Patel", when: "Mon 8:45am" },
      { icon: "chat", what: "Reply sent", who: "SalesFlow", when: "Sun 9:41pm" },
      { icon: "car", what: "Website enquiry received", who: "Blue Honda Jazz", when: "Sun 9:41pm" },
    ]}
  />
);

export const BuildDealMock = () => (
  <OverviewScreen
    stage="Build deal"
    facts={[
      ["Honda Jazz", "£15,995"],
      ["Part-exchange, Ford Fiesta", "£5,500"],
      ["Left to pay", "£10,495"],
    ]}
    fresh={["Left to pay"]}
    activity={[
      { icon: "pound", what: "Figures agreed", who: "Priya Shah", when: "Thu 11:45am" },
      { icon: "tag", what: "Part-exchange valued", who: "Sam Reid", when: "Thu 11:20am" },
      { icon: "car", what: "Test drive completed", who: "Sam Reid", when: "Thu 11:00am" },
    ]}
  />
);

export const RecordMock = () => (
  <OverviewScreen
    stage="Sold"
    facts={[
      ["Figures", "Agreed"],
      ["Documents", "Signed"],
      ["Car collected", "Sat 11:00"],
    ]}
    fresh={["Car collected"]}
    activity={[
      { icon: "car", what: "Car collected", who: "Priya Shah", when: "Sat 11:00am" },
      { icon: "proposal", what: "Documents signed", who: "Priya Shah", when: "Thu 3:20pm" },
      { icon: "pound", what: "Figures agreed", who: "Priya Shah", when: "Thu 11:45am" },
    ]}
  />
);

/* ------------------------------------------------------------------ Reports */

// 42 cars, month to date. Line: gross profit, as a share of the busiest day.
const sold = [1, 2, 2, 0, 3, 4, 1, 1, 2, 2, 3, 1, 4, 3, 0, 2, 2, 3, 1, 3, 2];
const profit = [22, 44, 52, 4, 66, 92, 26, 18, 48, 54, 70, 30, 96, 78, 6, 46, 58, 72, 28, 80, 56];

export function ReportMock() {
  const points = profit.map((p, i) => `${((i + 0.5) / profit.length) * 100},${100 - p}`).join(" ");
  return (
    <Shell active="Reports" crumbs={["Reports", "Sales"]} aside={<span className="whitespace-nowrap rounded-lg border border-line px-2.5 py-1.5 font-semibold">Month to date</span>}>
      <div className="flex h-full">
        <div className="hidden w-36 shrink-0 border-r border-line bg-surface p-2 @4xl:block">
          {["Sales", "Sales funnel", "Sources", "Test drives", "Stock"].map((t, i) => (
            <p key={t} className={`rounded-lg px-2.5 py-1.5 font-semibold ${i === 0 ? "bg-surface-2" : ""}`}>
              {t}
            </p>
          ))}
        </div>
        <div className="mx-auto flex h-full min-w-0 max-w-[60rem] flex-1 flex-col p-4 @lg:p-5">
          <Heading title="Sales report" sub="All branches, 1 to 21 December" />
          <div className="grid grid-cols-2 gap-2 @lg:mt-4 @lg:grid-cols-3">
            <Stat label="Vehicles sold" value="42" icon="car" />
            <Stat label="Avg. selling price" value="£12,450" icon="tag" />
            <Stat label="Finance penetration" value="58%" icon="percent" />
            <Stat label="Total gross profit" value="£61,320" icon="pound" />
            <div className="hidden @lg:contents">
              <Stat label="Gross profit per unit" value="£1,460" icon="card" />
              <Stat label="Avg. margin per unit" value="11.7%" icon="trend" />
            </div>
          </div>
          <div className="mt-2 flex min-h-0 flex-1 flex-col rounded-xl border border-line bg-surface p-3 @lg:mt-3 @lg:p-4">
            <div className="flex flex-wrap items-center justify-between gap-x-4 font-semibold">
              <span>Sales and gross profit</span>
              <span className="hidden gap-4 text-[0.75rem] text-muted @lg:flex">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
                  Sold
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-3.5 rounded bg-dot" />
                  Gross profit
                </span>
              </span>
            </div>
            <div className="relative mt-3 min-h-0 flex-1 border-b border-line">
              <div className="absolute inset-0 flex items-end">
                {sold.map((n, i) => (
                  <span key={i} className="flex h-full flex-1 items-end justify-center">
                    <span className="w-3/5 rounded-t bg-accent" style={{ height: `${n * 24}%` }} />
                  </span>
                ))}
              </div>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
                <polyline points={points} fill="none" stroke="var(--dot)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <p className="mt-1.5 flex justify-between text-[0.6875rem] text-muted">
              {["1 Dec", "6 Dec", "11 Dec", "16 Dec", "21 Dec"].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </Shell>
  );
}
