## ERROR = is not a function 
Pesan error: Uncaught TypeError: setItems.map is not a function
            Misi2_Awalan latihan2.jsx:19
            React 13
            performReactRefresh 
        latihan2.jsx:19:24
Penyebab error: kesalahan type data yang harusnya memanggil array malah memanggail function
Kode error: 
    ---Logika
    const [items, setItems] = useState(["beras", "Telur"])
    const tambah_barang = () => {
        if(inputValue.trim () === "")return;
        setItems([...items, setInputValue]) "<--FUNGSI YANG DIMAKSUD"
        setInputValue("")
    }
    ---penampil web
  <ul>
            {setItems.map((items, index) =>( "<-- salah type data yang seharunya array malah fungsi"
                <li key={index}> {items}</li>
            ))}
        </ul>
----------------------------------------------------
Solusi:   
        ---Logika
    const [items, setItems] = useState(["beras", "Telur"]) 
    const tambah_barang = () => {
        if(inputValue.trim () === "")return;
        setItems([...items, setInputValue]) "<--FUNGSI YANG DIMAKSUD"
        setInputValue("")
    }
    ---penampil web
  <ul>
            {items.map((items, index) =>( "<-- variabel state yang benar"
                <li key={index}> {items}</li>
            ))}
        </ul>

Alasan benar : si variabel     const [items, setItems] = useState(["beras", "Telur"])
 pada setItems akan berbagai isi data jika dia satu variabl dengan fungsi pengambil dan penambah state setItems

## = Transform failed with 1 error: [PARSE_ERROR] Unexpected token
• Kategori: Syntax / Parse Error (kesalahan penulisan sintaks JSX sebelum kode dijalankan).
• Penyebab Umum: Struktur tag JSX tidak seimbang atau tidak valid—misalnya ada <div> yang belum ditutup dengan </div>, salah menulis tag penutup <div/>, atau ada karakter/tanda kurung yang tidak sesuai aturan JSX.
• Dampak: Proses build atau hot reload Vite gagal saat transform file (pada kasus ini src/misi/latihan3.jsx), sehingga aplikasi tidak bisa dirender.
• Solusi Singkat: Periksa dan rapikan pasangan tag pembuka dan penutup JSX (pastikan setiap tag kontainer ditutup dengan benar), lalu simpan ulang file.

