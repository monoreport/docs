# MonoReport Documentation

Official documentation website for [MonoReport](https://monoreport.net/), built with [Docusaurus](https://docusaurus.io/) and TypeScript. English is served at `https://docs.monoreport.net/` and Russian at `https://docs.monoreport.net/ru/`.

## Local Development

Prerequisites: Node.js 22 or newer (Node.js 24 LTS recommended) and npm.

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Start the development server at `http://localhost:3000`:

   ```bash
   npm start
   ```

3. Build the production site for both languages:

   ```bash
   npm run build
   ```

4. Preview the production build locally at `http://localhost:3000`:

   ```bash
   npm run serve
   ```

5. Run the TypeScript check:

   ```bash
   npm run typecheck
   ```

Local search is powered by `@cmfcmf/docusaurus-search-local`. Search indexes are generated only by `npm run build`, so use `npm run build` and `npm run serve` to verify search.

## Editing Content

Documentation pages live in `docs/` and use Markdown for regular documentation or MDX when a page embeds React components.

1. `getting-started.md` is the documentation homepage at `/` and `/ru/`.
2. `installation.md`, `quick-start.mdx`, and `template-library.md` are ordered through `sidebars.ts`.
3. Keep every English page aligned with its Russian translation in `i18n/ru/docusaurus-plugin-content-docs/current/`.
4. Add cross-references with relative Markdown links such as `[Installation](./installation.md)` so links resolve in both languages.
5. Use MDX only when a page needs interactive content; see `docs/quick-start.mdx` and `src/components/TemplateSimulation/`.
6. Do not use the retired `blog/` or default sample pages; the blog plugin is disabled in `docusaurus.config.ts`.
7. Document verified product behavior and clearly label illustrative examples as simulations when they do not use the real MonoReport engine.

## Adding Pages

1. Create a `.md` or `.mdx` file in `docs/` with front matter containing `id`, `title`, and optionally `sidebar_label` and `description`.
2. Add the document ID to `sidebars.ts` in the desired position.
3. Create the matching translated file under `i18n/ru/docusaurus-plugin-content-docs/current/` with the same ID and relative path.
4. Run `npm run build` to verify both locales, internal links, and search indexes.

## Localization

English is the default locale at `/`; Russian is served under `/ru/`. The language switcher in the navigation bar uses Docusaurus i18n routes. Keep both language versions of every page up to date, translate navigation and theme labels if custom strings are added, and use the website domain appropriate to each language:

1. English promotional website: `https://monoreport.net/`
2. Russian promotional website: `https://monoreport.ru/`
3. Playground: `https://demo.monoreport.net/` (Russian interface: `https://demo.monoreport.net/?lang=ru`)

## Documentation Versioning

The site uses Docusaurus' built-in documentation versioning, but no release snapshots have been created yet. The current docs are the only version. When a snapshot is needed, run `npm run docusaurus -- docs:version <version>` and add the Russian translation under `i18n/ru/docusaurus-plugin-content-docs/version-<version>/`.

## Publishing

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs dependencies, builds both languages, and deploys `build/` to GitHub Pages with GitHub Actions.

Repository and DNS setup required once in GitHub and at the DNS provider:

1. In GitHub repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
2. Set the custom domain to `docs.monoreport.net`. The repository includes `static/CNAME` with this domain.
3. Create a DNS `CNAME` record for `docs` pointing to `monoreport.github.io`.
4. After DNS resolves, enable **Enforce HTTPS** in GitHub Pages settings.

The canonical site URL is configured as `https://docs.monoreport.net` in `docusaurus.config.ts`.

## Third-Party Notices

Bundled browser dependencies and their license texts are published in [static/third-party-notices.txt](static/third-party-notices.txt), served at `https://docs.monoreport.net/third-party-notices.txt`. The file includes the MPL-1.1 license and source code availability notice for the bundled `lunr-languages` files. IBM Plex font licenses are distributed in `static/fonts/`.

1. Regenerate the notices after dependency changes:

   ```bash
   npm run licenses:generate
   ```

2. Verify that the notices match the declared browser package list and installed license files:

   ```bash
   npm run licenses:check
   ```

   `licenses:check` compares the notices with the fixed package list in `scripts/generate-third-party-notices.mjs`; it does not detect newly introduced client dependencies. When changing Docusaurus, the search plugin, or other dependencies, re-check the client webpack compilation, update `BUNDLED_PACKAGES` and any license overrides in the script, then regenerate the notices.

## Project Structure

1. `docusaurus.config.ts` — site metadata, i18n, theme, and local search configuration.
2. `sidebars.ts` — documentation navigation order.
3. `docs/` — English Markdown and MDX pages.
4. `i18n/ru/` — Russian documentation translations.
5. `src/components/TemplateSimulation/` — reusable interactive field-substitution example.
6. `src/css/custom.css` — MonoReport theme tokens, IBM Plex fonts, and Docusaurus theme overrides.
7. `static/` — logo, favicons, self-hosted fonts with licenses, third-party notices, `CNAME`, and `.nojekyll`.
8. `scripts/generate-third-party-notices.mjs` — generates and checks third-party license notices.
9. `.github/workflows/deploy.yml` — GitHub Pages build and deployment workflow.
