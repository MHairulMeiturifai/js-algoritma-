let bulan = 1;
let tahun = 2026;
let jumlahHari;

let kabisat = (tahun % 400 === 0) || (tahun % 4 === 0 && tahun % 100 !== 0);

if (bulan === 1 || bulan === 3 || bulan === 5 || bulan === 7 || bulan === 8 || bulan === 10 || bulan === 12) {
    jumlahHari = 31;
} else if (bulan === 4 || bulan === 6 || bulan === 9 || bulan === 11) {
    jumlahHari = 30;
} else if (bulan === 2) {
    jumlahHari = kabisat ? 29 : 28;
} else {
    jumlahHari = 0;
}

console.log(`Bulan ${bulan} tahun $${tahun} jumlah harinya: ${jumlahHari} hari`);