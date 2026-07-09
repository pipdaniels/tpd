# tpd-angular-workspace

Minimal Angular workspace with a small UI component library wired to design tokens.

Usage

1. Install dependencies: `yarn`
2. Run the dev server: `yarn start`

Notes

- Design tokens are in `libs/design-tokens/src/_tokens.scss` and are available via the SCSS include path.
- The UI library is in `libs/ui` and exports `UiModule` from `libs/ui/src/public-api.ts`.
