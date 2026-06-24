let jam = 7; // ganti jam
let menit = 39; // ganti menit
let detik = 43;

detik = detik + 1;
if (detik === 60) {
    detik = 0;
    menit = menit + 1;
}
if (menit === 60) {
    menit = 0;
    jam = jam + 1;
}
if (jam === 24) {
    jam = 0;
}

console.log(`Jam baru: ${jam.toString().padStart(2,'0')}:${menit.toString().padStart(2,'0')}:${detik.toString().padStart(2,'0')}`);