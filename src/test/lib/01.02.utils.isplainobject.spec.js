/**
 *  src/test/lib/01.02.utils.isplainobject.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for function isPlainObject of lib/utils.js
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

describe( "01.02.utils.isplainobject.spec.js - Testing function 'isPlainObject' of module 'lib/utils.js' (#1)", function () {
  const { isPlainObject } = require( "../../lib/utils" );

  [ null, undefined, "", "text", 0, true, [ ], () => { }, new Date( 0 ), Promise.resolve({ }) ].forEach(( value ) => {
    it( `should return false for ${ Object.prototype.toString.call( value )} ${ String( value )}`, function () {
        expect( isPlainObject( value )).to.be( false );
    });
  });
  [ { }, { a: 1 }, JSON.parse( "{}" ) ].forEach(( value ) => {
    it( `should return true for ${ JSON.stringify( value )}`, function () {
        expect( isPlainObject( value )).to.be( true );
    });
  });
});
