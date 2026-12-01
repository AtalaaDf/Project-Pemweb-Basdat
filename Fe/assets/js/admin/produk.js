(() => {
    let listProduk = [];

    document.addEventListener('DOMContentLoaded', async () => {
        await Promise.all([muatKategoriOption(), muatDaftarProduk()]);

        document.getElementById('cari-produk-table').addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            const filtered = listProduk.filter((p) =>
                p.nama_produk.toLowerCase().includes(q) ||
                (p.nama_kategori || '').toLowerCase().includes(q)
            );
            renderTabelProduk(filtered);
        });

        document.getElementById('btn-tambah-modal').addEventListener('click', () => {
            bukaModalProduk('Tambah Produk Baru');
        });

        document.getElementById('btn-tutup-modal').addEventListener('click', tutupModalProduk);
        document.getElementById('btn-batal-modal').addEventListener('click', tutupModalProduk);

        document.getElementById('tbody-produk').addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-action]');
            if (!btn) return;
            const id = Number(btn.dataset.id);
            const produk = listProduk.find((item) => Number(item.id_produk) === id);
            if (!produk) return;

            if (btn.dataset.action === 'edit') {
                editProduk(produk);
            } else if (btn.dataset.action === 'delete') {
                konfirmasiHapusProduk(produk);
            }
        });

        document.getElementById('form-data-produk').addEventListener('submit', async (e) => {
            e.preventDefault();
            const id = document.getElementById('input-id-produk').value;
            const nama = document.getElementById('input-nama-produk').value.trim();
            const id_kategori = document.getElementById('input-kategori-produk').value;
            const harga = parseFloat(document.getElementById('input-harga-produk').value);
            const stok = parseInt(document.getElementById('input-stok-produk').value, 10);

            if (!nama) {
                tampilkanToast('Nama produk wajib diisi.', 'galat');
                return;
            }

            const payload = {
                id_produk: id ? parseInt(id, 10) : undefined,
                nama_produk: nama,
                id_kategori: id_kategori ? parseInt(id_kategori, 10) : null,
                harga: harga,
                stok: stok
            };

            const res = await API.simpanProduk(payload);
            if (res && res.sukses) {
                tampilkanToast(res.pesan || 'Data produk berhasil disimpan.', 'sukses');
                tutupModalProduk();
                await muatDaftarProduk();
            } else {
                tampilkanToast(res.pesan || 'Gagal menyimpan data.', 'galat');
            }
        });
    });

    async function muatKategoriOption() {
        try {
            const res = await API.getKategori();
            if (res && res.data) {
                const select = document.getElementById('input-kategori-produk');
                select.innerHTML = '<option value="">-- Pilih Kategori --</option>' +
                    res.data.map((k) => `<option value="${k.id_kategori}">${escapeHtml(k.nama_kategori)}</option>`).join('');
            }
        } catch (e) {
            console.error('Error load kategori option:', e);
        }
    }

    async function muatDaftarProduk() {
        try {
            const res = await API.getProduk();
            if (res && res.data) {
                listProduk = res.data;
                document.getElementById('total-produk-count').textContent = listProduk.length;
                renderTabelProduk(listProduk);
            }
        } catch (e) {
            console.error('Error load produk master:', e);
        }
    }

    function renderTabelProduk(data) {
        const tbody = document.getElementById('tbody-produk');
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-slate-400 text-xs">Tidak ada data produk ditemukan.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map((p) => `
            <tr class="hover:bg-slate-50/60 transition-colors">
                <td class="py-3.5 px-4 font-semibold text-slate-900">#${p.id_produk}</td>
                <td class="py-3.5 px-4 font-medium text-slate-800">${escapeHtml(p.nama_produk)}</td>
                <td class="py-3.5 px-4 text-slate-600">
                    <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                        ${escapeHtml(p.nama_kategori || 'Tanpa Kategori')}
                    </span>
                </td>
                <td class="py-3.5 px-4 text-right font-semibold text-indigo-600">${formatRupiah(p.harga)}</td>
                <td class="py-3.5 px-4 text-center">
                    <span class="font-bold ${p.stok > 0 ? 'text-slate-800' : 'text-rose-600'}">${p.stok}</span>
                </td>
                <td class="py-3.5 px-4 text-center">
                    <div class="flex items-center justify-center gap-2">
                        <button type="button" data-action="edit" data-id="${p.id_produk}" class="p-1.5 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-slate-100 transition" title="Edit">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </button>
                        <button type="button" data-action="delete" data-id="${p.id_produk}" class="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition" title="Hapus">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function bukaModalProduk(judul = 'Tambah Produk Baru') {
        document.getElementById('modal-form-judul').textContent = judul;
        bukaModalEl('modal-produk-form');
    }

    function tutupModalProduk() {
        tutupModalEl('modal-produk-form', 'form-data-produk', ['input-id-produk']);
    }

    function editProduk(p) {
        document.getElementById('input-id-produk').value = p.id_produk;
        document.getElementById('input-nama-produk').value = p.nama_produk;
        document.getElementById('input-kategori-produk').value = p.id_kategori || '';
        document.getElementById('input-harga-produk').value = p.harga;
        document.getElementById('input-stok-produk').value = p.stok;

        bukaModalProduk('Edit Data Produk #' + p.id_produk);
    }

    function konfirmasiHapusProduk(p) {
        bukaDialogKonfirmasi({
            judul: 'Hapus Produk?',
            pesan: `Apakah Anda yakin ingin menghapus "${p.nama_produk}"? Data yang sudah pernah dipesan tidak dapat dihapus.`,
            tipe: 'bahaya',
            teksKonfirmasi: 'Ya, Hapus',
            onKonfirmasi: async () => {
                const res = await API.hapusProduk(p.id_produk);
                if (res && res.sukses) {
                    tampilkanToast(res.pesan || 'Produk berhasil dihapus.', 'sukses');
                    await muatDaftarProduk();
                } else {
                    tampilkanToast(res.pesan || 'Gagal menghapus produk.', 'galat');
                }
            }
        });
    }
})();
