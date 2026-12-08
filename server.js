const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  let file = req.url === '/' ? 'index.htm' : req.url.slice(1);
  // Remove ? query if any
  file = file.split('?')[0];
  const filePath = path.join(__dirname, file);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/plain'});
      res.end('Not Found');
      return;
    }
    let type = 'text/html';
    if (file.endsWith('.js')) type = 'text/javascript';
    if (file.endsWith('.css')) type = 'text/css';
    res.writeHead(200, {'Content-Type': type});
    res.end(data);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('Server running on ' + PORT));
