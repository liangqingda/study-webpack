# 渐进式网络应用程序

> 渐进式网络应用程序 *(progressive web application - PWA)* ，是一种可以提供类似于 *native app* (原生应用程序) 体验的 *web app* (网络应用程序)。*PWA* 可以用来做很多事，其中最重要的是，在 **离线(offline)** 时应用程序能够继续运行功能。这是通过使用名为 *Service Workers* 的 *web* 技术来实现的。
>
> 通常情况下，用户会通过网络访问 *web app* ，用户的浏览器会与一个提供所需资源的 *server* 通讯。
>
> 本地项目使用 *http-server* 来模拟离线体验。

**webpack.config.js**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',

  plugins: [
    new HtmlWebpackPlugin(),
  ],
};

```

> 运行命令 *npx webpack* 来构建项目，再运行命令 *npx http-server ./dist* ，此时 *webpack* 应用程序就会被 *serve* 到 *dist* 目录，访问 *localhost:8080* 即可访问到应用。
>
> 启动本地服务后，如果停止该服务然后刷新页面，那么 *webpack* 应用程序不可再访问。这就是为实现离线体验所需要的改变，即停止 *server* 后刷新仍可以看到应用正常运行。



### 添加 Workbox

> 添加 *workbox-webpack-plugin* 插件，并调整 *webpack.config.js* 文件

**webpack.config.js**

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');
const WorkboxWebpackPlugin = require('workbox-webpack-plugin');

module.exports = {
  mode: 'development',

  plugins: [
    new HtmlWebpackPlugin(),
    new WorkboxWebpackPlugin.GenerateSW({
      clientsClaim: true,
      skipWaiting: true,
    }),
  ],
};

```

> 再次打包构建 *webpack* 项目，会生成两个额外的文件：*service-worker.js* 和另一个名字很长的文件。
>
> *service-worker.js* 是 *Service Worker* 文件，另一个是 *service-worker.js* 引用的文件。即目前已经创建了一个*Service Worker*



### 注册 Service Worker

> 在入口文件追加如下代码

**src/index.js**

```javascript
console.log('入口');

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js').then(registration => {
      console.log('SW registered: ', registration);
    }).catch(registrationError => {
      console.log('SW registration failed: ', registrationError);
    });
  });
}
```

> 再次运行 *npx webpack* 、*npx http-server ./dist* ，并进行测试，即停止 *server* ，可以看到应用程序仍在正常的运行。











