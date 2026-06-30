/**
 * 源代码到构建后代码的映射，作用：如果构建后的代码报错，可以通过映射关系
 * 追踪到源代码错误处
 * 开启：devtool: 'source-map',
 * devtool可选值：inline-、hidden-、eval-、nosources-、cheap-、cheap-module-、source-map
 * 搭配使用：
 * 1. inline-source-map 内联映射相比外联（source-map）的区别是：内联构建速度更快，外联生成了文件而内联没有，内联是将映射关系代码放进了入口文件内；这种方式方式提供错误原因，并且可以定位到源代码位置
 * 2. hidden-source-map 外联，即会生成映射关系的map文件，发生错误不能追踪到源代码位置，只会提供错误信息
 * 3. eval-source-map 内联，与inline-source-map的区别是：会为入口的每一个依赖文件生成一个对应的source-map，并且都放在eval函数中，而inline的是所有的放在一起，生成一个source-map；发生错误会提供错误信息，追踪到源代码位置并且提供该源代码文件的hash值
 * 4. nosources-source-map 外联 发生错误提供错误信息，但追踪不到任何源代码信息
 * 5. cheap-source-map 外联 发生错误提供错误信息，可以追踪到源代码位置，与source-map的区别是：该方式精确到行，而source-map或inline-source-map精确到列（即具体的报错语句）
 * 6. cheap-module-source-map 外联 提供错误信息，源代码位置 以及loader的source-map
 * 7，source-map 外联
 * 每个方式之间也可以两两组合
 * 内联外联区别：1. 外联生成了文件，内联没有 2. 内联构建速度快
 * 
 * 使用场景
 * 开发环境：要求速度快，调试更友好
 *  速度快 组合后可选择：eval-cheap-source-map > eval-source-map
 *  调试 source-map > cheap-module-source-map > cheap-source-map
 *  最终方案：eval-source-map 或 eval-cheap-module-source-map（vue/react脚手架默认使用的是eval-source-map）
 * 生产环境：源代码隐藏，调试
 *  内联会让代码体积变大，生产环境不会用内联
 *  
 */

 const { resolve } = require('path');
 const HtmlWebpackPlugin = require('html-webpack-plugin');

 module.exports = {
   entry: './main.js',
   output: {
     filename: 'index.js',
     path: resolve(__dirname, 'dist'),
   },
   module: {

   },
   mode: 'development',
   plugins: [
     new HtmlWebpackPlugin(),
   ],
   devServer: {
     hot: true,
   },
   devtool: 'eval-source-map',
 }