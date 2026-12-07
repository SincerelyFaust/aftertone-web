import { fetchJson } from "../../lib/api/client.ts";
import {
  type DownloadCounts,
  type ReleaseHistory,
  isDownloadCounts,
  isReleaseHistory,
} from "./types.ts";

export function fetchDownloadCounts(signal?: AbortSignal): Promise<DownloadCounts> {
  return fetchJson("/api/downloads", isDownloadCounts, { signal });
}

export function fetchReleaseHistory(signal?: AbortSignal): Promise<ReleaseHistory> {
  return fetchJson("/api/releases", isReleaseHistory, { signal });
}
