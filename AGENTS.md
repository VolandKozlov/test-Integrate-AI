# Repository instructions

## Stack

- Frontend: Vue 3 + TypeScript + CSS
- State management: Pinia
<!-- - Backend: Spring Boot -->

## Working rules

- Make minimal, targeted changes
- Avoid unrelated refactors
- Reuse existing components, patterns, and utilities before creating new ones
- Follow existing routing, localization, and store patterns
- Implement UI with pixel-perfect accuracy relative to the provided design
- Ensure all UI is fully responsive and adapts correctly across supported breakpoints and screen sizes
- Do not introduce new dependencies unless necessary
- Keep changes consistent with neighboring code

## Debugging guidance

- Page issues: start in `src/views`
- Reusable UI issues: start in `src/components`
- Store issues: start in `src/stores`
- Routing issues: start in `src/router`

## Before editing

- Identify the owning area: page, component, store, router, middleware, or API integration
- Check whether the root cause is frontend-only or related to backend contract
- Choose the smallest safe change
