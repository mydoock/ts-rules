import type { OxfmtConfig, SortImportsConfig } from 'oxfmt'

export const oxfmt: Omit<OxfmtConfig, 'sortImports'> & {
  ignorePatterns: string[]
  sortImports: SortImportsConfig &
    Required<Pick<SortImportsConfig, 'groups' | 'internalPattern'>>
} = {
  ignorePatterns: ['**/node_modules/**', '**/coverage/**', '**/dist/**'],
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: false,
  singleQuote: true,
  quoteProps: 'consistent',
  trailingComma: 'all',
  bracketSpacing: true,
  arrowParens: 'avoid',
  sortPackageJson: false,
  sortImports: {
    groups: [
      'builtin',
      'external',
      ['internal', 'subpath', 'parent', 'sibling', 'index'],
    ],
    newlinesBetween: true,
    order: 'asc',
    partitionByNewline: false,
    sortSideEffects: false,
    internalPattern: ['@mydook/', '@/', '~/', '#'],
  },
}
