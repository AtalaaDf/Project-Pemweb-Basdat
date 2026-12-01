(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const inputNama = document.getElementById('uji-nama');
        const inputEmail = document.getElementById('uji-email');
        const btnValidasi = document.getElementById('btn-uji-validasi');

        if (!inputNama || !inputEmail || !btnValidasi) return;

        inputNama.addEventListener('input', () => validasiInput(inputNama, ['wajib']));
        inputEmail.addEventListener('input', () => validasiInput(inputEmail, ['email']));

        btnValidasi.addEventListener('click', () => {
            const v1 = validasiInput(inputNama, ['wajib']);
            const v2 = validasiInput(inputEmail, ['email']);
            if (v1 && v2) {
                tampilkanToast('Validasi formulir berhasil! Seluruh input valid.', 'sukses');
            } else {
                tampilkanToast('Harap periksa kembali input yang belum valid.', 'galat');
            }
        });

        document.getElementById('btn-uji-dialog-primer').addEventListener('click', () => {
            bukaDialogKonfirmasi({
                judul: 'Konfirmasi Pesanan',
                pesan: 'Apakah Anda ingin melanjutkan proses pemesanan ini?',
                tipe: 'primer',
                onKonfirmasi: () => tampilkanToast('Pesanan berhasil dikonfirmasi!', 'sukses')
            });
        });

        document.getElementById('btn-uji-dialog-hapus').addEventListener('click', () => {
            bukaDialogKonfirmasi({
                judul: 'Hapus Data Master?',
                pesan: 'Apakah Anda yakin ingin menghapus data ini?',
                tipe: 'bahaya',
                onKonfirmasi: () => tampilkanToast('Data berhasil dihapus.', 'info')
            });
        });

        document.getElementById('btn-uji-toast-sukses').addEventListener('click', () => {
            tampilkanToast('Operasi data berhasil dilakukan.', 'sukses');
        });
    });
})();
