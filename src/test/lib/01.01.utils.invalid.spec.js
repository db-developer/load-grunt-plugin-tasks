/**
 *  src/test/lib/01.01.utils.invalid.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for function invalid of lib/utils.js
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

describe( "01.01.utils.invalid.spec.js - Testing function 'invalid' of module 'lib/utils.js' (#1)", function () {
  const { invalid } = require( "../../lib/utils" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should name 'path' as ${ unset } if it is ${ unset }`, function () {
        expect( invalid( unset, "an object", 1 ).message )
              .to.be( `Invalid value for option '${ unset }': expected an object, got 1` );
    });
    it( `should name 'expected' as ${ unset } if it is ${ unset }`, function () {
        expect( invalid( "data", unset, 1 ).message )
              .to.be( `Invalid value for option 'data': expected ${ unset }, got 1` );
    });
    it( `should name 'value' as ${ unset } if it is ${ unset }`, function () {
        expect( invalid( "data", "an object", unset ).message )
              .to.be( `Invalid value for option 'data': expected an object, got ${ unset }` );
    });
  });
  it( "should return a TypeError, not throw it", function () {
      expect( invalid( "data", "an object", 1 )).to.be.a( TypeError );
  });
  it( "should show the value as util.inspect does", function () {
      expect( invalid( "pattern", "a non-empty string", "" ).message )
            .to.be( "Invalid value for option 'pattern': expected a non-empty string, got ''" );
  });
});
