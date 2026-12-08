# TaskApp

![CI/CD](https://github.com/AntonioC291/taskapp/actions/workflows/ci-cd.yml/badge.svg)

A small Express task API used to practise Git-based deployment and CI/CD (ITEC 490, Week 13).

## Requirements
- Node.js 20 or 22 LTS, npm

## Run locally
```bash
git clone https://github.com/AntonioC291/taskapp.git
cd taskapp
npm install
cp .env.example .env
npm run dev          # http://localhost:3000
npm test
```

## Endpoints
| Method | Path | Description |
|---|---|---|
| GET | /health | Health check |
| GET | /api/tasks | List tasks |
| GET | /api/tasks/:id | Get one task |
| POST | /api/tasks | Create a task `{ "title": "..." }` |

## Deployment
Pushes to `main` run tests in GitHub Actions; if they pass, the `deploy` job runs
`scripts/deploy.sh` on the production server (PM2 + Nginx) through a self-hosted runner.

Rollback: `git checkout <previous-tag> && npm ci --omit=dev && pm2 reload taskapp`.
