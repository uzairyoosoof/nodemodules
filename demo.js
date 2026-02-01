const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const buffer = Buffer.from('Hello');
const EventEmitter = require('events');
const dns = require('dns');
const { exec } = require('child_process');

// 1. fs
fs.writeFileSync('hello.txt', 'Hello Node.js!');
console.log('fs:', fs.readFileSync('hello.txt', 'utf8'));

// 2. path
console.log('path:', path.basename('/home/user/file.txt'));

// 3. os
console.log('os platform:', os.platform());
console.log('CPU cores:', os.cpus().length);

// 4. crypto
const hash = crypto.createHash('sha256').update('password123').digest('hex');
console.log('crypto hash:', hash);

// 5. buffer
console.log('buffer raw:', buffer);
console.log('buffer string:', buffer.toString());

// 6. events
const emitter = new EventEmitter();
emitter.on('greet', (name) => console.log(`events: Hello, ${name}!`));
emitter.emit('greet', 'Uzair');

// 7. dns
dns.lookup('example.com', (err, address) => {
  if (err) throw err;
  console.log('dns lookup:', address);
});

// 8. child_process
exec('node -v', (err, stdout) => {
  if (err) throw err;
  console.log('child_process node version:', stdout.trim());
});