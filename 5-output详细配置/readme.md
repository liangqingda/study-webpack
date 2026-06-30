# output 详细配置

## path

> 指定webpack编译后生成的bundle存放位置，值为一个绝对路径

**webpack.config.js**

> 如下，将生成的bundle存放到bundle目录内

```javascript
const { resolve } = require('path');

module.exports = {
  output: {
    path: resolve(__dirname, './bundle'),
  },
};
```



## filename

> 此选项决定了每个输出 `bundle` 的名称，这些bundle将写入到 `output.path` 指定的目录下。

> 对于单个入口起点或只产生一个 `javascript bundle` 时，该属性值通常是一个静态值。

> 然而，当通过多个入口起点，代码拆分或各种插件等方式，创建了多个 `javascript bundle` 时，应该使用以下方式，来赋予每个bundle一个唯一的名称

**1. 使用入口名称**

```javascript
module.exports = {
  output: {
    filename: '[name].js',
  },
};
```

**2. 使用内部chunk id**

```javascript
module.exports = {  
  output: {
    filename: '[id].js',
  },
};
```

**3. 使用由生成的内容产生的hash**

> 根据资源内容创建的唯一hash，当内容发生变化时，该hash值会发生变化

```javascript
module.exports = {
  output: {
    filename: '[contenthash].js',
  },
};
```



## assetModuleFilename

> 与 *filename* 作用相同，不过应用于资源模块



## clean

> 每次构建前先清理输出目录，默认值为 *false*

```javascript
module.exports = {
  output: {
    clean: true,
  },
};
```



## publicPath

> 此选项指定在浏览器中引用输出资源的公共前缀（*url*）
>
> 1. 相对 *url* 会被相对于 *html* 页面解析
> 2. 该选项的值是以 *runtime* (运行时) 或 *loader* (载入时) 所创建的 *url* 为前缀，值通常会以 `/` 结束
>
> 对于按需加载或加载外部资源来说，*publicPath* 是很重要的选项。如果指定了一个错误的值，则在加载这些资源时会收到404错误
>
> 1. 例如将资源托管到 *CDN* 时，会用到该选项

**webpack.config.js**

```javascript
module.exports = {
  output: {
    publicPath: 'http://www.baidu.com',
  },
};
```



## library

> 输出一个库
>
> 示例：

**webpack.config.js**

```javascript
module.exports = {
  entry: 'src/index.js',
  
  output: {
    library: 'MyLibrary',
  }
}
```

**src/index.js**

```javascript
export function sayHello(name) {
  console.log(`hello ${name}`);
}
```

> 如上配置，变量 *MyLibrary* 会与入口文件所导出的文件进行绑定
>
> 使用导出的库 *MyLibrary*：

```html
<body>
  <script src="main.js"></script>

  <script>
    MyLibrary.sayHello('lqd');
  </script>
</body>
```



> 以上示例为 *entry* 设置了一个入口文件，然而 *webpack* 可以接收多个入口

1. 如果将 *entry* 设置一个 *array* ，那么只有数组中的最后一个会被暴露

   ```javascript
   module.exports = {
     entry: ['./src/a.js', './src/b.js'],
     
     output: {
       library: 'MyLibrary',
     },
   }
   ```

2. 如果将 *entry* 设置一个 *object* ，所有入口都可以通过 *library* 的 *array* 语法暴露

   ```javascript
   module.exports = {
     entry: {
       a: './src/a.js',
       b: './src/b.js',
     },
     
     output: {
       filename: '[name].js',
       library: ['MyLibrary', '[name]'],
     },
   }
   ```

   > 假设 *a.js* 与 *b.js* 导出名为 *sayHello* 的函数，如下就是如何使用库的方法：

   ```html
   <body>
     <script src="a.js"></script>
     <script src="b.js"></script>
   
     <script>
       MyLibrary.a.sayHello('lqd');
       MyLibrary.b.sayHello('梁青达');
     </script>
   </body>
   ```

   > 当需要为每个入口点配置一个 *library* 时（即每个入口点都单独作为一个库），可以使用入口对象语法的 *library* 选项



### name

> 指定库的名称

**webpack.config.js**

```javascript
module.exports = {
  output: {
    library: {
      name: 'MyLibrary',
    },
  }
}
```



### type

> 配置将库暴露的方式
>
> 以下 “某个属性” 指属性名为 *library.name* 的值
>
> 1. *var* ，库被加载之后，入口起点的返回值将会赋值给一个 *var* 声明的变量，变量名为 *library.name* 的值
> 2. *assign* ，将生成一个隐含的全局变量（通常不会用到）
> 3. *this* ，库被加载之后，入口起点的返回值将会被赋值给当前作用域 *this* 对象下的某个属性
> 4. *window* ，赋值给 *window* 对象下的某个属性
> 5. *global* ，赋值给全局对象下的某个属性，全局对象取决于 *target* 配置
> 6. *commonjs* ，入口起点的返回值将使用 *library.name* 的值作为属性赋值给 *exports* 对象，即该方式需要在 *CommonJS* 环境中通过 *require* 使用
> 7. *commonjs2* ，与 *commonjs* 类似（如果没有定义 *library.name* ，将会把入口起点的返回值直接赋值给 *module.exports*），区别是 *commonjs2* 包含了 *module.exports* ，而 *commonjs* 只定义了 *exports* ，而 *module.exports* 是 *nodejs* 对 *commonjs* 的具体实现，*exports* 只是它的一个别名或引用，所以不建议去改变这个引用关系，如：*exports = _entry_return_* ，这样 *exports* 不再指向 *module.exports* ，即不会 *require* 到任何内容
> 8. *amd* ，将库暴露为 *amd* 模块
> 9. *umd* ，（*umd* 称为通用模块定义规范，可以通过运行时或编译时让同一个代码模块在使用 *commonjs*、*amd*、*cmd* 的项目中运行，它没有自己的规范，是集结了 *commonjs*、*amd*、*cmd* 的规范于一身）。顾名思义，它将在所有模块定义下暴露库，运行在 *commonjs*、*amd* 等环境中使用



### export

> 指定哪一个导出应该被暴露为一个库

```javascript
module.exports = {
  output: {
    library: {
      name: 'MyLibrary',
      type: 'var',
      export: 'default',
    },
  },
};
```

> 入口起点的默认导出将会作为库内容

```javascript
module.exports = {
  output: {
    library: {
      name: 'MyLibrary',
      type: 'var',
      export: ['default', 'subModule'],
    },
  },
};
```

> 入口起点的默认导出的 *subModule* 属性将会作为库内容



### umdNamedDefine

> 当使用 *library.type: "umd" 时，将该选项设置为 *true* 将会把 *amd* 模块命名为 *umd* 构建



## 模板字符串

> 可在编译层面进行替换的内容
>
> 1. **[fullhash]** ， *compilation* 完整的 *hash* 值
> 2. **[hash]** ，同 *fullhash* ，但已弃用
>
> 可在 *chunk* 层面进行替换的内容
>
> 1. **[id]** ，此 *chunk* 的 *id*
> 2. **[name]** ，如果设置，则为此 *chunk* 的名称，否则使用 *chunk* 的 *id*
> 3. **[chunkhash]** ，此 *chunk* 的 *hash* 值
> 4. **[contenthash]** ，此 *chunk* 内容的 *hash* 值（受 *ptimization.realContentHash* 影响）
>
> 可在模板层面替换的内容
>
> 1. **[id]** ，模块的 *id*
> 2. **[hash]** ，模块的 *hash* 值
> 3. **[contenthash]** ，模块内容的 *hash* 值
>
> 可在文件层面替换的内容
>
> 1. **[ext]** ，带前缀 `.` 的扩展名
> 2. **[name]** ，只有 *filename* ，不含扩展名或 *path*
> 3. **[path]** ，只有 *path* ，不含 *filename*
> 4. **[base]** ，只有 *filename* ，包含扩展名，不含 *path*
> 5. **[query]** ，带前缀 `?` 的 *query*
> 6. **[fragment]** ，带前缀 `#` 的 *fragment*
> 7. **[file]** ，*filename* 和路径，不含 *query* 或 *fragment*
>
> 可在 *url* 曾铭替换的内容
>
> 1. **[url]** ，即 *URL*
>
> ****
>
> *hash* 、 *contenthash* 、 *chunkhash* 的长度可以使用类似 *[hash:10]* 来指定，默认 *20*
>
> 



















