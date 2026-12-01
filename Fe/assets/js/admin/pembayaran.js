(() => {
    let listPembayaran = [];
    let listPesananOption = [];

    document.addEventListener('DOMContentLoaded', async () => {
        await Promise.all([muatDaftarPembayaran(), muatPesananOption()]);

        document.getElementById('cari-pembayaran-table').addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            const filtered = listPembayaran.filter((p) =>
                p.id_pembayaran.toString().includes(q) ||
                p.id_pesanan.toString().includes(q) ||
                (p.nama_pelanggan || '').toLowerCase().includes(q) ||
                (p.metode_bayar || '').toLowerCase().includes(q)
            );
            renderTabelPembayaran(filtered);
        });

        document.getElementById('btn-tambah-pembayaran').addEventListener('click', () => {
            bukaModalEl('modal-pembayaran-form');
        });

        document.getElementById('btn-tutup-bayar-modal').addEventListener('click', tutupModalPembayaran);
        document.getElementById('btn-batal-bayar-modal').addEventListener('click', tutupModalPembayaran);

        document.getElementById('select-pesanan-bayar').addEventListener('change', (e) => {
            const idPesanan = Number(e.target.value);
            const p = listPesananOption.find((item) => Number(item.id_pesanan) === idPesanan);
            if (p) {
                document.getElementById('input-nominal-bayar').value = p.total_harga;
            }
        });

        document.getElementById('tbody-pembayaran').addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-action="delete"]');
            if (!btn) return;
            const id = Number(btn.dataset.id);
            if (id) konfirmasiHapusPembayaran(id);
        });

        document.getElementById('form-data-pembayaran').addEventListener('submit', async (e) => {
            e.preventDefault();
            const id_pesanan = document.getElementById('select-pesanan-bayar').value;
            const jumlah_bayar = parseFloat(document.getElementById('input-nominal-bayar').value);
            const metode_bayar = document.getElementById('input-metode-bayar').value;

            if (!id_pesanan) {
                tampilkanToast('Pilih pesanan yang akan dibayar.', 'galat');
                return;
            }

            const res = await API.simpanPembayaran({
                id_pesanan: parseInt(id_pesanan, 10),
                jumlah_bayar: jumlah_bayar,
                metode_bayar: metode_bayar
            });

            if (res && res.sukses) {
                tampilkanToast(res.pesan || 'Pembayaran berhasil dicatat.', 'sukses');
                tutupModalPembayaran();
                await Promise.all([muatDaftarPembayaran(), muatPesananOption()]);
            } else {
                tampilkanToast(res.pesan || 'Gagal menyimpan pembayaran.', 'galat');
            }
        });
    });

    function tutupModalPembayaran() {
        tutupModalEl('modal-pembayaran-form', 'form-data-pembayaran');
    }

    async function muatPesananOption() {
        try {
            const res = await API.getPesanan();
            if (res && res.data) {
                listPesananOption = res.data;
                const select = document.getElementById('select-pesanan-bayar');
                select.innerHTML = '<option value="">-- Pilih Pesanan --</option>' +
                    listPesananOption.map((p) => `
                        <option value="${p.id_pesanan}">#${p.id_pesanan} - ${escapeHtml(p.nama_pelanggan)} (${formatRupiah(p.total_harga)})</option>
                    `).join('');
            }
        } catch (e) {
            console.error('Error load pesanan options:', e);
        }
    }

    async function muatDaftarPembayaran() {
        try {
            const res = await API.getPembayaran();
            if (res && res.data) {
                listPembayaran = res.data;
                document.getElementById('total-pembayaran-count').textContent = listPembayaran.length;
                renderTabelPembayaran(listPembayaran);
            }
        } catch (e) {
            console.error('Error load pembayaran:', e);
        }
    }

    function renderTabelPembayaran(data) {
        const tbody = document.getElementById('tbody-pembayaran');
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="py-8 text-center text-slate-400 text-xs">Belum ada catatan pembayaran.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map((p) => `
            <tr class="hover:bg-slate-50/60 transition-colors">
                <td class="py-3.5 px-4 font-semibold text-slate-900">#${p.id_pembayaran}</td>
                <td class="py-3.5 px-4 font-bold text-indigo-600">Pesanan #${p.id_pesanan}</td>
                <td class="py-3.5 px-4 text-slate-800">${escapeHtml(p.nama_pelanggan || '-')}</td>
                <td class="py-3.5 px-4 text-slate-500 text-xs">${formatTanggal(p.tanggal_bayar)}</td>
                <td class="py-3.5 px-4">
                    <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ${escapeHtml(p.metode_bayar || 'Transfer')}
                    </span>
                </td>
                <td class="py-3.5 px-4 text-right font-extrabold text-slate-900">${formatRupiah(p.jumlah_bayar)}</td>
                <td class="py-3.5 px-4 text-center">
                    <button type="button" data-action="delete" data-id="${p.id_pembayaran}" class="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition" title="Hapus">
                        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    function konfirmasiHapusPembayaran(id) {
        bukaDialogKonfirmasi({
            judul: 'Hapus Catatan Pembayaran #' + id + '?',
            pesan: 'Apakah Anda yakin ingin menghapus data bukti pembayaran ini?',
            tipe: 'bahaya',
            teksKonfirmasi: 'Ya, Hapus',
            onKonfirmasi: async () => {
                const res = await API.hapusPembayaran(id);
                if (res && res.sukses) {
                    tampilkanToast(res.pesan || 'Pembayaran berhasil dihapus.', 'sukses');
                    await muatDaftarPembayaran();
                } else {
                    tampilkanToast(res.pesan || 'Gagal menghapus pembayaran.', 'galat');
                }
            }
        });
    }
})();
