(function () {
  "use strict";

  // Türkçe ve İngilizce temel küfür / argo / hakaret / nefret söylemi kök ve ifadeleri.
  // NOT: Yanlış pozitifleri (ör. "class", "pass", "assassin", "balık", "aslan") önlemek için
  // kelime sınırı ve kontrollü normalizasyon uygulanır.
  const YASAKLI_TAM_KELIMELER = [
    // Türkçe
    "amk", "aq", "amq", "mk", "oc", "oç", "sg", "siktir", "sik", "sikerim", "sikim", "sikeyim",
    "sikik", "siktirgit", "orospu", "orosbu", "orospucocugu", "piç", "pic", "pezevenk", "gavat",
    "yavsak", "yavşak", "got", "göt", "gotveren", "götveren", "yarak", "yarrak", "amcik", "amcık",
    "kaltak", "kahpe", "surtuk", "sürtük", "ibne", "top", "puşt", "pust", "dalyarak", "mal",
    "salak", "gerizekali", "gerizekalı", "aptal", "embesil", "ahmak", "dangalak", "hıyar", "hiyar",
    "şerefsiz", "serefsiz", "haysiyetsiz", "namussuz", "köpek", "it", "enayi", "ezik", "zavalli",
    "zavallı", "gebersin", "geber", "bok", "boktan", "bokye", "sıçayım", "sicayim", "kaltak",
    "kavat", "lavuk", "dallama", "hırbo", "hirbo", "denyo", "züppe", "zuppe", "trol",
    // İngilizce
    "fuck", "fucking", "fucker", "motherfucker", "shit", "bullshit", "bitch", "bastard",
    "asshole", "dick", "dickhead", "pussy", "cunt", "slut", "whore", "faggot", "nigger",
    "nigga", "retard", "retarded", "idiot", "moron", "stupid", "dumbass", "jerk", "crap",
    "stfu", "gtfo", "kys", "loser", "prick", "wanker", "twat", "porn", "sex", "nude"
  ];

  const YASAKLI_IFADELER = [
    "amına koy", "amina koy", "ananı sik", "anani sik", "babanı sik", "babani sik",
    "siktir git", "defol git", "orospu çocu", "orospu cocu", "piç kurusu", "pic kurusu",
    "göt lalesi", "got lalesi", "canın cehenneme", "canin cehenneme", "kendini öldür",
    "kendini oldur", "kill yourself", "go die", "fuck you", "fuck off", "son of a bitch",
    "shut the fuck up", "piece of shit", "you suck", "hate you", "i will kill"
  ];

  const LEET_HARITASI = {
    "0": "o",
    "1": "i",
    "3": "e",
    "4": "a",
    "5": "s",
    "7": "t",
    "@": "a",
    "$": "s",
    "!": "i",
    "€": "e",
    "ı": "i",
    "ğ": "g",
    "ü": "u",
    "ş": "s",
    "ö": "o",
    "ç": "c"
  };

  function metniNormalizeEt(ham) {
    const kucuk = String(ham || "").toLocaleLowerCase("tr-TR");
    let donusen = "";
    for (const ch of kucuk) {
      donusen += LEET_HARITASI[ch] ?? ch;
    }
    // Tekrarlı harfleri (örn. "saaaalaaaak" -> "salak") iki karakterden tek karaktere indir
    const sadelestirilmis = donusen.replace(/([a-z])\1{2,}/g, "$1");
    return sadelestirilmis;
  }

  function bosluklariSikistir(metin) {
    return metin.replace(/[^a-z0-9]/g, "");
  }

  const TAM_KELIME_SET = new Set(YASAKLI_TAM_KELIMELER.map((k) => metniNormalizeEt(k)));
  const IFADE_LISTESI = YASAKLI_IFADELER.map((i) => metniNormalizeEt(i));

  // Çok kısa ama sıklıkla kullanılan kelimelerin gizlenmiş hâllerini yakala (ör. "a.m.k", "s i k")
  const GIZLENMIS_DESENLER = [
    /\ba[\s._-]*m[\s._-]*k\b/,
    /\ba[\s._-]*q\b/,
    /\bo[\s._-]*c\b/,
    /\bs[\s._-]*i[\s._-]*k\b/,
    /\bf[\s._-]*u[\s._-]*c[\s._-]*k\b/,
    /\bs[\s._-]*h[\s._-]*i[\s._-]*t\b/,
    /\bb[\s._-]*i[\s._-]*t[\s._-]*c[\s._-]*h\b/
  ];

  function kontrolEt(metin) {
    const ham = String(metin || "").trim();
    if (!ham) return { temiz: true, sebep: "" };

    const norm = metniNormalizeEt(ham);

    // 1) Çok kelimeli kötü ifadeler
    for (const ifade of IFADE_LISTESI) {
      if (norm.includes(ifade)) {
        return {
          temiz: false,
          sebep: "Uygunsuz veya kırıcı ifade tespit edildi. Lütfen saygılı bir dil kullan."
        };
      }
    }

    // 2) Noktalama / boşlukla gizlenmiş küfürler
    for (const regex of GIZLENMIS_DESENLER) {
      if (regex.test(norm)) {
        return {
          temiz: false,
          sebep: "Uygunsuz veya gizlenmiş argo ifade tespit edildi. Lütfen mesajını düzenle."
        };
      }
    }

    // 3) Tekil kelime kontrolü (yanlış pozitif olmaması için kelime sınırı ile)
    const kelimeler = norm
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean);

    for (const kelime of kelimeler) {
      // Tekrarlı iki harfli varyantları da yakala (ör. "saallakk" -> "salak")
      const tekilHarf = kelime.replace(/([a-z])\1+/g, "$1");
      if (TAM_KELIME_SET.has(kelime) || TAM_KELIME_SET.has(tekilHarf)) {
        return {
          temiz: false,
          sebep: "Küfür, argo veya hakaret içeren ifadeler kullanılamaz."
        };
      }
    }

    // 4) Çok uzun tek parça gizli kelimeler (örn. "o.r.o.s.p.u", "s_i_k_t_i_r")
    const sikisik = bosluklariSikistir(norm);
    for (const ifade of ["orospu", "siktir", "pezevenk", "yavsak", "motherfucker", "asshole"]) {
      if (sikisik.includes(ifade)) {
        return {
          temiz: false,
          sebep: "Uygunsuz ifade tespit edildi. Lütfen saygılı bir dil kullan."
        };
      }
    }

    return { temiz: true, sebep: "" };
  }

  window.GuvenlikFiltresi = {
    kontrolEt,
    metniNormalizeEt
  };
})();
