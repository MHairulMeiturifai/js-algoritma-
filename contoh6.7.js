let jam = 55; // ganti jam kerja di sini
let upahNormal = 2000;
let upahLembur = 3000;
let gaji;

if (jam <= 48) {
    gaji = jam * upahNormal;
} else {
    let jamLembur = jam - 48;
    gaji = (48 * upahNormal) + (jamLembur * upahLembur);
}

console.log(`Jam kerja : ${jam} jam`);
console.log(`Upah mingguan : $${gaji.toFixed(2)}`);