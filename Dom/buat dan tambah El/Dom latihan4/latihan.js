//JAVASCRIPT
const input_nama = document.getElementById("nama")
const daftar = document.getElementById("daftar")
const Tambah = document.getElementById("tambah")
Tambah.addEventListener("click", function(){
    const item = document.createElement("p");
    item.textContent = input_nama.value;
    daftar.append(item);

})
