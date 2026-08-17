// console.log(arguments);
// console.log(require("module").wrapper);

//module.exports
const C=require('./test-module-1');
const calculator=new C();
console.log(calculator.add(5,3));

//exports
const calc2=require('./test-module-2');
console.log(calc2.add(4,5));

//caching
require("./test-module-3")();
require("./test-module-3")();
require("./test-module-3")();