import { a } from './a';
a();

if (module.hot) {
  module.hot.accept('./a.js', function() {
    a();
  })
}