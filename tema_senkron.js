(function () {
  "use strict";

  const TEMALAR = {
    aero: {
      ad: "Mavi - Mor Tema",
      gradyan: "linear-gradient(135deg, #acccf5 0%, #3b82f6 55%, #8f46cf 100%)",
      renk: "#3b82f6"
    },
    yesil: {
      ad: "Yeşil Tema",
      gradyan: "linear-gradient(135deg, #98e4b4 10%, #34bb66 45%, #0c5e2a 100%)",
      renk: "#16a34a"
    },
    gunbatimi: {
      ad: "Sarı - Turuncu - Kırmızı Tema",
      gradyan: "linear-gradient(135deg, #fde047 0%, #f97316 55%, #dc2626 100%)",
      renk: "#f97316"
    },
    gece: {
      ad: "Koyu Mor - Koyu Mavi Tema",
      gradyan: "linear-gradient(140deg, #b6a6e2 0%, #7549db 50%, #741fa5 100%)",
      renk: "#7549db"
    },
    okyanus: {
      ad: "Okyanus Teması (Turkuaz - Deniz Mavisi)",
      gradyan: "linear-gradient(135deg, #0f766e 0%, #0d9488 48%, #38bdf8 100%)",
      renk: "#0d9488"
    },
    gul: {
      ad: "Gül Kuvars Teması (Mercan - Bordo - Mor)",
      gradyan: "linear-gradient(135deg, #fb7185 0%, #e11d48 52%, #7e22ce 100%)",
      renk: "#e11d48"
    },
    aurora: {
      ad: "Aurora Teması (Gece Laciverti - Zümrüt - İndigo)",
      gradyan: "linear-gradient(135deg, #0f172a 0%, #0f766e 48%, #6366f1 100%)",
      renk: "#6366f1"
    },
    altin: {
      ad: "Altın Güneş Teması (Sarı - Amber)",
      gradyan: "linear-gradient(135deg, #fef08a 0%, #f59e0b 52%, #b45309 100%)",
      renk: "#f59e0b"
    },
    lavanta: {
      ad: "Lavanta Bulutu Teması (Lila - Mor)",
      gradyan: "linear-gradient(135deg, #f5d0fe 0%, #c084fc 52%, #6d28d9 100%)",
      renk: "#a855f7"
    }
  };

  function kayitliProfilOku() {
    const anahtarlar = ["learnitProfil", "learnitAktifKullanici", "learnitKullanici", "learnitHesap"];
    for (const k of anahtarlar) {
      try {
        const ham = localStorage.getItem(k);
        if (!ham) continue;
        const parsed = JSON.parse(ham);
        if (parsed && typeof parsed === "object") return parsed;
      } catch {}
    }
    return null;
  }

  function aktifTemaAdiAl() {
    const profil = kayitliProfilOku();
    let tema = "aero";
    try {
      tema = localStorage.getItem("learnitTema") || profil?.tema || "aero";
    } catch {}
    tema = String(tema || "aero").toLowerCase().trim();
    return TEMALAR[tema] ? tema : "aero";
  }

  function aktifCizgiAdiAl() {
    const profil = kayitliProfilOku();
    let cizgi = "yon1";
    try {
      cizgi =
        localStorage.getItem("learnitCizgiler") ||
        localStorage.getItem("learnitCizgi") ||
        profil?.cizgiler ||
        profil?.cizgi ||
        "yon1";
    } catch {}
    return ["yon1", "yon2", "kapali", "yok"].includes(cizgi) ? cizgi : "yon1";
  }

  function stilEtiketiUygula(gradyan) {
    let styleEl = document.getElementById("learnitTemaZorlaStyle");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "learnitTemaZorlaStyle";
      (document.head || document.documentElement).appendChild(styleEl);
    }
    styleEl.textContent = `
      html[data-tema], body[data-tema] {
        --aktif-tema-gradyan: ${gradyan};
        background-image: ${gradyan} !important;
        background-attachment: fixed !important;
        background-size: cover !important;
      }
      .tema-daire-okyanus {
        background: linear-gradient(135deg, #0f766e 0%, #0d9488 48%, #38bdf8 100%) !important;
      }
      .tema-daire-gul {
        background: linear-gradient(135deg, #fb7185 0%, #e11d48 52%, #7e22ce 100%) !important;
      }
      .tema-daire-aurora {
        background: linear-gradient(135deg, #0f172a 0%, #0f766e 48%, #6366f1 100%) !important;
      }
      .tema-daire-altin {
        background: linear-gradient(135deg, #fef08a 0%, #f59e0b 52%, #b45309 100%) !important;
      }
      .tema-daire-lavanta {
        background: linear-gradient(135deg, #f5d0fe 0%, #c084fc 52%, #6d28d9 100%) !important;
      }
    `;
  }

  const ERISILEBILIRLIK_ANAHTARI = "learnitErisilebilirlik";

  function erisilebilirlikAl() {
    try {
      const ham = JSON.parse(localStorage.getItem(ERISILEBILIRLIK_ANAHTARI) || "null");
      return {
        buyukYazi: Boolean(ham?.buyukYazi),
        animasyonAzalt: Boolean(ham?.animasyonAzalt),
        yuksekKontrast: Boolean(ham?.yuksekKontrast)
      };
    } catch {
      return { buyukYazi: false, animasyonAzalt: false, yuksekKontrast: false };
    }
  }

  function erisilebilirlikUygula(ayar = erisilebilirlikAl()) {
    const kok = document.documentElement;
    kok.dataset.buyukYazi = ayar.buyukYazi ? "true" : "false";
    kok.dataset.animasyonAzalt = ayar.animasyonAzalt ? "true" : "false";
    kok.dataset.yuksekKontrast = ayar.yuksekKontrast ? "true" : "false";
  }

  function erisilebilirlikAyarla(kismi) {
    const guncel = { ...erisilebilirlikAl(), ...(kismi || {}) };
    try {
      localStorage.setItem(ERISILEBILIRLIK_ANAHTARI, JSON.stringify(guncel));
    } catch {}
    erisilebilirlikUygula(guncel);
    return guncel;
  }

  function uygula(temaAdi = aktifTemaAdiAl(), cizgiMod = aktifCizgiAdiAl()) {
    const secilenTema = TEMALAR[temaAdi] ? temaAdi : "aero";
    const gradyan = TEMALAR[secilenTema].gradyan;

    document.documentElement.dataset.tema = secilenTema;
    document.documentElement.dataset.cizgi = cizgiMod;
    document.documentElement.dataset.cizgiler = cizgiMod;
    document.documentElement.style.setProperty("--aktif-tema-gradyan", gradyan);

    erisilebilirlikUygula();
    stilEtiketiUygula(gradyan);

    if (document.body) {
      document.body.dataset.tema = secilenTema;
      document.body.dataset.cizgi = cizgiMod;
      document.body.dataset.cizgiler = cizgiMod;
      document.body.style.setProperty("--aktif-tema-gradyan", gradyan);
      document.body.style.backgroundImage = gradyan;

      const cizgiEl = document.querySelector(".arka-plan-cizgiler");
      if (cizgiEl) {
        cizgiEl.dataset.tema = secilenTema;
        cizgiEl.dataset.cizgi = cizgiMod;
        cizgiEl.dataset.cizgiler = cizgiMod;
        cizgiEl.classList.remove("yon1", "yon2", "kapali", "yok");
        cizgiEl.classList.add(cizgiMod);
        cizgiEl.style.display = (cizgiMod === "kapali" || cizgiMod === "yok") ? "none" : "";
      }
    }
  }

  function kaydetVeUygula(temaAdi) {
    const secilenTema = TEMALAR[temaAdi] ? temaAdi : "aero";
    try {
      localStorage.setItem("learnitTema", secilenTema);
    } catch {}
    uygula(secilenTema, aktifCizgiAdiAl());
    return secilenTema;
  }

  // İlk çizimden önce hemen uygula (maviye dönme/flash engellenir)
  uygula();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => uygula());
  }
  window.addEventListener("pageshow", () => uygula());
  window.addEventListener("storage", (e) => {
    if (
      e.key === "learnitTema" ||
      e.key === "learnitCizgiler" ||
      e.key === "learnitCizgi" ||
      e.key === ERISILEBILIRLIK_ANAHTARI
    ) {
      uygula();
    }
  });

  window.LearnItTema = {
    TEMALAR,
    aktifTemaAdiAl,
    aktifCizgiAdiAl,
    uygula,
    kaydetVeUygula,
    erisilebilirlikAl,
    erisilebilirlikAyarla
  };
})();
