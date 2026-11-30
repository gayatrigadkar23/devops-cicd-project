
const test = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('../index');

test('Application should return successful response', async () => {
    const server = createServer();

    await new Promise(resolve => server.listen(0, resolve));

    const port = server.address().port;

    try {
        const response = await fetch(`http://127.0.0.1:${port}`);
        const body = await response.text();

        assert.equal(response.status, 200);
        assert.match(body, /Welcome to My DevOps Project!/);

    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});
