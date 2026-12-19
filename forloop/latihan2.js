const nilai = [72, 91, 68, 87, 95, 79];
let terbesar = nilai[0];
for(let i = 1; i < nilai.length; i++){
    if (nilai[i] > terbesar){
        terbesar = nilai[i]
    }
}
console.log(terbesar)

let terkecil = nilai[0];
for(let i = 1; i < nilai.length; i++){
    if (nilai[i] < terkecil){
        terkecil = nilai[i]
    }
}
console.log(terkecil)