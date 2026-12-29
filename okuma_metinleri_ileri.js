(function () {
  function sikOlustur(dogruMetin, dogruIdx, celdiriciler) {
    const liste = celdiriciler.slice(0, 3);
    liste.splice(dogruIdx, 0, dogruMetin);
    return liste;
  }

  const KONULAR = [
    {
      baslik: "The Paradox of Instant Information",
      konu: "Bilgi Ekosistemi · İleri",
      tema: "Information Literacy & Epistemology",
      kazanim: "Karmaşık argümanlardaki örtük varsayımları ve temel tezi analiz eder.",
      hedefKelimeler: ["ubiquitous", "discernment", "superficial", "synthesize"],
      sure: "~5 dk okuma",
      p1: "Digital networks have rendered factual lookup nearly effortless, yet educators increasingly observe that ubiquitous access does not automatically cultivate deep comprehension. When answers arrive within milliseconds, readers are often tempted to skim conclusions rather than interrogate the underlying reasoning.",
      p2: "True intellectual fluency therefore hinges on discernment: distinguishing peer-reviewed consensus from persuasive rhetoric, recognizing missing counterarguments, and pausing long enough to synthesize competing perspectives into a coherent mental model.",
      p3: "Far from making rigorous study obsolete, instant search amplifies the value of minds trained to question what appears effortless and superficial.",
      q: [
        ["What tension does the first paragraph highlight?", "Easy access to facts does not guarantee deep understanding", ["Libraries have stopped indexing academic work", "Search engines rarely return relevant results", "Readers now prefer printed encyclopedias exclusively"]],
        ["According to the passage, what defines intellectual fluency?", "Critical discernment and synthesis of perspectives", ["Memorizing URLs without reading content", "Accepting persuasive rhetoric automatically", "Ignoring counterarguments to save time"]],
        ["What conclusion does the author reach about rigorous study?", "Its importance grows alongside instant search tools", ["It has become completely unnecessary", "It only applies to computer programmers", "It slows down all scientific progress"]]
      ]
    },
    {
      baslik: "Algorithmic Bias and Human Responsibility",
      konu: "Yapay Zekâ Etiği · İleri",
      tema: "Technology Ethics & Society",
      kazanim: "Metindeki neden-sonuç ilişkilerinden etik değerlendirmeler üretir.",
      hedefKelimeler: ["neutral", "perpetuate", "audit", "accountable"],
      sure: "~5 dk okuma",
      p1: "Automated decision systems are frequently marketed as neutral arbiters free from human fatigue or prejudice. In reality, machine-learning models inherit the patterns embedded in their training datasets—meaning historical inequities can be quietly amplified at scale.",
      p2: "If hiring tools or credit assessors learn from skewed records, they risk perpetuating unfair exclusions behind a veneer of mathematical objectivity. Addressing this vulnerability requires diverse engineering teams, independent audits, and transparent appeal pathways for affected individuals.",
      p3: "Technology can sharpen human judgment, yet moral accountability cannot be outsourced to an equation; institutions remain answerable for the outcomes their tools produce.",
      q: [
        ["Why are automated systems not automatically neutral?", "They inherit patterns and biases from training data", ["They operate without any mathematical formulas", "They ignore all historical records completely", "They change their rules randomly every hour"]],
        ["Which measure helps counter skewed automated outcomes?", "Independent audits and transparent appeal pathways", ["Hiding model errors from regulators", "Eliminating human oversight entirely", "Using smaller, less diverse datasets"]],
        ["What does the final sentence argue?", "Institutions must stay accountable for tool outcomes", ["Equations deserve legal citizenship", "Algorithms replace ethical reasoning", "Bias disappears if software runs faster"]]
      ]
    },
    {
      baslik: "Grid Stability in a Renewable Era",
      konu: "Enerji ve Mühendislik · İleri",
      tema: "Energy Transition & Innovation",
      kazanim: "Teknik bir metindeki temel sorun ve çözüm mekanizmalarını açıklar.",
      hedefKelimeler: ["intermittent", "dispatchable", "storage", "resilience"],
      sure: "~5 dk okuma",
      p1: "Transitioning toward wind and solar generation dramatically lowers operational carbon emissions, yet it also introduces an engineering challenge rarely emphasized in headlines: supply becomes intermittent, rising with sunlight and gusts rather than peaking when households turn on heaters.",
      p2: "Modern power grids maintain equilibrium through a layered portfolio—utility-scale batteries, pumped-hydro reservoirs, cross-regional transmission lines, and smart appliances that shift flexible demand into surplus hours.",
      p3: "Ultimately, decarbonization is not merely a matter of installing more panels; it depends on orchestrating storage and distribution networks with enough resilience to keep voltage steady through calm, overcast weeks.",
      q: [
        ["What technical challenge comes with wind and solar power?", "Supply fluctuates instead of matching demand peaks", ["Turbines release more carbon than coal", "Solar panels work only underground", "Transmitting power requires no cables"]],
        ["How do smart appliances support grid equilibrium?", "Shifting flexible demand to hours of surplus supply", ["Disconnecting entire cities daily", "Increasing heater use during shortages", "Preventing batteries from charging"]],
        ["What does decarbonization ultimately depend on?", "Coordinating storage and resilient distribution", ["Removing all regional transmission lines", "Avoiding renewable energy altogether", "Relying exclusively on sunny afternoons"]]
      ]
    },
    {
      baslik: "Cognitive Load and Interface Design",
      konu: "Bilişsel Psikoloji · İleri",
      tema: "Human-Centered Design & Cognition",
      kazanim: "Tasarım kararlarının insan öğrenmesi üzerindeki etkisini değerlendirir.",
      hedefKelimeler: ["extraneous", "hierarchy", "comprehension", "streamline"],
      sure: "~5 dk okuma",
      p1: "Working memory operates under surprisingly tight constraints, capable of juggling only a handful of unfamiliar elements simultaneously. In educational software, flashy animations, cluttered sidebars, and inconsistent navigation impose extraneous cognitive load that steals capacity from actual learning.",
      p2: "Well-crafted interfaces streamline attention through visual hierarchy, predictable placement, and generous whitespace. When learners spend zero effort hunting for buttons or deciphering ambiguous labels, they invest that finite mental bandwidth directly into comprehension and transfer.",
      p3: "Simplicity in design is therefore not an aesthetic luxury; it is an empirically grounded strategy for equitable and lasting instruction.",
      q: [
        ["What happens when educational interfaces are cluttered?", "Extraneous load diverts attention from learning", ["Working memory expands indefinitely", "Students ignore all written questions", "Software downloads twice as quickly"]],
        ["Which feature helps streamline learner attention?", "Clear visual hierarchy and predictable placement", ["Flashing pop-ups on every click", "Changing button locations per page", "Removing all whitespace between lines"]],
        ["How does the author frame design simplicity?", "As an evidence-based instructional strategy", ["As a superficial visual trend", "As a barrier to advanced users", "As an optional marketing slogan"]]
      ]
    },
    {
      baslik: "Urban Biodiversity Corridors",
      konu: "Ekoloji ve Şehir · İleri",
      tema: "Ecological Restoration & Planning",
      kazanim: "Parçalanmış yaşam alanlarına yönelik çözümlerin mantığını kavrar.",
      hedefKelimeler: ["fragmentation", "pollinator", "corridor", "microclimate"],
      sure: "~5 dk okuma",
      p1: "Rapid urbanization often leaves native plants and insects marooned inside isolated parks surrounded by asphalt. This habitat fragmentation weakens genetic diversity and makes small wildlife populations unusually vulnerable to heat waves and disease.",
      p2: "Ecologists advocate linking those isolated patches with green corridors—planted rooftops, tree-lined avenues, and riverside strips—that allow pollinators and birds to move safely across dense neighborhoods. Beyond supporting wildlife, continuous vegetation cools urban microclimates and absorbs stormwater runoff.",
      p3: "Reimagining cities as living networks rather than sealed concrete grids yields measurable dividends for both biodiversity and public well-being.",
      q: [
        ["What risk does habitat fragmentation pose?", "Lower genetic diversity and higher vulnerability", ["Excessive shade across city highways", "Rapid growth of untouched forests", "Elimination of urban heat waves"]],
        ["What function do green corridors serve?", "Connecting isolated habitats so species can move", ["Blocking rainwater from reaching soil", "Separating pedestrians from parks", "Replacing public transit routes"]],
        ["Which added benefit does continuous vegetation provide?", "Cooling microclimates and absorbing runoff", ["Increasing asphalt surface temperatures", "Raising flood severity downtown", "Reducing oxygen levels near rivers"]]
      ]
    },
    {
      baslik: "Reproducibility in Scientific Inquiry",
      konu: "Bilim Felsefesi · İleri",
      tema: "Research Methodology & Integrity",
      kazanim: "Bilimsel güvenilirliğin temel ilkelerini metin üzerinden değerlendirir.",
      hedefKelimeler: ["replicate", "transparent", "skepticism", "corroborate"],
      sure: "~5 dk okuma",
      p1: "A single striking experiment rarely settles a scientific question. What transforms a promising hypothesis into dependable knowledge is the ability of independent researchers to replicate the findings under transparent methods and comparable conditions.",
      p2: "When laboratories publish both raw code and null results alongside dramatic successes, peer review gains the evidence needed to detect accidental errors or overfitted claims. Constructive skepticism is not cynicism; it is the self-correcting engine that keeps inquiry honest.",
      p3: "In classrooms and universities alike, rewarding careful documentation over sensational headlines nurtures stronger, more trustworthy science.",
      q: [
        ["What turns a hypothesis into dependable knowledge?", "Independent replication under transparent methods", ["Keeping experimental steps confidential", "Publishing only dramatic headlines", "Avoiding peer review entirely"]],
        ["Why is sharing null results valuable?", "It helps detect errors and reduces bias", ["It guarantees higher corporate profits", "It stops researchers from asking questions", "It hides incomplete laboratory notes"]],
        ["How does the author describe constructive skepticism?", "As a self-correcting engine of honest inquiry", ["As a barrier to all progress", "As a form of personal rivalry", "As an outdated historical custom"]]
      ]
    },
    {
      baslik: "Intercultural Pragmatics Beyond Grammar",
      konu: "Dil Bilimi · İleri",
      tema: "Language, Culture & Pragmatics",
      kazanim: "Dil öğreniminde bağlam ve kültürel inceliklerin rolünü yorumlar.",
      hedefKelimeler: ["pragmatics", "literal", "politeness", "nuance"],
      sure: "~5 dk okuma",
      p1: "Learners who master complex tenses and extensive vocabulary can still trigger awkward moments if they overlook pragmatics—the study of how social context shapes intended meaning. A grammatically flawless sentence may sound overly blunt or sarcastic when politeness norms differ across cultures.",
      p2: "Indirect requests, humor, and silence carry markedly different weights depending on whether speakers prioritize direct efficiency or relational harmony. Exposure to authentic dialogues helps students decode nuance rather than translating phrases word for word.",
      p3: "Effective multilingual communication therefore marries structural accuracy with cultural humility and attentive observation.",
      q: [
        ["What does pragmatics examine?", "How social context shapes intended meaning", ["Strict spelling rules in old dictionaries", "Word counts inside academic essays", "Keyboard layouts across languages"]],
        ["Why can a grammatically correct sentence still feel awkward?", "Politeness and indirectness norms vary by culture", ["Listeners reject foreign accents entirely", "Grammar rules forbid polite requests", "Humor never translates under any condition"]],
        ["What complements structural accuracy in communication?", "Cultural humility and attentive observation", ["Translating every idiom literally", "Avoiding authentic dialogue exposure", "Speaking strictly in short imperatives"]]
      ]
    },
    {
      baslik: "Nudges, Defaults, and Ethical Choice",
      konu: "Davranış Ekonomisi · İleri",
      tema: "Decision Science & Autonomy",
      kazanim: "İkna edici sistem tasarımında özerklik sınırlarını tartışır.",
      hedefKelimeler: ["default", "autonomy", "subtle", "manipulation"],
      sure: "~5 dk okuma",
      p1: "Human decisions rarely unfold inside a vacuum; subtle environmental cues—from the order of dishes in a cafeteria to pre-checked boxes on a digital form—strongly steer behavior. Behavioral economists refer to these gentle frameworks as nudges.",
      p2: "While well-intentioned defaults can encourage healthy eating or higher savings without restricting choice, critics warn that the line between helpful guidance and covert manipulation grows dangerously thin whenever incentives conflict with user welfare.",
      p3: "Preserving autonomy requires transparency: people should be able to recognize a nudge immediately and opt out just as effortlessly as they accepted it.",
      q: [
        ["What is a 'nudge' in behavioral economics?", "A subtle framework that steers choice without banning options", ["A strict law imposing heavy fines", "A random glitch on a digital screen", "A requirement to pay upfront fees"]],
        ["When does a nudge risk becoming manipulation?", "When incentives conflict with user welfare", ["Whenever choices are clearly labeled", "When users can opt out effortlessly", "Whenever cafeterias serve fresh fruit"]],
        ["What safeguards individual autonomy?", "Transparency and easy opt-out options", ["Hiding pre-checked boxes in fine print", "Removing all alternative selections", "Automating decisions without consent"]]
      ]
    },
    {
      baslik: "Water Scarcity and Precision Agriculture",
      konu: "Çevre ve Tarım · İleri",
      tema: "Resource Management & Sustainability",
      kazanim: "Veri odaklı yöntemlerin kaynak verimliliğine katkısını analiz eder.",
      hedefKelimeler: ["aquifer", "sensor", "evaporation", "sustainable"],
      sure: "~5 dk okuma",
      p1: "Across semi-arid basins, depleting aquifers have forced farmers to rethink irrigation practices honed over centuries. Traditional flood watering saturates fields unevenly, losing substantial volume to evaporation before roots absorb it.",
      p2: "Precision agriculture replaces guesswork with data: soil-moisture sensors, drone imagery, and localized weather forecasts trigger drip lines only where crops actually show stress. Early adopters frequently report maintaining yields while cutting freshwater withdrawals significantly.",
      p3: "Scaling these methods requires affordable maintenance and farmer training, ensuring innovation serves rural livelihoods rather than widening the gap between large estates and smallholders.",
      q: [
        ["Why is traditional flood irrigation inefficient?", "Much water evaporates unevenly before reaching roots", ["It requires expensive soil sensors everywhere", "It prevents sunlight from touching crops", "It drains groundwater too slowly"]],
        ["How does precision agriculture optimize water use?", "Using sensor and weather data to guide drip lines", ["Watering fields only once per year", "Ignoring local rainfall forecasts", "Flooding dry plots every evening"]],
        ["What is needed to scale precision methods fairly?", "Affordable maintenance and accessible training", ["Limiting data tools to wealthy estates", "Banning small farms from arid regions", "Replacing soil with plastic sheets"]]
      ]
    },
    {
      baslik: "Digital Archives and Fragile Memory",
      konu: "Tarih ve Teknoloji · İleri",
      tema: "Cultural Preservation & Archiving",
      kazanim: "Dijital koruma süreçlerinin uzun vadeli risklerini değerlendirir.",
      hedefKelimeler: ["obsolescence", "migrate", "integrity", "stewardship"],
      sure: "~5 dk okuma",
      p1: "Digitizing fragile manuscripts and oral histories promises broader public access than locked reading rooms ever achieved. Yet archivists caution that digital files are surprisingly perishable: formats vanish, storage drives degrade, and software ecosystems evolve past backward compatibility.",
      p2: "Long-term stewardship therefore demands continuous migration to open standards, redundant geographically separated backups, and detailed metadata verifying provenance and textual integrity.",
      p3: "Ironically, preserving cultural memory in the twenty-first century requires active, ongoing maintenance no less demanding than guarding paper against damp and fire.",
      q: [
        ["Why are digital archives considered perishable?", "Formats become obsolete and hardware degrades", ["Online files evaporate in cold weather", "Public access always destroys scans", "Manuscripts cannot be photographed"]],
        ["What strategy supports long-term digital preservation?", "Migrating to open standards with redundant backups", ["Saving one copy on a single USB drive", "Using proprietary software without updates", "Deleting metadata to reduce file size"]],
        ["What comparison does the final paragraph draw?", "Digital upkeep is as demanding as guarding paper", ["Paper requires no climate control at all", "Hard drives last forever untouched", "Cultural memory no longer needs stewards"]]
      ]
    },
    {
      baslik: "Linguistic Diversity as Cognitive Wealth",
      konu: "Eğitim ve Dil · İleri",
      tema: "Multilingualism & Identity",
      kazanim: "Çok dilliliğin bilişsel ve kültürel boyutlarını sentezler.",
      hedefKelimeler: ["endangered", "ecosystem", "perspective", "revitalize"],
      sure: "~5 dk okuma",
      p1: "Every language encodes a distinct architecture of metaphors, ecological observations, and historical memory. When an endangered tongue falls silent, humanity loses more than vocabulary; it forfeits an irreplaceable lens on how communities interpret landscape, kinship, and time.",
      p2: "Modern revitalization efforts increasingly pair elder storytellers with digital dictionaries and youth-led podcasts, demonstrating that heritage preservation thrives when languages remain alive in everyday conversation rather than confined to museum displays.",
      p3: "Viewing multilingualism as cognitive wealth rather than a barrier encourages curricula that honor local roots while equipping learners for global dialogue.",
      q: [
        ["What is lost when a language disappears?", "Unique cultural perspectives and local knowledge", ["Only a list of redundant synonyms", "International shipping regulations", "Modern scientific measuring units"]],
        ["What makes revitalization efforts effective?", "Keeping languages active in daily youth media", ["Locking audio tapes inside private vaults", "Translating only legal contracts", "Stopping elders from telling stories"]],
        ["How should curricula frame multilingualism?", "As cognitive wealth bridging local and global life", ["As a distraction from core subjects", "As useful solely for museum curators", "As incompatible with modern podcasts"]]
      ]
    },
    {
      baslik: "Rethinking Assessment Beyond Memorization",
      konu: "Eğitim Politikası · İleri",
      tema: "Formative Assessment & Mastery",
      kazanim: "Biçimlendirici değerlendirmenin öğrenmeye etkisini gerekçeleriyle açıklar.",
      hedefKelimeler: ["formative", "diagnostic", "feedback", "mastery"],
      sure: "~5 dk okuma",
      p1: "High-stakes exams that rely heavily on single-day recall often reward short-term cramming while revealing little about whether students can transfer knowledge to unfamiliar contexts. Critics argue that treating grades solely as final verdicts misses assessment's most powerful role.",
      p2: "Formative and diagnostic approaches shift the emphasis toward actionable feedback during the learning journey itself—identifying specific misconceptions early, allowing structured revision, and encouraging self-assessment tied to transparent criteria.",
      p3: "When evaluation serves as a compass rather than merely a scoreboard, learners take deeper ownership of mastery and become far more willing to tackle challenging tasks.",
      q: [
        ["What limitation do single-day recall exams share?", "They reward cramming over real-world transfer", ["They provide too much formative feedback", "They eliminate all grading deadlines", "They test only creative art projects"]],
        ["What distinguishes formative assessment?", "Early diagnostic feedback guiding revision", ["Withholding scores until graduation", "Ranking students without criteria", "Preventing learners from correcting errors"]],
        ["What metaphor describes evaluation in the final paragraph?", "A compass rather than just a scoreboard", ["A locked gate blocking new learners", "A mirror showing fixed talent only", "A stopwatch measuring typing speed"]]
      ]
    },
    {
      baslik: "Civil Disagreement in Digital Spaces",
      konu: "Dijital Yurttaşlık · İleri",
      tema: "Civic Dialogue & Media Ecology",
      kazanim: "Çevrimiçi tartışma kalitesini etkileyen yapısal unsurları inceler.",
      hedefKelimeler: ["polarization", "incentive", "nuance", "deliberation"],
      sure: "~5 dk okuma",
      p1: "Many online platforms optimize for rapid engagement, yet emotional outrage routinely spreads faster than measured deliberation. Over time, algorithmic feeds can amplify polarization by rewarding sharp slogans while burying nuanced qualifications.",
      p2: "Constructive digital spaces experiment with alternative incentives: highlighting well-evidenced replies, slowing down repost prompts during breaking news, and moderating around shared norms of respect rather than volume.",
      p3: "Healthy civic disagreement does not require unanimity; it requires enough structural patience for participants to engage the strongest version of an opposing view.",
      q: [
        ["Why do slogans often outperform nuanced replies online?", "Engagement algorithms favor rapid emotional reactions", ["Users cannot read more than two sentences", "Nuance violates international web standards", "Slow deliberation crashes browser tabs"]],
        ["Which design choice supports constructive dialogue?", "Slowing reposts and highlighting evidenced replies", ["Hiding all opposing viewpoints permanently", "Rewarding angry replies with badges", "Removing moderation norms entirely"]],
        ["What does healthy civic disagreement require?", "Engaging opposing views with patience and rigor", ["Forcing every participant into unanimity", "Avoiding complex public topics forever", "Posting louder comments more rapidly"]]
      ]
    },
    {
      baslik: "Biomimicry in Sustainable Architecture",
      konu: "Tasarım ve Doğa · İleri",
      tema: "Biomimicry & Green Engineering",
      kazanim: "Doğadan ilham alan mühendislik çözümlerinin mantığını açıklar.",
      hedefKelimeler: ["passive", "ventilation", "emulate", "efficiency"],
      sure: "~5 dk okuma",
      p1: "Long before air-conditioning units hummed inside glass skyscrapers, termite mounds in arid climates maintained remarkably stable interior temperatures through networks of vents that harnessed natural air currents.",
      p2: "Architects practicing biomimicry emulate such time-tested biological strategies rather than fighting local climates with brute mechanical force. Shaded facades, thermal-mass walls, and passive ventilation chimneys cut cooling demand drastically while improving indoor comfort.",
      p3: "Looking closely at ecosystems reminds designers that durability and energy efficiency often emerge from elegant alignment with physics rather than costly excess.",
      q: [
        ["How do termite mounds regulate internal temperature?", "Through vent networks using natural airflow", ["By generating electrical power underground", "By sealing every opening airtight", "By absorbing heat from glass panels"]],
        ["What characterizes biomimicry in architecture?", "Emulating biological strategies to fit local climate", ["Increasing reliance on brute air-conditioning", "Building identical glass towers everywhere", "Ignoring physics during structural planning"]],
        ["What lesson do ecosystems offer designers?", "Efficiency grows from aligning with natural physics", ["Expensive excess guarantees lasting comfort", "Natural airflow ruins indoor durability", "Modern structures cannot save energy"]]
      ]
    },
    {
      baslik: "The Quiet Architecture of Deep Work",
      konu: "Üretkenlik ve Odak · İleri",
      tema: "Attention Economy & Self-Regulation",
      kazanim: "Dikkat yönetimiyle ilgili bilişsel maliyetleri analiz eder.",
      hedefKelimeler: ["fragmented", "residue", "deliberate", "sustainable"],
      sure: "~5 dk okuma",
      p1: "Constant multitasking creates an illusion of high output, yet cognitive research reveals a stubborn switching cost: after glancing at a brief message, a trace of attention residue lingers on the previous task, eroding analytical clarity for minutes afterward.",
      p2: "Scheduling uninterrupted blocks for deliberate, demanding work protects both quality and calm. Batching routine messages into fixed windows lets learners finish complex writing or problem-solving far more accurately than fragmented half-hours scattered across the day.",
      p3: "In an economy saturated with competing alerts, protecting sustained focus becomes a quiet competitive advantage—and a cornerstone of sustainable learning.",
      q: [
        ["What is 'attention residue' as described in the text?", "Lingering focus left on an interrupted task", ["A software bug inside notification menus", "Extra energy gained from multitasking", "Memory loss caused by deep sleep"]],
        ["How can learners reduce fragmented effort?", "Batching messages and protecting focused blocks", ["Replying to every alert within two seconds", "Switching topics every five minutes", "Keeping multiple chat windows flashing"]],
        ["Why is sustained focus viewed as a competitive advantage?", "Alert-heavy environments make deep focus rare", ["Routine tasks never require concentration", "Multitasking always produces higher quality", "Complex writing needs zero analytical clarity"]]
      ]
    },
    {
      baslik: "Open Science and Citizen Observatories",
      konu: "Bilim ve Toplum · İleri",
      tema: "Participatory Research & Open Data",
      kazanim: "Vatandaş bilimi projelerinin bilimsel veri toplamaya katkısını değerlendirir.",
      hedefKelimeler: ["collaborative", "calibration", "phenology", "democratize"],
      sure: "~5 dk okuma",
      p1: "Tracking seasonal bird migrations or urban light pollution across entire continents exceeds what any single university laboratory can observe alone. Citizen science platforms invite trained volunteers—including high school classes—to upload timestamped photographs and standardized measurements.",
      p2: "Critics initially questioned data consistency, yet clear calibration protocols and automated cross-checks have enabled volunteer datasets to appear in leading peer-reviewed ecology journals.",
      p3: "Beyond expanding geographic reach, participatory research democratizes inquiry, transforming students from passive consumers of textbook facts into active contributors to shared knowledge.",
      q: [
        ["Why do laboratories partner with citizen volunteers?", "Continental-scale observations exceed one lab's capacity", ["Universities lack access to standard cameras", "Volunteers replace peer review entirely", "Textbooks forbid seasonal fieldwork"]],
        ["How do platforms address data consistency concerns?", "Through calibration protocols and automated cross-checks", ["By deleting half of all measurements", "By hiding volunteer data from journals", "By accepting guesses without timestamps"]],
        ["What educational shift does participatory research create?", "Students become active contributors to knowledge", ["Learners avoid scientific methodology", "Classrooms stop reading published studies", "Fieldwork replaces digital calibration"]]
      ]
    },
    {
      baslik: "The Economics of Repairability",
      konu: "Ekonomi ve Sürdürülebilirlik · İleri",
      tema: "Circular Economy & Right to Repair",
      kazanim: "Tüketim modellerinin çevresel ve ekonomik maliyetlerini karşılaştırır.",
      hedefKelimeler: ["modular", "obsolete", "diagnostic", "circular"],
      sure: "~5 dk okuma",
      p1: "Glued batteries and proprietary screws once turned minor component wear into an excuse to discard otherwise functional laptops and smartphones. Over the past decade, right-to-repair movements have pressured manufacturers to publish service manuals and standardize spare parts.",
      p2: "Advocates of a circular economy demonstrate that modular design extends device lifespans, lowers electronic waste streams, and nurtures skilled local repair technicians rather than concentrating profits in replacement sales.",
      p3: "True technological progress is increasingly measured not by how rapidly gadgets are replaced, but by how gracefully they can be maintained and upgraded.",
      q: [
        ["What design choice historically forced premature device disposal?", "Glued batteries and proprietary fasteners", ["Openly published service manuals", "Modular replacement components", "Standardized repair toolkits"]],
        ["Which benefit does modular design bring to communities?", "Lower e-waste and skilled local repair jobs", ["Faster replacement cycles every season", "Higher manufacturing scrap rates", "Elimination of spare parts inventories"]],
        ["How is genuine progress reframed in the conclusion?", "By durability, maintainability, and upgradability", ["By annual cosmetic case redesigns", "By sealing hardware against inspection", "By shortening warranty periods"]]
      ]
    },
    {
      baslik: "Translating Uncertainty for the Public",
      konu: "Bilim İletişimi · İleri",
      tema: "Risk Communication & Public Trust",
      kazanim: "Bilimsel belirsizliğin açık biçimde paylaşılmasının güvene etkisini analiz eder.",
      hedefKelimeler: ["probabilistic", "credibility", "transparent", "nuance"],
      sure: "~5 dk okuma",
      p1: "When emerging crises unfold, spokespeople often feel tempted to offer sweeping guarantees so audiences will not panic. Yet overconfident promises backfire severely whenever new evidence requires updating official guidance.",
      p2: "Research in science communication shows that expressing probabilistic ranges honestly—explaining what is well established, what remains uncertain, and what data could change conclusions—builds durable public credibility rather than eroding it.",
      p3: "Treating citizens as capable partners in navigating nuance strengthens institutional trust far more effectively than theatrical certainty.",
      q: [
        ["Why do sweeping overconfident guarantees often backfire?", "Updating guidance later damages perceived honesty", ["Audiences dislike clear explanations", "Evidence never changes during crises", "Probabilistic ranges erase all data"]],
        ["What approach builds durable credibility in communication?", "Clarifying both known facts and remaining uncertainty", ["Hiding margins of error from reports", "Repeating slogans regardless of new data", "Avoiding explanations of methodology"]],
        ["How does the author view citizens in public dialogue?", "As capable partners able to handle nuance", ["As passive listeners needing theatrics", "As uninterested in evidence quality", "As unable to understand uncertainty"]]
      ]
    }
  ];

  window.OKUMA_ILERI = KONULAR.map((k, idx) => {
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
      id: `i_${idx + 1}`,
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
