/**
 *  src/test/lib/03.00.plugins.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for the exports of lib/plugins.js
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

describe( "03.00.plugins.spec.js", function () {
  const plugins = require( "../../lib/plugins" );

  describe( "Testing exports of module 'plugins' (#1)", function () {
    [ "findPlugins", "loadPackage" ].forEach(( name ) => {
      it( `Function '${ name }' should exist`, function () {
          expect( plugins[ name ]).not.to.be( undefined  );
          expect( plugins[ name ]).not.to.be( null       );
          expect( plugins[ name ]).to.be.a(   "function" );
      });
    });
    it( "Constant 'NOPLUGINS' should exclude Grunt and its command line", function () {
        expect( plugins.NOPLUGINS ).to.eql([ "!grunt", "!grunt-cli" ]);
    });
  });
});
