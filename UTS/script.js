// DATA PRODUK
const produk = [
    {nama:"Paracetamol", harga:8000, img:"gambar/paracetamol.jpeg"},
    {nama:"Vitamin C", harga:15000, img:"gambar/vitamin.jpeg"},
    {nama:"Masker Medis", harga:20000, img:"gambar/masker.jpeg"},
    {nama:"Perban Luka", harga:10000, img:"gambar/perban.jpeg"},
    {nama:"Termometer", harga:32000, img:"gambar/termometer.jpeg"}
];

let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];
let total = keranjang.reduce((s, p) => s + p.harga, 0);

// generate produk
const list = document.getElementById("produkList");
produk.forEach((p,i)=>{
    list.innerHTML += `
    <div class="produk-card">
        <img src="${p.img}">
        <h3>${p.nama}</h3>
        <p>Rp ${p.harga}</p>
        <button class="btn-add" onclick="addToCart(${i})">+ Keranjang</button>
    </div>`;
});

function saveCart() {
    localStorage.setItem("keranjang", JSON.stringify(keranjang));
}

// add keranjang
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

// tampil keranjang
function updateCart(){
    const ul = document.getElementById("keranjangItems");
    ul.innerHTML = "";
    keranjang.forEach((item,i)=>{ ul.innerHTML += `<li>${item.nama} - Rp ${item.harga}</li>`; });
    document.getElementById("total").innerText = total;
}

updateCart();

// ========= CHECKOUT WhatsApp =========
const nomorWA = "089609036954";

function formatPesan(){
    let pesan = "Halo Apotek Sehat Farma,%20saya%20ingin%20pesan:%0A%0A";
    keranjang.forEach((item,i)=> pesan += `${i+1}. ${item.nama} - Rp ${item.harga}%0A`);
    pesan += `%0ATotal: Rp ${total}%0A%0ATerima kasih.`;
    return pesan;
}

document.getElementById("checkoutBtn").onclick = ()=>{
    if(keranjang.length === 0) return alert("Keranjang masih kosong!");
    
    let url = `https://wa.me/${nomorWA}?text=${formatPesan()}`;
    window.open(url,"_blank");

    keranjang = [];
    total = 0;
    saveCart();
    updateCart();
};

// dark mode
document.getElementById("themeBtn").onclick = ()=>{
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
};

// Apply saved theme
const savedTheme = localStorage.getItem("theme");
if(savedTheme) document.body.className = savedTheme;
