//JAVASCRIPT
const input = document.getElementById("angka");
const tombol = document.getElementById("tombol");
const hasil = document.getElementById("hasil");

tombol.addEventListener("click", function(){
    let Input = Number(input.value)
    hasil.textContent = Input;
})