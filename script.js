
const produk = [
    {
        nama: "Kaos Oversize Premium",
        kategori: "Baju",
        harga: 85000,
        gambar: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        nama: "Kemeja Casual Pria",
        kategori: "Baju",
        harga: 125000,
        gambar: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        nama: "Jaket Denim Pria",
        kategori: "Baju",
        harga: 175000,
        gambar: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        nama: "Hoodie Casual",
        kategori: "Baju",
        harga: 150000,
        gambar: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
    },
    {
        nama: "Celana Jeans Pria",
        kategori: "Celana",
        harga: 160000,
        gambar: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
    },
    {
        nama: "Celana Chino",
        kategori: "Celana",
        harga: 135000,
        gambar: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"
    },
    {
        nama: "Celana Cargo",
        kategori: "Celana",
        harga: 145000,
        gambar: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500"
    },
    {
        nama: "Celana Formal",
        kategori: "Celana",
        harga: 180000,
        gambar: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500"
    }
];

let keranjang = [];

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function tampilkanProduk() {
    const list = document.getElementById("produk-list");
    const kategori = document.getElementById("kategori").value;
    const cari = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    const hasil = produk.filter(item => {
        return (kategori === "Semua" || item.kategori === kategori)
        && item.nama.toLowerCase().includes(cari);
    });

    if (hasil.length === 0) {
        list.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }

    hasil.forEach((item) => {
        const index = produk.indexOf(item);

        list.innerHTML += `
            <div class="produk">
                <img src="${item.gambar}" alt="${item.nama}"
                onerror="this.src='https://placehold.co/500x500?text=Produk'">
                <div class="produk-info">
                    <h3>${item.nama}</h3>
                    <p class="harga">${formatRupiah(item.harga)}</p>
                    <button onclick="tambahKeranjang(${index})">
                        + Tambah ke Keranjang
                    </button>
                </div>
            </div>
        `;
    });
}

function tambahKeranjang(index) {
    keranjang.push(produk[index]);

    document.getElementById("jumlah").textContent = keranjang.length;

    alert(produk[index].nama + " berhasil ditambahkan!");
}

function lihatKeranjang() {
    if (keranjang.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    let total = 0;
    let daftar = "KERANJANG BELANJA\n\n";

    keranjang.forEach((item, index) => {
        daftar += `${index + 1}. ${item.nama} - ${formatRupiah(item.harga)}\n`;
        total += item.harga;
    });

    daftar += `\nTOTAL: ${formatRupiah(total)}`;

    const pesan = confirm(daftar + "\n\nApakah ingin checkout melalui WhatsApp?");

    if (pesan) {
        const nomor = "6281234567890";
        const text = encodeURIComponent(
            daftar + "\nSaya ingin memesan produk ini."
        );

        window.open(`https://wa.me/${nomor}?text=${text}`, "_blank");
    }
}

tampilkanProduk();
