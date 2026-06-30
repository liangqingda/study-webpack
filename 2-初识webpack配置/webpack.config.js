/**
 * webpack默认打包配置文件
 */
const HtmlWebpackPlugin = require('html-webpack-plugin');

const { resolve } = require('path');

module.exports = {
  mode: 'development',

  entry: {
    main: {
      import: './src/main.js',
      publicPath: 'www.baidu.com',
    },
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ]
};
