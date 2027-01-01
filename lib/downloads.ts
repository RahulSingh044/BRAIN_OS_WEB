export type DownloadAsset = {
  platform: string;
  version: string;
  releaseDate: string;
  package: string;
  download: string;
};

export type DownloadFeed = {
  downloads: DownloadAsset[];
  error: string | null;
};

function isDownloadAsset(value: unknown): value is DownloadAsset {
  if (typeof value !== "object" || value === null) return false;
  const row = value as Record<string, unknown>;
  return ["platform", "version", "releaseDate", "package", "download"].every(
    (key) => typeof row[key] === "string",
  ) && /^https:\/\//i.test(row.download as string);
}

export async function getDownloadFeed(): Promise<DownloadFeed> {
  const endpoint = process.env.GOOGLE_DOWNLOADS_SCRIPT_URL?.trim();
  if (!endpoint) {
    return { downloads: [], error: "Release data is not configured." };
  }

  try {
    const response = await fetch(endpoint, { cache: "no-store" });
    if (!response.ok) throw new Error(`Google Apps Script returned ${response.status}`);
    const result: unknown = await response.json();
    if (
      typeof result !== "object" ||
      result === null ||
      !("ok" in result) ||
      result.ok !== true ||
      !("downloads" in result) ||
      !Array.isArray(result.downloads)
    ) {
      const message =
        typeof result === "object" && result !== null && "error" in result &&
        typeof result.error === "string"
          ? result.error
          : "Google Apps Script returned an invalid downloads response.";
      throw new Error(message);
    }
    return { downloads: result.downloads.filter(isDownloadAsset), error: null };
  } catch (error) {
    console.error("Could not load download releases from Google Sheets:", error);
    return {
      downloads: [],
      error: "Release information could not be loaded. Please try again later.",
    };
  }
}
