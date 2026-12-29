(function () {
  "use strict";

  const ODUL_ON_EK = "learnitOdul_";
  const HATA_ON_EK = "learnitHatalar_";

  const RUTBELER = [
    { minXp: 0, ad: "Kelime Kaşifi", seviyeNo: 1, renk: "#7dd3fc" },
    { minXp: 100, ad: "Bağlam Gezgini", seviyeNo: 2, renk: "#86efac" },
    { minXp: 250, ad: "İletişim Elçisi", seviyeNo: 3, renk: "#fde047" },
    { minXp: 500, ad: "Maarif Bilgini", seviyeNo: 4, renk: "#f9a8d4" },
    { minXp: 900, ad: "Dil Ustası", seviyeNo: 5, renk: "#c4b5fd" }
  ];

  const ROZETLER = [
    {
      id: "ilk_adim",
      ad: "İlk Adım",
      aciklama: "İlk alıştırma oturumunu tamamla.",
      bonusXp: 15,
      ikon: "🌱"
    },
    {
      id: "kivilcim_3",
      ad: "Kıvılcım",
      aciklama: "3 günlük kesintisiz seriye ulaş.",
      bonusXp: 30,
      ikon: "🔥"
    },
    {
      id: "haftalik_7",
      ad: "Haftalık Kararlılık",
      aciklama: "7 günlük seriyi tamamla.",
      bonusXp: 75,
      ikon: "🏆"
    },
    {
      id: "kitap_kurdu",
      ad: "Kitap Kurdu",
      aciklama: "Bir Okuma Pratiği oturumunu tamamla.",
      bonusXp: 35,
      ikon: "📖"
    },
    {
      id: "hata_avcisi",
      ad: "Hata Avcısı",
      aciklama: "Hata Tekrarı ile en az 3 hatanı düzelt.",
      bonusXp: 40,
      ikon: "🎯"
    },
    {
      id: "tam_isabet",
      ad: "Tam İsabet",
      aciklama: "Herhangi bir testi %100 başarıyla tamamla.",
      bonusXp: 40,
      ikon: "💎"
    },
    {
      id: "uclu_kupa",
      ad: "Üçlü Kupa",
      aciklama: "Aynı gün Günün Pratiği'ndeki 3 modülü de bitir.",
      bonusXp: 60,
      ikon: "🥇"
    },
    {
      id: "sesini_duyur",
      ad: "Sesini Duyur",
      aciklama: "Bir Konuşma & Telaffuz Pratiği oturumunu tamamla.",
      bonusXp: 30,
      ikon: "🎙️"
    },
    {
      id: "sosyal_ogrenci",
      ad: "Sosyal Öğrenci",
      aciklama: "Arkadaş sisteminde en az 1 arkadaş edin.",
      bonusXp: 25,
      ikon: "🤝"
    },
    {
      id: "maarif_elcisi",
      ad: "Maarif Elçisi",
      aciklama: "Toplam 250 XP puanına ulaş.",
      bonusXp: 50,
      ikon: "⭐"
    }
  ];

  function aktifAnahtarAl() {
    const hesap = window.KullaniciSistemi?.aktifHesapAl?.();
    if (hesap?.kullaniciAnahtari) return hesap.kullaniciAnahtari;
    if (window.GunlukPratikDurum?.aktifKullaniciKisaAnahtarAl) {
      return window.GunlukPratikDurum.aktifKullaniciKisaAnahtarAl();
    }
    try {
      const p = JSON.parse(localStorage.getItem("learnitProfil") || "null");
      const raw = p?.kullaniciAnahtari || p?.isim || "misafir";
      return String(raw).toLocaleLowerCase("tr-TR").replace(/[^a-z0-9_-]/g, "_") || "misafir";
    } catch {
      return "misafir";
    }
  }

  function varsayilanOdulVerisi() {
    return {
      xp: 0,
      cozulenOturum: 0,
      cozulenSoru: 0,
      dogruSoru: 0,
      duzeltilenHataSayisi: 0,
      tamIsabetSayisi: 0,
      okumaSayisi: 0,
      konusmaSayisi: 0,
      seriTamamSayisi: 0,
      ucluTamamSayisi: 0,
      acilanRozetler: [],
      seciliCerceve: "yok",
      sonGuncelleme: ""
    };
  }

  function veriyiAl() {
    const anahtar = `${ODUL_ON_EK}${aktifAnahtarAl()}`;
    try {
      const ham = JSON.parse(localStorage.getItem(anahtar) || "null");
      if (!ham || typeof ham !== "object") return varsayilanOdulVerisi();
      return {
        ...varsayilanOdulVerisi(),
        ...ham,
        acilanRozetler: Array.isArray(ham.acilanRozetler) ? ham.acilanRozetler : []
      };
    } catch {
      return varsayilanOdulVerisi();
    }
  }

  function veriyiKaydet(veri) {
    const anahtar = `${ODUL_ON_EK}${aktifAnahtarAl()}`;
    veri.sonGuncelleme = new Date().toISOString();
    try {
      localStorage.setItem(anahtar, JSON.stringify(veri));
    } catch (err) {
      console.warn("Ödül verisi kaydedilemedi:", err);
    }
  }

  function rutbeBilgisiAl(xp = veriyiAl().xp) {
    const veri = veriyiAl();
    const puan = Math.max(0, Number(xp) || 0);
    let aktif = RUTBELER[0];
    let sonraki = null;

    for (let i = 0; i < RUTBELER.length; i++) {
      if (puan >= RUTBELER[i].minXp) {
        aktif = RUTBELER[i];
        sonraki = RUTBELER[i + 1] || null;
      }
    }

    const taban = aktif.minXp;
    const hedef = sonraki ? sonraki.minXp : aktif.minXp + 200;
    const yuzde = sonraki
      ? Math.min(100, Math.round(((puan - taban) / Math.max(1, hedef - taban)) * 100))
      : 100;

    const acikCerceveler = ["yok"];
    if (puan >= 100) acikCerceveler.push("altin");
    if (puan >= 300) acikCerceveler.push("elmas");

    const secili = acikCerceveler.includes(veri.seciliCerceve) ? veri.seciliCerceve : "yok";

    return {
      xp: puan,
      aktif,
      sonraki,
      kalanXp: sonraki ? Math.max(0, sonraki.minXp - puan) : 0,
      yuzde,
      cerceve: secili,
      acikCerceveler,
      enYuksekCerceve: puan >= 300 ? "elmas" : puan >= 100 ? "altin" : "yok"
    };
  }

  function cerceveSec(cerceveId) {
    const veri = veriyiAl();
    const bilgi = rutbeBilgisiAl(veri.xp);
    if (!bilgi.acikCerceveler.includes(cerceveId)) {
      return { ok: false, mesaj: "Bu çerçeve için gereken XP henüz açılmadı." };
    }
    veri.seciliCerceve = cerceveId;
    veriyiKaydet(veri);
    return { ok: true, cerceve: cerceveId };
  }

  function rozetDurumlariAl() {
    const veri = veriyiAl();
    const acikSet = new Set(veri.acilanRozetler);
    return ROZETLER.map((r) => ({
      ...r,
      kazanildi: acikSet.has(r.id)
    }));
  }

  function rozetleriKontrolEt(veri, ekBilgi = {}) {
    const acikSet = new Set(veri.acilanRozetler);
    const yeniRozetler = [];
    const seri = Number(ekBilgi.seri ?? localStorage.getItem("learnitSeri")) || 0;

    const kontrol = (id, kosul) => {
      if (kosul && !acikSet.has(id)) {
        const tanim = ROZETLER.find((r) => r.id === id);
        if (!tanim) return;
        acikSet.add(id);
        veri.xp += tanim.bonusXp;
        yeniRozetler.push(tanim);
      }
    };

    kontrol("ilk_adim", veri.cozulenOturum >= 1);
    kontrol("kivilcim_3", seri >= 3);
    kontrol("haftalik_7", seri >= 7);
    kontrol("kitap_kurdu", veri.okumaSayisi >= 1);
    kontrol("hata_avcisi", veri.duzeltilenHataSayisi >= 3);
    kontrol("tam_isabet", veri.tamIsabetSayisi >= 1);
    kontrol("uclu_kupa", veri.ucluTamamSayisi >= 1 || Boolean(ekBilgi.ucluTamam));
    kontrol("sesini_duyur", veri.konusmaSayisi >= 1);
    kontrol("sosyal_ogrenci", Number(ekBilgi.arkadasSayisi || 0) >= 1);
    kontrol("maarif_elcisi", veri.xp >= 250);

    veri.acilanRozetler = [...acikSet];
    return yeniRozetler;
  }

  function oturumOdullendir({ mod = "pratik", dogru = 0, toplam = 0, seviye = "Baslangic", seri = null, ucluTamam = false } = {}) {
    const veri = veriyiAl();
    const oncekiRutbe = rutbeBilgisiAl(veri.xp).aktif;

    const d = Math.max(0, Number(dogru) || 0);
    const t = Math.max(0, Number(toplam) || 0);
    const seviyeCarpani = seviye === "Ileri" ? 1.3 : seviye === "Orta" ? 1.15 : 1;

    // Tamamlama taban XP + doğru yanıt XP
    const tabanXp = mod === "seri" ? 20 : mod === "okuma" ? 25 : mod === "konusma" ? 20 : 15;
    const soruXp = Math.round(d * 6 * seviyeCarpani);
    let kazanilanXp = tabanXp + soruXp;

    veri.cozulenOturum += 1;
    veri.cozulenSoru += t;
    veri.dogruSoru += d;

    if (mod === "okuma") veri.okumaSayisi += 1;
    if (mod === "konusma") veri.konusmaSayisi += 1;
    if (mod === "seri") veri.seriTamamSayisi += 1;
    if (t > 0 && d >= t) {
      veri.tamIsabetSayisi += 1;
      kazanilanXp += 10;
    }

    // Günlük 3'lü kontrolü
    let bugunUclu = Boolean(ucluTamam);
    try {
      const gunluk = window.GunlukPratikDurum?.gunlukDurumOku?.();
      if (gunluk?.tamamlanan?.ceviri && gunluk?.tamamlanan?.coktan && gunluk?.tamamlanan?.bosluk) {
        bugunUclu = true;
      }
    } catch {}
    if (bugunUclu) veri.ucluTamamSayisi = Math.max(1, veri.ucluTamamSayisi);

    veri.xp += kazanilanXp;
    const yeniRozetler = rozetleriKontrolEt(veri, { seri, ucluTamam: bugunUclu });
    // İkinci geçiş: rozet bonus XP'si 250 eşiği açtıysa maarif_elcisi kontrolü
    const ekRozetler = rozetleriKontrolEt(veri, { seri, ucluTamam: bugunUclu });
    const tumYeniRozetler = [...yeniRozetler, ...ekRozetler];

    veriyiKaydet(veri);

    const yeniRutbeObj = rutbeBilgisiAl(veri.xp);
    const rutbeAtladi = yeniRutbeObj.aktif.seviyeNo > oncekiRutbe.seviyeNo;

    const bonusToplam = tumYeniRozetler.reduce((s, r) => s + r.bonusXp, 0);

    if (tumYeniRozetler.length) {
      bildirimGoster(
        `${tumYeniRozetler[0].ikon} Yeni Rozet: ${tumYeniRozetler[0].ad}!`,
        `+${kazanilanXp + bonusToplam} XP kazandın (${yeniRutbeObj.aktif.ad}).`
      );
    } else if (rutbeAtladi) {
      bildirimGoster(
        `🎉 Rütbe Atladın: ${yeniRutbeObj.aktif.ad}!`,
        `Toplam ${veri.xp} XP ile yeni akademik unvan açıldı.`
      );
    }

    return {
      kazanilanXp: kazanilanXp + bonusToplam,
      yeniRozetler: tumYeniRozetler,
      toplamXp: veri.xp,
      rutbe: yeniRutbeObj.aktif,
      rutbeAtladi
    };
  }

  function sosyalRozetKontrol(arkadasSayisi) {
    if (Number(arkadasSayisi) < 1) return [];
    const veri = veriyiAl();
    const yeni = rozetleriKontrolEt(veri, { arkadasSayisi });
    if (yeni.length) {
      veriyiKaydet(veri);
      bildirimGoster(`${yeni[0].ikon} Yeni Rozet: ${yeni[0].ad}!`, `+${yeni[0].bonusXp} XP kazandın!`);
    }
    return yeni;
  }

  // =========================================================================
  // HATA BAZLI KİŞİSELLEŞTİRME MOTORU (Mistake Bank)
  // =========================================================================
  function hatalariHamOku() {
    const anahtar = `${HATA_ON_EK}${aktifAnahtarAl()}`;
    try {
      const liste = JSON.parse(localStorage.getItem(anahtar) || "[]");
      return Array.isArray(liste) ? liste : [];
    } catch {
      return [];
    }
  }

  function hatalariKaydet(liste) {
    const anahtar = `${HATA_ON_EK}${aktifAnahtarAl()}`;
    try {
      localStorage.setItem(anahtar, JSON.stringify(liste.slice(-120)));
    } catch (err) {
      console.warn("Hata defteri kaydedilemedi:", err);
    }
  }

  function hataAnahtariUret(mod, soruMetni, dogruCevap) {
    const temiz = (s) => String(s || "").toLowerCase().replace(/\s+/g, " ").trim().slice(0, 90);
    return `${mod}::${temiz(soruMetni)}::${temiz(dogruCevap)}`;
  }

  function hataKaydet({
    mod = "genel",
    konu = "Genel",
    seviye = "Baslangic",
    soruMetni = "",
    dogruCevap = "",
    kullaniciCevabi = "",
    aciklama = "",
    secenekler = null
  } = {}) {
    if (!soruMetni || !dogruCevap) return;
    const liste = hatalariHamOku();
    const tekilAnahtar = hataAnahtariUret(mod, soruMetni, dogruCevap);
    const mevcutIdx = liste.findIndex((h) => h.anahtar === tekilAnahtar);

    if (mevcutIdx >= 0) {
      liste[mevcutIdx].yanlisSayisi = (liste[mevcutIdx].yanlisSayisi || 1) + 1;
      liste[mevcutIdx].dogruTekrar = 0;
      liste[mevcutIdx].cozuldu = false;
      liste[mevcutIdx].kullaniciCevabi = String(kullaniciCevabi || "—");
      liste[mevcutIdx].sonTarih = new Date().toISOString();
    } else {
      liste.push({
        id: `err_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        anahtar: tekilAnahtar,
        mod,
        konu: String(konu || "Genel"),
        seviye: String(seviye || "Baslangic"),
        soruMetni: String(soruMetni),
        dogruCevap: String(dogruCevap),
        kullaniciCevabi: String(kullaniciCevabi || "—"),
        aciklama: String(aciklama || ""),
        secenekler: Array.isArray(secenekler) ? secenekler.slice(0, 4) : null,
        yanlisSayisi: 1,
        dogruTekrar: 0,
        cozuldu: false,
        sonTarih: new Date().toISOString()
      });
    }

    hatalariKaydet(liste);
  }

  function aktifHatalariAl() {
    return hatalariHamOku()
      .filter((h) => !h.cozuldu)
      .sort((a, b) => (b.yanlisSayisi || 1) - (a.yanlisSayisi || 1));
  }

  function hataYanitla(id, dogruMu) {
    const liste = hatalariHamOku();
    const idx = liste.findIndex((h) => h.id === id);
    if (idx === -1) return { mezunOldu: false };

    const kayit = liste[idx];
    let mezunOldu = false;

    if (dogruMu) {
      kayit.dogruTekrar = (kayit.dogruTekrar || 0) + 1;
      kayit.cozuldu = true;
      mezunOldu = true;

      const veri = veriyiAl();
      veri.duzeltilenHataSayisi = (veri.duzeltilenHataSayisi || 0) + 1;
      veri.xp += 12;
      const yeni = rozetleriKontrolEt(veri);
      veriyiKaydet(veri);

      if (yeni.length) {
        bildirimGoster(`${yeni[0].ikon} Yeni Rozet: ${yeni[0].ad}!`, `+${yeni[0].bonusXp} XP kazandın!`);
      }
    } else {
      kayit.yanlisSayisi = (kayit.yanlisSayisi || 1) + 1;
      kayit.dogruTekrar = 0;
      kayit.sonTarih = new Date().toISOString();
    }

    hatalariKaydet(liste);
    return { mezunOldu, kayit };
  }

  function zayifKonulariAl() {
    const sayac = {};
    aktifHatalariAl().forEach((h) => {
      const k = h.konu || "Genel";
      sayac[k] = (sayac[k] || 0) + (h.yanlisSayisi || 1);
    });
    return Object.entries(sayac)
      .map(([konu, puan]) => ({ konu, puan }))
      .sort((a, b) => b.puan - a.puan);
  }

  // =========================================================================
  // WEB SPEECH API (SESLİ OKUMA / TELAFFUZ)
  // =========================================================================
  function sesliOku(metin, hiz = 0.95, dil = "en-US", onBitir = null) {
    if (!("speechSynthesis" in window)) {
      if (typeof onBitir === "function") onBitir(false);
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const ifade = new SpeechSynthesisUtterance(String(metin || ""));
      ifade.lang = dil;
      ifade.rate = Math.min(1.3, Math.max(0.6, Number(hiz) || 0.95));
      const sesler = window.speechSynthesis.getVoices?.() || [];
      const enSes = sesler.find((s) => /^en[-_](US|GB)/i.test(s.lang)) || sesler.find((s) => /^en/i.test(s.lang));
      if (enSes) ifade.voice = enSes;
      if (typeof onBitir === "function") {
        ifade.onend = () => onBitir(true);
        ifade.onerror = () => onBitir(false);
      }
      window.speechSynthesis.speak(ifade);
      return true;
    } catch {
      if (typeof onBitir === "function") onBitir(false);
      return false;
    }
  }

  function sesiDurdur() {
    try {
      window.speechSynthesis?.cancel();
    } catch {}
  }

  // =========================================================================
  // TOAST BİLDİRİMİ
  // =========================================================================
  function bildirimGoster(baslik, altMetin) {
    if (!document.body) return;
    let kutu = document.getElementById("learnitOdulToast");
    if (!kutu) {
      const stil = document.createElement("style");
      stil.id = "learnitOdulToastStil";
      stil.textContent = `
        .learnit-odul-toast {
          position: fixed;
          top: 22px;
          right: 22px;
          z-index: 99999;
          max-width: 340px;
          padding: 14px 18px;
          border-radius: 18px;
          border: 1.5px solid rgba(255,255,255,0.72);
          background: linear-gradient(135deg, rgba(15,23,42,0.88), rgba(30,58,138,0.88));
          backdrop-filter: blur(16px);
          color: #fff;
          box-shadow: 0 18px 42px rgba(0,0,0,0.35);
          font-family: "Segoe UI", system-ui, sans-serif;
          transform: translateY(-16px);
          opacity: 0;
          transition: transform .28s ease, opacity .28s ease;
          pointer-events: none;
        }
        .learnit-odul-toast.gorunur {
          transform: translateY(0);
          opacity: 1;
        }
        .learnit-odul-toast strong { display:block; font-size:0.98rem; margin-bottom:3px; color:#fde047; }
        .learnit-odul-toast span { display:block; font-size:0.84rem; opacity:0.92; line-height:1.35; }
      `;
      document.head.appendChild(stil);

      kutu = document.createElement("div");
      kutu.id = "learnitOdulToast";
      kutu.className = "learnit-odul-toast";
      kutu.setAttribute("role", "status");
      document.body.appendChild(kutu);
    }

    kutu.innerHTML = "";
    const s = document.createElement("strong");
    s.textContent = baslik;
    const sp = document.createElement("span");
    sp.textContent = altMetin;
    kutu.appendChild(s);
    kutu.appendChild(sp);

    requestAnimationFrame(() => kutu.classList.add("gorunur"));
    clearTimeout(kutu._zaman);
    kutu._zaman = setTimeout(() => {
      kutu.classList.remove("gorunur");
    }, 4200);
  }

  window.OdulSistemi = {
    RUTBELER,
    ROZETLER,
    veriyiAl,
    rutbeBilgisiAl,
    cerceveSec,
    rozetDurumlariAl,
    oturumOdullendir,
    sosyalRozetKontrol,
    hataKaydet,
    aktifHatalariAl,
    hataYanitla,
    zayifKonulariAl,
    sesliOku,
    sesiDurdur,
    bildirimGoster
  };
})();
