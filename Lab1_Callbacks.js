// Lab1_Callbacks.js
//Callbacks are how Node.js used handles asynchronous operations.

const fs = require('fs');

console.log('Start reading a file...');

function readEventFile(filename, callback) {
    fs.readFile(filename, 'utf8', (error, data) => {
        if (error) {
            callback(error, null);  
        } else {
            try{
                const eventData = JSON.parse(data);
                callback(null, eventData);
            } catch (parseError) {
                callback(parseError, null); 

            }
        }
    });
}
// using the callback :
readEventFile('sample.txt', (error, data) => {
    if (error) {
        console.log('Error :', error.message); 
    }else{
        console.log('Events data:', data);
    }
});
/*//this is A Callback
//The seconde parameter is a function that runs Latter

fs.readFile('Lab 1/sample.txt', 'utf8', (error, data) => {
    //this function RUNS when the file is completely read
    if (error) {
        console.log('X Error ', error.message);
    }else {
        console.log('File content:');
        console.log(data);
    }   
});
console.log('File reading started(still waiting for it to finish)...');

*/

