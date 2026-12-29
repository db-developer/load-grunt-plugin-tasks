# Roadmap

[\[BOTTOM\]](#feedback) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

Where `load-grunt-plugin-tasks` is meant to go: the goal of its further
development, the current state, the planned releases, known limits and
collected ideas. Nothing here is a promise. There are no dates, the
content of a planned release can change, and an idea is not a decision.
Work is tracked as issues in the repository; released changes are listed
in [CHANGELOG.md](../CHANGELOG.md).

## Goal

The one place that loads the Grunt plugins of a project, for all Grunt
projects of the developer: small and without dependencies. It replaces
`load-grunt-tasks` for projects that use its options `pattern` and `scope`,
or no options.

## Current state

- One function reads `package.json`, finds the plugins by their names and
  loads them with `grunt.loadNpmTasks()`.
- Invalid options and a `package.json` that cannot be loaded are errors.
- The packed package is tested with the current and with the lowest supported
  version of Grunt, including the examples of the README.

## Planned releases

The README, section [versioning](../README.md#versioning), defines what a
major, a minor and a patch release may change. Patch releases are not
planned: they follow when a bug is fixed.

| Version | Kind | Topic | State |
| --- | --- | --- | --- |
| 1.1.0 | minor | Unknown options | implemented, not released |

<!-- volatile begin: legend of the marks; check it on every update, do not copy it unchanged -->

📦 implemented, waiting for the release

<!-- volatile end -->

### 1.1.0: unknown options

- 📦 **A message names options that the package does not know.** A typing error
  such as `patterns`, or the option `config` of `load-grunt-tasks`, no longer
  goes unnoticed. The options are still ignored, and no call fails
  ([#9](https://github.com/db-developer/load-grunt-plugin-tasks/issues/9)).

## Known limits

- `package.json` is read from the working directory, not from its parent
  folders. A Gruntfile in a subfolder has to change the working directory for
  the call.
- All plugins are loaded on every start of Grunt, also those whose tasks do
  not run.
- Newer versions of Node.js and Grunt are allowed without an upper bound,
  but not tested.

## Ideas and open questions

None yet.

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue in the repository of this project.

[\[TOP\]](#roadmap) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-28 08:38 -->
