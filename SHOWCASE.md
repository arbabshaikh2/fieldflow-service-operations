# FieldFlow — Independent Software Project

**Positioning:** A service-request, quote, booking and follow-up workspace for small home-service businesses.

**Public product website:** https://arbabshaikh2.github.io/fieldflow-service-operations/

**Interactive operations dashboard:** https://arbabshaikh2.github.io/fieldflow-service-operations/dashboard.html

**Customer intake portal:** https://arbabshaikh2.github.io/fieldflow-service-operations/request.html

**Developer portfolio:** Arbab Shaikh — https://github.com/arbabshaikh2

## 1. The business problem

A small plumbing, HVAC, electrical, cleaning or landscaping company may receive enquiries through its website, calls and informal messages. If requests are handled across disconnected messages and spreadsheets, the team has to manually track which requests are new, which quotes are outstanding, which appointments are confirmed, and which customer needs a follow-up.

FieldFlow is built around a simple product hypothesis: a connected intake-to-booking workflow can make that work easier to track. This is a plausible product category, not a claim that FieldFlow already has customers or measured commercial results.

## 2. Who could use it?

| Target business | Example workflow |
| --- | --- |
| HVAC company | Capture air-conditioning repair enquiry, record estimate, book a service visit. |
| Plumbing contractor | Qualify a leak request, quote the repair, arrange the appointment. |
| Electrical services | Track lighting installation leads, open estimates and scheduled visits. |
| Cleaning services | Capture a request for end-of-lease cleaning and manage the booked job. |
| Landscaping | Record garden work enquiries, estimates and customer follow-ups. |

The original freelancing target is US and Australian service businesses. International work requirements, local privacy laws, business processes and market fit must be assessed for each actual customer independently.

## 3. Complete use case: leaking kitchen tap

This is a fictional example, using no actual customer data.

1. **Customer intake:** Open the customer portal. Enter a fictional name/email, choose Plumbing, enter the service area and describe the leaking tap. Submit the request.
2. **Opportunity created:** Open the dashboard. The request appears in the New pipeline and recorded activity shows the incoming request.
3. **Qualification:** Open its detail modal and change the stage to Qualified. This represents an operator's review, not automated verification of a real person.
4. **Quotation:** Move the stage to Quoted, enter an example $420 amount, and set a follow-up date. The quote amount and open quote total are updated. This is an internal estimate record; it does not automatically email or issue a legal quote.
5. **Booking:** Once the fictional customer accepts, select Booked, choose a date/time, and save. The system rejects an exact duplicate appointment slot for the same sample team. No calendar invite or service dispatch is sent.
6. **Review:** Open Bookings; the request and its time are listed. Reload the browser; the record persists in this browser's sample storage.
7. **Manage and export:** Search for the customer in Requests, filter by stage, inspect the activity and export the CSV. After the work, mark the request Completed.
8. **Follow-ups:** Open Follow-ups to review due and overdue records; the operator can update dates and decide when to contact the customer. The app never sends automated outreach.

## 4. Features implemented

- Public product landing page linked to the working customer request portal and operations dashboard.
- Responsive dashboard layout, four summary metrics and opportunity pipeline.
- Customer service request form with field and email validation.
- Request deduplication by normalized email, service, area and description.
- Guarded stage transitions (New → Qualified → Quoted → Booked → Completed; an allowed closed/reopen path also exists).
- Internal quote recording with positive-amount validation.
- Follow-up dates, due/overdue indicators, and activity history.
- Exact-time booking conflict validation for a single sample service team.
- Search, stage filters and CSV export.
- Browser-local interactive showcase; separate real Node.js/SQLite local edition with HTTP API and database persistence.

## 5. Architecture and stack

### Local full-stack implementation

- **Frontend:** HTML, CSS, JavaScript; accessible native form elements and responsive CSS.
- **Backend:** Node.js built-in HTTP server; JSON API and input validation.
- **Database:** Node.js SQLite module, persisted requests and activity events; a unique constraint prevents request duplicates, and a conditional unique index protects booked slots.
- **Routes:** GET /api/health, GET /api/requests, POST /api/requests, PATCH /api/requests/:id.
- **Run:** Node 22.13+; npm start; open http://127.0.0.1:4173/.
- **Tests:** npm test checks the HTTP/database workflow and the separate showcase storage adapter. No required external API or package install.

### Live showcase

- Static product website and interactive app, deployed to a public hosting URL.
- Browser storage is isolated per browser origin. Reloading demonstrates persistence in that browser; records are **not** synced between users.
- Only fictional records and sample company Harbor Services are shown. No real payments, customer emails, texts, service bookings or external network submissions.
- To serve real customer records, a shared authenticated backend and production deployment would be required. The downloadable source demonstrates the local implementation separately.

## 6. Verified proof and limitations

- December 24, 2026: **12/12 automated tests passed** (Node 24.24.0) for validation, deduplication, guarded stages, quote and booking rules, database restart persistence and static showcase flow.
- A real Chrome browser preview was manually replayed with fictional Casey Showcase, a $420 quote and a booking at 14:30. Request intake, qualification, quote, booking, reload, search and CSV download were observed.
- Product landing, customer portal, workspace return and product-overview return links were replayed in Chrome after adding the landing page; local static asset and link checks passed.
- The full automated Playwright suite was included in source; it could not run in the initial container because Chromium was unavailable. Do not claim that suite or real iPhone testing passed.
- The live showcase is not a multi-tenant production CRM. For real use, confirm auth/roles, security, data retention, backups, customer privacy, configurable timezones, slot durations and staff availability, live communications and payment integrations.
- No employer/client code, assets, official endorsements, paid customers, revenue, or business impact metrics are claimed.
- Source repository: https://github.com/arbabshaikh2/fieldflow-service-operations. Full backend source and tests are in the downloadable ZIP; the root files are the interactive static showcase.

## 7. Market relevance / legitimacy

Established tools demonstrate that these workflows exist as a real commercial category:

- [Jobber: product features](https://www.getjobber.com/features/) — requests, quotes, bookings, follow-ups and field-service operations.
- [Jobber: request basics](https://help.getjobber.com/en/articles/request-basics/) — customer forms feeding a team's service workflow.
- [ServiceTitan: Leads](https://help.servicetitan.com/docs/leads) — capturing and following up on leads to book jobs.

These are first-party product documentation references, not partners or endorsements. They validate the category, not FieldFlow's demand, traction, revenue, or competitive superiority. The next business step is to show an eligible service-business owner a concrete workflow and learn their specific needs before quoting a customization.

## 8. LinkedIn showcase draft (English)

**Hook:** A service request is only useful if the business can turn it into booked work.

I’ve been working on an independent software project called **FieldFlow**, designed around the day-to-day workflow of HVAC, plumbing, cleaning, electrical and landscaping service businesses.

It connects a customer request form with an operations dashboard where a team can review enquiries, record quotes, track follow-ups and schedule jobs. The project includes duplicate-request prevention, validated booking slots, searchable records and CSV export.

The local implementation uses Node.js and SQLite, and I’ve also published an interactive browser-based showcase using sample data.

Explore the workflow: https://arbabshaikh2.github.io/fieldflow-service-operations/

I’m interested in discussing custom web applications, customer portals and operational workflows for service businesses and agencies in the United States and Australia.

#WebDevelopment #NodeJS #BusinessAutomation #CRM #FieldService #FullStackDevelopment

Do not add fictional testimonials, client logos or claims that a real customer commissioned the project. The phrase "independent software project" preserves credibility while accurately describing the work.

## 9. Showcase media checklist

Before publishing on LinkedIn, prepare real screenshots from the actual public showcase: product landing, dashboard metrics and pipeline, and customer request form. A short silent screen recording can show the exact intake-to-booking sequence with sample data. Do not use fake screenshots or fabricated business results. Make the live project link prominent.

**Suggested carousel/storyboard:**
1. Problem: scattered enquiries and quote follow-ups.
2. Product: FieldFlow's landing page and clear target market.
3. Customer portal: submit fictional plumbing request.
4. Dashboard: request → quote → booking.
5. Engineering proof: verified checks and clear local-vs-live scope.
