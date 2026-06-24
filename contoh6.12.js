let nama = "Budi";
let golongan = "C";
let jam = 20;

let upahPerJam;
if (golongan === "A") upahPerJam = 4000;
else if (golongan === "B") upahPerJam = 5000;
else if (golongan === "C") upahPerJam = 6000;
else if (golongan === "D") upahPerJam = 7500;
else upahPerJam = 0;

let gaji;
if (jam <= 48) {
    gaji = jam * upahPerJam;
} else {
    let jamLembur = jam - 48;
    gaji = (48 * upahPerJam) + (jamLembur * 3000);
}

console.log(`Nama : $${nama}`);
console.log(`Golongan : $${golongan}`);
console.log(`Jam kerja : ${jam} jam`);
console.log(`Gaji mingguan : $${gaji.toFixed(2)}`);