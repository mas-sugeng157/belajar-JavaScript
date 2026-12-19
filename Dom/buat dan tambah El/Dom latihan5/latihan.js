//JAVASCRIPT
const input_nama = document.getElementById("nama")
const daftar = document.getElementById("daftar")
const Tambah = document.getElementById("tambah")
Tambah.addEventListener("click", function(){
    if(input_nama.value.trim() === ""){
        alert("Nama harus di isi");
        return;
    }
    const item = document.createElement("p");
    item.textContent = input_nama.value;
    daftar.append(item);
    input_nama.value = "";

})
