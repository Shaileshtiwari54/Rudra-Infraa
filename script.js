const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn?.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.getElementById("quoteForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const company = document.getElementById("company").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const location = document.getElementById("location").value.trim();
  const message = document.getElementById("message").value.trim();

  const text = `Rudra Infraa — Quote Request
Name: ${name}
Company: ${company || "-"}
Mobile: ${mobile}
Email: ${email || "-"}
Service: ${service}
Location: ${location || "-"}
Message: ${message || "-"}`;

  // ⚠️ Apna WhatsApp number daalo (country code + number, without +)
  const whatsappNumber = "919999999999";
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
});
