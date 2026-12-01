(() => {
    let listPesanan = [];

    document.addEventListener('DOMContentLoaded', async () => {
        await muatDaftarPesanan();

        document.getElementById('cari-pesanan-table').addEventListener('input', saringDanRenderTabel);
        document.getElementById('filter-status-pesanan').addEventListener('change', saringDanRenderTabel);

        document.getElementById('btn-tutup-status-modal').addEventListener('click', tutupModalStatus);
        document.getElementById('btn-batal-status-modal').addEventListener('click', tutupModalStatus);

        document.getElementById('tbody-pesanan').addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-action]');
            if (!btn) return;
            const id = Number(btn.dataset.id);
            const pesanan = listPesanan.find((item) => Number(item.id_pesanan) === id);
            if (!pesanan) return;

            if (btn.dataset.action === 'status') {
                bukaModalUbahStatus(pesanan.id_pesanan, pesanan.status_pesanan);
            } else if (btn.dataset.action === 'delete') {
                konfirmasiHapusPesanan(pesanan.id_pesanan);
            }
        });

        document.getElementById('form-ubah-status').addEventListener('submit', async (e) => {
            e.preventDefault();
            const id = document.getElementById('status-id-pesanan').value;
            const status = document.getElementById('select-status-baru').value;

            const res = await API.updateStatusPesanan(id, status);
            if (res && res.sukses) {
                tampilkanToast(res.pesan || 'Status pesanan berhasil diperbarui.', 'sukses');
                tutupModalStatus();
                await muatDaftarPesanan();
            } else {
                tampilkanToast(res.pesan || 'Gagal mengubah status.', 'galat');
            }
        });
    });

    async function muatDaftarPesanan() {
        try {
            const res = await API.getPesanan();
            if (res && res.data) {
                listPesanan = res.data;
                document.getElementById('total-pesanan-count').textContent = listPesanan.length;
                saringDanRenderTabel();
            }
        } catch (e) {
            console.error('Error load pesanan:', e);
        }
    }

    function saringDanRenderTabel() {
        const q = document.getElementById('cari-pesanan-table').value.toLowerCase();
        const st = document.getElementById('filter-status-pesanan').value;

        let filtered = listPesanan;
        if (st) {
            filtered = filtered.filter((p) => p.status_pesanan === st);
        }
        if (q) {
            filtered = filtered.filter((p) =>
                p.id_pesanan.toString().includes(q) ||
                p.nama_pelanggan.toLowerCase().includes(q) ||
                p.nama_produk.toLowerCase().includes(q)
            );
        }
        renderTabelPesanan(filtered);
    }

    function renderTabelPesanan(data) {
        const tbody = document.getElementById('tbody-pesanan');
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="py-8 text-center text-slate-400 text-xs">Tidak ada data transaksi pesanan.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map((p) => `
            <tr class="hover:bg-slate-50/60 transition-colors">
                <td class="py-3.5 px-4 font-semibold text-slate-900">#${p.id_pesanan}</td>
                <td class="py-3.5 px-4 font-bold text-slate-800">${escapeHtml(p.nama_pelanggan)}</td>
                <td class="py-3.5 px-4 text-slate-700">${escapeHtml(p.nama_produk)}</td>
                <td class="py-3.5 px-4 text-slate-500 text-xs">${formatTanggal(p.tanggal_pesanan)}</td>
                <td class="py-3.5 px-4 text-right font-semibold text-indigo-600">${formatRupiah(p.total_harga)}</td>
                <td class="py-3.5 px-4 text-center">${formatStatusBadge(p.status_pesanan)}</td>
                <td class="py-3.5 px-4 text-center">
                    <div class="flex items-center justify-center gap-2">
                        <button type="button" data-action="status" data-id="${p.id_pesanan}" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition" title="Ubah Status">
                            Ubah Status
                        </button>
                        <button type="button" data-action="delete" data-id="${p.id_pesanan}" class="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition" title="Hapus">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    function bukaModalUbahStatus(id, statusSekarang) {
        document.getElementById('status-id-pesanan').value = id;
        document.getElementById('select-status-baru').value = statusSekarang;
        bukaModalEl('modal-status-pesanan');
    }

    function tutupModalStatus() {
        tutupModalEl('modal-status-pesanan');
    }

    function konfirmasiHapusPesanan(id) {
        bukaDialogKonfirmasi({
            judul: 'Hapus Pesanan #' + id + '?',
            pesan: 'Apakah Anda yakin ingin menghapus catatan pesanan ini? Data pembayaran terkait juga akan terhapus.',
            tipe: 'bahaya',
            teksKonfirmasi: 'Ya, Hapus',
            onKonfirmasi: async () => {
                const res = await API.hapusPesanan(id);
                if (res && res.sukses) {
                    tampilkanToast(res.pesan || 'Pesanan berhasil dihapus.', 'sukses');
                    await muatDaftarPesanan();
                } else {
                    tampilkanToast(res.pesan || 'Gagal menghapus pesanan.', 'galat');
                }
            }
        });
    }
})();
