---
name: InvoiceTrack
description: A lively finance workspace that keeps invoice work and people in sync.
colors:
  indigo: "#372477"
  indigo-deep: "#281958"
  citrus: "#ffe66c"
  coral: "#ff836f"
  cyan: "#74d8d1"
  canvas: "#f7f6fc"
  surface: "#ffffff"
  ink: "#211a42"
  muted: "#716b8a"
  line: "#e7e3f2"
typography:
  display:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "clamp(29px, 4vw, 42px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.055em"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "11px"
    fontWeight: 700
rounded:
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "26px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.indigo}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    height: "42px"
    padding: "10px 15px"
  action-card:
    backgroundColor: "{colors.citrus}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "18px 22px"
---

## Overview

Team Pulse is InvoiceTrack's people-first finance workspace. Indigo establishes the navigation and welcome tone; citrus points to the next invoice action; coral and cyan add quick recognition to people and activity. The app is a responsive web experience with browser-local demo data, not a native mobile app or a shared server-backed system.

## Colors

Use indigo for primary navigation and actions, citrus for the single most important next step, and coral/cyan as supporting accents. Processed and paid share a calm green semantic treatment; pending and unpaid share amber. Preserve text contrast on each colored surface. Avoid assigning decorative color that competes with payment state.

## Typography

DM Sans is self-hosted from `assets/fonts/` and used across the interface. Use expressive, tightly tracked display sizes only for the welcome headline; use tabular figures for counts and money, and keep labels compact but legible.

## Layout

Desktop uses a fixed-width indigo navigation rail and a fluid content canvas. The dashboard reads in this order: welcome, next action, month totals, team pulse/activity, then recent invoices. Below 760px the navigation becomes a fixed, safe-area-aware bottom bar; content becomes a single column and invoice rows become labeled cards rather than requiring horizontal scrolling. Keep form controls touch-friendly.

## Elevation & Depth

Use soft, offset shadows to separate important surfaces from the canvas. Prefer tonal color fields and thin full borders for grouping; avoid glass, zero-offset halos, and heavy shadow stacks.

## Shapes

Use crisp rounded rectangles: 10px for compact controls, 14px for navigation and inputs, 18–20px for panels, and 23–26px for hero surfaces. Avatars use rounded squares or circles and a limited accent rotation.

## Components

- Primary buttons use indigo with white text; hover increases contrast and lifts by one pixel.
- The dashboard action card uses citrus and contains one actionable invoice, clear due context, and a single next-step button.
- Invoice state badges keep payment and processing distinct. Tables retain their column labels on desktop and expose those labels on mobile rows.
- Navigation uses a consistent custom line-icon family and visible keyboard focus.
- Login, invoice forms, employee/task views, reports, and settings share the same typography, surfaces, focus treatment, and spacing rhythm.

## Do's and Don'ts

- Do keep the next action obvious and keep team identities tied to their work.
- Do preserve locally stored records and the distinction between invoice state and payment state.
- Do keep the desktop rail and mobile bottom navigation recognizable across screens.
- Don't treat the demo login as production authentication or imply server-side synchronization.
- Don't use Unicode glyphs or emoji as interface icons, or invent financial claims.
