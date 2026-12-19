const masukkan_data = document.getElementById("masukkan_data");
const save_input = document.getElementById("save_input");
const Tampilkan = document.getElementById("Tampilkan");

let data = JSON.parse(localStorage.getItem("data_input")) || []

save_input.addEventListener("click", () => {
    data.push(masukkan_data.value)
    localStorage.setItem("data_input", JSON.stringify(data))
    masukkan_data.value = "";
    Tampilkan_Ulang(data)

})

function Tampilkan_Ulang(data){
    Tampilkan.innerHTML = "";
    data.forEach(function(Item){
        const wadah = document.createElement("p")
        wadah.textContent = Item;
        Tampilkan.appendChild(wadah)
    })
}


