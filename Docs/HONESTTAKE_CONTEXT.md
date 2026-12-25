# HonestTake — Product and Development Context

**Handover date:** 5 December 2026  
**Domain:** honesttake.in  
**Stage:** Early validation / pre-MVP  
**Purpose:** Give Codex sufficient product, business and technical context to continue development without needing the original ChatGPT conversations.

## 1. Instructions for the development agent

Read this document before proposing architecture or changing the codebase. Treat the repository and subsequently approved requirements as the source of truth for implementation. This document is a handover, not a finalized specification.

- **Established:** Founder-stated product direction or reported progress.
- **Proposed:** Previously discussed idea, pricing or implementation approach; not an approved requirement.
- **Open:** Requires a decision or validation.
- **Reported:** Historical observation, not independently verified in this handover.

Do not silently promote proposals into requirements. Make reasonable reversible implementation choices, document them, and flag material business decisions for founder approval. Keep this document updated when decisions change. Never commit credentials, customer submissions, personal data or API secrets to the repository.

## 2. Product vision and origin

**Established:** HonestTake is a paid, private human-feedback marketplace for individuals and businesses. It connects people who need honest opinions (requesters) with people willing to provide thoughtful feedback for compensation (reviewers).

The problem is that asking friends, colleagues or online communities for feedback can be awkward, slow, biased, or unreliable. Even when people are willing to help, meaningful feedback costs time and effort. HonestTake aims to reduce the hesitation to ask and give reviewers an incentive to respond thoughtfully.

The founder's working pitch, paraphrased faithfully:

> Share something privately — a CV, reel thumbnail, business idea, or similar material. Ask one question and receive three or more honest answers from real people who are paid for their time. If an answer makes you wonder why, ask that reviewer a follow-up. Pay a small one-time fee, with no subscription.

The intended value is independent human perspective, not AI-generated feedback, public product ratings, or a social network. Honest feedback may be positive or negative; payment must not depend on the opinion being favorable. The platform should not promise guaranteed correctness or commercial success.

## 3. Product positioning and audience

**Established:** The product should be accessible to both businesses and ordinary individuals, not limited to agencies or professional researchers. Keep the scope broad enough to review many types of material, subject to appropriate safety, privacy and moderation rules. Do not artificially restrict the product to startups or design testing.

Illustrative use cases (not mandatory launch categories):

| Requester | Material | Example question |
|---|---|---|
| Job seeker | CV/resume | What would make you hesitate to shortlist me? |
| Content creator | Reel thumbnail or visual | Which thumbnail would you click, and why? |
| Founder | Landing page or business idea | Would you try this product? What is stopping you? |
| Small business | Two advertisements | Which advertisement is more convincing and why? |
| Individual | A personal creative project | What is unclear or could be improved? |

Differentiation hypotheses: low entry price, one-off purchase, private sharing, broad review scope, compensated real people, structured independent feedback and follow-up questions. These are intended advantages, not established competitive superiority.

## 4. Business model

**Established:** Two primary marketplace roles: requester and reviewer. Requesters pay a one-time fee for a review request. Reviewers are compensated for their time. HonestTake retains the remainder before operating costs. No subscription is planned for the core service.

**Open:** Whether one account can act in both roles (reasonable design option); eligibility, identity verification, reviewer targeting, assignment, quality control, review deadlines, cancellation/refund rules, follow-up limits, settlement timing, tax treatment and payment provider. Do not hard-code these before decisions are made. An administrative/operator role is a proposed operational necessity, not a third customer segment.

### Historical pricing proposals — not approved prices

| Package | Requester price | Reviewer payout assumption | Gross remainder before other costs |
|---|---:|---:|---:|
| 1 general review | ₹99 | ₹30 × 1 | ₹69 |
| 3 general reviews | ₹199 | ₹40 × 3 | ₹79 |
| 5 general reviews | ₹349 | ₹45 × 5 | ₹124 |
| 3 targeted reviews | ₹599 | ₹100 × 3 | ₹299 |

Earlier proposed price experiments included ₹149, ₹199 and ₹249. A paid pilot at approximately ₹249 was also discussed. The survey's most common expected reviewer payout was reportedly ₹50. At ₹199 for three reviewers receiving ₹50 each, only ₹49 remains before payment fees, taxes, refunds, support and infrastructure. These are illustrative arithmetic, not validated unit economics. The one-review package was a pricing experiment; the main pitch remains three or more opinions. Do not implement a live price list based on this table alone.

### Historical competitor research

Earlier discussions considered PickFu, Lyssna, TractionWay, PennyForYours, Userbrain and UserTesting. Historical assistant-reported reference prices included PickFu from $1/response, Lyssna around $1/test-minute, TractionWay $29/25 responses, PennyForYours 30p + 50p, Userbrain $49/month and UserTesting quote-based pricing. These figures are unverified historical snapshots with potentially different package definitions; recheck before relying on them, publishing comparisons or setting prices. Competitors overlap in research, surveys and usability testing; do not claim HonestTake has no competitors.

## 5. Validation completed and lessons

**Reported:** The founder designed a Google Forms experiment, with Apps Script discussed as a means to create the form. It asked participants to supply demographic details (name, age, profession), compare two fictional ads for the same brand in different visual styles, provide an opinion and final review, then answer whether they would spend similar or greater time if paid, their expected compensation, and whether they would join HonestTake as reviewer or requester. The brand was introduced toward the end. Side-by-side presentation of the two ads was discussed. The survey was positioned casually, in a college-project-like tone, to encourage participation.

**Reported results:** Distributed to approximately 1,000 people; 9 responses (~0.9% response rate, assuming 1,000 recipients). Earlier analysis reported six willing reviewers and two maybes, ₹50 as the most common payout expectation, one definite buyer at ₹199 (possibly the founder's test response) and five maybes. Responses were generally short, with the overall review field reportedly blank; the sample leaned toward IT and ages 25–34. Raw response data is not available in this handover, so verify counts and wording before using them externally.

The founder interpreted the difficulty of obtaining free feedback as a possible market gap. However, low survey response does not establish willingness to pay, demand, or the effectiveness of paid feedback. Reviewer interest is not equivalent to reliable supply; hypothetical willingness is not a purchase.

**Next validation milestone:** Obtain one real paying requester and complete a paid reviewer task end to end. Measure response quality, completion rate, turnaround, reviewer effort, willingness to pay again and contribution margin. Manual pilot operations are acceptable before building a full marketplace. Do not describe the experiment as proven traction or invent testimonials.

## 6. Branding, domain and outreach

- **Established:** Working/final chosen brand name: HonestTake. Earlier names included HonestReview and No Question Too Small (not selected).
- **Reported:** Founder registered honesttake.in. Zoho Mail domain setup was discussed. **Confirmed on 5 December 2026:** The founder supplied `hello@honesttake.in` as the official address for the public website.
- **Confirmed:** The founder supplied the interlocking trust logo and standalone icon as PNGs and requested their use on the website. The full logo includes the brand lettering.
- **Open:** Final tagline, page palette, page typography and approved public copy. The first local draft uses the proposed visual direction in section 16.

### First customer outreach

The founder wants to recruit a real paying pilot customer rather than simply build features. GroupListener (grouplistener.com) was researched on 4–5 December 2026 as a potential prospect. Prior research described it as an AI social listening platform for lead discovery, brand monitoring, competitor research, AI filtering and alerts; a 15-day free trial was advertised. Mentioned sources included Reddit, Telegram, YouTube, Hacker News, X, GitHub and RSS. This is historical research, not freshly verified.

Proposed offer: three relevant independent reviewers assess GroupListener's landing page, focusing on whether they would start the free trial and why they would or would not. This would test clarity, positioning and conversion friction. HonestTake complements social listening with structured direct feedback; it is not itself a social listening service.

Prior research identified Vishal Kumar Poddar as a founder; no verified public email was found. LinkedIn outreach was suggested. Do not treat guessed email addresses as verified contacts. No customer commitment, payment or completed pilot is confirmed.

## 7. Immediate development objective — public landing site

**Established:** Founder wants a simple public website on honesttake.in so recipients of outreach emails can visit a credible page that explains the idea and makes clear it is currently in development/pilot. Initially a frontend-only website is sufficient. Do not make it look like a fully operational paid marketplace if it is not.

**Confirmed on 5 December 2026:** The first site is informational. Tell visitors up front that HonestTake is in development, show how the planned service would help them through Mira's fictional bakery flyer story, and close with the official contact email. The founder supplied `hello@honesttake.in`. Final public wording is open.

**Proposed first release:** Responsive, accessible, fast landing page with:

- Brand/logo and succinct value proposition.
- Clear pilot / early-stage status.
- A simple explanation of requester and reviewer journeys.
- Representative examples covering both individuals and businesses.
- A closing contact section showing the official email.
- Privacy-conscious language and a small footer with genuine contact information.

Suggested copy (draft, not final): “Get honest feedback from real people.” Supporting copy: “Share your idea privately, ask a question and hear what independent reviewers really think. HonestTake is currently in its pilot phase.”

Do not collect sensitive submissions, accept payments, show fabricated metrics, promise turnaround times or implement a fake functional workflow on the landing page. If adding a form, decide where submissions are stored, provide appropriate notice and consent, validate inputs and protect against spam. Prefer a simple verified contact route if no data handling mechanism is ready. Never embed service credentials in client code.

Suggested acceptance criteria: site renders well on desktop/mobile; valid semantic structure and keyboard access; visible pilot status; no broken links or fake actions; no unnecessary trackers; suitable title/description and favicon; successful production build; HTTPS and custom-domain configuration documented; deploy only with founder approval. Existing assets should be reused if available.

## 8. Technical context and constraints

**Established:** Founder is a software engineer familiar with Java/Spring Boot, React.js, PostgreSQL, JWT/security, Kafka, Docker, GitHub Actions and microservices. This experience is useful context, not a mandated stack. Founder wants to keep early operating expenses low and eventually support real backend and database workloads.

**Previously discussed:** Netlify as a potentially free/easy frontend host; hosting from the founder's local laptop as a way to avoid direct cloud compute fees, even during initial backend development. No final hosting decision or cloud account purchase is confirmed. Verify current hosting terms, limits and commercial usage before choosing.

**Proposed technical direction:** Start with the simplest suitable frontend and deploy independently. Evaluate a modular monolith before microservices for the MVP; avoid introducing Kafka, distributed systems or multiple cloud services without demonstrated need. For the landing page, a database and dedicated API are not inherently necessary. For local laptop hosting, assess uptime, electricity, ISP/CGNAT, TLS, security, backups, remote access and recovery; it is not automatically free or suitable for customer data. Prefer separating local development from public production hosting. These are recommendations, not settled architecture.

**Open decisions:** The future application's frontend and backend frameworks, database, authentication, object storage, CI/CD, hosting budget, geographic/data residency requirements, domain DNS and email integration. Section 14 records the stack and hosting target selected for the landing page. Preserve existing mail DNS records when configuring the website. Do not overwrite MX/SPF/DKIM/DMARC records inadvertently. Do not modify domain settings or deploy public services without approval.

## 9. Proposed functional MVP roadmap

The following is a candidate sequence, not an approved scope or timeline. Validate with the founder before implementation.

1. Landing site and manual pilot intake.
2. Authentication and requester/reviewer profiles; role-aware access.
3. Private review request creation: material, question, audience preferences, status and assignment.
4. Reviewer task acceptance, independent response submission and quality checks; requester receives feedback and can ask a follow-up.
5. Payment integration, payout accounting, refunds and reconciliation once commercial/legal decisions are made.
6. Administrative workflow, reporting, moderation, reliability and production hardening.

Potential workflow: requester drafts a request → submits it (payment timing TBD) → operator/system assigns reviewers → reviewers independently submit feedback → requester receives results → permitted follow-up → completion and settlement. Define failure states, retries, expiry, disputes, reassignment and cancellations explicitly. For pilot, manual assignment and settlement may be sufficient, subject to applicable rules.

### Candidate domain model — exploratory only

User, Role, ReviewerProfile, ReviewRequest, SubmissionAsset, ReviewAssignment, ReviewResponse, FollowUp, Payment, Payout, and AuditEvent. Do not create all these entities for the landing page. Review assignment should prevent duplicate reviews and unauthorized cross-request access. Define data lifecycle and account deletion before handling real private material. Decide anonymity/pseudonymity rules; do not assume requester or reviewer identity is publicly exposed.

## 10. Risks and non-functional requirements to address before live operations

- **Marketplace liquidity:** Ensure enough suitable reviewers and paying requesters; start with manually curated supply.
- **Quality:** Incentives can cause rushed or generic feedback; evaluate usefulness, enforce clear rubrics and handle duplicate or AI-generated responses. Do not require positive reviews.
- **Trust and privacy:** Private sharing is central to the pitch. Restrict access to authorized participants; avoid public indexing, use appropriate encryption and secure file access, minimize collected data and define retention/deletion. Be transparent that reviewers can see submitted material and that screenshots cannot be completely prevented.
- **Abuse and moderation:** Define acceptable content, report/block flows, handling of personal data, confidential material, harassment, spam and illegal content. Avoid unrestricted file uploads; validate size/type, scan and isolate files as appropriate.
- **Payments:** Use a suitable payment provider, server-side confirmation, idempotency, auditable records and reconciliation; do not store card data. Assess applicable Indian privacy, payment, tax and business obligations with qualified advice before launch. Do not describe funds as escrow without an appropriate compliant mechanism.
- **Reliability and security:** Least privilege, secure secret handling, backups, structured logs without private content, rate limits, error handling and tests. Avoid overengineering before validation.
- **Economics:** Balance affordability, reviewer compensation, fees and operational workload. Track actual costs and repeat usage, not just hypothetical survey intent.

## 11. Suggested repository and agent workflow

This structure is a proposal; adapt to the selected stack and existing files.

```text
honesttake/
  HONESTTAKE_CONTEXT.md
  AGENTS.md                  # concise repository instructions, if created
  README.md                  # setup, run, test and deploy instructions
  docs/
    DECISIONS.md             # approved product/technical decisions
    ARCHITECTURE.md          # when architecture is selected
  frontend/                  # or root app, if frontend-only
  backend/                   # add only when required
```

Use Git with small coherent commits; avoid unrelated refactors. Before each implementation task, inspect existing files and confirm requirements, then implement, run relevant tests/build/lint, and report changes, verification results, assumptions and remaining risks. Record major decisions with date, rationale and alternatives. Never claim successful deployment or tests unless verified. ChatGPT can remain the business/product planning workspace; Codex can own technical research, architecture and implementation. Synchronize material decisions through repository files rather than assuming automatic conversation-history sharing.

## 12. First prompt for Codex

> Read HONESTTAKE_CONTEXT.md in full. This is the handover for HonestTake, currently in early pilot validation. We want to start with the public landing website on honesttake.in, not a full marketplace. Inspect the repository and any available branding assets. Propose a simple, low-cost technical stack and landing page structure, including hosting and domain setup tradeoffs. Identify the decisions that still need my approval. Do not assume proposed prices, unverified contact addresses or future features are finalized. Do not implement payments, authentication or a backend unless justified and agreed. Once we agree on the approach, implement the landing page with responsive design, accessibility, tests/build verification and setup/deployment documentation.

## 13. Handover limitations

This document consolidates available HonestTake project discussions and retrieved historical summaries as of 5 December 2026. It is not a verbatim export of every conversation. Raw survey responses, original logo image files, final email configuration, full historical competitor sources, existing code and DNS records were not available for inspection. Historical figures and prospect details are not freshly verified. No pricing, stack, deployment, legal policies or full MVP scope should be considered approved solely because they appear here. New suggestions in sections 7–12 are explicitly proposals to make the technical handover actionable. Update this document as the founder confirms decisions.

## 14. Landing website architecture discussion

**5 December 2026 · Landing site stack selected under founder-delegated authority**

- Build one responsive page in semantic HTML and plain CSS. A browser can open these files directly, which makes each change easy to inspect. Keep public files in `site/` and publish only that directory so the internal handover stays outside the deployed site. Present the fictional journey in normal reading order so visitors can follow the story by scrolling on a phone or navigating by headings.
- Netlify Free is the selected hosting target because it supports commercial use, HTTPS and external DNS. Its current hard limit is 300 credits per month, and exhausting the allowance can pause the site. Domain renewal and any mailbox fees are separate. At launch, inventory the existing DNS records, preserve mail delivery and authentication, and obtain founder approval before changing DNS or publishing. [Commercial use](https://www.netlify.com/solutions/web-applications/) · [Plan limits](https://www.netlify.com/pricing/) · [External DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
- A React frontend is worth revisiting when visitors need to sign in and manage requests or assignments. It can coexist with the static public site. Spring Boot and PostgreSQL are candidates for that later application. Manual pilot results should guide when to build it.

**5 December 2026 · Content direction confirmed by the founder**

The site should help an outreach recipient understand what is being built and how it could help them. The founder accepted the story-led direction ending with the official email after an earlier discussion of separate requester and reviewer invitations or a structured intake form. The official email is confirmed. Final wording is pending.

**Accepted story direction.** Mira, a fictional baker, shares a preorder flyer privately and asks what readers would do next. Independent reviewers interpret “Open Saturday” differently. A follow-up reveals why one reader expects walk-in sales, giving Mira a reason to clarify the pickup instructions before printing.

## 15. Development phases and founder walkthroughs

**5 December 2026 · Working agreement.** The founder delegated stack selection and asked for phased development with visibility into the codebase, the work in progress and the decisions being made. Start each phase by naming its outcome and the files involved. End it with a local demonstration or verification result, a brief tour of the changes and their rationale, and a checkpoint for founder feedback. Keep material decisions in this handover as they are made.

| Phase | Outcome | Founder walkthrough |
|---|---|---|
| 1. Direction and architecture | Record the audience, story, page flow, stack and public folder. Completed in this document. | Explain how the browser will display the page and which files the host will publish. |
| 2. Readable story | Create `site/index.html` with the development notice, Mira's journey and a closing contact section. | Open the page locally, trace Mira's question to its heading or paragraph, and demonstrate a text edit and refresh. Use the verified email when available. |
| 3. Responsive presentation | Add `site/styles.css` for typography, spacing, story layout and keyboard focus. | Trace one visible design choice to its CSS rule and inspect the page at phone and desktop widths. |
| 4. Launch review and publication | Verify keyboard navigation, readability, links, the official contact address and the public directory. Document the deployment steps. | Review the release locally. After explicit launch and DNS approval, publish and verify the live domain, HTTPS and mail configuration. |

## 16. First local website draft

**5 December 2026.** The founder requested a styled first draft and supplied the official contact email. The readable story and responsive design are available for review together. Launch and domain configuration remain a separate phase.

- **Visual direction chosen for the draft.** The design borrows from a printed editorial spread. A forest-green and warm ivory palette links the typography to the engraved portrait illustration. Sage distinguishes the workflow strip.
- **Founder-supplied branding, 5 December 2026.** The header and footer use the interlocking trust logo with its original lettering, and the browser tab uses the matching icon. Web-sized copies were exported from the supplied PNGs. Newsreader and DM Sans continue to set page content.
- **Components.** The header carries the development status. A three-step strip explains the planned service. Four expandable story chapters show Mira’s question, the three independent readings, her follow-up and the resulting edit. Other examples connect the service to job seekers, creators and founders. The closing email link uses the founder-supplied address.
- **Technology.** Semantic HTML, CSS Grid and Flexbox, local image assets and the browser's native `details` and `summary` controls. The website has zero runtime libraries. The public page has no forms or tracking scripts.
- **Images.** Both the engraved profiles and the bakery scene were generated for this draft. The fictional story label gives the bakery scene and sample reviewer answers their context.
- **Typefaces.** Newsreader sets headings and story quotations. DM Sans sets body text, links and controls. Local Latin WOFF2 files from Fontsource 5.3.0 and both SIL Open Font Licenses live in `site/assets/fonts/`. Visitors load all assets from the website itself.
- **Founder walkthrough.** Open `site/index.html` in a browser. In the source, search for “If you saw this flyer” to find Mira’s question. Edit that sentence, save and refresh to see the change in the first chapter. In `site/styles.css`, the `.hero-layout` rule defines the opening spread, and the 48rem media query stacks it vertically on smaller screens.
- **Verified locally.** The page and assets loaded in Edge from disk and over local HTTP. At widths of 320, 390, 768, 1024 and 1440 pixels, content fit within the viewport. The four story chapters responded to keyboard activation, navigation links reached their sections and the email link matched the supplied address. An automated desktop accessibility check with axe-core 4.11.0 reported zero violations in the tested state. The [project README](../README.md) explains local review and the intended deployment configuration.

## 17. ₹1,000 Challenge demo

**23 December 2026.** The founder requested a playable example where the choice itself expresses a preference. The landing page links to [the café challenge](../site/challenge.html). The demo uses three fictional cafés and ₹100 increments. Keeping some or all of the budget is a valid choice. Each café bundles several features, so the player's explanation matters when interpreting the split. Hypothetical allocations cannot establish real purchase intent.

The demo uses plain JavaScript and local assets. It has no registration, purchases, rewards, analytics or answer collection. Choices and the reason stay in memory until restart or reload. Any future collection would require a separate decision about consent and data handling.

**Local walkthrough.** Open [the landing page](../site/index.html) and follow “Play the ₹1,000 Challenge”. Use Tab and Enter or Space. Try keeping everything, splitting ₹500 each between two cafés, and spending only ₹100. Verify the remaining balance, edit the split, check that a blank reason is rejected, then give one reason and review the summary. Play again and check that the previous answer and amounts are gone. Repeat at phone and desktop widths. The browser should send no requests as you play.

<details>
<summary>Illustration source and prompt</summary>

Built-in ImageGen produced the three panels in [cafe-scenes.jpg](../site/assets/cafe-scenes.jpg). The stylesheet displays one panel per café.

```text
Use case: illustration-story. Asset type: website illustration sprite, one portrait 4:5 print with THREE EQUAL HEIGHT, separate rectangular panoramic illustrations stacked vertically, touching exactly edge to edge, full bleed, no margins, no gutters. Each row is a full width wide illustration of a different dreamy café. First scene EXACTLY top third of image, second scene EXACTLY middle third, third scene EXACTLY bottom third. Straight horizontal edges.
Style: a master illustrator's gorgeously detailed midcentury travel posters, graphic gouache and textured cut paper shapes with delicate dry-brush shadows, subtle screen print grain and dappled afternoon sunlight. Rich, harmonious, slightly muted palette with very dark accents. Full of personality, colourful, art-directed, thoughtfully composed with depth, instantly legible even at small sizes. Each independent scene invites you to sit down for coffee. Emphasize prominent foreground objects near the vertical center of each strip, avoid putting essential elements near the edges.
TOP horizontal panel, botanical reading café in forest greens, cream and pale sage. A hot coffee in a big green ceramic cup on a warm wood table beside stacked books, lush leafy plants framing the scene, sunbeams through tall sunlit windows, cosy corner chairs and bookshelves behind.
MIDDLE horizontal panel, golden orange and warm terracotta bakery café in the sun. Plump beautifully flaky, golden crescent croissants on trays in foreground, a terracotta and cream striped awning at the top of this scene, sunlight on a glass pastry counter full of tempting pastries, bakery shelves and hanging lights in the background.
BOTTOM horizontal panel, periwinkle-blue and dusky indigo retro vinyl listening café. Closeup of a wooden turntable playing a black vinyl disc beside a tall glass of iced coffee on a wooden café counter. Wooden hi-fi speakers, shelves of vinyl records, hanging lamp with a warm orange accent and a relaxed blue café interior behind.
No text or lettering anywhere, no signs, no brand marks, no numbers, no people, no border, no rounded corners, no white margins. Flat straight-on artwork.
```

</details>
