# FieldFlow — Service Operations

**Independent software project · Arbab Shaikh**

FieldFlow connects service requests, quotes, bookings and follow-ups into one workflow for trades and service teams. The website leads visitors through an example, and the interactive workspace lets them try the real logic with fictional data.

- **Product website:** https://arbabshaikh2.github.io/fieldflow-service-operations/
- **Operations dashboard:** https://arbabshaikh2.github.io/fieldflow-service-operations/dashboard.html
- **Customer intake:** https://arbabshaikh2.github.io/fieldflow-service-operations/request.html
- **[Full showcase guide](SHOWCASE.md)** — business use case, market context, technical scope, tests, LinkedIn copy.
- **[Full source bundle](FieldFlow-full-source.zip)** — local Node.js/SQLite edition, HTTP API, UI, tests, and showcase build files.

## Try the workflow

1. Open Customer intake and submit **fictional** details.
2. Return to the dashboard, qualify the request, record a quote, choose a booking slot, then reload.
3. Search the request, review follow-ups and activity, or export CSV.

The browser-based website is interactive and stores sample records locally in your browser; it is not a shared production CRM. It makes no external customer submissions, sends or payments.

## Local full-stack edition

Download and extract the full source bundle. With Node 22.13+:

```bash
npm start
npm test
```

Open http://127.0.0.1:4173/. The API and SQLite database provide a genuine local persistent backend. The complete source bundle is standalone; the root HTML/JS/CSS files are the GitHub Pages build.

## Evidence

- **12 automated tests passed** against the HTTP/SQLite workflow and browser-storage adapter (Node 24).
- The browser showcase was manually tested in Chrome: synthetic request → qualified → quoted → booked → reload → search → CSV download.
- Landing page, portal and dashboard navigation were checked. No real iPhone QA or production multi-user security is claimed.
- See [Test results](TEST_RESULTS.md).

## Project context

Harbor Services and the displayed records are fictional. This is an original independent engineering portfolio project, not work commissioned by a real customer. Production integrations, authenticated users, inventory/booking constraints and customer data protection would be scoped for each client.

**Market category:** [Jobber features](https://www.getjobber.com/features/) and [ServiceTitan lead management](https://help.servicetitan.com/docs/leads) are examples of established workflows. They are not endorsements or FieldFlow customers.
