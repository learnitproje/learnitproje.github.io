(function () {
  "use strict";

  const HESAPLAR_ANAHTARI = "learnitHesaplar";
  const AKTIF_ID_ANAHTARI = "learnitAktifHesapId";
  const PROFIL_ANAHTARI = "learnitProfil";
  const SERI_ANAHTARI = "learnitSeri";
  const BUGUN_PRATIK_ANAHTARI = "learnitBugunPratikTamam";
  const BUGUN_PRATIK_TARIH_ANAHTARI = "learnitBugunPratikTarih";
  const TEMA_ANAHTARI = "learnitTema";
  const CIZGI_ANAHTARI = "learnitCizgiler";
  const SON_KUTLANAN_ANAHTARI = "learnitSonKutlananHafta";
  const GECMIS_ON_EK = "learnitOturumGecmisi_";

  function bugunTarihi() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function dunTarihi() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function anahtarNormalizeEt(deger) {
    return String(deger || "")
      .toLocaleLowerCase("tr-TR")
      .replace(/ı/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9_-]/g, "_")
      .replace(/_+/g, "_")
      .replace(/^_|_$/g, "");
  }

  function guvenliFotoUrl(url) {
    if (typeof url !== "string") return "";
    const trimmed = url.trim();
    if (!trimmed) return "";
    if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(trimmed)) {
      return trimmed;
    }
    return "";
  }

  function rastgeleTuz() {
    try {
      const dizi = new Uint8Array(12);
      crypto.getRandomValues(dizi);
      return Array.from(dizi, (b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      return Math.random().toString(36).slice(2) + Date.now().toString(36);
    }
  }

  // SHA-256 (HTTPS / GitHub Pages üzerinde Web Crypto kullanır; file:// testinde yedek karma üretir)
  async function sifreOzetle(sifre, tuz) {
    const birlesik = `${tuz}::${String(sifre || "")}`;
    try {
      if (window.crypto && window.crypto.subtle) {
        const encoder = new TextEncoder();
        const data = encoder.encode(birlesik);
        const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return `sha256:${hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")}`;
      }
    } catch {
      // Yedek karmaya düş
    }
    let h1 = 0x811c9dc5;
    let h2 = 0x1000193;
    for (let i = 0; i < birlesik.length; i++) {
      const ch = birlesik.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 16777619) >>> 0;
      h2 ^= ch + i;
      h2 = Math.imul(h2, 2246822507) >>> 0;
    }
    return `fnv:${h1.toString(16)}${h2.toString(16)}`;
  }

  function hesaplariHamOku() {
    try {
      const ham = JSON.parse(localStorage.getItem(HESAPLAR_ANAHTARI) || "[]");
      return Array.isArray(ham) ? ham : [];
    } catch {
      return [];
    }
  }

  function hesaplariKaydet(liste) {
    try {
      localStorage.setItem(HESAPLAR_ANAHTARI, JSON.stringify(liste));
    } catch (err) {
      console.error("Hesap listesi kaydedilemedi:", err);
      throw new Error("Tarayıcı depolama alanı dolu olabilir.");
    }
  }

  function eskiAnahtarlariSenkronla(hesap) {
    if (!hesap) return;
    const profilObj = {
      id: hesap.id,
      kullaniciAnahtari: hesap.kullaniciAnahtari,
      isim: hesap.isim,
      cinsiyet: hesap.cinsiyet || "Belirtmek İstemiyorum",
      dogumTarihi: hesap.dogumTarihi || "",
      seviye: hesap.seviye || "Orta",
      foto: guvenliFotoUrl(hesap.foto),
      hakkimda: hesap.hakkimda || "",
      durum: hesap.durum || "",
      konum: hesap.konum || "",
      tema: hesap.tema || "aero",
      cizgiler: hesap.cizgiler || "yon1",
      tamamlandi: true
    };

    try {
      localStorage.setItem(AKTIF_ID_ANAHTARI, hesap.id);
      localStorage.setItem(PROFIL_ANAHTARI, JSON.stringify(profilObj));
      localStorage.setItem(SERI_ANAHTARI, String(Number(hesap.seri) || 0));
      const bugunTamamMi = hesap.bugunPratikTarih === bugunTarihi() && Boolean(hesap.bugunPratikTamam);
      localStorage.setItem(BUGUN_PRATIK_ANAHTARI, bugunTamamMi ? "true" : "false");
      localStorage.setItem(BUGUN_PRATIK_TARIH_ANAHTARI, hesap.bugunPratikTarih || "");
      localStorage.setItem(TEMA_ANAHTARI, hesap.tema || "aero");
      localStorage.setItem(CIZGI_ANAHTARI, hesap.cizgiler || "yon1");
      localStorage.setItem(SON_KUTLANAN_ANAHTARI, String(Number(hesap.sonKutlananHafta) || 0));
    } catch (err) {
      console.warn("Oturum verisi senkronlanamadı:", err);
    }
  }

  function migrasyonYap() {
    const hesaplar = hesaplariHamOku();
    if (localStorage.getItem(AKTIF_ID_ANAHTARI)) {
      const mevcut = hesaplar.find((h) => h.id === localStorage.getItem(AKTIF_ID_ANAHTARI));
      if (mevcut) return;
    }

    try {
      const eskiHam = localStorage.getItem(PROFIL_ANAHTARI);
      if (!eskiHam) return;
      const eski = JSON.parse(eskiHam);
      if (!eski || !eski.tamamlandi || !eski.isim) return;

      const anahtar = anahtarNormalizeEt(eski.isim) || "ogrenci";
      let hesap = hesaplar.find((h) => h.kullaniciAnahtari === anahtar);

      if (!hesap) {
        hesap = {
          id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          kullaniciAnahtari: anahtar,
          isim: String(eski.isim).trim(),
          sifreTuz: "",
          sifreHash: "",
          sifreGerekli: false,
          cinsiyet: eski.cinsiyet || "Belirtmek İstemiyorum",
          dogumTarihi: eski.dogumTarihi || "",
          seviye: eski.seviye || "Orta",
          foto: guvenliFotoUrl(eski.foto),
          hakkimda: eski.hakkimda || "",
          durum: eski.durum || "",
          konum: eski.konum || "",
          tema: localStorage.getItem(TEMA_ANAHTARI) || eski.tema || "aero",
          cizgiler: localStorage.getItem(CIZGI_ANAHTARI) || eski.cizgiler || "yon1",
          seri: Number(localStorage.getItem(SERI_ANAHTARI)) || 0,
          bugunPratikTamam: localStorage.getItem(BUGUN_PRATIK_ANAHTARI) === "true",
          bugunPratikTarih:
            localStorage.getItem(BUGUN_PRATIK_ANAHTARI) === "true" ? bugunTarihi() : "",
          sonKutlananHafta: Number(localStorage.getItem(SON_KUTLANAN_ANAHTARI)) || 0,
          olusturmaTarihi: new Date().toISOString(),
          sonGirisTarihi: new Date().toISOString(),
          tamamlandi: true
        };
        hesaplar.push(hesap);
        hesaplariKaydet(hesaplar);
      }

      eskiAnahtarlariSenkronla(hesap);
    } catch (err) {
      console.warn("Eski profil taşınırken hata oluştu:", err);
    }
  }

  function aktifHesapAl() {
    migrasyonYap();
    const aktifId = localStorage.getItem(AKTIF_ID_ANAHTARI);
    if (!aktifId) return null;

    const hesaplar = hesaplariHamOku();
    const hesap = hesaplar.find((h) => h.id === aktifId);
    if (!hesap) return null;

    // Harici sayfaların (ör. pratik_seri.html) güncellediği seri/tema bilgilerini içeri al
    let degisti = false;
    const bugun = bugunTarihi();

    const guncelSeri = Number(localStorage.getItem(SERI_ANAHTARI));
    if (!Number.isNaN(guncelSeri) && guncelSeri !== hesap.seri) {
      hesap.seri = guncelSeri;
      degisti = true;
    }

    const guncelBugun = localStorage.getItem(BUGUN_PRATIK_ANAHTARI) === "true";
    const guncelBugunTarih = localStorage.getItem(BUGUN_PRATIK_TARIH_ANAHTARI) || "";
    if (guncelBugun && guncelBugunTarih === bugun && hesap.bugunPratikTarih !== bugun) {
      hesap.bugunPratikTamam = true;
      hesap.bugunPratikTarih = bugun;
      degisti = true;
    } else if (hesap.bugunPratikTarih && hesap.bugunPratikTarih !== bugun) {
      // Yeni gün başladı: bugünün pratik durumunu sıfırla; seri dün yapılmadıysa sıfırla
      hesap.bugunPratikTamam = false;
      if (hesap.bugunPratikTarih !== dunTarihi() && hesap.seri > 0) {
        hesap.seri = 0;
        localStorage.setItem(SERI_ANAHTARI, "0");
      }
      localStorage.setItem(BUGUN_PRATIK_ANAHTARI, "false");
      localStorage.setItem(BUGUN_PRATIK_TARIH_ANAHTARI, "");
      degisti = true;
    } else if (!hesap.bugunPratikTarih && guncelBugun && guncelBugunTarih !== bugun) {
      // Eski kayıttan kalan tarihsiz bayrağı yeni günde temizle
      localStorage.setItem(BUGUN_PRATIK_ANAHTARI, "false");
      localStorage.setItem(BUGUN_PRATIK_TARIH_ANAHTARI, "");
    }

    const guncelTema = localStorage.getItem(TEMA_ANAHTARI);
    if (guncelTema && guncelTema !== hesap.tema) {
      hesap.tema = guncelTema;
      degisti = true;
    }

    const guncelCizgi = localStorage.getItem(CIZGI_ANAHTARI);
    if (guncelCizgi && guncelCizgi !== hesap.cizgiler) {
      hesap.cizgiler = guncelCizgi;
      degisti = true;
    }

    const guncelKutlanan = Number(localStorage.getItem(SON_KUTLANAN_ANAHTARI));
    if (!Number.isNaN(guncelKutlanan) && guncelKutlanan > (hesap.sonKutlananHafta || 0)) {
      hesap.sonKutlananHafta = guncelKutlanan;
      degisti = true;
    }

    if (degisti) {
      hesaplariKaydet(hesaplar);
    }

    return hesap;
  }

  function tumHesaplariAl() {
    migrasyonYap();
    const aktifId = localStorage.getItem(AKTIF_ID_ANAHTARI);
    const bugun = bugunTarihi();

    return hesaplariHamOku()
      .map((h) => ({
        id: h.id,
        kullaniciAnahtari: h.kullaniciAnahtari,
        isim: h.isim,
        seviye: h.seviye || "Orta",
        foto: guvenliFotoUrl(h.foto),
        hakkimda: h.hakkimda || "",
        durum: h.durum || "",
        konum: h.konum || "",
        seri: Number(h.seri) || 0,
        bugunTamam: h.bugunPratikTarih === bugun && Boolean(h.bugunPratikTamam),
        sonGirisTarihi: h.sonGirisTarihi || h.olusturmaTarihi || "",
        aktifMi: h.id === aktifId,
        oturumSayisi: oturumGecmisiniAl(h.kullaniciAnahtari).length
      }))
      .sort((a, b) => b.seri - a.seri || a.isim.localeCompare(b.isim, "tr"));
  }

  async function kayitOl({ isim, sifre, cinsiyet, dogumTarihi, seviye }) {
    const temizIsim = String(isim || "").trim();
    if (temizIsim.length < 4 || temizIsim.length > 12) {
      return { ok: false, mesaj: "Kullanıcı adı 4 ile 12 karakter arasında olmalıdır." };
    }
    const isimFiltre = window.GuvenlikFiltresi?.kontrolEt?.(temizIsim);
    if (isimFiltre && !isimFiltre.temiz) {
      return { ok: false, mesaj: "Kullanıcı adında uygunsuz ifade kullanılamaz." };
    }

    const temizSifre = String(sifre || "");
    if (temizSifre.length < 4) {
      return { ok: false, mesaj: "Şifre en az 4 karakter olmalıdır." };
    }

    const anahtar = anahtarNormalizeEt(temizIsim);
    const hesaplar = hesaplariHamOku();

    if (hesaplar.some((h) => h.kullaniciAnahtari === anahtar)) {
      return { ok: false, mesaj: "Bu kullanıcı adı zaten kayıtlı. Giriş Yap sekmesini kullanabilirsin." };
    }

    const tuz = rastgeleTuz();
    const ozet = await sifreOzetle(temizSifre, tuz);

    const yeniHesap = {
      id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      kullaniciAnahtari: anahtar,
      isim: temizIsim,
      sifreTuz: tuz,
      sifreHash: ozet,
      sifreGerekli: true,
      cinsiyet: cinsiyet || "Belirtmek İstemiyorum",
      dogumTarihi: dogumTarihi || "",
      seviye: seviye || "Orta",
      foto: "",
      hakkimda: "",
      durum: "",
      konum: "",
      tema: "aero",
      cizgiler: "yon1",
      seri: 0,
      bugunPratikTamam: false,
      bugunPratikTarih: "",
      sonKutlananHafta: 0,
      olusturmaTarihi: new Date().toISOString(),
      sonGirisTarihi: new Date().toISOString(),
      tamamlandi: true
    };

    hesaplar.push(yeniHesap);
    hesaplariKaydet(hesaplar);
    eskiAnahtarlariSenkronla(yeniHesap);

    return { ok: true, hesap: yeniHesap };
  }

  async function girisYap(isim, sifre) {
    migrasyonYap();
    const temizIsim = String(isim || "").trim();
    const anahtar = anahtarNormalizeEt(temizIsim);
    if (!anahtar) {
      return { ok: false, mesaj: "Lütfen kullanıcı adını gir." };
    }

    const hesaplar = hesaplariHamOku();
    const hesap = hesaplar.find((h) => h.kullaniciAnahtari === anahtar);
    if (!hesap) {
      return { ok: false, mesaj: "Bu kullanıcı adına ait bir hesap bulunamadı." };
    }

    if (hesap.sifreGerekli !== false && hesap.sifreHash) {
      const girilenOzet = await sifreOzetle(String(sifre || ""), hesap.sifreTuz || "");
      if (girilenOzet !== hesap.sifreHash) {
        return { ok: false, mesaj: "Şifre hatalı. Lütfen tekrar dene." };
      }
    }

    hesap.sonGirisTarihi = new Date().toISOString();
    hesaplariKaydet(hesaplar);
    eskiAnahtarlariSenkronla(hesap);

    return { ok: true, hesap };
  }

  function profilGuncelle(kismiVeri) {
    const aktifId = localStorage.getItem(AKTIF_ID_ANAHTARI);
    if (!aktifId) return { ok: false, mesaj: "Aktif oturum bulunamadı." };

    const hesaplar = hesaplariHamOku();
    const index = hesaplar.findIndex((h) => h.id === aktifId);
    if (index === -1) return { ok: false, mesaj: "Hesap bulunamadı." };

    const hesap = hesaplar[index];

    for (const alan of ["hakkimda", "durum", "konum"]) {
      if (kismiVeri[alan] !== undefined) {
        const alanFiltre = window.GuvenlikFiltresi?.kontrolEt?.(kismiVeri[alan]);
        if (alanFiltre && !alanFiltre.temiz) {
          return { ok: false, mesaj: "Profil bilgilerinde uygunsuz ifade kullanılamaz." };
        }
      }
    }

    if (typeof kismiVeri.isim === "string") {
      const yeniIsim = kismiVeri.isim.trim();
      const adFiltre = window.GuvenlikFiltresi?.kontrolEt?.(yeniIsim);
      if (adFiltre && !adFiltre.temiz) {
        return { ok: false, mesaj: "Kullanıcı adında uygunsuz ifade kullanılamaz." };
      }
      if (yeniIsim.length < 4 || yeniIsim.length > 12) {
        return { ok: false, mesaj: "Kullanıcı adı 4–12 karakter olmalıdır." };
      }
      const yeniAnahtar = anahtarNormalizeEt(yeniIsim);
      const baskaVar = hesaplar.some(
        (h, i) => i !== index && h.kullaniciAnahtari === yeniAnahtar
      );
      if (baskaVar) {
        return { ok: false, mesaj: "Bu kullanıcı adı başka bir hesap tarafından kullanılıyor." };
      }
      hesap.isim = yeniIsim;
      hesap.kullaniciAnahtari = yeniAnahtar;
    }

    if (kismiVeri.seviye) hesap.seviye = kismiVeri.seviye;
    if (kismiVeri.foto !== undefined) hesap.foto = guvenliFotoUrl(kismiVeri.foto);
    if (kismiVeri.hakkimda !== undefined) hesap.hakkimda = String(kismiVeri.hakkimda).trim();
    if (kismiVeri.durum !== undefined) hesap.durum = String(kismiVeri.durum).trim();
    if (kismiVeri.konum !== undefined) hesap.konum = String(kismiVeri.konum).trim();
    if (kismiVeri.tema) hesap.tema = kismiVeri.tema;
    if (kismiVeri.cizgiler) hesap.cizgiler = kismiVeri.cizgiler;

    hesaplar[index] = hesap;
    hesaplariKaydet(hesaplar);
    eskiAnahtarlariSenkronla(hesap);

    return { ok: true, hesap };
  }

  function cikisYap() {
    // Önce aktif hesabın güncel seri/tema/çizgi verilerini kalıcı hesap kaydına yaz
    aktifHesapAl();

    // Sadece aktif oturum anahtarlarını temizle — hesap ve ilerleme kayıtları KORUNUR!
    [
      AKTIF_ID_ANAHTARI,
      PROFIL_ANAHTARI,
      SERI_ANAHTARI,
      BUGUN_PRATIK_ANAHTARI,
      BUGUN_PRATIK_TARIH_ANAHTARI,
      SON_KUTLANAN_ANAHTARI
    ].forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {}
    });
  }

  function oturumGecmisiniAl(kullaniciAnahtari) {
    const anahtar = kullaniciAnahtari || aktifHesapAl()?.kullaniciAnahtari || "misafir";
    try {
      const liste = JSON.parse(localStorage.getItem(`${GECMIS_ON_EK}${anahtar}`) || "[]");
      return Array.isArray(liste) ? liste : [];
    } catch {
      return [];
    }
  }

  function oturumVerisiKaydet(kayit) {
    const hesap = aktifHesapAl();
    const anahtar = hesap?.kullaniciAnahtari || "misafir";
    const liste = oturumGecmisiniAl(anahtar);

    liste.push({
      tarih: bugunTarihi(),
      zaman: new Date().toISOString(),
      mod: kayit.mod || "bilinmiyor",
      seviye: kayit.seviye || hesap?.seviye || "Baslangic",
      dogru: Number(kayit.dogru) || 0,
      yanlis: Number(kayit.yanlis) || 0,
      atlanan: Number(kayit.atlanan) || 0,
      toplam: Number(kayit.toplam) || 0,
      basariYuzde: Number(kayit.basariYuzde) || 0,
      sureSn: Number(kayit.sureSn) || 0
    });

    try {
      localStorage.setItem(`${GECMIS_ON_EK}${anahtar}`, JSON.stringify(liste));
    } catch (err) {
      console.warn("Oturum geçmişi kaydedilemedi:", err);
    }
  }

  function csvHucre(deger) {
    const s = String(deger ?? "").replace(/"/g, '""');
    return `"${s}"`;
  }

  function csvDisaAktar(tumKullanicilar = false, anonimMi = false) {
    const baslik = ["Kullanici", "Tarih", "Mod", "Seviye", "Dogru", "Yanlis", "Atlanan", "Toplam", "BasariYuzde", "SureSn"];
    const satirlar = [baslik.map(csvHucre).join(",")];

    const hedefler = tumKullanicilar
      ? hesaplariHamOku()
      : [aktifHesapAl()].filter(Boolean);

    hedefler.forEach((h, idx) => {
      const etiket = anonimMi ? `Katilimci_${idx + 1}` : h.isim;
      const gecmis = oturumGecmisiniAl(h.kullaniciAnahtari);
      gecmis.forEach((g) => {
        satirlar.push(
          [etiket, g.tarih, g.mod, g.seviye, g.dogru, g.yanlis, g.atlanan, g.toplam, g.basariYuzde, g.sureSn]
            .map(csvHucre)
            .join(",")
        );
      });
    });

    const csvIcerik = "\uFEFF" + satirlar.join("\n");
    const blob = new Blob([csvIcerik], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = anonimMi
      ? `learnit_anonim_arastirma_verisi_${bugunTarihi()}.csv`
      : `learnit_gelisim_raporu_${bugunTarihi()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // Sayfa yüklendiğinde eski tekil profilleri otomatik taşı
  migrasyonYap();


  // =========================================================================
  // ARKADAŞLIK İSTEKLERİ VE BİRE BİR SOHBET (Yerel Depolama)
  // =========================================================================
  const ARKADAS_ISTEK_ANAHTARI = "learnitArkadasIstekleri";
  const MESAJ_ANAHTARI = "learnitMesajlar";

  function istekleriOku() {
    try {
      const liste = JSON.parse(localStorage.getItem(ARKADAS_ISTEK_ANAHTARI) || "[]");
      return Array.isArray(liste) ? liste : [];
    } catch {
      return [];
    }
  }

  function istekleriKaydet(liste) {
    localStorage.setItem(ARKADAS_ISTEK_ANAHTARI, JSON.stringify(liste));
  }

  function mesajlariOku() {
    try {
      const liste = JSON.parse(localStorage.getItem(MESAJ_ANAHTARI) || "[]");
      return Array.isArray(liste) ? liste : [];
    } catch {
      return [];
    }
  }

  function mesajlariKaydet(liste) {
    localStorage.setItem(MESAJ_ANAHTARI, JSON.stringify(liste));
  }

  function sohbetAnahtari(id1, id2) {
    return [String(id1), String(id2)].sort().join("__");
  }

  function arkadaslikDurumuAl(hedefId) {
    const aktif = aktifHesapAl();
    if (!aktif || !hedefId || aktif.id === hedefId) return "kendisi";

    const istek = istekleriOku().find(
      (r) =>
        (r.gonderenId === aktif.id && r.alanId === hedefId) ||
        (r.gonderenId === hedefId && r.alanId === aktif.id)
    );
    if (!istek) return "yok";
    if (istek.durum === "kabul") return "arkadas";
    if (istek.durum === "beklemede") {
      return istek.gonderenId === aktif.id ? "gonderildi" : "geldi";
    }
    return "yok";
  }

  function arkadaslikIstegiGonder(hedefId) {
    const aktif = aktifHesapAl();
    if (!aktif) return { ok: false, mesaj: "Önce giriş yapmalısın." };
    if (aktif.id === hedefId) return { ok: false, mesaj: "Kendine istek gönderemezsin." };

    const hesaplar = hesaplariHamOku();
    if (!hesaplar.some((h) => h.id === hedefId)) {
      return { ok: false, mesaj: "Kullanıcı bulunamadı." };
    }

    const durum = arkadaslikDurumuAl(hedefId);
    if (durum === "arkadas") return { ok: false, mesaj: "Zaten arkadaşsınız." };
    if (durum === "gonderildi") return { ok: false, mesaj: "Zaten istek gönderilmiş." };
    if (durum === "geldi") return arkadaslikIsteginiYanitla(hedefId, true);

    const liste = istekleriOku().filter(
      (r) =>
        !(
          (r.gonderenId === aktif.id && r.alanId === hedefId) ||
          (r.gonderenId === hedefId && r.alanId === aktif.id)
        )
    );
    liste.push({
      gonderenId: aktif.id,
      alanId: hedefId,
      durum: "beklemede",
      tarih: new Date().toISOString()
    });
    istekleriKaydet(liste);
    return { ok: true, mesaj: "Arkadaşlık isteği gönderildi." };
  }

  function arkadaslikIsteginiYanitla(gonderenId, kabulMu) {
    const aktif = aktifHesapAl();
    if (!aktif) return { ok: false, mesaj: "Önce giriş yapmalısın." };

    const liste = istekleriOku();
    const idx = liste.findIndex(
      (r) => r.gonderenId === gonderenId && r.alanId === aktif.id && r.durum === "beklemede"
    );
    if (idx === -1) return { ok: false, mesaj: "İstek bulunamadı." };

    if (kabulMu) {
      liste[idx].durum = "kabul";
      liste[idx].yanitTarihi = new Date().toISOString();
    } else {
      liste.splice(idx, 1);
    }
    istekleriKaydet(liste);
    return { ok: true, mesaj: kabulMu ? "Arkadaşlık isteği kabul edildi!" : "İstek reddedildi." };
  }

  function arkadasCikar(hedefId) {
    const aktif = aktifHesapAl();
    if (!aktif) return { ok: false };
    const liste = istekleriOku().filter(
      (r) =>
        !(
          (r.gonderenId === aktif.id && r.alanId === hedefId) ||
          (r.gonderenId === hedefId && r.alanId === aktif.id)
        )
    );
    istekleriKaydet(liste);
    return { ok: true };
  }

  function arkadasOzetiAl() {
    const aktif = aktifHesapAl();
    if (!aktif) {
      return { arkadaslar: [], gelenIstekler: [], gidenIstekler: [], digerleri: [], toplamBildirim: 0 };
    }

    const tumu = tumHesaplariAl();
    const arkadaslar = [];
    const gelenIstekler = [];
    const gidenIstekler = [];
    const digerleri = [];
    const mesajlar = mesajlariOku();

    tumu.forEach((k) => {
      if (k.id === aktif.id) return;
      const durum = arkadaslikDurumuAl(k.id);
      const oda = sohbetAnahtari(aktif.id, k.id);
      const okunmamis = mesajlar.filter(
        (m) => m.oda === oda && m.alanId === aktif.id && !m.okundu
      ).length;
      const kayit = { ...k, arkadasDurum: durum, okunmamis };

      if (durum === "arkadas") arkadaslar.push(kayit);
      else if (durum === "geldi") gelenIstekler.push(kayit);
      else if (durum === "gonderildi") gidenIstekler.push(kayit);
      else digerleri.push(kayit);
    });

    const okunmamisMesajToplam = arkadaslar.reduce((t, a) => t + (a.okunmamis || 0), 0);
    return {
      arkadaslar,
      gelenIstekler,
      gidenIstekler,
      digerleri,
      toplamBildirim: gelenIstekler.length + okunmamisMesajToplam
    };
  }

  function mesajlariGetir(hedefId) {
    const aktif = aktifHesapAl();
    if (!aktif || !hedefId) return [];
    const oda = sohbetAnahtari(aktif.id, hedefId);
    const tumMesajlar = mesajlariOku();
    let degisti = false;

    tumMesajlar.forEach((m) => {
      if (m.oda === oda && m.alanId === aktif.id && !m.okundu) {
        m.okundu = true;
        degisti = true;
      }
    });
    if (degisti) mesajlariKaydet(tumMesajlar);

    return tumMesajlar
      .filter((m) => m.oda === oda)
      .map((m) => ({ ...m, benimMi: m.gonderenId === aktif.id }));
  }

  function mesajGonder(hedefId, metin) {
    const aktif = aktifHesapAl();
    if (!aktif) return { ok: false, mesaj: "Önce giriş yapmalısın." };
    const temiz = String(metin || "").trim().slice(0, 400);
    if (!temiz) return { ok: false, mesaj: "Boş mesaj gönderilemez." };
    const mesajFiltre = window.GuvenlikFiltresi?.kontrolEt?.(temiz);
    if (mesajFiltre && !mesajFiltre.temiz) {
      return { ok: false, mesaj: mesajFiltre.sebep };
    }
    if (arkadaslikDurumuAl(hedefId) !== "arkadas") {
      return { ok: false, mesaj: "Mesaj göndermek için önce arkadaş olmalısınız." };
    }

    const liste = mesajlariOku();
    const yeniMesaj = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      oda: sohbetAnahtari(aktif.id, hedefId),
      gonderenId: aktif.id,
      alanId: hedefId,
      metin: temiz,
      tarih: new Date().toISOString(),
      okundu: false
    };
    liste.push(yeniMesaj);
    mesajlariKaydet(liste);
    return { ok: true, kayit: yeniMesaj };
  }

  window.KullaniciSistemi = {
    arkadaslikDurumuAl,
    arkadaslikIstegiGonder,
    arkadaslikIsteginiYanitla,
    arkadasCikar,
    arkadasOzetiAl,
    mesajlariGetir,
    mesajGonder,
    bugunTarihi,
    anahtarNormalizeEt,
    guvenliFotoUrl,
    aktifHesapAl,
    tumHesaplariAl,
    kayitOl,
    girisYap,
    profilGuncelle,
    cikisYap,
    oturumGecmisiniAl,
    oturumVerisiKaydet,
    csvDisaAktar
  };
})();
