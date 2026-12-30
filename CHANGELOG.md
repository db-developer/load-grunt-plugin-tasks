# Changelog

[\[BOTTOM\]](#100---2026-12-29) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

This file records every change that affects users of the package, including changes to what its documentation says. Changes to files that only concern the repository, updates of devDependencies and pure revisions of the documentation (typos, style, rewording) are not recorded. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with the deviations listed in [docs/design-decisions.md](docs/design-decisions.md); versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased] - \<date\>

### Added

- No additions yet

### Changed

- No changes yet

### Deprecated

- No deprecations yet

### Removed

- No removals yet

### Fixed

- No fixes yet

### Security

- No security fixes yet

## [1.1.1] - \<date\>

### Changed

- `README.md`, `AI.md` and `CHANGELOG.md` no longer link to `AGENTS.md`, which
  is no longer part of the repository (#21)

## [1.1.0] - 2026-12-29

### Added

- A message names all options that the package does not know, e.g. because of
  a typing error; they are still ignored (#9)

### Changed

- The README shows how a Gruntfile in a subfolder loads the plugins, and names
  the globbing patterns that are supported (#9)

## [1.0.0] - 2026-12-29

### Added

- Initial version: loads the Grunt plugins that `package.json` lists, with the
  options `pattern` and `scope` (#1)

[\[TOP\]](#changelog) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true }, "template-version": "2026-12-17 21:44" } -->
