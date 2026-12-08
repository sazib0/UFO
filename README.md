# UFO - Unified Financial Orchestrator

UFO is a web-based financial management dashboard for bringing core finance
operations into one interface. It provides navigation and reusable screens for
accounting, financial planning and analysis, tax, payroll, cheque management,
reporting, documents, and system settings.

## Screenshots

![UFO dashboard](Demo%20Image/UFO.png)

![UFO financial modules](Demo%20Image/UFO2.png)

## Features

- Central dashboard with financial metrics and module highlights
- Accounting and bookkeeping workflows
- Budgeting, forecasting, scenarios, KPIs, and variance analysis
- Tax filing, payment, compliance, calendar, and audit management
- Payroll processing, employee data, attendance, deductions, and benefits
- Cheque issuance, clearing, returns, registers, and bank integration
- Central and module-specific reports
- Documents and application settings
- Responsive layouts with light and dark theme support
- Collapsible sidebar navigation

## Modules

### Accounting and Bookkeeping

- Chart of accounts
- General ledger
- Transactions
- Accounts payable
- Accounts receivable
- Bank reconciliation
- Expense management
- Financial reports
- Audit trail
- Transaction, invoice, bill, payment, journal, expense, and setup forms

### Financial Planning and Analysis (FP&A)

- Budgeting
- Forecasting
- Scenario planning
- Variance analysis
- KPI management
- Financial modeling
- Reports and insights

### Tax Management

- Tax filings and payments
- Tax documents
- Compliance tracking
- Tax calendar
- Audit management
- Tax reports
- Filing, adjustment, compliance, and audit response forms

### Payroll Management

- Employee payroll
- Payroll processing
- Payroll history
- Leave and attendance
- Tax deductions
- Benefits
- Payroll reports
- Employee, calculation, bonus, leave, tax, and benefits forms

### Cheque Management

- Cheque issuance and clearing
- Outstanding cheque tracking
- Cheque returns and cancellation
- Cheque register
- Cheque reports
- Bank account integration

### Reports and System

- Cheque, payroll, tax, financial, custom, scheduled, and archived reports
- Document management area
- Application settings

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Next.js 13 | Application framework and routing |
| React 18 | User interface |
| TypeScript | Type-safe application code |
| Tailwind CSS | Utility-first styling |
| Radix UI | Accessible UI primitives |
| Lucide React | Icons |
| React Hook Form | Form state and validation integration |
| Zod | Schema validation |
| Recharts | Charts and visualizations |
| next-themes | Light and dark theme handling |

## Project Structure

```text
UFO/
├── app/                         # Next.js App Router pages
│   ├── accounting/              # Accounting and bookkeeping module
│   ├── cheques/                 # Cheque management module
│   ├── documents/               # Document management page
│   ├── fpa/                     # Financial planning and analysis module
│   ├── help/                    # Help page
│   ├── payroll/                 # Payroll module
│   ├── reports/                 # Reports module
│   ├── settings/                # Application settings
│   └── tax/                     # Tax management module
├── components/
│   ├── dashboard/               # Dashboard cards and metrics
│   ├── layout/                  # Header, sidebar, and navigation
│   ├── shared/                  # Shared module and form layouts
│   ├── theme/                   # Theme controls
│   └── ui/                      # Reusable Radix-based UI components
├── hooks/                       # Custom React hooks
├── lib/                         # Shared utilities
├── types/                       # Shared TypeScript types
├── public/                      # Static assets, if present
└── Demo Image/                  # Project screenshots
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
git clone https://github.com/sazib0/UFO.git
cd UFO
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000` in a browser.

### Production Build

```bash
npm run build
```

The project is configured for static export. Build output is written to the
`out/` directory.

To preview the exported site with a static file server:

```bash
npx serve out
```

To run the standard Next.js production server:

```bash
npm start
```

## Current Project Status

The repository currently provides the application structure and user interface
for the financial modules. Dashboard values and module data are demonstration
content. Backend services, persistent storage, authentication, business logic,
and API integrations are not included in the current implementation.

## Configuration

- Static export is enabled in `next.config.js`.
- Next.js image optimization is disabled for static hosting.
- TypeScript path aliases map `@/*` to the project root.
- Tailwind CSS theme and animation configuration is in
  `tailwind.config.ts`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build or static export |
| `npm start` | Start the Next.js production server |
| `npm run lint` | Run Next.js lint checks |

## Deployment

Because static export is enabled, the contents of `out/` can be hosted on a
static hosting platform such as GitHub Pages, Netlify, Cloudflare Pages, or
Vercel. Configure the deployment root or publish directory as `out`.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make the changes and verify that the build passes.
4. Open a pull request with a clear description of the update.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for
details.
