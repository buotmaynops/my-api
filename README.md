# My API with CI/CD

## Tools
- CI/CD platform: GitHub Actions
- Artifact: Docker image stored in GitHub Container Registry (GHCR)
- Deployment target: Render

## Run locally
    npm ci
    npm test
    npm start
Open http://localhost:3000/health

## Pipeline walkthrough
Push to main -> Install -> Run tests -> Build Docker image -> Push to GHCR -> Deploy to Render -> Health check

- Pushes to `feature/**` run tests and build only.
- Any failed step stops the pipeline.
- Only `main` is deployed.

## Trigger manually
GitHub repository -> Actions -> CI/CD -> Run workflow -> choose `main`.

## One-time setup
1. Push this project to a GitHub repository (branch `main`). The first run fails at the deploy job; this is expected.
2. On GitHub, open the package created by the run -> Package settings -> change visibility to Public.
3. On Render: New -> Web Service -> Existing Image -> `ghcr.io/<username>/<repo>:latest` (all lowercase).
4. In Render's service settings, copy the Deploy Hook URL.
5. On GitHub: Settings -> Secrets and variables -> Actions
   - Secret `RENDER_DEPLOY_HOOK_URL`: the deploy hook URL
   - Variable `APP_URL`: your Render URL, without a trailing slash
6. Run the workflow again.
