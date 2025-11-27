/* ======================================
   DATA PRODUK
====================================== */

const produk = [
    {nama:"Paracetamol", harga:8000, img:"gambar/paracetamol.jpeg"},
    {nama:"Vitamin C", harga:15000, img:"gambar/vitamin.jpeg"},
    {nama:"Masker Medis", harga:20000, img:"gambar/masker.jpeg"},
    {nama:"Perban Luka", harga:10000, img:"gambar/perban.jpeg"},
    {nama:"Termometer", harga:32000, img:"gambar/termometer.jpeg"},
    {nama:"Jarum Suntik", harga:50000, img:"gambar/jarum suntik.jpg"},
    {nama:"Kursi Roda", harga:200000, img:"gambar/Kursiroda.jpeg"},
    {nama:"Madu", harga:25000, img:"gambar/madu.jpg"},
    {nama:"Obat Sirup", harga:15000, img:"gambar/obat sirup.jpeg"},
    {nama:"Sarung Tangan Medis", harga:10000, img:"gambar/sarung tangan.jpg"},
    {nama:"Tensimeter", harga:60000, img:"gambar/Tensimeter.jpg"},
    {nama:"TestPack", harga:30000, img:"gambar/testpack.jpeg"},
    {nama:"Timbangan Digital", harga:85000, img:"gambar/timbangan badan.jpg"},
    {nama:"Alkohol", harga:10000, img:"gambar/alkohol.jpg"},
    {nama:"Glukometer", harga:150000, img:"gambar/glukometer.jpg"},
    {nama:"Hand Sanitizer", harga:20000, img:"gambar/hand sanitizer.jpg"},
    {nama:"Nebulizer", harga:1700000, img:"gambar/nebulizer.jpg"},
    {nama:"Plaster", harga:10000, img:"gambar/plaster.jpeg"},
    {nama:"Stetoskop", harga:400000, img:"gambar/stetoskop.jpg"},
    {nama:"Koolfever", harga:23000, img:"gambar/koolfever.jpg"}
];


/* ======================================
   KERANJANG
====================================== */

let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];
let total = keranjang.reduce((s, p) => s + p.harga, 0);

// tampilkan produk
const list = document.getElementById("produkList");
produk.forEach((p,i)=>{
    list.innerHTML += `
        <div class="produk-card">
            <img src="${p.img}">
            <h3>${p.nama}</h3>
            <p>Rp ${p.harga}</p>
            <button class="btn-add" onclick="addToCart(${i})">+ Keranjang</button>
        </div>
    `;
});

function saveCart() {
    localStorage.setItem("keranjang", JSON.stringify(keranjang));
}

function addToCart(i){
    keranjang.push(produk[i]);
    total += produk[i].harga;
    saveCart();
    updateCart();

    const notif = document.createElement("div");
    notif.className = "notif";
    notif.innerText = `${produk[i].nama} ditambahkan 🛒`;
    document.body.appendChild(notif);
    setTimeout(()=>notif.remove(),1800);
}

function updateCart(){
    const ul = document.getElementById("keranjangItems");
    ul.innerHTML = "";

    keranjang.forEach((item,i)=>{
        ul.innerHTML += `<li>${item.nama} - Rp ${item.harga}</li>`;
    });

    document.getElementById("total").innerText = total;
}
updateCart();


/* ======================================
   CHECKOUT WhatsApp + SIMPAN RIWAYAT
====================================== */

const nomorWA = "089609036954";

function formatPesan(){
    let pesan = "Halo Apotek Sehatku ,%20saya%20ingin%20pesan:%0A%0A";
    keranjang.forEach((item,i)=> pesan += `${i+1}. ${item.nama} - Rp ${item.harga}%0A`);
    pesan += `%0ATotal: Rp ${total}%0A%0ATerima kasih.`;
    return pesan;
}

document.getElementById("checkoutBtn").onclick = ()=>{

    if(keranjang.length === 0) 
        return alert("Keranjang masih kosong!");

    if(!currentUser) 
        return alert("Silakan login terlebih dahulu sebelum checkout.");

    let url = `https://wa.me/${nomorWA}?text=${formatPesan()}`;
    window.open(url,"_blank");

    // simpan ke riwayat
    simpanRiwayat();

    // reset keranjang
    keranjang = [];
    total = 0;
    saveCart();
    updateCart();
};


/* ======================================
   DARK MODE
====================================== */

document.getElementById("themeBtn").onclick = ()=>{
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
};

const savedTheme = localStorage.getItem("theme");
if(savedTheme) document.body.className = savedTheme;


/* ======================================
   LOGIN - LOGOUT
====================================== */

let currentUser = localStorage.getItem("userLogin");

function updateAuthUI() {
    const loginLink = document.getElementById("loginLink");
    const logoutLink = document.getElementById("logoutLink");

    if (currentUser) {
        loginLink.style.display = "none";
        logoutLink.style.display = "block";
    } else {
        loginLink.style.display = "block";
        logoutLink.style.display = "none";
    }
}
updateAuthUI();

function loginUser() {
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    if (username === "" || password === "") {
        alert("Username dan password harus diisi!");
        return;
    }

    localStorage.setItem("userLogin", username);
    currentUser = username;

    alert("Login berhasil!");
    updateAuthUI();
    closeLoginModal();
}

function logoutUser() {
    localStorage.removeItem("userLogin");
    currentUser = null;

    alert("Berhasil logout.");
    updateAuthUI();
}


/* ======================================
   RIWAYAT PEMBELIAN
====================================== */

function simpanRiwayat() {
    if (!currentUser) return;

    let riwayat = JSON.parse(localStorage.getItem("riwayatPembelian")) || [];

    riwayat.push({
        user: currentUser,
        items: [...keranjang],
        total: total,
        tanggal: new Date().toLocaleString()
    });

    localStorage.setItem("riwayatPembelian", JSON.stringify(riwayat));
}

function tampilRiwayat() {
    const box = document.getElementById("riwayatBox");
    let data = JSON.parse(localStorage.getItem("riwayatPembelian")) || [];

    box.innerHTML = "";

    data.forEach((r, i) => {
        if (r.user === currentUser) {
            box.innerHTML += `
                <div class="riwayat-item">
                    <h3>Pembelian ${i + 1}</h3>
                    <p><b>Tanggal:</b> ${r.tanggal}</p>
                    <p><b>Total:</b> Rp ${r.total}</p>
                    <ul>
                        ${r.items.map(item => `<li>${item.nama} - Rp ${item.harga}</li>`).join("")}
                    </ul>
                </div>
            `;
        }
    });
}
