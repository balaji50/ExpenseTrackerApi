const http = require('http');
const routes = require('./router');

const server = http.createServer(routes.handler);
server.listen(3000);