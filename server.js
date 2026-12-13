const http = require('http');
const fs = require('fs');
const path = require('path');

const routes = {
    '/': 'index.html',
    '/about': 'about.html',
    '/contact': 'contact.html',
};

const server = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    const requestPath = req.url.split('?')[0];
    const isCss = requestPath === '/style.css';
    const page = Object.hasOwn(routes, requestPath) ? routes[requestPath] : null;

    const filePath = isCss
        ? path.join(__dirname, 'public', 'style.css')
        : path.join(__dirname, 'views', page || '404.html');

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('500 – Internal Server Error');
            return;
        }

        const statusCode = isCss || page ? 200 : 404;
        const contentType = isCss ? 'text/css' : 'text/html';

        res.writeHead(statusCode, {
            'Content-Type': `${contentType}; charset=utf-8`,
        });
        res.end(content);
    });
});

server.listen(3000, () => {
    console.log('Outfit Diary is running at http://localhost:3000');
});