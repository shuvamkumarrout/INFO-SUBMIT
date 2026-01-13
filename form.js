// const fs=require('fs')
// const path=require('path')
// const http=require('http')
// const server=http.createServer((req,res)=>{
//     if(req.url==='/index.htm'){
//         res.writeHead(200,{'content-type':'text/html'})
//         res.send('<h1>home page</h1>')
//     }
//     else{
//         res.writeHead(200,{'content-type':'text/html'})
//         res.end('<h1> page not found</h1>')

//     }
// })
// server.listen(5000,err=>{
//     if(err) throw err;
//     console.log('server is running in 5000 port number');
    
// })

const http = require('http');
const fs = require('fs');
const path = require('path');


const server = http.createServer((req, res) => {
    console.log(`Request for ${req.url}`);

    // If root, serve index.htm
    let filePath = req.url === '/' ? 'index.htm' : req.url;

    // Build absolute path
    const absPath = path.join(__dirname, filePath);

    // Get file extension
    const extname = path.extname(absPath);

    // Set content type based on extension
    let contentType = 'text/html';
    if (extname === '.css') contentType = 'text/css';
    else if (extname === '.js') contentType = 'text/javascript';

    // Read and serve the file
    fs.readFile(absPath, (err, data) => {
        if (err) {
            res.writeHead(404, {'Content-Type': 'text/html'});
            res.end('<h1>404 - File Not Found</h1>');
        } else {
            res.writeHead(200, {'Content-Type': contentType});
            res.end(data);
        }
    });
});

server.listen(5000, () => {
    console.log('server running in 5000 port number');
});

