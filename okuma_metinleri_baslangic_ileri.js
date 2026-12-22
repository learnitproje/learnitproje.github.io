(function () {
  function sikOlustur(dogruMetin, dogruIdx, celdiriciler) {
    const liste = celdiriciler.slice(0, 3);
    liste.splice(dogruIdx, 0, dogruMetin);
    return liste;
  }

  const KONULAR = [
    ["Breakfast Table", "At 7:15 AM, Liam eats toast and drinks warm tea before his walk.", "He checks his bag for pencils and his bus card.", "He leaves the house with a smile.", "Toast and warm tea", "Pencils and bus card", "Leaves with a smile"],
    ["Rainy Afternoon", "Light rain taps on the classroom window after lunch.", "Sara opens her umbrella and walks slowly home.", "Her shoes stay dry because of her boots.", "After lunch", "Her umbrella", "Her boots"],
    ["City Bakery", "Fresh bread smells wonderful near the corner bakery.", "Tom buys two rolls for his family dinner.", "The baker gives him a warm receipt.", "Near the corner", "Two rolls", "A warm receipt"],
    ["Library Desk", "Quiet tables help students finish homework faster.", "Noah borrows one short story about space travel.", "He returns books on time every Friday.", "Finish homework faster", "Space travel", "Every Friday"],
    ["Bus Stop", "A blue bus stops in front of the park gate.", "Maya waves to her friend sitting near the back.", "They talk about their weekend plans.", "In front of the park gate", "Near the back", "Weekend plans"]
  ];

  const liste = [];
  for (let i = 0; i < 40; i++) {
    const [baslik, p1, p2, p3, c1, c2, c3] = KONULAR[i % KONULAR.length];
    const no = i + 1;
    const d0 = i % 4;
    const d1 = (i + 1) % 4;
    const d2 = (i + 2) % 4;

    liste.push({
      id: `b_${no}`,
      baslik: `${baslik} ${no}`,
      konu: "Başlangıç Okuma",
      sure: "~2 dk",
      paragraflar: [p1, p2, p3],
      sorular: [
        {
          soru: `What is highlighted in the first part of "${baslik} ${no}"?`,
          siklar: sikOlustur(c1, d0, ["Nothing at all", "A midnight flight", "A closed shop"]),
          dogru: d0,
          aciklama: `İlk paragrafta "${c1}" belirtiliyor.`
        },
        {
          soru: `What detail appears in the middle paragraph?`,
          siklar: sikOlustur(c2, d1, ["A lost ticket", "An empty room", "A long speech"]),
          dogru: d1,
          aciklama: `İkinci paragrafta "${c2}" geçiyor.`
        },
        {
          soru: `How does the passage end?`,
          siklar: sikOlustur(c3, d2, ["With a storm", "In silence", "At midnight"]),
          dogru: d2,
          aciklama: `Son paragrafta "${c3}" anlatılıyor.`
        }
      ]
    });
  }

  window.OKUMA_ILERI = liste;
})();