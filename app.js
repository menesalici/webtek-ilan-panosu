// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// Adım 7: Başvuracaklarım listesi. localStorage'da "basvuracaklarim" anahtarıyla,
// ilan id'lerinden oluşan bir dizi olarak saklanır. Örnek: [2,7]
const ANAHTAR = "basvuracaklarim";
let liste = listeyiOku();

// Sayfa açılınca listeyi localStorage'dan okur. Kayıt yoksa ya da bozuksa boş dizi.
function listeyiOku() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayit) ? kayit : [];
  } catch {
    return [];
  }
}

// Listeyi her değişiklikte localStorage'a yazar ve sayacı günceller.
function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
  sayaciGuncelle();
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  // Adım 7: listeye ekle/çıkar düğmesi
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = liste.includes(ilan.id) ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Adım 6: Seçili alana ve arama metnine göre ilanları süzer, sonra çizer.
// İki koşul birlikte uygulanır (filter → map zinciri).
function suz() {
  const secilenAlan = $("#alan").value;                       // "" ise tüm alanlar
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = (ilan.pozisyon + " " + ilan.firma).toLocaleLowerCase("tr");
    const aramaUygun = metin.includes(aranan);
    return alanUygun && aramaUygun;
  });

  ciz(sonuc); // hiç ilan kalmazsa ciz() durumu "bos" yapar
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// Adım 7: Olay delegasyonu. Her karta ayrı dinleyici yerine #ilanlar üzerinde tek dinleyici.
// Tıklama bir .basvur düğmesinden geldiyse ilanı listeye ekler ya da listeden çıkarır.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return; // düğme dışında bir yere tıklandı

  // dataset değeri her zaman metindir ("2"); JSON'daki id sayıdır (2). Number ile çevir.
  const id = Number(dugme.closest(".kart").dataset.id);

  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id);   // listeden çıkar
    dugme.textContent = "Listeme ekle";
  } else {
    liste.push(id);                          // listeye ekle
    dugme.textContent = "Listemden çıkar";
  }
  listeyiKaydet();
});

sayaciGuncelle();

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    suz(); // süzgeç ve arama kutusundaki değerlere göre çiz
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
