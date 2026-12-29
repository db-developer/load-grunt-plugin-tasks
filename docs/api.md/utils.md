
<br><a name="module_load-grunt-plugin-tasks/utils"></a>

## load-grunt-plugin-tasks/utils
> src/lib/utils.js: load-grunt-plugin-tasks
> 
>  Helper functions of the modules options and plugins: the check for a plain
>  object and the error for an invalid option value.


* [load-grunt-plugin-tasks/utils](#module_load-grunt-plugin-tasks/utils)
    * [.invalid(path, expected, value)](#module_load-grunt-plugin-tasks/utils.invalid) ⇒ <code>TypeError</code>
    * [.isPlainObject(value)](#module_load-grunt-plugin-tasks/utils.isPlainObject) ⇒ <code>boolean</code>


<br><a name="module_load-grunt-plugin-tasks/utils.invalid"></a>

### load-grunt-plugin-tasks/utils.invalid(path, expected, value) ⇒ <code>TypeError</code>
> Returns the error for an invalid option value.

**Returns**: <code>TypeError</code> - The error with the message
                               `Invalid value for option '<path>': expected <expected>, got <value>`;
                               `value` is shown as `util.inspect` shows it,
                               `null` and `undefined` in `path` and
                               `expected` as text  

| Param | Type | Description |
| --- | --- | --- |
| path | <code>string</code> | The name of the option, e.g. `pattern` |
| expected | <code>string</code> | The valid values, e.g. `an object` |
| value | <code>\*</code> | The invalid value |


<br><a name="module_load-grunt-plugin-tasks/utils.isPlainObject"></a>

### load-grunt-plugin-tasks/utils.isPlainObject(value) ⇒ <code>boolean</code>
> Returns whether `value` is a plain object, e.g. an object literal, an
>  object from a JSON file or an object without a prototype.

**Returns**: <code>boolean</code> - `true` for a plain object; `false` for anything
                          else, also `null`, `undefined`, arrays, functions,
                          promises, instances of a class and ES modules  

| Param | Type | Description |
| --- | --- | --- |
| value | <code>\*</code> | The value to test |


<!-- markdownlint-disable-file -->
