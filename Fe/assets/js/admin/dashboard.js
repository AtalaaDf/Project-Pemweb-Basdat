(() => {
    document.addEventListener('DOMContentLoaded', async () => {
        try {
            const res = await API.getDashboard();
            if (!res || !res.sukses) return;

            document.getElementById('stat-total-penjualan').textContent = formatRupiah(res.total_penjualan || 0);
            document.getElementById('stat-total-pesanan').textContent = res.counts ? res.counts.pesanan : 0;
            document.getElementById('stat-total-produk').textContent = res.counts ? res.counts.produk : 0;
            document.getElementById('stat-total-pelanggan').textContent = res.counts ? res.counts.pelanggan : 0;

            const tbody = document.getElementById('tbody-pesanan-terbaru');
            if (res.pesanan_terbaru && res.pesanan_terbaru.length > 0) {
                tbody.innerHTML = res.pesanan_terbaru.map((r) => `
                    <tr class="hover:bg-slate-50/60 transition-colors">
                        <td class="py-3.5 px-4 font-semibold text-slate-900">#${r.id_pesanan}</td>
                        <td class="py-3.5 px-4 text-slate-700">${escapeHtml(r.nama_pelanggan)}</td>
                        <td class="py-3.5 px-4 text-slate-700">${escapeHtml(r.nama_produk)}</td>
                        <td class="py-3.5 px-4 text-slate-500 text-xs">${formatTanggal(r.tanggal_pesanan)}</td>
                        <td class="py-3.5 px-4 text-right font-semibold text-slate-900">${formatRupiah(r.total_harga)}</td>
                        <td class="py-3.5 px-4 text-center">${formatStatusBadge(r.status_pesanan)}</td>
                    </tr>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-slate-400 text-xs">Belum ada transaksi pesanan.</td></tr>';
            }
        } catch (e) {
            console.error('Error load dashboard:', e);
        }
    });
})();
