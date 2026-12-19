const Input_nama = document.getElementById("nama")
const tambah_data = document.getElementById("tambah_data")

const Input_cari = document.getElementById("Cari")
const Cari_data = document.getElementById("Cari_data")

const daftar = document.getElementById("daftar")

const Data = []

tambah_data.addEventListener("click", function(){
    if(Input_nama.value.trim() === ""){
        return;
    }
    const Data_baru = {
        nama: Input_nama.value,
        selesai: false
    }
    Data.push(Data_baru);
    Input_nama.value = "";
    rendertodos(Data)

})
function rendertodos(arraydata){
    daftar.innerHTML = "";
    arraydata.forEach(function(Item_data, index){
        const Nama = document.createElement("p");
        Nama.textContent = Item_data.nama;
        
        const Selesai = document.createElement("button");
        Selesai.textContent = "Selesai";
        Selesai.addEventListener("click", function(){
            Nama.classList.toggle("selesai")
        })
        
        const Hapus = document.createElement("button");
        Hapus.textContent = "Hapus";
        Hapus.addEventListener("click", function(){
            const index_asli = Data.indexOf(da)
            Data.splice(index, 1)
            rendertodos(Data)
        })
        
        const Edit = document.createElement("button");
        Edit.textContent = "Edit";
        Edit.addEventListener("click", function(){
            const Edit_nama = prompt("masukkan nama", Item_data.nama);
            if(Edit_nama === null && Edit_nama.trim() === ""){
                alert("perubahan dibatalkan atau input tidak valid")
                return;
            }
            Item_data.nama = Edit_nama.trim();
            rendertodos(Data)
            
        })
        const wadah_sementara = document.createElement("div")
        wadah_sementara.append(Nama, Selesai, Hapus, Edit)
        daftar.append(wadah_sementara);
    })
}


//-----------------Searcing---------------//
Input_cari.addEventListener("input", function(){

    const hasil = Data.filter(function(Item){
    return Item.nama.toLowerCase().includes(Input_cari.value.toLowerCase())
        })
        rendertodos(hasil)
})
