/**
 *  src/test/lib/02.00.options.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for the exports of lib/options.js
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

describe( "02.00.options.spec.js", function () {
  const options = require( "../../lib/options" );

  describe( "Testing exports of module 'options' (#1)", function () {
    [ "getUnknownOptions", "toOptions", "toPattern", "toScope" ].forEach(( name ) => {
      it( `Function '${ name }' should exist`, function () {
          expect( options[ name ]).not.to.be( undefined  );
          expect( options[ name ]).not.to.be( null       );
          expect( options[ name ]).to.be.a(   "function" );
      });
    });
    it( "Constant 'PATTERN' should hold the usual names of plugins", function () {
        expect( options.PATTERN ).to.eql([ "grunt-*", "@*/grunt-*" ]);
    });
    it( "Constant 'SCOPE' should hold the dependency fields of package.json", function () {
        expect( options.SCOPE ).to.eql([ "dependencies", "devDependencies", "peerDependencies", "optionalDependencies" ]);
    });
  });
});
