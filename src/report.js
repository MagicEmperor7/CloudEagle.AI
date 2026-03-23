const { fetchRepositories, fetchCollaborators } = require("./github");

const BATCH_SIZE = 10;

async function processBatch(items, handler) {
  const results = [];
  for (let i = 0; i < items.length; i += BATCH_SIZE) {
    const batch = items.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.all(batch.map(handler));
    results.push(...batchResults);
  }
  return results;
}

async function generateAccessReport(org) {
  const repositories = await fetchRepositories(org);

  const repoCollaborators = await processBatch(repositories, async (repo) => {
    const collaborators = await fetchCollaborators(org, repo.name);
    return { repo, collaborators };
  });

  const userMap = new Map();

  for (const { repo, collaborators } of repoCollaborators) {
    for (const collaborator of collaborators) {
      if (!userMap.has(collaborator.username)) {
        userMap.set(collaborator.username, {
          username: collaborator.username,
          avatarUrl: collaborator.avatarUrl,
          repositories: [],
        });
      }

      userMap.get(collaborator.username).repositories.push({
        name: repo.name,
        visibility: repo.visibility,
        url: repo.url,
        permissions: collaborator.permissions,
        role: collaborator.role,
      });
    }
  }

  const users = Array.from(userMap.values()).sort((a, b) =>
    a.username.localeCompare(b.username)
  );

  return {
    organization: org,
    generatedAt: new Date().toISOString(),
    totalUsers: users.length,
    totalRepositories: repositories.length,
    users,
  };
}

module.exports = { generateAccessReport };
