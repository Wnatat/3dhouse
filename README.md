# 3D House

Interactive 3D models for the house project.

## Automated browser tests

The Playwright suite checks the chimney model's shareable view links and the index page's generated view links.

```sh
npm install
npx playwright install chromium
npm test
```

GitHub Actions runs the same suite for pushes to `main` and feature branches, and for pull requests targeting `main`.
