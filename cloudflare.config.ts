import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "aftertone-web",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-07",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["aftertone.marinhedes.com"],
    workersDev: true,
    previewUrls: false,
    observability: {
      logs: {
        enabled: true,
        invocationLogs: false,
        persist: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*", "!/images/*", "!/icons/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      GITHUB_RELEASES_TOKEN: bindings.secret(),
    },
  }),
});
