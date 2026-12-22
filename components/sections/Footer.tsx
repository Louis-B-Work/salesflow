import { Wordmark } from "@/components/Wordmark";
import { footer, nav } from "@/content/site";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line bg-bg">
      <div className="wrap flex flex-col justify-between gap-8 py-12 text-[0.9375rem] md:flex-row">
        <div>
          <p className="font-semibold">{footer.email}</p>
          <p className="text-muted">{footer.legal}</p>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 font-semibold">
          {nav.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="underline-offset-[6px] hover:underline">
                {l.label}
              </a>
            </li>
          ))}
          {footer.links.map((l) => (
            <li key={l} className="text-muted">
              {l}
            </li>
          ))}
        </ul>
      </div>
      <Wordmark className="pb-[2.2vw] pt-6" />
    </footer>
  );
}
