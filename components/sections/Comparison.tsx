import { Cross, Tick } from "@/components/ui";
import { comparison as c } from "@/content/site";

export function Comparison() {
  return (
    <section className="section-y wrap">
      <div className="grid items-end gap-6 lg:grid-cols-12">
        <h2 data-reveal className="h-display lg:col-span-7">
          {c.headline}
        </h2>
        <p data-reveal className="text-muted lg:col-span-4 lg:col-start-9">
          {c.body}
        </p>
      </div>
      <table data-reveal className="mt-12 w-full border-separate border-spacing-0 text-left lg:mt-16">
        <thead>
          <tr className="align-bottom text-[0.8125rem] font-semibold leading-snug sm:text-base">
            <td />
            <th scope="col" className="w-[24%] px-2 pb-5 text-center font-semibold text-muted sm:px-6">
              {c.columns.them}
            </th>
            <th scope="col" className="w-[24%] rounded-t-3xl bg-deep px-2 pb-5 pt-6 text-center font-semibold text-on-deep sm:px-6 sm:text-lg">
              {c.columns.us}
            </th>
          </tr>
        </thead>
        <tbody>
          {c.rows.map((r, i) => (
            <tr key={r}>
              <th scope="row" className="border-t border-line py-5 pr-4 text-[0.9375rem] font-semibold leading-snug sm:py-6 sm:text-xl sm:tracking-[-0.01em]">
                {r}
              </th>
              <td className="border-t border-line text-muted">
                <Cross className="mx-auto h-5 w-5" />
                <span className="sr-only">No</span>
              </td>
              <td className={`border-t border-deep-line bg-deep ${i === c.rows.length - 1 ? "rounded-b-3xl" : ""}`}>
                <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-deep-accent text-deep">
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
