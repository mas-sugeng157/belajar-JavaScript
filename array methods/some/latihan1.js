// cek semua data, apakah setidakmya minimal satu data memenuhi syarat maka hasil true
const nilai = [55, 68, 72, 81, 90, 60];
const cari_data = nilai.some(function(nilai_perRaport){
    return nilai_perRaport < 60 //<--- contoh penggnaan
})
console.log(cari_data)