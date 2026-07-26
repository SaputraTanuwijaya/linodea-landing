/**
 * Latest-release lookup, resolved at BUILD time.
 *
 * Why not hardcode the version: the installer asset is named with the version
 * in it (`Linodea_0.1.3_x64-setup.exe`), so a static download link breaks the
 * moment a new release ships, and a hardcoded version string silently goes
 * stale. Asking GitHub at build time fixes both at once.
 *
 * The app publishes an NSIS installer (`-setup.exe`) — there is no .msi; the
 * Tauri bundle targets `nsis` only, so the updater has a single install path.
 *
 * Failure is non-fatal: if the API is unreachable or rate-limited (the
 * unauthenticated limit is 60/hour per IP), the build falls back to the values
 * below rather than failing. `resolved` records which path was taken so the
 * build log can say so.
 *
 * NOTE ON STALENESS: this resolves when the *site* builds, not when the app
 * releases. Publishing a new app release does not rebuild this page by itself
 * — the deploy workflow also runs on a schedule so it catches up, and can be
 * kicked manually from the Actions tab.
 */

const REPO = "SaputraTanuwijaya/linodea";
const API = `https://api.github.com/repos/${REPO}/releases/latest`;

/** Used when the API cannot be reached. Keep roughly current. */
const FALLBACK = {
  version: "0.1.3",
  installerUrl: `https://github.com/${REPO}/releases/latest`,
  installerName: "",
  sizeMb: "",
} as const;

export interface ReleaseInfo {
  /** Version without the leading "v", e.g. "0.1.3". */
  version: string;
  /** Direct link to the Windows installer, or the releases page as fallback. */
  installerUrl: string;
  /** Asset filename, empty when unresolved. */
  installerName: string;
  /** Human-readable size, e.g. "4.9 MB". Empty when unresolved. */
  sizeMb: string;
  /** True when the data came from the API rather than the fallback. */
  resolved: boolean;
}

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

let cached: ReleaseInfo | null = null;

export async function getRelease(): Promise<ReleaseInfo> {
  if (cached) return cached;

  try {
    const response = await fetch(API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "linodea-landing-build",
      },
    });
    if (!response.ok) throw new Error(`GitHub API ${response.status}`);

    const data = (await response.json()) as {
      tag_name?: string;
      assets?: GitHubAsset[];
    };

    // The NSIS installer, not the .sig signature that sits beside it.
    const installer = (data.assets ?? []).find(
      (asset) => asset.name.endsWith(".exe") && !asset.name.endsWith(".sig"),
    );

    cached = {
      version: (data.tag_name ?? `v${FALLBACK.version}`).replace(/^v/, ""),
      installerUrl: installer?.browser_download_url ?? FALLBACK.installerUrl,
      installerName: installer?.name ?? "",
      sizeMb: installer ? `${(installer.size / 1024 / 1024).toFixed(1)} MB` : "",
      resolved: true,
    };
    console.info(
      `[release] resolved v${cached.version}` +
        (cached.installerName ? ` — ${cached.installerName}` : ""),
    );
  } catch (error) {
    cached = { ...FALLBACK, resolved: false };
    console.warn(
      `[release] lookup failed, using fallback v${FALLBACK.version}:`,
      error instanceof Error ? error.message : error,
    );
  }

  return cached;
}
