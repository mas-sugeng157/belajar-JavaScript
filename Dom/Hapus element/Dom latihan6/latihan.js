//JAVASCRIPT
const input_nama = document.getElementById("nama")
const daftar = document.getElementById("daftar")
const Tambah = document.getElementById("tambah")
Tambah.addEventListener("click", function(){
    if(input_nama.value.trim() === ""){
        alert("nama harus diisi")
        return;
    }
    const tombol_hapus = document.createElement("button")
    tombol_hapus.textContent = "Hapus";
    const item = document.createElement("p")
    item.textContent = input_nama.value;
    const wadahsementara = document.createElement("div")
    tombol_hapus.addEventListener("click", function(){
        wadahsementara.remove()
    })
    wadahsementara.append(item, tombol_hapus)
    daftar.append(wadahsementara)
    input_nama.value = "";  
})