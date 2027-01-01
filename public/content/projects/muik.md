# MUIK: Motion UI Kit

MUIK is an independent React and TypeScript component library that explores how motion, themes, tokens, accessibility, and interaction behavior can become reusable Design System patterns.

## Scope

- Working React component examples
- Semantic motion, duration, easing, radius, shadow, spacing and theme values
- Controlled and uncontrolled component state patterns
- Light and dark themes
- Responsive behavior
- Reduced-motion support
- Component documentation and validation

## Technical approach

Components are built in React with Framer Motion. Motion tokens separate reusable timing and easing decisions from individual component effects. Native attributes and callbacks are forwarded to preserve familiar React and browser behavior.

Modal and Drawer examples cover focus entry, containment, restoration, Escape dismissal, body-scroll locking, and accessible naming. The implementation also uses live media-query subscriptions to respond to reduced-motion preferences.

## Engineering evidence

- 144 passing tests across 17 test files.
- Tests cover component behavior, accessibility behavior, themes, layering, compatibility, and motion.
- Automated axe checks support accessibility work but do not establish full WCAG conformance.
- Manual VoiceOver verification remains outstanding.
- Initial-entry and route-level loading evidence is presented as reconstructed, not as a controlled browser benchmark.

MUIK is independent work. It does not represent commercial distribution or production adoption.

## Visual case study

[View the MUIK visual case study](https://sebastiangonzalez.design/projects/MUIK)
