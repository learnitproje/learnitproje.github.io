(function () {
  function sikOlustur(dogruMetin, dogruIdx, celdiriciler) {
    const liste = celdiriciler.slice(0, 3);
    liste.splice(dogruIdx, 0, dogruMetin);
    return liste;
  }

  const KONULAR = [
    {
      baslik: "Morning Routines",
      konu: "Günlük Yaşam",
      sure: "~3 dk okuma",
      p1: "Every weekday at 7:15 AM, Liam sits by the kitchen window to eat toast and drink warm tea before his walk to school. He prefers quiet mornings because they help him organize his thoughts before the bell rings.",
      p2: "Before stepping out, he checks his backpack for notebooks, pencils, and his bus card so he does not have to turn back halfway. Packing the night before has already cut his rushing in half this term.",
      p3: "When he finally locks the door, he leaves with a smile, knowing that a calm start makes even difficult lessons easier to follow.",
      q: [
        ["What does Liam have before his walk?", "Toast and warm tea", ["Only cold water", "A quick nap", "Coffee at school"]],
        ["Why does he check his bag before leaving?", "To avoid turning back for items", ["To weigh his books", "To hide his bus card", "To clean the zipper"]],
        ["How does the passage describe his departure?", "He leaves with a smile", ["He runs in the rain", "He argues at the door", "He skips breakfast"]]
      ]
    },
    {
      baslik: "Rainy Afternoon",
      konu: "Doğa ve Hava",
      sure: "~3 dk okuma",
      p1: "Shortly after lunch, light rain begins tapping against the classroom windows and turns the courtyard pavement dark. Several students pause their conversations just to watch the water gather along the ledges.",
      p2: "Sara opens her umbrella near the school gate and chooses a slower route home so she can stay under the awnings. Her waterproof boots keep her socks completely dry despite the puddles.",
      p3: "By the time she reaches her apartment, the rain has eased into a gentle mist that makes the evening air feel fresh.",
      q: [
        ["When does the rain start?", "Shortly after lunch", ["Before sunrise", "During midnight", "At the end of July"]],
        ["What keeps Sara's feet dry?", "Her waterproof boots", ["Newspaper sheets", "Plastic bags", "Running shoes"]],
        ["How does the passage end?", "The rain eases into a gentle mist", ["A heavy storm hits", "The bus breaks down", "School closes early"]]
      ]
    },
    {
      baslik: "City Bakery",
      konu: "Şehir Hayatı",
      sure: "~3 dk okuma",
      p1: "The scent of freshly baked bread drifts down the street every evening outside the corner bakery. People walking home from work often slow down just to look through the steamed glass display.",
      p2: "Tom steps inside and orders two warm rolls for family dinner, asking the baker to slice a small loaf as well. The counter moves quickly, yet the staff still greets regulars by name.",
      p3: "With a paper bag tucked under his arm and a printed receipt in his pocket, Tom heads home before the crust loses its crunch.",
      q: [
        ["What attracts people outside the bakery?", "The scent of fresh bread", ["Loud music", "Street markets", "Bus announcements"]],
        ["What does Tom buy for dinner?", "Two warm rolls and a loaf", ["Three cakes", "Cold soup", "Bottled juice"]],
        ["What is inside Tom's pocket on the way home?", "A printed receipt", ["A train map", "Spare keys", "A notebook"]]
      ]
    },
    {
      baslik: "Library Desk",
      konu: "Eğitim",
      sure: "~3 dk okuma",
      p1: "Quiet wooden tables on the second floor of the city library help students finish homework without constant phone notifications. Soft desk lamps keep the reading corners comfortable even on cloudy days.",
      p2: "Noah borrows a short illustrated book about space travel and takes notes on three unfamiliar terms in his margin. He always sets a calendar reminder so he can return books on time every Friday.",
      p3: "Over the semester, borrowing one focused title a week has built both his reading speed and his confidence in class.",
      q: [
        ["Why do students use the second-floor tables?", "They are quiet for homework", ["They serve lunch", "They allow group calls", "They stay open all night"]],
        ["What topic is Noah's borrowed book about?", "Space travel", ["Ancient coins", "Cooking recipes", "Mountain climbing"]],
        ["How often does Noah return his books?", "On time every Friday", ["Once a year", "Whenever he forgets", "Only in summer"]]
      ]
    },
    {
      baslik: "Bus Stop",
      konu: "Ulaşım",
      sure: "~3 dk okuma",
      p1: "A blue city bus pulls up smoothly in front of the park gate, its doors opening with a soft hiss. Commuters step aside to let passengers exit before boarding in an orderly line.",
      p2: "Maya spots a friend sitting near the back and waves as she walks down the aisle to claim the empty seat beside her. Both of them keep their headphones on one ear so they do not miss their stop.",
      p3: "During the ride, they compare weekend plans and decide which museum exhibition to visit together on Saturday.",
      q: [
        ["Where does the blue bus stop?", "In front of the park gate", ["Inside a tunnel", "At the harbor", "Behind the stadium"]],
        ["Where is Maya's friend sitting?", "Near the back", ["In the driver's seat", "On the front steps", "Outside the shelter"]],
        ["What do they plan for the weekend?", "Visiting a museum exhibition", ["Moving apartments", "Buying a car", "Camping in winter"]]
      ]
    },
    {
      baslik: "School Recycling Day",
      konu: "Çevre Bilinci",
      tema: "Sustainability & Responsibility",
      kazanim: "Günlük çevre koruma alışkanlıklarını metindeki detaylardan belirler.",
      hedefKelimeler: ["recycle", "paper", "bottle", "clean"],
      sure: "~3 dk okuma",
      p1: "Every Friday morning, Class 9B brings clean paper, cardboard boxes, and empty plastic bottles to the green bins in the schoolyard. Two students wear bright vests and help younger pupils sort each item into the right box.",
      p2: "At the end of the month, the class counts how many bags they saved from regular trash and writes the total on a poster near the main stairs.",
      p3: "Seeing the numbers grow makes everyone proud because small weekly habits keep the whole school cleaner.",
      q: [
        ["When does Class 9B collect recycling items?", "Every Friday morning", ["On Sunday nights", "Once a year in July", "Only during exams"]],
        ["Where do they post the monthly total?", "Near the main stairs", ["Inside the bus stop", "Behind the kitchen", "At the city airport"]],
        ["Why are the students proud?", "Small habits keep the school cleaner", ["They skip homework on Fridays", "They receive new bicycles", "The bins stay completely empty"]]
      ]
    },
    {
      baslik: "A Visit to the Village Market",
      konu: "Kültür ve Toplum",
      tema: "Local Life & Healthy Food",
      kazanim: "Alışveriş ve günlük konuşma ifadelerini bağlam içinde kavrar.",
      hedefKelimeler: ["fresh", "basket", "farmer", "polite"],
      sure: "~3 dk okuma",
      p1: "On Saturday morning, Elif walks with her father to the open-air market near the river. Colorful tables hold fresh apples, warm village bread, olives, and jars of honey from nearby farms.",
      p2: "Elif carries a cloth basket instead of plastic bags and politely asks a farmer how much one kilo of strawberries costs. The farmer smiles and lets her taste a sweet berry first.",
      p3: "Walking home with a full basket, Elif feels happy to support local growers while choosing healthy food for the week.",
      q: [
        ["What does Elif carry to hold the food?", "A cloth basket", ["A cardboard suitcase", "Three plastic bags", "A metal toolbox"]],
        ["What does the farmer let Elif do?", "Taste a sweet strawberry", ["Drive the market truck", "Paint the wooden table", "Bake village bread"]],
        ["Why does Elif feel happy walking home?", "She supported local growers", ["She finished her math exam", "She found a lost wallet", "The market closed early"]]
      ]
    },
    {
      baslik: "The Science Club Poster",
      konu: "Bilim ve İş Birliği",
      tema: "Teamwork & Curiosity",
      kazanim: "Okul içi etkinliklerde iş bölümüyle ilgili bilgileri ayırt eder.",
      hedefKelimeler: ["planet", "drawing", "share", "present"],
      sure: "~3 dk okuma",
      p1: "Three friends meet after school in the art room to build a large poster about the solar system. Can draws the planets in bright colors, while Defne writes short facts under each circle.",
      p2: "Ege checks the spelling of every English word in a dictionary and pastes small silver stars across the dark blue background.",
      p3: "On Monday, they present their work together in front of the class, and their teacher praises how well they shared the work.",
      q: [
        ["What is the poster about?", "The solar system", ["Ancient castles", "Mountain sports", "Winter recipes"]],
        ["What is Ege's role in the team?", "Checking spelling and adding stars", ["Cutting wooden shelves", "Singing a welcome song", "Cleaning the art room"]],
        ["Why does the teacher praise them?", "They shared the work well", ["They finished in two minutes", "They bought a printed map", "They spoke only in whispers"]]
      ]
    },
    {
      baslik: "Helping a New Classmate",
      konu: "Değerler ve Empati",
      tema: "Kindness & School Community",
      kazanim: "Yardımlaşma ve nezaket davranışlarını anlatan cümleleri anlar.",
      hedefKelimeler: ["welcome", "map", "lunch", "kind"],
      sure: "~3 dk okuma",
      p1: "Monday is Tarik's first day at a new high school, and he looks a little nervous standing near the main hall with his schedule in hand. Mert notices him right away and walks over with a friendly smile.",
      p2: "Mert shows Tarik where the science lab and the cafeteria are, then invites him to sit with his friends during the lunch break.",
      p3: "By the end of the afternoon, Tarik no longer feels like a stranger because one kind gesture made his first day easy.",
      q: [
        ["How does Tarik feel at the beginning?", "A little nervous", ["Angry about homework", "Sleepy after lunch", "Bored at home"]],
        ["Where does Mert invite Tarik?", "To sit together at lunch", ["To run around the track", "To stay after midnight", "To visit a train station"]],
        ["What changed by the end of the day?", "Tarik did not feel like a stranger", ["Tarik changed schools again", "Mert lost his schedule", "Classes were canceled"]]
      ]
    },
    {
      baslik: "Watering the Balcony Herbs",
      konu: "Doğa ve Sorumluluk",
      tema: "Daily Care & Nature",
      kazanim: "Süreklilik gerektiren basit sorumlulukları metinden çıkarır.",
      hedefKelimeler: ["mint", "sunlight", "soil", "grow"],
      sure: "~3 dk okuma",
      p1: "Last spring, Zeynep planted mint and basil seeds in two small clay pots on her sunny balcony. She checks the soil with her finger every evening so she only waters the plants when they feel dry.",
      p2: "Within three weeks, tiny green leaves appear and fill the balcony with a fresh scent whenever a gentle breeze blows.",
      p3: "Now her family uses the homegrown mint in tea and salads, reminding Zeynep that patient care brings real results.",
      q: [
        ["What did Zeynep plant in the pots?", "Mint and basil seeds", ["Apple and lemon trees", "Yellow tulips", "Wild mushrooms"]],
        ["How does she know when to water them?", "By checking if the soil feels dry", ["By waiting for heavy snow", "By setting an hourly alarm", "By looking at the street clock"]],
        ["How does her family use the mint?", "In tea and salads", ["To paint clay pots", "To feed neighborhood birds", "To make paper glue"]]
      ]
    },
    {
      baslik: "Preparing for a Camping Trip",
      konu: "Doğa ve Planlama",
      tema: "Safety & Outdoor Life",
      kazanim: "Basit hazırlık listesi ve güvenlik ifadelerini kavrar.",
      hedefKelimeler: ["flashlight", "tent", "compass", "pack"],
      sure: "~3 dk okuma",
      p1: "Before leaving for a weekend camp near the pine forest, Kerem spreads his gear across the living room rug to check every item. He packs a warm jacket, a reusable water bottle, and a small flashlight with fresh batteries.",
      p2: "His older sister reminds him to include a simple first-aid kit and a whistle just in case anyone loses sight of the trail.",
      p3: "Checking his list twice before zipping the bag helps Kerem enjoy the forest safely without forgetting anything essential.",
      q: [
        ["What does Kerem put inside his flashlight?", "Fresh batteries", ["Small pebbles", "Colored ink", "Extra shoelaces"]],
        ["What does his sister remind him to pack?", "A first-aid kit and a whistle", ["A television remote", "Glass dinner plates", "Winter ice skates"]],
        ["Why does Kerem check his list twice?", "To enjoy the camp safely", ["To make the bag heavier", "To delay the bus trip", "To hide his jacket"]]
      ]
    },
    {
      baslik: "Saturday Swimming Lesson",
      konu: "Sağlık ve Spor",
      tema: "Healthy Living & Practice",
      kazanim: "Düzenli spor alışkanlığı ve gelişim sürecini takip eder.",
      hedefKelimeler: ["pool", "coach", "breathe", "practice"],
      sure: "~3 dk okuma",
      p1: "Every Saturday at ten o'clock, Arda meets his swimming coach at the town indoor pool. At the start of the month, he felt nervous putting his face in the water and stayed near the shallow steps.",
      p2: "His coach taught him to breathe calmly out through his nose and kick smoothly with straight legs while holding a foam board.",
      p3: "After four weeks of steady practice, Arda can swim across the whole lane with confidence and looks forward to every lesson.",
      q: [
        ["Where does Arda take lessons?", "At the town indoor pool", ["In a frozen lake", "At the school gym", "Inside a museum"]],
        ["What tool did he hold at first?", "A foam board", ["A wooden oar", "A heavy backpack", "A tennis racket"]],
        ["How did steady practice help Arda?", "He can swim a whole lane confidently", ["He stopped going on Saturdays", "He forgot how to kick", "He only watches from steps"]]
      ]
    },
    {
      baslik: "Cooking Soup Together",
      konu: "Aile ve Yaşam",
      tema: "Family Cooperation",
      kazanim: "Mutfak ve iş birliğiyle ilgili günlük ifadeleri belirler.",
      hedefKelimeler: ["carrot", "spoon", "warm", "share"],
      sure: "~3 dk okuma",
      p1: "On a chilly Sunday evening, Emre and his mother decide to cook hot lentil soup for dinner. Emre washes the carrots and potatoes carefully, while his mother chops onions beside the stove.",
      p2: "As the soup simmers gently, Emre sets the wooden table with four bowls, spoons, and slices of fresh bread.",
      p3: "Sitting together around the warm meal feels much nicer than ordering fast food, and cleaning up together takes only ten minutes.",
      q: [
        ["What do Emre and his mother cook?", "Hot lentil soup", ["Cold fruit salad", "Fried fish and chips", "Chocolate ice cream"]],
        ["What does Emre put on the table?", "Bowls, spoons, and bread", ["Notebooks and pens", "Umbrellas and coats", "Bicycles and helmets"]],
        ["How long does cleaning up together take?", "Only ten minutes", ["Two whole hours", "Until midnight", "All next week"]]
      ]
    },
    {
      baslik: "Writing a Postcard from Izmir",
      konu: "Seyahat ve İletişim",
      tema: "Cultural Exchange & Travel",
      kazanim: "Kısa mektup/kartpostal metinlerindeki temel bilgileri çıkarır.",
      hedefKelimeler: ["sea", "clock", "post", "miss"],
      sure: "~3 dk okuma",
      p1: "During a short spring trip to Izmir, Sude buys a colorful postcard showing the famous stone clock tower by the sea. She sits at a quiet cafe near the harbor to write a message to her cousin in Konya.",
      p2: "In neat handwriting, she describes the warm breeze, the white ferries crossing the bay, and the tasty sesame rings she ate for breakfast.",
      p3: "After sticking a stamp in the corner, she drops the card into a yellow mailbox so her cousin can keep a real paper memory.",
      q: [
        ["What picture is on Sude's postcard?", "The stone clock tower by the sea", ["A snowy mountain peak", "A desert camel train", "An underground metro map"]],
        ["Who is Sude writing to?", "Her cousin in Konya", ["Her math teacher", "A bus driver", "The hotel manager"]],
        ["Where does she drop the postcard?", "Into a yellow mailbox", ["Inside a trash bin", "Under a cafe chair", "Into the sea water"]]
      ]
    },
    {
      baslik: "The Quiet Reading Corner",
      konu: "Alışkanlıklar ve Dijital Denge",
      tema: "Digital Balance & Focus",
      kazanim: "Ekran molası ve okuma alışkanlığıyla ilgili basit nedenleri kavrar.",
      hedefKelimeler: ["lamp", "silent", "page", "rest"],
      sure: "~3 dk okuma",
      p1: "Before going to sleep, Kaan places his phone on a shelf across the room instead of keeping it beside his pillow. He switches on a small yellow lamp and sits in his cozy armchair with a short adventure novel.",
      p2: "Without loud alert sounds every few minutes, he reads fifteen pages easily and follows every detail of the story.",
      p3: "Turning off the lamp at ten thirty, Kaan falls asleep quickly and wakes up feeling rested for morning classes.",
      q: [
        ["Where does Kaan put his phone at night?", "On a shelf across the room", ["Under his pillow", "Inside his backpack", "Next to the kitchen sink"]],
        ["How many pages does he read?", "Fifteen pages", ["Two hundred pages", "Only half a line", "Zero pages"]],
        ["How does Kaan feel in the morning?", "Rested for classes", ["Too tired to stand", "Angry at his alarm", "Worried about games"]]
      ]
    },
    {
      baslik: "Bicycles in the Neighborhood Park",
      konu: "Toplumsal Saygı",
      tema: "Respect & Public Spaces",
      kazanim: "Ortak yaşam alanlarındaki kuralların önemini fark eder.",
      hedefKelimeler: ["path", "helmet", "bell", "polite"],
      sure: "~3 dk okuma",
      p1: "Every Sunday afternoon, families walk along the wide paths of the neighborhood park while children ride bicycles on the marked green lane. Signs at the entrance remind cyclists to wear helmets and keep a safe speed.",
      p2: "Whenever Yusuf approaches pedestrians near a bridge, he rings his little bell gently and slows down until there is plenty of space to pass.",
      p3: "Simple politeness lets walkers, runners, and cyclists share the park happily without any accidents.",
      q: [
        ["Where do children ride their bicycles?", "On the marked green lane", ["Inside the flower beds", "On the wooden benches", "Through the fountain"]],
        ["What does Yusuf do near pedestrians?", "Rings his bell gently and slows down", ["Rides as fast as possible", "Leaves his bike on the bridge", "Shouts loudly from behind"]],
        ["What helps everyone share the park happily?", "Simple politeness and safe speed", ["Closing the park on Sundays", "Banning all walking paths", "Removing entrance signs"]]
      ]
    }
  ];

  const liste = [];
  // Yalnızca özgün metinler listelenir (yeni Maarif Modeli temalı metinleri KONULAR dizisine ekleyin).
  for (let i = 0; i < KONULAR.length; i++) {
    const k = KONULAR[i % KONULAR.length];
    const no = i + 1;
    const baslik = no <= KONULAR.length ? k.baslik : `${k.baslik} (${no})`;

    const sorular = k.q.map(([soruMetni, dogruCevap, celdiriciler], sIdx) => {
      const dogruIdx = (i + sIdx) % 4;
      return {
        soru: soruMetni,
        siklar: sikOlustur(dogruCevap, dogruIdx, celdiriciler),
        dogru: dogruIdx,
        aciklama: `Metinde doğru yanıt "${dogruCevap}" olarak geçiyor.`
      };
    });

    liste.push({
      id: `b_${no}`,
      baslik,
      konu: `${k.konu} · Başlangıç`,
      tema: k.tema || "Everyday Context",
      kazanim: k.kazanim || "Okuduğu temel düzey metindeki anahtar bilgileri belirler.",
      hedefKelimeler: k.hedefKelimeler || [],
      sure: k.sure,
      paragraflar: [k.p1, k.p2, k.p3],
      sorular
    });
  }

  window.OKUMA_BASLANGIC = liste;
})();