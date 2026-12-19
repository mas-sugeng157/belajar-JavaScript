const produk = [
    { nama: "Laptop", harga: 5000000, stok: 10 },
    { nama: "Mouse", harga: 150000, stok: 20 },
    { nama: "Keyboard", harga: 300000, stok: 15 }
];
function Tampilkan_produk(produk){
    produk.forEach(function(per_produk, urutan){
        console.log("-----produk ke " + (urutan + 1 + "-----"))
        console.log(`nama ${per_produk.nama}`)
        console.log(`harga ${per_produk.harga}`)
        console.log(`stok ${per_produk.stok}`)
        console.log("")
    })
};
console.log(Tampilkan_produk(produk));
