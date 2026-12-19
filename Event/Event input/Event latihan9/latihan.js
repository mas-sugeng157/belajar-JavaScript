//Javascript
const input_nama = document.getElementById("nama");
const hasil = document.getElementById("hasil");
input_nama.addEventListener("input", function(){
    let nama = input_nama.value;
    if(input_nama.value.trim() === ""){
        hasil.textContent = "Nama harus di isi!"
    }
    else{
        hasil.textContent = `Hallo, ${nama}`
    }
})