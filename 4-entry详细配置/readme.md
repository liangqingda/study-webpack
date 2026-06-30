# entry高阶用法

## 描述符

> 当 *entry* 值为一个对象时，对象的属性可以是一个字符串、字符串数组或描述符（描述入口的对象）
>
> 描述符语法可以用来传入额外的选项给入口



**import**

> 指定入口文件路径，可以传递一个数组来指定多个

```javascript
module.exports = {
  entry: {
  	bundle: {
      import: './src/main.js',
    },
  },
};
```



**filename**

> 默认情况下，入口chunk的输出文件名是从 *outout.filename* 提取出来的，但也可以通过描述符属性 *filename* 指定，优先级高于 *output.filename*

```javascript
module.exports = {
  entry: {
    main1: {
      import: './src/a.js',
      filename: 'bundle1.js',
    },
    main2: {
      import: './src/b.js',
      filename: 'bundle2.js',
    },
  },
};
```



**dependOn**

> 指定当前入口所依赖的入口，它们必须在该入口被加载之前被加载
>
> 1. 不可循环引用



**runtime**

> 指定运行时 *chunk* 的文件名称。如果设置了，就会创建一个新的运行时 *chunk*
>
> 1. 不可与 *dependOn* 在同一入口上同时使用
> 2. 不可指向已存在的入口名称



**publicPath**

> 功能同 *output.publickPath*
>
> 当该入口的输出文件在浏览器中被引用时，为它们指定一个公共的 *URL* 地址



**library**

> 功能以及配置选项同 *output.library* 
>
> 与 *output.library* 不同的是该选项为将当前 *entry* 导出一个库，而 *output.library* 是将所有的 *entry* 导出一个库

*webpack.config.js*

```javascript
module.exports = {
  entry: {
    main: {
      import: './src/index.js',
      library: {
        name: 'MainLibrary',
        type: 'umd',
        umdNamedDefine: true,
      },
    },
    another: {
      import: './src/another.js',
      library: {
        name: 'AnotherLibrary',
        type: 'commonjs2',
      },
    },
  },
};

```































