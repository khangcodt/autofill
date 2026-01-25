const { encrypt, decrypt} = require('./secrets');

// Test mã hóa password
const testPassword = 'tuancdp2016';
const encrypted = encrypt(testPassword);
const encryptedPwd = '014cbbdba80a3f22133d15c0ba3f87dd';
const decrypted = decrypt(encryptedPwd);
console.log('Password gốc:', testPassword);
console.log('Password đã mã hóa:', encrypted);
console.log('Password đã giải mã:', decrypted);