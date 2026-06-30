# 介绍

> 该插件会生成一个 *html5* 文件，在body中使用 *script* 标签引入所有通过 *webpack* 生成的资源；只需将插件添加到 *webpack* 配置中即可，如下：

**webpack.config.js**

```javascript
const { resolve } = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  output: {
    path: resolve(__dirname, './bundle'),
    filename: 'main.js',
  },

  mode: 'development',

  devServer: {
    hot: true,
    port: 3000,
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ]
}

```

> 将会在 *./bundle* 下生成 *main.js* 和 *index.html*，生成的 *html* 文件内容如下：

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>Webpack App</title>
  <meta name="viewport" content="width=device-width, initial-scale=1"></head>
  <body>
  <script src="main.js"></script></body>
</html>
```

> 如果在 *webpack* 的输出中有任何 *CSS* 资源，（例如，使用 *mini-css-extract-plugin* 提取的 *css*），那么这些资源将包含在 *html* 头中的 *link* 标签中



# 选项

### title

> 用于生成 *html* 文档的标题，默认值为”Webpack App“

> 并不会替换指定模板文件中的title元素的内容，除非模板文件使用了模板引擎语法获取该配置项值*<%= htmlWebpackPlugin.options.title %>*



### filename

> 指定生成的 *html* 文件名，默认为 *index.html*，存放在输出目录根目录下

> 如下，打包后将会在 *bundle/assets* 下生成一个 *html* 文件，并且标题为 *htlm-webpack-plugin*

```javascript
const { resolve } = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  output: {
    path: resolve(__dirname, './bundle'),
    filename: 'main.js',
  },

  mode: 'development',

  plugins: [
    new HtmlWebpackPlugin({
      title: 'htlm-webpack-plugin',
      filename: 'assets/main.html',
    }),
  ]
}

```



### template

> 指定生成的 *html* 文件使用的模板路径

> 模板类型可以是 *html*、*ejs* 等

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><%= htmlWebpackPlugin.options.title %></title>
</head>
<body>
  
</body>
</html>
```



### chunks

> 指定允许注入到模板中的一些 *chunk*，不配置时默认会将 *entry* 中的所有 *chunk* 注入到模板中

> 配置多个页面时，每个页面注入的 *chunk* 应该是不同的，所以可以通过该选项为不同页面注入不同的 *chunk*

> 如下，*webpack* 会产生六个文件，分别是：*main1.js*、*main1.css*、*main2.js*、*main2.css*、*main1.html*、*main2.html*，并在 *main1.html* 内引入 *main1.js* 和 *main1.css*，在 *main2.html* 内引入 *main2.js* 和 *main2.css*

**webpack.config.js**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  mode: 'development',

  entry: {
    main1: ['./src/a.js', './src/a.css'],
    main2: ['./src/b.js', './src/b.css'],
  },

  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
        ],
      }
    ],
  },

  plugins: [
    new MiniCssExtractPlugin({
      filename: '[name].css',
    }),
    new HtmlWebpackPlugin({
      template: './index.html',
      filename: 'main1.html',
      chunks: ['main1'],
    }),
    new HtmlWebpackPlugin({
      template: './index.html',
      filename: 'main2.html',
      chunks: ['main2'],
    }),
  ],
};


```



### excludeChunks

> 与 *chunks* 功能相反，排除一些 *chunk*，用来配置不允许注入的 *chunk*



### inject

> 配置像模板中注入的js位置

> 有效值：true|body|head|false，默认值为 *true*

> true/ body，所有 *javascript* 资源注入到 *body* 元素底部

> *head*，所有 *javascript* 资源注入到 *head* 中

> 不注入生成的 *chunk*，几乎不会用到

