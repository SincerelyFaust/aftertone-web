<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/images/branding/aftertone-logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="public/images/branding/aftertone-logo-light.svg" />
    <img src="public/images/branding/aftertone-logo-light.svg" alt="Aftertone" width="250" />
  </picture>
  <br /><br />
  <p><em>Find your words in music.</em></p>
  <p>The official open-source website for Aftertone, featuring app previews, downloads and release history. Built with vinext.</p>
  <p>
    <a href="https://aftertone.marinhedes.com/download/android"><strong>Android (.apk)</strong></a> ·
    <a href="https://aftertone.marinhedes.com/download/ios"><strong>iOS (.ipa)</strong></a> ·
    <a href="https://aftertone.marinhedes.com/download">All releases</a> ·
    <a href="https://aftertone.marinhedes.com">Website</a>
  </p>
  <p><sub>Android: install the APK directly. iOS: unsigned IPA for sideloading with <a href="https://docs.sidestore.io/docs/installation/install">SideStore</a>.</sub></p>
</div>

## Getting started

Install [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/installation). From the repository root, run:

```bash
pnpm install --no-frozen-lockfile
pnpm dev
```

The Node.js and pnpm versions are pinned in [`.nvmrc`](.nvmrc) and [`package.json`](package.json). Open [http://localhost:3001](http://localhost:3001).

`pnpm dev` runs vinext on Node.js for everyday development, without the local Cloudflare Worker runtime. Use `pnpm dev:cloudflare` instead when testing Worker-specific behavior or Cloudflare image optimization. Both commands use port 3001; stop one before starting the other. Production builds, previews and deployments still use `vite.config.ts`.

See [BUILD.md](BUILD.md) for building and deploying.

## Contributing

Contributions are welcome. Please read the [contribution guidelines](CONTRIBUTING.md) before submitting a pull request.

For bug reports and feature requests, open an [issue](https://github.com/SincerelyFaust/aftertone-web/issues).

## License

Aftertone's website is licensed under the [MIT License](LICENSE).

Lyrics and song metadata shown on the website are provided by [LRCLIB](https://lrclib.net/). Song lyrics remain subject to their respective rights holders’ copyrights; the software licence does not grant rights to reproduce or redistribute them.
