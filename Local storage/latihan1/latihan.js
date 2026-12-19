const Input_nama = document.getElementById("Input_nama");
const simpan_nama = document.getElementById("simpan");
const Tampilkan_nama = document.getElementById("Tampilkan");
const hasil = document.getElementById("hasil");
simpan_nama.addEventListener("click", function(){
    const nama = Input_nama.value
    localStorage.setItem("nama", nama);
})
Tampilkan_nama.addEventListener("click", function(){
    const nama = localStorage.getItem("nama");
    hasil.textContent = nama;
    
})