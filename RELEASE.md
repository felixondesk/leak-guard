# Release Checklist (Leak Guard)

## Completed from my side

- Extension scaffold and command wiring are in place.
- TypeScript build passes (`npm run build`).
- Production-oriented npm scripts were added:
  - `npm run package`
  - `npm run publish:patch`
  - `npm run publish:minor`
  - `npm run publish:major`
- `LICENSE` and `CHANGELOG.md` were added.
- README reflects available commands and behavior.
- Major false-positive patterns were tightened.

## Pending on your side

1. Marketplace identity
- Create/select your VS Code Marketplace publisher.
- Update `publisher` in `package.json` from `local-dev` to your real publisher ID.

2. Store metadata (recommended before public release)
- Add repository links in `package.json` (`repository`, `bugs`, `homepage`).
- Add an extension icon PNG and set `icon` in `package.json`.

3. Authentication for publish
- Create Marketplace PAT with publish scope.
- Run: `npx @vscode/vsce login <your-publisher>`

4. Final package and publish
- Run: `npm ci`
- Run: `npm run build`
- Run: `npm run package` (produces `.vsix`)
- Test install VSIX locally.
- Publish: `npm run publish:patch` (or `minor`/`major`).

## Suggested first release flow

1. Set `publisher` and metadata.
2. Package and test VSIX locally.
3. Publish patch release.
4. Monitor initial feedback for false positives and tune patterns quickly.
