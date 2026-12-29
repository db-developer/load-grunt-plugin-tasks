/**
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */

module.exports  = function ( grunt, options ) {
  return {
    build: {
      files: [
        {
          // only what the package contains, see 'files' in package.json
          src:  [ "AI.md", "CHANGELOG.md", "LICENSE", "README.md" ],
          dest: `${ options.BUILDDIR }/`
        }
      ]
    },
    test: {
      expand: true,
      cwd:    `${ options.TEMPLATEDIR }/`,
      src:    `*`,
      dest:   `${ options.TMPDIR }/`
    }
  }
};
