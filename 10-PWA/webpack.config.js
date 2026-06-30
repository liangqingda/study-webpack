const HtmlWebpackPlugin = require('html-webpack-plugin');
const WorkboxWebpackPlugin = require('workbox-webpack-plugin');

module.exports = {
  mode: 'development',

  devServer: {
    writeToDisk: true,
  },

  output: {
    clean: true,
    filename: '[name].[contenthash].js',
  },

  plugins: [
    new HtmlWebpackPlugin(),
    // new WorkboxWebpackPlugin.GenerateSW({
    //   clientsClaim: true,
    //   skipWaiting: true,
    // }),
  ],
};
