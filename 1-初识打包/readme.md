# 初识打包
- 浏览器是不支持node的commonJS规范以及es6的导入导出，也就是不支持require、module.exports、import、export、export default等

  

- 但经过webpack打包后的js文件则可以完美的在浏览器运行代码

  

- 使用webpack默认配置（即啥也不配置）时，打包时寻找的入口文件为根目录下src/index.js文件，打包后资源存放目录为根目录下dist目录

  

- 打包命令：npx webpack

