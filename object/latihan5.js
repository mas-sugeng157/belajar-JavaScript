const produk = [
    { nama: "Laptop", harga: 5000000, stok: 10 },
    { nama: "Mouse", harga: 150000, stok: 20 },
    { nama: "Keyboard", harga: 300000, stok: 15 },
    { nama: "Monitor", harga: 2000000, stok: 0 }
];
const Data_Baru = produk.filter(
    function(Per_produk){
        return Per_produk.stok > 0
    })
    .map(function(Per_Produk){
        return Per_Produk.nama
        
    })
console.log(Data_Baru)