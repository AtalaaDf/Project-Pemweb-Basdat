(() => {
    let listPelanggan = [];

    document.addEventListener('DOMContentLoaded', async () => {
        await muatDaftarPelanggan();

        document.getElementById('cari-pelanggan-table').addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            const filtered = listPelanggan.filter((p) =>
                p.nama_pelanggan.toLowerCase().includes(q) ||
                (p.email || '').toLowerCase().includes(q) ||
                (p.no_hp || '').toLowerCase().includes(q)
            );
            renderTabelPelanggan(filtered);
        });

        document.getElementById('btn-tambah-modal').addEventListener('click', () => {
            bukaModalPelanggan('Tambah Pelanggan Baru');
        });

        document.getElementById('btn-tutup-modal').addEventListener('click', tutupModalPelanggan);
        document.getElementById('btn-batal-modal').addEventListener('click', tutupModalPelanggan);

        document.getElementById('tbody-pelanggan').addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-action]');
            if (!btn) return;
            const id = Number(btn.dataset.id);
            const pelanggan = listPelanggan.find((item) => Number(item.id_pelanggan) === id);
            if (!pelanggan) return;

            if (btn.dataset.action === 'edit') {
                editPelanggan(pelanggan);
            } else if (btn.dataset.action === 'delete') {
                konfirmasiHapusPelanggan(pelanggan);
            }
        });

        document.getElementById('form-data-pelanggan').addEventListener('submit', async (e) => {
            e.preventDefault();
            const id = document.getElementById('input-id-pelanggan').value;
            const nama = document.getElementById('input-nama-pelanggan').value.trim();
            const email = document.getElementById('input-email-pelanggan').value.trim();
            const no_hp = document.getElementById('input-nohp-pelanggan').value.trim();
            const alamat = document.getElementById('input-alamat-pelanggan').value.trim();

            if (!nama) {
                tampilkanToast('Nama pelanggan wajib diisi.', 'galat');
                return;
            }

            const res = await API.simpanPelanggan({
                id_pelanggan: id ? parseInt(id, 10) : undefined,
                nama_pelanggan: nama,
                email: email,
                no_hp: no_hp,
                alamat: alamat
            });

            if (res && res.sukses) {
                tampilkanToast(res.pesan || 'Data pelanggan berhasil disimpan.', 'sukses');
                tutupModalPelanggan();
                await muatDaftarPelanggan();
            } else {
                tampilkanToast(res.pesan || 'Gagal menyimpan data.', 'galat');
            }
        });
    });

    async function muatDaftarPelanggan() {
        try {
            const res = await API.getPelanggan();
            if (res && res.data) {
                listPelanggan = res.data;
                document.getElementById('total-pelanggan-count').textContent = listPelanggan.length;
                renderTabelPelanggan(listPelanggan);
            }
        } catch (e) {
            console.error('Error load pelanggan:', e);
        }
    }

    function renderTabelPelanggan(data) {
        const tbody = document.getElementById('tbody-pelanggan');
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-slate-400 text-xs">Tidak ada data pelanggan ditemukan.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map((p) => `
            <tr class="hover:bg-slate-50/60 transition-colors">
                <td class="py-3.5 px-4 font-semibold text-slate-900">#${p.id_pelanggan}</td>
                <td class="py-3.5 px-4 font-bold text-slate-800">${escapeHtml(p.nama_pelanggan)}</td>
                <td class="py-3.5 px-4 text-slate-600 text-xs">${escapeHtml(p.email || '-')}</td>
                <td class="py-3.5 px-4 text-slate-600 text-xs">${escapeHtml(p.no_hp || '-')}</td>
                <td class="py-3.5 px-4 text-slate-600 text-xs max-w-xs truncate">${escapeHtml(p.alamat || '-')}</td>
                <td class="py-3.5 px-4 text-center">
                    <div class="flex items-center justify-center gap-2">
                        <button type="button" data-action="edit" data-id="${p.id_pelanggan}" class="p-1.5 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-slate-100 transition" title="Edit">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </button>
                        <button type="button" data-action="delete" data-id="${p.id_pelanggan}" class="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition" title="Hapus">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function bukaModalPelanggan(judul) {
        document.getElementById('modal-form-judul').textContent = judul;
        bukaModalEl('modal-pelanggan-form');
    }

    function tutupModalPelanggan() {
        tutupModalEl('modal-pelanggan-form', 'form-data-pelanggan', ['input-id-pelanggan']);
    }

    function editPelanggan(p) {
        document.getElementById('input-id-pelanggan').value = p.id_pelanggan;
        document.getElementById('input-nama-pelanggan').value = p.nama_pelanggan;
        document.getElementById('input-email-pelanggan').value = p.email || '';
        document.getElementById('input-nohp-pelanggan').value = p.no_hp || '';
        document.getElementById('input-alamat-pelanggan').value = p.alamat || '';

        bukaModalPelanggan('Edit Data Pelanggan #' + p.id_pelanggan);
    }

    function konfirmasiHapusPelanggan(p) {
        bukaDialogKonfirmasi({
            judul: 'Hapus Pelanggan?',
            pesan: `Apakah Anda yakin ingin menghapus data "${p.nama_pelanggan}"? Pelanggan yang memiliki riwayat pesanan tidak dapat dihapus.`,
            tipe: 'bahaya',
            teksKonfirmasi: 'Ya, Hapus',
            onKonfirmasi: async () => {
                const res = await API.hapusPelanggan(p.id_pelanggan);
                if (res && res.sukses) {
                    tampilkanToast(res.pesan || 'Pelanggan berhasil dihapus.', 'sukses');
                    await muatDaftarPelanggan();
                } else {
                    tampilkanToast(res.pesan || 'Gagal menghapus pelanggan.', 'galat');
                }
            }
        });
    }
})();
