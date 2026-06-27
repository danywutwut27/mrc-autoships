console.log("Website berhasil dijalankan.");
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active'); // animasi ☰ jadi ✕
    nav.classList.toggle('open');         // tampilkan/sembunyikan nav
});

// Tutup nav otomatis saat link diklik
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('open');
    });
}); 