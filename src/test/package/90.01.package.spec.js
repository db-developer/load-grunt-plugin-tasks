/**
 *  src/test/package/90.01.package.spec.js: load-grunt-plugin-tasks
 *
 *  Test of the packed package: 'grunt test_package' packs build/ into dist/
 *  and installs the tgz twice into an empty project below
 *  src/test/tmp/package/: with the current ("current") and with the lowest
 *  supported ("lowest") version of the peer dependency grunt. This test runs
 *  the examples of the README there through Grunt. It does not run with
 *  'grunt test'.
 *
 *  Covers:
 *  - the installed package: only lib/index.js, without dependencies
 *  - the peer dependency: resolved inside the empty project, in the version of
 *    the stage
 *  - the README examples: Gruntfile.js, Gruntfile.options.js and
 *    tools/Gruntfile.js, a Gruntfile in a subfolder
 *  - unknown options, which are named and ignored
 *  - a plugin that is not installed, with the message of Grunt
 *
 *//*
 *  Issues:
 *  - #1 feat: load the grunt plugins listed in package.json
 *  - #9 feat: name unknown options in a message
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const fs                         = require( "node:fs"            );
const path                       = require( "node:path"          );
const { spawnSync }              = require( "node:child_process" );
const expect                     = require( "expect.js"          );
const { name, peerDependencies } = require( "../../../package.json" );

/** The directory of the empty projects, one per stage. */
const PACKAGEDIR  = path.resolve( __dirname, "../tmp/package" );

/** The files of the empty project. */
const TEMPLATEDIR = path.resolve( __dirname, "../templates/package" );

/** Returns the version of a package below a node_modules directory. */
function versionOf( modules, pkg ) {
  return JSON.parse( fs.readFileSync( path.join( modules, pkg, "package.json" ), "utf8" )).version;
}

/** The expected version of Grunt per stage, as the task configuration call_npm installs it. */
const STAGES = {
  current: versionOf( path.resolve( __dirname, "../../../node_modules" ), "grunt" ),
  lowest:  peerDependencies.grunt.replace( /^>=/, "" )
};

/** Runs the default task of a Gruntfile in an empty project, and returns its exit code and its output. */
function runGrunt( cwd, ...args ) {
  const result = spawnSync( process.execPath, [ "run.js", ...args ], { cwd, encoding: "utf8" });
  return { status: result.status, output: `${ result.stdout }${ result.stderr }` };
}

for ( const [ stage, expected ] of Object.entries( STAGES )) {
  describe( `90.01.package.spec.js - Testing the packed package with the ${ stage } version of grunt (#1)`, function () {
    this.timeout( 60000 );

    const cwd      = path.join( PACKAGEDIR, stage );
    const modules  = path.join( cwd, "node_modules" );
    const manifest = path.join( cwd, "package.json" );

    before( function () { fs.cpSync( TEMPLATEDIR, cwd, { recursive: true }); });

    it( "Package should be installed with lib/index.js only, without dependencies", function () {
        expect( fs.readdirSync( path.join( modules, name, "lib" ))).to.eql([ "index.js" ]);
        const pkg = JSON.parse( fs.readFileSync( path.join( modules, name, "package.json" ), "utf8" ));
        expect( pkg.main ).to.be( "lib/index.js" );
        expect( pkg      ).not.to.have.key( "dependencies" );
    });
    it( `'grunt' should resolve inside the empty project, in version ${ expected }`, function () {
        const file = require.resolve( "grunt", { paths: [ path.join( modules, name )]});
        expect( file.startsWith( path.join( modules, "grunt" ) + path.sep )).to.be( true );
        expect( versionOf( modules, "grunt" )).to.be( expected );
    });
    it( "The first example of the README should load all plugins (#1)", function () {
        // the task clean has to remove this file, the task copy has to write README.md
        fs.mkdirSync( path.join( cwd, "build" ), { recursive: true });
        fs.writeFileSync( path.join( cwd, "build", "old.txt" ), "old" );
        const result = runGrunt( cwd );
        expect( result.output ).to.contain( "Done." );
        expect( result.status ).to.be( 0 );
        expect( fs.readdirSync( path.join( cwd, "build" ))).to.eql([ "README.md" ]);
    });
    it( "The second example of the README should load only the selected plugin (#1)", function () {
        const result = runGrunt( cwd, "--gruntfile", "Gruntfile.options.js" );
        expect( result.output ).to.contain( "loaded: grunt-contrib-clean\n" );
        expect( result.status ).to.be( 0 );
    });
    it( "The example of the README for a Gruntfile in a subfolder should load the plugins of the project (#9)", function () {
        const result = runGrunt( cwd, "--gruntfile", "tools/Gruntfile.js" );
        expect( result.output ).to.contain( "Done." );
        expect( result.status ).to.be( 0 );
        // the paths of the tasks are relative to the subfolder again
        expect( fs.readdirSync( path.join( cwd, "tools", "build" ))).to.eql([ "Gruntfile.js" ]);
    });
    it( "Unknown options should be named and ignored (#9)", function () {
        const result = runGrunt( cwd, "--gruntfile", "Gruntfile.unknown.js" );
        expect( result.output ).to.contain( "options that it does not know: 'patterns', 'config'." );
        expect( result.output ).to.contain( "loaded: grunt-contrib-clean, grunt-contrib-copy\n" );
        expect( result.status ).to.be( 0 );
    });
    it( "A plugin that is not installed should be named by Grunt, and the others loaded (#1)", function () {
        const original = fs.readFileSync( manifest, "utf8" );
        fs.writeFileSync( manifest, original.replace( "\"grunt-contrib-clean\"", "\"grunt-missing\": \"*\", $&" ));
        const result = runGrunt( cwd );
        fs.writeFileSync( manifest, original );
        expect( result.output ).to.contain( "Local Npm module \"grunt-missing\" not found. Is it installed?" );
        expect( result.output ).to.contain( "Running \"copy:build\" (copy) task" );
    });
  });
}
