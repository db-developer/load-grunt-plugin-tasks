/**
 *  src/test/lib/02.01.options.topattern.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for function toPattern of lib/options.js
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

describe( "02.01.options.topattern.spec.js - Testing function 'toPattern' of module 'lib/options.js' (#1)", function () {
  const { PATTERN, toPattern } = require( "../../lib/options" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should return the default if 'value' is ${ unset }`, function () {
        expect( toPattern( unset )).to.eql( PATTERN );
    });
    it( `should throw if an entry of the array is ${ unset }`, function () {
        expect(() => { toPattern([ unset ]); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
  });
  it( "should return a string as an array, and the entries of an array", function () {
      expect( toPattern( "grunt-a" )).to.eql([ "grunt-a" ]);
      expect( toPattern([ "grunt-*", "!grunt-a" ])).to.eql([ "grunt-*", "!grunt-a" ]);
      expect( toPattern([ ])).to.eql([ ]);
  });
  it( "should not return the array of the caller or the default itself", function () {
      const value = [ "grunt-a" ];
      expect( toPattern( value     )).not.to.be( value   );
      expect( toPattern( undefined )).not.to.be( PATTERN );
  });
  [ [ "", "''" ], [ 1, "1" ], [[ "grunt-a", "" ], "[ 'grunt-a', '' ]" ], [[[ "grunt-a" ]], "[ [ 'grunt-a' ] ]" ]].forEach(([ value, text ]) => {
    it( `should throw a TypeError for ${ text }`, function () {
        expect(() => { toPattern( value ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message )
                .to.be( `Invalid value for option 'pattern': expected a non-empty string or an array of them, got ${ text }` );
        });
    });
  });
});
