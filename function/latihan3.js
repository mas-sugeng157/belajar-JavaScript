const nilai = [80, 75, 90, 85];
function hitungRataRata(nilai){
    let total = 0;
    for(let i = 0; i < nilai.length;i++){
        total += nilai[i]
    }
    return total / nilai.length
}
console.log(hitungRataRata(nilai));