(function () {
  "use strict";

  const TEMEL_ANAHTAR = "learnitGunlukPratik";
  const PROFIL_ANAHTARLARI = [
    "learnitProfil",
    "learnitAktifKullanici",
    "learnitKullanici",
    "learnitHesap",
    "aktifKullanici"
  ];

  function bugunTarihiAl() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function anahtarTemizle(deger) {
    if (window.KullaniciSistemi?.anahtarNormalizeEt) {
      return window.KullaniciSistemi.anahtarNormalizeEt(deger) || "misafir";
    }
    return String(deger || "misafir")
      .toLocaleLowerCase("tr-TR")
      .replace(/ı/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9_-]/g, "_")
      .replace(/_+/g, "_")
      .replace(/^_|_$/g, "") || "misafir";
  }

  function aktifProfiliAl() {
    for (const anahtar of PROFIL_ANAHTARLARI) {
      try {
        const ham = localStorage.getItem(anahtar);
        if (!ham) continue;
        const parsed = JSON.parse(ham);
        if (parsed && typeof parsed === "object") {
          return parsed;
        }
      } catch {}
    }
    return null;
  }

  function aktifKullaniciKisaAnahtarAl() {
    const aktifHesap = window.KullaniciSistemi?.aktifHesapAl?.();
    if (aktifHesap?.kullaniciAnahtari) {
      return aktifHesap.kullaniciAnahtari;
    }

    const profil = aktifProfiliAl();
    const hamKimlik =
      profil?.kullaniciAnahtari ||
      profil?.isim ||
      profil?.kullaniciAdi ||
      profil?.username ||
      profil?.ad ||
      "misafir";

    return anahtarTemizle(hamKimlik);
  }

  function aktifKullaniciAnahtariAl() {
    return `${TEMEL_ANAHTAR}_${aktifKullaniciKisaAnahtarAl()}`;
  }

  function varsayilanDurum(bugun) {
    return {
      tarih: bugun,
      tamamlanan: {
        ceviri: false,
        coktan: false,
        bosluk: false
      }
    };
  }

  function gunlukDurumOku() {
    const bugun = bugunTarihiAl();
    const anahtar = aktifKullaniciAnahtariAl();
    const varsayilan = varsayilanDurum(bugun);

    // Eski soneksiz anahtar varsa bir kez temizle
    try {
      localStorage.removeItem(TEMEL_ANAHTAR);
    } catch {}

    try {
      const ham = JSON.parse(localStorage.getItem(anahtar) || "null");
      if (!ham || ham.tarih !== bugun) {
        localStorage.setItem(anahtar, JSON.stringify(varsayilan));
        return varsayilan;
      }
      return {
        tarih: bugun,
        tamamlanan: {
          ceviri: Boolean(ham.tamamlanan?.ceviri),
          coktan: Boolean(ham.tamamlanan?.coktan),
          bosluk: Boolean(ham.tamamlanan?.bosluk)
        }
      };
    } catch {
      return varsayilan;
    }
  }

  function moduTamamlandiIsaretle(mod, istatistik = null) {
    const bugun = bugunTarihiAl();
    const anahtar = aktifKullaniciAnahtariAl();
    const durum = gunlukDurumOku();
    if (!(mod in durum.tamamlanan)) return;

    durum.tarih = bugun;
    durum.tamamlanan[mod] = true;
    localStorage.setItem(anahtar, JSON.stringify(durum));

    if (istatistik && window.KullaniciSistemi?.oturumVerisiKaydet) {
      window.KullaniciSistemi.oturumVerisiKaydet({
        mod,
        ...istatistik
      });
    }
  }

  function kullaniciDurumunuSifirla() {
    const anahtar = aktifKullaniciAnahtariAl();
    localStorage.setItem(anahtar, JSON.stringify(varsayilanDurum(bugunTarihiAl())));
  }

  window.GunlukPratikDurum = {
    bugunTarihiAl,
    anahtarTemizle,
    aktifKullaniciKisaAnahtarAl,
    aktifKullaniciAnahtariAl,
    gunlukDurumOku,
    moduTamamlandiIsaretle,
    kullaniciDurumunuSifirla
  };
})();
