//JAVASCRIPT
const form = document.getElementById("formDaftar");
const input_nama = document.getElementById("nama");
const input_umur = document.getElementById("umur");
const hasil = document.getElementById("hasil");
form.addEventListener("submit", function(event){
    event.preventDefault();
    let umur = input_umur.value.trim();
    let nama = input_nama.value.trim();
    if(input_nama.value.trim() === "" || input_umur.value.trim() === "" ){
        hasil.textContent = "Data harus di isi!"
        hasil.classList.add("erorr")
        return;
    }
    else{
        umur = Number(umur)
    }
    if(umur < 0 || umur > 120){
        hasil.textContent = `Umur tidak valid`
        hasil.classList.add("erorr")
    
        return;
    }
    
    if(umur >= 17 ){
        hasil.textContent = `Hallo, ${nama}. kamu memenuhi syarat`
        hasil.classList.remove("erorr");
        hasil.classList.add("success")
    
    
    }
    else{
        hasil.textContent = `Hallo, ${nama}. kamu belum memenuhi syarat`
        hasil.classList.add("erorr");
        hasil.classList.remove("success")
    }

})
