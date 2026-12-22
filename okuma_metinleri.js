(function () {
  function diziAl(ad) {
    const deger = window[ad];
    return Array.isArray(deger) ? deger : [];
  }

  window.OKUMA_METINLERI = {
    Baslangic: diziAl("OKUMA_BASLANGIC"),
    Orta: diziAl("OKUMA_ORTA"),
    Ileri: diziAl("OKUMA_ILERI")
  };

  function bugunAnahtari() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function hashSayi(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  window.gunlukOkumaMetinleriniGetir = function (seviye, adet = 3) {
    const havuz =
      window.OKUMA_METINLERI[seviye] ||
      window.OKUMA_METINLERI.Orta ||
      window.OKUMA_METINLERI.Baslangic ||
      window.OKUMA_METINLERI.Ileri ||
      [];

    if (!havuz.length) return [];

    const kopya = havuz.slice();
    let state = hashSayi(`${bugunAnahtari()}_${seviye}`) || 1;

    for (let i = kopya.length - 1; i > 0; i--) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const j = state % (i + 1);
      [kopya[i], kopya[j]] = [kopya[j], kopya[i]];
    }

    return kopya.slice(0, adet);
  };

  window.okumaBugunTarihi = bugunAnahtari;
})();