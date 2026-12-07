# TypeScript Template

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/mnaoumov) [![CI](https://img.shields.io/github/actions/workflow/status/mnaoumov/typescript-template/ci.yml?branch=main&label=CI)](https://github.com/mnaoumov/typescript-template/actions/workflows/ci.yml) [![License](https://img.shields.io/github/license/mnaoumov/typescript-template)](https://github.com/mnaoumov/typescript-template/blob/main/LICENSE)

Opinionated TypeScript project template with strict tooling pre-configured.

## What's included

| Tool                                                         | Purpose                                      |
| ------------------------------------------------------------ | -------------------------------------------- |
| [TypeScript](https://www.typescriptlang.org/)                | Type checking (`@tsconfig/strictest`)        |
| [ESLint](https://eslint.org/)                                | Linting (strict type-checked + custom rules) |
| [dprint](https://dprint.dev/)                                | Code formatting                              |
| [cspell](https://cspell.org/)                                | Spell checking                               |
| [markdownlint](https://github.com/DavidAnson/markdownlint)   | Markdown linting                             |
| [commitlint](https://commitlint.js.org/)                     | Conventional commit messages                 |
| [husky](https://typicode.github.io/husky/)                   | Git hooks                                    |
| [nano-staged](https://github.com/usmanyunusov/nano-staged)   | Pre-commit staged file checks                |
| [commitizen](https://commitizen-tools.github.io/commitizen/) | Commit message wizard                        |

All scripts are written in TypeScript and executed via [jiti](https://github.com/unjs/jiti).

## Usage

```bash
npx degit mnaoumov/typescript-template my-project
cd my-project
npm install
```

## Commands

| Command                               | Description                                       |
| ------------------------------------- | ------------------------------------------------- |
| `npm run build:compile`               | TypeScript type check                             |
| `npm run lint`                        | ESLint check                                      |
| `npm run lint:fix`                    | ESLint check + auto-fix                           |
| `npm run format`                      | Format code (dprint)                              |
| `npm run format:check`                | Check formatting                                  |
| `npm run spellcheck`                  | Spell check (cspell)                              |
| `npm run lint:md`                     | Markdown lint                                     |
| `npm run lint:md:fix`                 | Markdown lint + auto-fix                          |
| `npm run check:dependencies`          | Audit advisories and npm install warnings         |
| `npm run test`                        | Run tests (vitest)                                |
| `npm run test:coverage`               | Run tests with coverage                           |
| `npm run test:watch`                  | Run tests in watch mode                           |
| `npm run commit`                      | Commitizen commit wizard                          |

## Project structure

```text
├── src/                           # Project source code (empty in template)
├── scripts/                       # npm script entry points (jiti TS)
├── eslint.config.mts              # → scripts/eslint-config.ts
├── commitlint.config.ts           # → scripts/commitlint-config.ts
├── .markdownlint-cli2.mjs         # → scripts/markdownlint-cli2-config.ts
├── .nano-staged.mjs               # → scripts/nano-staged-config.ts
├── tsconfig.json                  # Extends @tsconfig/strictest
├── dprint.json                    # Code formatter config
├── cspell.json                    # Spell checker config
└── .husky/                        # Git hooks (pre-commit, commit-msg)
```

Root config files are thin re-exports — actual logic lives in `scripts/`.

## Shared tooling

The script helpers (process execution, root resolution, the ESLint, dprint and markdownlint runners, the declaration check, the per-script off switch) and the custom ESLint rules come from [`@mnaoumov/typescript-dev-toolkit`](https://www.npmjs.com/package/@mnaoumov/typescript-dev-toolkit), a dev dependency, rather than from copies in this repo. Every entry point under `scripts/` runs inside its `wrapCliTask`, so setting the script's name to an off value (`LINT=0`, `SPELLCHECK=0`, ...) skips it for a run.

## Custom ESLint rules

Registered under the `typescript-dev-toolkit` plugin namespace by the toolkit's `inHouseEslintPlugin`:

- **`typescript-dev-toolkit/no-used-underscore-variables`** — flags `_`-prefixed parameters/variables that are actually used in the function body.
- **`typescript-dev-toolkit/no-async-callback-to-unsafe-return`** — flags async functions passed as callbacks to parameters with `any`/`unknown` return type (unhandled promise rejections).
- **`typescript-dev-toolkit/no-unused-params-members`** — flags members of a `*Params`/`*Options` interface that are never accessed by the function receiving it.
- **`typescript-dev-toolkit/readonly-interface-members`** — requires every interface property to be declared `readonly`.
- **`typescript-dev-toolkit/no-keyword-identifiers`** — requires a `$` prefix on bare keyword binding names such as `object` or `event` (`$object`, `$event`).
- **`typescript-dev-toolkit/params-options-name-match`** — requires a parameter-bag type to be named after its owner, with `Params` for a sole required bag and `Options` otherwise.
- **`typescript-dev-toolkit/require-method-template`** — requires a `@typeParam`/`@template` JSDoc tag for each of a generic *method*'s type parameters, which `eslint-plugin-jsdoc`'s `require-template` does not reach.

## TypeScript strictness

Extends [`@tsconfig/strictest`](https://github.com/tsconfig/bases/blob/main/bases/strictest.json) with:

- `skipLibCheck: true` — skips declaration files in `node_modules`, since a dependency ships one that fails to type-check; `npm run build:compile` re-checks the project's own files with it off
- [`@total-typescript/ts-reset`](https://github.com/total-typescript/ts-reset) — fixes built-in type definitions
- [`better-typescript-lib`](https://github.com/uhyo/better-typescript-lib) — improved standard library types
- `verbatimModuleSyntax: true` — enforces explicit `import type`

## Pre-commit hooks

On every commit, staged files are automatically:

- **`*.{ts,tsx,mts}`** — linted (`eslint --fix`) and formatted (`dprint fmt`)
- **`*.md`** — markdown-linted (`markdownlint-cli2 --fix`)
- **All files** — spell-checked (`cspell`)
- **Commit message** — validated against [Conventional Commits](https://www.conventionalcommits.org/)

## See also

| Project | Features | How `TypeScript Template` differs |
| --- | --- | --- |
| [`create-typescript-app`](https://github.com/JoshuaKGoldberg/create-typescript-app) | `npm create` wizard and template repository; minimal, common or everything presets of tooling blocks; Prettier, ESLint plugins, Knip, release-it, Renovate, Codecov; can add its tooling to an existing repository | Same goal; a fixed tool set copied with `degit` rather than chosen; adds: dprint formatting, commitlint and commitizen, custom ESLint rules from a shared toolkit, scripts written in TypeScript; leaves out: release automation, Renovate, Knip and coverage services |
| [`node-typescript-boilerplate`](https://github.com/jsynowiec/node-typescript-boilerplate) | Template repository; TypeScript 7, ESM, Node.js 26; Vitest; Oxlint and Oxfmt; `pnpm`; Mise; a build script; sample source and test; `AGENTS.md` | Same goal; adds: strict type-checked ESLint with custom rules, spell and markdown checks, conventional-commit hooks; leaves out: a build step, the Oxc toolchain and sample code |
| [`template-lib-ts`](https://github.com/posva/template-lib-ts) | Library template repository; Oxc formatting, linting and bundling; `AGENTS.md` and Claude Code hooks; release previews on every PR; interactive release with changelog; repository labels and settings | Same goal, for libraries; adds: strict type-checked ESLint with custom rules, spell and markdown checks, commit hooks; leaves out: bundling, release and PR previews |
| [`TypeScript Dev Toolkit`](https://github.com/mnaoumov/typescript-dev-toolkit) (my library) | Script helpers; ESLint, dprint and markdownlint runners; custom ESLint rules; release tooling | Built on it: this template is a ready project wired to it, with the configs and npm scripts in place |
| [`typescript-library-template`](https://github.com/AlbertHernandez/typescript-library-template) | Library template repository; lint on changed files; conventional commits; typo check; automated version, tag, changelog, release and npm publish | Same goal; adds: strict type-checked ESLint with custom rules, markdown lint; leaves out: the release and publish workflow |
| [`typescript-starter`](https://github.com/bitjson/typescript-starter) | CLI that generates a library or Node.js project; AVA tests with nyc coverage; generated API docs; `standard-version` releases; Prettier; no commits since 2023-03 | Same goal; a template repository rather than a generator; adds: dprint, cspell, markdownlint, commit hooks, custom ESLint rules; leaves out: API docs and release scripts |

Last searched for similar projects on 2026-11-27.

## Support

<!-- markdownlint-disable MD033 -->

<a href="https://www.buymeacoffee.com/mnaoumov" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217"></a>

<!-- markdownlint-enable MD033 -->

### Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/typescript-template/issues/new/choose), not as blank issues.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/typescript-template/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the version you used and your operating system.

## License

[MIT](LICENSE)
