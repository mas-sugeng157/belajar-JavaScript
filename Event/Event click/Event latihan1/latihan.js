const judul = document.getElementById("judul");
const hasil = document.getElementById("hasil");
const Tombol = document.getElementById("Tombol");
Tombol.addEventListener("click", function(){
    hasil.textContent = judul.value
})