// ============ INISIALISASI EMAILJS ============
// GANTI 'user_ABC123DEF456GHI789' DENGAN PUBLIC KEY ANDA
(function() {
  emailjs.init("niJs9o1gPTTKZ4rrW"); // <-- GANTI DI SINI
})();

// ============ DARK MODE TOGGLE ============
const darkModeToggle = document.getElementById("darkModeToggle");
const body = document.body;

darkModeToggle.addEventListener("click", () => {
  const isDark = body.getAttribute("data-theme") === "dark";
  body.setAttribute("data-theme", isDark ? "light" : "dark");
  darkModeToggle.textContent = isDark ? "☀️" : "🌙";
});

// ============ SCROLL KE FORM ============
function scrollToForm() {
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

// ============ ANIMASI FADE-IN SAAT SCROLL ============
const fadeInElements = document.querySelectorAll(".court-card, .testi-card, .booking-form");

const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.1 });

fadeInElements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  fadeInObserver.observe(el);
});

// ============ FORM SUBMISSION + EMAILJS + WHATSAPP ============
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Cegah reload halaman

  const form = e.target;

  // Ambil data dari form
  const formData = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    court: form.court.value,
    date: form.date.value,
    timeStart: form.timeStart.value,
    timeEnd: form.timeEnd.value,
    notes: form.notes.value.trim() || "Tidak ada catatan",
  };

  // Validasi sederhana
  if (!formData.name || !formData.email || !formData.court || !formData.date || !formData.timeStart || !formData.timeEnd) {
    alert("Mohon lengkapi semua field yang wajib diisi!");
    return;
  }

  // Format tanggal ke bahasa Indonesia
  const dateFormatted = new Date(formData.date).toLocaleDateString("id-ID", {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  // Tampilkan loading
  const submitBtn = form.querySelector("button[type='submit']");
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Mengirim...";

  // KIRIM EMAIL VIA EMAILJS
  // GANTI 'service_xyz123' DAN 'template_abc456' SESUAI PUNYA ANDA
  emailjs.send("service_ecbjfyt", "template_ukt68pd", {
    ...formData,
    date: dateFormatted  // Kirim tanggal yang sudah diformat
  })
  .then(() => {
    // ✅ Sukses: Tampilkan pesan & buka WhatsApp
    alert("✅ Booking berhasil! Cek email Anda untuk konfirmasi.");

    // Buka WhatsApp dengan pesan otomatis
    const waNumber = "6285161228041"; // GANTI dengan nomor bisnis Anda
    const waMessage = encodeURIComponent(
      `Halo Raketin! Saya ${formData.name} ingin konfirmasi booking:\n` +
      `Lapangan: ${formData.court}\n` +
      `Tanggal: ${dateFormatted}\n` +
      `Jam: ${formData.timeStart} - ${formData.timeEnd}\n` +
      `Email: ${formData.email}\n` +
      `Catatan: ${formData.notes}\n\n` +
      `Saya sudah menerima email konfirmasi. Terima kasih!`
    );
    window.open(`https://wa.me/${waNumber}?text=${waMessage}`, '_blank');

    // Reset form & kembalikan tombol
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  })
  .catch((error) => {
    // ❌ Gagal
    console.error("Gagal kirim email:", error);
    alert("❌ Gagal mengirim konfirmasi. Coba lagi nanti.");
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  });
});