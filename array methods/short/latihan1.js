//urutkan data berdarakan 2 angka depan dan belakang
const nilai = [75, 90, 60, 85, 70];
const data_baru = nilai.sort(function(a, b){
    return a - b;
})
console.log(data_baru)