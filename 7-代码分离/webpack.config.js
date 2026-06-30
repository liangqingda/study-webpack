const { resolve } = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = {
  entry: './main.js',
  output: {
    filename: '[name].[chunkhash:5].js',
    path: resolve(__dirname, 'dist'),
  },
  // 可以将node_modules中的代码单独打包成一个chunk输出
  // optimization: {
  //   splitChunks: {
  //     chunks: 'all',
  //   }
  // },
  mode: 'development',
  plugins: [
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin(),
  ],
}

// 另外通过import导入的文件也会单独生成一个chunk
// 默认导入的这个文件打包后的文件名以数字命名，并且递增；
// 可以在前面加入：/* webpackChunkName: 'test' */ 修改构建后的chunk名，如下就修改为“test”
// import(/* webpackChunkName: 'test' */'./test')
//   .then(({ mul, count }) => {
//     // mul和count是test.js文件内导出的方法或变量
//     console.log(mul, count);
//   })
//   .catch(() => {})
// 即我们用的import(返回promise)导入的文件会单独生成一个chunk如：
// const obj = import('./test');