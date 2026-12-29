/**
 *  src/test/lib/90.00.index.spec.js: load-grunt-plugin-tasks
 *
 *  Tests for the entry point of the package, lib/index.js, with the real Grunt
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
const grunt     = require( "grunt" );
const constants = require( "./00.00.constants" );

describe( "90.00.index.spec.js", function () {
  const loadPluginTasks = require( "../../lib/index" );

  /** Creates a project with one plugin that registers the task `name`, and returns its folder. */
  function createProject( name, devDependencies ) {
    constants.createFolder( `${ name }/node_modules/grunt-${ name }`,
                            { "package.json": `{ "name": "grunt-${ name }", "version": "1.0.0" }` });
    constants.createFolder( `${ name }/node_modules/grunt-${ name }/tasks`,
                            { "task.js": `module.exports = ( grunt ) => { grunt.registerTask( "${ name }", () => { }); };` });
    return constants.createFolder( name, { "package.json": JSON.stringify({ name, devDependencies })});
  }

  describe( "Testing exports of module 'index' (#1)", function () {
    it( "the module should be the function 'loadPluginTasks'", function () {
        expect( loadPluginTasks ).not.to.be( undefined  );
        expect( loadPluginTasks ).not.to.be( null       );
        expect( loadPluginTasks ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'loadPluginTasks' (#1)", function () {
    [ null, undefined ].forEach(( unset ) => {
      it( `should throw a TypeError if 'grunt' is ${ unset }`, function () {
          expect(() => { loadPluginTasks( unset ); }).to.throwException(( error ) => {
            expect( error ).to.be.a( TypeError );
          });
      });
      it( `should load all plugins if 'options' is ${ unset }`, function () {
          const task   = `plugin${ unset }`;
          const folder = createProject( task, { grunt: "*", [ `grunt-${ task }` ]: "*" });
          expect( grunt.task.exists( task )).to.be( false );
          expect( constants.runIn( folder, grunt, () => loadPluginTasks( grunt, unset ))).to.eql([ `grunt-${ task }` ]);
          expect( grunt.task.exists( task )).to.be( true  );
      });
    });
    it( "should not load a plugin that the options exclude", function () {
        const folder = createProject( "excluded", { "grunt-excluded": "*" });
        expect( constants.runIn( folder, grunt, () => loadPluginTasks( grunt, { scope: "dependencies" }))).to.eql([ ]);
        expect( grunt.task.exists( "excluded" )).to.be( false );
    });
    it( "should load the other plugins if one is not installed, and leave the message to Grunt", function () {
        const folder = createProject( "installed", { "grunt-notinstalled": "*", "grunt-installed": "*" });
        const before = grunt.fail.errorcount;
        expect( constants.runIn( folder, grunt, () => loadPluginTasks( grunt ))).to.eql([ "grunt-notinstalled", "grunt-installed" ]);
        expect( grunt.fail.errorcount ).to.be( before + 1 );
        expect( grunt.task.exists( "installed" )).to.be( true );
    });
    it( "should name all unknown options in one message, and ignore them (#9)", function () {
        const folder = createProject( "unknown", { "grunt-unknown": "*" });
        const before = [ grunt.fail.errorcount, grunt.fail.warncount ];
        let   names;
        const output = constants.outputOf( folder, grunt, () => {
          names = loadPluginTasks( grunt, { patterns: "!grunt-unknown", config: "../package.json" });
        });
        expect( output ).to.be( "Warning: load-grunt-plugin-tasks ignores options that it does not know: 'patterns', 'config'. Check their spelling.\n" );
        expect( names  ).to.eql([ "grunt-unknown" ]);
        expect( [ grunt.fail.errorcount, grunt.fail.warncount ]).to.eql( before );
    });
    it( "should print nothing if all options are known (#9)", function () {
        const folder = createProject( "known", { "grunt-known": "*" });
        expect( constants.outputOf( folder, grunt, () => {
          loadPluginTasks( grunt, { pattern: "grunt-*", scope: "devDependencies", config: undefined });
        })).to.be( "" );
    });
    it( "should load the plugins of the parent folder after 'grunt.file.setBase()' (#9)", function () {
        const folder = createProject( "parent", { "grunt-parent": "*" });
        constants.createFolder( "parent/tools" );
        expect( constants.runIn( `${ folder }/tools`, grunt, () => {
          grunt.file.setBase( ".." );
          const names = loadPluginTasks( grunt );
          grunt.file.setBase( "tools" );
          return names;
        })).to.eql([ "grunt-parent" ]);
        expect( grunt.task.exists( "parent" )).to.be( true );
    });
    it( "should load nothing if an option is invalid", function () {
        const folder = createProject( "invalid", { "grunt-invalid": "*" });
        expect(() => { constants.runIn( folder, grunt, () => loadPluginTasks( grunt, { scope: "all" })); })
              .to.throwException(( error ) => { expect( error ).to.be.a( TypeError ); });
        expect( grunt.task.exists( "invalid" )).to.be( false );
    });
    it( "should throw if the working directory has no package.json", function () {
        const folder = constants.createFolder( "nopackage" );
        expect(() => { constants.runIn( folder, grunt, () => loadPluginTasks( grunt )); }).to.throwException(( error ) => {
          expect( error.message ).to.contain( "Cannot load '" );
          expect( error.cause.code ).to.be( "ENOENT" );
        });
    });
  });
});
