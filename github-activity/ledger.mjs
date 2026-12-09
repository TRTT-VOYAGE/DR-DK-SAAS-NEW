export const TRTT_VOYAGE_TENANT = Object.freeze({
  id: "trtt-voyage",
  displayName: "TRTT Voyage",
  githubLogin: "TRTT-VOYAGE",
  plan: "founding-tenant",
  dataVisibility: "public-only"
});

const API_ROOT = "https://api.github.com";
const DEFAULT_TTL_MS = 15 * 60 * 1000;

export function tenantCacheKey(tenantId, resource) {
  if (!tenantId || !resource) throw new TypeError("tenantId and resource are required");
  return "trtt-github-ledger:v1:" + tenantId + ":" + resource;
}

export function normalizePublicEvent(event) {
  return {
    id: String(event.id ?? ""),
    type: String(event.type ?? "UnknownEvent"),
    repository: String(event.repo?.name ?? "Unknown repository"),
    createdAt: String(event.created_at ?? ""),
    url: event.repo?.name ? "https://github.com/" + event.repo.name : "https://github.com"
  };
}

export function summarizePullRequests(open, merged, closed) {
  const values = [open, merged, closed];
  if (values.some((value) => !Number.isInteger(value) || value < 0)) {
    throw new TypeError("PR totals must be non-negative integers");
  }
  return { open, merged, closedWithoutMerge: closed, total: open + merged + closed };
}

export function createGitHubClient({ fetchImpl = globalThis.fetch, storage = null, now = () => Date.now(), ttlMs = DEFAULT_TTL_MS } = {}) {
  if (typeof fetchImpl !== "function") throw new TypeError("A fetch implementation is required");
  async function get(tenantId, resource) {
    const key = tenantCacheKey(tenantId, resource);
    if (storage) {
      try {
        const cached = JSON.parse(storage.getItem(key) || "null");
        if (cached && Number.isFinite(cached.savedAt) && now() - cached.savedAt < ttlMs) return cached.data;
      } catch { /* Invalid or unavailable cache entries are ignored. */ }
    }
    const response = await fetchImpl(API_ROOT + resource, { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) {
      const remaining = response.headers?.get?.("x-ratelimit-remaining");
      const reset = response.headers?.get?.("x-ratelimit-reset");
      const detail = response.status === 403 && remaining === "0"
        ? "GitHub API rate limit reached (reset " + (reset ?? "unknown") + ")."
        : "GitHub API request failed with HTTP " + response.status + ".";
      throw new Error(detail);
    }
    const data = await response.json();
    if (storage) {
      try { storage.setItem(key, JSON.stringify({ savedAt: now(), data })); }
      catch { /* Storage is optional; quota/private-mode failures must not break the view. */ }
    }
    return data;
  }
  return Object.freeze({ get });
}

export async function loadTenantLedger(tenant, client) {
  if (!tenant?.id || !tenant?.githubLogin || !client?.get) throw new TypeError("A tenant and GitHub client are required");
  const login = encodeURIComponent(tenant.githubLogin);
  const base = "/users/" + login;
  const queries = {
    open: "/search/issues?q=" + encodeURIComponent("author:" + tenant.githubLogin + " type:pr is:open") + "&per_page=1",
    merged: "/search/issues?q=" + encodeURIComponent("author:" + tenant.githubLogin + " type:pr is:merged") + "&per_page=1",
    closed: "/search/issues?q=" + encodeURIComponent("author:" + tenant.githubLogin + " type:pr is:closed -is:merged") + "&per_page=1",
    recent: "/search/issues?q=" + encodeURIComponent("author:" + tenant.githubLogin + " type:pr") + "&sort=updated&order=desc&per_page=8"
  };
  const [profile, events, open, merged, closed, recent] = await Promise.all([
    client.get(tenant.id, base),
    client.get(tenant.id, base + "/events/public?per_page=20"),
    client.get(tenant.id, queries.open),
    client.get(tenant.id, queries.merged),
    client.get(tenant.id, queries.closed),
    client.get(tenant.id, queries.recent)
  ]);
  return {
    tenant: { id: tenant.id, displayName: tenant.displayName, githubLogin: tenant.githubLogin },
    profile: { publicRepos: Number(profile.public_repos) || 0, followers: Number(profile.followers) || 0, profileUrl: profile.html_url || "https://github.com/" + login },
    prLedger: summarizePullRequests(Number(open.total_count) || 0, Number(merged.total_count) || 0, Number(closed.total_count) || 0),
    recentPullRequests: Array.isArray(recent.items) ? recent.items : [],
    publicEvents: Array.isArray(events) ? events.map(normalizePublicEvent) : [],
    activityWindow: "Recent public events returned by GitHub (up to 20 items; not a 12-month contribution calendar)",
    visibility: "Public GitHub data only"
  };
}
