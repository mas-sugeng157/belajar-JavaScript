const nilai = [72, 91, 68, 87, 95, 79];
console.log("data siswa: ")
for(let i = 0; i < nilai.length; i++){
    if(nilai[i] >= 75){
        console.log(`${nilai[i]} --> lulus`)
    }
    else{
        console.log(`${nilai[i]} --> tidak lulus`)
    }
}