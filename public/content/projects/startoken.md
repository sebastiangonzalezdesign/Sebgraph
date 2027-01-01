# Startoken: Design Token Management Platform

Startoken is an independent product and tooling project that connects design token modeling, naming, Figma Variables, processing, preview, and development-oriented exports.

## Product workflow

1. Token input and Figma variable extraction
2. Token normalization
3. Alias resolution
4. Theme handling
5. CSS, SCSS, and resolved JSON output
6. Live preview

Aliases resolve recursively and memoize values. Missing references and circular chains produce descriptive errors instead of silently continuing.

## Architecture

The monorepo web application consumes `@startoken/engine`, a zero-runtime-dependency TypeScript package with normalization, alias resolution and CSS/SCSS/JSON transformation.

The Figma plugin has a separate implementation and uses `startoken-engine-stub.js`; it does not consume the monorepo engine implementation unchanged.

The API repository provides separate GitHub-oriented integration. Standard plugin synchronization is distinct from the separate GitHub/API workflow.

## Token support

Startoken uses DTCG-shaped `$value` and `$type` properties for a supported subset of token structures. It does not claim full DTCG compatibility, and unsupported arrays or composite structures require additional implementation or mapping.

## Outputs

The web pipeline supports CSS, SCSS and resolved JSON outputs. The free Figma plugin export workflows currently include JSON and CSS variables.

Libraries support saved token sets and distinguish draft work from published library states.

## Figma integration

- Figma Variables extraction
- Standard plugin synchronization with the Startoken service
- Separate GitHub/API integration
- Free plugin exports for JSON and CSS variables

## Verification evidence

- The engine passed 104 tests across four test files.
- The Figma plugin passed 15 tests.
- No tested web-app or API test suite was identified.
- Main monorepo, plugin and API builds completed successfully in the audited source states.
- Build success does not independently verify deployed Supabase or Vercel behavior.

## Boundaries

These summaries describe the established implementation only. They do not include unstabilized product-vision work, unsupported impact claims, verified production adoption, or confirmed deployed behavior.

## Visual case study

[View the Startoken visual case study](https://sebastiangonzalez.design/projects/startoken)
