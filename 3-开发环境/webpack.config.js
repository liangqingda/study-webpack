const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  devServer: {
    port: 4000,
    hot: true,
    contentBase: './dist',
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ]
}
