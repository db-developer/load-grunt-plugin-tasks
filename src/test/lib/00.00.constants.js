/**
 *  src/test/lib/00.00.constants.js: load-grunt-plugin-tasks
 *
 *  Shared folders of the tests, and helpers: they write files into the folder
 *  for temporary files, and run a function in another working directory.
 *
 *//*
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const fs        = require( "node:fs"   );
const path      = require( "node:path" );

const TEMPLATES = path.resolve( __dirname, "../templates" );
const TMP       = path.resolve( __dirname, "../tmp"       );

/** A folder with a package.json that lists plugins in all dependency fields. */
module.exports.PROJECT = path.join( TEMPLATES, "project" );

/** Creates a folder in src/test/tmp/ with the given files, and returns its path. */
module.exports.createFolder = function createFolder( name, files = { }) {
  const folder = path.join( TMP, name );
  fs.mkdirSync( folder, { recursive: true });
  Object.entries( files ).forEach(([ file, content ]) => { fs.writeFileSync( path.join( folder, file ), content ); });
  return folder;
};

/** Runs a function in another working directory, and returns the output of Grunt. */
module.exports.outputOf = function outputOf( folder, grunt, run ) {
  const cwd           = process.cwd();
  const muted         = grunt.log.muted;
  const { outStream } = grunt.log.options;
  let   output        = "";
  try {
    process.chdir( folder );
    grunt.log.muted             = false;
    grunt.log.options.outStream = { write: ( text ) => { output += text; }};
    run();
    return output;
  }
  finally {
    grunt.log.options.outStream = outStream;
    grunt.log.muted             = muted;
    process.chdir( cwd );
  }
};

/** Runs a function in another working directory without output of Grunt, and returns its result. */
module.exports.runIn = function runIn( folder, grunt, run ) {
  const cwd   = process.cwd();
  const muted = grunt.log.muted;
  try {
    process.chdir( folder );
    grunt.log.muted = true;
    return run();
  }
  finally {
    grunt.log.muted = muted;
    process.chdir( cwd );
  }
};
