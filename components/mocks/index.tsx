import { ClosingMock, ConversationMock, CustomersMock, DashboardMock, FollowUpMock, LeadResponseMock, RecordMock, ReportMock } from "./crm";
import { AgentNote, Bubble } from "./parts";

/** The chat window on the dealer's own website, not the CRM. */
function WebChatMock() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-5">
      <Bubble from="buyer" short="Can I get a rough value on my part-exchange?">Hi, I&apos;ve booked a test drive for Thursday. Can I get a rough value on my part-exchange before I come in?</Bubble>
      <Bubble from="agent" short="Of course. Send the reg and mileage, and Sam will have it ready for Thursday.">Hi Priya, of course. I can see you&apos;re in on Thursday at 10:30 with Sam. Send me the reg and mileage and I&apos;ll add a guide valuation to your record, so Sam has it ready.</Bubble>
      <AgentNote>Website chat agent, same record</AgentNote>
    </div>
  );
}

export const mocks = {
  conversation: ConversationMock,
  dashboard: DashboardMock,
  customers: CustomersMock,
  closing: ClosingMock,
  report: ReportMock,
  leadResponse: LeadResponseMock,
  webChat: WebChatMock,
  followUp: FollowUpMock,
  record: RecordMock,
};
