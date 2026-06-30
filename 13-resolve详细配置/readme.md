# resolve

> 该选项用于配置模块如何被解析

**webpack.config.js**

```javascript
module.exports = {
  resolve: {
    // ...
  }
}
```

## alias

> 为目录路径创建别名，方便模块的引入

**webpack.config.js**

```javascript
module.exports = {
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    }
  },
}
```

**src/index.js**

```javascript
import ('@/a.js'); // 等同于 import ('./a.js');
```

