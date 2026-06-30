const { resolve } = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',

  output: {
    clean: true,
  },

  plugins: [
    new HtmlWebpackPlugin(),
    new webpack.ProvidePlugin({
      '_': 'lodash',
    }),
  ],
};
