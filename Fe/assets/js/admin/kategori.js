(() => {
    let listKategori = [];

    document.addEventListener('DOMContentLoaded', async () => {
        await muatDaftarKategori();

        document.getElementById('cari-kategori-table').addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            const filtered = listKategori.filter((k) => k.nama_kategori.toLowerCase().includes(q));
            renderTabelKategori(filtered);
        });

        document.getElementById('btn-tambah-modal').addEventListener('click', () => {
            bukaModalKategori('Tambah Kategori Baru');
        });

        document.getElementById('btn-tutup-modal').addEventListener('click', tutupModalKategori);
        document.getElementById('btn-batal-modal').addEventListener('click', tutupModalKategori);

        document.getElementById('tbody-kategori').addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-action]');
            if (!btn) return;
            const id = Number(btn.dataset.id);
            const kategori = listKategori.find((item) => Number(item.id_kategori) === id);
            if (!kategori) return;

            if (btn.dataset.action === 'edit') {
                editKategori(kategori);
            } else if (btn.dataset.action === 'delete') {
                konfirmasiHapusKategori(kategori);
            }
        });

        document.getElementById('form-data-kategori').addEventListener('submit', async (e) => {
            e.preventDefault();
            const id = document.getElementById('input-id-kategori').value;
            const nama = document.getElementById('input-nama-kategori').value.trim();
            const deskripsi = document.getElementById('input-deskripsi-kategori').value.trim();

            if (!nama) {
                tampilkanToast('Nama kategori wajib diisi.', 'galat');
                return;
            }

            const res = await API.simpanKategori({
                id_kategori: id ? parseInt(id, 10) : undefined,
                nama_kategori: nama,
                deskripsi: deskripsi
            });

            if (res && res.sukses) {
                tampilkanToast(res.pesan || 'Kategori berhasil disimpan.', 'sukses');
                tutupModalKategori();
                await muatDaftarKategori();
            } else {
                tampilkanToast(res.pesan || 'Gagal menyimpan kategori.', 'galat');
            }
        });
    });

    async function muatDaftarKategori() {
        try {
            const res = await API.getKategori();
            if (res && res.data) {
                listKategori = res.data;
                document.getElementById('total-kategori-count').textContent = listKategori.length;
                renderTabelKategori(listKategori);
            }
        } catch (e) {
            console.error('Error load kategori:', e);
        }
    }

    function renderTabelKategori(data) {
        const tbody = document.getElementById('tbody-kategori');
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" class="py-8 text-center text-slate-400 text-xs">Tidak ada data kategori.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map((k) => `
            <tr class="hover:bg-slate-50/60 transition-colors">
                <td class="py-3.5 px-4 font-semibold text-slate-900">#${k.id_kategori}</td>
                <td class="py-3.5 px-4 font-bold text-slate-800">${escapeHtml(k.nama_kategori)}</td>
                <td class="py-3.5 px-4 text-slate-600 text-xs">${escapeHtml(k.deskripsi || '-')}</td>
                <td class="py-3.5 px-4 text-center">
                    <div class="flex items-center justify-center gap-2">
                        <button type="button" data-action="edit" data-id="${k.id_kategori}" class="p-1.5 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-slate-100 transition" title="Edit">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </button>
                        <button type="button" data-action="delete" data-id="${k.id_kategori}" class="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition" title="Hapus">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function bukaModalKategori(judul) {
        document.getElementById('modal-form-judul').textContent = judul;
        bukaModalEl('modal-kategori-form');
    }

    function tutupModalKategori() {
        tutupModalEl('modal-kategori-form', 'form-data-kategori', ['input-id-kategori']);
    }

    function editKategori(k) {
        document.getElementById('input-id-kategori').value = k.id_kategori;
        document.getElementById('input-nama-kategori').value = k.nama_kategori;
        document.getElementById('input-deskripsi-kategori').value = k.deskripsi || '';

        bukaModalKategori('Edit Data Kategori #' + k.id_kategori);
    }

    function konfirmasiHapusKategori(k) {
        bukaDialogKonfirmasi({
            judul: 'Hapus Kategori?',
            pesan: `Apakah Anda yakin ingin menghapus kategori "${k.nama_kategori}"?`,
            tipe: 'bahaya',
            teksKonfirmasi: 'Ya, Hapus',
            onKonfirmasi: async () => {
                const res = await API.hapusKategori(k.id_kategori);
                if (res && res.sukses) {
                    tampilkanToast(res.pesan || 'Kategori berhasil dihapus.', 'sukses');
                    await muatDaftarKategori();
                } else {
                    tampilkanToast(res.pesan || 'Gagal menghapus kategori.', 'galat');
                }
            }
        });
    }
})();
