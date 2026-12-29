/**
 *  Gruntfile of the empty project that the task "test_package" installs the
 *  packed package into (see src/test/package/90.01.package.spec.js).
 *
 *  It is an example of the README; src/test/lib/00.04.readme.spec.js compares
 *  both.
 */
"use strict";

module.exports = function( grunt ) {
  grunt.initConfig({
    clean: { build: [ "build/" ]},
    copy:  { build: { src: "README.md", dest: "build/README.md" }}
  });
  require( "load-grunt-plugin-tasks" )( grunt );

  grunt.registerTask( "default", [ "clean", "copy" ]);
};
