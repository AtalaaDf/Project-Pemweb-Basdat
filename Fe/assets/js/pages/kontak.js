(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const inputNama = document.getElementById('kontak-nama');
        const inputEmail = document.getElementById('kontak-email');
        const inputSubjek = document.getElementById('kontak-subjek');
        const inputPesan = document.getElementById('kontak-pesan');
        const form = document.getElementById('form-kontak');

        if (!form) return;

        inputNama.addEventListener('input', () => validasiInput(inputNama, ['wajib']));
        inputEmail.addEventListener('input', () => validasiInput(inputEmail, ['wajib', 'email']));
        inputSubjek.addEventListener('input', () => validasiInput(inputSubjek, ['wajib']));
        inputPesan.addEventListener('input', () => validasiInput(inputPesan, ['wajib']));

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const v1 = validasiInput(inputNama, ['wajib']);
            const v2 = validasiInput(inputEmail, ['wajib', 'email']);
            const v3 = validasiInput(inputSubjek, ['wajib']);
            const v4 = validasiInput(inputPesan, ['wajib']);

            if (!v1 || !v2 || !v3 || !v4) {
                tampilkanToast('Mohon lengkapi seluruh field dengan format yang benar.', 'galat');
                return;
            }

            bukaDialogKonfirmasi({
                judul: 'Kirim Pesan Layanan?',
                pesan: 'Apakah pertanyaan Anda sudah lengkap dan siap dikirim ke tim customer support Digimart?',
                tipe: 'primer',
                teksKonfirmasi: 'Kirim Sekarang',
                onKonfirmasi: () => {
                    form.reset();
                    tampilkanToast('Pesan Anda berhasil dikirim! Tim Digimart akan segera merespons via email.', 'sukses');
                }
            });
        });
    });
})();
