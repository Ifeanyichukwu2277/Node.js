// password-generator.js
const generator = require('generate-password');

function generatePassword() {
  const password = generator.generate({
    length:     16,      // how many characters long
    numbers:    true,    // include numbers
    symbols:    true,    // include symbols like !@#$
    uppercase:  true,    // include uppercase letters
    lowercase:  true,    // include lowercase letters
    strict:     true,    // make sure every type is included
  });

  console.log('Generated Password:', password);
  return password;
}

generatePassword();