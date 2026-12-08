const http = require('http');
const fs = require('fs');
let students = [];
try { students = JSON.parse(fs.readFileSync('students.json')); } catch(e){}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin','*');
  if(req.url === '/api/students' && req.method === 'GET'){
    res.end(JSON.stringify(students)); return;
  }
  if(req.url === '/api/students' && req.method === 'POST'){
    let body=''; req.on('data',c=>body+=c); req.on('end',()=>{
      students.push(JSON.parse(body));
      fs.writeFileSync('students.json', JSON.stringify(students));
      res.end('saved');
    }); return;
  }
  let file = req.url === '/' ? 'index.htm' : req.url.slice(1);
  try { res.end(fs.readFileSync(file)); } catch(e){ res.end('File not found'); }
});
server.listen(3000, ()=> console.log('Server running on http://localhost:3000'));