//Javascript
const input_nama = document.getElementById("nama");
const input_umur = document.getElementById("umur");
const hasil = document.getElementById("hasil");
const Tombol = document.getElementById("Tombol");
Tombol.addEventListener("click", function(){
    let nama = input_nama.value;
    let umur = Number(input_umur.value);
    if(input_umur.value.trim() === "" || nama.trim() === ""){
    hasil.textContent = `data harus diisi`;
    hasil.classList.add("eror");
    hasil.classList.remove("succes");
    }
    else if(umur >= 17){
        hasil.textContent = `halo, ${nama}. kamu sudah memenuhi syarat`;
        hasil.classList.add("succes");
        hasil.classList.remove("eror");
    }
    else{
        hasil.textContent = `halo, ${nama}. kamu belum memenuhi syarat`;
        hasil.classList.add("eror")
        hasil.classList.remove("succes");
    }
})