# Building and deploying Aftertone Web

Aftertone Web is built with vinext and deployed to [Cloudflare Workers](https://workers.cloudflare.com/). Production deployments are handled by Cloudflare Workers Builds when changes are pushed to `main`.

## Prerequisites

- [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/installation), using the versions pinned in `.nvmrc` and `package.json`.
- Git and a Cloudflare account with access to the Worker and production domain for deployment.

From the repository root:

```bash
pnpm install --no-frozen-lockfile
```

The supplied lockfile contains only package-manager dependencies. Commit the complete `pnpm-lock.yaml` after installing the application dependencies; subsequent installs can use `pnpm install --frozen-lockfile`. Review any blocked dependency build scripts before approving them with `pnpm approve-builds`.

## GitHub release API authentication

Create a fine-grained GitHub personal access token for `SincerelyFaust/aftertone` with read-only Contents and Metadata permissions.

For local development, copy `.env.example` to `.env.local` and set `GITHUB_RELEASES_TOKEN`:

```bash
cp .env.example .env.local
```

For production, configure `GITHUB_RELEASES_TOKEN` as a runtime secret in the Cloudflare dashboard (Workers & Pages → aftertone-web → Settings → Variables and Secrets). Do the same for any preview environment that should use authenticated GitHub requests.

The secret binding is declared in `cloudflare.config.ts` and must have a value for deployment. For local development, `.env.local` is sufficient; a separate `.dev.vars` file is not needed. Without a local token, the service uses GitHub's unauthenticated rate limit. Keep real credentials server-side and out of Git.

Check Worker live logs for `GitHub release refresh succeeded` or `GitHub release refresh failed` to verify the configured token, upstream rate limits and retry delays.

## Update app screenshots

The app showcase is maintained here, not in the Flutter repository. Capture matching light and dark iOS screenshots in English (UK) from the exact published Aftertone release commit, following the Flutter repository's [capture instructions](https://github.com/SincerelyFaust/aftertone/blob/main/BUILD.md#capture-screenshots). Record the source commit with the capture set; check that both About screens match the intended version and build number.

Install Google's WebP command-line tools on macOS:

```bash
brew install webp
```

From the website repository root, convert the preserved capture directory (adjust the path to your copy):

```bash
CAPTURES="$HOME/Downloads/aftertone-screenshots/ios"
for theme in light dark; do
  mkdir -p "public/images/screenshots/$theme"
  for image in "$CAPTURES/$theme/en_GB/"*.png; do
    name="$(basename "$image" .png)"
    cwebp -z 9 -exact "$image" -o "public/images/screenshots/$theme/$name.webp"
  done
done
```

Keep both themes complete, with matching filenames and the original 1206 × 2622 dimensions. If the capture resolution changes, update the intrinsic dimensions in `PhonePreview`. Inspect the screenshots visually and verify the hero, carousel and Share Studio in light, dark and system themes. Theme selection uses the site's resolved colour theme, not just the operating system preference.

## Build

Run the quality checks, build and preview the production website:

```bash
pnpm check
pnpm build
pnpm start
```

Review any errors before deploying. The quality checks cover linting, TypeScript, formatting and unused code. They can also be run together with the production build using `pnpm check:build`.

## Deploy with Cloudflare Workers Builds

Connect this repository to Cloudflare Workers Builds and use the following settings:

| Setting           | Value                                         |
| ----------------- | --------------------------------------------- |
| Worker name       | `aftertone-web`                               |
| Production branch | `main`                                        |
| Build command     | Leave empty                                   |
| Deploy command    | `pnpm run deploy`                             |
| Preview command   | `pnpm exec vinext-cloudflare previews deploy` |
| `NODE_VERSION`    | `26.13.0`                                     |
| `PNPM_VERSION`    | `12.29.0`                                     |

The deploy command builds the application before deploying it, so a separate build command is not needed. Run `pnpm check` locally before pushing; Cloudflare reports build and deployment results but does not run these separate quality checks by default.

Worker configuration is in [`cloudflare.config.ts`](cloudflare.config.ts). The production domain is [aftertone.marinhedes.com](https://aftertone.marinhedes.com), configured in both the Worker configuration and [`src/config/site.ts`](src/config/site.ts). Redirects are configured in [`next.config.ts`](next.config.ts).

## Deploy manually

For a local deployment, authenticate with Cloudflare and run:

```bash
pnpm exec cf auth login
pnpm deploy
```

Verify the deployed website, including redirects, image loading, download statistics, the release history at `/download`, and the latest stable release at `/api/releases/latest`.
