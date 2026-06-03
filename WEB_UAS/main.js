/* ============================================================
   MAIN.JS — Website Profil Desa Karanganom
   ============================================================ */

/* Ambil nama halaman aktif dari URL (misal: "galeri.html") */
const halamanAktif = () => window.location.pathname.split('/').pop() || 'index.html';

/* ----------------------------------------------------------
   1. TANDAI MENU AKTIF
   Membandingkan href link nav dengan halaman saat ini,
   lalu memberi class 'aktif' pada link yang cocok.
   ---------------------------------------------------------- */
function tandaiMenuAktif() {
  const halaman = halamanAktif();
  document.querySelectorAll('nav ul li a').forEach(link => {
    const cocok = link.getAttribute('href').split('/').pop() === halaman;
    link.classList.toggle('aktif', cocok);
  });
}

/* ----------------------------------------------------------
   2. HAMBURGER MENU (Mobile)
   Toggle class 'terbuka' pada nav saat tombol ☰ diklik.
   Link nav juga menutup menu saat diklik.
   ---------------------------------------------------------- */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-menu');
  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('terbuka');
    hamburger.querySelectorAll('span').forEach(b => b.classList.toggle('aktif'));
  });

  navMenu.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => navMenu.classList.remove('terbuka'))
  );
}

/* ----------------------------------------------------------
   3. ANIMASI FADE-UP SAAT SCROLL
   Menggunakan IntersectionObserver untuk menambah class
   'tampil' saat elemen masuk ke area pandang (88% viewport).
   ---------------------------------------------------------- */
function initAnimasiFadeUp() {
  const elemen = document.querySelectorAll('.fade-up');
  if (!elemen.length) return;

  /* Cek posisi elemen terhadap batas bawah viewport */
  const cekScroll = () => elemen.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88)
      el.classList.add('tampil');
  });

  window.addEventListener('scroll', cekScroll);
  cekScroll(); /* Langsung jalankan sekali saat halaman dimuat */
}

/* ----------------------------------------------------------
   4. TOMBOL KEMBALI KE ATAS
   Muncul saat pengguna scroll lebih dari 400px,
   dan menggulir halaman ke atas saat diklik.
   ---------------------------------------------------------- */
function initTombolAtas() {
  const btn = document.getElementById('btn-atas');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 400 ? 'flex' : 'none';
  });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ----------------------------------------------------------
   5. TOAST SELAMAT DATANG — MUNCUL SETIAP BUKA HALAMAN
   Menampilkan sapaan sesuai jam. Sengaja tidak pakai
   sessionStorage agar muncul ulang setiap kali halaman dibuka.
   ---------------------------------------------------------- */
function pesanSelamatDatang() {
  const toast = document.getElementById('toast-sambut');
  if (!toast) return;

  /* Pilih pesan sesuai jam saat ini */
  const jam = new Date().getHours();
  const pesan =
    jam >= 5  && jam < 11 ? '🌅 Selamat pagi! Selamat datang di portal resmi Desa Karanganom.' :
    jam >= 11 && jam < 15 ? '☀️ Selamat siang! Terima kasih telah mengunjungi website Desa Karanganom.' :
    jam >= 15 && jam < 18 ? '🌇 Selamat sore! Mari temukan informasi seputar Desa Karanganom.' :
                            '🌌 Selamat malam! Layanan informasi Desa Karanganom siap melayani Anda.';

  /* Tampilkan setelah 1.5 detik (setelah splash selesai) */
  setTimeout(() => {
    toast.querySelector('.toast-sambut-pesan').textContent = pesan;
    toast.classList.add('tampil');

    /* Sembunyikan otomatis setelah 5 detik */
    setTimeout(() => toast.classList.remove('tampil'), 5000);
  }, 1500);

  /* Tombol tutup manual */
  toast.querySelector('.toast-sambut-tutup')
    ?.addEventListener('click', () => toast.classList.remove('tampil'));
}

/* ----------------------------------------------------------
   6. FILTER GALERI FOTO
   Menyembunyikan/menampilkan item galeri berdasarkan
   atribut data-kategori yang dipilih lewat tombol filter.
   ---------------------------------------------------------- */
function initFilterGaleri() {
  const tombols = document.querySelectorAll('.filter-btn');
  const items   = document.querySelectorAll('.galeri-item');
  if (!tombols.length || !items.length) return;

  tombols.forEach(tombol => {
    tombol.addEventListener('click', function () {
      tombols.forEach(b => b.classList.remove('aktif'));
      this.classList.add('aktif');

      const filter = this.getAttribute('data-filter');
      items.forEach(item => {
        const tampil = filter === 'semua' || item.getAttribute('data-kategori') === filter;
        item.style.opacity  = tampil ? '1' : '0';
        item.style.transform = tampil ? 'scale(1)' : 'scale(0.9)';
        setTimeout(() => { item.style.display = tampil ? 'block' : 'none'; }, tampil ? 0 : 300);
      });
    });
  });
}

/* ----------------------------------------------------------
   7. TOAST NOTIFIKASI UNDUHAN
   Menampilkan konfirmasi toast saat tombol unduh diklik,
   berisi nama dokumen yang sedang diunduh.
   ---------------------------------------------------------- */
function initTombolUnduh() {
  const tombols = document.querySelectorAll('.btn-unduh');
  const toast   = document.getElementById('toast');
  if (!tombols.length || !toast) return;

  tombols.forEach(btn => {
    btn.addEventListener('click', function () {
      toast.textContent = `📥 Mengunduh: ${this.getAttribute('data-nama') || 'Dokumen'}… Berkas akan otomatis tersimpan.`;
      toast.classList.add('tampil');
      setTimeout(() => toast.classList.remove('tampil'), 3500);
    });
  });
}

/* ----------------------------------------------------------
   8. TAHUN OTOMATIS DI FOOTER
   Mengisi elemen #tahun-footer dengan tahun saat ini.
   ---------------------------------------------------------- */
function isiTahunFooter() {
  const el = document.getElementById('tahun-footer');
  if (el) el.textContent = new Date().getFullYear();
}

/* ----------------------------------------------------------
   9. COUNTER ANIMASI ANGKA STATISTIK (BERANDA)
   Angka pada .stat-angka akan dihitung naik dari 0 ke
   nilai data-target saat elemen masuk viewport.
   ---------------------------------------------------------- */
function initCounterObserver() {
  const stats = document.querySelectorAll('.stat-angka');
  if (!stats.length) return;

  /* Animasi hitung naik dari 0 ke target dalam 1.5 detik */
  const jalankanCounter = (el) => {
    const target = +el.getAttribute('data-target');
    const step   = target / (1500 / 16); /* ~60fps selama 1.5 detik */
    let awal     = 0;

    const hitung = () => {
      awal += step;
      el.textContent = awal < target ? Math.floor(awal) : target;
      if (awal < target) requestAnimationFrame(hitung);
    };
    hitung();
  };

  /* Pakai IntersectionObserver agar hanya berjalan saat terlihat */
  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('diangka')) {
        entry.target.classList.add('diangka');
        jalankanCounter(entry.target);
      }
    }),
    { threshold: 0.5 }
  );

  stats.forEach(s => observer.observe(s));
}

/* ----------------------------------------------------------
   10. TOAST NAVIGASI HALAMAN
   Menampilkan pesan transisi saat pengguna mengklik link
   ke halaman lain, sebelum perpindahan terjadi.
   ---------------------------------------------------------- */
function initToastNav() {
  const toastNav = document.getElementById('toast-nav');
  if (!toastNav) return;

  document.querySelectorAll('header nav ul li a, .footer-col ul li a, .btn-grup a').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      /* Abaikan jika bukan link halaman internal */
      if (!href || href.startsWith('#') || href.startsWith('http')) return;

      const tujuan = href.split('/').pop() || 'index.html';
      if (tujuan !== halamanAktif()) {
        e.preventDefault();
        const label = this.innerText.replace(/[^\w\s]/gi, '').trim();
        toastNav.textContent = `➡️ Membuka ${label}…`;
        toastNav.classList.add('tampil');
        setTimeout(() => { window.location.href = href; }, 700);
      }
    });
  });
}

/* ----------------------------------------------------------
   11. SPLASH SCREEN
   Menyembunyikan overlay loading setelah 2.2 detik.
   ---------------------------------------------------------- */
function initSplash() {
  const splash = document.getElementById('splash');
  if (splash) setTimeout(() => splash.classList.add('sembunyi'), 2200);
}

/* ----------------------------------------------------------
   INISIALISASI — Jalankan semua fungsi setelah DOM siap
   ---------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initSplash();           /* [1] Splash screen loading awal */
  tandaiMenuAktif();      /* [2] Highlight link nav aktif */
  initHamburger();        /* [3] Menu hamburger mobile */
  initAnimasiFadeUp();    /* [4] Animasi fade-up saat scroll */
  initTombolAtas();       /* [5] Tombol scroll ke atas */
  pesanSelamatDatang();   /* [6] Toast sapaan selamat datang */
  initFilterGaleri();     /* [7] Filter foto di halaman galeri */
  initTombolUnduh();      /* [8] Notifikasi saat unduh dokumen */
  isiTahunFooter();       /* [9] Isi tahun copyright footer */
  initCounterObserver();  /* [10] Animasi counter statistik */
  initToastNav();         /* [11] Toast efek transisi navigasi */
});