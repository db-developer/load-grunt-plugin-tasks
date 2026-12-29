
<br><a name="module_load-grunt-plugin-tasks/options"></a>

## load-grunt-plugin-tasks/options
> src/lib/options.js: load-grunt-plugin-tasks
> 
>  Checks the options of the package and sets their defaults.


* [load-grunt-plugin-tasks/options](#module_load-grunt-plugin-tasks/options)
    * [.PATTERN](#module_load-grunt-plugin-tasks/options.PATTERN) : <code>Array.&lt;string&gt;</code>
    * [.SCOPE](#module_load-grunt-plugin-tasks/options.SCOPE) : <code>Array.&lt;string&gt;</code>
    * [.toPattern([value])](#module_load-grunt-plugin-tasks/options.toPattern) ⇒ <code>Array.&lt;string&gt;</code>
    * [.toScope([value])](#module_load-grunt-plugin-tasks/options.toScope) ⇒ <code>Array.&lt;string&gt;</code>
    * [.getUnknownOptions([options])](#module_load-grunt-plugin-tasks/options.getUnknownOptions) ⇒ <code>Array.&lt;string&gt;</code>
    * [.toOptions([options])](#module_load-grunt-plugin-tasks/options.toOptions) ⇒ <code>Object</code>


<br><a name="module_load-grunt-plugin-tasks/options.PATTERN"></a>

### load-grunt-plugin-tasks/options.PATTERN : <code>Array.&lt;string&gt;</code>
> The default of the option `pattern`: the usual names of Grunt plugins, also
>  below an npm scope.


<br><a name="module_load-grunt-plugin-tasks/options.SCOPE"></a>

### load-grunt-plugin-tasks/options.SCOPE : <code>Array.&lt;string&gt;</code>
> The default of the option `scope`, and its valid values: the fields of
>  package.json that list dependencies.


<br><a name="module_load-grunt-plugin-tasks/options.toPattern"></a>

### load-grunt-plugin-tasks/options.toPattern([value]) ⇒ <code>Array.&lt;string&gt;</code>
> Returns the patterns for the names of the plugins.

**Returns**: <code>Array.&lt;string&gt;</code> - The patterns; `PATTERN` if `value` is
                                         `null` or `undefined`  
**Throws**:

- <code>TypeError</code> If `value` is set, but neither a
                                         non-empty string nor an array of them


| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>string</code>, <code>Array.&lt;string&gt;</code> | The value of the option `pattern` |


<br><a name="module_load-grunt-plugin-tasks/options.toScope"></a>

### load-grunt-plugin-tasks/options.toScope([value]) ⇒ <code>Array.&lt;string&gt;</code>
> Returns the fields of package.json that are read.

**Returns**: <code>Array.&lt;string&gt;</code> - The names of the fields; `SCOPE` if
                                         `value` is `null` or `undefined`  
**Throws**:

- <code>TypeError</code> If `value` is set, but neither one of
                                         the names in `SCOPE` nor an array of
                                         them


| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>string</code>, <code>Array.&lt;string&gt;</code> | The value of the option `scope` |


<br><a name="module_load-grunt-plugin-tasks/options.getUnknownOptions"></a>

### load-grunt-plugin-tasks/options.getUnknownOptions([options]) ⇒ <code>Array.&lt;string&gt;</code>
> Returns the names of the options that the package does not know, e.g.
>  because of a typing error (#9). An option that is not set (`undefined`,
>  `null`) is left out.

**Returns**: <code>Array.&lt;string&gt;</code> - The names; empty if `options` is `null` or
                                    `undefined`  

| Param | Type | Description |
| --- | --- | --- |
| [options] | <code>Object</code> | The options of the caller |


<br><a name="module_load-grunt-plugin-tasks/options.toOptions"></a>

### load-grunt-plugin-tasks/options.toOptions([options]) ⇒ <code>Object</code>
> Returns the checked options with their defaults. Unknown options are left
>  out, see `getUnknownOptions`.

**Returns**: <code>Object</code> - The patterns and
                                                   the fields of package.json  
**Throws**:

- <code>TypeError</code> If `options` or one of its
                                                   values is set, but invalid


| Param | Type | Description |
| --- | --- | --- |
| [options] | <code>Object</code> | The options of the caller |
| [options.pattern] | <code>string</code>, <code>Array.&lt;string&gt;</code> | See `toPattern` |
| [options.scope] | <code>string</code>, <code>Array.&lt;string&gt;</code> | See `toScope` |


<!-- markdownlint-disable-file -->
