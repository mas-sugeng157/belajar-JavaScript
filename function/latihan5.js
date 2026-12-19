const harga = [100000, 50000, 200000];
const diskon = 20;
function hitungDiskonSemua(harga, diskon){
    let harga_total =0;
    let Total_diskon = 0;
    for(let i = 0; i < harga.length; i++){
        harga_total += harga[i]
        let totalperbarang = harga[i] * diskon / 100;
        Total_diskon += totalperbarang;
    }
    return harga_total - Total_diskon;
}
console.log(hitungDiskonSemua(harga, diskon))