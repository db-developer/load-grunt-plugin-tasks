/**
 *  src/lib/options.js: load-grunt-plugin-tasks
 *
 *  Checks the options of the package and sets their defaults.
 *
 *  @module load-grunt-plugin-tasks/options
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

const utils     = require( "./utils" );

/**
 *  The default of the option `pattern`: the usual names of Grunt plugins, also
 *  below an npm scope.
 *
 *  @constant module:load-grunt-plugin-tasks/options.PATTERN
 *  @type {Array<string>}
 */
module.exports.PATTERN = [ "grunt-*", "@*/grunt-*" ];

/**
 *  The default of the option `scope`, and its valid values: the fields of
 *  package.json that list dependencies.
 *
 *  @constant module:load-grunt-plugin-tasks/options.SCOPE
 *  @type {Array<string>}
 */
module.exports.SCOPE = [ "dependencies", "devDependencies", "peerDependencies", "optionalDependencies" ];

/**
 *  Returns the patterns for the names of the plugins.
 *
 *  @function module:load-grunt-plugin-tasks/options.toPattern
 *  @param   {string|Array<string>} [value] The value of the option `pattern`
 *  @returns {Array<string>}                The patterns; `PATTERN` if `value` is
 *                                          `null` or `undefined`
 *  @throws  {TypeError}                    If `value` is set, but neither a
 *                                          non-empty string nor an array of them
 */
module.exports.toPattern = function toPattern( value ) {
  const list = [ value ?? module.exports.PATTERN ].flat();
  if ( ! list.every(( entry ) => ( typeof entry === "string" ) && ( entry !== "" ))) {
        throw utils.invalid( "pattern", "a non-empty string or an array of them", value );
  }
  return list;
};

/**
 *  Returns the fields of package.json that are read.
 *
 *  @function module:load-grunt-plugin-tasks/options.toScope
 *  @param   {string|Array<string>} [value] The value of the option `scope`
 *  @returns {Array<string>}                The names of the fields; `SCOPE` if
 *                                          `value` is `null` or `undefined`
 *  @throws  {TypeError}                    If `value` is set, but neither one of
 *                                          the names in `SCOPE` nor an array of
 *                                          them
 */
module.exports.toScope = function toScope( value ) {
  const list = [ value ?? module.exports.SCOPE ].flat();
  if ( ! list.every(( entry ) => module.exports.SCOPE.includes( entry ))) {
        const names = module.exports.SCOPE.map(( name ) => `'${ name }'` ).join( ", " );
        throw utils.invalid( "scope", `one of ${ names }, or an array of them`, value );
  }
  return list;
};

/**
 *  Returns the names of the options that the package does not know, e.g.
 *  because of a typing error (#9). An option that is not set (`undefined`,
 *  `null`) is left out.
 *
 *  @function module:load-grunt-plugin-tasks/options.getUnknownOptions
 *  @param   {Object}        [options] The options of the caller
 *  @returns {Array<string>}           The names; empty if `options` is `null` or
 *                                     `undefined`
 */
module.exports.getUnknownOptions = function getUnknownOptions( options ) {
  return Object.entries( options ?? { })
               .filter(([ name, value ]) => ! [ "pattern", "scope" ].includes( name ) && ( value ?? null ) !== null )
               .map((   [ name ]        ) => name );
};

/**
 *  Returns the checked options with their defaults. Unknown options are left
 *  out, see `getUnknownOptions`.
 *
 *  @function module:load-grunt-plugin-tasks/options.toOptions
 *  @param   {Object}               [options]         The options of the caller
 *  @param   {string|Array<string>} [options.pattern] See `toPattern`
 *  @param   {string|Array<string>} [options.scope]   See `toScope`
 *  @returns {{pattern: Array<string>, scope: Array<string>}} The patterns and
 *                                                    the fields of package.json
 *  @throws  {TypeError}                              If `options` or one of its
 *                                                    values is set, but invalid
 */
module.exports.toOptions = function toOptions( options ) {
  const object = options ?? { };
  if ( ! utils.isPlainObject( object )) { throw utils.invalid( "options", "an object", options ); }
  return { pattern: module.exports.toPattern( object.pattern ), scope: module.exports.toScope( object.scope )};
};
