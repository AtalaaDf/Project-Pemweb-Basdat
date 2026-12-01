(() => {
    let daftarProdukBeranda = [];

    document.addEventListener('DOMContentLoaded', async () => {
        await Promise.all([muatKategoriBeranda(), muatProdukPilihan()]);

        const kontainerProd = document.getElementById('kontainer-produk');
        pasangHandlerKeranjang(kontainerProd, (id) =>
            daftarProdukBeranda.find((p) => Number(p.id_produk) === Number(id))
        );
    });

    async function muatKategoriBeranda() {
        const kontainerKat = document.getElementById('kontainer-kategori');
        if (!kontainerKat) return;

        try {
            const resKat = await API.getKategori();
            if (resKat && resKat.data && resKat.data.length > 0) {
                kontainerKat.innerHTML = resKat.data.map((k) => `
                    <a href="katalog.html?kategori=${encodeURIComponent(k.nama_kategori)}" class="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-indigo-300 hover-lift transition group">
                        <span class="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-[#A6B4FC] text-[#0F172A] mb-2">Kategori</span>
                        <h4 class="font-bold text-sm text-slate-800 group-hover:text-indigo-600 transition">${escapeHtml(k.nama_kategori)}</h4>
                        <p class="text-xs text-slate-400 mt-1 line-clamp-1">${escapeHtml(k.deskripsi || 'Perlengkapan berkualitas')}</p>
                    </a>
                `).join('');
            }
        } catch (e) {
            console.error('Error load kategori:', e);
        }
    }

    async function muatProdukPilihan() {
        const kontainerProd = document.getElementById('kontainer-produk');
        if (!kontainerProd) return;

        try {
            const resProd = await API.getProduk();
            if (resProd && resProd.data && resProd.data.length > 0) {
                daftarProdukBeranda = resProd.data.slice(0, 4);
                kontainerProd.innerHTML = daftarProdukBeranda.map(renderKartuProdukHtml).join('');
            } else {
                kontainerProd.innerHTML = '<div class="col-span-4 py-8 text-center text-slate-400 text-xs">Belum ada produk pilihan.</div>';
            }
        } catch (e) {
            console.error('Error load produk:', e);
        }
    }
})();
