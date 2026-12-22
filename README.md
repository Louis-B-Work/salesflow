# SalesFlow

One-page site for SalesFlow, the dealer CRM that keeps every deal in flow.
Built with Next.js, Tailwind CSS, GSAP ScrollTrigger and Lenis.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes a static site to /out that any host can serve
npm run lint
npm run typecheck
```

## Change the copy

All wording is in [`content/site.ts`](content/site.ts). Footer placeholders are in square brackets at the bottom of that file.

## Add a real screenshot

1. Save the image in `public/screens`, for example `public/screens/dashboard.png`.
2. In `content/site.ts`, set `src: "/screens/dashboard.png"` on the matching entry in `screens`. Add `darkSrc` for a separate dark-mode image.
3. Update `alt` so it describes the new image.

Images fill the frame and are cropped from the right and bottom. Export at twice these sizes so they stay sharp:

| Screen | Where | Largest size |
|---|---|---|
| `dashboard` | Expanding card after the hero | 1086 x 606 |
| `leadResponse`, `allocated`, `followUp`, `buildDeal`, `closing`, `record` | The flow, one per stage | 790 x 542 |
| `customers`, `conversation`, `report` | The CRM section | 1680 x 606 |

Until then, the built versions in `components/mocks/crm.tsx` follow the real CRM's menu, stages, columns and tabs, with made-up data.

## Themes

There are three themes (`forest`, `carbon`, `violet`), each in `light` and `dark`. Use the switcher in the header, or share a specific look by link:

```
/?theme=violet&mode=dark
```

Colours are the variables at the top of [`app/globals.css`](app/globals.css). The default is set in [`content/themes.ts`](content/themes.ts).

Once a theme is chosen, remove `<ThemeSwitcher />` from `components/sections/Nav.tsx`.

## Publish

Every push to `main` builds the site and publishes it to GitHub Pages ([workflow](.github/workflows/pages.yml)). In the repo settings, Pages > Source must be set to "GitHub Actions" once.

## Before launch

- [ ] Connect the demo form: `onSubmit` in `components/DemoForm.tsx`. It validates but sends nothing. Remove `previewNote` from `content/site.ts` afterwards.
- [ ] Fill in the footer email, legal line, Privacy and Terms
- [ ] Remove `robots: { index: false }` from `app/layout.tsx`
- [ ] Add `title` and `description` back in `app/layout.tsx`, from `meta` in `content/site.ts`. They are left out so shared links show no preview text
- [ ] Get sign-off to use the Car Finance 247 name and figures
- [ ] Confirm the pricing claims hold for the CRM itself: no seats to count, live in days, no developer needed
- [ ] Confirm the comparison with a typical dealer CRM is fair
- [ ] Add a proof figure for the CRM. The current three describe its AI
- [ ] Replace the mock screens
