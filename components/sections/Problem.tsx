import type { CSSProperties } from "react";
import { problem } from "@/content/site";

export function Problem() {
  return (
    <section className="section-y wrap">
      <h2 data-reveal className="h-display max-w-[15ch]">
        {problem.headline}
      </h2>
      <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12">
        <p data-reveal className="lede text-muted lg:col-span-4">
          {problem.body}
        </p>
        <ol className="grid gap-8 sm:grid-cols-3 sm:gap-0 lg:col-span-7 lg:col-start-6">
          {problem.moments.map((m, i) => (
            <li key={m.time} data-reveal style={{ "--i": i } as CSSProperties} className="border-t-2 border-ink pt-5 sm:pr-6">
              <p className="text-lg font-semibold">{m.time}</p>
              <p className="mt-1 text-muted">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
