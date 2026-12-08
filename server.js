const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  let url = req.url.split('?')[0];
  let file = url === '/' ? 'index.htm' : url.slice(1);

  // Fix Teacher page - always use exact name
  if (file.toLowerCase() === 'teacher.htm') file = 'Teacher.htm';
  if (file.toLowerCase() === 'teacher.html') file = 'Teacher.htm';
  if (file.toLowerCase() === 'index.htm') file = 'index.htm';

  const filePath = path.join(__dirname, file);
  console.log('Request:', req.url, '->', filePath);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/plain'});
      res.end('Not Found: ' + file);
      return;
    }
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(data);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('Server running on ' + PORT));
