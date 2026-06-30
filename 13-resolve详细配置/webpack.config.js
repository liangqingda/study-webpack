const { resolve } = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',

  output: {
    clean: true,
  },
  
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    }
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
}