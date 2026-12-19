// JAVASCRIPT
const input_nama = document.getElementById("nama");
const input_umur = document.getElementById("umur");
const tombol = document.getElementById("tombol");
const hasil = document.getElementById("hasil");
tombol.addEventListener("click", function(){
    let umur = Number(input_umur.value)
    let nama = input_nama.value
    if(nama.trim() === ""){
        hasil.textContent = `data harus diisi`

    }
    else if(umur >= 17){
        hasil.textContent = `Halo, ${nama}. kamu memenuhi syarat`
    }
    else{
        hasil.textContent = `Halo, ${nama}. kamu belum memenuhi syarat`

    }
})