import type { NextConfig } from "next";

import {
  redirectRoutes,
  releaseAssetPathPrefix,
  sourceArchivePathPrefix,
} from "./src/config/routes.ts";
import { site } from "./src/config/site.ts";

const repository = site.repository;

const nextConfig: NextConfig = {
  redirects: async () => [
    {
      source: redirectRoutes.repository,
      destination: repository,
      permanent: true,
    },
    {
      source: redirectRoutes.repositoryReleases,
      destination: `${repository}/releases`,
      permanent: true,
    },
    {
      source: redirectRoutes.android,
      destination: `${repository}/releases/latest/download/Aftertone.apk`,
      permanent: false,
    },
    {
      source: redirectRoutes.ios,
      destination: `${repository}/releases/latest/download/Aftertone.ipa`,
      permanent: false,
    },
    {
      source: `${redirectRoutes.releaseAssetBase}/:assetPath+`,
      destination: `https://github.com${releaseAssetPathPrefix}:assetPath+`,
      permanent: false,
    },
    {
      source: `${redirectRoutes.sourceArchiveBase}/:archivePath+`,
      destination: `https://github.com${sourceArchivePathPrefix}:archivePath+`,
      permanent: false,
    },
  ],
};

export default nextConfig;
