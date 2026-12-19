//ubah isi array 
const harga = [10000, 20000, 30000, 40000];
const pajak = 10;

                         
const harga_baru = harga.map(function(nilai){
        let hargasetelahdiskon;
        let hargaDiskon = nilai * pajak / 100;
        hargasetelahdiskon = nilai + hargaDiskon;
        return hargasetelahdiskon;
    })

console.log("harga setelah diskon: " + harga_baru)