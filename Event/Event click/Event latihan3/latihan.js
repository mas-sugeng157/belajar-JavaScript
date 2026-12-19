//JAVASCRIPT
const input = document.getElementById("angka");
const tombol = document.getElementById("tombol");
const hasil = document.getElementById("hasil");
tombol.addEventListener("click", function(){
    let Input = Number(input.value);
    if(Input % 2 === 0){
     hasil.textContent = `angka ${Input} adalah Genap`;
    }
    else{
     hasil.textContent = `angka ${Input} adalah Ganjil`;
    }
})