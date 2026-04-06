//Lab1_eventLoop.js

console.log('* Step 1: I run First(synchronous code)');

setTimeout(() => {
    console.log('* Step 3: I run after 1 second (macro task)');
}, 1000);

Promise.resolve().then(() => {
    console.log('* Step 2 : I run before setTimeout (micro task)')})
    .then(() => console.log('promise 1'))
    .then(() => console.log('promise 2'))
    .then(() => console.log('promise 3'));


console.log('* Step 4: I run Second (synchronous code)');
// Expected Output Order:
// * Step 1: I run First(synchronous code)
// * Step 4: I run Second (synchronous code)
// * Step 2 : I run before setTimeout (micro task)
// * Step 3: I run after 1 second delay (macro task)
