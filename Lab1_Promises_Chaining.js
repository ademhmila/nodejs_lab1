const fs = require('fs').promises;

// Create test files first
const event1 = JSON.stringify({ id: 1, title: 'Tech Conference', date: '2024-03-15' });
const event2 = JSON.stringify({ id: 2, title: 'Web Workshop', date: '2024-04-20' });
const event3 = JSON.stringify({ id: 3, title: 'AI Summit', date: '2024-05-10' });

Promise.all([
    fs.writeFile('event1.json', event1),
    fs.writeFile('event2.json', event2),
    fs.writeFile('event3.json', event3)
]).then(() => {
    console.log('Test files created');
    
    // Now read them
    fs.readFile('event1.json', 'utf8')
        .then(data1 => {
            console.log('Successfully read file with promises:');
            console.log('Data:', data1);
            return fs.readFile('event2.json', 'utf8'); // Return a new promise to read the second file  
        })
        .then(data2 => {
            console.log('Successfully read second file with promises:');
            console.log('Data:', data2);
            return fs.readFile('event3.json', 'utf8'); // Return a new promise to read the third file   
        })
        .then(data3 => {
            console.log('Successfully read third file with promises:');
            console.log('Data:', data3);
        })
        .catch(error => {
            console.log('Error reading file:', error.message);
        });
}).catch(error => {
    console.log('Error creating files:', error.message);
});

console.log('File reading started (promise created)...');       
    