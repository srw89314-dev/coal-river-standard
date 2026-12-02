# Coal River Standard — master to-do list
Updated December 2, 2026. This is the consolidated execution list for Coal River Standard. The public site is launched and accepting clients. Older Showroom roadmaps are not the current offer.

## November 16–17, 2026 verified progress checkpoint

**Master list remains 24 tasks.** No new tasks have been added. Earlier 27-item planning was a regrouping, not additional scope.

**Before this batch:** 2/24 fully complete (Tasks 1 and 2; 8.3% by strict equal-weight task count).
**After this batch:** 2/24 fully complete (8.3%). The work advanced several partially complete tasks, but none of their remaining acceptance gates can honestly be marked fully complete. This strict measure deliberately does not count partial work as completion.

**Evidence and corrections**
- Task 4: WV LLC formation approved, effective **November 10, 2026**, and WV state tax registration accepted per owner-provided records; unemployment processing/mailed certificate and private archival remain outstanding. The older unverified status below is superseded.
- Task 5: EIN remains **pending owner action** and stays first in the owner action queue.
- Task 13: 8-table PostgreSQL CRM schema committed in database/001_crm_schema.sql with RLS enabled and no access-granting policies. Not applied to a database, no authentication, not a working app.
- Tasks 14–16: draft monthly report and unit economics worksheet committed. Provider installation, real measurement, recurring price approval and distribution remain pending.
- Task 17: evidence-based fictional first-client rehearsal plan committed at operations/FIRST_CLIENT_REHEARSAL.md. The actual end-to-end test is not passed.
- Task 18: three **fictional** existing Website Showroom demos adapted and published under dist/demos/ and linked from dist/work.html. Source-level CSP fix, link checks and a GitHub Actions quality workflow added. 62-industry builder/export testing and browser/mobile QA remain pending.
- Task 20: checked committed HTML/CSS for three demo links, absence of inline styling, and disclaimers; Netlify reports production deploy ready and team login required. Real browser, device, keyboard, contact form and end-to-end acceptance tests remain pending.
- Public launch (Task 22) was not approved on this November checkpoint. That limit is superseded: the marketing site is live.

**Client decision:** The public site accepts inquiries. A production CRM is not required before the first basic client. Paid work still needs a written quote, a signed agreement, and the starting payment. The agreement draft needs a West Virginia attorney to review it before first use.

---

## Working rule
The owner authorized larger batches on November 15, 2026. Group related independent tasks, complete their available implementation and preparation, and report finished work, tests, concrete owner decisions and remaining dependencies at each substantial checkpoint. The earlier one-task-per-continue rule is superseded. Do not confuse a prepared template or manual prototype with a deployed system. Tasks needing owner documents, external approval, login, purchases, signatures or account opening remain dependent; explain the concrete dependency rather than pretending they are done.

## Already completed — do not repeat
- Company name chosen and filing/fees submitted per portal screenshots; agency approval itself remains unverified.
- Approved package pricing: One Page $595, Business $995, Expanded $1,495, Booking from $1,345, Starter Store from $1,995, Custom by quote.
- Monthly care: Site Care $199/mo ($159 founding), Site Growth $449/mo ($359 founding), Site Growth Plus $797/mo ($637 founding). Founding care discount = 20% off the first year.
- Founding client offer: 20% off one-time website builds for the first 5 clients. In exchange we ask for a short testimonial and permission to show the finished site in our portfolio.
- Public marketing site is live and accepting clients. Email only at coalriverstandard@gmail.com. We reply within one business day.
- Private GitHub/Netlify business site with separate Home, Services, Pricing, Our Work, About, Contact and privacy pages.
- Public inquiry form `website-inquiry` with name, business, email, optional website, referral, needs[], details, and customer_actions[]. Brand-only public identity.
- Notifications to coalriverstandard@gmail.com were confirmed on November 14, 2026, including destination and reply routing.
- Current sales templates, lead tracker, and service-agreement draft. The agreement draft is not attorney-approved.

## Ordered tasks
| # | Task | Status |
| --- | --- | --- |
| 1 | Contact-email cleanup | DONE |
| 2 | Client paperwork packet | DONE — TEMPLATES |
| 3 | Private client-file storage | PREPARED — BUSINESS DRIVE CONNECTION NEEDED |
| 4 | State formation and tax-registration documents | OWNER / EXTERNAL |
| 5 | EIN | DEPENDENT |
| 6 | Operating agreement | DEPENDENT |
| 7 | Municipal licensing and home-office questions | OWNER / EXTERNAL |
| 8 | Employer and brand readiness | OWNER / EXTERNAL |
| 9 | Bank requirements and business accounts | RESEARCH PREPARED — BANK CONFIRMATION / OWNER OPENING |
| 10 | Tax and bookkeeping setup | CASH WORKBOOK READY — TAX CLASSIFICATION OPEN |
| 11 | Stripe and invoice readiness | DEPENDENT |
| 12 | Hosting, support and care scope | CARE PRICES PUBLISHED — HOSTING ACCOUNT CHOICES OPEN |
| 13 | Client book — private first version | MANUAL STARTER READY — AUTHENTICATED APP PENDING |
| 14 | Analytics provider and included setup | READY |
| 15 | Monthly reporting workflow | AFTER CLIENT BOOK / MEASUREMENT |
| 16 | Analytics/care pricing and website wording | CARE PRICES PUBLISHED |
| 17 | End-to-end delivery rehearsal | AFTER PAPERWORK / STORAGE / PAYMENT TESTS |
| 18 | Showroom and portfolio decision | READY / OPTIONAL INTEGRATION |
| 19 | Final domain and website identity | OWNER + TECHNICAL |
| 20 | One consolidated website acceptance review | READY AFTER CONTENT |
| 21 | Search, privacy and launch preparation | AFTER FINAL DOMAIN / ANALYTICS |
| 22 | Public launch | DONE — MARKETING SITE LIVE |
| 23 | First-client outreach and market validation | ACCEPTING INQUIRIES |
| 24 | Later expansion | LATER / NOT LAUNCH BLOCKER |

### 1. Contact-email cleanup
Status: DONE

Record the owner-confirmed notification delivery and Reply-To; separate the category label from dropdown choices and submit a readable category value. Preserve spam filtering. A future received email will confirm the revised visual formatting.

### 2. Client paperwork packet
Status: DONE — TEMPLATE PREPARATION

Consolidate existing intake/proposal and Showroom scope, service-agreement draft, change-order, invoice, exact-version launch-approval, and handoff templates. Align package limits, two revisions, payment milestones, content rights, ownership, cancellation/refunds, support, and analytics. Mark legal review items clearly; keep completed client records out of GitHub.

### 3. Private client-file storage
Status: PREPARED — BUSINESS DRIVE CONNECTION NEEDED

Create a restricted Google Drive company/client folder structure; separate internal and shareable materials, define project IDs, versions, permissions, retention, export and backup/restore. Verify the correct business account; no passwords or payment cards in records.

### 4. State formation and tax-registration documents
Status: OWNER / EXTERNAL

Filing and fees were submitted according to portal screenshots. Verify agency status; save issued formation/tax documents and actual effective date. Approval is unverified. Do not refile because an old worksheet says draft.

### 5. EIN
Status: DEPENDENT

Using confirmed formation details, complete the official free IRS process and save the issued confirmation privately. Do not expose identifiers in source control.

### 6. Operating agreement
Status: DEPENDENT

Use the existing unsigned draft, insert verified formation details, review decisions, and have the owner adopt/sign it. Do not recreate a duplicate or claim it is signed.

### 7. Municipal licensing and home-office questions
Status: OWNER / EXTERNAL

Use the prepared application and clerk worksheet. Confirm category, fee, start date/license year, required identifiers, home occupation/zoning, B&O classification/rate/filing dates, submission and payment. Obtain and save required approval.

### 8. Employer and brand readiness
Status: OWNER / EXTERNAL

Confirm outside-business requirements at the employer; keep work separate from employer time/equipment. Close unresolved brand/trademark/domain checks; state acceptance alone is not trademark clearance. Avoid reopening the chosen name without evidence of a problem.

### 9. Bank requirements and business accounts
Status: RESEARCH PREPARED — BANK CONFIRMATION / OWNER OPENING

Check Climate First's current checking/money-market requirements, opening deposits, fees, eligibility, and required documents; compare alternatives only if necessary. Owner opens/funds accounts when eligible. Keep business funds and tax reserves separate from household funds.

### 10. Tax and bookkeeping setup
Status: CASH WORKBOOK READY — TAX CLASSIFICATION OPEN

Confirm tax treatment for website design, custom programming, digital deliverables, hosting/care and reporting; resolve city B&O and filing obligations. Build private revenue/expense/invoice/time records, startup contributions/reimbursements, tax-reserve transfers and a calendar. Treat 30% as a provisional reserve, not a verified liability.

### 11. Stripe and invoice readiness
Status: DEPENDENT

Configure verified business identity and bank destination; use hosted invoices/checkout. Define deposits, balances, receipts, refunds, cancellation/late-payment and disputes consistently with the agreement. Test success/failure, duplicates, refunds, fees and payout reconciliation before live collection.

### 12. Hosting, support and care scope
Status: CONCRETE PROPOSAL — OWNER DECISIONS / TESTS

Care plans are published: Site Care $199/mo ($159 founding), Site Growth $449/mo ($359 founding), Site Growth Plus $797/mo ($637 founding). Founding care discount = 20% off the first year. Still open: which hosting account the client owns, backups, and restore steps for a specific project. Do not reinstate the obsolete $59 promise.

### 13. Client book — private first version
Status: MANUAL STARTER READY — AUTHENTICATED APP PENDING

Build persistent authenticated phone/laptop records for clients, multiple contacts/sites, leads, projects, tasks, document references, invoice references, care plans and dated history; search/filter, follow-ups, exports and restore. No secrets/cards; fictional records until access controls and isolation are tested.

### 14. Analytics provider and included setup
Status: READY

Validate a provider on one controlled test site. Define visitors/visits/page views/sources, contact events, timezone, coverage, owner access, costs and privacy/consent. Included basic setup does not mean tracking has already been installed for clients.

### 15. Monthly reporting workflow
Status: AFTER CLIENT BOOK / MEASUREMENT

Link each website/property to its client. Draft period comparisons, separate inquiries from phone/email clicks, disclose missing data, add practical observations, and retain versions/history. the owner reviews before sharing. Start with manual entry/import; automation or client dashboards come later.

### 16. Analytics/care pricing and website wording
Status: AFTER COST / WORKFLOW CHECK

Published care prices and both founding offers are the current menu. Package build prices stay as published unless the owner changes them. Basic analytics setup is still confirmed per project.

### 17. End-to-end delivery rehearsal
Status: AFTER PAPERWORK / STORAGE / PAYMENT TESTS

Run one fictional client from inquiry to qualification, quote, accepted scope, test payment, content collection, revisions, change order, exact-version approval, launch/rollback and handoff. Track labor/cost/margin; record failures and fix them without real charges.

### 18. Showroom and portfolio decision
Status: READY / OPTIONAL INTEGRATION

Review the existing 62-industry configurations, styles and exports rather than rebuilding. Retest special-character escaping, links, placeholders, keyboard/mobile and export ownership. Polish restaurant, home-service and automotive concepts. Decide what belongs on Coal River Standard; internal builder/exporter stays private unless separately approved.

### 19. Final domain and website identity
Status: OWNER + TECHNICAL

Choose/register an owner-controlled domain; connect DNS/HTTPS and redirect/404 rules. Confirm public business email, first-name-only introduction and truthful service area; no home address/phone published by default. Finalize logo/favicon assets and licenses without inventing credentials or reviews.

### 20. One consolidated website acceptance review
Status: READY AFTER CONTENT

Review all pages on phone and desktop: layout, navigation, keyboard, contrast, overflow, accessibility, performance, contact validation/failure/success, categorized email and reply behavior. Keep a known-good version and one combined review record; retest only changes/failures.

### 21. Search, privacy and launch preparation
Status: AFTER FINAL DOMAIN / ANALYTICS

The marketing site is public. Fictional demos stay out of the index. Still open: sitemap, Search Console, and a measured inquiry report. Keep internal records private.

### 22. Public launch
Status: OWNER APPROVAL / DEPENDENT

The marketing site is live and accepting clients by the Netlify form. Keep internal records private. Fictional demo pages stay noindex.

### 23. First-client outreach and market validation
Status: AFTER READINESS + OUTREACH APPROVAL

The site accepts inquiries by email. Track each lead in the lead tracker. The founding build discount has 5 slots. Ask for a testimonial and portfolio permission only as that offer states, and only after delivery.

### 24. Later expansion
Status: LATER / NOT LAUNCH BLOCKER

After validated delivery, consider scoped menu PDFs, logos/identity, images, letterhead, stationery, business documents and creative bundles. Confirm formats, rights, revisions and pricing first. Add automated reporting/client dashboards or complex custom systems only after reliable private workflows.


## Task 1 evidence and limits
- Original delivery and Reply-To verified from the owner's November 14 screenshots, not inferred from code.
- Test was initially spam-filtered; continue checking Netlify Spam submissions. Do not disable the filter merely to pass a test.
- Category label moved outside the select so the label no longer includes all options. Payload now includes a readable selected label instead of a machine code.
- Regression checks cover preserved drafts, duplicate prompts, invalid submissions, all seven category values, failure behavior, and shared-page script safety.
- Formatting implementation is complete; revised appearance in a newly received notification is not yet observed. Include that focused check in Task 20, not a full repeated inquiry setup.

## Deferred and superseded
- Drop all old $299/$399/$749/$750/$999/$1,999 and $59/$79 care price hypotheses as current offers; use approved prices above.
- Do not recreate the company homepage, business inbox, inquiry route, or multipage conversion.
- A December 25 target from old planning is not a fixed deadline or launch approval.
- Do not count old percent-complete estimates as evidence or inflate progress for planning documents.
- Do not carry unrelated Hearthside, game, finance-site or household work into this venture's task list.
- No fresh formation submission merely because the original draft says “not filed.”
- Public showroom integration, ongoing care and creative expansion are optional; they must not silently become launch blockers.

## Source reconciliation
Reviewed the current business BACKLOG, LAUNCH_CHECKLIST, INQUIRY_SETUP and sales drafts; Showroom ROADMAP, EXECUTION_ROADMAP, CREATIVE_SERVICES_BACKLOG, CHRISTMAS_2026_LAUNCH_PLAN, SEO_AND_TRUST_LAUNCH, INQUIRY_PAYMENT_PLAN, INTEGRATED_RELEASE_REVIEW and LAUNCH_CONTROL; and the open preparation work:
- [Showroom PR 7 — scope/change/launch templates](https://github.com/srw89314-dev/website-showroom/pull/7)
- [Business PR 2 — detailed client book/analytics requirements](https://github.com/srw89314-dev/coal-river-standard/pull/2)

Those PRs are preparation sources, not evidence of built applications or accepted client agreements. Reuse and reconcile them in the matching numbered task; no blanket merge is implied.

## Task 2 evidence and limits
- Consolidated the reusable templates in [client-packet](client-packet/README.md), aligned with approved package prices and two revision rounds. Supersedes duplicate intake and proposal drafts in sales.
- Delivered an editable 16-page Word packet, with questionnaire/discovery, proposal, two-page scope, two-page agreement review draft, change order, invoice/payment preparation, revisions, exact-release launch approval, handoff, and optional publicity permission.
- Checked all 16 rendered pages, package prices, sample installment arithmetic, invoice/project balance separation and canonical template links. No completed client records or personal identifiers committed.
- Agreement is explicitly not ready for signature. Ownership/license wording, cancellation/refunds, warranties, liability, privacy, disputes and precedence require review. Owner support/hosting choices, tax treatment, payment setup and analytics validation remain in their numbered tasks.
- Task 2 ended before Task 3. That historical stop was superseded when the owner subsequently authorized larger batches.

## Operations batch — November 15, 2026
- the owner chose coalriverstandard@gmail.com as the owner for private business files. Connected Drive profile is personal; no company/client folders or records were written there. [Storage plan](operations/PRIVATE_STORAGE.md) and a portable folder scaffold are ready. Actual Drive creation, owner/permission checks and cloud restore remain pending the business connection.
- Built and delivered a blank twelve-tab Excel workbook for clients, contacts, sites, projects, follow-ups, documents, hours, invoices, checking cash and reserve-account records. [Workbook guide](operations/CLIENT_WORKBOOK.md). This manual starter is not the authenticated Task 13 app.
- Tested deposit/fee/invoice arithmetic, refunds, sales-tax exclusion from reserve basis, reserve-rate edits, missing-date flags and matched reserve transfers. Scanned authoring formula errors and checked native LibreOffice recalculation. Inspected all worksheet views. Test records were cleared. Microsoft Excel, Google Sheets conversion and mobile behavior remain unverified.
- [Bank research](operations/BANK_READINESS.md) verifies published opening amounts, e-statement fee conditions and variable-rate relationship rules. WV eligibility, LLC documents, pending city-license acceptance and full opening disclosures still need bank confirmation. No accounts opened or funds moved.
- [Bookkeeping and tax guide](operations/BOOKKEEPING_AND_TAX.md) separates a provisional reserve rule from actual liability; sales-tax classifications, B&O and payment amounts/dates remain unresolved. No filing or payment automation created.
- [Hosting/support proposal](operations/HOSTING_SUPPORT_PROPOSAL.md) is an older internal note. Published care prices now control the offer. Platform costs and rollback testing for a specific project remain open.
- Completed this batch's available deliverables. Required approvals, EIN, existing operating-agreement adoption, bank opening, Stripe and public launch remain dependent. No website release or outbound client/banker messages were made.
