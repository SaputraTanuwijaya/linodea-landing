/**
 * Latest-release lookup, resolved at BUILD time.
 *
 * Why not hardcode the version: the installer asset is named with the version
 * in it (`Linodea_0.1.6_x64-setup.exe`), so a static download link breaks the
 * moment a new release ships, and a hardcoded version string silently goes
 * stale. Asking GitHub at build time fixes both at once.
 *
 * The app publishes an NSIS installer (`-setup.exe`), there is no .msi; the
 * Tauri bundle targets `nsis` only, so the updater has a single install path.
 *
 * AUTHENTICATION IS NOT OPTIONAL IN CI. Anonymous calls to the GitHub API are
 * capped at 60 per hour per IP, and Actions runners sit behind shared IPs that
 * other people's builds have usually already spent, so an anonymous call from
 * CI returns 403 nearly every time. That is exactly what happened here, every
 * single night from August to November 2026, which is how this page went on
 * advertising v0.1.3 while the app had already shipped v0.1.6. The workflow
 * now passes its own `GITHUB_TOKEN`, which raises the ceiling to 1,000 per
 * hour per repository.
 *
 * NOTE ON STALENESS: this resolves when the *site* builds, not when the app
 * releases. Publishing a new app release does not rebuild this page by itself.
 * The deploy workflow also runs on a schedule so it catches up, and can be
 * kicked manually from the Actions tab. Note that GitHub disables scheduled
 * workflows after 60 days of repository inactivity, which stops even that
 * catch-up; re-enable it from the Actions tab or with `gh workflow enable`.
 */

const REPO = "SaputraTanuwijaya/linodea";
const API = `https://api.github.com/repos/${REPO}/releases/latest`;

/**
 * Used only when the API cannot be reached, which outside CI means a local
 * build. Keep it roughly current anyway: it is the number a `npm run dev`
 * session shows, and one that is three minor versions behind reads as a bug.
 */
const FALLBACK = {
  version: "0.1.6",
  installerUrl: `https://github.com/${REPO}/releases/latest`,
  installerName: "",
  sizeMb: "",
} as const;

export interface ReleaseInfo {
  /** Version without the leading "v", e.g. "0.1.6". */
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

  // Supplied by the deploy workflow. Absent locally, where an anonymous call
  // usually succeeds because a home IP has its own 60/hour budget.
  const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;

  try {
    const response = await fetch(API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "linodea-landing-build",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      // Say *why* in the message. The old error was a bare status code, which
      // is why three months of nightly 403s read as noise rather than a fault.
      const exhausted = response.headers.get("x-ratelimit-remaining") === "0";
      throw new Error(
        `GitHub API ${response.status}` +
          (token ? " (authenticated)" : " (ANONYMOUS, no token in env)") +
          (exhausted ? ", rate limit exhausted" : ""),
      );
    }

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
        (cached.installerName ? `, ${cached.installerName}` : ""),
    );
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);

    // Falling back quietly is the actual defect behind the stale version: the
    // build warned every night and shipped anyway, and a warning nobody reads
    // is not a signal. In CI the lookup is expected to succeed, so treat a
    // failure as a build failure. A red X beats a confident wrong version
    // number on a download page. Local builds still fall back so `npm run dev`
    // works offline, and ALLOW_STALE_RELEASE=1 forces a deploy through if
    // GitHub is down and the site genuinely has to go out.
    if (process.env.CI && !process.env.ALLOW_STALE_RELEASE) {
      throw new Error(
        `[release] lookup failed in CI: ${reason}. This build would have ` +
          `shipped the stale fallback v${FALLBACK.version}, so it is being ` +
          `failed instead. Check that deploy.yml still passes GITHUB_TOKEN to ` +
          `the build step. To deploy anyway, re-run with ALLOW_STALE_RELEASE=1.`,
      );
    }

    cached = { ...FALLBACK, resolved: false };
    console.warn(`[release] lookup failed, using fallback v${FALLBACK.version}: ${reason}`);
  }

  return cached;
}
