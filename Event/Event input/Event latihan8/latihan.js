//Javascript
const input_nama = document.getElementById("nama");
const hasil = document.getElementById("hasil");
input_nama.addEventListener("input", function(){
    hasil.textContent = `Halo, ${input_nama.value}`
})
