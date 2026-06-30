# Shimming 预置依赖

> *webpack compiler* 能够识别遵循 *es6* 模块语法、*CommonJS* 或 *AMD* 规范编写的模块。然而，一些第三方库可能会引用一些全局依赖（比如 *jQuery* 的 *$*）。这些 *broken modules（不符合规范的模块）* 就是 *shimming（预置依赖）* 发挥作用的地方。

**示例将 lodash 添加全局变量 _**

*src/index.js*

```javascript
console.log(_.join);
```

*webpack.config.js*

> 可以使用插件 *webpack.ProvidePlugin* 为 *shimming* 一个全局变量 。如果 *webpack* 看到模块中使用了这个变量，将会在该模块的最终 *bundle* 中引入这个变量值的源码。

```javascript
const { resolve } = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',

  plugins: [
    new HtmlWebpackPlugin(),
    new webpack.ProvidePlugin({
      '_': 'lodash',
    }),
  ],
};

```

**示例将 lodash 内导出的某个方法添加为全局方法**

*src/index.js*

```javascript
console.log(join);
```

*webpack.config.js*

> 还可以使用 *webpack.ProvidePlugin* 插件暴露出某个模块的单个导出。语法： *[ module, child, child, ... ]*

```javascript
const { resolve } = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',

  plugins: [
    new HtmlWebpackPlugin(),
    new webpack.ProvidePlugin({
      'join': ['lodash', 'join'],
    }),
  ],
};
```



