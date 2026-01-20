// server.js
const express = require('express');
const app = express();

// เพิ่ม middleware เพื่อให้อ่าน JSON body ได้
app.use(express.json());

app.get('/', (req,res) => {
    res.send('Hello Git Workshop!');
});

// เพิ่ม POST /login
app.post('/login', (req, res) => {
    res.send('Login Success');
});

app.listen(3000, () => console.log('Run!'));