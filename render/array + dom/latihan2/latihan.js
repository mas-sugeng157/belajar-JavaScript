//JAVASCRIPT
const data = []
const input_nama = document.getElementById("nama");
const tombol = document.getElementById("tombol");
const daftar = document.getElementById("daftar");
tombol.addEventListener("click", function(){
    if(input_nama.value.trim() === ""){
        return;
    }
    const data_baru = {
        nama: input_nama.value,
        selesai: false
    }
    data.push(data_baru)
    input_nama.value = "";
    rendertodos(data);
})
function rendertodos(arraydata){
    daftar.innerHTML = "";
    arraydata.forEach(function(Item_data, index){
        const item = document.createElement("p");
        item.textContent = Item_data.nama;

        const tombol_selesai = document.createElement("button");
        tombol_selesai.textContent = "Selesai";

        const tombol_hapus = document.createElement("button")
        tombol_hapus.textContent = "Hapus";

        const tombol_edit = document.createElement("button")
        tombol_edit.textContent = "Edit";

        tombol_selesai.addEventListener("click", function(){
             Item_data.selesai = !Item_data.selesai;
             if(Item_data.selesai){
                item.classList.add("selesai")
             }
             else{
                item.classList.remove("selesai")
             }
        })
        tombol_hapus.addEventListener("click", function(){
            data.splice(index, 1)
            rendertodos(data)
        })
        tombol_edit.addEventListener("click", function(){
            const Nama_baru = prompt("nama_baru", Item_data.nama)
            if( Nama_baru.trim() === ""){
                return;
            }
            Item_data.nama = Nama_baru.trim();
            rendertodos(data)
        })
        const wadah_perdata = document.createElement("div")
        wadah_perdata.append(item, tombol_selesai, tombol_hapus, tombol_edit)
        daftar.append(wadah_perdata)
    })
}