/**
 *  src/test/lib/01.00.utils.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for the exports of lib/utils.js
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

describe( "01.00.utils.spec.js", function () {
  const utils = require( "../../lib/utils" );

  describe( "Testing exports of module 'utils' (#1)", function () {
    [ "invalid", "isPlainObject" ].forEach(( name ) => {
      it( `Function '${ name }' should exist`, function () {
          expect( utils[ name ]).not.to.be( undefined  );
          expect( utils[ name ]).not.to.be( null       );
          expect( utils[ name ]).to.be.a(   "function" );
      });
    });
  });
});
