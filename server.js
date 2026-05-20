const express = require('express');
const path = require('path');
const app = express();

// Serve index.html when opening http://localhost:3000
app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(3000, function() {
    console.log("Node frontend server running on port 3000");
});