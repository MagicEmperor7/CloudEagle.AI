const { Octokit } = require("@octokit/rest");
const config = require("./config");

const octokit = new Octokit({ auth: config.githubToken });

async function fetchRepositories(org) {
  const repos = await octokit.paginate(octokit.repos.listForOrg, {
    org,
    per_page: 100,
    type: "all",
  });

  return repos.map((repo) => ({
    name: repo.name,
    visibility: repo.visibility,
    url: repo.html_url,
  }));
}

async function fetchCollaborators(org, repoName) {
  const collaborators = await octokit.paginate(
    octokit.repos.listCollaborators,
    {
      owner: org,
      repo: repoName,
      per_page: 100,
      affiliation: "all",
    }
  );

  return collaborators.map((user) => ({
    username: user.login,
    avatarUrl: user.avatar_url,
    permissions: user.permissions,
    role: mapPermissionsToRole(user.permissions),
  }));
}

function mapPermissionsToRole(permissions) {
  if (permissions.admin) return "admin";
  if (permissions.maintain) return "maintain";
  if (permissions.push) return "write";
  if (permissions.triage) return "triage";
  if (permissions.pull) return "read";
  return "none";
}

module.exports = { fetchRepositories, fetchCollaborators };
