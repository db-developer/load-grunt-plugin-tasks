
<br><a name="module_load-grunt-plugin-tasks/plugins"></a>

## load-grunt-plugin-tasks/plugins
> src/lib/plugins.js: load-grunt-plugin-tasks
> 
>  Reads package.json and finds the Grunt plugins that it lists.


* [load-grunt-plugin-tasks/plugins](#module_load-grunt-plugin-tasks/plugins)
    * [.NOPLUGINS](#module_load-grunt-plugin-tasks/plugins.NOPLUGINS) : <code>Array.&lt;string&gt;</code>
    * [.loadPackage(folder)](#module_load-grunt-plugin-tasks/plugins.loadPackage) ⇒ <code>Object</code>
    * [.findPlugins(grunt, pkg, options)](#module_load-grunt-plugin-tasks/plugins.findPlugins) ⇒ <code>Array.&lt;string&gt;</code>


<br><a name="module_load-grunt-plugin-tasks/plugins.NOPLUGINS"></a>

### load-grunt-plugin-tasks/plugins.NOPLUGINS : <code>Array.&lt;string&gt;</code>
> The patterns that exclude Grunt itself and its command line; both are no
>  plugins, but can match the patterns of the caller.


<br><a name="module_load-grunt-plugin-tasks/plugins.loadPackage"></a>

### load-grunt-plugin-tasks/plugins.loadPackage(folder) ⇒ <code>Object</code>
> Returns the content of package.json. A byte order mark at its start is
>  ignored, as npm does.

**Returns**: <code>Object</code> - The content  
**Throws**:

- <code>Error</code> If package.json does not exist, cannot be read or
                          holds no object; `cause` holds the original error.
                          A `TypeError` if `folder` is `null` or `undefined`


| Param | Type | Description |
| --- | --- | --- |
| folder | <code>string</code> | The absolute path of the folder with package.json |


<br><a name="module_load-grunt-plugin-tasks/plugins.findPlugins"></a>

### load-grunt-plugin-tasks/plugins.findPlugins(grunt, pkg, options) ⇒ <code>Array.&lt;string&gt;</code>
> Returns the names of the plugins that package.json lists. Grunt matches
>  the patterns (`grunt.file.match`), so the package needs no library for it.

**Returns**: <code>Array.&lt;string&gt;</code> - The names, each one once; empty if
                                          none matches  
**Throws**:

- <code>TypeError</code> If a parameter is `null` or
                                          `undefined`


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime instance |
| pkg | <code>Object</code> | The content of package.json; missing                                           fields count as empty |
| options | <code>Object</code> | The checked options, see                                           [toOptions](options.md#module_load-grunt-plugin-tasks/options.toOptions) |
| options.pattern | <code>Array.&lt;string&gt;</code> | The patterns, applied in their order |
| options.scope | <code>Array.&lt;string&gt;</code> | The fields of package.json |


<!-- markdownlint-disable-file -->
