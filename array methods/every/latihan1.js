//semua isiarray wajib memenuhi syarat 
const nilai = [80, 85, 90, 75, 88];
const cari_data = nilai.every(function(nilai_perRaport){
    return nilai_perRaport >= 75 //<--- contoh penggnaan
})
console.log("apakah semua lulus? " + cari_data)