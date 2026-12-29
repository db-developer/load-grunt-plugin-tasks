/**
 *  src/test/lib/00.01.initial.spec.js: load-grunt-plugin-tasks
 *
 *  Initial tests - to be run in advance to any other test.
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

// use nodes default assertions
const assert    = require( "node:assert" );
const pkg       = require( "../../../package.json" );

describe( "00.01.initial.spec.js", function () {
  describe( "Testing for prerequisites.", function () {
    it( "Check for availability of assertion library 'expect.js'", function () {
        assert.doesNotThrow(() => {
           require( "expect.js" );
        }, undefined, "Missing assertion framework 'expect.js'" );
    });
    it( "Check for 'grunt'", function () {
        assert.doesNotThrow(() => {
           require( "grunt" );
        }, undefined, "Missing package 'grunt'" );
    });
  });
  describe( "Testing the dependencies in package.json (#1).", function () {
    it( "grunt is the only peer dependency, open upwards", function () {
        assert.deepStrictEqual( pkg.peerDependencies, { "grunt": ">=1.3.0" });
    });
    it( "the package has no dependencies", function () {
        assert.strictEqual( pkg.dependencies, undefined );
    });
  });
});
