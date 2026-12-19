//JAVASCRIPT
const input_nama = document.getElementById("nama");
const Tambah = document.getElementById("Tambah");
const tampilkan = document.getElementById("Tampilkan");
const daftar = document.getElementById("daftar");
let data =JSON.parse(localStorage.getItem("todo")) || []
Todo_otomatis(data)
Tambah.addEventListener("click", function(){
    if(input_nama.value.trim() === ""){
        alert("data harus di isi")
        return;
    }
    let array_sementara = {
        nama: input_nama.value,
        status: false
    }  
    data.push(array_sementara)
    localStorage.setItem("todo", JSON.stringify(data))
    input_nama.value = "";

})
function Todo_otomatis(Item_Data){
        data.forEach(function(Item_data){
        const wadah = document.createElement("p")
        wadah.textContent = Item_data.nama;
        daftar.append(wadah)
    })
}
tampilkan.addEventListener("click" , function(){
    const ambil_data = JSON.parse(localStorage.getItem("todo")) 
    data.forEach(function(Item_data){
        const wadah = document.createElement("p")
        wadah.textContent = Item_data.nama;
        daftar.append(wadah)
    })
})
