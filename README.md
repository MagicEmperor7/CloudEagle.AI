# GitHub Access Report

A service that fetches repository access data from a GitHub organization and returns a JSON report of who has access to what.

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env` with your GitHub token and org name:

```
GITHUB_TOKEN=ghp_xxxxxxxxxxxx
GITHUB_ORG=your-org-name
PORT=3000
```

## Running

```bash
npm start
```

## API

**GET** `/api/access-report`

```bash
curl http://localhost:3000/api/access-report
```

Returns a JSON with all users and the repos they have access to, along with their roles.

## Authentication

Uses a GitHub Personal Access Token. You can create one from GitHub Settings > Developer Settings > Personal Access Tokens.

For classic tokens, enable `repo` and `read:org` scopes.

## Design Decisions

- Octokit handles pagination automatically so all repos and users are fetched regardless of count.
- Collaborators are fetched in batches of 10 concurrent requests to keep things fast without hitting rate limits.
- No database, data is fetched fresh from GitHub on each request.
- Permissions are mapped to roles (admin, maintain, write, triage, read) for readability.
