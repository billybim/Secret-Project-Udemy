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
console.log(`Nama ${rahasia[randomSecret].name} dan rahasianya ini ${rahasia[randomSecret].msg}`);