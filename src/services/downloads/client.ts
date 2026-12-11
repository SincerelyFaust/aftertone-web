import { fetchJson } from "../../lib/api/client.ts";
import {
  type DownloadCounts,
  type ReleaseHistory,
  downloadCountsSchema,
  releaseHistorySchema,
} from "./types.ts";

export function fetchDownloadCounts(signal?: AbortSignal): Promise<DownloadCounts> {
  return fetchJson("/api/downloads", downloadCountsSchema, signal);
}

export function fetchReleaseHistory(signal?: AbortSignal): Promise<ReleaseHistory> {
  return fetchJson("/api/releases", releaseHistorySchema, signal);
}
