const { resolve } = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',

  output: {
    path: resolve(__dirname, 'bundle'),
    filename: 'index.js',
    // library: {
    //   name: 'webpackNumbers',
    //   type: 'umd',
    // },
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
