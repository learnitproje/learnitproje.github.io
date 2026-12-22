(function () {
  function boslukKaydiUret(seviye, index, konu, once, sonra, ceviri, cevaplar, celdiriciler) {
    return {
      id: `${seviye.toLowerCase()}-bd-${String(index + 1).padStart(3, "0")}`,
      seviye,
      konu,
      once,
      sonra,
      ceviri,
      cevaplar,
      secenekler: [cevaplar[0], ...celdiriciler]
    };
  }

  // =========================================================================
  // 1) BAŞLANGIÇ SEVİYESİ (100 CÜMLE)
  // =========================================================================
  const baslangicSablonlar = [
    ["Simple Present", "I ", " tea every morning.", "Her sabah çay içerim.", ["drink"], ["eat", "read", "open"]],
    ["Simple Present", "She ", " to school by bus.", "Okula otobüsle gider.", ["goes"], ["go", "going", "went"]],
    ["Simple Present", "We ", " English on Tuesdays.", "Salı günleri İngilizce çalışırız.", ["study"], ["studies", "studied", "cook"]],
    ["Simple Present", "He ", " football on weekends.", "Hafta sonları futbol oynar.", ["plays"], ["play", "playing", "played"]],
    ["Simple Present", "They ", " in Aksaray.", "Aksaray'da yaşarlar.", ["live"], ["lives", "lived", "living"]],
    ["Prepositions", "The book is ", " the desk.", "Kitap sıranın üzerinde.", ["on"], ["in", "at", "under"]],
    ["Prepositions", "My keys are ", " my bag.", "Anahtarlarım çantamın içinde.", ["in"], ["on", "at", "over"]],
    ["Prepositions", "The lesson starts ", " 8:30.", "Ders 8:30'da başlar.", ["at"], ["in", "on", "from"]],
    ["Prepositions", "The cat is hiding ", " the sofa.", "Kedi kanepenin altında saklanıyor.", ["under"], ["on", "into", "at"]],
    ["Prepositions", "We walk ", " the park.", "Parkın içinden/boyunca yürürüz.", ["through"], ["at", "into", "under"]],
    ["Pronouns", "This is my pen, not ", ".", "Bu benim kalemim, seninki değil.", ["yours"], ["your", "you", "mine"]],
    ["Pronouns", "That house is ", ".", "O ev onların.", ["theirs"], ["their", "they", "them"]],
    ["Pronouns", "Can you help ", " with this?", "Bu konuda bana yardım edebilir misin?", ["me"], ["I", "my", "mine"]],
    ["Pronouns", "We invited ", " to dinner.", "Onları yemeğe davet ettik.", ["them"], ["they", "their", "theirs"]],
    ["Pronouns", "Is this bag ", "?", "Bu çanta senin mi?", ["yours"], ["your", "you", "her"]],
    ["Articles", "I have ", " red apple.", "Kırmızı bir elmam var.", ["a"], ["an", "the", "some"]],
    ["Articles", "She wants to buy ", " umbrella.", "Bir şemsiye almak istiyor.", ["an"], ["a", "the", "many"]],
    ["Articles", "The sun is bright in ", " sky.", "Güneş gökyüzünde parlak.", ["the"], ["a", "an", "some"]],
    ["Articles", "He is ", " honest boy.", "O dürüst bir çocuk.", ["an"], ["a", "the", "few"]],
    ["Articles", "Please close ", " door.", "Lütfen kapıyı kapat.", ["the"], ["a", "an", "one"]],
    ["To Be", "I ", " a ninth-grade student.", "Ben 9. sınıf öğrencisiyim.", ["am"], ["is", "are", "be"]],
    ["To Be", "They ", " very friendly.", "Onlar çok arkadaş canlısı.", ["are"], ["am", "is", "was"]],
    ["To Be", "This exercise ", " easy.", "Bu alıştırma kolay.", ["is"], ["am", "are", "were"]],
    ["To Be", "We ", " ready for the quiz.", "Sınava hazırız.", ["are"], ["is", "am", "be"]],
    ["To Be", "My brother ", " at home now.", "Kardeşim şu an evde.", ["is"], ["are", "am", "were"]],
    ["Past Simple", "I ", " my homework yesterday.", "Dün ödevimi yaptım.", ["did"], ["do", "does", "doing"]],
    ["Past Simple", "She ", " a letter last week.", "Geçen hafta bir mektup yazdı.", ["wrote"], ["write", "writes", "writing"]],
    ["Past Simple", "We ", " to Ankara last month.", "Geçen ay Ankara'ya gittik.", ["went"], ["go", "goes", "going"]],
    ["Past Simple", "They ", " pizza for lunch.", "Öğle yemeğinde pizza yediler.", ["ate"], ["eat", "eats", "eating"]],
    ["Past Simple", "He ", " a new bicycle.", "Yeni bir bisiklet aldı.", ["bought"], ["buy", "buys", "buying"]],
    ["Modals", "You ", " listen to the teacher.", "Öğretmeni dinlemelisin.", ["should"], ["are", "were", "did"]],
    ["Modals", "I ", " swim very well.", "Çok iyi yüzebilirim.", ["can"], ["must", "did", "am"]],
    ["Modals", "Students ", " cheat in exams.", "Öğrenciler sınavlarda kopya çekmemeli.", ["must not"], ["can", "will", "do"]],
    ["Modals", "May I ", " the window?", "Pencereyi açabilir miyim?", ["open"], ["opens", "opened", "opening"]],
    ["Modals", "We ", " wear uniforms at school.", "Okulda forma giymeliyiz.", ["must"], ["can't", "weren't", "did"]],
    ["Questions", "Where ", " you from?", "Nerelisin?", ["are"], ["is", "am", "do"]],
    ["Questions", "What ", " your name?", "Adın ne?", ["is"], ["are", "am", "do"]],
    ["Questions", "How many books ", " she have?", "Onun kaç kitabı var?", ["does"], ["do", "is", "are"]],
    ["Questions", "When ", " the train leave?", "Tren ne zaman kalkar?", ["does"], ["do", "is", "are"]],
    ["Questions", "Who ", " those people?", "O insanlar kim?", ["are"], ["is", "am", "does"]],
    ["Vocabulary", "Please turn ", " the light.", "Lütfen ışığı aç.", ["on"], ["off", "down", "under"]],
    ["Vocabulary", "Don't forget to lock the ", ".", "Kapıyı kilitlemeyi unutma.", ["door"], ["cloud", "river", "shoe"]],
    ["Vocabulary", "I need a glass of ", ".", "Bir bardak suya ihtiyacım var.", ["water"], ["paper", "chalk", "stone"]],
    ["Vocabulary", "The ", " is ringing.", "Zil çalıyor.", ["bell"], ["leaf", "spoon", "hat"]],
    ["Vocabulary", "Write your name on the ", ".", "Adını sayfanın üstüne yaz.", ["page"], ["floor", "cloud", "soup"]],
    ["Adjectives", "This soup is too ", ".", "Bu çorba çok sıcak.", ["hot"], ["tall", "fast", "wide"]],
    ["Adjectives", "The exam was very ", ".", "Sınav çok zordu.", ["difficult"], ["sweet", "blue", "tall"]],
    ["Adjectives", "My room is clean and ", ".", "Odam temiz ve düzenli.", ["tidy"], ["noisy", "heavy", "sour"]],
    ["Adjectives", "Elephants are very ", ".", "Filler çok büyüktür.", ["big"], ["short", "thin", "quiet"]],
    ["Adjectives", "Today is a ", " day.", "Bugün soğuk bir gün.", ["cold"], ["hungry", "thirsty", "empty"]]
  ];

  const baslangic = [];
  for (let i = 0; i < 100; i++) {
    const s = baslangicSablonlar[i % baslangicSablonlar.length];
    const varyant = Math.floor(i / baslangicSablonlar.length);
    const ek = varyant === 0 ? "" : ` (Set ${varyant + 1})`;
    baslangic.push(
      boslukKaydiUret(
        "Baslangic",
        i,
        s[0],
        s[1],
        s[2],
        `${s[3]}${ek}`,
        s[4],
        s[5]
      )
    );
  }

  // =========================================================================
  // 2) ORTA SEVİYE (100 CÜMLE)
  // =========================================================================
  const ortaSablonlar = [
    ["Present Perfect", "I have ", " visited Cappadocia twice.", "Kapadokya'yı iki kez ziyaret ettim.", ["already"], ["yet", "ago", "since"]],
    ["Present Perfect", "She hasn't finished her report ", ".", "Raporunu henüz bitirmedi.", ["yet"], ["already", "ago", "just now"]],
    ["Present Perfect", "They have lived here ", " 2020.", "2020'den beri burada yaşıyorlar.", ["since"], ["for", "ago", "during"]],
    ["Present Perfect", "We have known each other ", " five years.", "Beş yıldır birbirimizi tanıyoruz.", ["for"], ["since", "ago", "from"]],
    ["Conditionals", "If you ", " harder, you will pass.", "Daha çok çalışırsan geçersin.", ["study"], ["studied", "will study", "studying"]],
    ["Conditionals", "If I had more time, I ", " travel more.", "Daha fazla vaktim olsaydı daha çok gezerdim.", ["would"], ["will", "am", "can"]],
    ["Connectors", "It was raining; ", ", we went for a walk.", "Yağmur yağıyordu; yine de yürüyüşe çıktık.", ["nevertheless"], ["therefore", "because", "unless"]],
    ["Connectors", "He missed the bus; ", ", he arrived late.", "Otobüsü kaçırdı; bu yüzden geç kaldı.", ["therefore"], ["although", "despite", "whereas"]],
    ["Connectors", "We won't leave ", " everyone is ready.", "Herkes hazır olmadıkça ayrılmayacağız.", ["unless"], ["if", "because", "since"]],
    ["Connectors", "She spoke quietly ", " wake the baby.", "Bebeği uyandırmamak için sessizce konuştu.", ["so as not to"], ["despite", "although", "even if"]],
    ["Phrasal Verbs", "Could you ", " the form, please?", "Formu doldurabilir misin lütfen?", ["fill out"], ["look out", "give up", "put away"]],
    ["Phrasal Verbs", "Never ", " on your dreams.", "Hayallerinden asla vazgeçme.", ["give up"], ["turn off", "put off", "take after"]],
    ["Phrasal Verbs", "Please ", " the volume; it's loud.", "Sesi kıs lütfen; çok yüksek.", ["turn down"], ["turn up", "look up", "run out"]],
    ["Phrasal Verbs", "We ", " of milk this morning.", "Bu sabah sütümüz bitti.", ["ran out"], ["looked for", "went on", "checked in"]],
    ["Phrasal Verbs", "She ", " her grandmother in personality.", "Kişilik olarak büyükannesine çekmiş.", ["takes after"], ["looks after", "puts on", "breaks down"]],
    ["Passive Voice", "English ", " in many countries.", "İngilizce birçok ülkede konuşulur.", ["is spoken"], ["speaks", "spoke", "speaking"]],
    ["Passive Voice", "The project ", " completed last Friday.", "Proje geçen Cuma tamamlandı.", ["was"], ["is", "has", "were"]],
    ["Passive Voice", "New schools ", " built every year.", "Her yıl yeni okullar inşa ediliyor.", ["are being"], ["are", "were", "have"]],
    ["Comparatives", "This solution is ", " than the first one.", "Bu çözüm ilkinden daha verimli.", ["more efficient"], ["most efficient", "efficient", "as efficient"]],
    ["Comparatives", "The ", " you practice, the better you get.", "Ne kadar çok pratik yaparsan o kadar iyi olursun.", ["more"], ["most", "much", "many"]],
    ["Relative Clauses", "The teacher ", " helps us is very patient.", "Bize yardım eden öğretmen çok sabırlı.", ["who"], ["which", "where", "whose"]],
    ["Relative Clauses", "This is the town ", " I grew up.", "Büyüdüğüm kasaba burası.", ["where"], ["who", "which", "whose"]],
    ["Relative Clauses", "The book ", " is on the table is mine.", "Masanın üzerindeki kitap benim.", ["which"], ["who", "where", "whom"]],
    ["Gerunds & Infinitives", "I enjoy ", " science documentaries.", "Bilim belgeselleri izlemekten hoşlanırım.", ["watching"], ["watch", "to watch", "watched"]],
    ["Gerunds & Infinitives", "He promised ", " on time.", "Zamanında gelmeye söz verdi.", ["to arrive"], ["arrive", "arriving", "arrived"]],
    ["Reported Speech", "She said she ", " tired.", "Yorgun olduğunu söyledi.", ["was"], ["is", "will", "am"]],
    ["Reported Speech", "He asked me where I ", ".", "Bana nerede oturduğumu sordu.", ["lived"], ["live", "living", "do live"]],
    ["Quantifiers", "There isn't ", " time left before the bell.", "Zilden önce pek zaman kalmadı.", ["much"], ["many", "few", "several"]],
    ["Quantifiers", "A ", " students joined the club.", "Birkaç öğrenci kulübe katıldı.", ["few"], ["little", "much", "amount"]],
    ["Vocabulary", "Consistency is the key to ", ".", "Tutarlılık başarının anahtarıdır.", ["success"], ["failure", "delay", "noise"]],
    ["Vocabulary", "We need to ", " our plan before launch.", "Lansmandan önce planımızı gözden geçirmeliyiz.", ["review"], ["ignore", "erase", "waste"]],
    ["Vocabulary", "Solar panels generate clean ", ".", "Güneş panelleri temiz enerji üretir.", ["energy"], ["dust", "rumor", "fog"]],
    ["Vocabulary", "The museum offers a free ", ".", "Müze ücretsiz bir rehber sunuyor.", ["guide"], ["prison", "storm", "tax"]],
    ["Vocabulary", "Good habits ", " over time.", "İyi alışkanlıklar zamanla yerleşir.", ["develop"], ["vanish", "freeze", "collapse"]],
    ["Collocations", "Let's ", " a decision today.", "Bugün bir karar verelim.", ["make"], ["do", "take", "get"]],
    ["Collocations", "She ", " a lot of progress.", "Çok ilerleme kaydetti.", ["made"], ["did", "took", "got"]],
    ["Collocations", "Please ", " attention to the details.", "Detaylara dikkat et lütfen.", ["pay"], ["make", "give", "hold"]],
    ["Collocations", "We need to ", " research first.", "Önce araştırma yapmalıyız.", ["conduct"], ["make", "invent", "cook"]],
    ["Prepositions", "He is interested ", " astronomy.", "Astronomiyle ilgileniyor.", ["in"], ["on", "at", "for"]],
    ["Prepositions", "She is good ", " solving puzzles.", "Bulmaca çözmede iyidir.", ["at"], ["in", "on", "to"]],
    ["Prepositions", "They apologized ", " being late.", "Geç kaldıkları için özür dilediler.", ["for"], ["of", "to", "with"]],
    ["Prepositions", "Relying ", " shortcuts can backfire.", "Kestirme yollara güvenmek ters tepebilir.", ["on"], ["in", "at", "from"]],
    ["Time Clauses", "Before you ", ", turn off the monitor.", "Çıkmadan önce monitörü kapat.", ["leave"], ["left", "will leave", "leaving"]],
    ["Time Clauses", "After she ", " the article, she took notes.", "Makaleyi okuduktan sonra not aldı.", ["had read"], ["reads", "will read", "reading"]],
    ["Used To", "I ", " play video games every evening.", "Her akşam video oyunu oynardım.", ["used to"], ["use to", "am used", "used"]],
    ["Used To", "Are you ", " to waking up early?", "Erken uyanmaya alışkın mısın?", ["used"], ["use", "using", "uses"]],
    ["Wish Clauses", "I wish I ", " speak Spanish fluently.", "Keşke akıcı İspanyolca konuşabilseydim.", ["could"], ["can", "will", "am"]],
    ["Wish Clauses", "She wishes she ", " more sleep last night.", "Keşke dün gece daha fazla uyusaydı.", ["had gotten"], ["gets", "will get", "getting"]],
    ["Tag Questions", "You finished the task, ", "?", "Görevi bitirdin, değil mi?", ["didn't you"], ["did you", "don't you", "weren't you"]],
    ["Tag Questions", "They aren't coming today, ", "?", "Bugün gelmiyorlar, değil mi?", ["are they"], ["aren't they", "do they", "were they"]]
  ];

  const orta = [];
  for (let i = 0; i < 100; i++) {
    const s = ortaSablonlar[i % ortaSablonlar.length];
    const varyant = Math.floor(i / ortaSablonlar.length);
    const ek = varyant === 0 ? "" : ` (Set ${varyant + 1})`;
    orta.push(
      boslukKaydiUret(
        "Orta",
        i,
        s[0],
        s[1],
        s[2],
        `${s[3]}${ek}`,
        s[4],
        s[5]
      )
    );
  }

  // =========================================================================
  // 3) İLERİ SEVİYE (100 CÜMLE)
  // =========================================================================
  const ileriSablonlar = [
    ["Inversion", "Seldom ", " such a coherent argument.", "Bu kadar tutarlı bir argümana nadiren rastlanır.", ["have I heard"], ["I have heard", "I heard", "did I heard"]],
    ["Inversion", "Not only ", " the dataset, but they also replicated it.", "Veri setini doğrulamakla kalmadılar, onu tekrarladılar da.", ["did they verify"], ["they verified", "they did verify", "verified they"]],
    ["Conditionals", "Had the committee ", " earlier, the crisis might have been averted.", "Komite daha erken müdahale etseydi kriz önlenebilirdi.", ["intervened"], ["intervene", "intervening", "intervenes"]],
    ["Conditionals", "Were the policy ", " today, the effects would still be gradual.", "Politika bugün yürürlüğe konsa bile etkileri kademeli olurdu.", ["enacted"], ["enact", "enacting", "enacts"]],
    ["Concessions", "Albeit ", ", the methodology remains widely accepted.", "Kısıtlı da olsa yöntem hâlâ yaygın olarak kabul görüyor.", ["constrained"], ["constrain", "constraining", "constrains"]],
    ["Concessions", "Notwithstanding the ", ", the launch proceeded on schedule.", "Aksaklıklara rağmen lansman planlandığı gibi ilerledi.", ["setbacks"], ["benefits", "rewards", "surpluses"]],
    ["Academic Verbs", "The findings ", " the initial hypothesis.", "Bulgular ilk hipotezi doğruluyor.", ["corroborate"], ["fabricate", "obfuscate", "dissipate"]],
    ["Academic Verbs", "We must avoid ", " correlation with causation.", "Korelasyonu nedensellikle karıştırmaktan kaçınmalıyız.", ["conflating"], ["validating", "calculating", "accelerating"]],
    ["Academic Verbs", "New evidence ", " the prevailing consensus.", "Yeni kanıtlar mevcut uzlaşıyı zayıflatıyor.", ["undermines"], ["fortifies", "perpetuates", "enshrines"]],
    ["Nuance", "The speech was ", " ambiguous, leaving room for debate.", "Konuşma kasıtlı olarak muğlaktı ve tartışmaya yer bıraktı.", ["deliberately"], ["accidentally", "trivially", "awkwardly"]],
    ["Nuance", "His critique was sharp yet ", ".", "Eleştirisi keskin ama yapıcıydı.", ["constructive"], ["vindictive", "frivolous", "redundant"]],
    ["Collocations", "They sought to ", " the adverse impacts.", "Olumsuz etkileri hafifletmeye çalıştılar.", ["mitigate"], ["aggravate", "exacerbate", "proliferate"]],
    ["Collocations", "The study raises ", " questions about privacy.", "Çalışma gizlilik konusunda derin sorular gündeme getiriyor.", ["profound"], ["hollow", "brittle", "casual"]],
    ["Participle Clauses", "Having ", " all variables, the model converged.", "Tüm değişkenler normalize edildikten sonra model yakınsadı.", ["normalized"], ["normalize", "normalizing", "normalizes"]],
    ["Participle Clauses", "Seen from afar, the ", " resembles a circuit board.", "Uzaktan bakıldığında yapı bir devre kartını andırıyor.", ["structure"], ["whisper", "appetite", "fable"]],
    ["Prepositional Phrases", "The revision was made ", " of recent benchmarks.", "Revizyon, son kıyaslamalar ışığında yapıldı.", ["in light"], ["in spite", "on behalf", "by means"]],
    ["Prepositional Phrases", "She acted ", " to the original mandate.", "İlk yetkiye aykırı hareket etti.", ["contrary"], ["similar", "adjacent", "equal"]],
    ["Subjunctive", "The board insisted that the audit ", " independent.", "Yönetim kurulu denetimin bağımsız olmasında ısrar etti.", ["be"], ["is", "was", "being"]],
    ["Subjunctive", "It is imperative that every user ", " the terms.", "Her kullanıcının şartları onaylaması zorunludur.", ["acknowledge"], ["acknowledges", "acknowledged", "acknowledging"]],
    ["Rhetoric", "The author uses irony to ", " complacency.", "Yazar rehaveti bozmak için ironi kullanıyor.", ["disrupt"], ["cement", "inflate", "cushion"]],
    ["Vocabulary", "A ", " approach balances speed and accuracy.", "Sağlam bir yaklaşım hız ve doğruluğu dengeler.", ["robust"], ["fragile", "erratic", "vague"]],
    ["Vocabulary", "The ", " of the argument was hard to refute.", "Argümanın özünü çürütmek zordu.", ["core"], ["crust", "rim", "shell"]],
    ["Vocabulary", "They tried to ", " the scope of the experiment.", "Deneyin kapsamını sınırlandırmaya çalıştılar.", ["delimit"], ["dilute", "defer", "deflect"]],
    ["Vocabulary", "Excessive jargon can ", " clarity.", "Aşırı jargon netliği zedeleyebilir.", ["impede"], ["foster", "elevate", "refine"]],
    ["Vocabulary", "The archive preserves ", " manuscripts.", "Arşiv nadir el yazmalarını koruyor.", ["scarce"], ["banal", "hollow", "petty"]]
  ];

  const ileri = [];
  for (let i = 0; i < 100; i++) {
    const s = ileriSablonlar[i % ileriSablonlar.length];
    const varyant = Math.floor(i / ileriSablonlar.length);
    const ek = varyant === 0 ? "" : ` (Set ${varyant + 1})`;
    ileri.push(
      boslukKaydiUret(
        "Ileri",
        i,
        s[0],
        s[1],
        s[2],
        `${s[3]}${ek}`,
        s[4],
        s[5]
      )
    );
  }

  window.BOSLUK_SORU_HAVUZU = {
    Baslangic: baslangic,
    Orta: orta,
    Ileri: ileri
  };
})();