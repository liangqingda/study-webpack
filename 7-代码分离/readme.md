# 代码分离

> 此特性能够把代码分离到不同的 *bundle* 中，然后可以按需加载或并行加载这些文件。代码分离可以用于获取更小的 *bundle*，以及控制资源加载优先级，使用合理的话，会极大影响加载时间。

> 常用的代码分离方法有三种：
>
> 1. 入口起点：使用 *entry* 配置手动的分离代码
> 2. 防止重复：entry描述符的 *dependOn* 属性或 *SplitChunksPlugin* 去重或分离chunk
> 3. 动态导入：通过模块的内联函数调用来分离代码



## 入口起点

> 优点：简单、直观
>
> 缺点：
>
> 1. 手动配置较多
> 2. 如果入口 *chunk* 之间包含一些重复的模块，这些重复的模块都会被引入到各个 *bundle* 中
> 3. 不够灵活，不能动态的将核心应用程序逻辑中的代码分离出来

**src/main1.js**

```javascript
import _ from 'lodash';
console.log('main1', _);

```

**src/main2.js**

```javascript
import _ from 'lodash';
console.log('main2', _);

```

**webpack.config.js**

> 如下，入口 *chunk main1* 引入了 *lodash*，而入口 *chunk main2* 也引入了 *lodash*，那么打包后生成的两个 *bundle* 也就都会重复的引入 *lodash*。

```javascript
module.exports = {
  entry: {
    main1: './src/main1.js',
    main2: './src/main2.js',
  },
};
```



## 防止重复

#### 1. 入口依赖

> 配置描述符的 *dependOn* 属性，这样就可以在多个 *chunk* 之间共享模块，多个入口起点时，通常会配合 *optimization* 配置来共同实现模块的共享。

> 配置 *optimization.runtimeChunk* 的值为 *single* 的作用是，会创建一个在所有chunk之间共享的运行时文件 *runtime.js*。

**webpack.config.js**

> 如下配置，会生成的bundle有：*main1.js*、*main2.js*、*runtime.js*、*shared.js*；其中 *main1.js* 和 *main2.js* 的代码体积会大大的减小，因为把它们引入的 *lodash* 提取了出来作为共享模块使用。

```javascript
module.exports = {
  entry: {
	  main1: {
      import: './src/main1.js',
      dependOn: 'shared',
    },
  	main2: {
      import: './src/main2.js',
      dependOn: 'shared',
    },
    shared: 'lodash',
  },
  
  optimization: {
    runtimeChunk: 'single',
  },
};
```

> 如果没有配置 *optimization*，将会出现类似下面这样的问题：
>
> 即一个模块只被实例化的一次，那么配置之后，则可以实例化多次，模块之间互不影响

**index.html**

```html
<body>
  <script src="component-1.js"></script>
  <script src="component-2.js"></script>
</body>
```

**component-1.js**

```javascript
import obj from './obj.js';
obj.count++;
console.log('component-1', obj.count);
```

**component-2.js**

```javascript
import obj from './obj.js';
obj.count++;
console.log('component-2', obj.count);
```

**obj.js**

```javascript
export default {
  count: 0,
}
```

**控制台输出：**

```javascript
component-1 1
component-2 2
```



#### 2. SplitChunksPlugin

> 该插件可以将公共的依赖模块提取到已有的入口*chunk*中，或者提取到一个新生成的*chunk*。如下将使用这个插件将之前示例中重复的*lodash*模块去除。

**webpack.config.js**

> 配置了 *optimization.splitChunks* 之后，*webpack*就会使用插件 *SplitChunksPlugin* 进行重复模块（*lodash*）的提取，插件将重复的模块分离到单独的*chunk*，并且将其从*main bundle*中移除，减轻了大小。

```javascript
module.exports = {
  entry: {
    main1: './src/main1.js',
    main2: './src/main2.js',
  },
  
  optimization: {
    splitChunks: {
      chunks: 'all',
    },
  },
};
```



## 动态导入

> 当涉及到动态代码拆分时，可以使用 *import()* 语法来实现动态导入。
>
> *import()* 调用会在内部用到 *promise*

**src/index.js**

```javascript
async function getLodash() {
  const lodashModule = await import('lodash');
  return lodashModule;
}

getLodash().then(({ default: _ }) => {
  console.log(_);
});
```

