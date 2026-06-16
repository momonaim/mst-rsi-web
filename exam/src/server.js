// src/server.js
const express = require('express');
const app = express();
require('dotenv').config()
var cors = require('cors')
const port = process.env.PORT || 3333;
const scraper = require('./scraper');


app.use(cors())

// Enable JSON parsing middleware
app.use(express.json());

// middleware for routes
app.use('/api', scraper);

// Server listening
server = app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// Export server for testing
module.exports = server;