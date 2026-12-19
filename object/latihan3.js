const produk = [
    { nama: "Laptop", harga: 5000000, stok: 10 },
    { nama: "Mouse", harga: 150000, stok: 20 },
    { nama: "Keyboard", harga: 300000, stok: 15 },
    { nama: "Monitor", harga: 2000000, stok: 0 }
];
const produk_mahal = produk.filter(function(per_produk){
    return per_produk.harga >= 1000000;
})
function Tampilkan(produk_mahal){
    produk_mahal.forEach(function(Per_Produk_Mahal, index){
        console.log(`produk ke ${index + 1}`);
        console.log(`Nama: ${Per_Produk_Mahal.nama}`);
        console.log(`Harga: ${Per_Produk_Mahal.harga}`);
        console.log("  ")
        
    })
}
console.log("-----Produk mahal-----")
Tampilkan(produk_mahal)