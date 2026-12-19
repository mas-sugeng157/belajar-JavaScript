const hitungTotal = ([80, 75, 90, 85]);
let total = 0;
function Total(nilai){
    let total = 0;
    nilai.forEach(function(angka){
        total += angka;
    });
    return total;
}
console.log("Total: " + Total(hitungTotal))


