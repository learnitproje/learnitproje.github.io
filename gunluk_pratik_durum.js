(function () {
  const TEMEL_ANAHTAR = "learnitGunlukPratik";

  function bugunTarihiAl() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  (function () {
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

  function aktifKullaniciAnahtariAl() {
    const profil = aktifProfiliAl();
    const hamKimlik =
      profil?.id ||
      profil?.uid ||
      profil?.email ||
      profil?.kullaniciAdi ||
      profil?.username ||
      profil?.isim ||
      profil?.ad ||
      "misafir";

    const temiz = String(hamKimlik).trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_");
    return `${TEMEL_ANAHTAR}_${temiz || "misafir"}`;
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

  function moduTamamlandiIsaretle(mod) {
    const bugun = bugunTarihiAl();
    const anahtar = aktifKullaniciAnahtariAl();
    const durum = gunlukDurumOku();
    if (!(mod in durum.tamamlanan)) return;

    durum.tarih = bugun;
    durum.tamamlanan[mod] = true;
    localStorage.setItem(anahtar, JSON.stringify(durum));
  }

  function kullaniciDurumunuSifirla() {
    const anahtar = aktifKullaniciAnahtariAl();
    localStorage.setItem(anahtar, JSON.stringify(varsayilanDurum(bugunTarihiAl())));
  }

  window.GunlukPratikDurum = {
    bugunTarihiAl,
    aktifKullaniciAnahtariAl,
    gunlukDurumOku,
    moduTamamlandiIsaretle,
    kullaniciDurumunuSifirla
  };
})();
})();