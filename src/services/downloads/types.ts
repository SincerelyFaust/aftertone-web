import { z } from "zod";

import { releaseAssetPathPrefix } from "@/config/routes";

import type { ApiFailureReason } from "@/lib/api/api-error";

export const nonnegativeIntegerSchema = z.int().nonnegative();
export const dateStringSchema = z.string().refine((value) => Number.isFinite(Date.parse(value)));
export const assetDownloadUrlSchema = z.string().refine((value) => {
  try {
    const url = new URL(value);
    return (
      url.origin === "https://github.com" &&
      !url.username &&
      !url.password &&
      url.pathname.toLowerCase().startsWith(releaseAssetPathPrefix.toLowerCase())
    );
  } catch {
    return false;
  }
});

export const downloadCountsSchema = z
  .object({
    android: nonnegativeIntegerSchema,
    ios: nonnegativeIntegerSchema,
    updatedAt: dateStringSchema,
    stale: z.boolean().optional(),
  })
  .refine(({ android, ios }) => Number.isSafeInteger(android + ios));

const releaseAssetSchema = z.object({
  id: nonnegativeIntegerSchema,
  name: z.string(),
  size: nonnegativeIntegerSchema,
  downloadCount: nonnegativeIntegerSchema,
  downloadUrl: assetDownloadUrlSchema,
  digest: z.string().nullable(),
});

const releaseSchema = z.object({
  id: nonnegativeIntegerSchema,
  tag: z.string(),
  name: z.string(),
  body: z.string(),
  publishedAt: dateStringSchema,
  prerelease: z.boolean(),
  assets: z.array(releaseAssetSchema).readonly(),
});

export const releaseHistorySchema = z
  .object({
    releases: z.array(releaseSchema).readonly(),
    latestReleaseId: nonnegativeIntegerSchema.nullable(),
    counts: downloadCountsSchema,
    stale: z.boolean(),
  })
  .refine(
    ({ releases, latestReleaseId }) =>
      latestReleaseId === null ||
      releases.some((release) => release.id === latestReleaseId && !release.prerelease),
  );

export const latestReleaseSchema = z.object({
  release: releaseSchema.refine((release) => !release.prerelease).nullable(),
  updatedAt: dateStringSchema,
  stale: z.boolean(),
});

export type DownloadCounts = z.infer<typeof downloadCountsSchema>;
export type ReleaseAsset = z.infer<typeof releaseAssetSchema>;
export type Release = z.infer<typeof releaseSchema>;
export type ReleaseHistory = z.infer<typeof releaseHistorySchema>;
export type LatestRelease = z.infer<typeof latestReleaseSchema>;
export type DownloadPlatformId = "android" | "ios";
export type DownloadsError = { error: string; reason: ApiFailureReason };
