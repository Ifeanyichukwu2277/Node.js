// file-system.js
const fs = require('fs');

// PART 1 — Create welcome.txt and write "Hello Node" into it
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) {
    console.log('Error creating file:', err);
    return;
  }
  console.log('welcome.txt created successfully!');

  // PART 2 — Read from welcome.txt and log the content
  fs.readFile('welcome.txt', 'utf8', (err, data) => {
    if (err) {
      console.log('Error reading file:', err);
      return;
    }
    console.log('File content:', data);
  });
});