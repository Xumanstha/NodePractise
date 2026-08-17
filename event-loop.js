const fs=require('fs');
const crypto=require('crypto');

const start=Date.now();
process.env.UV_THREADPOOL_SIZE=4;

setTimeout(()=>console.log("Timer 1 is finished"),0);
setImmediate(()=>console.log("Immediate 1 is finished"));

fs.readFile("./test-file.txt",()=>{
    console.log("I/O finished");
    console.log("-----------------------");

    setTimeout(()=>console.log("Timer 2 is finished"),0);
    setTimeout(()=>console.log("Timer 3 is finished"),3000);

    //-----------------------------------------Synchronous exectuion--------------------------
setImmediate(()=>console.log("Immediate 2 is finished"));
process.nextTick(()=>console.log("Process.nexttick"));

crypto.pbkdf2Sync('password','salt',100000,1024,'sha512');
console.log(Date.now()-start,"Password encrypted");

crypto.pbkdf2Sync('password','salt',100000,1024,'sha512');
console.log(Date.now()-start,"Password encrypted");

crypto.pbkdf2Sync('password','salt',100000,1024,'sha512');
console.log(Date.now()-start,"Password encrypted");

crypto.pbkdf2Sync('password','salt',100000,1024,'sha512');
console.log(Date.now()-start,"Password encrypted");

//--------------------------------------------Asynchronous Exection---------------------------------
// crypto.pbkdf2('password','salt',100000,1024,'sha512',()=>{
//     console.log(Date.now()-start,"Password encrypted");
// })
// crypto.pbkdf2('password','salt',100000,1024,'sha512',()=>{
//     console.log(Date.now()-start,"Password encrypted");
// })
// crypto.pbkdf2('password','salt',100000,1024,'sha512',()=>{
//     console.log(Date.now()-start,"Password encrypted");
// })
// crypto.pbkdf2('password','salt',100000,1024,'sha512',()=>{
//     console.log(Date.now()-start,"Password encrypted");
// })
});

console.log("Hello from the top-level code");