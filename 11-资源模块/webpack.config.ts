import * as webpack from 'webpack';
const HtmlWebpackPlugin = require('html-webpack-plugin');

const config: webpack.Configuration = {
  mode: 'development',
  
  module: {
    rules: [
      {
        test: /\.jpg/,
        type: 'asset',
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
}

export default config;
