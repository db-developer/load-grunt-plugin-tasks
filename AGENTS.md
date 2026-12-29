# AGENTS.md

This file contains only what is specific to this project. It extends the base
rules for projects in the `AGENTS.md` of the developer's workspace, which
apply to all Grunt projects; topics are matched by the name of their heading.

- **Working for the project owner:** if the base rules are not in your
  context, stop and say so before you change anything.
- **Contributing from outside:** you do not need the base rules. This file and
  [docs/contributing.md](docs/contributing.md) are sufficient.

## Project

`load-grunt-plugin-tasks` is a package for Gruntfiles, written in CommonJS
JavaScript. It exports one function, `loadPluginTasks( grunt, options )`,
which finds the Grunt plugins in `package.json` of the working directory and
loads them with `grunt.loadNpmTasks()`. Options: `pattern` (patterns for the
names) and `scope` (the dependency fields to read).

- It is published to npm as `load-grunt-plugin-tasks`. A Gruntfile calls it
  with `require`; it registers no task, has no folder `tasks/` and is not
  loaded with `grunt.loadNpmTasks()`.
- Sources live in `src/lib/`:
  - `index.js`: the entry point; the module is the function.
  - `options.js`: checks the options and sets their defaults.
  - `plugins.js`: reads `package.json` and finds the plugins.
  - `utils.js`: the helpers of both.
- Tests live in `src/test/lib/`, their input file in
  `src/test/templates/project/`. The tests of the packed package live in
  `src/test/package/`, the files of their empty project in
  `src/test/templates/package/` (see `test_package` under "Commands"). Its
  Gruntfiles are the examples of the README, except `Gruntfile.unknown.js`.
- The repository does not use itself: its own `Gruntfile.js` loads the
  plugins with `load-grunt-tasks` (see
  [design decisions](docs/design-decisions.md#addendum-decisions-of-this-project)).
- Rollup bundles `src/lib/index.js` into `build/lib/index.js` (CommonJS,
  not minified, no source map). A new Node.js built-in in `src/lib/` needs an
  entry under `external` in `.config/rollup/rollup.config.cjs`.
- `AI.md`, `CHANGELOG.md`, `LICENSE` and `README.md` are copied into `build/`.
  `grunt-jsonfile` writes `build/package.json` from the root `package.json`
  without `scripts` and `devDependencies`.
- There are no `dependencies`. `grunt` (`>=1.3.0`) is a peer dependency, open
  upwards, and also a devDependency.
- The root folder of this repository is an Obsidian vault (see
  [docs/obsidian.md](docs/obsidian.md)). Move and rename its notes through
  Obsidian, so that links stay intact.

## Commands

Node.js 24 or later is required.

- `npx grunt test`: `check_outdated`, ESLint, `clean` (removes `build/`,
  `dist/coverage/`, `src/test/tmp/` and `dist/*.tgz`), `mkdir` (`build/`,
  `dist/`, `src/test/tmp/`), `copy:test`, then `nyc_mocha` on
  `src/test/lib/**/*.spec.js`; the thresholds apply per file. It is the one
  test run, with lint and coverage.
- `npx grunt build`: ESLint, cleans `build/`, `mkdir`, copies, `jsonfile`
  writes `build/package.json`, then Rollup.
- `npx grunt docs`: ESLint, then jsdoc2md from `src/lib/` to `docs/api.md/`
  and `docs/api.index.md`.
- `npx grunt dist`: `clean:dist` removes `dist/*.tgz`, then `call_npm:pack`
  runs `npm pack ./build --pack-destination ./dist`. Run `build` first: it
  creates `dist/`, which `npm pack` does not create.
- `npx grunt test_package`: runs `dist`, installs the `.tgz` with the current
  and with the lowest supported grunt into `src/test/tmp/package/current/` and
  `.../lowest/`, together with the packages of the README examples, and runs
  the tests in `src/test/package/` there. Run `build` first, and not at the same
  time as `test`, which removes `build/`. It needs network access. Run it
  locally only to find the cause of a failure in the CI, or if a change concerns
  Windows in particular. The CI runs it before every merge of a change that can
  affect it, and the release workflow always runs it.

## Testing Guidelines

- The tests use the real Grunt, no stub. `loadPluginTasks()` uses the working
  directory: run it with `runIn` of `00.00.constants.js`, which changes the
  directory and mutes the output of Grunt, and restores both.
- The projects with plugins, and broken `package.json` files, are written to
  `src/test/tmp/` by the tests, because npm and git treat `node_modules` and
  `package.json` in `src/test/templates/` in a special way.

## Knowledge Expansion & Persistent Memory

- The package uses only `grunt.file.match()`, `grunt.loadNpmTasks()` and
  `grunt.log.writeln()`. Check them in the installed packages
  (`node_modules/grunt/lib/grunt/file.js` and `task.js`,
  `node_modules/grunt-legacy-log/index.js`) and at
  `https://gruntjs.com/api/grunt.file`, `https://gruntjs.com/api/grunt` and
  `https://gruntjs.com/api/grunt.log`.

## Security & Guardrails

The first three rules repeat base rules on purpose: they apply even if the
base rules are missing.

- Never hardcode, print or log secrets (credentials, API keys, tokens,
  `.env` contents).
- Never run destructive commands (recursive or forced deletes, formatting or
  disk commands), `git push --force`, `git reset --hard` or `git clean`.
- Never commit to `main` or `master`.
- The project has no runtime dependencies; report vulnerabilities only if one
  is added.
