# InvoiceTrack

InvoiceTrack is a responsive finance workspace for tracking invoices, payments, and accountant tasks.

## Features

- Admin workspace for invoices, employees, reports, and settings
- Accountant workspace for assigned invoices and team tasks
- Separate invoice-processing and payment statuses
- Responsive dashboard and navigation for desktop and mobile browsers

## Run locally

```bash
npm ci
npm run dev
```

The development server prints the local URL when it starts.

## Demo access

Select a workspace on the login screen and use its demo password:

| Workspace | Password |
|---|---|
| Admin | `admin123` |
| John Kamau | `john123` |
| Mary Wanjiku | `mary123` |
| Peter Otieno | `peter123` |
| Grace Njeri | `grace123` |

This is a demo login, not production authentication. Invoice, employee, and task data is stored in browser local storage; there is no shared backend.

## Checks

```bash
npm run build
npm run lint
```

## Mobile portfolio screenshots

Screens are captured from the responsive web app at phone-sized viewports. They are not native iOS or Android builds.

| Screen | iPhone-sized (390x844) | Android-sized (412x915) |
|---|---|---|
| Login | [PNG](screenshots/portfolio/login/390x844.png) | [PNG](screenshots/portfolio/login/412x915.png) |
| Dashboard | [PNG](screenshots/portfolio/dashboard/390x844.png) | [PNG](screenshots/portfolio/dashboard/412x915.png) |
| Invoices | [PNG](screenshots/portfolio/invoices/390x844.png) | [PNG](screenshots/portfolio/invoices/412x915.png) |
| Team | [PNG](screenshots/portfolio/team/390x844.png) | [PNG](screenshots/portfolio/team/412x915.png) |
| Reports | [PNG](screenshots/portfolio/reports/390x844.png) | [PNG](screenshots/portfolio/reports/412x915.png) |
| Settings | [PNG](screenshots/portfolio/settings/390x844.png) | [PNG](screenshots/portfolio/settings/412x915.png) |
