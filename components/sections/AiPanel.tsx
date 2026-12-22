import { Sentences } from "@/components/ui";
import { ai as c } from "@/content/site";

/** Where AI helps, kept to one short panel so the CRM stays the story. */
export function AiPanel() {
  return (
    <section className="wrap pt-[clamp(3rem,7vw,7rem)]">
      <div data-reveal className="grid gap-3 rounded-[1.75rem] bg-accent p-6 text-on-accent md:p-10 lg:grid-cols-12 lg:items-center lg:gap-6 lg:p-12">
        <h2 className="text-balance text-[clamp(1.75rem,2.6vw,3rem)] font-semibold leading-tight tracking-[-0.035em] lg:col-span-5">{c.title}</h2>
        <p className="text-[clamp(1.0625rem,1.2vw,1.3125rem)] lg:col-span-7">
          <Sentences of={c.text} />
        </p>
      </div>
    </section>
  );
}
