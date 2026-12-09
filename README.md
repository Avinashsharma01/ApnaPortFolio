# ApnaPortFolio

ApnaPortFolio is ApnaFoundry’s done-for-you student portfolio service. This frontend includes a template marketplace, five fictional demo portfolios, first-year pricing, customer onboarding and a campus ambassador application.

## Run locally

Use Node.js 20.9 or later and npm. The current build was developed with Node.js 24. Use the lockfile to install the starter’s dependency tree. The legacy-peer-deps option preserves the existing ESLint 10 and Next.js lint plugin combination.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Open [the local site](http://localhost:3000). No environment variables, API keys, database or external font service are required.

## Production

```sh
npm run lint
npx --no-install next typegen
npx --no-install tsc --noEmit
npm run build
npm start
```

Deploy with a Next.js-compatible Node runtime and image optimization support. Use the build command above and configure the host to serve the approved production domain over HTTPS. The filterable marketplace uses App Router server rendering. The CSS loader requires local worker communication during builds.

## Application structure

| Location | Responsibility |
| --- | --- |
| `app/(site)` | Homepage, template catalogue and details, pricing, process, customer and campus forms, contact and policy drafts |
| `app/preview/[slug]` | Standalone demo routes with their own visual layouts and navigation |
| `components` | Shared navigation, structural components, previews, portfolio layouts and interactive forms |
| `data/site.ts` | Brand, domain, parent company, contact configuration, pricing, renewal copy and process |
| `data/templates.ts`, `data/profiles.ts` | Template catalogue and fictional project material |
| `data/intake.ts`, `data/content.ts`, `data/policies.ts` | Intake fields, audience guidance, FAQs and policy drafts |
| `lib` | Page metadata and local file export |
| `public` | Locally served portfolio imagery, social card, demo resume and QR code |

The demo paths are `/preview/architect`, `/preview/creative`, `/preview/executive`, `/preview/marketer` and `/preview/scholar`. The printed QR destination `/ananya-sharma` redirects to the Architect example. Update the QR image if that public URL changes. All profiles, project narratives and illustrated metrics are fictional. The architectural and paper artwork images were generated for these demos.

## Customer and ambassador handoffs

Template and plan links accept `?template=architect&plan=professional`. The form retains these two choices in the URL and session storage. Names, contact details, supporting files and other personal material stay in page memory. Reloading the page or closing the tab clears the form.

Customers download a text brief listing their selections, information and document filenames. The actual documents stay on their device. Ambassadors can download an application in the same way. Both flows explicitly describe their local completion state.

## Before accepting real orders

The business owner must approve renewal pricing, refund and service terms, privacy handling, a verified contact channel and the referral program conditions. Configure the verified address in `data/site.ts` when available. Hosting on the public domain and a receipt-confirmed operational handoff are separate launch steps.

Future database, authentication, uploads, publishing, payments, renewal and referral integrations can use the existing catalogue slugs, plan IDs and intake field definitions. ApnaCard is identified as a planned integration.

See [implementation progress and verification](./IMPLEMENTATION_PROGRESS.md).
