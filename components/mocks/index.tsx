import { AgentNote, Avatar, Booking, Bubble, RecordRows } from "./parts";

const inboxList = [
  { initials: "PS", name: "Priya Shah", text: "Thursday morning works. Around 10:30?", time: "9:42pm", on: true },
  { initials: "DO", name: "Dan Okoro", text: "Is the estate still for sale?", time: "9:18pm" },
  { initials: "EM", name: "Ellie Marsh", text: "What would you give me for my Fiesta?", time: "8:55pm" },
  { initials: "TW", name: "Tom Whelan", text: "Can I see it on Saturday?", time: "8:31pm" },
  { initials: "RK", name: "Riya Kaur", text: "Do you do finance on this one?", time: "7:50pm" },
  { initials: "JB", name: "Jo Barnes", text: "Thanks, that's really helpful", time: "7:12pm" },
];

function LeadThread() {
  return (
    <>
      <Bubble from="buyer" short="Is the blue 2022 hatchback still available?">Hi, I&apos;ve seen the blue 2022 hatchback on your website. Is it still available, and could I book a test drive this week?</Bubble>
      <Bubble from="agent" short="Hi Priya, yes. Tuesday or Thursday for a test drive?">Hi Priya, yes, it&apos;s still in stock. Would Tuesday or Thursday suit you for a test drive? And will you have a car to part-exchange?</Bubble>
      <AgentNote>Lead response agent, replied in 6s</AgentNote>
      <Bubble from="buyer" short="Thursday, 10:30 please.">Thursday morning works. Around 10:30? And yes, I&apos;d want to part-exchange.</Bubble>
      <Booking>Test drive, Thu 10:30 with Sam Reid</Booking>
    </>
  );
}

export function InboxMock() {
  return (
    <div className="grid h-full grid-cols-1 @2xl:grid-cols-[15rem_1fr] @4xl:grid-cols-[17rem_1fr_17rem]">
      <div className="hidden border-r border-line p-2 @2xl:block">
        {inboxList.map((m) => (
          <div key={m.name} className={`flex items-center gap-3 rounded-xl p-2.5 ${m.on ? "bg-surface-2" : ""}`}>
            <Avatar initials={m.initials} solid={m.on} />
            <div className="min-w-0 flex-1">
              <p className="flex justify-between gap-2 text-[0.8125rem] font-semibold">
                <span className="truncate">{m.name}</span>
                <span className="shrink-0 font-medium text-muted">{m.time}</span>
              </p>
              <p className="truncate text-[0.8125rem] text-muted">{m.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
          <div>
            <p className="font-semibold leading-tight">Priya Shah</p>
            <p className="text-[0.8125rem] text-muted">Website form, Sun 9:41pm</p>
          </div>
          <span className="rounded-full bg-surface-2 px-3 py-1 text-[0.75rem] font-semibold">Qualified</span>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-3 p-4 md:p-5">
          <LeadThread />
        </div>
      </div>
      <div className="hidden border-l border-line p-5 @4xl:block">
        <Avatar initials="PS" solid />
        <p className="mt-3 text-lg font-semibold leading-tight">Priya Shah</p>
        <p className="mb-3 text-[0.8125rem] text-muted">Blue 2022 hatchback</p>
        <RecordRows />
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-surface-2 p-3">
          <Avatar initials="SR" solid />
          <p className="text-[0.8125rem] leading-snug">
            <span className="font-semibold">Sam Reid</span>
            <br />
            <span className="text-muted">Briefed for Thursday</span>
          </p>
        </div>
      </div>
    </div>
  );
}

const pipeline = [
  { stage: "New", cards: [{ name: "Dan Okoro", car: "Estate, 2021" }, { name: "Riya Kaur", car: "SUV, 2023" }, { name: "Jo Barnes", car: "Hatchback, 2020" }] },
  { stage: "Qualified", cards: [{ name: "Priya Shah", car: "Hatchback, 2022", tag: "Test drive Thu" }, { name: "Tom Whelan", car: "Coupe, 2020" }, { name: "Amir Aziz", car: "Saloon, 2021" }] },
  { stage: "Visit booked", cards: [{ name: "Ellie Marsh", car: "Hatchback, 2019", stalled: true }, { name: "Cat Doyle", car: "SUV, 2022", tag: "Sat 11:00" }] },
];

export function PipelineMock() {
  return (
    <div className="grid h-full grid-cols-2 gap-3 bg-bg p-4 @lg:grid-cols-3">
      {pipeline.map((col, i) => (
        <div key={col.stage} className={i === 2 ? "hidden @lg:block" : ""}>
          <p className="mb-2.5 flex justify-between text-[0.8125rem] font-semibold">
            {col.stage}
            <span className="text-muted">{col.cards.length}</span>
          </p>
          <div className="space-y-2.5">
            {col.cards.map((c) => (
              <div key={c.name} className="rounded-xl border border-line bg-surface p-3">
                <p className="text-[0.875rem] font-semibold leading-tight">{c.name}</p>
                <p className="text-[0.8125rem] text-muted">{c.car}</p>
                {"tag" in c && c.tag && <p className="mt-2 w-fit rounded-full bg-accent px-2.5 py-0.5 text-[0.75rem] font-semibold text-on-accent">{c.tag}</p>}
                {"stalled" in c && c.stalled && <p className="mt-2 w-fit rounded-full border border-ink px-2.5 py-0.5 text-[0.75rem] font-semibold">Stalled, call today</p>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const threadClass = "flex h-full flex-col justify-center gap-3 p-5";

export function LeadResponseMock() {
  return (
    <div className={threadClass}>
      <LeadThread />
    </div>
  );
}

export function WebChatMock() {
  return (
    <div className={threadClass}>
      <Bubble from="buyer" short="Can I get a rough value on my part-exchange?">Hi, I&apos;ve booked a test drive for Thursday. Can I get a rough value on my part-exchange before I come in?</Bubble>
      <Bubble from="agent" short="Of course. Send the reg and mileage, and Sam will have it ready for Thursday.">Hi Priya, of course. I can see you&apos;re in on Thursday at 10:30 with Sam. Send me the reg and mileage and I&apos;ll add a guide valuation to your record, so Sam has it ready.</Bubble>
      <AgentNote>Website chat agent, same record</AgentNote>
    </div>
  );
}

export function FollowUpMock() {
  return (
    <div className={threadClass}>
      <Bubble from="agent" short="See you Thursday at 10:30, Priya. Your car is set aside.">Hi Priya, looking forward to Thursday at 10:30. The car is set aside for your test drive, and I&apos;ve sent over the guide part-exchange figure so nothing is a surprise.</Bubble>
      <AgentNote>Follow-up agent, day 3</AgentNote>
      <Bubble from="buyer">Great, thanks</Bubble>
    </div>
  );
}

export function RecordMock() {
  return (
    <div className="flex h-full flex-col justify-center p-5 md:p-6">
      <div className="mb-4 flex items-center gap-3">
        <Avatar initials="PS" solid />
        <div>
          <p className="text-lg font-semibold leading-tight">Priya Shah</p>
          <p className="text-[0.875rem] text-muted">Blue 2022 hatchback</p>
        </div>
      </div>
      <RecordRows />
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-accent p-3.5 text-on-accent">
        <Avatar initials="SR" solid />
        <p className="text-[0.875rem] font-semibold">Sam Reid has the full conversation</p>
      </div>
    </div>
  );
}

export const mocks = {
  inbox: InboxMock,
  pipeline: PipelineMock,
  leadResponse: LeadResponseMock,
  webChat: WebChatMock,
  followUp: FollowUpMock,
  record: RecordMock,
};
