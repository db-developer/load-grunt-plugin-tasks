/**
 *  src/test/lib/02.02.options.toscope.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for function toScope of lib/options.js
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

describe( "02.02.options.toscope.spec.js - Testing function 'toScope' of module 'lib/options.js' (#1)", function () {
  const { SCOPE, toScope } = require( "../../lib/options" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should return the default if 'value' is ${ unset }`, function () {
        expect( toScope( unset )).to.eql( SCOPE );
    });
    it( `should throw if an entry of the array is ${ unset }`, function () {
        expect(() => { toScope([ unset ]); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
  });
  SCOPE.forEach(( name ) => {
    it( `should return '${ name }' as an array`, function () {
        expect( toScope( name )).to.eql([ name ]);
    });
  });
  it( "should return the entries of an array", function () {
      expect( toScope([ "devDependencies", "dependencies" ])).to.eql([ "devDependencies", "dependencies" ]);
  });
  [ [ "", "''" ], [ 1, "1" ], [ "scripts", "'scripts'" ], [[ "dependencies", "devdependencies" ], "[ 'dependencies', 'devdependencies' ]" ]]
  .forEach(([ value, text ]) => {
    it( `should throw a TypeError that names the valid values for ${ text }`, function () {
        expect(() => { toScope( value ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.be( "Invalid value for option 'scope': expected one of 'dependencies', 'devDependencies', " +
                                         `'peerDependencies', 'optionalDependencies', or an array of them, got ${ text }` );
        });
    });
  });
});
