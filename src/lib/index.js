/**
 *  src/lib/index.js: load-grunt-plugin-tasks
 *
 *  The entry point of the package. It offers the public interface: the
 *  module is the function `loadPluginTasks`.
 *
 *  @module load-grunt-plugin-tasks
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

const options   = require( "./options" );
const plugins   = require( "./plugins" );

/**
 *  Loads the tasks of the Grunt plugins that package.json of the working
 *  directory lists, each with `grunt.loadNpmTasks`. A plugin that is listed
 *  but not installed does not stop the call: Grunt reports it. Options that the
 *  package does not know are ignored; one message names all of them (#9).
 *
 *  @alias   module:load-grunt-plugin-tasks
 *  @param   {grunt}                grunt          The Grunt runtime instance
 *  @param   {Object}               [opts]         The options
 *  @param   {string|Array<string>} [opts.pattern] The patterns for the names of
 *                                                 the plugins; a pattern that
 *                                                 starts with `!` excludes
 *                                                 names. Default: `grunt-*`,
 *                                                 also below an npm scope
 *  @param   {string|Array<string>} [opts.scope]   The fields of package.json to
 *                                                 read. Default: all four
 *                                                 dependency fields
 *  @returns {Array<string>}                       The names of the plugins that
 *                                                 were passed to Grunt
 *  @throws  {Error}                               If an option is invalid, or
 *                                                 package.json cannot be
 *                                                 loaded; no plugin is loaded
 *                                                 then. A `TypeError` if
 *                                                 `grunt` is `null` or
 *                                                 `undefined`
 */
module.exports = function loadPluginTasks( grunt, opts ) {
  const checked = options.toOptions( opts );
  const unknown = options.getUnknownOptions( opts ).map(( name ) => `'${ name }'` );
  if ( unknown.length > 0 ) {
       grunt.log.writeln( `Warning: load-grunt-plugin-tasks ignores options that it does not know: ${ unknown.join( ", " )}. Check their spelling.` );
  }
  const names   = plugins.findPlugins( grunt, plugins.loadPackage( process.cwd()), checked );
  names.forEach(( name ) => { grunt.loadNpmTasks( name ); });
  return names;
};
