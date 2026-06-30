// import { reduce } from 'lodash';
// import modelData from './model.json';

// export function numToWord(num) {
//   return reduce(
//     modelData,
//     (accum, ref) => {
//       return ref.num === num ? ref.word : accum;
//     },
//     ''
//   );
// }

// export function wordToNum(word) {
//   return reduce(
//     modelData,
//     (accum, ref) => {
//       return ref.word === word && word.toLowerCase() ? ref.num : accum;
//     },
//     -1
//   );
// }

// const webpackNumbers = require('../dist/webpack-numbers')
// console.log(webpackNumbers.wordToNum('Two'));
require(['../dist/webpack-numbers.js'], (webpackNumbers) => {
  console.log(webpackNumbers.wordToNum('Two'));
});
