let data = Number(prompt("masukkan angka: "));
function cekLulus(data){
    if(data >= 75){
        return "lulus";
    }
    else{
        return "tidak lulus";
    }
}
let hasil = cekLulus(data)
console.log(`nilai ${data} --> dinyatakan ${hasil}`)
