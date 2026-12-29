/**
 *  Gruntfile in a subfolder of the empty project that the task "test_package"
 *  installs the packed package into (see
 *  src/test/package/90.01.package.spec.js).
 *
 *  It contains an example of the README; src/test/lib/00.04.readme.spec.js
 *  compares both.
 */
"use strict";

module.exports = function( grunt ) {
  grunt.initConfig({
    copy: { build: { src: "Gruntfile.js", dest: "build/Gruntfile.js" }}
  });
  grunt.file.setBase( ".." );
  require( "load-grunt-plugin-tasks" )( grunt );
  grunt.file.setBase( "tools" );

  grunt.registerTask( "default", [ "copy" ]);
};
