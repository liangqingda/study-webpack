/**
 * 自定义打包配置文件
 */

const { resolve } = require('path');

module.exports = {
  entry: './src/customMain.js',
  output: {
    path: resolve(__dirname, './dist/custom'),
    filename: 'customBundle.js',
  },
  mode: 'development',
};