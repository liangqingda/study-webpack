# Tree-Shaking

> *tree-shaking* 是一个术语，通常用于描述移除 *javascript* 上下文中未引用的代码（*dead-code*）。
>
> *tree-shaking* 依赖于 *ES2015* 模块语法的静态结构特性，即 *es6* 的模块依赖关系是确定的，和运行时的状态无关，可以进行可靠的静态分析。
>
> 所谓静态分析就是不执行代码，从字面量上对代码进行分析，*es6* 之前的模块化，比如我们可以动态 *require* 一个模块，只有执行后才可以知道引用的是什么模块，这种就不能通过静态分析去做优化。
>
> *SPA* 通常只有一个入口文件，相当于一棵树的主干，入口文件有很多直接/间接依赖的模块，相当于树枝。实际情况中，虽然依赖了某些模块，但可能只使用了其中某些功能。通过 *Tree-shaking* ，将没有使用的模块”摇掉“，这样来达到删除无用代码的目的。
>
> 如下，*src/main.js* 里的模块 *setData* 并没有被引用，但默认情况下都会被包含在打包后的 *bundle* 中。那么 *Tree-shaking* 要做的事就是把 *setData* 模块去除。



*src/main.js*

```javascript
export function getData() {
  console.log('getData');
}

export function setData() {
  console.log('setData');
}
```

*src/index.js*

```javascript
import { getData } from './main.js';

getData();
```

*webpack.config.js*

```javascript
module.exports = {
  entry: './src/index.js',
}
```



> 忒复杂了，巴拉巴拉......

