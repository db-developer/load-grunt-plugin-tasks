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
  Options that the package does not know are ignored; a message names them.
- The packed package is tested with the current and with the lowest supported
  version of Grunt, including the examples of the README.

## Planned releases

The README, section [versioning](../README.md#versioning), defines what a
major, a minor and a patch release may change. Patch releases are not
planned: they follow when a bug is fixed.

None yet.

<!-- volatile begin: legend of the marks; check it on every update, do not copy it unchanged -->

<!-- volatile end -->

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
