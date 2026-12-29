/**
 *  src/test/lib/02.04.options.getunknownoptions.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for function getUnknownOptions of lib/options.js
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

describe( "02.04.options.getunknownoptions.spec.js - Testing function 'getUnknownOptions' of module 'lib/options.js' (#9)", function () {
  const { getUnknownOptions } = require( "../../lib/options" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should return an empty array if 'options' is ${ unset }`, function () {
        expect( getUnknownOptions( unset )).to.eql([ ]);
    });
    it( `should not return an unknown option that is ${ unset }`, function () {
        expect( getUnknownOptions({ config: unset })).to.eql([ ]);
    });
  });
  it( "should return an empty array if all options are known", function () {
      expect( getUnknownOptions({ pattern: "grunt-*", scope: "dependencies" })).to.eql([ ]);
      expect( getUnknownOptions({ })).to.eql([ ]);
  });
  it( "should return the names of all unknown options, also with a value like false", function () {
      expect( getUnknownOptions({ patterns: "grunt-*", scope: "dependencies", config: "../package.json", requireResolution: false }))
            .to.eql([ "patterns", "config", "requireResolution" ]);
  });
});
