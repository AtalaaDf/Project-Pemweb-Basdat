(() => {
    document.addEventListener('DOMContentLoaded', async () => {
        const waktuCetak = document.getElementById('waktu-cetak');
        if (waktuCetak) {
            waktuCetak.textContent = new Date().toLocaleString('id-ID');
        }

        await muatLaporan();

        const btnCetak = document.getElementById('btn-cetak-laporan');
        if (btnCetak) {
            btnCetak.addEventListener('click', () => window.print());
        }

        document.getElementById('btn-terapkan-filter').addEventListener('click', () => {
            const dari = document.getElementById('laporan-dari').value;
            const sampai = document.getElementById('laporan-sampai').value;
            muatLaporan({ dari, sampai });
        });

        document.getElementById('btn-reset-laporan').addEventListener('click', () => {
            document.getElementById('laporan-dari').value = '';
            document.getElementById('laporan-sampai').value = '';
            muatLaporan();
        });
    });

    async function muatLaporan(params = {}) {
        try {
            const res = await API.getLaporan(params);
            if (!res || !res.sukses) return;

            const r = res.ringkasan || {};
            document.getElementById('metric-pendapatan').textContent = formatRupiah(r.total_pendapatan || 0);
            document.getElementById('metric-transaksi').textContent = r.total_transaksi || 0;
            document.getElementById('metric-selesai').textContent = r.transaksi_selesai || 0;
            document.getElementById('metric-rata-rata').textContent = formatRupiah(r.rata_rata || 0);

            const tbody = document.getElementById('tbody-laporan');
            if (res.transaksi && res.transaksi.length > 0) {
                tbody.innerHTML = res.transaksi.map((t) => `
                    <tr class="hover:bg-slate-50/60 transition-colors">
                        <td class="py-3.5 px-4 font-semibold text-slate-900">#${t.id_pesanan}</td>
                        <td class="py-3.5 px-4 font-bold text-slate-800">${escapeHtml(t.nama_pelanggan)}</td>
                        <td class="py-3.5 px-4 text-slate-700">${escapeHtml(t.nama_produk)}</td>
                        <td class="py-3.5 px-4 text-slate-500 text-xs">${formatTanggal(t.tanggal_pesanan)}</td>
                        <td class="py-3.5 px-4 text-slate-600 text-xs">${escapeHtml(t.metode_bayar || '-')}</td>
                        <td class="py-3.5 px-4 text-center">${formatStatusBadge(t.status_pesanan)}</td>
                        <td class="py-3.5 px-4 text-right font-extrabold text-indigo-600">${formatRupiah(t.total_harga)}</td>
                    </tr>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="7" class="py-8 text-center text-slate-400 text-xs">Tidak ada data transaksi pada periode ini.</td></tr>';
            }
        } catch (e) {
            console.error('Error load laporan:', e);
        }
    }
})();
