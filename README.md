# Bahan Ajar Digital Gelombang Bunyi

Website statis untuk ruang belajar Fisika kelas XI/F. Guru membuat room materi dan room evaluasi; room yang tersimpan akan muncul di sisi Siswa.

## Membuka website

1. Simpan folder proyek ini secara utuh.
2. Buka `index.html` langsung di browser atau klik dua kali `Mulai Website.bat`.
3. Website berjalan sebagai halaman lokal; tidak perlu menyalakan atau membiarkan server berjalan.
4. Masuk sebagai Guru untuk membuat room materi/evaluasi, atau sebagai Siswa untuk membuka room yang sudah dibuat.

Website tidak memerlukan instalasi atau server lokal. Video pembelajaran ditambahkan dengan mengunggah file dari perangkat dan diputar langsung di halaman. Tautan video YouTube lama tetap dapat dibuka melalui tab baru. Lab virtual tertaut memerlukan koneksi internet. Materi lama hasil Word tetap tersimpan sebagai aset proyek, tetapi tidak ditampilkan di halaman Siswa.

Layar masuk dan registrasi menyimpan akun hanya di browser/perangkat yang digunakan. Username harus menyertakan `@`, kata sandi minimal enam karakter, dan kata sandi disimpan sebagai hash PBKDF2 bersalt. Room, aktivitas siswa, jawaban, nilai, dan berkas unggahan juga memakai penyimpanan browser lokal; data tidak tersinkron ke perangkat lain. Pemantauan kelas lintas perangkat memerlukan backend/database bersama.

## Berkas utama

- `index.html` — halaman website.
- `styles.css` — tampilan responsif.
- `app.js` — ruang Siswa, materi dinamis, pengerjaan, dan pengumpulan evaluasi.
- `teacher.js` — dasbor Guru, pembuatan room Bab/submateri dan room soal, pemantauan, serta penilaian.
- `learning-store.js` — penyimpanan room, aktivitas, dan berkas lokal browser.
- `start-website.ps1` dan `Mulai Website.bat` — membuka `index.html` langsung di browser.
- `assets/docx-media/` — aset dari dokumen Word terdahulu yang tidak ditampilkan di ruang Siswa.
