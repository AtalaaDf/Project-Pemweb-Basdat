(() => {
    let daftarProdukBeranda = [];

    document.addEventListener('DOMContentLoaded', async () => {
        inisialisasiKartuHeroPutar();

        await Promise.all([muatKategoriBeranda(), muatProdukPilihan()]);

        const kontainerProd = document.getElementById('kontainer-produk');
        pasangHandlerKeranjang(kontainerProd, (id) =>
            daftarProdukBeranda.find((p) => Number(p.id_produk) === Number(id))
        );
    });

    /**
     * Mengaktifkan spin 3D ke belakang (sumbu Y) secara manual di tempat tanpa animasi otomatis.
     * User dapat menggeser horizontal untuk memutar bebas, atau klik untuk spin 180 derajat ke belakang/depan.
     */
    function inisialisasiKartuHeroPutar() {
        const cards = document.querySelectorAll('[data-hero-card]');
        cards.forEach((card) => {
            const inner = card.querySelector('[data-hero-card-inner]');
            if (!inner) return;

            let spinY = 0;
            let isDragging = false;
            let hasDragged = false;
            let startX = 0;
            let lastX = 0;

            card.addEventListener('pointerdown', (e) => {
                e.preventDefault();
                isDragging = true;
                hasDragged = false;
                startX = e.clientX;
                lastX = e.clientX;
                inner.classList.remove('is-animating');
                card.setPointerCapture(e.pointerId);
                card.classList.remove('cursor-grab');
                card.classList.add('cursor-grabbing');
            });

            card.addEventListener('pointermove', (e) => {
                if (!isDragging) return;
                if (Math.abs(e.clientX - startX) > 4) {
                    hasDragged = true;
                }
                const deltaX = e.clientX - lastX;
                lastX = e.clientX;
                spinY += deltaX * 1.1;
                inner.style.transform = `rotateY(${spinY}deg)`;
            });

            const stopDrag = (e) => {
                if (!isDragging) return;
                isDragging = false;
                if (e && card.hasPointerCapture && card.hasPointerCapture(e.pointerId)) {
                    card.releasePointerCapture(e.pointerId);
                }
                card.classList.remove('cursor-grabbing');
                card.classList.add('cursor-grab');

                if (!hasDragged) {
                    inner.classList.add('is-animating');
                    spinY = Math.round(spinY / 180) * 180 + 180;
                    inner.style.transform = `rotateY(${spinY}deg)`;
                }
            };

            card.addEventListener('pointerup', stopDrag);
            card.addEventListener('pointercancel', stopDrag);
        });

        const heroImgs = document.querySelectorAll('[data-hero-img]');
        heroImgs.forEach((img) => {
            const placeholder = img.parentElement.querySelector('[data-hero-placeholder]');
            const tampilkanFoto = () => {
                img.classList.remove('hidden');
                if (placeholder) placeholder.classList.add('hidden');
            };
            const sembunyikanFoto = () => {
                img.classList.add('hidden');
                if (placeholder) placeholder.classList.remove('hidden');
            };

            img.addEventListener('load', tampilkanFoto);
            img.addEventListener('error', sembunyikanFoto);

            if (img.complete) {
                if (img.naturalWidth > 0) tampilkanFoto();
                else sembunyikanFoto();
            }
        });
    }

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
