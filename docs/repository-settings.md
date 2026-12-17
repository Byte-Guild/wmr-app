# Repository settings

The repository lives in the GitHub organization [Byte-Guild](https://github.com/Byte-Guild) (moved from `HrochVeliky/wmr-app`; GitHub redirects the old repository URLs, but not the old GitHub Pages address). Steps of the move: [byte-guild-migration.md](byte-guild-migration.md).

## Protecting `main`

Merging to `main` publishes the web app and the data packs to GitHub Pages, so `main` should only change through a pull request with green CI.

The rules (`docs/main-ruleset.json`):

- changes only through a pull request, with **0 required approvals** (a solo maintainer can merge their own PR);
- the CI job `check` (validation of army data, typecheck, tests) must pass;
- no force pushes and no deleting the branch;
- no bypass, not even for the owner (add the Repository admin role under *Bypass list* if you ever need an emergency push).

Setup (once, needs repository admin; it cannot be done through the API from the Claude Code sandbox):

1. GitHub → repository **Settings → Rules → Rulesets → New ruleset → Import a ruleset**.
2. Choose `docs/main-ruleset.json` and confirm the import.
3. Check that *Enforcement status* is **Active** and the target is the default branch.

Manual equivalent if the import is not offered (**Settings → Branches → Add classic branch protection rule**, pattern `main`):
require a pull request before merging with 0 approvals, require status check `check`, do not allow force pushes, do not allow deletions, include administrators.

## GitHub Pages

**Settings → Pages → Build and deployment → Source = GitHub Actions.** The workflow `.github/workflows/publish-data.yml` ("Publish web app and data packs") deploys one site after each push to `main` that touches `packages/**` or `apps/mobile/**`, or when run manually from the Actions tab:

- `https://<owner>.github.io/wmr-app/` is the web version of the app (`expo export -p web`, built with `experiments.baseUrl` set to the repository path only in CI).
- `https://<owner>.github.io/wmr-app/data/index.json` and the packs that the app downloads.

Every deployment replaces the whole site, so the web app and the data are always built from the same commit.

## Secrets

- Actions secret `EXPO_TOKEN` (Settings → Secrets and variables → Actions): Expo robot token of the Expo organization `byte-guild`, used by `.github/workflows/eas-build.yml`.
- Codespaces secret `EXPO_TOKEN`: the same kind of token, as a personal Codespaces secret (github.com → Settings → Codespaces) with access to `Byte-Guild/wmr-app`.

Organizations on GitHub Free cannot pay for Codespaces, so a codespace of this repository is billed to the person who creates it (their personal free quota).
