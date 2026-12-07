// form.js: başvuru formu gönderilince sayfanın yenilenmesini engeller,
// bir onay iletisi gösterir ve formu temizler. Sunucumuz yok; veri bir yere gitmez.

const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", (olay) => {
  // Tarayıcı, HTML'deki required/type/pattern kurallarını zaten denetledi;
  // kurallar bozuksa "submit" olayı hiç gelmez.
  olay.preventDefault(); // sayfa yenilenmesin
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();          // alanları temizle
});
