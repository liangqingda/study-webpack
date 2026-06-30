# 资源模块

> 资源模块是一种模块类型，它运行使用资源文件（字体、图标等）而无需配置额外的 *loader*。
>
> 在 *webpack5* 之前，通常使用：
>
> 1. *raw-loader* 将文件导入为字符串
> 2. *url-loader* 将文件作为 *data URI* 内联到 *bundle* 中
> 3. *file-loader* 将文件发送到输出目录
>
> 资源模块类型通过添加四种新的模块类型，来替换所有这些 *loader*：
>
> 1. *asset/resource* 发送一个单独的文件并导出 *URL*
> 2. *asset/inline* 导出一个资源的 *data URI* 
> 3. *asset/source* 导出资源的源代码
> 4. *asset* 在导出一个 *data URI* 和发送一个单独的文件之间自动选择。
> 5. *javascript/auto* 停止 *webpack5* 资源模块的处理，使用旧的 *loader* 来处理



### resource 资源

**webpack.config.js**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  
  module: {
    rules: [
      {
        test: /\.jpg/,
        type: 'asset/resource',
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
```

**src/index.js**

```javascript
import myImage from './assets/1.jpg';

console.log(myImage);
```

> 所有 *.jpg* 文件都会被发送到输出目录，并且其路径将被注入到 *bundle* 中。如上，在入口文件内访问 *myImage* 拿到的是打包后的图片路径。

**自定义输出文件名**

> 默认情况下，*asset/resource* 模块以 *\[hash\]\[ext\]\[query\]* 作为文件名发送的输出目录
>
> 1. 可以通过 *webpack* 配置中设置 *output.assetModuleFilename* 来进行修改输出的文件名
> 2. 还可以通过 *rule.generator.filename* 选项来进行修改
>
> *rule.generator.filename* 和 *output.assetModuleFilename* 作用相同，仅适用于 *asset/resource* 和 *asset* 模块类型

**webpack.config.js --- 方式1**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',

  output: {
    assetModuleFilename: 'images/bala.jpg',
  },
  
  module: {
    rules: [
      {
        test: /\.jpg/,
        type: 'asset/resource',
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
```

**webpack.config.js --- 方式2**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  
  module: {
    rules: [
      {
        test: /\.jpg/,
        type: 'asset/resource',
        generator: {
          filename: 'images/bala.jpg',
        },
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
```



### inline 资源

**webpack.config.js**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  
  module: {
    rules: [
      {
        test: /\.jpg/,
        type: 'asset/inline',
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
```

**src/index.js**

```javascript
import myImage from './assets/1.jpg';

console.log(myImage);
```

> 所有 *.jpg* 文件都将作为 *data URI* 注入到 *bundle* 中，如上，在入口文件内访问 *myImage* 拿到的是 *1.jpg* 文件的 *data URI*

**自定义 data URI 生成器**

> *webpack* 输出的 *data URI* ，默认是呈现为使用 *Base64* 算法编码的文件内容
>
> 如果要使用自定义编码算法，则可以指定一个自定义函数来编码文件内容
>
> 如下，所有 *.jpg* 文件都将通过 *mini-svg-data-uri* 进行编码

**webpack.config.js**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');
const svgToMiniDataURI = require('mini-svg-data-uri');

module.exports = {
  mode: 'development',
  
  module: {
    rules: [
      {
        test: /\.jpg/,
        type: 'asset/inline',
        generator: {
         	dataUrl: content => {
           	content = content.toString();
           	return svgToMiniDataURI(content);
         	},
       	},
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
```



### source 资源

**webpack.config.js**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  
  module: {
    rules: [
      {
        test: /\.txt/,
        type: 'asset/source',
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
```

**src/index.js**

```javascript
import myTxt from './assets/demo.txt';

console.log(myTxt);
```

> 所有 *.txt* 文件内容将原样注入到 *bundle* 中，如上，在入口文件内输出 *myTxt* 显示的内容即为文件 *demo.txt* 的内容，格式为字符串



### asset 资源

**webpack.config.js**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  
  module: {
    rules: [
      {
        test: /\.jpg/,
        type: 'asset',
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
```

> *webpack* 将按照默认的条件，小于 *8kb* 的文件，将会视为 *inline* 模块类型，否则会被视为 *resource* 模块类型
>
> 可以通过 *rule.parser.dataUrlCondition.maxSize* 来修改此默认条件
>
> 如下指定小于 *4kb* 的文件，视为 *inline* 模块类型

**webpack.config.js**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  
  module: {
    rules: [
      {
        test: /\.jpg/,
        type: 'asset',
        parser: {
          dataUrlCondition: {
            maxSize: 4 * 1024
          },
        },
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};
```

### 变更内联 loader 的语法

> 在 *asset* 模块和 *webpack5* 之前，可以使用内联语法与传统的 *loader* 结合使用
>
> 现在建议去掉所有使用内联 *loader* 的语法，使用资源查询条件来模仿内联语法的功能
>
> 示例，将 *raw-loader* 替换为 *asset/source* 类型：

**src/index.js**

```javascript
// 传统内联语法：import myModule from 'raw-loader!my-image-module';

// 对资源添加查询条件
import myModule from 'my-image-module?raw';
```

**webpack.config.js**

```javascript
module.exports = {
  module: {
    rules: [
      {
        test: /\.jpg/,
        // 通过选项 resourceQuery 匹配查询条件
        resourceQuery: /raw/,
        type: 'asset/source',
      }
    ]
  },
};
```

> 如果想要把原始资源排除在其它loader的处理范围之外，可以使用取反的规则：

```javascript
module.exports = {
  module: {
    rules: [
      // 除了含有查询参数“raw”的资源以外的资源，使用其它loader处理
      {
        test: /\.jpg/,
        resourceQuery: { not: [/raw/] },
        use: [
          // ...
        ],
      },
      // 含有查询参数“raw”的资源使用资源类型“asset/source"处理
      {
        test: /\.jpg/,
        resourceQuery: /raw/,
        type: 'asset/source',
      },
    ]
  },
};
```











































