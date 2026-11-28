# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Admins and managers oversee invoice processing and team activity. Accountants manage their own invoices and assigned tasks.

## Product Purpose

InvoiceTrack helps a finance team track invoice processing and accountant workload in one browser-based workspace.

## Capabilities and Constraints

- Admins can add and manage employees, assign invoices, record payments, process paid invoices, and review team activity and reports.
- Accountants can review their assigned invoices, update task status and notes, and manage their personal work dashboard.
- Invoice, employee, task, and status data is stored in the browser's local storage. There is no shared server-side data store in the current app.
- The current login is a demo flow with client-side credentials, not production authentication.
- Existing seeded invoice and task records are sample data.

## Brand Commitments

The app should feel contemporary, playful, and distinctive rather than retro or overly minimal.

## Evidence on Hand

The existing application source in `src/App.jsx` contains the invoice, employee, task, reporting, and login workflows, plus sample records.

## Product Principles

- Keep invoice status and payment status distinct.
- Make team and individual responsibilities easy to understand.
- Preserve access to existing locally stored records when updating the app.
- Support practical use on both desktop and mobile web.
