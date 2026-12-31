# @mydook/ts-rules

Use either export independently. The tested versions are Oxlint 1.100.0
with oxlint-tsgolint 7.1.2000 for type-aware checks, and Oxfmt 0.85.0.

`oxlint.config.mts`

```ts
import { defineConfig } from 'oxlint'

import { oxlint } from '@mydook/ts-rules/oxlint'

export default defineConfig({ ...oxlint })
```

`oxfmt.config.mts`

```ts
import { defineConfig } from 'oxfmt'

import { oxfmt } from '@mydook/ts-rules/oxfmt'

export default defineConfig({ ...oxfmt })
```

Keep framework groups and local aliases in the consuming project. Spread the
existing lists before appending ignore patterns or internal prefixes.

## Contributing

Run `pnpm install --frozen-lockfile` to install the pinned tools and Husky hooks.
The pre-commit hook formats staged files and lints staged code. If an unstaged
edit overlaps a formatting change, separate the edits and stage again.
Commitlint checks Conventional Commits with sentence-case subjects, for example
`fix(imports): Preserve side effects`. Run `pnpm check` before opening a PR.

## Releases

The [release workflow](.github/workflows/release.yml) checks commits, runs
tests, builds the package and imports both packed exports in a clean consumer.
On main, semantic-release derives the version and release notes from commits
since the last release tag. Fixes and performance changes trigger patches,
features trigger minors and breaking changes trigger majors. Use `!` or a
`BREAKING CHANGE:` footer. The first releasable commit starts at 1.0.0.

Before enabling releases, obtain owner approval for the initial npm package
setup. [Staging a new name](https://docs.npmjs.com/staged-publishing/) creates
a public placeholder. If the package has no settings yet, an authorized
maintainer must bootstrap it on npm first. Configure an npm trusted publisher
for `mydoock/ts-rules`, workflow `release.yml`, with **stage publish only**.
Set the GitHub Actions repository variable `NPM_STAGING_ENABLED` to `true`
only after setup. No npm token is needed in GitHub.

A qualifying main push stages the versioned archive with OIDC and provenance.
Review it on npm and approve with 2FA. The job waits up to 15 minutes, checks
the public archive's SHA-512 integrity, then creates the Git tag and GitHub
Release. A separate job verifies signatures and provenance. After a timeout,
approve the original candidate and rerun its job. A manual main dispatch can
finalize an already approved matching archive without submitting another one.
Keep main stable while approval is pending.
