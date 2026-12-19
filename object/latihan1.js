const data = {
    nama: "laptop",
    harga: 5000000,
    stok: 10
};
console.log("-----data sebelum diubah-----")
console.log("nama barang: " + data.nama)
console.log("harga barang: " + data.harga)
console.log("jumlah barang: " + data.stok)

console.log(" ")
console.log("-----data sesudah diubah-----")
data.harga -= 500000;
data.stok -= 2;
console.log("nama barang: " + data.nama)
console.log("harga barang: " + data.harga)
console.log("jumlah barang: " + data.stok)