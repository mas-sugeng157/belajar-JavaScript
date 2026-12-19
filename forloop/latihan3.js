const nilai = [72, 91, 68, 87, 95, 79];
let lulus = 0;
let tidak_lulus = 0;
for(let i = 0; i < nilai.length; i++){
    if(nilai[i] >= 75){
        lulus++;
    }
    else{
        tidak_lulus++;
    }
}
console.log(`jumlah siswa lulus adalah ${lulus}`)
console.log(`jumlah siswa tidak lulus adalah ${tidak_lulus}`)
