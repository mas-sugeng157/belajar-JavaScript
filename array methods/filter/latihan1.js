//pengecekan data tanpa tulis manual if else

const nilai = [55, 80, 72, 90, 60, 85];
const jumlah_lulus = nilai.filter(function(nilai_perRaport){
        return nilai_perRaport >= 75; //<----- contoh penggunaannya langsung ke kondisi 
})
console.log("data nilai siswa lulus: " + jumlah_lulus); 