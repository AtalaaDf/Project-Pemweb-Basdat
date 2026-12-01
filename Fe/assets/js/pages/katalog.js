(() => {
    let semuaProduk = [];
    let kategoriTerpilih = '';
    let kataKunciCari = '';
    let opsiUrutkan = 'terbaru';

    document.addEventListener('DOMContentLoaded', async () => {
        const params = new URLSearchParams(window.location.search);
        if (params.get('kategori')) {
            kategoriTerpilih = params.get('kategori');
        }

        await muatKategoriKatalog();
        await muatDataProduk();

        const inputCari = document.getElementById('input-cari');
        const selectUrutkan = document.getElementById('select-urutkan');
        const btnReset = document.getElementById('btn-reset-filter');
        const gridProduk = document.getElementById('grid-produk');

        if (inputCari) {
            inputCari.addEventListener('input', (e) => {
                kataKunciCari = e.target.value.trim().toLowerCase();
                prosesDanRenderProduk();
            });
        }

        if (selectUrutkan) {
            selectUrutkan.addEventListener('change', (e) => {
                opsiUrutkan = e.target.value;
                prosesDanRenderProduk();
            });
        }

        if (btnReset) {
            btnReset.addEventListener('click', () => {
                kategoriTerpilih = '';
                kataKunciCari = '';
                if (inputCari) inputCari.value = '';
                if (selectUrutkan) selectUrutkan.value = 'terbaru';
                opsiUrutkan = 'terbaru';
                updateTombolPilAktif();
                prosesDanRenderProduk();
            });
        }

        pasangHandlerKeranjang(gridProduk, (id) =>
            semuaProduk.find((p) => Number(p.id_produk) === Number(id))
        );
    });

    async function muatKategoriKatalog() {
        try {
            const resKat = await API.getKategori();
            if (resKat && resKat.data) {
                renderPilKategori(resKat.data);
            }
        } catch (e) {
            console.error('Error load kategori:', e);
        }
    }

    async function muatDataProduk() {
        try {
            const res = await API.getProduk();
            if (res && res.data) {
                semuaProduk = res.data;
                prosesDanRenderProduk();
            }
        } catch (e) {
            console.error('Gagal mengambil data produk:', e);
        }
    }

    function renderPilKategori(kategoriList) {
        const kontainer = document.getElementById('list-pil-kategori');
        if (!kontainer) return;

        kategoriList.forEach((k) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-pil-kat px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition shrink-0';
            btn.dataset.kategori = k.nama_kategori;
            btn.textContent = k.nama_kategori;
            btn.addEventListener('click', () => {
                kategoriTerpilih = kategoriTerpilih === k.nama_kategori ? '' : k.nama_kategori;
                updateTombolPilAktif();
                prosesDanRenderProduk();
            });
            kontainer.appendChild(btn);
        });
        updateTombolPilAktif();
    }

    function updateTombolPilAktif() {
        const buttons = document.querySelectorAll('.btn-pil-kat');
        buttons.forEach((btn) => {
            const kat = btn.dataset.kategori;
            if (kat === kategoriTerpilih) {
                btn.className = 'btn-pil-kat px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#A6B4FC] text-[#0F172A] transition shrink-0';
            } else {
                btn.className = 'btn-pil-kat px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition shrink-0';
            }
        });

        const labelFilter = document.getElementById('label-filter-aktif');
        const boxFilter = document.getElementById('text-filter-aktif');
        if (!labelFilter || !boxFilter) return;

        if (kategoriTerpilih) {
            labelFilter.textContent = kategoriTerpilih;
            boxFilter.classList.remove('hidden');
        } else {
            boxFilter.classList.add('hidden');
        }
    }

    function prosesDanRenderProduk() {
        let hasil = [...semuaProduk];

        if (kategoriTerpilih) {
            hasil = hasil.filter((p) => (p.nama_kategori || '').toLowerCase() === kategoriTerpilih.toLowerCase());
        }

        if (kataKunciCari) {
            hasil = hasil.filter((p) =>
                (p.nama_produk || '').toLowerCase().includes(kataKunciCari) ||
                (p.nama_kategori || '').toLowerCase().includes(kataKunciCari)
            );
        }

        if (opsiUrutkan === 'harga_rendah') {
            hasil.sort((a, b) => Number(a.harga) - Number(b.harga));
        } else if (opsiUrutkan === 'harga_tinggi') {
            hasil.sort((a, b) => Number(b.harga) - Number(a.harga));
        } else if (opsiUrutkan === 'nama_asc') {
            hasil.sort((a, b) => a.nama_produk.localeCompare(b.nama_produk));
        } else {
            hasil.sort((a, b) => Number(b.id_produk) - Number(a.id_produk));
        }

        const grid = document.getElementById('grid-produk');
        const stateKosong = document.getElementById('state-kosong-produk');
        const countText = document.getElementById('text-jumlah-produk');

        if (countText) countText.textContent = hasil.length;
        if (!grid || !stateKosong) return;

        if (hasil.length === 0) {
            grid.innerHTML = '';
            stateKosong.classList.remove('hidden');
            return;
        }

        stateKosong.classList.add('hidden');
        grid.innerHTML = hasil.map(renderKartuProdukHtml).join('');
    }
})();
