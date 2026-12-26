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
      sure: k.sure,
      paragraflar: [k.p1, k.p2, k.p3],
      sorular
    });
  }

  window.OKUMA_BASLANGIC = liste;
})();