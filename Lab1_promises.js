const fs= require('fs').promises;

console.log('===== Reading file with promises =====\n');

// Create a promise to read the file
function readEventFile(filename) {
    return fs.readFile(filename, 'utf8')
        .then(data => {
            try {
                return JSON.parse(data);
            } catch (err) {
                throw err;
}})
        .catch(error => {   
            console.log('X Error reading file:', error.message);
            throw error;
        });
}       
// Use the promise 
readEventFile('sample.txt')
    .then(data => {
        console.log(' Successfully read file with promises:');
        console.log(' data:', data);    
    })
    .catch(error => {
        console.log('X Final error handler:', error.message);

    })
    .finally(() => {
        console.log('operation completed (either success or failure)');
    }); 
    console.log('File reading started (promise created)...');
    
