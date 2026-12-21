import fallback from "@/data/repos.fallback.json";
const token = process.env.GIT_HUB_TOKEN;
const headers = { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) };
const opts = { headers, next: { revalidate: 3600 } };

// Pinned repos and the contribution calendar are only available through GraphQL, which needs a token.
async function graph(login) {
  if (!token) return {};
  try {
    const query = `query($login:String!){user(login:$login){pinnedItems(first:6,types:REPOSITORY){nodes{... on Repository{name}}}
      contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
    const res = await fetch("https://api.github.com/graphql", { ...opts, method: "POST", body: JSON.stringify({ query, variables: { login } }) });
    const user = (await res.json()).data?.user;
    return { pinned: user?.pinnedItems.nodes.map((n) => n.name), calendar: user?.contributionsCollection.contributionCalendar };
  } catch { return {}; }
}

export async function getGitHub(login) {
  let raw = fallback, live = false;
  try {
    const res = await fetch(`https://api.github.com/users/${login}/repos?per_page=100&sort=updated`, opts);
    if (res.ok) { raw = await res.json(); live = true; }
  } catch {}
  const { pinned = [], calendar = null } = await graph(login);
  const repos = raw.filter((r) => !r.fork)
    .map((r) => ({ name: r.name, description: r.description, stars: r.stargazers_count, language: r.language,
      updated: r.updated_at, url: r.html_url, demo: r.homepage, pinned: pinned.includes(r.name) }))
    .sort((a, b) => b.pinned - a.pinned || b.stars - a.stars || b.updated.localeCompare(a.updated));
  return { repos, calendar, live };
}
