console.log(123);
// import (/* webpackChunkName: 'test' */'./test')
//   .then((obj) => {
//     console.log(obj);
//   })
//   .catch(() => {})

const obj = import('./test');
console.log(obj)