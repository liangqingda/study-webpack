const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  mode: 'development',

  entry: {
    main2: ['./src/b.js', './src/b.css'],
    main1: ['./src/a.js', './src/a.css'],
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

