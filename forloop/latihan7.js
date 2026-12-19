const nilai = [55, 80, 92, 67, 74, 88, 91, 60, 45, 79];
let Total = 0;
let Tertinggi = nilai[0];
let Terendah = nilai[0];
let lulus = 0;
let tidak_lulus = 0;
let Rata_rata = 0;
let bawah_Rata_rata = 0;
for(let i = 0; i < nilai.length; i++){
    Total += nilai[i];
    //mencari nilai tertinggi dan terendah
    if(nilai[i] > Tertinggi){
        Tertinggi = nilai[i];
    }
    else if(nilai[i] < Terendah){
        Terendah = nilai[i];
    }

    //mencari jumlah lulus dan tidak lulus
    if(nilai[i] >= 75){
        lulus++;
    }
    else{
        tidak_lulus++;
    }
    
    
}
//mencari data siswa diubawah rata rata
Rata_rata = Total / nilai.length
for(let i = 0;i < nilai.length; i++ ){
    if(Rata_rata > nilai[i]){
        bawah_Rata_rata++;
    }

}
console.log("jumlah nilai: " + nilai.length)
console.log("total nilai" + Total)
console.log("Rata-rata" + Rata_rata)
console.log("Nilai tertinggi: " + Tertinggi)
console.log("Nilai terendah: " + Terendah)
console.log("jumlah lulus: " + lulus)
console.log("jumlah tidak lulus: " + tidak_lulus)
console.log("nilai dibawah rata rata: " + bawah_Rata_rata )