(() => {
    let itemsCheckout = [];

    document.addEventListener('DOMContentLoaded', async () => {
        const params = new URLSearchParams(window.location.search);
        const produkIdParam = params.get('produk_id');
        const jumlahParam = parseInt(params.get('jumlah'), 10) || 1;

        if (produkIdParam) {
            try {
                const res = await API.getProdukDetail(produkIdParam);
                if (res && res.sukses && res.data) {
                    itemsCheckout = [{
                        id_produk: res.data.id_produk,
                        nama_produk: res.data.nama_produk,
                        harga: Number(res.data.harga),
                        jumlah: jumlahParam,
                        nama_kategori: res.data.nama_kategori || 'Elektronik'
                    }];
                }
            } catch (e) {
                console.error('Error load produk checkout:', e);
            }
        } else {
            itemsCheckout = Cart.ambilItem();
        }

        renderRincianCheckout();

        const inputNama = document.getElementById('nama_pelanggan');
        const inputEmail = document.getElementById('email');
        const inputNoHp = document.getElementById('no_hp');
        const inputAlamat = document.getElementById('alamat');

        inputNama.addEventListener('input', () => validasiInput(inputNama, ['wajib']));
        inputEmail.addEventListener('input', () => validasiInput(inputEmail, ['email']));
        inputNoHp.addEventListener('input', () => validasiInput(inputNoHp, ['wajib', 'noHp']));
        inputAlamat.addEventListener('input', () => validasiInput(inputAlamat, ['wajib']));

        document.getElementById('btn-kosongkan-keranjang').addEventListener('click', () => {
            bukaDialogKonfirmasi({
                judul: 'Kosongkan Pesanan?',
                pesan: 'Apakah Anda yakin ingin mengosongkan item dari daftar pemesanan?',
                tipe: 'bahaya',
                onKonfirmasi: () => {
                    Cart.kosongkan();
                    itemsCheckout = [];
                    renderRincianCheckout();
                }
            });
        });

        const form = document.getElementById('form-pesanan');
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            if (itemsCheckout.length === 0) {
                tampilkanToast('Pilih minimal 1 produk untuk membuat pesanan.', 'galat');
                return;
            }

            const v1 = validasiInput(inputNama, ['wajib']);
            const v2 = validasiInput(inputEmail, ['email']);
            const v3 = validasiInput(inputNoHp, ['wajib', 'noHp']);
            const v4 = validasiInput(inputAlamat, ['wajib']);

            if (!v1 || !v2 || !v3 || !v4) {
                tampilkanToast('Mohon lengkapi formulir dengan data yang valid.', 'galat');
                return;
            }

            const totalNominal = itemsCheckout.reduce((acc, i) => acc + (i.harga * i.jumlah), 0);

            bukaDialogKonfirmasi({
                judul: 'Konfirmasi Pembuatan Pesanan',
                pesan: `Lanjutkan pemesanan untuk ${itemsCheckout.length} jenis produk senilai ${formatRupiah(totalNominal)}?`,
                tipe: 'primer',
                teksKonfirmasi: 'Ya, Kirim Pesanan',
                onKonfirmasi: async () => {
                    await prosesKirimPesanan();
                }
            });
        });
    });

    function renderRincianCheckout() {
        const listEl = document.getElementById('list-item-pesanan');
        const subtotalEl = document.getElementById('subtotal-harga');
        const totalEl = document.getElementById('total-tagihan');

        if (itemsCheckout.length === 0) {
            listEl.innerHTML = `
                <div class="py-8 text-center text-slate-400 text-xs">
                    Belum ada produk yang dipilih. Silakan pilih produk dari <a href="katalog.html" class="text-indigo-600 underline font-semibold">Katalog</a>.
                </div>
            `;
            subtotalEl.textContent = 'Rp 0';
            totalEl.textContent = 'Rp 0';
            return;
        }

        let subtotal = 0;
        listEl.innerHTML = itemsCheckout.map((i) => {
            const itemTotal = i.harga * i.jumlah;
            subtotal += itemTotal;
            return `
                <div class="p-3.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between text-xs">
                    <div>
                        <h5 class="font-bold text-slate-800 text-sm">${escapeHtml(i.nama_produk)}</h5>
                        <span class="text-slate-400">${i.jumlah} x ${formatRupiah(i.harga)}</span>
                    </div>
                    <div class="text-right">
                        <span class="font-extrabold text-indigo-600">${formatRupiah(itemTotal)}</span>
                    </div>
                </div>
            `;
        }).join('');

        subtotalEl.textContent = formatRupiah(subtotal);
        totalEl.textContent = formatRupiah(subtotal);
    }

    async function prosesKirimPesanan() {
        const btn = document.getElementById('btn-submit-pesanan');
        btn.disabled = true;
        btn.textContent = 'Memproses Pesanan...';

        const nama = document.getElementById('nama_pelanggan').value.trim();
        const email = document.getElementById('email').value.trim();
        const no_hp = document.getElementById('no_hp').value.trim();
        const alamat = document.getElementById('alamat').value.trim();

        const nomorSukses = [];

        try {
            for (const item of itemsCheckout) {
                const payload = {
                    nama_pelanggan: nama,
                    email: email,
                    no_hp: no_hp,
                    alamat: alamat,
                    id_produk: item.id_produk,
                    total_harga: item.harga * item.jumlah,
                    status_pesanan: 'Menunggu'
                };

                const res = await API.buatPesanan(payload);
                if (res && res.sukses) {
                    nomorSukses.push('#' + (res.id_pesanan || 'OK'));
                }
            }

            Cart.kosongkan();

            tampilkanToast('Pesanan berhasil dibuat!', 'sukses');
            document.getElementById('checkout-container').classList.add('hidden');
            const boxSukses = document.getElementById('sukses-order-box');
            boxSukses.classList.remove('hidden');
            document.getElementById('nomor-referensi-sukses').textContent = nomorSukses.join(', ');
        } catch (e) {
            console.error('Error buat pesanan:', e);
            tampilkanToast('Gagal memproses pesanan ke server.', 'galat');
            btn.disabled = false;
            btn.textContent = 'Konfirmasi & Buat Pesanan';
        }
    }
})();
