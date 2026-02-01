const net = require('net');

const server = net.createServer((socket) => {
  socket.write('Hello TCP client!');
  socket.end();
});

server.listen(4000, () => {
  console.log('TCP server running on port 4000');
});