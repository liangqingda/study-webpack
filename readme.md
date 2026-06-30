# 概念

## 1. entry

- `webpack.config.js`：配置单入口

  ```javascript
  const config = {
    entry: {
      main: './src/main.js',
    },
  };
  // 简写形式
  const config = {
    entry: './src/main.js',
  };
  
  module.exports = config;
  ```

- `webpack.config.js`：配置多个入口

  ```javascript
  // 数组形式
  const config = {
    entry: ['./src/main1.js', './src/main2.js'],
  };
  // 对象形式
  const config = {
    entry: {
      // 值类型：string | string[];
      main1: './src/main1.js',
      main2: './src/main2.js'
    }
  }
  ```

- 多入口方式常用场景

  ```javascript
  // 分离应用程序（app）和第三方库（vendor）入口
  const config = {
    entry: {
      app: './src/app.js',
      vendors: './src/vendors',
    },
  };
  ```

## 2.output

### 基本用法

```javascript
const { resolve } = require('path');
const config = {
  output: {
    // 指定打包后输出文件的文件名，也可以为：'js/build.js'
    filename: 'build.js',
    // 打包后将文件输出到根目录的bundle下
    path: resolve(__dirname, 'bundle'),
  }
}
```

### 多个入口时

```javascript
const { resolve } = require('path');
const config = {
  entry: {
    app: './src/app.js',
    vendors: './src/vendors.js',
  },
  output: {
    // 打包后会输出两个js文件，分别是app.js和vendors.js；
    filename: '[name].js',
    path: resolve(__dirname, 'bundle'),
  }
}

/*
	[name]：以entry的key作为输出的文件名；
	[hash]：生成hash值
	[hash:10]：获得生成的hash值前十位
*/
```

### libraryTarget和library

当用webpack去构建一个可以被其它模块导入使用的库时需要用到它们；

- output.libraryTarget配置以何种方式导出库
- output.library配置导出库的名称

它们通常搭配在一起使用。

output.libraryTarget支持以下配置：

- var（默认）

  编写的库将通过var被赋值给通过library指定名称的变量

  假如配置了output.library = 'LibraryName'，则输出和使用的代码如下：

  ```javascript
  // webpack输出的代码
  var LibraryName = lib_code;
  
  // 使用这个库的代码
  LibraryName.doSomeThing();
  ```

  假如output.library为空，则将直接输出这个库的代码：lib_code；

- commonjs

  编写的库将通过CommonJs规范导出。

  ```javascript
  // webpack输出的代码
  exports['LibraryName'] = lib_code;
  
  // 使用库的方法
  require('library-name-in-npm')['LibraryName'].doSomeThing();
  ```

  其中library-name-in-npm是指这个库发布到npm代码库时的名称。

- commonjs2

  编写的库将通过commonJs2规范导出，输出和使用代码如下

  ```javascript
  // webpack输出的代码
  module.exports = lib_code;
  
  // 使用
  require('library-name-in-npm').doSomeThing();
  ```

- this

  编写的库将通过this被赋值给通过library指定的名称

  ```javascript
  // webpack输出
  this['LibraryName'] = lib_code;
  
  // 使用
  this.LibraryName.doSomeThing();
  ```

- window

  编写的库将通过window被赋值给library指定的名称，即把库挂在到window上

  ```javascript
  // 输出
  window['LibraryName'] = lib_code;
  
  // 使用
  window.LibraryName.doSomeThing();
  ```

- global

  编写的库将通过global赋值给通过library指定的名称，即把库挂在到global上

  ```javascript
  // 输出
  global['LibraryName'] = lib_code;
  
  // 使用
  global.LibraryName.doSomeThing();
  ```

### libraryExport

- output.libraryExport配置要导出的模块中那些子模块需要被导出。它只有在output.libraryTarget被设置成commonjs或commonjs2时才有意义。

- 假如要导出的模块源代码是：

  ```javascript
  export const a = 1;
  export default b = 2;
  ```

- 现在想让构建输出的代码只导出其中的a，可以把output.libraryExport设置成a，那么构建输出的代码和使用方法将变成如下：

  ```javascript
  // 输出
  module.exports = lib_code['a'];
  
  // 使用
  require('library-name-in-npm')===1;
  ```

  

## 3.mode

- 可选值：`development`、`production`；不同的模式下，自动启动的插件不同；

## 4.loader

- loader支持链式操作，一组链式的loader将按照相反的顺序执行。loader链中的第一个执行的loader返回值给下一个执行loader，以此类推。在最后一个执行的loader返回webpack所预期的JavaScript；`所以在使用loader时，一定要根据loader的功能来写loader的顺序；比如处理css文件的style-loader和css-loader；css-loader的作用是处理css中的@import和url这样的外部资源，而style-loader的作用则是创建style标签，将样式插入到DOM中；所以要先执行css-loader处理完外部资源，再执行style-loader；`

- loader用法

  ```javascript
  /* loader用在module.rules内 */
  
  // 使用多个loader
  const config = {
    entry: '',
    output: {},
    module: {
      rules: [
        {
         	test: /\.css$/,
        	use: ['style-loader', 'css-loader'], 
        }
      ]
    }
  }
  
  // 使用多个loader时，每个loader都需要加配置项，可以这样写：
  use: [
    { loader: 'style-loader', options: {} },
    { loader: 'css-loader', options: {} },
  ]
  
  // 只需要用一个loader时
  {
    test: /\.css$/,
    loader: 'style-loader',
  }
  ```


## 5.module

### module.noParse

- 只要用拉力过滤不需要解析的文件，比如打包时依赖了第三方库（jQuery、lodash）等，而这些第三方库里面没有其他依赖，可以通过配置noParse不去解析文件，提高打包效率；

  ```javascript
  const config = {
    module: {
      noParse: /jquery|lodash/,
      // 或者
      noParse: function(content) {
        return /jquery|lodash/.test(content);
      }
    }
  }
  ```

### module.rules

- 创建模块时，匹配请求的规则数组。这些规则能够修改模块的创建方式。这些规则能够对模块应用loader，或者修改解析器（parser）。

# [hash]、[chunkhash]、[contenthash]的区别

- hash是跟整个项目的构建相关，只要项目里有文件更改，整个项目构建的hash值都会更改，并且全部文件都共用相同的hash值

- 举例

  ```javascript
  const config = {
    entry: {
      app: './src/app.js',
      vendors: './src/vendors.js',
    诶
    output: {
      path: __dirname + 'bundle',
      filename: '[name][hash:5].js',
    },
  };
  
  // 以上配置output的filename值规则为：以entry的key加构建时生成的hash前五位作为输出的js文件名；此处用的是hash，所以输出的每个js文件hash部分值都相同，并且不管改了那个入口文件或入口文件引入的资源的代码，再次打包，所以输出的js文件hash部分都会改变。
  ```

  

- chunkhash根绝不同的入口文件进行依赖文件解析、构建对应的chunk，生成对应的hash值，即每一个chunk的hash值都不同（每个入口文件内所引用的资源文件打包后和该入口所对应的输出文件共用相同的hash）；这样的好处是：比如我们在生产环境把一些公共库入口和程序入口文件区分开，单独打包构建，接着我们采用chunkhash的方式生成哈希值，那么只要我们不改动公共库的代码，就可以保证其哈希值不会受影响。

- 举例

  ```javascript
  const config = {
    entry: {
      app: './src/app.js',
      vendors: './src/vendors.js',
    },
    output: {
      path: __dirname + 'bundle',
      filename: '[name][chunkhash:5].js'
    }
  }
  
  // 以上配置output的filename值规则为：以entry的key加hash值前5位为输出的文件名，此处用的是chunkhash，所以输出的每个js文件的hash值都不同，并且当我们只改变了入口vendors文件或该文件所引入的资源的代码，再次运行webpack打包，只有该文件的输出文件hash部分会发生变化；
  ```

- contenthash：当我们打包后对css独立成单独的文件时，如果使用的是chunkhash，那么输出的css文件的hash部分会和所在入口文件的hash相同，这样的缺点是：当我们只是改了入口文件的代码，而并没有改css，再次打包，这个css也会被重新构建。此时用contenthash就可以解决这个问题，它会为入口文件和该入口的依赖生成不同的hash，改动代码时互不影响。

































































































































































































































































































































































