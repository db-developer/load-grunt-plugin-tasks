# load-grunt-plugin-tasks

**Loads all Grunt plugins of your project with one call: no list of `grunt.loadNpmTasks()` in your Gruntfile.**

[![npm version](https://img.shields.io/npm/v/load-grunt-plugin-tasks?color=blue)](https://www.npmjs.com/package/load-grunt-plugin-tasks)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![jsdoc](https://img.shields.io/static/v1?label=jsdoc&message=%20api%20&color=blue)](https://jsdoc.app/)
[![Built with Grunt](https://cdn.gruntjs.com/builtwith.svg)](https://gruntjs.com/)
![Build & Test](https://github.com/db-developer/load-grunt-plugin-tasks/actions/workflows/ci.yml/badge.svg)
[![codecov](https://codecov.io/gh/db-developer/load-grunt-plugin-tasks/branch/master/graph/badge.svg)](https://codecov.io/gh/db-developer/load-grunt-plugin-tasks)

[\[BOTTOM\]](#contributing) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

[Overview](#overview) • [Features](#features) • [Quick Start](#quick-start) • [Usage](#usage) • [Configuration](#configuration) • [Scope](#what-this-package-does-not-do) • [Versioning](#versioning)

---

## Overview

`load-grunt-plugin-tasks` reads the `package.json` of your project, finds the
[Grunt](https://gruntjs.com/) plugins among its dependencies and loads each
one with `grunt.loadNpmTasks()`. A plugin that you install with npm is
available in Grunt without a change to your Gruntfile.

It is not a Grunt plugin with a task of its own: your Gruntfile calls it.

## Features

- **One call for all plugins:** `package.json` is the only list.
- **Selection:** patterns for the names, and the dependency fields to read.
- **No surprises:** Grunt itself matches the patterns and loads the plugins.
- **No dependencies:** only Grunt itself, as a peer dependency.

## Quick Start

### Prerequisites

- Node.js \>= 24
- Grunt \>= 1.3.0

Grunt is a peer dependency: your project chooses its version. The lower
bound is the oldest version this package was tested with. Newer versions,
also new major versions, are allowed but not tested; you use them at your
own risk.

### Installation

```bash
npm install --save-dev load-grunt-plugin-tasks
```

## Usage

The `package.json` of the example lists `grunt-contrib-clean` and
`grunt-contrib-copy` as devDependencies:

```javascript
// Gruntfile.js
module.exports = function( grunt ) {
  grunt.initConfig({
    clean: { build: [ "build/" ]},
    copy:  { build: { src: "README.md", dest: "build/README.md" }}
  });
  require( "load-grunt-plugin-tasks" )( grunt );

  grunt.registerTask( "default", [ "clean", "copy" ]);
};
```

The options select the plugins. This call loads the plugins of the Grunt
team without `grunt-contrib-copy`, and only from the devDependencies:

```javascript
const names = require( "load-grunt-plugin-tasks" )( grunt, {
  pattern: [ "grunt-contrib-*", "!grunt-contrib-copy" ],
  scope:   "devDependencies"
});
```

### One file per task

[load-grunt-config-files](https://www.npmjs.com/package/load-grunt-config-files)
moves the configuration of the tasks from the Gruntfile into one file per
task. Both packages work together, in any order, and neither needs the other.

### A Gruntfile in a subfolder

`package.json` is read from the working directory, and Grunt makes the folder
of the Gruntfile the working directory. With
`grunt --gruntfile tools/Gruntfile.js`, this is `tools/`. If `package.json` is
in its parent folder, change the working directory for the call:

```javascript
grunt.file.setBase( ".." );
require( "load-grunt-plugin-tasks" )( grunt );
grunt.file.setBase( "tools" );
```

The second call of `setBase()` keeps the paths of your tasks relative to
`tools/`.

### Coming from load-grunt-tasks

If your Gruntfile calls
[load-grunt-tasks](https://www.npmjs.com/package/load-grunt-tasks) without
options, or with `pattern` and `scope` only, change the name of the package
in the `require` call. These points are different:

- `package.json` is read from the working directory only. Its parent folders
  are not searched, see [a Gruntfile in a subfolder](#a-gruntfile-in-a-subfolder).
- There is no option `config` and no option `requireResolution`; both are
  ignored, and a message names them. Grunt finds plugins in the `node_modules`
  of parent folders itself.
- `scope` does not accept `bundledDependencies`. npm expects these packages
  in `dependencies` as well.
- An invalid option value is an error, see [errors](#errors).

## Configuration

```javascript
const names = require( "load-grunt-plugin-tasks" )( grunt, options );
```

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `pattern` | a non-empty string, or an array of them | `[ "grunt-*", "@*/grunt-*" ]` | The patterns for the names of the plugins, see [patterns](#patterns). |
| `scope` | one of the default values, or an array of them | `[ "dependencies", "devDependencies", "peerDependencies", "optionalDependencies" ]` | The fields of `package.json` that are read. |

`undefined` and `null` count as not set, also for `options` itself. Options
the package does not know are ignored; one message names all of them, so that
you notice a typing error. The call returns the names of the plugins that it
passed to `grunt.loadNpmTasks()`, each one once.

### Patterns

Grunt matches the patterns, so its
[globbing patterns](https://gruntjs.com/configuring-tasks#globbing-patterns)
apply: `*`, `?`, `**`, `{a,b}` and `!`.

- `*` stands for any characters except `/`. The name of a scoped package
  such as `@scope/grunt-name` contains a `/`, so it needs a pattern of its
  own, as in the default.
- `?` stands for a single character except `/`, and `{a,b}` for one of the
  alternatives, e.g. `grunt-{contrib-*,eslint}`.
- A pattern that starts with `!` excludes names. The patterns are applied in
  their order: start with what you want, then exclude.
- Your patterns replace the default. A plugin with an unusual name needs all
  patterns: `[ "grunt-*", "@*/grunt-*", "my-plugin" ]`.
- `grunt` and `grunt-cli` are never loaded, because they are no plugins.

### Errors

An error stops the call, before a plugin is loaded:

| Reason | Message starts with |
| --- | --- |
| An option has an invalid value | `Invalid value for option '<option>'` |
| `package.json` does not exist, cannot be read or holds no object | `Cannot load '<path>'` |

If another error is the reason, `cause` holds it.

A plugin that `package.json` lists but that is not installed does not stop the
call. Grunt reports it (`Local Npm module "<name>" not found. Is it
installed?`), and the other plugins are loaded. The same applies to a package
that matches the patterns but has no folder `tasks/`: exclude it with a
pattern.

## What This Package Does Not Do

To avoid misunderstandings, `load-grunt-plugin-tasks` intentionally does
**not**:

- load the configuration of the tasks (use `grunt.initConfig()` or
  `load-grunt-config-files`)
- register tasks or aliases (use `grunt.registerTask()`)
- load tasks of your own from a folder (use `grunt.loadTasks()`)
- load plugins only when a task needs them: every call loads all of them
- install plugins

## Documentation & Resources

- [Changelog](CHANGELOG.md) – Version history and release notes
- [Roadmap](docs/roadmap.md) – Goal, planned releases, known limits and ideas
- [API](docs/api.index.md) – Generated documentation of the modules
- [Grunt tasks](docs/grunt.md) – Test and build the package from its sources
- [Frameworks](docs/frameworks.md) – Tools used for testing and building
- [Design decisions](docs/design-decisions.md) – Why the project deviates from common practice
- [Obsidian](docs/obsidian.md) – The documentation as a vault
- [AI Guidelines](AI.md) – About AI-assisted development in this repository
- [Agents](AGENTS.md) – Project information to be used by AI agents
- [License](LICENSE) – Full license text

## Versioning

`load-grunt-plugin-tasks` follows [Semantic Versioning](https://semver.org/).

The public interface of `load-grunt-plugin-tasks` is:

- the exported function, its options with their defaults and accepted values,
  and its return value (see [configuration](#configuration))
- which plugins are found, and that `grunt.loadNpmTasks()` loads them
- the cases that are [errors](#errors)
- the supported Node.js version (`engines` in `package.json`) and the
  lowest supported version of Grunt (`peerDependencies` in `package.json`)

Not part of the public interface:

- the modules in `src/lib/` and the API documentation generated from them
- the wording of the messages

Changes are classified as follows:

- **Major:** removing or renaming an option; changing a documented default
  or documented behavior; making a call fail where it succeeded before, or
  the other way round, except for the bug fixes named under Minor; raising
  the minimum Node.js version or the lower bound of the peer dependency.
- **Minor:** new options, additional accepted values;
  marking a part of the public interface as deprecated without removing it;
  bug fixes that restore documented behavior but can make a run fail that
  succeeded by mistake before; the CHANGELOG names them.
- **Patch:** bug fixes that restore documented behavior; documentation;
  internal changes and changes to build and tests that leave the public
  interface unchanged; updates of `devDependencies`.
- In doubt, a change is major.

Breaking changes are announced: before a major release removes or changes a
part of the public interface, a minor release marks it as deprecated, in
this README and in the section "Deprecated" of the [CHANGELOG](CHANGELOG.md).
Issues for a breaking change carry the label `breaking`.

## Contributing

Contributions are welcome! Please check out the [Contribution Guidelines](docs/contributing.md) or open an issue on [GitHub](https://github.com/db-developer/load-grunt-plugin-tasks/issues).

[\[TOP\]](#load-grunt-plugin-tasks) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)
