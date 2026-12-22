import { Cross, PhraseTitle, Tick } from "@/components/ui";
import { comparison as c } from "@/content/site";

export function Comparison() {
  return (
    <section className="section-y wrap">
      <div>
        <PhraseTitle phrases={c.headline} />
        {/* Phones skip this: the table makes the same point */}
        <p data-reveal className="intro mt-6 max-w-[58em] text-muted max-md:hidden lg:mt-8">
          {c.body.join(" ")}
        </p>
      </div>
      <table data-reveal className="mt-6 w-full border-separate border-spacing-0 text-left md:mt-12 lg:mt-16">
        <thead>
          <tr className="align-bottom text-[0.8125rem] font-semibold leading-snug sm:text-base">
            <td />
            <th scope="col" className="w-[21%] px-1 pb-3 text-center font-semibold text-muted sm:px-6 md:w-[24%] md:pb-5">
              <span className="md:hidden">{c.columns.themShort}</span>
              <span className="max-md:hidden">{c.columns.them}</span>
            </th>
            <th scope="col" className="w-[22%] rounded-t-3xl bg-deep px-1 pb-3 pt-4 text-center font-semibold text-on-deep sm:px-6 sm:text-lg md:w-[24%] md:pb-5 md:pt-6">
              {c.columns.us}
            </th>
          </tr>
        </thead>
        <tbody>
          {c.rows.map((r, i) => (
            <tr key={r.text}>
              <th scope="row" className="border-t border-line py-3 pr-1 text-[0.9375rem] font-semibold leading-snug max-md:text-balance md:py-6 md:pr-4 md:text-xl md:tracking-[-0.01em]">
                <span className="md:hidden">{r.short}</span>
                <span className="max-md:hidden">{r.text}</span>
              </th>
              <td className="border-t border-line text-muted">
                <Cross className="mx-auto h-5 w-5" />
                <span className="sr-only">No</span>
              </td>
              <td className={`border-t border-deep-line bg-deep ${i === c.rows.length - 1 ? "rounded-b-3xl" : ""}`}>
                <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-deep-accent text-deep md:h-9 md:w-9">
                  <Tick />
                </span>
                <span className="sr-only">Yes</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
