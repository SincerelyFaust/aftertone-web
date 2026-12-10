# Contributing to Aftertone Web

Aftertone Web is the open-source website for Aftertone. Bug fixes, accessibility improvements and focused website features are welcome.

## Before contributing

- Search existing issues in this repository before opening a new one.
- Discuss larger features, dependencies or architectural changes in an issue before implementing them.
- Keep pull requests focused and explain the reason for the change.

## Development

Install [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/installation). Use the versions pinned in `.nvmrc` and `package.json` rather than changing the project's toolchain to match your local installation.

```bash
pnpm install --no-frozen-lockfile
pnpm dev
```

Use `pnpm dev:cloudflare` instead of `pnpm dev` to test the local Worker runtime and Cloudflare image optimization.

Run the relevant checks before submitting changes:

```bash
pnpm format
pnpm check
pnpm build
```

Run `pnpm install --frozen-lockfile` once the complete lockfile has been generated and committed. Manually verify affected website flows, including mobile and desktop layouts and light and dark themes where relevant.

## Code organisation

- Keep routes and metadata entry points under `src/app/`, feature implementations under `src/features/`, and shared components under `src/components/`.
- Keep site and route configuration in `src/config/`, shared infrastructure in `src/lib/`, and API services and their types in `src/services/`.
- Use named types for structured data collections and component props. Validate external API responses before consuming them.
- Use TanStack Query for remote data, React state for local interactions and next-themes for appearance. Keep server-only modules out of client import graphs.
- Follow existing TypeScript, ESLint, Tailwind CSS v4, `cn()` and CVA conventions. Prefer canonical utilities and keep client component boundaries focused.
- Keep public assets under `public/images/` and `public/icons/`. Prefer WebP for raster content, preserve PNG and SVG where appropriate, and avoid duplicate assets.
- Preserve the existing branding, accessibility and Cloudflare image optimization. Avoid unnecessary dependencies and infrastructure.

## API and content

Respect upstream API limits, preserve caching and cancellation, and avoid unnecessary requests. Do not commit credentials, private logs, personal data or copyrighted lyric fixtures without permission.

## Pull requests

Include a short summary, verification performed, and screenshots for visible changes when useful. Clearly identify checks you could not run. Contributions are submitted under the repository's [MIT License](LICENSE).
