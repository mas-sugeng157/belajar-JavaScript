//hanya cek semua data dan akhirnya ketemu satu program berhenti
const nilai = [55, 68, 72, 81, 90, 60];
const cari_data = nilai.find(function(nilai_perRaport){
    return nilai_perRaport >= 80 //<--- contoh penggnaan
})
console.log(cari_data)