const todos = [];

const input_nama = document.getElementById("nama");
const tombol_tambah = document.getElementById("tambah");
const daftar = document.getElementById("daftar");
tombol_tambah.addEventListener("click", function(){
    if(input_nama.value.trim() === ""){
        return;
    }
    let nama = input_nama.value;
    let data = {
        nama: nama,
        selesai: false
    }
    todos.push(data)
    input_nama.value = "";
    console.log(todos)
})