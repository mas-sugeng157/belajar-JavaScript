const Cari = document.getElementById("Cari")
const Cari_data = document.getElementById("Cari_data")
const box_tampilkan = document.getElementById("box_tampilkan")
const box_tampilkan_favorit = document.getElementById("box_tampilkan_favorit")

let data_favorit = JSON.parse(localStorage.getItem("Data_Favorit")) || [];
let array_data = JSON.parse(localStorage.getItem("daftar_nama")) || [];
 
const Data = async () => {
    box_tampilkan.textContent = "Sedang dimuat"
    const Permintaan = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await Permintaan.json()
    array_data = data
    localStorage.setItem("daftar_nama", JSON.stringify(array_data))
    box_tampilkan.textContent = "";
    Tampilkan(array_data)
}
const Tampilkan = (Data) => {
    box_tampilkan.textContent = "";
    Data.forEach(item => {
        const Tempat_item = document.createElement("p")
        Tempat_item.textContent = item.name
        const btnfav = document.createElement("button")
        btnfav.textContent = data_favorit.includes(item.name) ? "Hapus Favorit" : "add favorit";
        btnfav.addEventListener("click", () => {
            let statusFav = data_favorit.includes(item.name);
            if(statusFav === true){
                let posisi = data_favorit.indexOf(item.name)
                data_favorit.splice(posisi, 1)
                btnfav.textContent = "Add Favorit";
            }
            else{
                data_favorit.push(item.name)
                alert("Telah Ditambahkan Ke Favorit!")
                btnfav.textContent = "Hapus Favorit";
                
            }
            
            localStorage.setItem("Data_Favorit", JSON.stringify(data_favorit));
        })

        const wadah = document.createElement("div")
        wadah.append(Tempat_item, btnfav)
        box_tampilkan.appendChild(wadah)
        
    })
}

Cari.addEventListener("input", () => {
    const hasilFilter = array_data.filter(item => {
        return item.name.toLowerCase().includes(Cari.value.toLowerCase())
    })
    Tampilkan(hasilFilter)
})


Data()
