/**
 *  src/test/lib/03.02.plugins.findplugins.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for function findPlugins of lib/plugins.js, with the pattern matching
 *  of the real Grunt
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
const expect    = require( "expect.js" );
const grunt     = require( "grunt" );
const constants = require( "./00.00.constants" );

describe( "03.02.plugins.findplugins.spec.js - Testing function 'findPlugins' of module 'lib/plugins.js' (#1)", function () {
  const { findPlugins, loadPackage } = require( "../../lib/plugins" );
  const { toOptions }                = require( "../../lib/options" );
  const pkg                          = loadPackage( constants.PROJECT );
  const all                          = [ "grunt-alpha", "grunt-beta", "grunt-delta", "@scope/grunt-gamma" ];

  [ null, undefined ].forEach(( unset ) => {
    it( `should throw a TypeError if 'grunt' is ${ unset }`, function () {
        expect(() => { findPlugins( unset, pkg, toOptions()); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
    it( `should throw a TypeError if 'pkg' is ${ unset }`, function () {
        expect(() => { findPlugins( grunt, unset, toOptions()); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
    it( `should throw a TypeError if 'options' is ${ unset }`, function () {
        expect(() => { findPlugins( grunt, pkg, unset ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
    it( `should count a field of package.json as empty if it is ${ unset }`, function () {
        expect( findPlugins( grunt, { dependencies: unset, devDependencies: { "grunt-a": "*" }}, toOptions()))
              .to.eql([ "grunt-a" ]);
    });
  });
  it( "should find the plugins of all fields, each one once, without Grunt, its command line and other packages", function () {
      expect( findPlugins( grunt, pkg, toOptions())).to.eql( all );
  });
  it( "should return an empty array if package.json lists nothing", function () {
      expect( findPlugins( grunt, { }, toOptions())).to.eql([ ]);
  });
  [
    [ "a name",                       { pattern: "grunt-beta"                          }, [ "grunt-beta" ]                              ],
    [ "an unusual name",              { pattern: [ "grunt-beta", "other" ]             }, [ "grunt-beta", "other" ]                     ],
    [ "an excluded name",             { pattern: [ "grunt-*", "!grunt-beta" ]          }, [ "grunt-alpha", "grunt-delta" ]              ],
    [ "only an excluded name",        { pattern: "!grunt-beta"                         }, [ ]                                           ],
    [ "no pattern",                   { pattern: [ ]                                   }, [ ]                                           ],
    [ "a pattern that matches Grunt", { pattern: "grunt*"                              }, [ "grunt-alpha", "grunt-beta", "grunt-delta" ]],
    [ "alternatives in braces",       { pattern: "grunt-{alpha,delta}"                 }, [ "grunt-alpha", "grunt-delta" ]              ],
    [ "a single character",           { pattern: "grunt-?eta"                          }, [ "grunt-beta" ]                              ],
    [ "two stars across the scope",   { pattern: "**/grunt-*"                          }, [ "grunt-alpha", "grunt-beta", "@scope/grunt-gamma", "grunt-delta" ]],
    [ "one field",                    { scope: "devDependencies"                       }, [ "grunt-beta", "@scope/grunt-gamma" ]        ],
    [ "two fields",                   { scope: [ "dependencies", "optionalDependencies" ]}, [ "grunt-alpha", "grunt-delta" ]            ],
    [ "a pattern and a field",        { pattern: "grunt-*", scope: "peerDependencies"  }, [ "grunt-alpha" ]                             ]
  ].forEach(([ title, options, expected ]) => {
    it( `should respect ${ title }`, function () {
        expect( findPlugins( grunt, pkg, toOptions( options ))).to.eql( expected );
    });
  });
});
