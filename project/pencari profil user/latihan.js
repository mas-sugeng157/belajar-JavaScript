const Tampilkan = document.getElementById("Tampilkan")
const box_tampilkan = document.getElementById("box_tampilkan")

const ambil_data = async() => {
    box_tampilkan.innerHTML = '<p>sedang dimuat....<p>'
    const respon = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await respon.json()
    box_tampilkan.innerHTML = "";
    data.forEach(function(item_user){
        const wadah = document.createElement("p")
        wadah.textContent = item_user.name
        box_tampilkan.appendChild(wadah)
        }
    )
}

Tampilkan.addEventListener("click", ambil_data)


