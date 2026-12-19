
const data = []
const input_nama = document.getElementById("nama");
const tombol = document.getElementById("tombol");
const tampilkan = document.getElementById("Tampilkan");
const daftar = document.getElementById("daftar");
tombol.addEventListener("click", function(){
    if(input_nama.value.trim() === ""){
        alert("data harus di isi")
        return;
    }
    let array_sementara = {
        nama: input_nama.value,
        status: false
    }  
    data.push(array_sementara)
    input_nama.value = "";
})
tampilkan.addEventListener("click" , function(){
    rendertodos(data)
})
function rendertodos(todos){
    daftar.innerHTML = ""
    todos.forEach(function(per_nilai){
        let item = document.createElement("p")
        item.textContent = per_nilai.nama;
        daftar.appendChild(item)
    })

}