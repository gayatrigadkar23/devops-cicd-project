
const http = require('http');

function createServer() {
    return http.createServer((req, res) => {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.end(`
            <h1>Welcome to My DevOps Project!</h1>
            <h2>CI/CD Pipeline with GitHub Actions & Docker</h2>
            <p>My Node.js Application is Running Successfully.</p>
        `);
    });
}

if (require.main === module) {
    const server = createServer();

    server.listen(3000, () => {
        console.log('Server running at http://localhost:3000');
    });
}

module.exports = { createServer };
