# Asset-Pipeline & License Gallery Builder (Project)

## Goal
Build a small Node.js (JavaScript) toolchain that manages media assets and generates:
- `dist/index.html` (Gallery)
- `dist/licenses.html` (License list)

Focus:
- correct **source & license metadata**
- clean **GitHub workflow** (Issues → Branch → PR → Review → Merge)
- **quality checks** (tests + CI)

## Setup
```bash
npm ci
npm test
npm run build
```

Open:
- `dist/index.html`
- `dist/licenses.html`

## Source & License Rules (mandatory)
Allowed sources: only properly licensed sources (e.g., Pixabay, Pexels, Unsplash) or your own work.

Each entry in `assets.json` must include:
- `id`, `title`, `file`, `creator`, `sourceUrl`, `license`, `licenseUrl`
Optional: `notes`

No personal data (names/photos of real people, private URLs).

## Workflow (mandatory)
- Never work directly on `main`
- Every change via **branch + pull request**
- Merge only if **CI is green**

## Definition of Done (DoD)
- `npm test` green locally
- GitHub Actions CI green
- PR description includes: What / Why / How to test
- At least 1 peer review
- Metadata complete and valid
- Release tag: `v1.0`
