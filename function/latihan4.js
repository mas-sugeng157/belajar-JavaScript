const harga = 100000
const diskon = 20
function hitungDiskon(harga, diskon){
    return harga * diskon / 100
}
console.log(harga - hitungDiskon(harga, diskon));