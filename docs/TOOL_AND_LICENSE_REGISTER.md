# Tool and resource disclosure register

## M7.1 final polish · 15 December 2026

Codex assisted with presentation code, copy, original achievement SVG paths, existing Lucide icons, browser checks and the local comparison gallery. The final pass reused the tools below and the local fictional audit fixture. The baseline export was built from 52942a5. No additional package, asset download or external service.

## M7.1 · 15 December 2026

The participant's M7.1 prompt, supplied prototype and sibling MoneyWise-UX-Audit informed wording and task hierarchy. Applied the supplied principles of focused questions, visible consequences and relevant feedback. No new external design asset, font, design research claim or package. Codex assisted with design, implementation, copy, regression migration and evidence. Existing React, Lucide, Motion, GSAP, Playwright Chromium/WebKit and Vite were reused. The screenshot script adapts the prior audit measurement function. The fixture and baseline captures come from that local fictional audit. Browser recordings use Playwright. Local Python and existing Pillow 12.3.0 (HPND) checked PNG decoding and dimensions. These tools are outside the shipped app. No live student observation.


Verified for M0 on 13 December 2026. Direct versions are exact in `package.json` and the resolved tree is in `package-lock.json`. Compatibility and licenses were checked with `npm view <package>@latest version engines peerDependencies peerDependenciesMeta license --json` against the [official npm registry](https://registry.npmjs.org/) and compared with installed manifests and notices. TypeScript was selected from the compatible stable 6.0 line.

| Actual tool or resource | Use | Version or source | License or disclosure |
|---|---|---|---|
| ChatGPT | Planning, prototype and handoff assistance | Supplied handoff | Disclose tool and participant review in submission. |
| Codex | M0 implementation, verification and documentation assistance | Current workspace session | Disclose tool and participant review in submission. |
| Node.js | Installed runtime for local tooling | 26.14.0, arm64, macOS 27.2.1 | MIT with bundled third-party notices. |
| npm | Package metadata, lockfile, installation and audit | 11.21.3 | Artistic-2.0. |
| Git | Read-only workspace inspection | 2.54.0 (Apple Git-157), pre-existing | GPL-2.0. |
| Playwright browser binaries | Local preview smoke | Chromium 160.0.8195.19 and WebKit 27.2, with Playwright's FFmpeg helper | Bundled upstream and third-party terms. Local testing only. |
| System font stack | Interface typography | Operating system fonts | No font files distributed. |
| MoneyWise design tokens | Approved Midnight & Lime palette, spacing and geometry | Participant-supplied handoff, `reference/design-tokens.css` | Approved design reference. |

Notice paths below are relative to `node_modules/`.

| Direct package | Exact version | Purpose | License | Installed notice |
|---|---|---|---|---|
| `react` | 19.3.1 | UI | MIT | `react/LICENSE` |
| `react-dom` | 19.3.1 | Browser rendering | MIT | `react-dom/LICENSE` |
| `lucide-react` | 1.91.0 | Shell icons | ISC and MIT attribution for Feather-derived icons | `lucide-react/LICENSE` |
| `vite` | 8.4.2 | Build, dev server, preview | MIT | `vite/LICENSE.md` |
| `@vitejs/plugin-react` | 6.3.1 | React build integration | MIT | `@vitejs/plugin-react/LICENSE` |
| `typescript` | 6.0.3 | Strict typecheck | Apache-2.0 | `typescript/LICENSE.txt`, `typescript/ThirdPartyNoticeText.txt` |
| `@types/react` | 19.3.3 | React types | MIT | `@types/react/LICENSE` |
| `@types/react-dom` | 19.3.0 | React DOM types | MIT | `@types/react-dom/LICENSE` |
| `@types/node` | 24.19.5 | Node types, 24 LTS baseline | MIT | `@types/node/LICENSE` |
| `tailwindcss` | 4.3.5 | Utility styles | MIT | `tailwindcss/LICENSE` |
| `@tailwindcss/vite` | 4.3.5 | CSS build integration | MIT | `@tailwindcss/vite/LICENSE` |
| `eslint` | 10.17.0 | Lint | MIT | `eslint/LICENSE` |
| `@eslint/js` | 10.0.1 | Recommended lint rules | MIT | `@eslint/js/LICENSE` |
| `typescript-eslint` | 8.75.0 | TypeScript lint support | MIT | `typescript-eslint/LICENSE` |
| `eslint-plugin-react-hooks` | 7.1.1 | React hooks lint rules | MIT | `eslint-plugin-react-hooks/LICENSE` |
| `vitest` | 5.1.2 | Unit checks | MIT | `vitest/LICENSE.md` |
| `@playwright/test` | 1.66.0 | Production browser smoke | Apache-2.0 | `@playwright/test/LICENSE`, `@playwright/test/NOTICE` |

**Compatibility.** React DOM requires React `^19.3.1` and Lucide accepts React 19. Vite requires Node `^20.19.0 || >=22.12.0`, React’s Vite plugin accepts Vite 8, the Tailwind plugin accepts Vite 8, and Vitest 5.1.2 accepts Vite 8 and the installed Node 26. React DOM types accept the installed React types. ESLint 10 satisfies the JavaScript and hooks lint packages. `typescript-eslint@8.75.0` supports TypeScript `>=4.8.4 <6.1.0`, so M0 pins 6.0.3. Node 24 is the handoff baseline and is covered by the checked package engine ranges. The actual verification environment used Node 26. [Vite setup](https://vite.dev/guide/) · [Tailwind Vite setup](https://tailwindcss.com/docs/installation/using-vite) · [Playwright browser setup](https://playwright.dev/docs/browsers)

**Installed notices.** All 194 installed package directories enumerated from the lockfile declared a license. The set included MIT, Apache-2.0, BlueOak-1.0.0, 0BSD, ISC, CC-BY-4.0, BSD-2-Clause, BSD-3-Clause and MPL-2.0. Playwright core has `LICENSE`, `NOTICE` and `ThirdPartyNotices.txt`. Lucide’s `LICENSE` contains Feather attribution, applicable to used icons including Moon, Plus and Target. For public release, review bundled components and retain the applicable redistribution notices with the public files.

**Results.** Registry-backed install and cache-backed `npm ci` both succeeded with strict peers, strict engines and lifecycle scripts disabled. All M0 checks passed. The online npm audit returned zero reported vulnerabilities on the check date. See [QA_REPORT.md](QA_REPORT.md).

## M1 additions, 13 December 2026

Codex assisted with the financial engine, repository, store, tests and QA. The participant retains responsibility for review and explanation. Local Python 3 Decimal arithmetic independently checked the monthly fixtures using a running balance.

| Package | Installed | Use | License file relative to node_modules |
|---|---|---|---|
| zod | 4.6.7 | Strict command and versioned snapshot validation, promoted from a transitive dependency | MIT, `zod/LICENSE` |
| zustand | 5.1.0 | Vanilla store after successful local save | MIT, `zustand/LICENSE` |
| @vitest/coverage-v8 | 5.1.2 | Development only, branch and line measurement | MIT, `@vitest/coverage-v8/LICENSE` |

Verified metadata with `npm view` before installation. Zustand accepts Node ≥12.20 and React ≥18 when used with React. The provider matches the Vitest 5.1.2 peer exactly. All nine new lockfile entries declare MIT. Existing locked versions were retained. The npm install reported zero vulnerabilities. All 167 declared Node engine ranges accept 24.19.0 and 26.14.0. The local Node 24 distribution includes npm 12.0.2. Its compatibility checks ran Node directly against the common npm 11.21.3 install. See [QA report](QA_REPORT.md) for scope.

shadcn/ui, Recharts, Motion, GSAP, Lottie and React Testing Library remain planning entries for future slices.

## M2 additions, 13 December 2026

Codex assisted with M1 verification and local commit, M2 implementation, accessibility, Playwright and Vitest tests, screenshot review, debugging and documentation. The participant must review and explain the work and disclose AI assistance in the eventual README and submission. Git created the authorized local M1 commit. Python 3 handled local evidence and CSV checks.

Motion for React is the only new direct dependency. Registry metadata and installed manifests were checked for React 19 compatibility and MIT notices. All four additions are locked. Notice paths below are relative to `node_modules/`.

| Package | Installed | Use | MIT notice |
|---|---|---|---|
| motion | 15.0.2 | Direct, React transitions and reduced motion | `motion/LICENSE.md` |
| framer-motion | 15.0.2 | Transitive React animation runtime | `framer-motion/LICENSE.md` |
| motion-dom | 15.0.2 | Transitive DOM animation support | `motion-dom/LICENSE.md` |
| motion-utils | 15.0.0 | Transitive animation utilities | `motion-utils/LICENSE.md` |

The chart uses native SVG. Screenshots in `docs/qa/` are Chromium captures of this build with fictional entries. No external images, hosted fonts, analytics or financial APIs were added. Recharts, GSAP, Lottie, shadcn/ui and React Testing Library remain unused. Keep applicable notices at release.

## M3.1 · 13 December 2026

Codex assisted with preflight, the authorized local M2 Git commit, implementation, fixture tests, browser automation, visual comparison and evidence. The participant must review, understand and disclose this work. ChatGPT handoff and prototype attribution remains as above.

No new packages, account, network service or external assets. Reused the locked React, TypeScript, Motion for React, Lucide icons, Zustand, Zod, native browser storage, CSS and SVG. Used Vite, ESLint, Vitest with V8 coverage, Playwright Chromium and WebKit, Git and local Python 3 for checks and documentation. The eight M3.1 images in `docs/qa/` were captured in Chromium using only fictional records. The supplied v1.3 HTML and screenshots remained references. `npm ls gsap` returned an empty tree. GSAP review and installation remain a future M3.2 task.

## M3.2 · Financial planning and growth

Codex assisted with planning, visualizations, tests and documentation. npm metadata and the [GSAP Standard License](https://gsap.com/standard-license/) reviewed. This student tracker uses animation playback and offers no animation builder. Retain upstream notices. Installed gsap 3.15.1 and @gsap/react 2.1.2 with strict peers, engines and scripts disabled. React adapter requires React ≥17 and GSAP ^3.12.5. One GSAP copy. No paid assets. M3.1 initial JS 148.54 kB gzip, M3.2 initial 152.80 kB and lazy Grow including GSAP 29.16 kB.

## M4 · Financial intelligence

Codex assistance covered implementation, testing, visual checks and education copy. No new packages. Risk, access and return concepts checked against the [SEBI financial education booklet](https://investor.sebi.gov.in/pdf/downloadable-documents/Financial%20Education%20Booklet%20-%20English.pdf).

## M5 · Personalization, motion and portability

Codex assisted with code, original SVG, tests and captures. No new packages. Used [SEBI Investor](https://investor.sebi.gov.in/) and its [fraud guide](https://investor.sebi.gov.in/beware-of-investment.html) for the safety lesson. Both opened during development. [OWASP CSV Injection](https://owasp.org/www-community/attacks/CSV_Injection) informed defensive export handling. No automatic network calls.

## M6 · Final local inventory

Codex assisted with the integrated engineering audit, targeted fixes, test automation, production captures, local Git checkpoints and preparation of the README, presenter materials and reports. No new dependencies. Verified Node 26.14.0, npm 11.21.3, Chromium 160.0.8195.19 and WebKit 27.2. A native SafariDriver session was unavailable with the current settings. Used local Python 3 Decimal as an independent check and shell tools for evidence review. No student study, third-party media or real financial service was used.

Runtime inventory is locked in package-lock.json. npm ls confirmed one installed copy of React, GSAP and Motion. React DOM also uses Scheduler 0.28.0 (MIT). [Production notices](../public/THIRD_PARTY_NOTICES.txt) collect upstream license texts and original GSAP, CSSPlugin and adapter headers, including upstream attribution. Vite copies this file into the build. GSAP and @gsap/react are distributed under their [Standard License](https://gsap.com/standard-license/). No paid plugin installed. Earlier planning entries for unused packages are historical only. See [README](../README.md) for the current summary.

M7-A · Codex implementation, tests and records. Existing toolchain and original local assets. No new packages.

M7-B · Codex implementation, tests and records. Existing toolchain and original local assets. No new packages.

M7-C · Codex implementation, tests and records. Existing toolchain and original local assets. No new packages.

M7-D · Codex implementation, tests and records. Existing toolchain and original local assets. No new packages.

M7-E · Codex implementation, tests and records. Existing toolchain and original local assets. No new packages.

M7 additions use the existing locked packages and native browser capabilities. Original MoneyWise vector mark in public/moneywise.svg, rendered at 180, 192 and 512 pixels with local Playwright Chromium. The build uses Node crypto and filesystem modules. Service Worker, Cache Storage, manifest and installation guidance add no SDK or external asset. A local Node loopback server inside the update test serves disposable build variants only. No production service, tracking, language pack or new dependency.

M7-F · Codex implementation, tests and records. Existing toolchain and original local assets. No new packages.

## M7.2

The production dependency manifest and lockfile match the final-polish baseline. Original goal and celebration SVGs use local assets. Existing Lucide, Motion, GSAP and @gsap/react remain as registered. OpenAI Codex assisted with development, independent check fixtures, local Chromium and WebKit automation, image and recording capture, and documentation. Official shadcn MCP was registered in Codex for development. Runtime code stays local. No external asset was incorporated and no registry source was copied. See [the component and asset register](M72_COMPONENT_AND_ASSET_REGISTER.md). Playwright provided WebM recording support and Pillow decoded screenshot evidence locally. Neither is an application runtime dependency.

## M8.1 preview

Vercel Hobby serves only Vite's static build in a dedicated project. Vercel CLI 68.2.0 and Codex assisted with upload and verification. No additional application dependencies, assets or paid features. Playwright Chromium and WebKit ran reproducible mobile and offline checks. ID generation uses the browser's native Crypto APIs. See [preview and verification](M81_PREVIEW_REPORT.md).
