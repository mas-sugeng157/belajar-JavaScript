const produk = [
    { nama: "Laptop", harga: 5000000 },
    { nama: "Mouse", harga: 150000 },
    { nama: "Keyboard", harga: 300000 }
];
const pajak = 10;
const Data_Baru = produk.map(function(Per_Produk){
    let Harga_Pajak = Per_Produk.harga * pajak / 100
    return {
         nama: Per_Produk.nama,
         harga: Per_Produk.harga - Harga_Pajak
        }
    
})
console.log(Data_Baru)