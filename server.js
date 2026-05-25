const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

// Frontend'in Backend'e sorunsuz istek atabilmesi için gerekli (CORS Politikası)
app.use(cors());
app.use(express.json());

const usersFile = path.join(__dirname, 'users.json');
let users = []; 

// Başlangıçta kayıtlı kullanıcıları dosyadan oku
if (fs.existsSync(usersFile)) {
    const fileData = fs.readFileSync(usersFile, 'utf8');
    if (fileData) users = JSON.parse(fileData);
}

app.post('/register', (req, res) => {
    const { username, email, password } = req.body;
    
    // Aynı kullanıcı adından var mı kontrolü
    if (users.find(u => u.username === username)) {
        return res.json({ success: false, message: "Bu kullanıcı adı zaten alınmış!" });
    }
    
    users.push({ username, email, password });
    
    // Yeni kullanıcıyı dosyaya (Node.js tarafına kalıcı olarak) kaydet
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
    
    res.json({ success: true, message: "Kayıt işlemi başarılı! Şimdi giriş yapabilirsiniz." });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) res.json({ success: true, message: "Hoşgeldiniz, " + username + "!" });
    else res.json({ success: false, message: "Kullanıcı adı veya şifre hatalı!" });
});

app.listen(3000, () => console.log("Sunucu http://localhost:3000 adresinde başarıyla başlatıldı."));