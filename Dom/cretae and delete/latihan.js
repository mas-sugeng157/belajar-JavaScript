//JAVASCRIPT
const input_nama = document.getElementById("nama");
const tombol_tambah = document.getElementById("tombol");
const daftar = document.getElementById("daftar");
tombol_tambah.addEventListener("click", function(){
    if(input_nama.value.trim() === ""){
        alert("nama harus di isi")
        return;
    }
    const Item_nama = document.createElement("p")
    nama.textContent = input_nama.value;
    const tombol_selesai = document.createElement("button");
    tombol_selesai.textContent = "Selesai";
    const tombol_hapus = document.createElement("button");
    tombol_hapus.textContent = "Hapus";
    const sementara = document.createElement("div");
    tombol_selesai.addEventListener("click", function(){
        Item_nama.classList.toggle("selesai");
    })
    tombol_hapus.addEventListener("click", function(){
        sementara.remove()
    })
    sementara.append(Item_nama, tombol_selesai, tombol_hapus);
    daftar.append(sementara);
    input_nama.value = "";

})