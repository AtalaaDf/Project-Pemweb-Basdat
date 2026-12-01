(() => {
    let detailProduk = null;

    document.addEventListener('DOMContentLoaded', async () => {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');

        if (!id) {
            tampilkanStateGalat();
            return;
        }

        try {
            const res = await API.getProdukDetail(id);
            if (res && res.sukses && res.data) {
                detailProduk = res.data;
                renderDetailProduk(detailProduk);
                muatProdukTerkait(detailProduk.id_produk);
            } else {
                tampilkanStateGalat();
            }
        } catch (e) {
            console.error('Error load detail:', e);
            tampilkanStateGalat();
        }

        const inputQty = document.getElementById('input-qty');
        const btnKurang = document.getElementById('btn-kurang-qty');
        const btnTambah = document.getElementById('btn-tambah-qty');
        const btnBeli = document.getElementById('btn-beli-sekarang');
        const btnKeranjang = document.getElementById('btn-tambah-keranjang');

        if (btnKurang && inputQty) {
            btnKurang.addEventListener('click', () => {
                const val = parseInt(inputQty.value, 10) || 1;
                if (val > 1) inputQty.value = val - 1;
            });
        }

        if (btnTambah && inputQty) {
            btnTambah.addEventListener('click', () => {
                const val = parseInt(inputQty.value, 10) || 1;
                const maxStok = detailProduk ? Number(detailProduk.stok) : 99;
                if (val < maxStok) inputQty.value = val + 1;
            });
        }

        if (btnBeli && inputQty) {
            btnBeli.addEventListener('click', () => {
                if (!detailProduk) return;
                const qty = parseInt(inputQty.value, 10) || 1;
                window.location.href = `pesan.html?produk_id=${detailProduk.id_produk}&jumlah=${qty}`;
            });
        }

        if (btnKeranjang && inputQty) {
            btnKeranjang.addEventListener('click', () => {
                if (!detailProduk) return;
                const qty = parseInt(inputQty.value, 10) || 1;
                Cart.tambahProduk({
                    id_produk: detailProduk.id_produk,
                    nama_produk: detailProduk.nama_produk,
                    harga: detailProduk.harga,
                    nama_kategori: detailProduk.nama_kategori || 'Elektronik'
                }, qty);
            });
        }
    });

    function renderDetailProduk(p) {
        document.title = `${p.nama_produk} | Digimart`;
        document.getElementById('breadcrumb-produk').textContent = p.nama_produk;
        document.getElementById('text-id-produk').textContent = p.id_produk;
        document.getElementById('text-nama-produk').textContent = p.nama_produk;
        document.getElementById('text-harga-produk').textContent = formatRupiah(p.harga);
        document.getElementById('text-stok-unit').textContent = p.stok;
        document.getElementById('label-kategori-badge').textContent = p.nama_kategori || 'Elektronik';

        if (p.deskripsi) {
            document.getElementById('text-deskripsi-produk').textContent = p.deskripsi;
        }

        const badgeStok = document.getElementById('badge-stok-status');
        const btnBeli = document.getElementById('btn-beli-sekarang');
        if (Number(p.stok) <= 0 && badgeStok && btnBeli) {
            badgeStok.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200';
            badgeStok.textContent = 'Stok Habis';
            btnBeli.disabled = true;
            btnBeli.classList.add('opacity-50', 'cursor-not-allowed');
        }
    }

    function tampilkanStateGalat() {
        document.getElementById('konten-detail').classList.add('hidden');
        document.getElementById('state-galat-detail').classList.remove('hidden');
    }

    async function muatProdukTerkait(idSekarang) {
        try {
            const res = await API.getProduk();
            if (!res || !res.data) return;

            const terkait = res.data
                .filter((p) => Number(p.id_produk) !== Number(idSekarang))
                .slice(0, 4);

            const grid = document.getElementById('grid-produk-terkait');
            if (grid && terkait.length > 0) {
                grid.innerHTML = terkait.map((p) => `
                    <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 hover-lift transition">
                        <div class="h-32 bg-[#F8FAFC] rounded-xl flex items-center justify-center text-indigo-400">
                            <svg class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                        <h4 class="font-bold text-sm text-slate-800 line-clamp-1 hover:text-indigo-600 transition">
                            <a href="detail-produk.html?id=${p.id_produk}">${escapeHtml(p.nama_produk)}</a>
                        </h4>
                        <div class="font-extrabold text-sm text-indigo-600">${formatRupiah(p.harga)}</div>
                        <a href="detail-produk.html?id=${p.id_produk}" class="block w-full py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs text-center hover:bg-slate-200 transition">
                            Lihat Detail
                        </a>
                    </div>
                `).join('');
            }
        } catch (e) {
            console.error('Error load terkait:', e);
        }
    }
})();
