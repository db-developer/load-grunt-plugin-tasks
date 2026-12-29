/**
 *  src/test/lib/02.03.options.tooptions.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for function toOptions of lib/options.js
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

describe( "02.03.options.tooptions.spec.js - Testing function 'toOptions' of module 'lib/options.js' (#1)", function () {
  const { PATTERN, SCOPE, toOptions } = require( "../../lib/options" );
  const defaults                      = { pattern: PATTERN, scope: SCOPE };

  [ null, undefined ].forEach(( unset ) => {
    it( `should return the defaults if 'options' is ${ unset }`, function () {
        expect( toOptions( unset )).to.eql( defaults );
    });
    it( `should return the defaults if all options are ${ unset }`, function () {
        expect( toOptions({ pattern: unset, scope: unset })).to.eql( defaults );
    });
  });
  it( "should accept an object without a prototype", function () {
      expect( toOptions( Object.assign( Object.create( null ), { pattern: "grunt-a" })))
            .to.eql({ pattern: [ "grunt-a" ], scope: SCOPE });
  });
  it( "should return the values that are set, and ignore unknown options", function () {
      expect( toOptions({ pattern: "grunt-a", scope: "dependencies", config: "../package.json" }))
            .to.eql({ pattern: [ "grunt-a" ], scope: [ "dependencies" ]});
  });
  [
    [ "text",           "Invalid value for option 'options': expected an object, got 'text'" ],
    [ [ ],              "Invalid value for option 'options': expected an object, got []"     ],
    [ { pattern: 1 },   "Invalid value for option 'pattern': "                               ],
    [ { scope: "all" }, "Invalid value for option 'scope': "                                 ]
  ].forEach(([ options, message ]) => {
    it( `should throw: ${ message }`, function () {
        expect(() => { toOptions( options ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.contain( message );
        });
    });
  });
});
