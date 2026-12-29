/**
 *  src/test/lib/03.01.plugins.loadpackage.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for function loadPackage of lib/plugins.js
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
const constants = require( "./00.00.constants" );

describe( "03.01.plugins.loadpackage.spec.js - Testing function 'loadPackage' of module 'lib/plugins.js' (#1)", function () {
  const { loadPackage } = require( "../../lib/plugins" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should throw a TypeError if 'folder' is ${ unset }`, function () {
        expect(() => { loadPackage( unset ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
  });
  it( "should return the content of package.json", function () {
      const content = loadPackage( constants.PROJECT );
      expect( content.name ).to.be( "project" );
      expect( content.optionalDependencies ).to.eql({ "grunt-delta": "*", "not-grunt-epsilon": "*" });
  });
  it( "should ignore a byte order mark at the start of package.json, as npm does", function () {
      const folder = constants.createFolder( "packagebom", { "package.json": "\uFEFF{ \"name\": \"bom\" }" });
      expect( loadPackage( folder )).to.eql({ name: "bom" });
  });
  [
    [ "is missing",      { },                              "Error: ENOENT",                              Error       ],
    [ "is broken",       { "package.json": "{ \"name\": " }, "SyntaxError: ",                            SyntaxError ],
    [ "holds no object", { "package.json": "[ ]"          }, "TypeError: expected an object, got []",    TypeError   ],
    [ "holds null",      { "package.json": "null"         }, "TypeError: expected an object, got null",  TypeError   ]
  ].forEach(([ title, files, message, type ], index ) => {
    it( `should throw if package.json ${ title }, name the file and keep the original error in 'cause'`, function () {
        const folder = constants.createFolder( `package${ index }`, files );
        expect(() => { loadPackage( folder ); }).to.throwException(( error ) => {
          expect( error.message ).to.contain( `Cannot load '${ folder }` );
          expect( error.message ).to.contain( `package.json': ${ message }` );
          expect( error.cause   ).to.be.a( type );
        });
    });
  });
});
