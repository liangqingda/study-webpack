# 创建library

> 除了打包应用程序，*webpack* 还可以创建一个 *javascript library*。
>
> 假如我们正在编写一个名为”webpack-numbers“的小的 *library*，可以将数字 *1* 到 *5* 转为文本表示，反之亦然，如将 *2* 转为 *two*。
>
> 该 *library* 的源代码如下：

**src/model.json**

```json
[
  {
    "num": 1,
    "word": "One"
  },
  {
    "num": 2,
    "word": "Two"
  },
  {
    "num": 3,
    "word": "Three"
  },
  {
    "num": 4,
    "word": "Four"
  },
  {
    "num": 5,
    "word": "Five"
  },
  {
    "num": 0,
    "word": "Zero"
  }
]
```

**src/index.js**

```javascript
import { reduce } from 'lodash';
import modelData from './model.json';

export function numToWord(num) {
  return reduce(
    modelData,
    (accum, ref) => {
      return ref.num === num ? ref.word : accum;
    },
    ''
  );
}

export function wordToNum(word) {
  return reduce(
    modelData,
    (accum, ref) => {
      return ref.word === word && word.toLowerCase() ? ref.num : accum;
    },
    -1
  );
}

```

**webpack.config.js**

```javascript
module.exports = {
  mode: 'development',

  output: {
    filename: 'webpack-numbers.js',
    library: 'webpackNumbers',
  },
};

```

> 因为指定了 *output.library* ，所以打包后可以通过 *script* 标签引入使用，如下会在控制台输出”Two“

**dist/index.html**

```html
<body>
  <script src="./webpack-numbers.js"></script>
  
  <script>
    console.log(webpackNumbers.numToWord(2));
  </script>
</body>
</html>
```



> 然而它只能通过 *script* 标签引用来使用，它不能运行在 *CommonJS*、*AMD*、*nodejs*等环境。
>
> 作为一个库作者，我们希望它能够兼容不同的环境，也就是说，用户应该能像使用 *lodash* 一样通过以下方式使用打包后的库。

**CommonJS module require**

```javascript
const webpackNumbers = require('./webpack-numbers.js');
console.log(webpackNumbers.wordToNum('Two'));
```

**AMD module require**

```javascript
require(['./webpack-numbers.js'], (webpackNumbers) => {
  console.log(webpackNumbers.wordToNum('Two'));
});
```

**script tag**

```html
<body>
  <script src="./webpack-numbers.js"></script>
  
  <script>
    console.log(webpackNumbers.wordToNum('Two'));
  </script>
</body>
</html>
```



> 我们只需修改 *library* 的配置：
>
> 修改后 *webpack* 将打包一个库，其可以通过 *CommonJS*、*AMD*、*script标签* 来使用。

**webpack.config.js**

```javascript
module.exports = {
  mode: 'development',

  output: {
    filename: 'webpack-numbers.js',
    library: {
      name: 'webpackNumbers',
      type: 'umd',
    },
  },
};
```























