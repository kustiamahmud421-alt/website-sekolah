// Efek Lightbox Galeri
const images = document.querySelectorAll('.galeri-grid img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const close = document.querySelector('.close');

if (images.length > 0) {
  images.forEach(img => {
    img.addEventListener('click', () => {
      lightbox.style.display = 'flex';
      lightboxImg.src = img.src;
    });
  });
}

if (close) {
  close.addEventListener('click', () => lightbox.style.display = 'none');
}

// Validasi Form Kontak
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesan').value.trim();

    if (nama === "" || email === "" || pesan === "") {
      formMessage.textContent = "Semua kolom wajib diisi!";
      formMessage.style.color = "red";
      return;
    }

    if (!email.includes("@")) {
      formMessage.textContent = "Alamat email tidak valid!";
      formMessage.style.color = "red";
      return;
    }

    formMessage.textContent = "Pesan berhasil dikirim!";
    formMessage.style.color = "green";
    form.reset();
  });
}
