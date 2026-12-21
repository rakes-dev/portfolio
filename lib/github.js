import fallback from "@/data/repos.fallback.json";
const token = process.env.GIT_HUB_TOKEN || process.env.GITHUB_TOKEN;
const headers = { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) };
const opts = { headers, next: { revalidate: 3600 } };

// Pinned repos and the contribution calendar are only available through GraphQL, which needs a token.
async function graph(login) {
  if (!token) {
    console.warn("GIT_HUB_TOKEN is not configured; using the saved pinned repository list.");
    return {};
  }
  try {
    const query = `query($login:String!){user(login:$login){pinnedItems(first:6,types:REPOSITORY){nodes{... on Repository{name description stargazerCount primaryLanguage{name} updatedAt url homepageUrl}}}
      contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
    const res = await fetch("https://api.github.com/graphql", { ...opts, method: "POST", body: JSON.stringify({ query, variables: { login } }) });
    if (!res.ok) throw new Error(`GitHub GraphQL request failed with status ${res.status}.`);
    const result = await res.json();
    if (result.errors?.length) throw new Error(result.errors.map((error) => error.message).join("; "));
    const user = result.data?.user;
    if (!user) throw new Error(`GitHub user "${login}" was not found.`);
    return {
      pinned: user.pinnedItems.nodes.map((r) => ({ name: r.name, description: r.description, stars: r.stargazerCount,
        language: r.primaryLanguage?.name, updated: r.updatedAt, url: r.url, demo: r.homepageUrl, pinned: true })),
      calendar: user?.contributionsCollection.contributionCalendar,
    };
  } catch (error) {
    console.error("Unable to fetch pinned GitHub repositories:", error);
    return {};
  }
}

export async function getGitHub(login) {
  const { pinned, calendar = null } = await graph(login);
  const repos = (pinned ?? fallback.filter((r) => r.pinned));
  return { repos, calendar, live: Boolean(pinned) };
}
