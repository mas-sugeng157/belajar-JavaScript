const input_nominal = document.getElementById("input_nominal")
const btn_input_nominal = document.getElementById("btn_input_nominal")
const daftar_nominal = document.getElementById("daftar_nominal")
const btn_Total = document.getElementById("btn_Total")
const Total_nominal = document.getElementById("Total_nominal")
let array_nominal = []

const TampilkanUlangnominal = (array_nominal) => {
    daftar_nominal.innerHTML = "";
    array_nominal.forEach(function(item){
        const Item = document.createElement("p")
        Item.textContent = item
        daftar_nominal.appendChild(Item);

    })
}

btn_input_nominal.addEventListener("click", function(){
    if(input_nominal.value.trim() !== ""){
        array_nominal.push(Number(input_nominal.value))
        input_nominal.value = "";
        TampilkanUlangnominal(array_nominal)
    }
})

function penghitungan_Total(array_nominal){
    return array_nominal.reduce(function(penampung, angka){
        return penampung + Number(angka)
    }, 0)
}
btn_Total.addEventListener("click", function(){
    const hasil_total = penghitungan_Total(array_nominal)
    Total_nominal.textContent = hasil_total;
})