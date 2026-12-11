/* =====================================================
   KAHVE DURAĞI - script.js
   1) Menü verisi (dizi + nesne)
   2) Menüyü ekrana basma, arama ve filtre
   3) İletişim formu doğrulama
   ===================================================== */


/* ---------- 1. MENÜ VERİSİ ---------- */
// Dizi: her eleman bir nesne (ürün)
const urunler = [
  { ad: "Espresso",        kategori: "kahve",  fiyat: 120,  emoji: "☕", aciklama: "Yoğun ve sert içimli klasik kahve." },
  { ad: "Latte",           kategori: "kahve",  fiyat: 170,  emoji: "🥛", aciklama: "Bol sütlü, yumuşak içimli kahve." },
  { ad: "Cappuccino",      kategori: "kahve",  fiyat: 170,  emoji: "☕", aciklama: "Espresso, süt ve kalın süt köpüğü." },
  { ad: "Türk Kahvesi",    kategori: "kahve",  fiyat: 110,  emoji: "🫖", aciklama: "Bakırda pişen geleneksel lezzet." },
  { ad: "Cheesecake",      kategori: "tatli",  fiyat: 220, emoji: "🍰", aciklama: "Frambuaz soslu ev yapımı cheesecake." },
  { ad: "Brownie",         kategori: "tatli",  fiyat: 180,  emoji: "🍫", aciklama: "Bol çikolatalı, ılık servis edilir." },
  { ad: "Tiramisu",        kategori: "tatli",  fiyat: 210, emoji: "🍮", aciklama: "Kahve aromalı İtalyan tatlısı." },
  { ad: "Buzlu Latte",     kategori: "icecek", fiyat: 180,  emoji: "🧊", aciklama: "Buz ve sütle hazırlanan serinletici kahve." },
  { ad: "Limonata",        kategori: "icecek", fiyat: 140,  emoji: "🍋", aciklama: "Taze sıkılmış limonlu ev limonatası." }
];

// Hangi kategorinin seçili olduğunu tutan değişken
let seciliKategori = "hepsi";


/* ---------- 2. MENÜ, ARAMA VE FİLTRE ---------- */
// HTML'deki elemanları seçiyoruz (DOM)
const urunListesi = document.getElementById("urun-listesi");
const aramaKutusu = document.getElementById("arama");
const sonucMesaji = document.getElementById("sonuc-mesaji");
const filtreButonlari = document.querySelectorAll(".filtre-buton");

// Fonksiyon: verilen ürün listesini kart olarak ekrana basar
function urunleriGoster(liste) {
  urunListesi.innerHTML = "";               // önce eski kartları temizle

  for (let i = 0; i < liste.length; i++) {  // döngü: her ürün için bir kart
    const urun = liste[i];
    const kart = document.createElement("article");
    kart.className = "kart";
    kart.innerHTML =
      '<div class="kart-emoji">' + urun.emoji + "</div>" +
      "<h3>" + urun.ad + "</h3>" +
      "<p>" + urun.aciklama + "</p>" +
      '<p class="fiyat">' + urun.fiyat + " TL</p>";
    urunListesi.appendChild(kart);
  }
}

// Fonksiyon: seçili kategoriye ve arama kutusuna göre listeyi süzer
function filtreleVeAra() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr-TR");

  const sonuc = urunler.filter(function (urun) {
    const kategoriUygun = (seciliKategori === "hepsi") || (urun.kategori === seciliKategori);
    const aramaUygun = urun.ad.toLocaleLowerCase("tr-TR").includes(aranan);
    return kategoriUygun && aramaUygun;     // ikisi de doğruysa ürün listede kalır
  });

  urunleriGoster(sonuc);

  // Koşul: sonuç yoksa kullanıcıyı bilgilendir
  if (sonuc.length === 0) {
    sonucMesaji.textContent = "Aradığınız ürün bulunamadı.";
  } else {
    sonucMesaji.textContent = sonuc.length + " ürün listeleniyor.";
  }
}

// Bu kısım sadece menü olan sayfada (ana sayfa) çalışır
if (urunListesi) {
  // Sayfa açılınca tüm ürünleri göster
  filtreleVeAra();

  // input olayı: kullanıcı yazdıkça arama yap
  aramaKutusu.addEventListener("input", filtreleVeAra);

  // click olayı: her filtre butonuna tıklanınca kategori değişir
  filtreButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
      seciliKategori = buton.dataset.kategori;

      // aktif butonun rengini güncelle
      filtreButonlari.forEach(function (b) {
        b.classList.remove("aktif-filtre");
      });
      buton.classList.add("aktif-filtre");

      filtreleVeAra();
    });
  });
}


/* ---------- 3. İLETİŞİM FORMU DOĞRULAMA ---------- */
const iletisimFormu = document.getElementById("iletisim-formu");

// Fonksiyon: bir alanın altına hata mesajı yazar
function hataYaz(alanId, mesaj) {
  document.getElementById(alanId + "-hata").textContent = mesaj;
}

// Bu kısım sadece iletişim sayfasında çalışır
if (iletisimFormu) {
  iletisimFormu.addEventListener("submit", function (olay) {
    olay.preventDefault();                  // sayfanın yenilenmesini engelle

    const ad = document.getElementById("ad").value.trim();
    const eposta = document.getElementById("eposta").value.trim();
    const mesaj = document.getElementById("mesaj").value.trim();
    const formSonuc = document.getElementById("form-sonuc");

    let gecerli = true;

    // Önce eski mesajları temizle
    hataYaz("ad", "");
    hataYaz("eposta", "");
    hataYaz("mesaj", "");
    formSonuc.textContent = "";
    formSonuc.className = "";

    // Ad kontrolü
    if (ad === "") {
      hataYaz("ad", "Lütfen adınızı ve soyadınızı yazın.");
      gecerli = false;
    } else if (ad.length < 3) {
      hataYaz("ad", "Ad en az 3 karakter olmalıdır.");
      gecerli = false;
    }

    // E-posta kontrolü
    const epostaKurali = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (eposta === "") {
      hataYaz("eposta", "Lütfen e-posta adresinizi yazın.");
      gecerli = false;
    } else if (!epostaKurali.test(eposta)) {
      hataYaz("eposta", "Geçerli bir e-posta girin (örn. ad@site.com).");
      gecerli = false;
    }

    // Mesaj kontrolü
    if (mesaj === "") {
      hataYaz("mesaj", "Lütfen bir mesaj yazın.");
      gecerli = false;
    } else if (mesaj.length < 10) {
      hataYaz("mesaj", "Mesaj en az 10 karakter olmalıdır.");
      gecerli = false;
    }

    // Her şey doğruysa başarı mesajı göster
    if (gecerli) {
      formSonuc.textContent = "Teşekkürler " + ad + ", mesajınız alındı!";
      formSonuc.className = "basarili";
      iletisimFormu.reset();
    }
  });
}