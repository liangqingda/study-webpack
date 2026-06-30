# 开发环境相关配置

> 以下配置通常只开发环境会需要，目的是方便代码调试、开发

## source-map

>  用于将编译后的代码映射回源代码，方便代码错误调试，如一个错误来自文件b.js，source-map会明确告诉是文件b.js出错，然而如果不适用source-map，错误都会统一指向打包后的文件

> ......

## 自动编译

> 以下几种方式可以实现在修改源代码后自动编译（更新打包后的代码），省去了运行打包命令这一步骤

**watch（观察模式）**

>  打包命令增加参数`--watch`即可开启观察模式，如：`npx webpack --watch`

> webpack配置对象内将属性`watch`值设为true，也可同样的开启观察模式

**webpack-dev-server（依赖webpack）**

>  devServer会在内存中（即不会在硬盘中生成打包文件）生成一个打包好的文件，专供开发时使用，修改源代码后会自动重新打包更新代码；并且会提供一个基本的web server本地服务器；

> 默认项目根目录作为本地服务器的资源，端口号为8080

> 生成的打包文件名默认（即没有修改配置的output.filename）为`main.js`，放在项目根目录下（看不到是因为在内存中，而不是在硬盘里）,此时在html文件script引入的时候，src路径为`/main.js`

> **安装**：`npm install webpack-dev-server -D`

> **运行**：`npx webpack-dev-server` 或 `npx webpack serve`

> `--open`，运行成功后，自动打开页面

> `--contentBase`，指定作为本地服务器资源的目录，如：npx webpack-dev-server --contentBase ./src

> `--port`，指定端口号

> `--hot`，开启热模块更新 *HMR*（如果源代码发生了变化，会去动态的更新打包后的文件代码，而不是直接重新编译打包所有资源）

> webpack-dev-server的参数也可以通过webpack配置实现，如下，配置后运行npx webpack-dev-server效果一样

```javascript
module.exports = {
  devServer: {
    // 同：npx webpack-dev-server --contentBase ./src
    contentBase: './src',
    // 同：npx webpack-dev-server --hot
    hot: true,
    // 同：npx webpack-dev-server --open
    open: true,
    // 同：npx webpack-dev-server --port 3000
    port: 3000,
  },
};
```

**webpack-dev-middleware**

