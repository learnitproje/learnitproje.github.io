const SORU_HAVUZU = {
  Baslangic: {
    ad: "Başlangıç Seviyesi",
    test: [
      {
        soru: "\"I ___ coffee every morning.\" cümlesindeki boşluğa hangisi gelir?",
        secenekler: ["drink", "drinks", "drinking", "drank"],
        dogru: 0,
        aciklama: "\"I\" öznesiyle geniş zamanda fiil yalın (drink) kullanılır."
      },
      {
        soru: "\"Look forward to\" ifadesinin Türkçe karşılığı nedir?",
        secenekler: ["Ertelemek", "Dört gözle beklemek", "Vazgeçmek", "Hatırlatmak"],
        dogru: 1,
        aciklama: "Look forward to, gelecekteki bir şeyi heyecanla beklemek anlamına gelir."
      },
      {
        soru: "Arkadaşın geç kaldığında özür dilemek için en uygun ifade hangisidir?",
        secenekler: ["See you soon", "Sorry I'm late", "Good luck", "Never mind"],
        dogru: 1,
        aciklama: "Gecikme için doğrudan \"Sorry I'm late\" denir."
      },
      {
        soru: "\"She ___ to school by bus.\" cümlesinde boşluğa hangisi gelir?",
        secenekler: ["go", "goes", "going", "gone"],
        dogru: 1,
        aciklama: "Üçüncü tekil şahısta (she) geniş zamanda fiil -es/-s eki alır."
      },
      {
        soru: "\"Wake up\" ifadesinin anlamı nedir?",
        secenekler: ["Uyanmak", "Dışarı çıkmak", "Unutmak", "Beklemek"],
        dogru: 0,
        aciklama: "\"Wake up\" uyanmak anlamına gelir."
      },
      {
        soru: "Birinden nazikçe bir şey isterken hangisi daha uygundur?",
        secenekler: ["Give me water", "Can I have some water, please?", "No water", "Water now"],
        dogru: 1,
        aciklama: "Günlük İngilizcede nazik istek için \"Can I have..., please?\" kullanılır."
      },
      {
        soru: "\"There ___ two books on the desk.\" boşluğuna hangisi gelir?",
        secenekler: ["is", "are", "was", "be"],
        dogru: 1,
        aciklama: "Çoğul isimlerde (two books) şimdiki zamanda \"are\" kullanılır."
      },
      {
        soru: "\"Turn off the light\" ne demektir?",
        secenekler: ["Işığı aç", "Işığı kapat", "Camı sil", "Kapıyı çal"],
        dogru: 1,
        aciklama: "\"Turn off\" kapatmak/söndürmek anlamına gelir."
      },
      {
        soru: "\"I don't understand.\" cümlesinin anlamı nedir?",
        secenekler: ["Katılmıyorum.", "Anlamıyorum.", "Unuttum.", "Hazırım."],
        dogru: 1,
        aciklama: "\"Understand\" anlamak demektir."
      },
      {
        soru: "Hafta içi günlerde hangi edat kullanılır? \"___ Monday\"",
        secenekler: ["in", "at", "on", "to"],
        dogru: 2,
        aciklama: "Gün isimlerinden önce \"on\" kullanılır."
      }
    ],
    acikUclu: [
      {
        tur: "ingilizce_cumle",
        soru: "Yarın sabahki dersin için kendine kısa bir İngilizce hedef cümlesi yaz.",
        baglam: "Maarif Bağlam: Günlük hayatta kısa ve anlaşılır ifade üretimi.",
        ipucu: "\"I will study...\" veya \"I want to practice...\" ile başlayabilirsin.",
        anahtarKelimeler: ["study", "practice", "read", "learn", "finish", "review", "work", "will", "want"],
        minKarakter: 8,
        ornekYanit: "I will study English for 20 minutes."
      },
      {
        tur: "ceviri",
        soru: "\"Can you help me with this?\" cümlesini Türkçeye çevir.",
        baglam: "Maarif Bağlam: Okuduğunu/gördüğünü kendi cümlenle aktarma.",
        ipucu: "Yardım isteme anlamını yakalaman yeterli.",
        anahtarKelimeler: ["yardim", "yardımcı", "destek", "buna", "bunu", "eder misin"],
        minKarakter: 6,
        ornekYanit: "Bana bu konuda yardım edebilir misin?"
      },
      {
        tur: "ingilizce_cumle",
        soru: "En sevdiğin yiyecek veya içecek hakkında kısa bir İngilizce cümle kur.",
        baglam: "Maarif Bağlam: Beğeni ve tercih bildirme.",
        ipucu: "\"I like...\" veya \"My favorite food is...\" kalıbını kullanabilirsin.",
        anahtarKelimeler: ["like", "love", "favorite", "eat", "drink", "pizza", "tea", "coffee"],
        minKarakter: 7,
        ornekYanit: "I really like homemade soup."
      },
      {
        tur: "ceviri",
        soru: "\"See you tomorrow!\" ifadesini Türkçeye çevir.",
        baglam: "Maarif Bağlam: Vedalaşma kalıbını doğal biçimde aktarma.",
        ipucu: "Yarın görüşme anlamını yaz.",
        anahtarKelimeler: ["yarin", "gorusuruz", "gorusmek", "uzere"],
        minKarakter: 6,
        ornekYanit: "Yarın görüşürüz!"
      },
      {
        tur: "ingilizce_cumle",
        soru: "Şu an nerede olduğunu veya ne yaptığını kısa bir İngilizce cümleyle yaz.",
        baglam: "Maarif Bağlam: Bulunduğu durumu basitçe ifade etme.",
        ipucu: "\"I am at home.\" veya \"I am reading.\" deneyebilirsin.",
        anahtarKelimeler: ["am", "i m", "home", "school", "room", "sitting", "reading", "writing"],
        minKarakter: 7,
        ornekYanit: "I am at home studying."
      },
      {
        tur: "ceviri",
        soru: "\"Where is the train station?\" cümlesini Türkçeye çevir.",
        baglam: "Maarif Bağlam: Yer/yön sorusunu anlama ve aktarma.",
        ipucu: "Tren istasyonunun nerede olduğunu soran cümleyi kur.",
        anahtarKelimeler: ["tren", "istasyon", "nerede", "neresi"],
        minKarakter: 7,
        ornekYanit: "Tren istasyonu nerede?"
      },
      {
        tur: "ingilizce_cumle",
        soru: "Bugünkü havanın nasıl olduğunu kısa bir İngilizce cümleyle söyle.",
        baglam: "Maarif Bağlam: Çevresel gözlemi paylaşma.",
        ipucu: "\"It is sunny/cold/cloudy today.\" kullanabilirsin.",
        anahtarKelimeler: ["sunny", "cold", "warm", "cloudy", "rainy", "weather", "today", "it is"],
        minKarakter: 7,
        ornekYanit: "It is cold and windy today."
      }
    ]
  },
  Orta: {
    ad: "Orta Seviye",
    test: [
      {
        soru: "\"We ran out of time before the presentation.\" cümlesi ne anlama gelir?",
        secenekler: [
          "Sunumdan önce çok vaktimiz vardı.",
          "Sunum bitmeden zamanımız tükendi.",
          "Sunumu ertelemek zorunda kaldık.",
          "Sunuma erken başladık."
        ],
        dogru: 1,
        aciklama: "\"Run out of\" bir şeyin bitmesi/tükenmesi demektir."
      },
      {
        soru: "Boşluğu dil bilgisi ve bağlama göre tamamla: \"If I ___ more time, I would join the club.\"",
        secenekler: ["have", "had", "will have", "am having"],
        dogru: 1,
        aciklama: "Type 2 koşul cümlesinde \"If + Past Simple\" kullanılır."
      },
      {
        soru: "\"Make up your mind\" deyimi hangi durumda kullanılır?",
        secenekler: [
          "Bir konuda karar vermeni isterken",
          "Bir sırrı saklarken",
          "Bir hatayı düzeltirken",
          "Yol tarifi alırken"
        ],
        dogru: 0,
        aciklama: "\"Make up your mind\" karar vermek anlamına gelir."
      },
      {
        soru: "\"Put off\" fiilinin en yakın karşılığı hangisidir?",
        secenekler: ["Postpone", "Improve", "Discover", "Achieve"],
        dogru: 0,
        aciklama: "\"Put off\" ertelemek demektir; \"postpone\" ile eş anlamlıdır."
      },
      {
        soru: "\"I'm used to ___ early.\" cümlesindeki boşluğa hangisi gelir?",
        secenekler: ["wake", "waking", "woke", "be wake"],
        dogru: 1,
        aciklama: "\"Be used to\" yapısından sonra fiil -ing eki alır."
      },
      {
        soru: "\"Keep in mind\" ne demektir?",
        secenekler: ["Aklında bulundurmak", "Göz ardı etmek", "İptal etmek", "Şikayet etmek"],
        dogru: 0,
        aciklama: "\"Keep in mind\" bir şeyi unutmamak/akılda tutmak anlamındadır."
      },
      {
        soru: "\"She has lived here ___ 2021.\" boşluğuna hangisi gelir?",
        secenekler: ["for", "since", "during", "ago"],
        dogru: 1,
        aciklama: "Başlangıç yılı/noktası verildiği için \"since\" kullanılır."
      },
      {
        soru: "\"Figure out\" ifadesinin anlamı nedir?",
        secenekler: ["Çözmek, anlamak", "Büyütmek", "Sıralamak", "Kopyalamak"],
        dogru: 0,
        aciklama: "\"Figure out\" bir sorunu veya durumu çözmek/anlamak demektir."
      },
      {
        soru: "\"Although it was raining, we went for a walk.\" cümlesi neyi vurgular?",
        secenekler: [
          "Yağmur nedeniyle vazgeçtiklerini",
          "Yağmura rağmen yürüyüşe çıktıklarını",
          "Yağmurun durmasını beklediklerini",
          "Hiç dışarı çıkmadıklarını"
        ],
        dogru: 1,
        aciklama: "\"Although\" zıtlık/rağmen anlamı katar."
      },
      {
        soru: "\"Get along with\" ne demektir?",
        secenekler: ["İyi geçinmek", "Uzaklaşmak", "Yarışmak", "Borçlanmak"],
        dogru: 0,
        aciklama: "\"Get along with\" biriyle uyumlu/iyi anlaşmak anlamındadır."
      }
    ],
    acikUclu: [
      {
        tur: "ingilizce_cumle",
        soru: "Hafta sonu planınla ilgili kısa bir İngilizce cümle kur.",
        baglam: "Maarif Bağlam: Kişisel planı sade ve doğal biçimde ifade etme.",
        ipucu: "\"This weekend, I'm going to...\" kalıbını deneyebilirsin.",
        anahtarKelimeler: ["weekend", "going to", "plan", "meet", "rest", "visit", "watch", "will"],
        minKarakter: 10,
        ornekYanit: "This weekend, I'm going to rest and review my notes."
      },
      {
        tur: "ceviri",
        soru: "\"I didn't mean to interrupt you.\" cümlesini Türkçeye çevir.",
        baglam: "Maarif Bağlam: Bağlama uygun Türkçe karşılık bulma.",
        ipucu: "\"Sözünü kesmek istememiştim\" çizgisinde bir ifade yaz.",
        anahtarKelimeler: ["sozunu", "bolmek", "kesmek", "istememistim", "niyetim", "degildi"],
        minKarakter: 8,
        ornekYanit: "Sözünü kesmek istememiştim."
      },
      {
        tur: "ingilizce_cumle",
        soru: "Yeni bir beceri öğrenirken sabırlı olmanın önemini kısa bir İngilizce cümleyle yaz.",
        baglam: "Maarif Bağlam: Öğrenme sürecini değerlendirme.",
        ipucu: "\"Learning a new skill takes...\" ile başlayabilirsin.",
        anahtarKelimeler: ["skill", "patience", "practice", "time", "learn", "step"],
        minKarakter: 10,
        ornekYanit: "Learning a new language takes patience and daily practice."
      },
      {
        tur: "ceviri",
        soru: "\"It makes sense to double-check.\" cümlesini Türkçeye çevir.",
        baglam: "Maarif Bağlam: Günlük ifadeyi anlaşılır Türkçeye aktarma.",
        ipucu: "\"İki kez kontrol etmek mantıklı\" fikrini yakala.",
        anahtarKelimeler: ["mantikli", "kontrol", "tekrar", "bakmak", "dogru"],
        minKarakter: 8,
        ornekYanit: "Bir kez daha kontrol etmek mantıklı."
      },
      {
        tur: "ingilizce_cumle",
        soru: "Bir arkadaşının sana verdiği en faydalı tavsiyeyi özetleyen kısa bir İngilizce cümle yaz.",
        baglam: "Maarif Bağlam: Deneyim aktarımı.",
        ipucu: "\"A friend told me to...\" ile başlayabilirsin.",
        anahtarKelimeler: ["advice", "friend", "told", "focus", "try", "never", "always"],
        minKarakter: 10,
        ornekYanit: "A friend told me to focus on one task at a time."
      },
      {
        tur: "ceviri",
        soru: "\"We should take advantage of this opportunity.\" cümlesini Türkçeye çevir.",
        baglam: "Maarif Bağlam: Fırsat bildiren ifadeyi Türkçeye çevirme.",
        ipucu: "\"Bu fırsattan yararlanmalıyız\" anlamını yaz.",
        anahtarKelimeler: ["firsat", "yararlan", "degerlendir", "meli", "mali"],
        minKarakter: 8,
        ornekYanit: "Bu fırsattan yararlanmalıyız."
      },
      {
        tur: "ingilizce_cumle",
        soru: "Dijital not almanın fiziksel not almaya göre bir avantajını kısa bir İngilizce cümleyle yaz.",
        baglam: "Maarif Bağlam: Karşılaştırmalı kısa ifade.",
        ipucu: "\"Digital notes are easy to...\" deneyebilirsin.",
        anahtarKelimeler: ["note", "search", "edit", "sync", "easy", "backup", "share"],
        minKarakter: 10,
        ornekYanit: "Digital notes are easy to search and organize."
      }
    ]
  },
  Ileri: {
    ad: "İleri Seviye",
    test: [
      {
        soru: "\"Her remarks were candid, yet constructive.\" cümlesindeki \"candid\" sözcüğüne en yakın anlam hangisidir?",
        secenekler: ["Ambiguous", "Outspoken", "Reluctant", "Superficial"],
        dogru: 1,
        aciklama: "\"Candid\" açık sözlü ve samimi demektir; \"outspoken\" ile örtüşür."
      },
      {
        soru: "\"Not only ___ the deadline, but she also refined the methodology.\" boşluğuna ne gelir?",
        secenekler: ["she met", "did she meet", "met she", "she did meet"],
        dogru: 1,
        aciklama: "Olumsuz zarfla başlayan cümlelerde devrik yapı (did + özne + fiil) kullanılır."
      },
      {
        soru: "\"A stopgap measure\" ifadesi neyi niteler?",
        secenekler: [
          "Kalıcı ve köklü reformu",
          "Geçici ve acil çözümü",
          "Maliyetsiz otomasyonu",
          "Tartışmalı bir yasayı"
        ],
        dogru: 1,
        aciklama: "\"Stopgap\" sorunu kökten çözmeyen geçici önlem demektir."
      },
      {
        soru: "\"Ubiquitous\" kelimesinin en yakın anlamı hangisidir?",
        secenekler: ["Everywhere", "Rare", "Fragile", "Obsolete"],
        dogru: 0,
        aciklama: "\"Ubiquitous\" her yerde bulunan, yaygın demektir."
      },
      {
        soru: "\"Had I known earlier, I ___ differently.\" boşluğuna hangisi gelir?",
        secenekler: ["would act", "would have acted", "acted", "will act"],
        dogru: 1,
        aciklama: "Geçmişteki pişmanlık/koşul için Type 3 (would have + V3) kullanılır."
      },
      {
        soru: "\"To mitigate a risk\" ifadesi ne anlama gelir?",
        secenekler: ["Riski büyütmek", "Riski azaltmak", "Riski görmezden gelmek", "Riski ölçmek"],
        dogru: 1,
        aciklama: "\"Mitigate\" şiddetini veya etkisini hafifletmek/azaltmak demektir."
      },
      {
        soru: "\"Ambiguous\" sözcüğünün zıt anlamlısına en yakın seçenek hangisidir?",
        secenekler: ["Unambiguous", "Vague", "Cryptic", "Tentative"],
        dogru: 0,
        aciklama: "\"Ambiguous\" muğlak/çok anlamlı demektir; \"unambiguous\" net anlamındadır."
      },
      {
        soru: "\"To bear the brunt of\" ne anlama gelir?",
        secenekler: [
          "En ağır yükü/etkiyi göğüslemek",
          "Sorumluluktan kaçmak",
          "Ödülü paylaşmak",
          "Süreci hızlandırmak"
        ],
        dogru: 0,
        aciklama: "Bir olayın en sert darbesini veya yükünü üstlenmek demektir."
      },
      {
        soru: "\"Concede a point\" ifadesi neyi anlatır?",
        secenekler: [
          "Bir argümanın doğruluğunu kabul etmek",
          "Konuyu tamamen değiştirmek",
          "Kanıt talep etmek",
          "Tartışmayı sonlandırmak"
        ],
        dogru: 0,
        aciklama: "\"Concede\" karşı tarafın bir noktasındaki haklılığı teslim etmektir."
      },
      {
        soru: "\"Ephemeral\" kelimesinin anlamı nedir?",
        secenekler: ["Geçici, kısa ömürlü", "Kalıcı, dayanıklı", "Karmaşık", "Geleneksel"],
        dogru: 0,
        aciklama: "\"Ephemeral\" kısa süreli, geçici demektir."
      }
    ],
    acikUclu: [
      {
        tur: "ingilizce_cumle",
        soru: "Erteleme alışkanlığını azaltmak için kısa bir İngilizce tavsiye cümlesi yaz.",
        baglam: "Maarif Bağlam: Öneri geliştirme ve hedef odaklı ifade.",
        ipucu: "\"Breaking tasks into smaller steps...\" benzeri bir yapı kullanabilirsin.",
        anahtarKelimeler: ["task", "step", "break", "focus", "habit", "procrastinat", "start", "small"],
        minKarakter: 12,
        ornekYanit: "Breaking tasks into smaller steps makes it easier to start."
      },
      {
        tur: "ceviri",
        soru: "\"It takes time to build trust.\" cümlesini Türkçeye çevir.",
        baglam: "Maarif Bağlam: Deyimsel/kavramsal ifadeyi Türkçede doğal karşılama.",
        ipucu: "Güvenin zamanla oluştuğunu vurgula.",
        anahtarKelimeler: ["guven", "zaman", "alir", "insan", "kurmak", "olur"],
        minKarakter: 8,
        ornekYanit: "Güven inşa etmek zaman alır."
      },
      {
        tur: "ingilizce_cumle",
        soru: "Kısa bir geri bildirimin neden yapıcı olması gerektiğini tek cümleyle yaz.",
        baglam: "Maarif Bağlam: Gerekçelendirme ve net ifade.",
        ipucu: "\"Specific feedback helps...\" ile başlayabilirsin.",
        anahtarKelimeler: ["feedback", "improve", "clear", "specific", "help", "growth"],
        minKarakter: 12,
        ornekYanit: "Specific feedback helps people improve without feeling defensive."
      },
      {
        tur: "ceviri",
        soru: "\"Consistency outweighs intensity.\" cümlesini Türkçeye çevir.",
        baglam: "Maarif Bağlam: Kavramsal karşılaştırmayı Türkçede ifade etme.",
        ipucu: "Sürekliliğin yoğunluğa ağır basması anlamını kur.",
        anahtarKelimeler: ["sureklilik", "tutarlilik", "yogunluk", "daha", "onemli", "agir"],
        minKarakter: 8,
        ornekYanit: "Tutarlılık, yoğunluktan daha ağır basar."
      },
      {
        tur: "ingilizce_cumle",
        soru: "Hızlı prototiplemenin erken aşamada neden değerli olduğunu tek cümleyle ifade et.",
        baglam: "Maarif Bağlam: Yöntemsel değerlendirme.",
        ipucu: "\"Early prototypes reveal...\" kalıbını kullanabilirsin.",
        anahtarKelimeler: ["prototype", "flaw", "early", "test", "iterate", "feedback", "cost"],
        minKarakter: 12,
        ornekYanit: "Early prototypes surface flawed assumptions before engineering costs compound."
      },
      {
        tur: "ceviri",
        soru: "\"Nuance is often lost in translation.\" cümlesini Türkçeye çevir.",
        baglam: "Maarif Bağlam: Dil ve anlam inceliğini aktarma.",
        ipucu: "İnce anlam farklarının çeviride kaybolabildiğini yaz.",
        anahtarKelimeler: ["nuans", "ince", "fark", "ceviri", "kaybol", "anlam"],
        minKarakter: 10,
        ornekYanit: "İnce anlam farkları çeviride çoğu zaman kaybolur."
      },
      {
        tur: "ingilizce_cumle",
        soru: "Bir iddiayı desteklerken tek bir örneğin neden tek başına yetmeyebileceğini kısaca yaz.",
        baglam: "Maarif Bağlam: Kanıt niteliğini sorgulama.",
        ipucu: "\"An anecdote cannot...\" ile başlayabilirsin.",
        anahtarKelimeler: ["anecdote", "sample", "bias", "evidence", "general", "exception"],
        minKarakter: 12,
        ornekYanit: "An isolated anecdote can reflect selection bias rather than a broader pattern."
      }
    ]
  }
};