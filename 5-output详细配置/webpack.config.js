const { resolve } = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: {
    a: './src/a.js',
    b: './src/index.js',
  },

  output: {
    filename: '[name].js',
    library: {
      name: ['MyLibrary', '[name]'],
      type: 'commonjs',
    },
    clean: true,
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],

  mode: 'development',
}