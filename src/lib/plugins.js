/**
 *  src/lib/plugins.js: load-grunt-plugin-tasks
 *
 *  Reads package.json and finds the Grunt plugins that it lists.
 *
 *  @module load-grunt-plugin-tasks/plugins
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
const util      = require( "node:util" );
const utils     = require( "./utils"   );

/**
 *  The patterns that exclude Grunt itself and its command line; both are no
 *  plugins, but can match the patterns of the caller.
 *
 *  @constant module:load-grunt-plugin-tasks/plugins.NOPLUGINS
 *  @type {Array<string>}
 */
module.exports.NOPLUGINS = [ "!grunt", "!grunt-cli" ];

/**
 *  Returns the content of package.json. A byte order mark at its start is
 *  ignored, as npm does.
 *
 *  @function module:load-grunt-plugin-tasks/plugins.loadPackage
 *  @param   {string} folder The absolute path of the folder with package.json
 *  @returns {Object}        The content
 *  @throws  {Error}         If package.json does not exist, cannot be read or
 *                           holds no object; `cause` holds the original error.
 *                           A `TypeError` if `folder` is `null` or `undefined`
 */
module.exports.loadPackage = function loadPackage( folder ) {
  const file = path.join( folder, "package.json" );
  try {
    const content = JSON.parse( fs.readFileSync( file, "utf8" ).replace( /^\uFEFF/, "" ));
    if ( ! utils.isPlainObject( content )) { throw new TypeError( `expected an object, got ${ util.inspect( content )}` ); }
    return content;
  }
  catch ( error ) {
    throw new Error( `Cannot load '${ file }': ${ error }`, { cause: error });
  }
};

/**
 *  Returns the names of the plugins that package.json lists. Grunt matches
 *  the patterns (`grunt.file.match`), so the package needs no library for it.
 *
 *  @function module:load-grunt-plugin-tasks/plugins.findPlugins
 *  @param   {grunt}         grunt           The Grunt runtime instance
 *  @param   {Object}        pkg             The content of package.json; missing
 *                                           fields count as empty
 *  @param   {Object}        options         The checked options, see
 *                                           [toOptions]{@link module:load-grunt-plugin-tasks/options.toOptions}
 *  @param   {Array<string>} options.pattern The patterns, applied in their order
 *  @param   {Array<string>} options.scope   The fields of package.json
 *  @returns {Array<string>}                 The names, each one once; empty if
 *                                           none matches
 *  @throws  {TypeError}                     If a parameter is `null` or
 *                                           `undefined`
 */
module.exports.findPlugins = function findPlugins( grunt, pkg, options ) {
  const names = options.scope.flatMap(( field ) => Object.keys( pkg[ field ] ?? { }));
  return grunt.file.match([ ...options.pattern, ...module.exports.NOPLUGINS ], names );
};
