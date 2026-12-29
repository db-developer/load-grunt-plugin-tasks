/**
 *  Gruntfile of the empty project that the task "test_package" installs the
 *  packed package into (see src/test/package/90.01.package.spec.js).
 *
 *  Its call has two options that the package does not know. It is not an
 *  example of the README.
 */
"use strict";

module.exports = function( grunt ) {
  const names = require( "load-grunt-plugin-tasks" )( grunt, {
    patterns: [ "grunt-*", "!grunt-contrib-copy" ],
    config:   "../package.json"
  });

  grunt.registerTask( "default", function() { grunt.log.writeln( `loaded: ${ names.join( ", " )}` ); });
};
