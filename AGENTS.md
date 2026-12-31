# TypeScript rules

Keep the two public exports independent. Use only native Oxlint and Oxfmt
features. Keep framework names, private paths and exceptions in consumers.
Use the pinned Node and pnpm versions. Run `pnpm check`, then test both exports
from `pnpm pack` in a clean consumer before release. Never publish without
authorization.

Follow the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
and the checked-in formatting choices. Use descriptive camelCase names,
UpperCamelCase types and narrow, typed named exports. Use braced control flow
and block arrows. Leave one blank line between imports and code, top-level
declarations, independent operations and a final return after setup. Group
built-ins and frameworks, third parties, then internal imports. Preserve
side-effect order. Comment only when a senior engineer cannot infer the reason
from the implementation.

Use Conventional Commits with a sentence-case subject. Keep the staged checks
and commit-message hook enabled. Husky output goes to stderr because the
release packer parses stdout for the archive filename. Direct npm publication
is disabled. Keep staging behind owner authorization and verify the approved
archive before tagging.
