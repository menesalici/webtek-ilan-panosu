// veri.js: ilanları getirir. Sayfayla ilgili hiçbir şey bilmez.
export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);
  // Yanıt başarılı değilse (ör. 404) durum koduyla birlikte hata fırlat.
  if (!yanit.ok) throw new Error("HTTP " + yanit.status);
  // Gövdeyi JSON olarak okuyup döndür.
  return await yanit.json();
}
