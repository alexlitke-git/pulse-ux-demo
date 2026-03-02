# Pulse — Code-first UX demo (React + Tailwind)

A small “paywall → checkout” prototype to show how I work with UX directly in code:
clean UI, reusable components, and a clear flow with states.

## What’s included
- Simple landing section with responsive layout
- Pricing / Paywall (3 plans) + billing toggle (monthly/yearly)
- Checkout modal with a 3-step flow:
  1) Plan confirmation + plan features
  2) Account form with validation (email, password)
  3) Success state
- UX states: empty/disabled/error/loading/success

## A/B variants (CRO-ready)
- The page has two variants: A and B
- The variant is chosen automatically and stored in `localStorage`
- Variant changes the “Plus” plan:
  - badge text (Recommended / Best value)
  - CTA button text (Choose Plus / Start free trial)
  - small text under the button

## UX choices
- Highlight one plan to reduce hesitation and make the choice easier
- Show plan features before account creation to improve clarity
- Inline validation + disabled submit until the form is valid
- Modal closes on `Esc` and blocks background scroll

## Simple tracking (console)
This demo logs key actions to the console (as a placeholder for analytics):
- plan selection on the paywall
- checkout submit action

## What I would measure
- plan selection rate per variant (A vs B)
- checkout completion rate (step 1 → step 3)
- drop-off per step
- time to complete checkout

## Run locally
```bash
npm install
npm run dev