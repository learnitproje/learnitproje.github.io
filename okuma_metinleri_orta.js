(function () {
  function sikOlustur(dogruMetin, dogruIdx, celdiriciler) {
    const liste = celdiriciler.slice(0, 3);
    liste.splice(dogruIdx, 0, dogruMetin);
    return liste;
  }

  const KONULAR = [
    {
      baslik: "A Screen-Free Sunday",
      konu: "Dijital Sağlık · Orta",
      tema: "School Life & Digital Habits",
      kazanim: "Okuduğu metinde temel fikir ve neden-sonuç ilişkisini belirler.",
      hedefKelimeler: ["notification", "focus", "habit", "refreshing"],
      sure: "~4 dk okuma",
      p1: "Last Sunday, Deniz decided to leave his phone on airplane mode from breakfast until dinner after noticing how often notifications interrupted his reading. At first, he kept reaching toward his pocket out of pure habit, even when the room was completely silent.",
      p2: "Without endless scrolling to fill the gaps, the afternoon felt noticeably longer and calmer. He sketched a small plan for his science poster, watered the balcony plants, and spent nearly an hour talking with his grandfather about old neighborhood stories.",
      p3: "By evening, Deniz realized he had not missed anything urgent online; instead, he felt refreshed enough to start Monday with sharper focus and a healthier screen routine.",
      q: [
        ["Why did Deniz switch his phone to airplane mode?", "Notifications kept interrupting his reading", ["His battery broke during breakfast", "His school banned phones on Sundays", "He wanted to play offline games"]],
        ["What did Deniz do during the calm afternoon?", "Planned his poster and talked with his grandfather", ["Watched three movies in a row", "Bought a new phone charger", "Replied to every group chat"]],
        ["How did Deniz feel by the end of the day?", "Refreshed with better focus for Monday", ["Anxious about missing urgent news", "Regretful about ignoring his pocket", "Exhausted from talking too much"]]
      ]
    },
    {
      baslik: "The Rooftop Garden Club",
      konu: "Sürdürülebilirlik · Orta",
      tema: "Sustainable Cities & Nature",
      kazanim: "Metindeki somut detaylardan çevre bilinciyle ilgili çıkarımlar yapar.",
      hedefKelimeler: ["compost", "shade", "responsibility", "harvest"],
      sure: "~4 dk okuma",
      p1: "What began as a forgotten corner on the top floor of the school quickly turned into the liveliest project of the spring semester. Twelve students gathered wooden crates, filled them with soil mixed with cafeteria compost, and planted herbs, cherry tomatoes, and sunflowers.",
      p2: "Managing the garden taught the club more than biology; each member had a rotating responsibility for watering, checking leaves for pests, and recording weekly growth measurements in a shared notebook. During warm afternoons, the taller plants even offered light shade to the reading bench beside them.",
      p3: "When the first harvest arrived in June, the students delivered baskets to the school kitchen and presented their waste-reduction results to younger classes who hoped to expand the project next year.",
      q: [
        ["Where did the students build their garden?", "In a forgotten corner on the school's top floor", ["Behind the city bus terminal", "Inside the school library", "Along a crowded highway"]],
        ["What did students track in the shared notebook?", "Weekly growth measurements", ["Daily cafeteria meal prices", "Exam scores of younger classes", "Rainfall across the whole country"]],
        ["What happened when the first harvest was ready?", "They shared baskets with the school kitchen", ["They sold all crates to a store", "They closed the club permanently", "They threw away the sunflowers"]]
      ]
    },
    {
      baslik: "Winds Over Cappadocia",
      konu: "Kültürel Miras · Orta",
      tema: "Local Heritage & Tourism",
      kazanim: "Metindeki zaman ve olay akışını kavrayarak doğru yargıyı seçer.",
      hedefKelimeler: ["valley", "horizon", "preserve", "landmark"],
      sure: "~4 dk okuma",
      p1: "Long before sunrise, lanterns glow softly across the valleys of Cappadocia as pilots inspect ropes, burners, and wind charts. Launching a hot-air balloon depends on calm morning air, so crews cancel flights immediately whenever gusts rise above safe limits.",
      p2: "When conditions are right, dozens of colorful balloons lift gently above the fairy chimneys, giving travelers a panoramic view of ancient carved churches and terraced orchards along the horizon. Local guides remind visitors to stay on marked paths so the fragile rock formations remain undisturbed.",
      p3: "Balancing tourism with conservation has become essential in the region, allowing future generations to admire both the landscape and the stories carved inside its stone walls.",
      q: [
        ["What determines whether balloons launch in the morning?", "Calm wind conditions within safe limits", ["The number of souvenirs sold", "Whether it is a weekend holiday", "The color of the balloon fabric"]],
        ["Why do guides ask visitors to stay on marked paths?", "To protect the fragile rock formations", ["To help pilots spot cars faster", "To avoid losing phone signal", "To shorten the bus ride back"]],
        ["What main idea does the final paragraph highlight?", "Tourism must be balanced with conservation", ["Balloons should fly only at night", "Ancient orchards need new fences", "Travelers prefer indoor museums"]]
      ]
    },
    {
      baslik: "Spotting a Misleading Headline",
      konu: "Medya Okuryazarlığı · Orta",
      tema: "Media Literacy & Critical Thinking",
      kazanim: "Bilgi kaynaklarının güvenilirliğini değerlendiren ifadeleri ayırt eder.",
      hedefKelimeler: ["verify", "source", "exaggerated", "evidence"],
      sure: "~4 dk okuma",
      p1: "During a group debate on renewable energy, Kerem shared a dramatic article claiming that solar panels stopped working completely during winter. Before anyone used the claim in their slides, his teammate Zeynep suggested checking who published the piece and whether real evidence supported the title.",
      p2: "When they opened the original report cited at the bottom, they discovered the headline was heavily exaggerated. Cold, sunny days actually helped panels operate efficiently, while only heavy snow temporarily blocked light until it slid off the glass.",
      p3: "The experience reminded the whole class that slowing down to verify a source takes only two minutes, yet it prevents false information from shaping an entire discussion.",
      q: [
        ["What did Zeynep suggest before using the article?", "Checking the publisher and supporting evidence", ["Copying the title in larger letters", "Deleting the entire slideshow", "Asking only friends on social media"]],
        ["What did the original report actually say?", "Panels work efficiently on cold, sunny days", ["Solar panels melt in winter", "Only wind turbines work in summer", "Glass blocks all sunlight in June"]],
        ["What lesson did the class learn?", "Verifying a source quickly prevents misinformation", ["Short titles are always accurate", "Debates do not need cited reports", "Winter weather ruins every study"]]
      ]
    },
    {
      baslik: "Repair Café at the Community Hall",
      konu: "Toplum ve Dayanışma · Orta",
      tema: "Community & Volunteering",
      kazanim: "Gönüllülük ve sürdürülebilir yaşam bağlamındaki ayrıntıları belirler.",
      hedefKelimeler: ["volunteer", "appliance", "landfill", "skill"],
      sure: "~4 dk okuma",
      p1: "Every third Saturday, volunteers set up long tables inside the community hall with screwdrivers, sewing kits, and soldering irons. Residents arrive carrying broken lamps, loose bicycle chains, or torn jackets instead of throwing them away.",
      p2: "Unlike a standard repair shop, the café encourages owners to sit beside the volunteer and learn how the fix works. A retired electrician might explain how to replace a worn plug, while a university student stitches a zipper back into a backpack.",
      p3: "Over the past year, the initiative has kept hundreds of usable items out of local landfills and strengthened trust among neighbors who rarely had a reason to meet before.",
      q: [
        ["How is the Repair Café different from a normal shop?", "Owners sit and learn how to fix their items", ["Visitors must buy brand-new tools", "Only cars are accepted for repair", "It stays open only at midnight"]],
        ["Who helps residents fix broken objects?", "Volunteers such as retirees and students", ["City bus drivers on weekdays", "Automated delivery robots", "Tourists visiting the hall"]],
        ["What social benefit did the initiative create?", "It built stronger trust among neighbors", ["It closed all local clothing stores", "It doubled electricity bills", "It replaced school science labs"]]
      ]
    },
    {
      baslik: "Learning Through Mistakes in Coding",
      konu: "Bilim ve Teknoloji · Orta",
      tema: "Science, Technology & Resilience",
      kazanim: "Problem çözme sürecini anlatan ifadelerden çıkarım yapar.",
      hedefKelimeler: ["bug", "patient", "debug", "breakthrough"],
      sure: "~4 dk okuma",
      p1: "When Selin first built a quiz app for her class, she expected the program to run smoothly on the very first try. Instead, the score counter stayed stuck at zero no matter how many correct answers she entered.",
      p2: "Rather than quitting, she printed out the variable values step by step and tested each function separately. Twenty minutes later, she spotted a single misspelled keyword that prevented the score from updating.",
      p3: "That small debugging victory changed her mindset: errors stopped feeling like failures and started looking like clear clues leading toward a working solution.",
      q: [
        ["What problem occurred in Selin's first quiz app?", "The score counter stayed stuck at zero", ["The screen turned completely blank", "The questions appeared in reverse", "The app erased her computer files"]],
        ["How did Selin locate the error?", "By checking variable values step by step", ["By rewriting the app in a new language", "By turning off the monitor", "By ignoring the wrong answers"]],
        ["How did her mindset change afterward?", "She began viewing errors as helpful clues", ["She stopped writing programs alone", "She avoided testing functions", "She believed typos never matter"]]
      ]
    },
    {
      baslik: "Salt Lake at Sunset",
      konu: "Doğa ve Coğrafya · Orta",
      tema: "Regional Geography & Ecosystems",
      kazanim: "Doğa olaylarını ve ekosistem dengesini açıklayan detayları yakalar.",
      hedefKelimeler: ["shallow", "mineral", "migrate", "reflection"],
      sure: "~4 dk okuma",
      p1: "Across the wide plains of Central Anatolia, Tuz Gölü stretches out like a vast mirror whenever the afternoon wind settles. Because the water is extremely shallow during summer, bright white salt crystals form along the shoreline as sunlight evaporates the surface.",
      p2: "Despite its harsh mineral content, the wetlands around the lake shelter thousands of flamingos and other migratory birds every season. Photographers and biology students travel quietly along designated viewing spots so they do not disturb nesting flocks.",
      p3: "Local educators emphasize that conserving regional water sources protects not only farmland nearby but also one of Türkiye's most remarkable wildlife habitats.",
      q: [
        ["Why do white salt crystals form along the shore?", "Sunlight evaporates the shallow water", ["Workers paint the sand every spring", "Heavy snow freezes into salt", "Boats carry minerals from overseas"]],
        ["Why do visitors stay inside designated viewing spots?", "To avoid disturbing nesting birds", ["To swim in deeper water", "To collect flamingo feathers", "To block sunset reflections"]],
        ["What do local educators want people to understand?", "Protecting water saves farmland and wildlife", ["Lakes should be drained for roads", "Birds prefer noisy city centers", "Mineral salt is harmful to mirrors"]]
      ]
    },
    {
      baslik: "The Quiet Strength of Active Listening",
      konu: "İletişim ve Değerler · Orta",
      tema: "Communication & Empathy",
      kazanim: "İletişim becerileriyle ilgili örnekleri ve ana mesajı belirler.",
      hedefKelimeler: ["interrupt", "empathy", "perspective", "misunderstanding"],
      sure: "~4 dk okuma",
      p1: "Many people assume that being a good communicator means speaking confidently and having quick answers ready. Yet teachers and psychologists often point out that genuine understanding begins when we listen without preparing our reply while the other person is still talking.",
      p2: "In a recent classroom exercise, pairs took turns describing a frustrating moment for two full minutes while their partner remained silent and nodded attentively. Afterward, listeners summarized what they had heard before offering any advice.",
      p3: "Almost every group reported fewer misunderstandings and noticed how much calmer discussions felt when empathy came before debate.",
      q: [
        ["What habit often blocks genuine understanding?", "Preparing a reply while someone is talking", ["Taking brief notes on key points", "Sitting across from a partner", "Maintaining calm eye contact"]],
        ["What did listeners do right after the two minutes?", "Summarized what they had heard", ["Immediately criticized the speaker", "Changed the subject to homework", "Left the room for a break"]],
        ["What result did most pairs report?", "Fewer misunderstandings and calmer talks", ["Shorter friendships and confusion", "More arguments about advice", "Less interest in group projects"]]
      ]
    },
    {
      baslik: "From Paper Notes to Active Recall",
      konu: "Öğrenme Stratejileri · Orta",
      tema: "Effective Study Methods",
      kazanim: "Karşılaştırmalı bilgilerden en verimli çalışma yöntemini çıkarır.",
      hedefKelimeler: ["highlight", "retrieve", "retention", "review"],
      sure: "~4 dk okuma",
      p1: "For years, Emre prepared for history exams by highlighting entire pages in yellow and rereading his notebook three times. Although the pages looked neat and familiar, he often forgot dates and causes the moment the test began.",
      p2: "After learning about active recall, he tried a different routine: he closed the textbook after each chapter and wrote down every key idea he could retrieve from memory, then checked the gaps afterward.",
      p3: "Within a single term, Emre spent fewer total hours studying while achieving noticeably stronger long-term retention on both quizzes and oral presentations.",
      q: [
        ["Why was highlighting ineffective for Emre?", "It made pages familiar without testing memory", ["Yellow ink faded before exams", "He lost his notebook every week", "History exams had no dates"]],
        ["How does active recall work in Emre's new routine?", "Closing the book to write remembered ideas", ["Copying every paragraph twice", "Listening to loud music while reading", "Studying only ten minutes before class"]],
        ["What changed after a single term?", "Higher retention in fewer study hours", ["He needed double the study time", "He stopped doing oral presentations", "He memorized page numbers only"]]
      ]
    },
    {
      baslik: "Cycling Lanes in Growing Cities",
      konu: "Şehir Planlaması · Orta",
      tema: "Urban Mobility & Health",
      kazanim: "Bir kent sorununun çözümüne yönelik artı ve eksileri özetler.",
      hedefKelimeler: ["congestion", "commute", "emission", "infrastructure"],
      sure: "~4 dk okuma",
      p1: "As mid-sized cities grow, morning traffic congestion turns short trips into stressful delays for students and workers alike. Several municipalities have responded by painting protected bike lanes linking residential neighborhoods directly to schools and parks.",
      p2: "Where safe infrastructure is clearly separated from cars, families feel much more confident allowing teenagers to commute by bicycle. Even a modest shift away from private cars cuts exhaust emissions and eases parking pressure around city centers.",
      p3: "Urban planners admit that weather and steep hills remain challenges, yet adding shaded bike racks and reliable bus transfers encourages more residents to choose cleaner routes.",
      q: [
        ["What encouraged families to let teens cycle?", "Safe bike lanes separated from car traffic", ["Longer driving hours near parks", "Higher bus fares every Monday", "Removing all sidewalks downtown"]],
        ["Which benefit occurs when fewer cars commute?", "Lower emissions and easier parking", ["Wider highways inside parks", "More traffic delays near schools", "Higher fuel consumption"]],
        ["How can planners address hills and weather challenges?", "Adding bike racks and bus transfers", ["Closing parks during winter", "Banning bicycles on weekdays", "Reducing public transit lines"]]
      ]
    },
    {
      baslik: "Preserving Grandmother's Recipes",
      konu: "Kültür ve Aile · Orta",
      tema: "Cultural Continuity & Everyday Life",
      kazanim: "Kuşaklar arası bilgi aktarımının önemini metinden çıkarır.",
      hedefKelimeler: ["ingredient", "tradition", "measure", "archive"],
      sure: "~4 dk okuma",
      p1: "Unlike printed cookbooks filled with exact grams, family recipes are often passed down through phrases like 'a handful of flour' or 'until the dough feels soft.' Concerned that those unwritten dishes might fade away, Ayşe spent her winter holiday recording her grandmother in the kitchen.",
      p2: "While her grandmother rolled out thin pastry sheets, Ayşe photographed each step, measured the ingredients accurately, and noted the stories behind holiday meals served decades ago.",
      p3: "The resulting digital archive became more than a collection of food instructions; it gave the whole family a lasting bridge to shared memories and regional traditions.",
      q: [
        ["Why did Ayşe decide to record her grandmother?", "To prevent unwritten family dishes from fading", ["To open a large restaurant downtown", "To replace school cooking exams", "To throw away old photo albums"]],
        ["What did Ayşe add to make the recipes usable?", "Accurate measurements and step photos", ["Strict restaurant ticket prices", "Foreign translation dictionaries", "Artificial food coloring codes"]],
        ["What did the digital archive represent for the family?", "A bridge to shared memories and traditions", ["A strict daily diet plan", "A history of modern supermarkets", "An advertisement for kitchen tools"]]
      ]
    },
    {
      baslik: "Stars Beyond City Lights",
      konu: "Astronomi ve Bilim · Orta",
      tema: "Space Science & Observation",
      kazanim: "Bilimsel bir gözlemi etkileyen çevresel faktörleri tanır.",
      hedefKelimeler: ["constellation", "glare", "altitude", "patience"],
      sure: "~4 dk okuma",
      p1: "Living in a bright city center makes it easy to forget how crowded the night sky really is. Streetlights and illuminated billboards scatter light upward, washing out all but the brightest stars and planets.",
      p2: "Last August, the school astronomy club drove an hour into the highlands during a clear new-moon night. At higher altitude and far from urban glare, students spotted the Milky Way stretching overhead and traced several constellations with simple binoculars.",
      p3: "Waiting quietly for their eyes to adjust taught the group patience—and reminded them that small changes like shielded streetlamps can restore dark skies closer to home.",
      q: [
        ["Why are fewer stars visible from a city center?", "Urban lights scatter upward and hide dim stars", ["Clouds permanently cover every city", "Constellations move away from buildings", "Binoculars fail near paved roads"]],
        ["Why did the club choose a new-moon night in the highlands?", "For higher altitude and minimal glare", ["To escape all summer breezes", "To test brightly lit streetlamps", "To sleep inside a warm museum"]],
        ["What simple change can improve skies near towns?", "Using shielded streetlamps", ["Building taller illuminated signs", "Keeping stadium lights on all night", "Removing trees from public parks"]]
      ]
    },
    {
      baslik: "Team Roles in a Science Fair",
      konu: "İş Birliği ve Proje · Orta",
      tema: "Teamwork & Project Planning",
      kazanim: "Bir proje sürecinde iş bölümünün başarıya etkisini değerlendirir.",
      hedefKelimeler: ["delegate", "deadline", "feedback", "prototype"],
      sure: "~4 dk okuma",
      p1: "At the start of their solar-cooker project, three classmates tried to do every task together in the same room. Within a week, they missed a deadline because nobody was sure who had ordered the reflective foil or updated the chart.",
      p2: "After consulting their advisor, they decided to delegate clear roles: one student built the prototype, another collected temperature readings outdoors, and the third organized graphs and presentation notes. Short ten-minute check-ins twice a week kept everyone aligned.",
      p3: "When fair day arrived, the team answered judges' questions smoothly because each member understood both their own data and the bigger goal behind the experiment.",
      q: [
        ["Why did the group miss their first deadline?", "Unclear responsibilities slowed their tasks", ["They forgot the topic of the fair", "The school canceled science week", "They lacked any internet access"]],
        ["How did they stay coordinated after assigning roles?", "Holding brief check-ins twice a week", ["Working separately without talking", "Hiring someone else to build it", "Skipping all temperature tests"]],
        ["Why did they perform well before the judges?", "Everyone knew their data and shared goal", ["Only one student answered every question", "They memorized unrelated articles", "They changed topics on fair day"]]
      ]
    },
    {
      baslik: "The Return of Handwritten Journals",
      konu: "Kişisel Gelişim · Orta",
      tema: "Reflection & Self-Awareness",
      kazanim: "Öz yansıtma alışkanlığının zihinsel faydalarını belirler.",
      hedefKelimeler: ["reflect", "clutter", "clarity", "routine"],
      sure: "~4 dk okuma",
      p1: "Even though digital notes are easy to search and share, a growing number of teenagers keep a small paper journal on their desks. Writing by hand slows the mind down just enough to sort through worries without flashing tabs competing for attention.",
      p2: "Spending five quiet minutes before bed to reflect on one challenge solved and one small win creates mental clarity. Over months, flipping back through older pages shows real personal growth that daily stress often hides.",
      p3: "Psychologists note that a journal does not need fancy handwriting or long essays—only honest lines written consistently as part of a calming evening routine.",
      q: [
        ["What advantage does writing by hand offer?", "Fewer distractions and slower reflection", ["Automatic cloud backup every second", "Instant grading from teachers", "Faster typing than any keyboard"]],
        ["What can students see by rereading older pages?", "Personal growth over several months", ["Exact weather forecasts for next year", "List of every video watched online", "Better scores without attending class"]],
        ["What matters most when keeping a journal?", "Honest and consistent short entries", ["Expensive leather covers only", "Writing at least ten pages nightly", "Perfect calligraphy without edits"]]
      ]
    },
    {
      baslik: "Choosing a Career in a Changing World",
      konu: "Gelecek ve Kariyer · Orta",
      tema: "Future Skills & Lifelong Learning",
      kazanim: "Geleceğin mesleklerinde aranan beceriler hakkında çıkarımda bulunur.",
      hedefKelimeler: ["adaptable", "curiosity", "combine", "lifelong"],
      sure: "~4 dk okuma",
      p1: "Students often feel pressured to pick one permanent job title before graduating from high school. Career counselors, however, emphasize that many roles emerging over the next decade barely exist today.",
      p2: "Rather than chasing a single narrow label, learners benefit most from building adaptable foundations—clear communication, analytical thinking, digital literacy, and the ability to combine ideas from different subjects.",
      p3: "When curiosity drives lifelong learning, changing industries stop looking frightening and start offering room to grow, contribute, and reinvent your strengths.",
      q: [
        ["Why do counselors advise against rushing a single title?", "Many future jobs do not fully exist yet", ["Universities will close all departments", "Every job requires the exact same degree", "Graduates cannot learn new skills later"]],
        ["Which qualities form an adaptable foundation?", "Communication, analysis, and cross-subject thinking", ["Memorizing one textbook for life", "Avoiding all digital tools", "Ignoring feedback from mentors"]],
        ["What helps people thrive as industries change?", "Curiosity and lifelong learning", ["Sticking strictly to one old habit", "Refusing to collaborate with others", "Waiting for jobs to stop evolving"]]
      ]
    },
    {
      baslik: "Community Book-Swap Shelves",
      konu: "Paylaşım ve Kültür · Orta",
      tema: "Civic Sharing & Literacy",
      kazanim: "Toplumsal paylaşım kültürünün eğitim üzerindeki etkilerini açıklar.",
      hedefKelimeler: ["donate", "browse", "exchange", "accessible"],
      sure: "~4 dk okuma",
      p1: "Near several neighborhood tram stops, small weatherproof wooden cabinets now hold rows of donated novels, science magazines, and English readers. Anyone waiting for a ride can borrow a book freely and return it—or leave another volume—whenever they finish.",
      p2: "High school volunteers check the shelves twice a week, organizing titles by language and adding short handwritten recommendation notes inside covers to spark curiosity.",
      p3: "By making stories accessible right along daily routes, the book-swap network turns ordinary waiting minutes into small discoveries for readers of every age.",
      q: [
        ["How do the neighborhood book cabinets work?", "Readers borrow freely and return or swap books", ["Visitors pay a monthly membership fee", "Books are locked inside glass displays", "Only school teachers may open them"]],
        ["What do high school volunteers add inside covers?", "Short handwritten recommendation notes", ["Strict library fine receipts", "Restaurant discount coupons", "Blank exam answer sheets"]],
        ["What overall impact does the network create?", "It turns waiting time into accessible reading", ["It closes down city bookstores", "It limits reading to summer months", "It replaces digital textbooks entirely"]]
      ]
    },
    {
      baslik: "Designing Accessible Web Pages",
      konu: "Teknoloji ve Kapsayıcılık · Orta",
      tema: "Digital Accessibility & Empathy",
      kazanim: "Kapsayıcı tasarım ilkelerinin farklı kullanıcılar için önemini belirler.",
      hedefKelimeler: ["contrast", "caption", "keyboard", "inclusive"],
      sure: "~4 dk okuma",
      p1: "Most developers test their websites using fast screens and precise mouse clicks, often overlooking visitors who navigate solely by keyboard or rely on screen-reader audio. Low-contrast gray text and unlabeled icon buttons can turn a simple assignment into a frustrating barrier.",
      p2: "Applying inclusive standards—clear heading structures, descriptive image text, readable color contrast, and video captions—immediately improves usability for everyone, including students reading outdoors in bright sunlight.",
      p3: "Accessibility is therefore not an afterthought reserved for specialists; it is core craftsmanship that welcomes every learner equally.",
      q: [
        ["What problem can unlabeled icon buttons cause?", "They create barriers for keyboard and screen-reader users", ["They speed up internet downloads", "They automatically translate web pages", "They reduce monitor battery usage"]],
        ["Who benefits from high contrast and clear headings?", "Both assistive-tech users and everyday readers", ["Only graphic designers working indoors", "Users who never read written text", "Programmers building offline servers"]],
        ["How does the passage define web accessibility?", "As core craftsmanship welcoming every learner", ["As an optional decoration added last", "As useful only on desktop monitors", "As a barrier to creative layouts"]]
      ]
    },
    {
      baslik: "Rainwater Harvesting at School",
      konu: "Ekoloji ve Mühendislik · Orta",
      tema: "Water Conservation & Student Action",
      kazanim: "Su tasarrufu sağlayan uygulamalı projelerin sonuçlarını yorumlar.",
      hedefKelimeler: ["gutter", "filter", "reservoir", "conserve"],
      sure: "~4 dk okuma",
      p1: "During heavy autumn storms, liters of clean rainwater used to pour off the school gymnasium roof straight into street drains. Noticing the waste, the ecology club designed a simple pipe and filter system connecting the roof gutters to two covered storage tanks.",
      p2: "Throughout spring, caretakers used that stored water to irrigate the courtyard trees and wash outdoor sports benches without turning on municipal taps.",
      p3: "Seeing their math calculations save thousands of liters convinced students that practical engineering starts with observing everyday resources around us.",
      q: [
        ["Where did roof rainwater go before the project?", "Straight into street drains", ["Into indoor drinking fountains", "Back onto the roof tiles", "Into neighboring apartment pools"]],
        ["How did the school use the stored tank water?", "To water courtyard trees and clean benches", ["To brew tea in the cafeteria", "To fill the indoor swimming pool", "To generate winter heating steam"]],
        ["What did students learn from the project?", "Practical engineering starts with observing local waste", ["Rainwater cannot pass through filters", "Only large dams can conserve water", "Math calculations rarely match reality"]]
      ]
    }
  ];

  window.OKUMA_ORTA = KONULAR.map((k, idx) => {
    const sorular = k.q.map(([soruMetni, dogruCevap, celdiriciler], sIdx) => {
      const dogruIdx = (idx + sIdx) % 4;
      return {
        soru: soruMetni,
        siklar: sikOlustur(dogruCevap, dogruIdx, celdiriciler),
        dogru: dogruIdx,
        aciklama: `Doğru yanıt "${dogruCevap}". (${k.kazanim})`
      };
    });

    return {
      id: `o_${idx + 1}`,
      baslik: k.baslik,
      konu: k.konu,
      tema: k.tema,
      kazanim: k.kazanim,
      hedefKelimeler: k.hedefKelimeler,
      sure: k.sure,
      paragraflar: [k.p1, k.p2, k.p3],
      sorular
    };
  });
})();
