// Create Easy reponse 
const express = require('express');
const os = require('os');
const app = express();
const port = 3000;


app.use('/', (req, res) => res.json({ message: `Hello World! from`, hostname: `${os.hostname()}` }));
app.listen(port, () => console.log(`Example app listening on port ${port}!`));