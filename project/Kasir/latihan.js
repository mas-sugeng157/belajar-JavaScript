let antrian = []
const input_data = document.getElementById("input_data")
const Tampilkan = document.getElementById("daftar_antrian")
document.getElementById("add_item").addEventListener("click", function(){
    
    if (input_data.value.trim() !== "") {
    antrian.push(input_data.value)
    input_data.value = "";
    TampilkanUlang(antrian)
    }
})
document.getElementById("delete_item_early").addEventListener("click", function(){
    antrian.shift()
    TampilkanUlang(antrian)
})


function TampilkanUlang(antrian){
    Tampilkan.innerHTML = "";
    antrian.forEach(function(per_item){
        let item = document.createElement('p');
        item.textContent = per_item;
        Tampilkan.appendChild(item);
    })
};