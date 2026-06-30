# 初识webpack配置
## 四大核心概念
1. 入口，打包的入口 *js*
2. 输出，打包后存放的位置
3. *loader*，用于对模块的源代码进行转换处理
4. *plugin*，解决 *loader* 无法解决的其他事



## 打包命令

- *npx webpack*
- 选项 *--config*，用于指定打包时使用的配置文件，默认使用项目根目录下的 *webpack.config.js*，如想使用 *webpack.custom.js* 作为打包时的配置文件，那么打包命令为：*npx webpack --config webpack.custom.js*
- 打包配置文件遵循的是 *CommonJS* 规范，即需要通过 *module.exports* 导出一个对象，相关配置都在这个对象内
- 可以在 *package.json* 中为打包命令配置快捷方式，如在 *scripts* 字段下新增：*"buildCustom": "webpack --config webpack.custom.js"*，用于使用配置文件 *webpack.custom.js* 进行打包，新增：*"build": "webpack"*，用于使用默认文件 *webpack.config.js* 进行打包



## entry

> 入口起点指示 *webpack* 应该使用哪个模块，来作为构建内部依赖图的开始。进入入口起点后， *webpack* 会找出哪些模块和库是入口起点（直接或间接）依赖的。

> 默认值是 *./src.index.js*，可以通过配置 *entry* 属性，指定一个（或多个）入口起点

**webpack.config.js**

> 单个入口，*string | [string]*，编译后的默认 *chunk* 名称为*main*

```javascript
module.exports = {
  entry: './src/main.js',
};
```

> 多个入口，编译后默认每个 *chunk* 的名称为属性名。如下，*main1.js* 作为一个入口，编译后的 *chunk* 名称为 *main1.js*，*main2_1.js* 和 *main2_2.js* 同时作为第二个入口，编译后生成的 *chunk* 名称为*main2.js*

```javascript
module.exports = {
  entry: {
    main1: './src/main1.js',
    main2: ['./src/main2_1.js', './src/main2_2.js'],
  },
};
```



## context

> 用于配置入口文件的上下文，上下文即是入口文件所处目录的绝对路径的字符串
>
> 默认使用入口文件所在当前目录

**webpack.config.js**

```javascript
const { resolve } = require('path');

module.exports = {
  context: resolve(__dirname, 'src'),
};
```





## output

> *output* 属性会告诉 *webpack* 在哪里输出它所创建的 *bundle*，以及如何命名这些文件。主要输出文件的默认值是 *./dist/main.js*，其它生成的文件默认放在 *./dist* 内

**webpack.config.js**

> 如下配置，*webpack* 打包后生成的 *bundle* 名称为 *customName.js*，并放到 *./bundle* 内

```javascript
const { resolve } = require('path');

module.exports = {
  output: {
    path: resolve(__dirname, './bundle'),
    filename: 'customName.js',
  },
};
```

> 当有多个入口起点时，可以使用占位符 *[name]* 获取到入口名来作为输出的 *bundle* 名称。如下配置，入口 *main1* 编译后生成的 *bundle* 名称为 *main1.js*，入口 *main2* 编译后生成的 *bundle* 名称为*main.js*

```javascript
const { resolve } = require('path');

module.exports = {
  entry: {
    main1: './src/main1.js',
    main2: './src/main2.js',
  },
  
  output: {
    path: resolve(__dirname, './bundle'),
    filename: '[name].js',
  },
};
```



## loader

> *webpack*只理解 *javascript* 和 *json* 文件，这是 *webpack* 开箱即用的自带能力。*loader*让*webpack*能够去处理其他类型的文件，并将它们转为有效模块，以供应用程序使用。

> *loader*甚至允许你直接在 *javascript* 模块中 *import* css文件。

> 在应用程序中，有两种使用 *loader* 的方式：
>
> 1. `配置方式` ：在 *webpack* 配置文件中指定*loader*
> 2. `内联方式` ：在每个 *import* 语句中显式指定*loader*

> 在 *webpack* 配置中，*loading* 有两个属性：
>
> 1. `test`，识别出哪些文件件会被转换处理
> 2. `use`，指定需要用到的 *loader*，指定多个时可通过数组传递，执行顺序为从右至左（或从下至上）

**webpack.config.js**

> 如下配置会告诉 *webpack*，”嘿，*webpack* 编译器，当你碰到「在`require()`/`import`语句中被解析为`.txt`的路径」时，在你对它打包之前，先使用 *raw-loader* 转换一下“

```javascript
module.exports = {
  module: {
    rules: [
      {
        test: /\.txt$/,
        use: 'raw-loader',
      },
    ],
  },
};
```

**loader特性**

1. loader支持 `链式` 调用。一组loader按照 `相反的方向` 执行，链中第一个执行的loader将其执行结果传递给下一个loader进行处理，依次类推。最后，链中的最后一个loader，返回webpack所期望的javascript（如果处理的是样式文件，那么所期望的javascript通常是动态创建style标签并将样式一起插入到head标签内）。
2. loader可以是 `同步` 的，也可以是 `异步` 的。
3. loader可以通过 `options` 对象配置。
4. loader运行在 `nodejs` 中。



## plugin

> 插件目的在于解决loader无法实现的其他事。

> 想要使用一个插件，只需要`require()`它，然后把它添加到`plugins`数组中。

**webpack.config.js**

> 如下配置，插件`html-webpack-plugin`会为应用程序生成一个html文件，并自动注入所有webpack生成的bundle。

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
```



## mode

> 通过选择`development`、`production`、`none`中的一个，来设置`mode`参数，提供该配置选项，可以告知webpack使用相应模式的内置优化。

**webpack.config.js**

```javascript
module.exports = {
  mode: 'development',
};
```



## manifest

> 在使用 *webpack* 构建的应用程序中，有三种主要的代码类型：
>
> 1. 你或你团队编写的源码
> 2. 源码依赖的任何第三方的 *library* 或 *vendor* 代码
> 3. *webpack* 的 *runtime* 和 *manifest*，管理所有模块的交互

**runtime**

> *runtime*，以及伴随的 *manifest* 数据，主要是指：在浏览器运行过程中，*webpack* 用来连接模块化应用程序所需的所有代码。它包含：在模块交互时，连接模块所需的加载和解析逻辑、已经加载到浏览器中的连接模块逻辑、以及尚未加载模块的延迟加载逻辑。

**manifest**

> 一旦应用程序在浏览器中以 *index.html* 的形式打开，一些 *bundle* 和应用需要的各种资源都需要用某种方式被加载与链接起来。在经过 *webpack* 打包或一些优化之后，你精心安排的 *src* 目录的文件结构都已经不再存在。所以 *webpack* 如何管理所有所需模块之间的交互呢？这就是 *manifest* 数据的由来......
>
> 当 *compiler* 开始执行、解析和映射应用程序时，它会保留所有模块的详细要点。这个数据集合称为 *manifest*，当完成打包并发送到浏览器时，*runtime* 会根据 *manifest* 来解析和加载模块。无论你选择哪种模块语法，那些 *import* 或 *require* 语句现在都已经转换为 *_\_webpack_require\_\_* 方法，此方法指向模块标识符。通过使用 *manifest* 中的数据，*runtime* 能够检索这些标识符，找出每个标识符背后对应的模块。



## 环境变量

> *webpack* 命令行环境配置的 *--env* 参数，可以传入任意数量的环境变量。而在 *webpack.config.js* 可以访问到这些环境变量。例如：

**命令行**

```javascript
npx webpack --env a=1 --env b=2
```

**webpack.config.js**

```javascript
module.exports = (env) => {
  console.log(env.a, env.b);
  
  return {
    mode: 'development',
  };
}
```



## 依赖图

> 每当一个文件依赖另一个文件时，webpack都会将文件视为直接存在**依赖关系**。这使得webpack可以获取非代码资源，如images或web字体等。并会把它们作为**依赖**提供给应用程序。

> 当webpack开始处理应用程序时，会从入口开始递归的构建一个依赖关系图，这个依赖图包含着应用程序中所需的每个模块，然后将所有模块打包为少量的bundle



## 模块

> 在模块化编程中，开发者将程序分解为功能离散的chunk，并称之为 `模块`。

> 每个模块都有小于完整程序的体积，使得验证、调试变得轻而易举。应用程序中的每个模块都应具有条理清晰的设计和明确的目的。

> webpack将模块的概念应用到项目的任何文件中。

**何为webpack模块**

> webpack模块以各种方式表达它们之间的依赖关系，如：
>
> 1. es6的 `import` 语句
> 2. CommonJS的 `require()` 语句
> 3. css/scss/less文件中的 `@import` 语句
> 4. img标签的图片链接
> 5. ......

**ECMAScript 模块**

> *ECMAScript* 模块（*ESM*）是在 *web* 中使用模块的规范。

*导出*

> 关键字 *export* 允许将 *ESM* 中的内容暴露给其它模块

```javascript
export const username = 'lqd';

export default function fn() {};
```

*导入*

> 关键字 *import* 允许从其它模块获取引用到 *ESM* 中

```javascript
import fn, { username } from './main.js';
```

*将模块标记为 ESM*

> 默认情况下，*webpack* 会自动检测文件是 *ESM* 还是其他模块系统。
>
> *nodejs* 通过设置 *package.json* 中的属性来显示设置文件的模块类型。在 *package.json* 中设置 *"type": "module"*，会强制 *package.json* 下的所有文件使用 *ECMScript* 模块。设置 *"type": "commonjs"* 会强制使用 *CommonJS* 模块。



## 模块热替换

> 模块热替换（*hot module replacement*）是 *webpack* 提供的最有用的功能之一。它允许在运行时替换、添加或删除所有类型的模块，而无需重新加载整个页面。主要通过以下几种方式，来显著加快开发速度：
>
> 1. 只更新变更内容
> 2. 在源代码 *css/js* 产生修改时，会立刻在浏览器中进行更新

### 如何运行的？

> 从一些不同的角度观察，以了解 *HMR* 的工作原理......

**在应用程序中**

> 通过以下步骤，可以做到在应用程序中置换模块：
>
> 1. 应用程序要求 *HMR runtime* 检查更新
> 2. 然后通知应用程序
> 3. 应用程序要求 *HMR runtime* 应用更新
> 4. *HMR runtime* 同步的应用更新

**在compiler中**

> 除了普通资源，*compiler* 需发出 *”update“*，将之前的版本更新到新的版本，*”update“* 由两部分组成：
>
> 1. 更新后的 *manifest (JSON)* 
> 2. 一个或多个 *update chunk (javascript)*
>
> *manifest* 包含新的 *compilation hash* 和所有的 *updated chunk* 列表。每个 *chunk* 都包含着全部更新模块的最新代码（或一个 *flag* 用于表明此模块需要被移除更新）



## 预获取与预加载

> 在声明 *import* 语句时，使用下面这些内置指令，可以让 *webpack* 输出 “resource hint（资源提示）”，来告知浏览器：
>
> 1. **prefetch（预获取）**，告诉浏览器将来可能会需要的资源
> 2. **preload（预加载）**，告诉浏览器当前可能会需要的资源
>
> 具体来说，浏览器通过 *link* 标签来实现预获取与预加载，其中，*rel="preload"* 或 *rel="prefetch"* 被称为 *resource-hints（资源提示）*，如：

```html
<head>
  <!-- 预获取 -->
  <link ref="prefetch" href="./lodash.js" />

  <!-- 预加载，as用于声明资源的类型，如：font/image/style/script等 -->
  <link ref="preload" href="./lodash.js" as="script" />
</head>
```

**preload 预加载页面资源**

> 让浏览器提前加载指定资源（加载后并不执行），在需要执行的时候再执行。
>
> *preload* 设计的初衷是为了尽早加载首屏需要的关键资源，从而提升页面渲染性能。
>
> 目前浏览器基本上都具备预测解析能力，可以提前解析入口*html* 中外链的资源，因此入口脚本文件、样式文件等通常不需要特意 *preload*。但是一些隐藏在 *css* 或 *javascript* 中的资源，如字体文件，本身是首屏渲染的关键，但当 *css* 文件被解析之后才会去加载字体文件，这种场景适合使用*preload*，尽早进行资源加载，提升页面性能。
>
> 应用场景示例：比如页面的设计上使用了自定义字体时，会出现一个问题，即在页面首次加载时会出现短暂的字体样式闪动，网络差的情况下会更明显。究其原因，是字体文件由 *css* 引入，在 *css* 解析完成后才会进行加载，加载完成之前浏览器只能使用降级字体。也就是说，字体文件加载时机太迟，需要告诉浏览器提前进行加载，这恰恰就是 *preload* 的用武之地。
>
> 通过 *webpack* 内置指令为资源指定 *resource-hints*

```javascript
import(/* webpackPreload: true */ './lodash.js');
```

**prefetch 预获取页面资源**

> 一种浏览器机制，会利用浏览器空闲时间来下载或预取用户在不久的将来可能访问的资源。网页向浏览器提供一组预取提示，并在浏览器完成当前页面资源的加载后，开始静默的拉取指定的资源并将其存储在缓存中。此时，当用户访问预取的资源时，便可以快速的从缓存中得到。
>
> 通过 *webpack* 内置指令为资源指定 *resource-hints*

```javascript
import(/* webpackPrefetch: true */ './lodash.js');
```

**总结**

> 1. *preload* 和 *prefetch* 本质上都是预加载，即先加载、后执行，加载与执行解耦。
>
> 2. *preload* 和 *prefetch* 不会阻塞页面的 *onload*。
> 3. *preload* 用来声明当前页面需要提前加载的资源，强制浏览器尽快加载；而 *prefetch* 用来声明将来可能用到的资源，在浏览器空闲时进行加载。
> 4. 不宜滥用 *prefetch* 和 *preload* ，需要在合适的场景使用，不然会适得其反。
> 5. *preload* 的字体资源必须给 *link* 标签设置 *crossorigin* 属性，不然会重复加载。原因是如果不指定该属性的话（即使同源），浏览器会采用匿名模式（请求头没有 *origin* 字段）的 *CORS* 去 *preload* ，导致两次请求无法共用缓存。



## 缓存

> **前言**
>
> 使用 *webpack* 打包模块化后的应用程序部署到 *server* 上后，*client* 就能够访问该 *server* 上的网站以及资源。而最后一步获取资源是比较耗费时间的，这就是为什么浏览器使用一种名为”缓存“的技术。可以通过命中缓存降低网络流量，使网站加载速度更快。
>
> 然而，在我们部署新版本时不更改资源的文件名，浏览器可能会认为它没有被更新，就会使用它的缓存版本。由于缓存的存在，当你需要获取新的代码时，就会显得很棘手。
>
> 那么，本文的重点就在于通过必要的配置，以确保 *webpack* 编译生成的文件能够被客户端缓存，而在文件内容变化后，能够请求到新的文件。

**输出文件的文件名**

> 通过配置 *output.filename* 实现当文件内容发生变化时就更改文件名。主要通过 *substitution（可替换模板字符串）* 的方式。其中，*[contenthash]* 将根据资源内容创建出唯一 *hash*，当资源内容发生变化时，其 *[contenthash]* 值才会发生变化。

**webpack.config.js**

```javascript
module.exports = {
  output: {
    filename: '[name].[contenthash].js',
  },
};
```



## 配置种类

> 除了导出单个配置外，还有一些能满足更多需求的配置方式

### 导出函数

> 可能会遇到区分开发环境和生产环境的两种配置，有很多方式可以做到这一点。其中一种选择是由 *webpack* 配置导出一个函数而非一个对象。这个函数包含两个参数：
>
> 1. 参数一为环境变量对象
> 2. 参数二为传递给webpack的配置项，如 *mode*

**webpack.config.js**

```javascript
// npx webpack --env envMode=development

module.exports = (env, argv) => {
  return {
    mode: env.envMode,
  };
};
```

### 导出 Promise

### 导出多种配置

















