# Staj ve İş İlanı Panosu

ISE-201 Web Teknolojileri dönem ödevi.

- **Hazırlayan:** Muzaffer Enes Alıcıoğlu
- **Site:** https://menesalici.github.io/webtek-ilan-panosu/

Sunucusu olmayan, yalnızca HTML, CSS ve JavaScript ile yazılmış bir ilan panosu. İlanlar `ilanlar.json` dosyasından okunur; alana göre süzülebilir, aranabilir ve "Başvuracaklarım" listesine eklenebilir. Sayfada bir başvuru formu da var.

## Adımlar

- **Adım 0 — Depo ve yayın:** GitHub'da `webtek-ilan-panosu` deposunu açtım, yalnızca başlığı olan bir `index.html` koydum ve GitHub Pages'i `main` dalının kökünden yayınlayacak şekilde ayarladım.
- **Adım 1 — Anlamsal iskelet:** Sayfayı `header`, `nav`, `main`, iki `section` ve `footer` ile kurdum. Menüdeki bağlantılar `#` ile bölümlere gidiyor. `lang="tr"`, `charset` ve `viewport` etiketleri var.
- **Adım 2 — Başvuru formu:** Formdaki alanları `required`, `type="email"`, `type="url"` ve `pattern="05[0-9]{9}"` ile tarayıcıya denetlettim, her alana bağlı bir `label` koydum. `form.js` gönderimde sayfanın yenilenmesini `preventDefault()` ile engelliyor, "Başvurunuz alındı." yazıp formu temizliyor.
- **Adım 3 — Tema:** `stil.css` içinde renkleri CSS değişkenleriyle tanımladım. Tonum 300; ana renk `hsl(var(--ton) 60% 35%)` ile bu tondan üretiliyor, açık ve koyu tonlar da aynı değişkenden geliyor.
- **Adım 4 — Duyarlı ızgara:** İlan listesini `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` ile ızgaraya çevirdim. Telefonda tek sütun, geniş ekranda üç sütun oluyor; ayrıca `@media` kuralı gerekmedi.
- **Adım 5 — Veriden ilan üretmek:** `app.js` içindeki iki boşluğu doldurdum: yanıt başarısızsa durum koduyla hata fırlatılıyor, başarılıysa gövde `await yanit.json()` ile okunuyor. `ilanlar.json` dosyasına id'leri 9 ve 10 olan iki uydurma ilan ekledim.
- **Adım 6 — Süzgeç ve arama:** `#alan` seçim kutusu ve `#arama` kutusu ekledim. `suz()` fonksiyonu iki koşulu birlikte `filter` ile uyguluyor; arama pozisyon ve firma adında, büyük/küçük harfe bakmadan yapılıyor. Sonuç kalmazsa durum `bos` oluyor.
- **Adım 7 — Başvuracaklarım:** Her karta `.basvur` düğmesi ekledim. Liste `localStorage`'da `basvuracaklarim` anahtarıyla id dizisi olarak saklanıyor. Tıklamaları `#ilanlar` üzerindeki tek bir dinleyiciyle (olay delegasyonu) yakalıyorum; `dataset` metin döndüğü için id'yi `Number()` ile çeviriyorum.
- **Adım 8 — Modüller:** Veriyi getiren kodu `veri.js` dosyasına taşıyıp `export` ettim, `app.js` içinde `import` ile kullandım. Sayfada betik artık `type="module"` ile yükleniyor.

## Yapay zekâ kullanımı

Ödevi Claude (Anthropic) yapay zekâ aracıyla birlikte yaptım. Kodu adım adım Claude'a yazdırdım; her adımın sonunda ne yaptığını ve neden öyle yazıldığını açıklattım. GitHub deposunun açılması ve kayıtların gönderilmesi de bu araçla yapıldı.
