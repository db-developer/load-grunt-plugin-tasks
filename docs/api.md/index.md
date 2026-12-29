
<br><a name="module_load-grunt-plugin-tasks"></a>

## load-grunt-plugin-tasks
> src/lib/index.js: load-grunt-plugin-tasks
> 
>  The entry point of the package. It offers the public interface: the
>  module is the function `loadPluginTasks`.


<br><a name="exp_module_load-grunt-plugin-tasks--module.exports"></a>

### module.exports(grunt, [opts]) ⇒ <code>Array.&lt;string&gt;</code> ⏏
> Loads the tasks of the Grunt plugins that package.json of the working
>  directory lists, each with `grunt.loadNpmTasks`. A plugin that is listed
>  but not installed does not stop the call: Grunt reports it. Options that the
>  package does not know are ignored; one message names all of them (#9).

**Alias:** `module:load-grunt-plugin-tasks`

**Returns**: <code>Array.&lt;string&gt;</code> - The names of the plugins that
                                                were passed to Grunt  
**Throws**:

- <code>Error</code> If an option is invalid, or
                                                package.json cannot be
                                                loaded; no plugin is loaded
                                                then. A `TypeError` if
                                                `grunt` is `null` or
                                                `undefined`


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime instance |
| [opts] | <code>Object</code> | The options |
| [opts.pattern] | <code>string</code>, <code>Array.&lt;string&gt;</code> | The patterns for the names of                                                 the plugins; a pattern that                                                 starts with `!` excludes                                                 names. Default: `grunt-*`,                                                 also below an npm scope |
| [opts.scope] | <code>string</code>, <code>Array.&lt;string&gt;</code> | The fields of package.json to                                                 read. Default: all four                                                 dependency fields |


<!-- markdownlint-disable-file -->
