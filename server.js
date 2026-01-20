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
    const { username, password } = req.body;
    // ตัวอย่างการเช็คข้อมูลเบื้องต้น
    if (username === 'admin' && password === '1234') {
        res.status(200).send({ message: 'Login Successful!' });
    } else {
        res.status(401).send({ message: 'Login Failed!' });
    }
});
app.listen(3000, () => console.log('Run!'));