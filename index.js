// HINTS:
// 1. Import express and axios
import express from 'express';
import axios from 'axios';
// 2. Create an express app and set the port number.
const app = express();
const port = 3000;

// 3. Use the public folder for static files.
app.use(express.static("public"));

// 4. When the user goes to the home page it should render the index.ejs file.
app.get('/', (req,res)=> {
    const rahasia = [
    {name: 'Zein', msg: 'Saya pernah mencuri mangga milik pak sholeh'},
    {name: 'Abdi', msg: 'Masih menyimpan foto mantan'},
    {name: 'Godel', msg: 'Jual beras buat main PS'},
    {name: 'Argo', msg: 'Makan gorengan 5 bayarnya 3'},
    {name: 'Faiz', msg: 'Bolos sekolah buat main warnet'},
    {name: 'Yoga', msg: 'BAB di jalur pendakian'},
    {name: 'Albert', msg: 'Makan babi di kolong meja'}
    ];

    const randomSecret = Math.floor(Math.random()*rahasia.length);
    res.render('index.ejs', {user: rahasia[randomSecret].name, secret: rahasia[randomSecret].msg});
})
// 5. Use axios to get a random secret and pass it to index.ejs to display the
// secret and the username of the secret.

// 6. Listen on your predefined port and start the server.
app.listen(port, ()=> {
    console.log(`Server running in port ${port}`);
});
