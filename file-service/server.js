const express = require('express');

const app = express();

app.get('/', (req,res) => {
    res.send('File Service is Running');
});

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Server is Running on ${PORT}`);
});

