import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem2_sbc_6',
  code: 'SBC 6',
  semester: 2,
  title: 'Philosophizing Artificial Intelligence',
  guideWords: 'INTELLIGENCE — ALGORITHMS — DESIGN JUSTICE',
  orientation: {
    simpleOverview:
      'Artificial intelligence already writes emails, grades resumes, diagnoses scans, and steers cars—yet most of us treat it either like magic or like a glorified calculator. Philosophizing Artificial Intelligence strips away both hype and panic to look closely at what AI systems actually do under the hood, and how we should design them so humans flourish. In Unit 1, you step past sci-fi robots to explore how machine learning really finds patterns in giant datasets, why computers still trip over common sense, and how old debates like the Turing Test and Chinese Room illuminate modern AI. In Unit 2, we confront urgent ethical design questions: Who takes blame when an autonomous car crashes? How do hidden data biases punish vulnerable communities? And how can designers build fair, transparent tools instead of manipulative "dark patterns"?',
    simpleOverviewHi:
      'Artificial intelligence आज ईमेल लिख रही है, resumes छांट रही है, मेडिकल स्कैन पढ़ रही है और गाड़ियां चला रही है—लेकिन हम में से ज्यादातर लोग इसे या तो कोई जादू समझते हैं या फिर एक बड़ा कैलकुलेटर। Philosophizing Artificial Intelligence इस बढ़ा-चढ़ाकर की जाने वाली hype और घबराहट दोनों को हटाकर दिखाती है कि AI असल में अंदर से क्या करता है, और हमें इसे इंसान की भलाई के लिए कैसे बनाना चाहिए। Unit 1 में आप sci-fi रोबोट्स से आगे बढ़कर समझते हैं कि machine learning बड़े डेटा में पैटर्न कैसे ढूंढती है, कंप्यूटर आम समझ (common sense) में क्यों अटकते हैं, और Turing Test तथा Chinese Room जैसी पुरानी बहसें आज के AI को कैसे समझाती हैं। Unit 2 में हम जरूरी ethical सवाल उठाते हैं: अगर खुद चलने वाली कार टकरा जाए तो दोष किसका है? डेटा में छुपा भेदभाव कमजोर लोगों को कैसे नुकसान पहुंचाता है? और designers चालाक ’dark patterns’ के बजाय साफ-सुथरे, न्यायपूर्ण सिस्टम कैसे बनाएं?',
    whatIsIt:
      '**Philosophizing Artificial Intelligence (`DU SBC 6`, NEP 2025–26, 2 Credits)** interrogates both the **inner computational reality** of modern AI (`Mark Coeckelbergh 2020`, `Meredith Broussard 2018`, `Matt Carter 2007`, `Z. Song 2021`) and the **ethical–political design of human-machine interfaces** (`Cathy O’Neil 2016`, `Mark Coeckelbergh 2016`, `Sasha Costanza-Chock 2018`, `Joy Buolamwini & Timnit Gebru 2018`, `Friedman et al. 2002`, `Shannon Vallor 2024`, `Gray & Mildner 2023`, `Singh et al. 2023`). Rather than accepting sci-fi myths about conscious killer robots or blind Silicon Valley hype, SBC 6 asks what “intelligence” in machines actually computes—and how algorithmic systems reshape human responsibility, justice, empathy, and flourishing.',
    whyItMatters:
      'Every smartphone recommendation, policing score, credit approval, medical triage tool, and self-driving car embeds philosophical assumptions about mind, knowledge, and value. *(1)* Why does **Mark Coeckelbergh (2020)** warn against confusing narrow statistical optimization with conscious human understanding, and how do **GOFAI symbolic rules** differ from **Machine Learning (`Carter 2007; Broussard 2018`)**? *(2)* Why does **Meredith Broussard (2018)** coin **“technochauvinism”** to expose how mathematical models misunderstand complex social reality? *(3)* When a semi-autonomous car crashes (**Coeckelbergh 2016**) or predictive policing targets poor neighborhoods (**O’Neil 2016 Ch. 5**), who bears moral responsibility and how do **Weapon of Math Destruction (`WMD`)** feedback loops lock in inequality? *(4)* How can **Value Sensitive Design (`Friedman et al. 2002`)** and intersectional **Design Justice (`Costanza-Chock 2018`)** counter **Dark Patterns (`Gray & Mildner 2023`)**, intersectional facial-recognition gaps (**Buolamwini & Gebru 2018**), empathic deskilling (**Vallor 2024**), and fragile child-robot deployments in under-resourced communities (**Singh et al. 2023**)?',
    unitArc:
      '**Unit 1 (*Artificial Intelligence: Understanding What it Does and How*)** demystifies AI’s technical core: **Coeckelbergh’s (2020, pp. 63–82)** socio-technical account of narrow AI vs. human intelligence, **Carter’s (2007)** philosophical map from **GOFAI** and the **Turing Test / Chinese Room** to **Connectionism**, **Broussard’s (2018, pp. 87–121)** hands-on breakdown of **Supervised vs. Unsupervised Machine Learning** and **technochauvinism**, and **Z. Song’s (2021)** integration of philosophy and ML in facial emotion recognition. **Unit 2 (*Human-Machine Interface: Designing Systems for Human Flourishing*)** shifts from *how AI works* to *what AI does to moral agency and society*: **Coeckelbergh (2016)** on **moral phenomenology** and responsibility gaps in self-driving cars, **O’Neil (2016, Ch. 5)** on **WMDs** in criminal justice, **Buolamwini & Gebru (2018)** on intersectional bias, **Vallor (2024, pp. 133–160)** on AI mirrors and empathy, **Gray & Mildner (2023)** on manipulative dark patterns, **Singh et al. (2023)** on child-robot ethics, and the constructive frameworks of **Value Sensitive Design (`Friedman et al. 2002`)** and **Design Justice (`Costanza-Chock 2018`)**.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Demystifying AI, ML Paradigms & Algorithmic Harm',
        competency:
          'Distinguish **Narrow/Weak AI** from **Strong AI/AGI** (`Coeckelbergh 2020`), separate **Supervised vs. Unsupervised Machine Learning** (`Broussard 2018`), and name the three hallmarks of **Weapons of Math Destruction** (`Opacity, Scale, Damage` — `O’Neil 2016 Ch. 5`).',
        diagnosticCheck:
          'Why does an email spam filter trained on human-tagged messages exemplify **Supervised Learning**, whereas grouping shoppers by purchasing patterns without prior labels exemplifies **Unsupervised Learning**?',
      },
      {
        tier: 'Intermediate',
        focus: 'Philosophy of Mind, Moral Phenomenology & VSD',
        competency:
          'Contrast **GOFAI symbolic rules** with **Connectionist neural nets**, apply **Searle’s Chinese Room** (`Carter 2007`), explain **Coeckelbergh’s (2016)** shift from abstract blame to **moral phenomenology** in self-driving cars, and outline **Friedman, Kahn & Borning’s (2002)** tripartite **Value Sensitive Design** (`Conceptual, Empirical, Technical`).',
        diagnosticCheck:
          'Why does **Buolamwini & Gebru’s (2018) *Gender Shades*** audit show that aggregate “95% accuracy” metrics still conceal devastating **intersectional failure** on darker-skinned women?',
      },
      {
        tier: 'Advanced',
        focus: 'Technochauvinism, Design Justice & Moral Deskilling',
        competency:
          'Critique **technochauvinism** (`Broussard 2018`), evaluate **Z. Song’s (2021)** philosophical–ML emotion model, compare **Value Sensitive Design** against **Costanza-Chock’s (2018) intersectional Design Justice**, and diagnose **Shannon Vallor’s (2024)** warning against empathic atrophy in **The AI Mirror**.',
        diagnosticCheck:
          'How does **Design Justice (`Costanza-Chock 2018`)** push beyond **Value Sensitive Design (`Friedman et al. 2002`)** regarding *who holds power* inside the design room?',
      },
      {
        tier: 'Expert',
        focus: 'Interface Ontologies, Global Equity & Formal Critiques',
        competency:
          'Analyze **Gray & Mildner’s (2023) Ontology of Dark Patterns** alongside **Singh et al.’s (2023)** ethics of **child-robot interactions in under-resourced communities**, and reconstruct formal critiques proving why **statistical correlation ≠ semantic understanding** and **automated proxy loops ≠ neutral justice**.',
        diagnosticCheck:
          'Why do **O’Neil’s predictive policing loops** and **Gray & Mildner’s dark patterns** both demonstrate that “math” and “UI defaults” are never value-neutral?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: ARTIFICIAL INTELLIGENCE: UNDERSTANDING WHAT IT DOES AND HOW
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Artificial Intelligence: Understanding What it Does and How',
      whatThisUnitCovers:
        'Examines what “intelligence” means in AI versus human consciousness (`Mark Coeckelbergh 2020`, *AI Ethics*, “The Technology”, pp. 63–82), compares **GOFAI symbolic AI**, **Connectionism**, the **Turing Test**, and **Searle’s Chinese Room** (`Matt Carter 2007`), unpacks **Supervised vs. Unsupervised Machine Learning** and **technochauvinism** (`Meredith Broussard 2018`, pp. 87–121), and investigates philosophical–ML integration in emotion recognition (`Z. Song 2021`).',
      simpleIntro:
        'Everyone calls today’s apps "smart," yet a facial-recognition program that beats humans on a test set can suddenly mistake a turtle for a rifle if a few pixels change. How can a system be brilliant and clueless at once? This unit pulls back the curtain on what AI really is: contrasting old hand-coded rule systems (GOFAI) with modern data-hungry machine learning, testing whether mimicking conversation counts as real thinking (Turing Test and Chinese Room), and noticing where "technochauvinism"—blind faith that math solves every human problem—breaks down.',
      simpleIntroHi:
        'आज हर कोई फोन के apps को ’smart’ कहता है, लेकिन जो चेहरा पहचानने वाला सॉफ्टवेयर टेस्ट में इंसानों को हरा देता है, वही कुछ पिक्सल बदलने पर किसी कछुए को बंदूक समझ बैठता है! कोई सिस्टम एक साथ इतना होशियार और इतना नासमझ कैसे हो सकता है? यह unit AI के असली कामकाज से पर्दा उठाती है: पुराने हाथ से लिखे नियम वाले सिस्टम (GOFAI) और आज के डेटा-आधारित machine learning की तुलना करती है, जांचती है कि बातचीत की नकल करना असली सोच है या नहीं (Turing Test और Chinese Room), और दिखाती है कि ’technochauvinism’—यानी यह अंधविश्वास कि गणित हर मानवीय समस्या सुलझा देगा—कहां फेल हो जाता है।',
      readingGuides: [
        {
          citation: 'Coeckelbergh (2020), AI Ethics (Ch. "The Technology", pp. 63–82)',
          simpleTakeaway:
            'Before debating robot overlords, we need to know what real AI today actually is. Coeckelbergh gently clears the fog: current systems are "narrow AI"—great at spotting patterns in huge piles of data, not conscious beings plotting world domination. Yet because these tools sit inside phones, hospitals, and cars, they reshape human habits and relationships.',
          deepInsight:
            'Coeckelbergh demystifies contemporary machine learning and neural architectures, distinguishing narrow statistical optimization from mythical Artificial General Intelligence (AGI). Emphasizing embodied, socio-technical entanglement, he argues that AI agency is inherently relational—emerging through human-machine practices rather than residing inside isolated silicon minds.',
          simpleTakeawayHi:
            'रोबोट्स के दुनिया पर कब्जा करने की बहस से पहले हमें जानना होगा कि आज का असली AI क्या है। Coeckelbergh साफ शब्दों में धुंध हटाते हैं: आज के सिस्टम ’narrow AI’ हैं—जो डेटा के पहाड़ों में पैटर्न खोजने में माहिर हैं, न कि दुनिया पर राज करने की साजिश रचने वाले चेतन जीव। फिर भी, क्योंकि ये फोन, अस्पताल और कारों में बसे हैं, इसलिए ये हमारी आदतों और रिश्तों को बदलते हैं।',
          deepInsightHi:
            'Coeckelbergh (2020, pp. 63–82) आधुनिक machine learning और neural architectures से भ्रम हटाकर narrow statistical optimization को काल्पनिक Artificial General Intelligence (AGI) से अलग करते हैं। वे embodied और socio-technical जुड़ाव पर जोर देते हुए बताते हैं कि AI की agency अकेले सिलिकॉन दिमाग में नहीं, बल्कि इंसान-मशीन के साझा व्यवहार से बनती है।',
        },
        {
          citation: 'Broussard (2018), Artificial Unintelligence (Ch. "Machine Learning: The DL on ML", pp. 87–121)',
          simpleTakeaway:
            'Computers are phenomenal rule-followers, not mind-readers. Broussard walks cleanly through how machine learning actually works—feeding algorithms labeled examples so they guess mathematical boundaries—and exposes "technochauvinism," the mistaken belief that computational math is always wiser than human judgment. When training data reflects messy human bias, software simply scales mistakes faster.',
          deepInsight:
            'Broussard demystifies supervised and unsupervised ML pipelines—training-test splits, feature selection, and optimization limits—to critique "technochauvinism." Demonstrating how mathematical formalization strips away social context and naturalizes flawed historical proxies, she distinguishes narrow computational prediction from genuine world-understanding.',
          simpleTakeawayHi:
            'कंप्यूटर नियम मानने में लाजवाब हैं, मन पढ़ने में नहीं। Broussard सरल ढंग से बताती हैं कि machine learning असल में कैसे काम करती है—एल्गोरिदम को ढेर सारे उदाहरण देकर गणितीय सीमाएं सिखाना—और ’technochauvinism’ की पोल खोलती हैं, यानी यह गलतफहमी कि कंप्यूटर का गणित हमेशा इंसान की समझ से बेहतर होता है। अगर पुराने डेटा में भेदभाव हो, तो सॉफ्टवेयर उन गलतियों को और तेजी से फैला देता है।',
          deepInsightHi:
            'Broussard (2018, pp. 87–121) supervised और unsupervised ML की प्रक्रियाओं—training-test splits, feature selection और optimization की सीमाओं—को खोलकर ’technochauvinism’ की आलोचना करती हैं। वे दिखाती हैं कि गणितीय ढांचा सामाजिक संदर्भ को मिटाकर अधूरे ऐतिहासिक डेटा को प्राकृतिक सच बना देता है, इसलिए सांख्यिकीय भविष्यवाणी दुनिया को सच में समझने के बराबर नहीं है।',
        },
        {
          citation: 'Carter (2007), Minds and Computers: An Introduction to the Philosophy of AI',
          simpleTakeaway:
            'Suppose a person locked inside a room passes back fluent Chinese replies purely by matching symbols in a thick rulebook, without knowing a word of Chinese. Searle’s famous Chinese Room thought experiment asks: is that "understanding," or just clever shuffling? Carter introduces these classic puzzles comparing human minds, rule-based programs, and brain-like neural networks.',
          deepInsight:
            'Carter maps the foundational philosophy of AI across Good Old-Fashioned AI (GOFAI symbolic manipulation) and connectionist neural networks. By unpacking Alan Turing’s imitation game alongside John Searle’s Chinese Room and the frame problem, he clarifies the divide between syntactic computation and semantic intentionality.',
          simpleTakeawayHi:
            'मान लीजिए एक कमरा बंद है और अंदर बैठा व्यक्ति एक मोटी नियम-पुस्तिका देखकर बाहर से आने वाले चीनी अक्षरों का बिल्कुल सही जवाब लौटा देता है, जबकि उसे चीनी का एक शब्द भी नहीं आता। Searle का मशहूर Chinese Room प्रयोग पूछता है: क्या यह ’समझना’ है, या सिर्फ चालाकी से चिन्हों की अदला-बदली? Carter ऐसे ही क्लासिक सवालों से मानव मन, नियम-आधारित प्रोग्राम और neural networks की तुलना करते हैं।',
          deepInsightHi:
            'Carter (2007) AI दर्शन की बुनियाद को GOFAI (प्रतीकात्मक नियम हेरफेर) और connectionist neural networks के बीच रखते हैं। Alan Turing के imitation game, John Searle के Chinese Room और frame problem की जांच करते हुए वे syntactic computation और semantic intentionality के बीच की गहरी खाई को स्पष्ट करते हैं।',
        },
        {
          citation: 'Song (2021), "Facial Expression Emotion Recognition Model Integrating Philosophy & ML"',
          simpleTakeaway:
            'Can a camera tell how you feel just by measuring the curve of your mouth? People smile out of joy, politeness, embarrassment, or stress! Song blends philosophical insights about emotion with machine-learning engineering, showing why software reads faces better when it models human context and meaning rather than blindly matching static snapshots.',
          deepInsight:
            'Song bridges philosophy of emotion and affective computing, arguing that naive facial-expression classifiers flatten rich, context-sensitive intentional states into rigid geometric taxonomies. Integrating philosophical theories of expressive ambiguity into machine-learning architecture improves classification robustness and highlights limits of purely behaviorist emotion decoding.',
          simpleTakeawayHi:
            'क्या कोई कैमरा सिर्फ आपके होंठों का घुमाव नापकर बता सकता है कि आप कैसा महसूस कर रहे हैं? लोग खुशी, शिष्टाचार, शर्मिंदगी या तनाव—सब में मुस्कुराते हैं! Song भावनाओं के दर्शन (philosophy of emotion) को machine learning के साथ जोड़ती हैं और दिखाती हैं कि बिना संदर्भ को समझे सिर्फ तस्वीरों का मिलान करने की बजाय मानव संदर्भ समझने से सॉफ्टवेयर चेहरे बेहतर पढ़ता है।',
          deepInsightHi:
            'Song (2021) philosophy of emotion और affective computing को जोड़ते हुए तर्क देती हैं कि साधारण facial-expression classifiers जटिल और संदर्भ-आधारित मानसिक अवस्थाओं को सख्त ज्यामितीय खांचों में छोटा कर देते हैं। अभिव्यक्ति की अस्पष्टता से जुड़े दार्शनिक सिद्धांतों को ML में शामिल करने से मॉडल बेहतर होता है और कोरे behaviorist तरीकों की सीमा भी दिखती है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Coeckelbergh (2020, “The Technology”, pp. 63–82): Narrow AI, Embodiment & Relational Agency',
          tier: 'Basic',
          simpleBasicsHi:
            'एक शतरंज के ग्रैंडमास्टर और Stockfish जैसे कंप्यूटर इंजन के बीच फर्क सोचिए। इंसान खेलते समय घबराहट महसूस करता है, पुराने टूर्नामेंट याद करता है और शारीरिक थकान झेलता है, जबकि सॉफ्टवेयर सिर्फ करोड़ों चालों का हिसाब लगाता है। Mark Coeckelbergh (2020) कहते हैं कि आज का असली AI कोई जाग्रत रोबोट (Strong AI / AGI) नहीं है, बल्कि एक खास काम करने वाला Narrow AI है जो हमारे समाज के ढांचे से जुड़कर काम करता है।',
          simpleDeepHi:
            'Coeckelbergh (2020, pp. 63–82) स्पष्ट करते हैं कि तैनात किया गया AI केवल सीमित कामों में statistical optimization करता है और उसमें सामान्य मानवीय समझ (common sense) नहीं होती। क्योंकि मानवीय बुद्धिमत्ता embodied (शरीर से जुड़ी) और relational होती है, इसलिए हमें sci-fi के काल्पनिक खतरों में भटकने के बजाय इंसान-तकनीक के इस साझा socio-technical तंत्र की असली जिम्मेदारी समझनी चाहिए।',
          layer1_whatIsIt:
            'In *AI Ethics* (Chapter 5, “The Technology”, pp. 63–82), philosopher **Mark Coeckelbergh** strips away science-fiction fantasies of self-aware humanoid machines (**Artificial General Intelligence / Strong AI**) to show what real-world AI actually is: **narrow, data-hungry, task-specific computational systems** embedded inside human institutions, sensors, physical hardware, and social practices (**socio-technical systems**).',
          layer2_whyItMattersAndAnalogy:
            'Think of a chess grandmaster’s brain versus a specialized chess engine like Stockfish. The human player experiences nervousness, remembers past tournaments, feels bodily fatigue, and cares about a wider life—whereas the software searches millions of board states per second without knowing what a wooden knight feels like or why winning matters! **Coeckelbergh (2020)** explains that projecting human consciousness, emotions, or moral inner life onto statistical software (**anthropomorphism**) blinds citizens and policymakers to the real ethical stakes of today’s **Narrow AI** (`credit scoring, facial detection, medical triage, recommendation feeds`).',
          layer3_deepMechanism:
            'Trace Coeckelbergh’s core conceptual distinctions (`pp. 63–82`):\n**(1) Weak/Narrow AI vs. Strong AI/AGI:** Real deployed AI performs bounded tasks (`image classification, translation, chess`) using statistical or rule-based optimization, lacking general cross-domain common sense, self-awareness, or phenomenological experience.\n**(2) From Brain-in-a-Vat Metaphors to Embodied Human Intelligence:** Drawing on philosophy of technology and phenomenology, Coeckelbergh emphasizes that genuine human intelligence is **embodied, situated, social, and linguistic**—not disembodied calculation.\n**(3) Socio-Technical Systems View:** AI never floats as pure code in a vacuum; it relies on physical servers, energy grids, labeled human datasets, human engineers, and organizational workflows. Saying “the algorithm decided” hides the human–institutional network behind it.',
          layer4_dialecticalObjections:
            'Techno-optimists argue that scaling multi-modal foundation models and robotics could eventually bridge the gap between narrow task competence and flexible general intelligence (**AGI**). **Coeckelbergh (2020)** replies that even vastly scaled statistical predictors remain fundamentally different from **lived, vulnerable, bodily moral beings**—and focusing on speculative sci-fi superintelligence distracts us from urgent present-day harms (`bias, opacity, surveillance, power concentration`).',
          layer5_expertFrontierAndTrap:
            '**Exam Precision Trap (`Coeckelbergh 2020`):** Never reduce Coeckelbergh’s chapter to “AI is stupid and harmless.” His point is **double-edged**: *intellectually*, current AI lacks genuine human consciousness or general understanding; *socially*, precisely because narrow statistical systems operate at massive institutional scale, they wield enormous power that demands urgent ethical scrutiny!',
          primarySource: 'Mark Coeckelbergh (2020), “The Technology” in AI Ethics, pp. 63–82, MIT Press',
          recallAnchor: '**Coeckelbergh (2020, pp. 63–82):** Deployed AI is **Narrow/Weak socio-technical computation**, not conscious AGI; human intelligence is **embodied and relational**, so avoid anthropomorphic sci-fi distractions.',
        },
        {
          id: 'u1_c2',
          name: 'Matt Carter (2007, Minds and Computers): GOFAI vs. Connectionism, Turing Test & Chinese Room',
          tier: 'Intermediate',
          simpleBasicsHi:
            'किसी बच्चे को बिल्ली पहचानना सिखाने के दो रास्ते हैं: पहला, एक सख्त checklist लिख देना (’मूंछें हों, नुकीले कान हों, म्याऊं बोले’)—जो धुंधली फोटो या मुड़े कान वाली बिल्ली देखते ही फेल हो जाती है (GOFAI)। दूसरा, 10,000 अलग-अलग तस्वीरें दिखाना ताकि वह खुद पैटर्न पकड़ ले (Connectionism / Neural Networks)। Matt Carter (2007) इसी के साथ Turing Test और Searle के Chinese Room की बहस समझाते हैं।',
          simpleDeepHi:
            'Carter (2007) चार स्तंभों को साफ रखते हैं: GOFAI Newell और Simon के Physical Symbol System Hypothesis पर चलता है; Connectionism मस्तिष्क जैसे weighted neural nets से सीखता है; Turing Test बाहरी बातचीत से बुद्धिमत्ता आंकता है; जबकि John Searle का Chinese Room दिखाता है कि सिर्फ नियमों से प्रतीक सजाना (syntax) असली अर्थ समझने (semantics) के बराबर नहीं होता।',
          layer1_whatIsIt:
            'In *Minds and Computers: An Introduction to the Philosophy of Artificial Intelligence* (2007), **Matt Carter** traces the two great paradigms of AI—**GOFAI** (*Good Old-Fashioned AI*, manipulating explicit symbolic rules like `IF fever AND cough THEN flu`) and **Connectionism** (brain-inspired **artificial neural networks** learning weighted statistical associations across interconnected nodes)—alongside two classic philosophical tests of machine mind: **Alan Turing’s Imitation Game (`Turing Test`)** and **John Searle’s Chinese Room Argument**.',
          layer2_whyItMattersAndAnalogy:
            'Imagine two ways to teach a student to recognize a cat: the **GOFAI** teacher writes an explicit checklist (`"has whiskers AND pointy ears AND meows"`), which shatters the moment a blurry photo or fold-eared cat appears! The **Connectionist** teacher shows 100,000 labeled photos while nudging tiny numerical dials (**weights**) until a neural network spots statistical pixel patterns reliably. Yet now ask **Searle’s** question: if a non-Chinese speaker locked inside a room follows a giant English rulebook matching squiggles to squiggles so convincingly that outsiders think they are chatting fluently in Mandarin, does the person *understand* Chinese? Obviously not—**flawless external behavior (`Turing Test`) does not guarantee internal semantic understanding!**',
          layer3_deepMechanism:
            'Map Carter’s (`2007`) four philosophical pillars cleanly:\n**(1) GOFAI (`Symbolic AI`):** Grounded in Newell & Simon’s **Physical Symbol System Hypothesis**—intelligence as formal rule-governed symbol manipulation (`logic, expert systems, decision trees`). Excels at transparent logic and chess, yet struggles with messy perceptual ambiguity (*Frame Problem / brittle rules*).\n**(2) Connectionism (`Neural Networks`):** Inspired loosely by biological synapses; knowledge lives distributed across **connection weights** tuned via error-correction (`backpropagation`). Excels at noisy pattern recognition (`vision, speech`), yet operates as an opaque **black box**.\n**(3) The Turing Test (`Behavioral Criterion`):** If an interrogator cannot reliably distinguish machine text responses from human responses, Turing argued we should attribute intelligence functionally.\n**(4) Searle’s Chinese Room (`Syntax ≠ Semantics`):** Purely formal symbol manipulation (**syntax**) is insufficient for intentional meaning or conscious comprehension (**semantics**)—drawing the sharp line between **Weak AI** (`useful cognitive simulation`) and **Strong AI** (`literal mind`).',
          layer4_dialecticalObjections:
            'Defenders of the **Systems Reply** (`and functionalists in Carter 2007`) counter Searle: while the *man alone* does not understand Chinese, the **entire Room-plus-Rulebook system** understands! Searle responds with the **Internalization Reply**: even if the man memorizes the entire rulebook inside his own head, he still merely shuffles meaningless symbols without knowing what “hamburger” or “happiness” refers to in the world.',
          layer5_expertFrontierAndTrap:
            '**GOFAI vs. Connectionism Trap:** Do NOT assume Connectionism automatically solves Searle’s Chinese Room! Although neural networks replace rigid `IF–THEN` symbolic rules with continuous real-valued weights (`vectors and matrices`), they still compute mathematical functions without grounded conscious intentionality (`semantics`), leaving the **Strong vs. Weak AI** gap intact.',
          primarySource: 'Matt Carter (2007), Minds and Computers: An Introduction to the Philosophy of Artificial Intelligence, Edinburgh UP',
          recallAnchor: '**Carter (2007):** **GOFAI** = explicit symbolic rules; **Connectionism** = weighted neural nets; **Turing Test** checks outward behavior, while **Searle’s Chinese Room** proves **syntax ≠ semantics**.',
        },
        {
          id: 'u1_c3',
          name: 'Meredith Broussard (2018, pp. 87–121): Machine Learning Mechanics & Critique of Technochauvinism',
          tier: 'Advanced',
          simpleBasicsHi:
            'Meredith Broussard (2018) Titanic के यात्रियों के डेटा का मजेदार उदाहरण देती हैं: अगर आप मशीन को पुराने यात्रियों की क्लास, उम्र और लिंग बताकर ’बचे या मरे’ के साथ सिखाएं, तो सॉफ्टवेयर सिर्फ गणित से अंदाजा लगा लेगा कि अमीर महिलाओं के बचने की संभावना ज्यादा थी। Machine Learning कोई चमत्कारी सूझबूझ नहीं, बल्कि पुराने डेटा पर चलने वाला गणित है—और इस गणित को इंसान से श्रेष्ठ मान लेना ’technochauvinism’ है।',
          simpleDeepHi:
            'Broussard (2018, pp. 87–121) Supervised Learning (labeled input-output से भविष्यवाणी, जैसे Titanic डेटा) और Unsupervised Learning (बिना लेबल के समूह बनाना) की असली प्रक्रिया खोलती हैं। वे दिखाती हैं कि चूंकि डेटा हमेशा अतीत के अधूरे या पक्षपाती इतिहास से आता है, इसलिए गणितीय मॉडल को सामाजिक विवेक मान लेना (technochauvinism) पुरानी असमानताओं को और पक्का कर देता है।',
          layer1_whatIsIt:
            'In Chapter 7 (**“Machine Learning: The DL on ML”**, pp. 87–121) of *Artificial Unintelligence: How Computers Misunderstand the World* (2018), data journalist and computer scientist **Meredith Broussard** demystifies **Machine Learning (`ML`)** as mundane **applied mathematical optimization over historical training data**—not magic intuition—and coins **“technochauvinism”** for the dangerous delusion that computational or algorithmic fixes are always superior to human or social solutions.',
          layer2_whyItMattersAndAnalogy:
            'Broussard illustrates Machine Learning using the famous **Titanic passenger dataset**: feed an ML classifier historical records (`ticket class, age, sex, fare`) labeled `Survived` or `Died`, and the algorithm discovers statistical correlations (`first-class women survived far more often than third-class men`) to predict survival on unseen passengers. Notice the philosophical punchline: the algorithm understands **zero** about icebergs, human courage, maritime law, or grief! It merely fits statistical decision boundaries to past data. Treating that statistical curve-fitter as a wise oracle—say, expecting an algorithm to “solve” poverty or school quality while ignoring structural funding—is **technochauvinism**.',
          layer3_deepMechanism:
            'Master Broussard’s (`2018, pp. 87–121`) four operational truths of ML:\n**(1) Supervised Learning:** Trains on **labeled input–output pairs** (`x → y`, e.g., spam vs. ham emails, Titanic survival labels, credit default history) to predict labels on new inputs via regression or classification.\n**(2) Unsupervised Learning:** Searches **unlabeled datasets** for hidden clusters, latent dimensions, or anomalies (`customer market segmentation, topic clustering`) without pre-assigned answer keys.\n**(3) Deep Learning (`DL`):** Multi-layered neural networks stacking non-linear transformations to extract hierarchical features automatically (`pixels → edges → faces`), requiring immense compute and massive datasets.\n**(4) Inherent Failure Modes & Technochauvinism:** Because ML models can only generalize patterns *present in their training distribution*, they suffer **overfitting** (memorizing noise), **data bias** (reproducing historical inequality baked into past records), and **brittleness** when real life diverges from historical inputs.',
          layer4_dialecticalObjections:
            'Data-science enthusiasts respond that properly regularized ensembles, cross-validation, and larger datasets dramatically reduce overfitting and beat human bias in repeatable domains (`radiology screening, fraud detection`). **Broussard (2018)** concedes ML excels at narrow pattern detection within clean mathematical boundaries—yet insists that complex open-ended social problems (`education, justice, democracy`) resist reduction to historical correlations and require human deliberation rather than computational solutionism.',
          layer5_expertFrontierAndTrap:
            '**Broussard Exam Trap (`ML ≠ Human Learning`):** Students often equate “Machine Learning” with child-like conceptual curiosity. **Broussard (pp. 87–121)** emphasizes that “learning” in ML is a misleading metaphor: it means **optimizing mathematical parameters (`weights`) to minimize loss on historical training data**—never grasping causal meaning or moral context!',
          primarySource: 'Meredith Broussard (2018), “Machine Learning: The DL on ML” in Artificial Unintelligence, pp. 87–121, MIT Press',
          recallAnchor: '**Broussard (2018, pp. 87–121):** **Supervised** = labeled predictions (`Titanic`); **Unsupervised** = unlabeled clustering; **Technochauvinism** = mistaking statistical optimization for social wisdom.',
        },
        {
          id: 'u1_c4',
          name: 'Z. Song (2021): Integrating Philosophy and Machine Learning in Facial Emotion Recognition',
          tier: 'Expert',
          simpleBasicsHi:
            'मान लीजिए एक video-interview AI किसी महिला उम्मीदवार को इसलिए खारिज कर दे क्योंकि उसकी सिकुड़ी हुई भौंहों को कंप्यूटर ने ’गुस्सा’ समझ लिया—जबकि वह असल में ध्यान लगाकर सोच रही थी या दर्द दबा रही थी! Z. Song (2021) दिखाती हैं कि चेहरा देखकर भावना पहचानने वाले आम ML सिस्टम अक्सर इस बारीकी को चूक जाते हैं, और दर्शन की मदद से इन्हें ज्यादा संवेदनशील बनाया जा सकता है।',
          simpleDeepHi:
            'Song (2021) पारंपरिक चेहरे के landmark वाले ML मॉडल को भावनाओं के दार्शनिक सिद्धांतों से जोड़ती हैं ताकि संदर्भ (context), शरीर और भावनात्मक अस्पष्टता को समझा जा सके। लेकिन इसके बावजूद एक बड़ी दार्शनिक सीमा बनी रहती है: किसी चेहरे से भावना का सांख्यिकीय अनुमान लगाना (emotion recognition) खुद उस भावना को भीतर से महसूस करने (phenomenal consciousness) जैसा नहीं है।',
          layer1_whatIsIt:
            'In *“Facial expression emotion recognition model integrating philosophy and machine learning theory”* (*Frontiers in Psychology*, 2021), **Z. Song** explores how **computational affective systems** can move beyond naive pixel-classification by pairing **machine learning feature extraction** with **philosophical theories of emotion, embodiment, and intentionality**—exposing both the technical promise and deep philosophical limits of teaching machines to “read” human feelings.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a video-interview AI rejects a job candidate because a facial-recognition classifier labels her furrowed brow “anger” or “hostility”—when in reality she is deeply concentrated or suppressing chronic physical pain! Standard ML facial emotion detectors treat faces like barcode stickers (`upturned mouth = happy`, `furrowed brow = angry`), collapsing rich inner emotional life into rigid surface geometry. **Song (2021)** shows why bridging philosophy of mind/emotion with machine learning architecture matters: human emotion is **context-bound, culturally mediated, bodily, and intentional** (*about* something in the world), not a context-free geometric template.',
          layer3_deepMechanism:
            'Unpack the conceptual–technical bridge highlighted by **Song (2021)** in dialogue with Unit 1:\n**(1) Standard ML Emotion Pipeline:** Captures facial landmarks and texture vectors (`convolutional / statistical models`) trained on pre-labeled emotion corpora (`e.g., discrete basic-emotion categories like joy, anger, sadness`).\n**(2) Philosophical Critique of Pure Behaviorist Mapping:** Treating observable facial contractions as one-to-one proofs of inner feeling commits a naive **behaviorist reduction**, ignoring cognitive appraisal, cultural display rules, and micro-contextual meaning.\n**(3) Integrative Model Design (`Song 2021`):** Combining structured machine-learning classifiers with **philosophical analysis of emotion** (`distinguishing surface expression, bodily state, and cognitive-situational appraisal`) seeks to improve robustness and interpretability—while reminding engineers that **detecting an emotional correlate statistically ≠ feeling or phenomenally understanding that emotion** (`linking directly to Coeckelbergh 2020 & Carter 2007`)!',
          layer4_dialecticalObjections:
            'Affective-computing proponents argue that even without genuine consciousness, multi-modal emotion classifiers (`fusing facial expression, voice prosody, and context`) serve useful assistive roles in human–computer interaction and healthcare. Critics (`joining Broussard 2018 & Coeckelbergh 2020`) counter that commercial emotion AI easily lapses into pseudoscientific surveillance if systems claim deterministic access to inner mental states across diverse cultures.',
          layer5_expertFrontierAndTrap:
            '**Philosophical Frontier (`Song 2021` vs. Naive Affective AI):** Never confuse **correlational emotion classification** (`predicting label “sad” from eyebrow geometry`) with **phenomenal empathy or cognitive appraisal**. Even an improved philosophically informed ML architecture (`Song 2021`) models *patterns of expression*, never first-person lived *qualia*.',
          primarySource: 'Z. Song (2021), “Facial expression emotion recognition model integrating philosophy and machine learning theory”, Frontiers in Psychology, 12, 759485',
          recallAnchor: '**Song (2021):** Integrating philosophy with ML corrects naive pixel-behaviorism by modeling context and emotion theory—yet statistical **emotion recognition ≠ lived phenomenal feeling**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Why Statistical Machine Learning Lacks Semantic Understanding',
          proponent: 'Mark Coeckelbergh (2020), Matt Carter (2007), & Meredith Broussard (2018)',
          sourceWork: 'AI Ethics (pp. 63–82); Minds and Computers; Artificial Unintelligence (pp. 87–121)',
          premises: [
            'P1 (Computational Mechanism): Whether operating via explicit symbolic rules (`GOFAI`) or statistical parameter tuning over historical datasets (`Machine Learning / Connectionism`), current AI computes mathematical transformations over formal representations (`syntax / numerical vectors`).',
            'P2 (Chinese Room & World-Grounding Condition): Genuine human intelligence and understanding require grounded **semantics**, embodied situatedness in a lived world, and intentional awareness of what symbols or patterns mean (`Carter 2007; Coeckelbergh 2020`).',
            'P3 (Non-Entailment): Optimizing formal symbol strings or minimizing prediction error on labeled/unlabeled data does not generate conscious awareness or semantic world-understanding (`syntax ⊬ semantics; statistical correlation ≠ causal comprehension`).',
          ],
          bridgeRule:
            'If a computational system operates exclusively through formal syntax and historical statistical optimization without embodied intentional grounding, high behavioral accuracy cannot establish conscious understanding.',
          conclusion:
            'Therefore, contemporary Narrow AI and Machine Learning systems simulate intelligent outputs without possessing human-like understanding or consciousness (`Weak AI ≠ Strong AI`).',
          classicObjection:
            'Strict behavioral functionalists (`Turing-test defenders & Systems Reply proponents`) argue that if a system displays indistinguishable linguistic and problem-solving competence across domains, denying it “intelligence” reflects arbitrary biological prejudice.',
          counterReply:
            'Coeckelbergh (2020) and Broussard (2018) reply that recognizing real computational competence does not require pretending software has inner consciousness; confusing narrow optimization with general understanding invites reckless over-trust in brittle systems.',
          simpleSummaryHi:
            'तर्क यह है कि चाहे AI पुराने नियमों (`GOFAI`) पर चले या बड़े डेटा पर आंकड़ों की ट्यूनिंग (`Machine Learning`) करे, वह सिर्फ औपचारिक संकेतों (`syntax`) को मिलाता है; जबकि इंसानी समझ के लिए दुनिया से जुड़ा वास्तविक अर्थ (`semantics`), शरीर का अनुभव और चेतना जरूरी है—इसलिए व्यवहार में स्मार्ट दिखने पर भी `Weak AI ≠ Strong AI`। जब `Turing Test` के समर्थक कहते हैं कि अगर मशीन बाहर से बिल्कुल इंसान जैसा व्यवहार करे तो उसे समझदार मान लेना चाहिए, तो Coeckelbergh (2020) और Broussard (2018) जवाब देते हैं कि मशीन की उपयोगिता मानने का मतलब यह नहीं कि हम उसमें असली चेतना होने का झूठा भ्रम पाल लें।',
        },
        {
          id: 'u1_a2',
          title: 'Broussard’s Anti-Technochauvinist Argument Against Algorithmic Solutionism',
          proponent: 'Meredith Broussard (2018)',
          sourceWork: 'Artificial Unintelligence: How Computers Misunderstand the World, “Machine Learning: The DL on ML”, pp. 87–121',
          premises: [
            'P1 (Historical Data Dependence): Supervised and unsupervised ML models extract statistical patterns strictly from digitized past records (`training datasets`), inheriting whatever exclusions, measurement flaws, and social inequalities shaped those records.',
            'P2 (Domain Boundaries): Mathematical optimization excels at narrow, repeatable classification tasks inside closed parameters, yet breaks down when confronting open-ended, shifting, or deeply normative human contexts.',
            'P3 (Technochauvinism Error): Technochauvinism assumes computational/mathematical tools are inherently more objective and effective than human judgment, civic deliberation, or structural social reform.',
          ],
          bridgeRule:
            'Deploying historically bounded, mathematically narrow tools as presumptively neutral replacements for normative social institutions substitutes flawed pattern-reproduction for genuine problem-solving.',
          conclusion:
            'Therefore, society must reject technochauvinism, auditing where ML genuinely helps versus where human judgment, social reform, and non-computational solutions are required.',
          classicObjection:
            'Techno-solutionists object that human decision-makers are notoriously noisy, fatigued, and prejudiced, so even imperfect statistical algorithms outperform biased human intuition.',
          counterReply:
            'Broussard grants that narrow automation aids specific tasks (`spam filtering, structured diagnostics`), yet insists that scaling unexamined historical bias across high-stakes social institutions magnifies harm systematically (`leading directly into O’Neil Unit 2`).',
          simpleSummaryHi:
            'Broussard बताती हैं कि Machine Learning मॉडल सिर्फ पुराने डिजिटल रिकॉर्ड से पैटर्न निकालते हैं और बंद गणितीय कामों में अच्छे हैं, लेकिन इन्हें सामाजिक समस्याओं का सबसे बेहतर और निष्पक्ष हल मान लेना **technochauvinism** की भूल है। अगर कोई कहे कि इंसान भी तो थकते हैं और पक्षपात करते हैं इसलिए एल्गोरिदम बेहतर हैं, तो Broussard मानती हैं कि स्पैम फिल्टर जैसे छोटे कामों में ऑटोमेशन मददगार है, पर बिना जांचे पुराने डेटा पर बड़े सामाजिक फैसले छोड़ देने से पुराने अन्याय ही और तेजी से दोहराए जाते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Technochauvinism',
          tradition: 'Critical Data Studies & Philosophy of AI (`Meredith Broussard 2018`)',
          literalMeaning: 'Bias asserting that technological/computational solutions are inherently superior.',
          technicalMeaning: 'The unwarranted ideological assumption that mathematical models, code, and automated AI outperform human expertise and social interventions across complex human domains.',
          simpleMeaningHi:
            '**Technochauvinism**: यह गलत सोच कि तकनीक, गणितीय मॉडल और AI हमेशा इंसानी समझ और सामाजिक सुधारों से ज्यादा श्रेष्ठ व निष्पक्ष होते हैं—जबकि असल में हमें `Socio-Technical Realism` चाहिए।',
          contrastTerm: 'Socio-Technical Realism / Human-Centered Design',
          sourceAnchor: 'Meredith Broussard (2018), Artificial Unintelligence, pp. 87–121',
        },
        {
          term: 'GOFAI vs. Connectionism',
          tradition: 'Philosophy of AI (`Matt Carter 2007`)',
          literalMeaning: 'Good Old-Fashioned (symbolic) AI versus brain-inspired neural networks.',
          technicalMeaning: 'GOFAI processes explicit human-authored symbolic rules (`IF–THEN logic`), whereas Connectionism distributes statistical learning across adjustable numerical weights in multi-node neural networks.',
          simpleMeaningHi:
            '**GOFAI vs. Connectionism**: `GOFAI` इंसान द्वारा लिखे गए स्पष्ट `IF–THEN` प्रतीकात्मक नियमों पर चलता है, जबकि `Connectionism` न्यूरल नेटवर्क्स में आंकड़ों के वजन को एडजस्ट करके सीखता है (इन दोनों का मेल Hybrid Neuro-Symbolic AI है)।',
          contrastTerm: 'Hybrid Neuro-Symbolic AI',
          sourceAnchor: 'Matt Carter (2007), Minds and Computers',
        },
        {
          term: 'Supervised vs. Unsupervised Learning',
          tradition: 'Machine Learning Epistemology (`Broussard 2018; Unit 1`)',
          literalMeaning: 'Learning from tagged answer-keys versus discovering hidden structure without labels.',
          technicalMeaning: 'Supervised ML maps labeled input–output pairs (`x → y`) for prediction/classification; Unsupervised ML uncovers latent clusters or patterns inside unlabeled datasets.',
          simpleMeaningHi:
            '**Supervised vs. Unsupervised Learning**: `Supervised ML` पहले से टैग किए गए जवाबों (`x → y`) से भविष्यवाणी सीखता है, जबकि `Unsupervised ML` बिना किसी लेबल के डेटा में छिपे समूह या पैटर्न खुद खोजता है—और यह इनाम-आधारित `Reinforcement Learning` से अलग है।',
          contrastTerm: 'Reinforcement Learning (`reward-driven action`)',
          sourceAnchor: 'Broussard (2018), pp. 87–121; SBC 6 Unit 1 Activity',
        },
        {
          term: 'Syntax vs. Semantics (`Weak vs. Strong AI`)',
          tradition: 'Philosophy of Mind (`Carter 2007; Coeckelbergh 2020`)',
          literalMeaning: 'Formal rule-following structure versus grounded meaning and understanding.',
          technicalMeaning: 'Searle’s Chinese Room distinction showing formal symbol manipulation (`syntax`) does not suffice for conscious comprehension of world-reference (`semantics`), separating useful tools (`Weak AI`) from genuine minds (`Strong AI`).',
          simpleMeaningHi:
            '**Syntax vs. Semantics (`Weak vs. Strong AI`)**: Searle के Chinese Room से निकला फर्क कि सिर्फ नियमों से संकेत मिलाना (`syntax`) असली अर्थ समझने (`semantics`) के बराबर नहीं है—यह उपयोगी औज़ार (`Weak AI`) को असली दिमाग (`Strong AI`) और सिर्फ बाहरी व्यवहार वाले `Turing Test` से अलग करता है।',
          contrastTerm: 'Behavioral Functionalism (`Turing Test`)',
          sourceAnchor: 'Carter (2007); Coeckelbergh (2020), pp. 63–82',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: HUMAN-MACHINE INTERFACE: DESIGNING SYSTEMS FOR HUMAN FLOURISHING
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Human-Machine Interface: Designing Systems for Human Flourishing',
      whatThisUnitCovers:
        'Investigates **algorithmic injustice and Big Data feedback loops** (`Cathy O’Neil 2016`, *Weapons of Math Destruction* Ch. 5), **moral phenomenology and responsibility gaps** in autonomous interfaces (`Mark Coeckelbergh 2016`), **intersectional accuracy disparities** (`Buolamwini & Gebru 2018`), **empathic atrophy in AI mirrors** (`Shannon Vallor 2024`, pp. 133–160), **dark patterns** (`Gray & Mildner 2023`), **child-robot ethics in under-resourced settings** (`Singh et al. 2023`), and constructive alternatives via **Value Sensitive Design** (`Friedman et al. 2002`) and **Design Justice** (`Sasha Costanza-Chock 2018`).',
      simpleIntro:
        'Software is never neutral—every button, risk score, and recommendation feed quietly nudges human choices and redistributes power. When an automated loan system rejects qualified applicants from certain neighborhoods, or a self-driving car hits a pedestrian in tricky fog, nobody can point to one simple villain. This unit moves from diagnosis to responsible building: examining Cathy O’Neil’s "Weapons of Math Destruction" and Mark Coeckelbergh’s moral phenomenology of shared responsibility, then contrasting design toolkits—from Value Sensitive Design to Design Justice—that fight manipulative dark patterns and center overlooked communities.',
      simpleIntroHi:
        'सॉफ्टवेयर कभी तटस्थ (neutral) नहीं होता—स्क्रीन का हर बटन, जोखिम स्कोर और recommendation feed चुपचाप इंसानों के फैसले मोड़ता है और ताकत बांटता है। जब कोई ऑटोमैटिक लोन सिस्टम कुछ खास मोहल्लों के काबिल लोगों को मना कर दे, या कोहरे में एक self-driving car किसी पैदल यात्री से टकरा जाए, तो कोई एक साफ गुनहगार नहीं दिखता। यह unit समस्या पकड़ने से आगे बढ़कर जिम्मेदार निर्माण सिखाती है: पहले Cathy O’Neil के ’Weapons of Math Destruction’ और Mark Coeckelbergh की साझा जिम्मेदारी की पड़ताल होती है, फिर Value Sensitive Design से लेकर Design Justice तक ऐसे तरीके परखे जाते हैं जो चालाक dark patterns रोककर कमजोर समुदायों की आवाज केंद्र में रखते हैं।',
      readingGuides: [
        {
          citation: 'O’Neil (2016), Weapons of Math Destruction (Ch. 5: "Civilian Casualties: Justice in Big Data")',
          simpleTakeaway:
            'If police use crime-prediction software trained on past arrest records from heavily patrolled neighborhoods, the algorithm sends even more patrols there—making more arrests, which "proves" the software right in a vicious loop! O’Neil shows how secret, unchecked scoring models in policing and courts punish poor citizens while hiding behind math’s objective mask.',
          deepInsight:
            'O’Neil diagnoses "Weapons of Math Destruction" as predictive models characterized by opacity, massive scale, and self-reinforcing feedback loops. Focusing on predictive policing and recidivism scoring (such as COMPAS), she exposes how proxy variables encode historical racial and class disparities, converting systemic inequality into seemingly neutral mathematical verdicts.',
          simpleTakeawayHi:
            'अगर पुलिस ऐसे इलाकों के पुराने गिरफ्तारी रिकॉर्ड पर बना crime-prediction सॉफ्टवेयर इस्तेमाल करे जहां पहले से ज्यादा गश्त होती थी, तो सॉफ्टवेयर वहीं और पुलिस भेजेगा—जिससे और गिरफ्तारियां होंगी और एक दुष्चक्र (vicious loop) में सॉफ्टवेयर खुद को सही साबित करता रहेगा! O’Neil दिखाती हैं कि अदालतों और पुलिसिंग में बिना जांच के चलने वाले गुप्त मॉडल गणित के निष्पक्ष मुखौटे के पीछे गरीब नागरिकों को सजा देते हैं।',
          deepInsightHi:
            'O’Neil (2016, Ch. 5) ’Weapons of Math Destruction’ (WMDs) को ऐसे predictive models बताती हैं जिनमें तीन खतरे साथ आते हैं: opacity, विशाल scale और आत्म-प्रबलित feedback loops। Predictive policing और COMPAS जैसे recidivism स्कोर का विश्लेषण करते हुए वे उजागर करती हैं कि कैसे proxy variables नस्लीय व वर्ग भेदभाव को तटस्थ गणितीय फैसले में बदल देते हैं।',
        },
        {
          citation: 'Coeckelbergh (2016), "Responsibility and the Moral Phenomenology of Using Self-Driving Cars"',
          simpleTakeaway:
            'Suppose you are sitting in a partially self-driving car watching the road, and it swerves unexpectedly into a cyclist. Is the crash your fault, the programmer’s fault, or the car company’s? Coeckelbergh focuses on what it actually feels like to share control with an algorithm, showing how fuzzy handoffs create dangerous "responsibility gaps."',
          deepInsight:
            'Coeckelbergh shifts autonomous-vehicle ethics from artificial "trolley problems" to moral phenomenology: how automated mediation reshapes drivers’ lived sense of agency, attention, and answerability. By analyzing distributed human-machine control, he highlights acute responsibility gaps where neither user nor developer feels clearly accountable for harms.',
          simpleTakeawayHi:
            'मान लीजिए आप एक आंशिक रूप से खुद चलने वाली कार में बैठे सड़क देख रहे हैं, और अचानक वह मुड़कर एक साइकिल वाले से टकरा जाती है। क्या गलती आपकी है, प्रोग्रामर की है या कार कंपनी की? Coeckelbergh इस बात पर ध्यान देते हैं कि एल्गोरिदम के साथ नियंत्रण बांटने का असली अनुभव कैसा होता है—और दिखाते हैं कि यह धुंधला बंटवारा खतरनाक ’responsibility gaps’ पैदा करता है।',
          deepInsightHi:
            'Coeckelbergh (2016) autonomous vehicles की ethics को कृत्रिम ’trolley problems’ से हटाकर moral phenomenology पर ले जाते हैं: यानी स्वचालन हमारे नियंत्रण, ध्यान और जवाबदेही के जीवंत अनुभव को कैसे बदलता है। इंसान-मशीन के बंटे हुए नियंत्रण को जांचते हुए वे ऐसे तीव्र responsibility gaps दिखाते हैं जहां न तो उपयोगकर्ता और न ही डेवलपर नुकसान की साफ जिम्मेदारी महसूस करता है।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Coeckelbergh (2016) & Vallor (2024): Moral Phenomenology, Responsibility Gaps & The AI Mirror',
          tier: 'Intermediate',
          simpleBasicsHi:
            'बारिश भरी रात में साधारण कार का स्टीयरिंग थामे रहने पर आपको सड़क की पकड़ हाथ में महसूस होती है और पूरा नियंत्रण व नैतिक जिम्मेदारी आपकी होती है। लेकिन semi-autonomous कार में सेंसर लेन संभालते हैं और आपका ध्यान भटकने लगता है—फिर अचानक संकट में कार आपको एक सेकंड में नियंत्रण लौटा देती है! Mark Coeckelbergh (2016) इसे ’responsibility gap’ कहते हैं, और Shannon Vallor (2024) चेताती हैं कि AI हमारे पुराने व्यवहारों का आईना बनकर मानवीय संवेदना घटा सकता है।',
          simpleDeepHi:
            'Coeckelbergh (2016) नैतिकता को किताबी trolley problems (’गाड़ी एक को मारे या पांच को?’) से निकालकर ’moral phenomenology’ में लाते हैं, क्योंकि नैतिक जिम्मेदारी शरीर के सीधे जुड़ाव और अभ्यास से बनती है। जब मशीन और इंसान के बीच नियंत्रण बंटता है तो न ड्राइवर पूरी तरह दोषी दिखता है न इंजीनियर। इसी के साथ Vallor (2024, The AI Mirror) बताती हैं कि AI कोई अलग मस्तिष्क नहीं बल्कि हमारे ही डेटा का आईना है, जिस पर हद से ज्यादा निर्भरता हमारी अपनी moral skills को कमजोर कर सकती है।',
          layer1_whatIsIt:
            'In *“Responsibility and the moral phenomenology of using self-driving cars”* (2016), **Mark Coeckelbergh** shifts ethics away from abstract courtroom blame puzzles (`“should the car hit one pedestrian or five?”`) to **moral phenomenology**—how automated human–machine interfaces transform our *lived, bodily, skillful experience* of agency and create **responsibility gaps**. Complementing this, **Shannon Vallor (2024)** (*The AI Mirror*, Chapter “The Empathy Box”, pp. 133–160) warns that AI systems mirror our historical habits back to us, threatening to erode real human **empathy and moral muscle** when smooth machine interfaces replace vulnerable human care.',
          layer2_whyItMattersAndAnalogy:
            'Imagine gripping the steering wheel of a manual car on a rainy night: you feel road traction through your hands, track cyclists directly, and immediately own both **control and moral responsibility**. Now enter a semi-autonomous car: sensors watch the lane while you check messages—until, half a second before a crash, the screen flashes `“TAKE CONTROL NOW!”` You never felt the road, your attention drifted, and engineers blame the driver while the driver blames software (**the Responsibility Gap**)! **Vallor (2024)** adds a parallel danger (`inspired by Philip K. Dick’s “Empathy Box”`): when humans turn to frictionless AI companions or algorithmic feeds instead of messy real neighbors, genuine moral empathy—which grows only through patient struggle with real vulnerable others—quietly withers.',
          layer3_deepMechanism:
            'Trace how automation reshapes the **Human–Machine Interface (`Coeckelbergh 2016` & `Vallor 2024`)**:\n**(1) Shifting from Trolley Thought Experiments to Lived Phenomenology (`Coeckelbergh 2016`):** Moral agency isn’t an abstract switch flipped in mid-air; it grows out of **embodied habit, environmental attunement, and relational trust**.\n**(2) The Responsibility Gap:** Partial automation fractures **control conditions** (`human out-of-the-loop` + opaque machine decisions + distributed corporate software teams), leaving neither user nor programmer cleanly accountable for backward-looking blame or forward-looking care.\n**(3) The AI Mirror & Moral Deskilling (`Vallor 2024, pp. 133–160`):** AI does not possess original moral wisdom or genuine empathy—it reflects aggregated human data (`often flattening nuance`). Over-relying on machine proxies weakens our own cultivated capacities for patience, discernment, and solidarity.',
          layer4_dialecticalObjections:
            'Autonomous-vehicle and AI-companion advocates argue that automated braking and 24/7 digital assistants dramatically *reduce* fatal human drunk-driving crashes and loneliness! **Coeckelbergh (2016)** and **Vallor (2024)** agree safety gains matter, yet insist engineers must design **interfaces that preserve meaningful human engagement, clear accountability structures, and human-to-human flourishing** rather than deskilling users into passive passengers.',
          layer5_expertFrontierAndTrap:
            '**Phenomenology Exam Precision (`Coeckelbergh 2016`):** Do NOT confuse Coeckelbergh’s 2016 article with pure utilitarian “trolley-problem coding” (`programming autonomous cars to minimize body counts`). His explicit thesis critiques trolley-problem obsession for ignoring **embodied lived experience (`moral phenomenology`)** and **shared responsibility**!',
          primarySource: 'Mark Coeckelbergh (2016), Applied Artificial Intelligence, 30(8), 748–757; Shannon Vallor (2024), The AI Mirror, pp. 133–160',
          recallAnchor: '**Coeckelbergh (2016):** Automation alters lived **moral phenomenology** and opens **responsibility gaps** (`beyond trolley-problem puzzles`). **Vallor (2024):** AI mirrors historical habits and risks eroding real human empathy.',
        },
        {
          id: 'u2_c2',
          name: 'Cathy O’Neil (2016, Ch. 5) & Buolamwini & Gebru (2018): WMDs, Feedback Loops & Intersectional Bias',
          tier: 'Basic',
          simpleBasicsHi:
            'Cathy O’Neil (2016, Ch. 5) कहती हैं कि जब कोई एल्गोरिदम तीन चीजों—Opacity (अंदर क्या है किसी को पता नहीं), Scale (लाखों लोगों पर लागू) और Damage (जिंदगियां बर्बाद करना)—को जोड़ता है, तो वह ’Weapon of Math Destruction’ (WMD) बन जाता है। जैसे predictive policing गरीब बस्तियों को ही बार-बार निशाना बनाती है। वहीं Buolamwini और Gebru (2018) ने दिखाया कि चेहरा पहचानने वाले सिस्टम गहरे रंग की महिलाओं के मामले में भयानक रूप से नाकाम रहते हैं।',
          simpleDeepHi:
            'O’Neil (2016) दिखाती हैं कि PredPol और COMPAS जैसे मॉडल ’गरीबी’ या ’गिरफ्तारी’ जैसे proxies के जरिए pernicious feedback loops रचते हैं, जहां मॉडल अपनी ही पैदा की गई असमानता से खुद को सही ठहराता है। साथ ही Joy Buolamwini और Timnit Gebru (2018, Gender Shades) साबित करती हैं कि केवल कुल accuracy देखने से वो intersectional bias छुप जाता है जो नस्ल और लिंग के मेल पर सबसे ज्यादा चोट करता है।',
          layer1_whatIsIt:
            'In *Weapons of Math Destruction* (Chapter 5, **“Civilian Casualties: Justice in the Age of Big Data”**, 2016), mathematician **Cathy O’Neil** shows how algorithmic systems marketed as “neutral, objective math” act as **Weapons of Math Destruction (`WMDs`)** whenever they combine **Opacity, Scale, and Damage**—especially in **predictive policing (`PredPol`)** and **criminal recidivism risk scores**. Alongside her, **Joy Buolamwini & Timnit Gebru (2018, *Gender Shades*)** empirically exposed how commercial facial/gender-classification AI exhibits staggering **intersectional accuracy disparities**, failing worst on **darker-skinned women**.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a police department feeds ten years of historical arrest logs into a predictive policing app to send extra patrols to “high-crime blocks.” Because marginalized low-income neighborhoods were historically policed more heavily for minor infractions (`while white-collar financial crimes stayed off street patrol maps!`), the algorithm flags those same neighborhoods as “high risk.” More patrols produce more nuisance arrests, which get fed back into the software as fresh “proof” the algorithm predicted right! **O’Neil (2016 Ch. 5)** calls this a **pernicious feedback loop**: math does not erase prejudice—it **launders historical injustice into high-speed automated “science.”** Meanwhile, **Buolamwini & Gebru (2018)** demonstrated that even seemingly “objective” vision AI achieved near-99% accuracy on lighter-skinned men while misclassifying darker-skinned women at error rates exceeding 20–34%!',
          layer3_deepMechanism:
            'Master both landmark critiques of **algorithmic injustice**:\n**(1) Three Hallmarks of a WMD (`O’Neil 2016`):** *(i)* **Opacity** (proprietary black-box formulas people cannot inspect or challenge); *(ii)* **Scale** (deployed across entire cities, courts, or hiring pipelines); *(iii)* **Damage** (destroying vulnerable lives via unappealable scores).\n**(2) Proxy Failure & Recidivism / Policing Loops (`Ch. 5`):** Because true “crime” or “future recidivism” cannot be observed directly, models substitute **flawed proxies** (`arrest records, neighborhood zip code, family arrest history`). Judges and parole boards then punish defendants based on group statistical proxies rather than individual acts—turning poverty and race proxies into longer sentences.\n**(3) Intersectional Auditing (`Buolamwini & Gebru 2018`):** Evaluating AI only on single axes (`“overall accuracy”` or `“gender alone”`) hides compounded error! Using the **Fitzpatrick skin-type scale** across gender, *Gender Shades* proved unrepresentative datasets (`overwhelmingly lighter-skinned and male`) systematically disadvantage **intersectional subgroups (`darker-skinned females`)**.',
          layer4_dialecticalObjections:
            'Defenders of predictive justice systems claim mathematical risk tools (`like COMPAS`) produce lower variance than moody human judges after lunch (`and satisfy formal calibration parity`). **O’Neil (2016)** and **Buolamwini & Gebru (2018)** counter that **calibrated accuracy on biased arrest proxies still locks in unequal false-positive burdens** (`black defendants disproportionately mislabeled high-risk`), and black-box corporate algorithms violate due process.',
          layer5_expertFrontierAndTrap:
            '**Precision Distinction (`O’Neil` + `Buolamwini & Gebru`):** Never claim O’Neil or Buolamwini & Gebru believe programmers *maliciously coded* `IF race = Black THEN arrest`. Their deeper philosophical point is **structural**: even when protected attributes (`race`) are stripped out explicitly, **correlated proxies (`zip code, arrest history`)** and **skewed training benchmarks** automate systemic inequality while hiding behind mathematical neutrality!',
          primarySource: 'Cathy O’Neil (2016), Weapons of Math Destruction, Ch. 5; Joy Buolamwini & Timnit Gebru (2018), “Gender Shades”, PMLR',
          recallAnchor: '**O’Neil (2016 Ch. 5):** **WMDs** = **Opacity + Scale + Damage**, fueling **pernicious feedback loops** via arrest/poverty proxies. **Buolamwini & Gebru (2018):** Single-axis metrics hide **intersectional failure** on darker-skinned women.',
        },
        {
          id: 'u2_c3',
          name: 'Value Sensitive Design (Friedman et al. 2002) vs. Design Justice (Costanza-Chock 2018)',
          tier: 'Advanced',
          simpleBasicsHi:
            'मान लीजिए एक नया रेलवे स्टेशन बन रहा है: साधारण इंजीनियर पहले सिर्फ सीढ़ियां बनाएगा और बाद में विकलांगों के लिए पीछे की गली में एक लिफ्ट जोड़ देगा (बाद की सोच)। इसके उलट Value Sensitive Design (Friedman et al., 2002) शुरुआत से ही privacy, fairness और autonomy को डिजाइन के भीतर पिरोती है। एक कदम आगे बढ़कर Sasha Costanza-Chock (2018) की Design Justice पूछती है: डिजाइन की मेज पर बैठा कौन है, और नुकसान कौन झेलेगा?',
          simpleDeepHi:
            'दोनों ढांचों की तुलना साफ है: VSD (Friedman, Kahn & Borning 2002) एक तीन-स्तरीय दोहराव वाली पद्धति (Conceptual, Empirical, Technical investigations) पर चलती है ताकि direct और indirect stakeholders के मूल्यों का संतुलन बने। वहीं Design Justice (Costanza-Chock 2018) intersectional feminism से प्रेरित होकर कहती है कि सिर्फ मूल्य जोड़ना काफी नहीं; सत्ता और निर्णय की प्रक्रिया खुद हाशिए के समुदायों के नेतृत्व में होनी चाहिए।',
          layer1_whatIsIt:
            'Moving from critique to constructive engineering, Unit 2 pairs two influential ethical design frameworks: **Value Sensitive Design (`VSD`)** (`Batya Friedman, Peter Kahn & Alan Borning 2002`)—a proactive **tripartite methodology (`Conceptual, Empirical, Technical`)** embedding human values (`privacy, autonomy, fairness, trust`) directly into technology architecture—and **Design Justice** (`Sasha Costanza-Chock 2018`), an **intersectional feminist framework** demanding that marginalized communities themselves lead design decisions rather than merely serving as “consulted subjects” for elite engineers.',
          layer2_whyItMattersAndAnalogy:
            'Think of building a wheelchair-accessible public transit terminal: an ordinary engineer builds stairs first and bolts on a narrow back-alley freight elevator years later (`ethics as an afterthought`). A **Value Sensitive Design (`Friedman et al. 2002`)** team proactively builds accessibility, dignity, and wayfinding into the initial blueprints using stakeholder research. Now ask **Costanza-Chock’s (2018) Design Justice** question: *Who sits at the drafting table drawing the blueprints, whose bodies count as “default,” and who profits?* Design Justice insists disabled commuters, low-income riders, and women of color hold **real governance power** in deciding what gets built—or whether an extractive surveillance system should not be built at all!',
          layer3_deepMechanism:
            'Compare the exact structures of **VSD** and **Design Justice**:\n**(1) VSD Tripartite Iterative Method (`Friedman, Kahn & Borning 2002`):**\n  - *Conceptual Investigation:* Philosophically define relevant values (`autonomy, informed consent, bias-freedom`) and identify direct vs. indirect stakeholders.\n  - *Empirical Investigation:* Study how real human users actually experience, appropriate, or resist the interface in context.\n  - *Technical Investigation:* Analyze how specific software features, defaults, and architectures support or undermine those values.\n**(2) Design Justice (`Costanza-Chock 2018`):**\n  - *Intersectional Lens:* Draws on Black feminist theory (`Patricia Hill Collins’s matrix of domination`: race, class, gender, ability, sexuality) to expose how supposedly “universal” defaults (`like male crash-test dummies or lighter-skinned vision datasets`) encode privilege.\n  - *Shift in Agency:* Moves from designer-led “user empathy” to **accountable community co-design** (`“nothing about us without us”`), valuing lived community expertise over purely corporate/expert metrics.',
          layer4_dialecticalObjections:
            'Pragmatic software managers object that full community co-design slows rapid product iteration and triggers intractable disagreement when stakeholder values collide (`e.g., privacy vs. convenience, security vs. openness`). **Friedman et al. (2002)** respond via structured **value-tension trade-off analysis**, while **Costanza-Chock (2018)** insists “moving fast and breaking things” simply shifts the breakage costs onto powerless communities—so slowing down for accountability is justice, not inefficiency.',
          layer5_expertFrontierAndTrap:
            '**VSD vs. Design Justice Trap:** On exams, NEVER treat VSD and Design Justice as identical synonyms! **VSD (`Friedman et al. 2002`)** is an **interactional tripartite method** centered on identifying and designing for human values (`often led by researchers/designers`), whereas **Design Justice (`Costanza-Chock 2018`)** explicitly centers **structural power, intersectional oppression, and community-led ownership** of the design process.',
          primarySource: 'Batya Friedman, Peter Kahn & Alan Borning (2002), Value Sensitive Design; Sasha Costanza-Chock (2018), Design Justice (DRS)',
          recallAnchor: '**VSD (`Friedman et al. 2002`):** **Conceptual + Empirical + Technical** tripartite value integration. **Design Justice (`Costanza-Chock 2018`):** **Intersectional feminist** shift asking *who designs, who decides, and who bears risk*.',
        },
        {
          id: 'u2_c4',
          name: 'Dark Patterns (Gray & Mildner 2023) & Child-Robot Ethics in Under-Resourced Settings (Singh et al. 2023)',
          tier: 'Expert',
          simpleBasicsHi:
            'अपने फोन पर ध्यान दीजिए: ’Accept All Cookies’ पर एक चमकता हरा बटन होता है, लेकिन ट्रैकिंग बंद करने के लिए चार भूरे मेन्यू और डराने वाले सवाल पार करने पड़ते हैं (’क्या आप वाकई खराब अनुभव चाहते हैं?’)। Gray और Mildner (2023) इन्हें ’Dark Patterns’ कहते हैं। वहीं D. K. Singh और उनके साथी (2023) जांचते हैं कि कम संसाधन वाले इलाकों में बच्चों के साथ रोबोट इस्तेमाल करने में धोखे और दबाव के क्या नैतिक खतरे हैं।',
          simpleDeepHi:
            'Gray और Mildner (2023) dark patterns की एक व्यवस्थित ontology बनाते हैं—जिसमें nagging, sneaking, forced action, obstruction (Roach Motel) और interface interference जैसी रणनीतियां शामिल हैं जो user autonomy को कमजोर करती हैं। उधर Singh et al. (2023) दिखाते हैं कि संसाधन-विहीन समुदायों में child-robot deployment भावनात्मक लगाव का गलत इस्तेमाल, कमजोर informed consent और सांस्कृतिक असमानता का जोखिम लाता है।',
          layer1_whatIsIt:
            'Exploring the fine grain of **Human–Machine Interfaces (`HMI`)**, **Colin M. Gray & Thomas Mildner (2023)** construct a rigorous transdisciplinary **Ontology of Dark Patterns**—exposing how deceptive UI/UX choice architectures hijack human autonomy (`nagging, forced action, sneaking, obstruction, interface interference`). Meanwhile, **D. K. Singh et al. (2023)** (*“Ethical considerations from child-robot interactions in under-resourced communities”*) probe the acute ethical risks of deploying social AI robots among vulnerable children in socio-economically marginalized Global South/under-resourced contexts.',
          layer2_whyItMattersAndAnalogy:
            'Look at your own phone (`connecting directly to SBC 6’s Unit 2 classroom activity!`): clicking “Accept All Cookies” takes one bright green tap, while rejecting tracking hides behind four grey menus and guilt-tripping popups (`“Are you sure you want a worse experience?”`)—that engineered friction is a **Dark Pattern (`Gray & Mildner 2023`)** sculpting your **architecture of choices**. Now scale that asymmetry to a classroom in an under-resourced village where a friendly talking robot is introduced to children (**Singh et al. 2023**): children bond emotionally with the robot as a caring “friend,” unaware of hidden data capture, unfamiliar cultural idioms, precarious hardware maintenance, or power imbalances between global tech researchers and local families!',
          layer3_deepMechanism:
            'Synthesize both frontier HMI readings:\n**(1) Gray & Mildner (2023) — Ontology of Dark Patterns:** Moves beyond scattered internet anecdotes by classifying **high-level, meso-level, and low-level deceptive UI strategies** (`e.g., Obstruction / Roach Motel, Sneaking, Nagging, Interface Interference, Forced Action`) across law, HCI, and ethics—showing how **choice architecture** silently overrides informed consent.\n**(2) Singh et al. (2023) — Child–Robot Interactions (`CRI`) in Under-Resourced Communities:** Identifies unique ethical fault lines ignored by affluent Western lab trials:\n  - *Deceptive Anthropomorphism & Attachment:* Children project real reciprocity onto scripted robots.\n  - *Fragile Informed Consent & Privacy:* Parents/teachers in low-literacy or under-resourced settings may feel pressured by technological prestige (`technochauvinism!`) to accept data harvesting.\n  - *Cultural, Linguistic & Infrastructural Neglect:* Robots built for wealthy urban norms misfire across local dialects, unreliable power/internet, and scarce repair budgets—leaving communities worse off once researchers depart.',
          layer4_dialecticalObjections:
            'Commercial UX defenders claim persuasive defaults merely act as harmless “nudges” improving user engagement, while educational-robot optimists argue that under-resourced schools desperately need scalable AI tutors to bridge teacher shortages! **Gray & Mildner (2023)** draw a clear normative boundary between transparent helpful nudging and manipulative autonomy-subverting **dark patterns**, while **Singh et al. (2023)** demand **participatory local co-design (`Design Justice!`), sustainable maintenance, and strict child-data protection** before deploying robots in marginalized communities.',
          layer5_expertFrontierAndTrap:
            '**Unit 2 Integration Insight (`Choice Architecture` + `Global Design Justice`):** Notice how **Gray & Mildner (2023)** and **Singh et al. (2023)** bookend **Design Justice**: dark patterns show how *interfaces manipulate autonomous adults*, while child–robot studies in under-resourced communities show how *unexamined socio-technical power* harms the most vulnerable populations when local context is ignored.',
          primarySource: 'C. M. Gray & T. Mildner (2023), An Ontology of Dark Patterns; D. K. Singh et al. (2023), Int. J. Social Robotics, 15(12), 2055–2071',
          recallAnchor: '**Gray & Mildner (2023):** **Dark patterns** engineer deceptive choice architecture against user autonomy. **Singh et al. (2023):** Child–robot deployment in under-resourced communities risks emotional deception, coerced consent, and cultural/infrastructural harm.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'O’Neil’s Feedback-Loop Argument Against “Objective” Big Data Criminal Justice',
          proponent: 'Cathy O’Neil (2016) & Joy Buolamwini / Timnit Gebru (2018)',
          sourceWork: 'Weapons of Math Destruction, Ch. 5 (“Civilian Casualties”); “Gender Shades” (PMLR 2018)',
          premises: [
            'P1 (Proxy Substitution): Predictive policing and recidivism algorithms lack direct access to objective “criminality,” so they rely on historical **proxy data** (`prior arrests, neighborhood zip codes, socioeconomic ties`) shaped by unequal policing.',
            'P2 (WMD Amplification): Because these systems operate with **Opacity** (hidden models), **Scale** (wide institutional adoption), and **Damage** (`longer sentences, heavy neighborhood surveillance`), they generate **pernicious feedback loops**: targeted policing produces more arrests, which falsely validate the model’s predictions.',
            'P3 (Intersectional Accuracy Disparity): As **Buolamwini & Gebru (2018)** confirm empirically, unexamined datasets systematically shift false-positive and error burdens onto marginalized groups (`such as darker-skinned women`).',
          ],
          bridgeRule:
            'Any opaque, scaled scoring system that treats historically unequal proxy records as neutral ground truth converts social bias into self-reinforcing automated injustice.',
          conclusion:
            'Therefore, unregulated Big Data policing and sentencing models fail both epistemic objectivity and distributive justice, functioning as Weapons of Math Destruction.',
          classicObjection:
            'Algorithmic-justice proponents reply that standardized scoring removes arbitrary human prejudice and makes statistical risk patterns explicit rather than hidden inside a judge’s subconscious.',
          counterReply:
            'O’Neil (2016) answers that human bias is inconsistent and contestable in court, whereas opaque corporate WMDs scale systemic bias uniformly across thousands of citizens without transparency or appeal.',
          simpleSummaryHi:
            'O’Neil दिखाती हैं कि पुलिसिंग और सजा तय करने वाले मॉडल सीधे ’अपराध’ को नहीं देख सकते, इसलिए वे पुरानी गिरफ्तारियों जैसे `proxies` का इस्तेमाल करते हैं; और जब इनमें **Opacity**, **Scale** और **Damage** जुड़ते हैं—जैसा कि Buolamwini & Gebru (2018) के *Gender Shades* में भी दिखा—तो ये न्याय के नाम पर अन्याय बढ़ाने वाले **Weapons of Math Destruction (WMDs)** बन जाते हैं। अगर समर्थक कहें कि एल्गोरिदम कम से कम इंसानी मनमानी को खत्म कर लिखित नियम लाते हैं, तो O’Neil जवाब देती हैं कि इंसानी पक्षपात अलग-अलग होता है और अदालत में चुनौती दी जा सकती है, जबकि छिपे हुए WMD पूरे सिस्टम में एक साथ और बिना जवाबदेही के अन्याय फैलाते हैं।',
        },
        {
          id: 'u2_a2',
          title: 'From Moral Phenomenology to Intersectional Design Justice in Human-Machine Interfaces',
          proponent: 'Coeckelbergh (2016), Vallor (2024), Friedman et al. (2002), & Costanza-Chock (2018)',
          sourceWork: 'Applied AI 30(8); The AI Mirror (pp. 133–160); Value Sensitive Design; Design Justice',
          premises: [
            'P1 (Non-Neutrality of Interfaces): Human–machine interfaces actively restructure human attention, moral skill, empathy, and lived agency (`Coeckelbergh 2016`; `Vallor 2024`) while steering choices through defaults (`Gray & Mildner 2023`).',
            'P2 (Responsibility & Power Asymmetries): Automated systems create **responsibility gaps** (`who accounts for harm?`) and frequently distribute risks onto marginalized or under-resourced populations (`Buolamwini & Gebru 2018`; `Singh et al. 2023`).',
            'P3 (Value & Community Integration): Designing for human flourishing requires proactive **Conceptual, Empirical, and Technical** value modeling (**VSD**, `Friedman et al. 2002`) combined with **intersectional power sharing** (**Design Justice**, `Costanza-Chock 2018`).',
          ],
          bridgeRule:
            'If technology co-shapes moral habits and social power rather than acting as a neutral tool, ethical responsibility demands embedding justice and human flourishing inside both the architecture and the governance of design.',
          conclusion:
            'Therefore, designing ethical AI requires shifting from post-hoc compliance to participatory, value-sensitive, and intersectionally accountable Design Justice.',
          classicObjection:
            'Engineers sometimes object that value questions belong solely to politicians or ethicists after software ships, whereas engineers should focus strictly on efficiency and benchmark accuracy.',
          counterReply:
            'Because every dataset choice, UI default (`dark pattern vs. clear consent`), and error threshold already embeds value trade-offs, refusing to examine values simply defaults to unexamined commercial or dominant-group values.',
          simpleSummaryHi:
            'यहाँ मुख्य बात यह है कि Human–Machine Interfaces (`HMIs`) कभी तटस्थ औज़ार नहीं होते, वे हमारे ध्यान, सहानुभूति और नैतिक कौशल को बदलते हैं (`Coeckelbergh; Vallor`) और **responsibility gaps** व सत्ता का असंतुलन पैदा करते हैं—इसलिए नैतिक AI के लिए **Value Sensitive Design (VSD)** और समुदाय-केंद्रित **Design Justice** जरूरी हैं। जब इंजीनियर कहते हैं कि नैतिकता देखना सिर्फ नेताओं का काम है और उन्हें बस कोड लिखने से मतलब है, तो जवाब साफ है कि हर डेटा चुनने और UI (`dark patterns` बनाम साफ सहमति) बनाने में पहले से ही मूल्य छिपे होते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Weapon of Math Destruction (WMD) & Feedback Loop',
          tradition: 'Algorithmic Justice (`Cathy O’Neil 2016, Ch. 5`)',
          literalMeaning: 'Destructive mathematical model scaling inequality under a mask of objectivity.',
          technicalMeaning: 'An algorithmic model marked by **Opacity, Scale, and Damage** whose outputs reshape the world so as to generate skewed new data confirming its original biased predictions (`e.g., predictive policing`).',
          simpleMeaningHi:
            '**Weapon of Math Destruction (WMD) & Feedback Loop**: **Opacity, Scale, और Damage** वाला ऐसा एल्गोरिदम जो पुराने पक्षपाती डेटा से भविष्यवाणी करके नई पुलिसिंग/फैसलों को प्रभावित करता है और फिर उसी से अपना पुराना पक्षपात ’सही’ साबित करता रहता है।',
          contrastTerm: 'Transparent, Auditable, Contested Decision Aid',
          sourceAnchor: 'Cathy O’Neil (2016), Weapons of Math Destruction, Ch. 5',
        },
        {
          term: 'Moral Phenomenology & Responsibility Gap',
          tradition: 'Philosophy of Technology (`Mark Coeckelbergh 2016`)',
          literalMeaning: 'Lived first-person moral experience of using machines and blurred accountability.',
          technicalMeaning: 'Examines how automation alters embodied attention, skill, and care (`moral phenomenology`), producing a **responsibility gap** when shared human–software control obscures who is answerable for harm.',
          simpleMeaningHi:
            '**Moral Phenomenology & Responsibility Gap**: यह देखना कि मशीनें इस्तेमाल करते समय हमारे ध्यान, कौशल और देखभाल के अनुभव पर क्या असर पड़ता है (`moral phenomenology`), और जब इंसान व सॉफ्टवेयर मिल जाएं तो नुकसान की जिम्मेदारी किसकी होगी यह धुंधला पड़ जाना (`responsibility gap`)—जो काल्पनिक ट्रॉली-समस्याओं से अलग है।',
          contrastTerm: 'Abstract Trolley-Problem Ethics',
          sourceAnchor: 'Mark Coeckelbergh (2016), Applied Artificial Intelligence, 30(8), 748–757',
        },
        {
          term: 'Value Sensitive Design (VSD) vs. Design Justice',
          tradition: 'Normative Design Theory (`Friedman et al. 2002; Costanza-Chock 2018`)',
          literalMeaning: 'Proactive value integration versus intersectional community-led design.',
          technicalMeaning: 'VSD uses **Conceptual, Empirical, and Technical** steps to bake human values into tech; Design Justice applies an **intersectional feminist** critique centering marginalized communities in design ownership and risk distribution.',
          simpleMeaningHi:
            '**Value Sensitive Design (VSD) vs. Design Justice**: `VSD` तकनीकी डिजाइन में मूल्यों को जोड़ने के लिए **Conceptual, Empirical, और Technical** चरण अपनाता है, जबकि `Design Justice` नारीवादी और `intersectional` नज़रिए से हाशिए के समुदायों को डिजाइन का हिस्सेदार बनाता है।',
          contrastTerm: 'Value-Neutral Engineering / Ethics Washing',
          sourceAnchor: 'Friedman et al. (2002); Costanza-Chock (2018)',
        },
        {
          term: 'Dark Patterns & Intersectional Accuracy Disparity',
          tradition: 'Critical HCI & AI Fairness (`Gray & Mildner 2023; Buolamwini & Gebru 2018`)',
          literalMeaning: 'Manipulative UI architectures and compounded demographic error gaps.',
          technicalMeaning: '**Dark Patterns** exploit cognitive biases in interface design to subvert user autonomy; **Intersectional Disparity** (`Gender Shades`) occurs when models underperform severely on overlapping marginalized identities (`e.g., darker-skinned women`).',
          simpleMeaningHi:
            '**Dark Patterns & Intersectional Accuracy Disparity**: `Dark Patterns` वे चालाक UI डिजाइन हैं जो यूज़र की कमजोरियों का फायदा उठाकर गलत फैसले करवाते हैं, और `Intersectional Disparity` (*Gender Shades*) का मतलब है जब AI अलग-अलग पहचानों (जैसे गहरे रंग की महिलाएं) पर बहुत ज्यादा गलतियाँ करे।',
          contrastTerm: 'Autonomy-Respecting UI & Disaggregated Fairness Auditing',
          sourceAnchor: 'Gray & Mildner (2023); Buolamwini & Gebru (2018)',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Coeckelbergh (2020, “The Technology”): Narrow AI vs. Conscious AGI',
        sourceAnchor: 'Mark Coeckelbergh (2020), AI Ethics, “The Technology”, pp. 63–82',
        stem: 'In **Mark Coeckelbergh’s (2020)** *AI Ethics* (“The Technology”, pp. 63–82), what central confusion arises when people interpret contemporary **Narrow AI** through science-fiction imagery of **Artificial General Intelligence (`AGI`)**?',
        stemHi: '**Mark Coeckelbergh (2020)** की *AI Ethics* (“The Technology”, pp. 63–82) के अनुसार, जब लोग आज के **Narrow AI** को **Artificial General Intelligence (`AGI`)** की साइंस-फिक्शन छवि से देखते हैं, तो कौन-सी मुख्य गलतफहमी पैदा होती है?',
        options: [
          'They project **human-like consciousness, emotions, and autonomous moral interiority (`anthropomorphism`)** onto task-specific data-driven **socio-technical systems**, obscuring real present-day harms of narrow optimization.',
          'They wrongly assume Narrow AI relies on electricity and hardware servers rather than pure spiritual intuition.',
          'They overestimate how fast humans can solve crosswords without computers.',
          'They believe Weak AI requires zero labeled or unlabeled training data.',
        ],
        optionsHi: [
          'वे काम-विशेष से जुड़े डेटा-आधारित **socio-technical systems** पर **इंसानों जैसी चेतना, भावनाएं और स्वतंत्र नैतिक समझ (`anthropomorphism`)** थोप देते हैं, जिससे आज के असल नुकसान छिप जाते हैं।',
          'वे गलती से मान लेते हैं कि Narrow AI बिजली और हार्डवेयर के बजाय शुद्ध आध्यात्मिक अंतर्ज्ञान से चलता है।',
          'वे यह बढ़ा-चढ़ाकर आंकते हैं कि इंसान बिना कंप्यूटर के कितनी तेजी से पहेलियाँ हल कर सकते हैं।',
          'वे मानते हैं कि Weak AI को किसी भी लेबल या बिना-लेबल वाले ट्रेनिंग डेटा की जरूरत नहीं होती।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Coeckelbergh (`2020, pp. 63–82`) clarifies that deployed AI systems are **Narrow / Weak AI** embedded inside physical infrastructures, datasets, and human organizations—not conscious humanoid minds. Anthropomorphizing them into sci-fi AGI obscures both the embodied social nature of human intelligence and urgent concrete ethical problems (`bias, opacity, surveillance`).',
        teachingTakeaway:
          '**Coeckelbergh (2020):** Real AI is **Narrow socio-technical computation**, not conscious AGI; avoid sci-fi anthropomorphism.',
        explanationHi:
          'Coeckelbergh (2020) साफ करते हैं कि आज का AI कोई चेतन इंसान जैसा दिमाग (`AGI`) नहीं, बल्कि हार्डवेयर, डेटा और संस्थाओं से जुड़ा `Narrow / Weak AI` है; इसे इंसान जैसा मान लेने से हम इसके असली और मौजूदा खतरों को अनदेखा कर देते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Materiality Inversion',
            whyTempting:
              'Mentions hardware and servers vaguely.',
            refutation:
              'Coeckelbergh explicitly stresses AI’s material hardware, energy, and institutional embedding—he critiques *anthropomorphizing* code, not its physical basis.',
          },
          2: {
            trapName: 'Irrelevant Human Trivia',
            whyTempting:
              'Contrasts humans and computers casually.',
            refutation:
              'Crossword speed has nothing to do with Coeckelbergh’s philosophical distinction between Narrow AI and AGI.',
          },
          3: {
            trapName: 'Data-Free Myth',
            whyTempting:
              'Confuses rule-based programming with modern ML.',
            refutation:
              'Modern Narrow AI is intensely data-driven; sci-fi projection exaggerates *mindhood*, not data independence.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Broussard (2018, pp. 87–121): Supervised vs. Unsupervised Machine Learning',
        sourceAnchor: 'Meredith Broussard (2018), Artificial Unintelligence, pp. 87–121',
        stem: 'Following **Meredith Broussard (2018, “Machine Learning: The DL on ML”)**, how does **Supervised Learning** differ fundamentally from **Unsupervised Learning**?',
        stemHi: '**Meredith Broussard (2018, “Machine Learning: The DL on ML”)** के अनुसार, **Supervised Learning** बुनियादी तौर पर **Unsupervised Learning** से कैसे अलग है?',
        options: [
          'Supervised Learning runs exclusively without electricity, whereas Unsupervised Learning requires quantum hardware.',
          'Supervised Learning trains on **pre-labeled input–output examples** (`such as Titanic survival labels or tagged spam`) to predict targets, whereas Unsupervised Learning discovers **hidden clusters or patterns in unlabeled data** without predefined answer keys.',
          'Supervised Learning always produces conscious human reasoning, whereas Unsupervised Learning computes arithmetic only.',
          'Unsupervised Learning requires a human supervisor to hand-label every single data row during training.',
        ],
        optionsHi: [
          'Supervised Learning पूरी तरह बिना बिजली के चलता है, जबकि Unsupervised Learning के लिए क्वांटम हार्डवेयर चाहिए।',
          'Supervised Learning भविष्यवाणी के लिए **पहले से लेबल किए गए input–output उदाहरणों** (`जैसे Titanic के जीवित बचे लोग या टैग किया गया स्पैम`) से सीखता है, जबकि Unsupervised Learning बिना किसी तय उत्तर-कुंजी के **बिना-लेबल डेटा में छिपे समूह या पैटर्न** खोजता है।',
          'Supervised Learning हमेशा चेतन मानवीय तर्क पैदा करता है, जबकि Unsupervised Learning सिर्फ जोड़-घटाव करता है।',
          'Unsupervised Learning में ट्रेनिंग के दौरान हर एक डेटा लाइन को हाथ से लेबल करने के लिए एक मानव पर्यवेक्षक की जरूरत होती है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Broussard (`2018, pp. 87–121`) explains that **Supervised ML** learns statistical mappings from labeled datasets (`x → y`, exemplified by her Titanic survival exercise), whereas **Unsupervised ML** scans unlabeled datasets for latent structure, clusters, or anomalies (`x` alone, with no ground-truth label `y`).',
        teachingTakeaway:
          '**Supervised = Labeled Target Prediction (`x → y`); Unsupervised = Unlabeled Structure Discovery (`x` clusters).**',
        explanationHi:
          'Broussard (2018) Titanic के उदाहरण से समझाती हैं कि `Supervised ML` लेबल किए हुए डेटा (`x → y`) से मैपिंग सीखता है, जबकि `Unsupervised ML` बिना लेबल वाले डेटा में खुद संरचना और क्लस्टर तलाशता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Hardware Fantasy',
            whyTempting:
              'Uses technical-sounding jargon.',
            refutation:
              'Both paradigms run on standard digital computing architectures; the difference lies in **training data labels**, not quantum hardware.',
          },
          2: {
            trapName: 'Consciousness Attribution',
            whyTempting:
              'Overreads “learning” as human cognition.',
            refutation:
              'Broussard emphasizes that *neither* supervised nor unsupervised ML possesses conscious human understanding.',
          },
          3: {
            trapName: 'Definition Swap',
            whyTempting:
              'Reverses the names intuitively.',
            refutation:
              'Hand-labeling every training row defines **Supervised** learning, the exact opposite of **Unsupervised** clustering!',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Matt Carter (2007): GOFAI vs. Connectionism & Searle’s Chinese Room',
        sourceAnchor: 'Matt Carter (2007), Minds and Computers',
        stem: 'In **Matt Carter’s (2007)** *Minds and Computers*, what central philosophical point does **John Searle’s Chinese Room Argument** establish against passing the **Turing Test**?',
        stemHi: '**Matt Carter (2007)** की *Minds and Computers* में, **Turing Test** पास करने के खिलाफ **John Searle का Chinese Room Argument** कौन-सा मुख्य दार्शनिक बिंदु साबित करता है?',
        options: [
          'That computers can never play chess or translate single words fast enough to fool humans.',
          'That replacing explicit GOFAI rules with Connectionist neural networks automatically produces genuine consciousness.',
          'That **manipulating formal symbols according to syntactic rules** (`sufficient for convincing external behavior`) does not by itself generate **semantic understanding or intentional meaning** (`Weak AI ≠ Strong AI`).',
          'That Alan Turing secretly wanted computers banned from university laboratories.',
        ],
        optionsHi: [
          'कि कंप्यूटर कभी भी शतरंज नहीं खेल सकते या इंसानों को मूर्ख बनाने के लिए तेजी से शब्दों का अनुवाद नहीं कर सकते।',
          'कि GOFAI नियमों को Connectionist न्यूरल नेटवर्क्स से बदलने पर अपने आप सच्ची चेतना पैदा हो जाती है।',
          'कि **सिंटैक्टिक नियमों के अनुसार औपचारिक प्रतीकों को घुमाना** (`जो विश्वसनीय बाहरी व्यवहार के लिए काफी है`) अपने आप **अर्थ की समझ या इरादे (`semantics`)** को जन्म नहीं देता (`Weak AI ≠ Strong AI`)।',
          'कि Alan Turing चुपके से चाहते थे कि विश्वविद्यालय की प्रयोगशालाओं में कंप्यूटरों पर रोक लगा दी जाए।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Carter (`2007`) pairs the **Turing Test** (behavioral indistinguishability) against **Searle’s Chinese Room**: a person following English syntax manuals inside a locked room can pass a Chinese Turing Test without understanding a single word of Chinese (**syntax ≠ semantics**). Hence behavioral simulation (**Weak AI**) does not entail literal conscious mind (**Strong AI**).',
        teachingTakeaway:
          '**Carter (2007) / Searle:** **Behavioral indistinguishability (`Turing Test`)** proves syntactic fluency, **NOT semantic comprehension**.',
        explanationHi:
          'Carter (2007) दिखाते हैं कि Chinese Room में बैठा व्यक्ति चीनी भाषा समझे बिना ही नियमों की किताब देखकर चीनी सवालों के सही जवाब दे सकता है—मतलब `Turing Test` पास करना सिर्फ `syntax` दिखाता है, असली समझ (`semantics`) नहीं।',
        distractorAnalysis: {
          0: {
            trapName: 'Speed Misreading',
            whyTempting:
              'Confuses philosophical objections with hardware speed limits.',
            refutation:
              'Searle actually *grants* for the sake of argument that a machine could pass the Turing Test behaviorally—and shows why understanding still fails!',
          },
          1: {
            trapName: 'Connectionist Shortcut',
            whyTempting:
              'Thinks neural nets magically bypass the Chinese Room.',
            refutation:
              'Searle extends his critique to sub-symbolic connectionist weights (`Chinese Gym`), arguing formal numerical updates still lack intentional semantics.',
          },
          3: {
            trapName: 'Historical Fabrication',
            whyTempting:
              'Distorts Turing’s stance.',
            refutation:
              'Turing championed machine intelligence research via the Imitation Game (`1950`).',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Broussard (2018): Technochauvinism & Statistical Correlation',
        sourceAnchor: 'Meredith Broussard (2018), Artificial Unintelligence, pp. 87–121',
        stem: 'Evaluate the Assertion and Reason regarding **Meredith Broussard (2018)**:\n**Assertion [A]:** Relying uncritically on Machine Learning models to fix deep social problems (`like underfunded schools or poverty`) exemplifies **technochauvinism**.\n**Reason [R]:** Machine Learning models are mathematical pattern-finders trained on historical datasets (`often encoding past inequalities`) and optimize statistical correlations without causal or moral comprehension.',
        stemHi: '**Meredith Broussard (2018)** के संबंध में Assertion और Reason को परखें:\n**Assertion [A]:** गहरी सामाजिक समस्याओं (`जैसे कम फंड वाले स्कूल या गरीबी`) को ठीक करने के लिए बिना सोचे-समझे Machine Learning मॉडल पर भरोसा करना **technochauvinism** का उदाहरण है।\n**Reason [R]:** Machine Learning मॉडल ऐतिहासिक डेटासेट (`जिनमें अक्सर पिछली असमानताएं दर्ज होती हैं`) पर प्रशिक्षित गणितीय पैटर्न-खोजक हैं और बिना किसी कारण-कार्य या नैतिक समझ के सिर्फ सांख्यिकीय सहसंबंधों (correlations) को अनुकूलित करते हैं।',
        options: [
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, but [R] does NOT explain [A].',
          'Both [A] and [R] are true, and [R] is the correct philosophical and technical explanation of [A].',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] का स्पष्टीकरण नहीं करता।',
          '[A] और [R] दोनों सही हैं, और [R], [A] का बिल्कुल सही दार्शनिक और तकनीकी स्पष्टीकरण है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Broussard (`2018, pp. 87–121`) coins **technochauvinism** for the belief that technological computation always beats human or social reform (`[A]`). Why is that belief false (`[R]`)? Precisely because ML merely fits mathematical curves to flawed historical datasets without understanding social causes or human justice!',
        teachingTakeaway:
          '**Broussard’s Core Link:** `ML = statistical curve-fitting on imperfect past data` ⇒ treating it as a superior social panacea is **technochauvinism**.',
        explanationHi:
          'Broussard बताती हैं कि हर समस्या का हल तकनीक को मान लेना `technochauvinism` है—और इसकी वजह यही है कि ML सिर्फ पुराने डेटा के गणितीय पैटर्न पकड़ता है, उसके पास कोई नैतिक समझ या सामाजिक सुधार की शक्ति नहीं होती।',
        distractorAnalysis: {
          0: {
            trapName: 'Tech-Neutrality Illusion',
            whyTempting:
              'Assumes math models are completely unbiased even when misused.',
            refutation:
              '[R] accurately captures Broussard’s technical explanation of historical training data and correlation limits.',
          },
          1: {
            trapName: 'Technochauvinism Denial',
            whyTempting:
              'Agrees ML has limits yet endorses deploying it everywhere anyway.',
            refutation:
              'If [R] holds, elevating narrow math above social reform literally defines technochauvinism!',
          },
          2: {
            trapName: 'Disconnected Link',
            whyTempting:
              'Misses the causal bridge between ML mechanics and social misuse.',
            refutation:
              '[R] explains *specifically why* Broussard calls algorithmic solutionism misguided.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'ML Generalization, Overfitting & Socio-Technical Framing (`Broussard 2018; Coeckelbergh 2020`)',
        sourceAnchor: 'Broussard (2018, pp. 87–121); Coeckelbergh (2020, pp. 63–82)',
        stem: 'Consider three claims about **Machine Learning and AI** across Unit 1:\n(I) **Overfitting** happens when an ML model memorizes noisy quirks of its training set so tightly that its predictive accuracy collapses on fresh unseen data.\n(II) Because mathematical algorithms only process numbers, historical racial or socioeconomic biases in training records are automatically purified during gradient optimization.\n(III) **Coeckelbergh (2020)** views AI as a **socio-technical system** shaped by datasets, infrastructures, designers, and social institutions rather than isolated code.\nWhich statements are accurate?',
        stemHi: 'Unit 1 में **Machine Learning और AI** के बारे में दिए गए इन तीन दावों पर विचार करें:\n(I) **Overfitting** तब होता है जब एक ML मॉडल अपने ट्रेनिंग डेटा की बेमतलब की बारीकियों को इतनी सख्ती से रट लेता है कि नए अनदेखे डेटा पर उसकी सटीकता गिर जाती है।\n(II) क्योंकि गणितीय एल्गोरिदम केवल संख्याओं को प्रोसेस करते हैं, इसलिए ट्रेनिंग रिकॉर्ड में मौजूद ऐतिहासिक नस्लीय या सामाजिक-आर्थिक पक्षपात ग्रेडिएंट ऑप्टिमाइजेशन के दौरान अपने आप शुद्ध हो जाते हैं।\n(III) **Coeckelbergh (2020)** AI को अलग-थलग कोड के बजाय डेटासेट, बुनियादी ढांचे, डिजाइनरों और सामाजिक संस्थाओं से बने एक **socio-technical system** के रूप में देखते हैं।\nकौन-से कथन सही हैं?',
        options: [
          '(I) and (III) only',
          '(I) and (II) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I) और (III)',
          'केवल (I) और (II)',
          'केवल (II) और (III)',
          '(I), (II), और (III)',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statement (I) accurately characterizes **overfitting** (`memorizing training noise vs. generalizing`), and Statement (III) captures **Coeckelbergh’s (2020)** socio-technical framework. Statement (II) commits the central **technochauvinist myth** refuted by **Broussard (2018)**: mathematical optimization preserves and amplifies historical dataset bias rather than purifying it!',
        teachingTakeaway:
          '**ML Reality Check:** Overfitting breaks generalization; optimization **inherits** dataset bias; AI operates as a **socio-technical system**.',
        explanationHi:
          '(I) `overfitting` की सही परिभाषा है और (III) Coeckelbergh का `socio-technical` नज़रिया है। (II) बिल्कुल गलत है क्योंकि गणितीय एल्गोरिदम पुराने डेटा के पक्षपात को साफ नहीं करते, बल्कि उसे सीखकर आगे बढ़ाते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Math-Purification Fallacy',
            whyTempting:
              'Believes equations automatically scrub social prejudice.',
            refutation:
              'Statement (II) directly contradicts Broussard (`2018`): “garbage/bias in → garbage/bias out.”',
          },
          2: {
            trapName: 'Missed Overfitting',
            whyTempting:
              'Accepted (II) while catching (III).',
            refutation:
              'Overfitting (`I`) is a foundational ML failure mode, whereas (II) is demonstrably false.',
          },
          3: {
            trapName: 'Unfiltered “All True”',
            whyTempting:
              'Picked “all three” without checking (II)’s hidden reversal.',
            refutation:
              'Always verify whether a statement claims algorithms “purify” historical bias—Unit 1 and Unit 2 prove the opposite!',
          },
        },
      },
      {
        id: 'u1_q6',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Z. Song (2021): Philosophy & Machine Learning in Emotion Recognition',
        sourceAnchor: 'Z. Song (2021), Frontiers in Psychology, 12, 759485',
        stem: 'What philosophical limitation of purely pixel-based **facial expression emotion recognition (`ML`)** motivates **Z. Song’s (2021)** integration of **philosophy and machine learning theory**?',
        stemHi: 'केवल पिक्सल-आधारित **चेहरे के भावों से भावना पहचानने (`ML`)** की कौन-सी दार्शनिक सीमा **Z. Song (2021)** को **दर्शन और मशीन लर्निंग सिद्धांत** को जोड़ने के लिए प्रेरित करती है?',
        options: [
          'Digital cameras cannot photograph human faces unless the room is completely dark.',
          'Treating surface facial geometry as a one-to-one mirror of inner emotion ignores **philosophical theories of contextual appraisal, intentionality, and embodied meaning**—requiring conceptual integration rather than crude behavioral labeling (`while recognizing ML still models expression patterns, not lived qualia`).',
          'Human emotions have zero connection to facial expressions across any culture.',
          'Philosophy rejects using statistics or computer vision under any scientific circumstance.',
        ],
        optionsHi: [
          'डिजिटल कैमरे तब तक मानव चेहरों की तस्वीर नहीं ले सकते जब तक कमरा पूरी तरह अंधेरा न हो।',
          'चेहरे की सतही ज्यामिति को अंदरूनी भावना का सीधा आईना मान लेना **संदर्भगत मूल्यांकन, इरादे और शारीरिक अर्थ के दार्शनिक सिद्धांतों** की अनदेखी करता है—जिसके लिए सतही लेबलिंग के बजाय वैचारिक एकीकरण की जरूरत है (`यह मानते हुए कि ML अब भी जीवित qualia नहीं, बल्कि अभिव्यक्ति के पैटर्न मॉडल करता है`)।',
          'किसी भी संस्कृति में मानवीय भावनाओं का चेहरे के भावों से कोई संबंध नहीं होता।',
          'दर्शन किसी भी वैज्ञानिक परिस्थिति में सांख्यिकी या कंप्यूटर विज़न के उपयोग को खारिज करता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Song (`2021`) bridges philosophy of emotion and ML theory because pure geometric facial classification reduces complex, situated human emotions to rigid surface templates. Integrating philosophical insights into cognitive/contextual appraisal enriches modeling while preserving philosophical humility (`detecting expression correlates ≠ experiencing felt emotion`).',
        teachingTakeaway:
          '**Song (2021):** Philosophy helps ML avoid naive **surface-pixel behaviorism**, yet statistical detection remains distinct from lived **qualia**.',
        explanationHi:
          'Song (2021) दिखाते हैं कि भावनाएं सिर्फ चेहरे की लकीरें नहीं बल्कि संदर्भ और समझ से जुड़ी होती हैं; इसलिए दर्शन के सिद्धांतों को ML से जोड़ने से सतही व्यवहारवाद सुधरता है, हालांकि मशीन को फिर भी असली अनुभव (`qualia`) नहीं होता।',
        distractorAnalysis: {
          0: {
            trapName: 'Technical Absurdity',
            whyTempting:
              'Mock hardware claim.',
            refutation:
              'The issue is conceptual reductionism, not camera lighting.',
          },
          2: {
            trapName: 'Radical Relativism',
            whyTempting:
              'Overstates cultural variation.',
            refutation:
              'Song integrates expression signals with theory rather than denying any link between faces and emotion.',
          },
          3: {
            trapName: 'Anti-Science Caricature',
            whyTempting:
              'Assumes philosophy only attacks ML.',
            refutation:
              'Song (`2021`) explicitly proposes an *integrative* model combining philosophy and ML theory!',
          },
        },
      },
      {
        id: 'u1_q7',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Formalizing Syntax, Semantics & Weak vs. Strong AI (`Carter 2007; Coeckelbergh 2020`)',
        sourceAnchor: 'Matt Carter (2007); Mark Coeckelbergh (2020), pp. 63–82',
        stem: 'Let **S(x)** = “system x executes formal syntactic/statistical transformations,” **T(x)** = “system x passes a behavioral Turing Test,” and **U(x)** = “system x possesses grounded semantic understanding and consciousness.” Which formal thesis accurately captures **Searle’s Chinese Room (`Carter 2007`)** and **Coeckelbergh’s (`2020`)** critique of Strong AI?',
        stemHi: 'मान लें **S(x)** = “सिस्टम x औपचारिक सिंटैक्टिक/सांख्यिकीय परिवर्तन करता है,” **T(x)** = “सिस्टम x एक व्यावहारिक Turing Test पास करता है,” और **U(x)** = “सिस्टम x के पास वास्तविक अर्थपूर्ण समझ (semantic understanding) और चेतना है।” कौन-सा औपचारिक कथन **Searle के Chinese Room (`Carter 2007`)** और **Coeckelbergh (`2020`)** की Strong AI आलोचना को सटीक दिखाता है?',
        options: [
          '∀x [S(x) → U(x)] and ∀x [T(x) → U(x)]',
          '∀x [U(x) → ¬S(x)]',
          '∃x [S(x) ∧ T(x) ∧ ¬U(x)] — formal syntax and outward behavioral indistinguishability do NOT entail semantic understanding (`S ∧ T ⊬ U`).',
          '∀x [T(x) ↔ U(x)]',
        ],
        optionsHi: [
          'हमेशा सत्य: ∀x [S(x) → U(x)] और ∀x [T(x) → U(x)]',
          'हमेशा सत्य: ∀x [U(x) → ¬S(x)]',
          '∃x [S(x) ∧ T(x) ∧ ¬U(x)] — औपचारिक syntax और बाहरी व्यवहार में समानता का मतलब अपने आप semantic understanding नहीं होता (`S ∧ T ⊬ U`)।',
          'हमेशा सत्य: ∀x [T(x) ↔ U(x)]',
        ],
        correctIndex: 2,
        correctExplanation:
          'Both **Searle’s Chinese Room (`Carter 2007`)** and **Coeckelbergh (`2020`)** deny the entailment from formal computation (`S`) or behavioral passing (`T`) to genuine semantic understanding (`U`). Symbolically, there can exist a system `x` executing syntax and passing behavioral tests without conscious semantics: `∃x [S(x) ∧ T(x) ∧ ¬U(x)]` (`S ∧ T ⊬ U`).',
        teachingTakeaway:
          '**Formal Distinction:** **Weak AI** realizes `S(x) ∧ T(x)` without guaranteeing `U(x)` (`syntax + behavior ⊬ semantics`).',
        explanationHi:
          'Searle और Coeckelbergh दोनों यही कहते हैं कि एक ऐसा सिस्टम `x` हो सकता है जो नियम (`S`) भी चलाए और Turing Test (`T`) भी पास कर ले, लेकिन उसमें असली समझ (`U`) न हो—यानी `∃x [S(x) ∧ T(x) ∧ ¬U(x)]`।',
        distractorAnalysis: {
          0: {
            trapName: 'Strong AI / Hard Functionalism',
            whyTempting:
              'States the exact position Searle attacks.',
            refutation:
              'Claiming `S(x) → U(x)` is **Strong AI**, which the Chinese Room directly refutes.',
          },
          1: {
            trapName: 'Biological Exclusivism Fallacy',
            whyTempting:
              'Thinks understanding forbids any syntax.',
            refutation:
              'Humans can perform syntactic symbol steps while also possessing semantics (`U`); the argument rejects *sufficiency* of syntax, not compatibility!',
          },
          3: {
            trapName: 'Strict Turing Equivalence',
            whyTempting:
              'Biconditional version of behavioral functionalism.',
            refutation:
              'Making `T(x) ↔ U(x)` a logical equivalence erases the entire Chinese Room critique (`and denies non-verbal animal/embodied understanding`).',
          },
        },
      },
      {
        id: 'u1_q8',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Capstone Synthesis (`Coeckelbergh 2020; Broussard 2018; Carter 2007; Song 2021`)',
        sourceAnchor: 'SBC 6 Unit 1 Complete Reading Set',
        stem: 'Audit four advanced Unit 1 claims:\n(I) **GOFAI** models intelligence through explicit symbolic rules, whereas **Connectionism** distributes statistical representations across weighted neural networks (`Carter 2007`).\n(II) **Broussard (2018)** argues that because **Deep Learning** uses multiple hidden neural layers, it overcomes the dependence on historical training datasets and achieves genuine human common sense.\n(III) **Coeckelbergh (2020, pp. 63–82)** anchors human intelligence in **embodied, relational, situated life**, warning against treating statistical software as moral persons.\n(IV) **Z. Song (2021)** demonstrates that integrating **philosophical emotion theory** with **ML** addresses limitations in purely surface-level facial emotion classification.\nWhich combination holds true?',
        stemHi: 'Unit 1 के इन चार दावों की जांच करें:\n(I) **GOFAI** स्पष्ट प्रतीकात्मक नियमों से बुद्धिमत्ता को मॉडल करता है, जबकि **Connectionism** भारित कृत्रिम न्यूरल नेटवर्क्स में सांख्यिकीय प्रतिनिधित्व फैलाता है (`Carter 2007`)।\n(II) **Broussard (2018)** तर्क देती हैं कि चूँकि **Deep Learning** में कई छिपी हुई न्यूरल परतें होती हैं, इसलिए यह ऐतिहासिक ट्रेनिंग डेटासेट की निर्भरता से मुक्त होकर सच्ची मानवीय सूझबूझ (`common sense`) हासिल कर लेता है।\n(III) **Coeckelbergh (2020, pp. 63–82)** मानवीय बुद्धिमत्ता को **शारीरिक, संबंधपरक और परिस्थितिजन्य जीवन** में रखते हैं, और सांख्यिकीय सॉफ्टवेयर को नैतिक व्यक्ति मानने से आगाह करते हैं।\n(IV) **Z. Song (2021)** दिखाते हैं कि **भावनाओं के दार्शनिक सिद्धांत** को **ML** से जोड़ने पर सतही चेहरे की भावना पहचानने की कमियाँ दूर होती हैं।\nकौन-सा संयोजन सही है?',
        options: [
          '(I) and (II) only',
          '(I), (II), and (III) only',
          '(II), (III), and (IV) only',
          '(I), (III), and (IV) only',
        ],
        optionsHi: [
          'केवल (I) और (II)',
          'केवल (I), (II), और (III)',
          'केवल (II), (III), और (IV)',
          'केवल (I), (III), और (IV)',
        ],
        correctIndex: 3,
        correctExplanation:
          'Claims (I), (III), and (IV) faithfully synthesize Carter (`2007`), Coeckelbergh (`2020`), and Song (`2021`). Claim (II) is false: Broussard (`2018, pp. 87–121`) explicitly shows that Deep Learning—far from escaping training data or attaining common sense—requires *even larger* historical datasets and still learns statistical correlations rather than human meaning!',
        teachingTakeaway:
          '**Deep Learning Guard:** More hidden layers ≠ common sense or freedom from training data (`Broussard 2018`).',
        explanationHi:
          '(I), (III), और (IV) बिल्कुल सही हैं। (II) गलत है क्योंकि Broussard साफ कहती हैं कि Deep Learning में ज्यादा परतें होने से भी वह पुराने डेटा पर निर्भरता से मुक्त नहीं होता और न ही उसमें इंसानी `common sense` आती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Deep-Learning Magic',
            whyTempting:
              'Assumes “Deep” means conceptual depth.',
            refutation:
              'In ML, “deep” denotes stacked mathematical layers, not human philosophical comprehension (`II` is false).',
          },
          1: {
            trapName: 'Included False (II)',
            whyTempting:
              'Missed the contradiction inside (II) while spotting (I) and (III).',
            refutation:
              'Broussard (`2018`) specifically critiques hype claiming Deep Learning grants common sense.',
          },
          2: {
            trapName: 'Overlooked (I) & Included (II)',
            whyTempting:
              'Mixed up GOFAI/Connectionism with Deep Learning.',
            refutation:
              '(I) is textbook Carter (`2007`), while (II) directly contradicts Broussard (`2018`).',
          },
        },
      },

      // =========================================================================
      // UNIT 2 MCQs (u2_q1 – u2_q8)
      // =========================================================================
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Cathy O’Neil (2016, Ch. 5): Hallmarks of a Weapon of Math Destruction (WMD)',
        sourceAnchor: 'Cathy O’Neil (2016), Weapons of Math Destruction, Ch. 5',
        stem: 'According to **Cathy O’Neil (2016, Ch. 5 “Civilian Casualties: Justice in the Age of Big Data”)**, what three defining features turn an algorithmic scoring system (`such as predictive policing or recidivism risk models`) into a **Weapon of Math Destruction (`WMD`)**?',
        stemHi: '**Cathy O’Neil (2016, Ch. 5 “Civilian Casualties: Justice in the Age of Big Data”)** के अनुसार, कौन-सी तीन विशेषताएं किसी एल्गोरिदमिक स्कोरिंग सिस्टम (`जैसे predictive policing या अपराध दोहराने का जोखिम मॉडल`) को **Weapon of Math Destruction (`WMD`)** बना देती हैं?',
        options: [
          '**Opacity** (hidden black-box rules), **Scale** (mass deployment), and **Damage** (`self-reinforcing feedback loops harming vulnerable people`)',
          'Open-source transparency, tiny local sample size, and playful entertainment value',
          'Physical explosives, military hardware, and nuclear encryption',
          'Manual handwriting, poetic ambiguity, and zero numerical inputs',
        ],
        optionsHi: [
          '**Opacity** (छिपे हुए ब्लैक-बॉक्स नियम), **Scale** (बड़े पैमाने पर उपयोग), और **Damage** (`कमजोर लोगों को नुकसान पहुँचाने वाले आत्म-पुष्टिकारक feedback loops`)',
          'ओपन-सोर्स पारदर्शिता, छोटा स्थानीय सैंपल आकार, और मज़ेदार मनोरंजन मूल्य',
          'भौतिक विस्फोटक, सैन्य हार्डवेयर, और परमाणु एन्क्रिप्शन',
          'हाथ की लिखावट, काव्यात्मक अस्पष्टता, और शून्य संख्यात्मक इनपुट',
        ],
        correctIndex: 0,
        correctExplanation:
          'O’Neil (`2016`) defines **WMDs** cleanly via **Opacity, Scale, and Damage**: unlike transparent small-scale models (`say, a baseball statistician’s batting table`), criminal-justice risk scores and predictive policing models hide behind proprietary secrecy, govern millions of lives, and trap marginalized neighborhoods inside **pernicious feedback loops**!',
        teachingTakeaway:
          '**WMD Triad (`O’Neil 2016`):** **Opacity + Scale + Damage** ⇒ self-fulfilling algorithmic injustice.',
        explanationHi:
          'O’Neil (2016) **WMDs** को इन तीन कसौटियों से पहचानती हैं: **Opacity** (लोग समझ न सकें कि स्कोर कैसे बना), **Scale** (लाखों लोगों पर लागू हो), और **Damage** (यह गरीब व कमजोर तबकों की जिंदगी बर्बाद करे)।',
        distractorAnalysis: {
          1: {
            trapName: 'Anti-WMD Features',
            whyTempting:
              'Lists benign model traits.',
            refutation:
              'Transparency and small non-damaging scope are the *opposite* of a WMD!',
          },
          2: {
            trapName: 'Literal Metaphor Error',
            whyTempting:
              'Takes “Weapon of Math Destruction” literally as military ordnance.',
            refutation:
              'O’Neil’s pun names *civilian statistical models* causing social and democratic harm.',
          },
          3: {
            trapName: 'Non-Computational Distractor',
            whyTempting:
              'Invents non-algorithmic traits.',
            refutation:
              'WMDs are automated Big Data models, not handwritten poetry.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Friedman, Kahn & Borning (2002): Value Sensitive Design Methodology',
        sourceAnchor: 'Batya Friedman, Peter Kahn & Alan Borning (2002), Value Sensitive Design',
        stem: 'In **Friedman, Kahn & Borning (2002)**, what **tripartite iterative methodology** defines **Value Sensitive Design (`VSD`)** for embedding human values into technological systems?',
        stemHi: '**Friedman, Kahn & Borning (2002)** में, तकनीकी प्रणालियों में मानवीय मूल्यों को शामिल करने के लिए **Value Sensitive Design (`VSD`)** की कौन-सी **त्रि-आयामी पुनरावृत्तीय पद्धति (tripartite iterative methodology)** बताई गई है?',
        options: [
          'Marketing, Monetization, and Legal Immunity investigations',
          '**Conceptual** (identifying values and direct/indirect stakeholders), **Empirical** (studying lived human contexts and reactions), and **Technical** (analyzing how system architecture supports or hinders those values)',
          'Speed, Storage Compression, and Hardware Overclocking',
          'Post-Deployment Apology, Public Relations, and Financial Fines',
        ],
        optionsHi: [
          'मार्केटिंग, मुद्रीकरण (Monetization), और कानूनी छूट की जांच',
          '**Conceptual** (मूल्यों और प्रत्यक्ष/अप्रत्यक्ष हितधारकों की पहचान), **Empirical** (इंसानों के वास्तविक संदर्भ और प्रतिक्रिया का अध्ययन), और **Technical** (सिस्टम की बनावट उन मूल्यों में मदद करती है या बाधा डालती है, इसका विश्लेषण)',
          'स्पीड, स्टोरेज कम्प्रेशन, और हार्डवेयर ओवरक्लॉकिंग',
          'तैनाती के बाद माफी, जनसंपर्क, और आर्थिक जुर्माना',
        ],
        correctIndex: 1,
        correctExplanation:
          'Friedman, Kahn & Borning (`2002`) structure **Value Sensitive Design** around three mutually informing investigations—**Conceptual, Empirical, and Technical**—so engineers account proactively for both **direct users** and **indirectly affected stakeholders** (`e.g., bystanders, communities`) throughout design.',
        teachingTakeaway:
          '**VSD (`Friedman et al. 2002`):** **Conceptual + Empirical + Technical** tripartite loop accounting for direct and indirect stakeholders.',
        explanationHi:
          'Friedman आदि (2002) ने VSD को **Conceptual, Empirical, और Technical** नाम के तीन आपस में जुड़े चरणों में बाँटा है ताकि प्रत्यक्ष और अप्रत्यक्ष दोनों तरह के उपयोगकर्ताओं के मूल्यों का ध्यान रखा जा सके।',
        distractorAnalysis: {
          0: {
            trapName: 'Corporate Optimization Trap',
            whyTempting:
              'Describes commercial product funnels.',
            refutation:
              'VSD explicitly prioritizes moral values (`privacy, fairness, human welfare`) over pure monetization or liability evasion.',
          },
          2: {
            trapName: 'Pure Engineering Reduction',
            whyTempting:
              'Lists standard computer-engineering metrics.',
            refutation:
              'VSD bridges *philosophical* (`Conceptual`) and *social* (`Empirical`) inquiry with *Technical* architecture.',
          },
          3: {
            trapName: 'Retroactive Ethics Washing',
            whyTempting:
              'Sounds like corporate crisis management.',
            refutation:
              'VSD embeds values *proactively during design*, not via apologies after harm occurs.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Mark Coeckelbergh (2016): Moral Phenomenology of Self-Driving Cars',
        sourceAnchor: 'Mark Coeckelbergh (2016), Applied Artificial Intelligence, 30(8), 748–757',
        stem: 'Why does **Mark Coeckelbergh (2016)** shift the ethics of **self-driving cars** from standard **“trolley problem” thought experiments** toward **moral phenomenology**?',
        stemHi: '**Mark Coeckelbergh (2016)** **सेल्फ-ड्राइविंग कारों** की नैतिकता को सामान्य **“trolley problem” जैसे काल्पनिक प्रयोगों** से हटाकर **moral phenomenology** की तरफ क्यों ले जाते हैं?',
        options: [
          'Because self-driving cars mathematically forbid brakes from stopping before pedestrians.',
          'Because legal courts have banned all discussions of algorithmic responsibility since 2016.',
          'Because abstract trolley dilemmas miss how automation transforms the driver’s **embodied, lived experience of control, attention, skill, and relational care**—creating practical **responsibility gaps** when human and machine agency interweave.',
          'Because trolley problems prove human drivers are always 100% morally infallible.',
        ],
        optionsHi: [
          'क्योंकि सेल्फ-ड्राइविंग कारें गणितीय रूप से पैदल यात्रियों के सामने ब्रेक लगाने से रोकती हैं।',
          'क्योंकि अदालतों ने 2016 से एल्गोरिदमिक जिम्मेदारी पर सभी चर्चाओं पर प्रतिबंध लगा दिया है।',
          'क्योंकि अमूर्त ट्रॉली दुविधाएं यह नहीं देख पातीं कि ऑटोमेशन ड्राइवर के **नियंत्रण, ध्यान, कौशल और संबंधपरक देखभाल के जीवित अनुभव** को कैसे बदलता है—जिससे इंसान व मशीन की एजेंसी मिलने पर व्यावहारिक **responsibility gaps** पैदा होते हैं।',
          'क्योंकि ट्रॉली समस्याएं साबित करती हैं कि मानव ड्राइवर हमेशा 100% नैतिक रूप से अचूक होते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Coeckelbergh (`2016`) argues that reducing autonomous vehicle ethics to hypothetical trolley choices (`hit 1 vs. 5`) ignores real-world **moral phenomenology**: automation detaches human bodies from road friction and sustained attention, fracturing control and creating **responsibility gaps** (`who is answerable when shared human–machine systems fail?`).',
        teachingTakeaway:
          '**Coeckelbergh (2016):** Look past hypothetical trolley puzzles to **lived embodied interface agency** and **responsibility gaps**.',
        explanationHi:
          'Coeckelbergh (2016) बताते हैं कि सिर्फ ’1 को मारें या 5 को’ जैसी ट्रॉली पहेलियाँ असल जिंदगी से कटी हैं; असल सवाल यह है कि ऑटोमेशन से ड्राइवर का सड़क से जुड़ाव, कौशल और जिम्मेदारी की भावना (`moral phenomenology`) कैसे बदलती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Silly Hardware Claim',
            whyTempting:
              'Caricatures automated braking.',
            refutation:
              'Autonomous vehicles obviously brake; the philosophical puzzle concerns shared control and moral agency.',
          },
          1: {
            trapName: 'Factual Fabrication',
            whyTempting:
              'Invents legal history.',
            refutation:
              'Legal and philosophical responsibility debates over autonomous vehicles have intensified, not vanished.',
          },
          3: {
            trapName: 'Human-Infallibility Myth',
            whyTempting:
              'Assumes critiquing automation idealizes humans.',
            refutation:
              'Coeckelbergh acknowledges human error while showing how semi-automation introduces *new* hybrid responsibility gaps.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Buolamwini & Gebru (2018): Gender Shades & Intersectional Bias',
        sourceAnchor: 'Joy Buolamwini & Timnit Gebru (2018), “Gender Shades”, PMLR, pp. 77–91',
        stem: 'What landmark empirical discovery did **Joy Buolamwini & Timnit Gebru (2018, *Gender Shades*)** make when auditing commercial automated facial-analysis and gender-classification systems?',
        stemHi: 'व्यावसायिक स्वचालित चेहरे-विश्लेषण और लिंग-वर्गीकरण प्रणालियों का ऑडिट करते समय **Joy Buolamwini & Timnit Gebru (2018, *Gender Shades*)** ने कौन-सी ऐतिहासिक अनुभवजन्य खोज की?',
        options: [
          'Commercial vision models scored identically 99.9% accurate across every demographic subgroup.',
          'Facial-recognition accuracy depended solely on camera lens price rather than training dataset diversity.',
          'Commercial AI performed worst on lighter-skinned male faces because training benchmarks over-represented darker-skinned women.',
          'Evaluating models on **disaggregated intersectional subgroups** (`skin type × gender`) exposed massive accuracy disparities, with **darker-skinned females** suffering dramatically higher error rates than **lighter-skinned males**.',
        ],
        optionsHi: [
          'व्यावसायिक विज़न मॉडल हर जनसांख्यिकीय उपसमूह में एक समान 99.9% सटीक थे।',
          'चेहरे की पहचान की सटीकता ट्रेनिंग डेटासेट की विविधता के बजाय केवल कैमरा लेंस की कीमत पर निर्भर थी।',
          'व्यावसायिक AI ने हल्की त्वचा वाले पुरुषों के चेहरों पर सबसे खराब प्रदर्शन किया क्योंकि ट्रेनिंग बेंचमार्क में गहरी त्वचा वाली महिलाओं की भरमार थी।',
          '**अलग-अलग इंटरसेक्शनल उपसमूहों** (`त्वचा का प्रकार × लिंग`) पर मॉडल को परखने से भारी सटीकता अंतर सामने आया, जिसमें **गहरी त्वचा वाली महिलाओं** के मामले में **हल्की त्वचा वाले पुरुषों** की तुलना में गलतियों की दर बहुत ज्यादा थी।',
        ],
        correctIndex: 3,
        correctExplanation:
          'In *Gender Shades* (`2018`), Buolamwini & Gebru introduced the intersectionally balanced Pilot Parliaments Benchmark using the Fitzpatrick skin-type scale and demonstrated that commercial classifiers masked catastrophic failure on **darker-skinned women** (up to ~34.7% error vs. <1% on lighter-skinned men) behind deceptive aggregate accuracy scores.',
        teachingTakeaway:
          '**Gender Shades (`2018`):** Aggregate accuracy conceals **intersectional disparity** (`skin color × gender`); audit subgroups separately!',
        explanationHi:
          '*Gender Shades* (2018) ने दिखाया कि कुल औसत सटीकता अच्छी दिखने के बावजूद जब डेटा को `skin type × gender` में बाँटकर देखा गया, तो गहरी त्वचा वाली महिलाओं पर एल्गोरिदम सबसे ज्यादा फेल हो रहे थे।',
        distractorAnalysis: {
          0: {
            trapName: 'Aggregate Illusion',
            whyTempting:
              'Echoes vendor marketing claims (`“95%+ accurate!”`).',
            refutation:
              'Vendor headline numbers masked dramatic demographic gaps exposed by intersectional evaluation.',
          },
          1: {
            trapName: 'Hardware Alibi',
            whyTempting:
              'Blames cheap cameras instead of data.',
            refutation:
              'Disparities persisted across standardized high-quality parliamentary portraits due to skewed training sets (`lighter/male`).',
          },
          2: {
            trapName: 'Demographic Reversal',
            whyTempting:
              'Swaps exact over-/under-represented groups.',
            refutation:
              'Datasets overwhelmingly over-represented *lighter-skinned males*, producing the highest error on *darker-skinned females*.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Sasha Costanza-Chock (2018): Intersectional Design Justice vs. Neutral User Models',
        sourceAnchor: 'Sasha Costanza-Chock (2018), Design Justice (DRS International Conference)',
        stem: 'Examine the Assertion and Reason regarding **Sasha Costanza-Chock (2018, *Design Justice*)**:\n**Assertion [A]:** Design Justice argues that simply asking elite tech engineers to “feel empathy” for a generic abstract user fails to prevent algorithmic harm.\n**Reason [R]:** Grounded in **intersectional feminist theory**, Design Justice asks *who participates in design decisions, whose lived knowledge counts as expertise, and how benefits and burdens distribute across structural matrices of power* (`race, class, gender, disability`).',
        stemHi: '**Sasha Costanza-Chock (2018, *Design Justice*)** के संबंध में Assertion और Reason को परखें:\n**Assertion [A]:** Design Justice का तर्क है कि केवल बड़े टेक इंजीनियरों से एक सामान्य अमूर्त उपयोगकर्ता के लिए ’सहानुभूति महसूस करने’ को कह देने से एल्गोरिदमिक नुकसान नहीं रुकता।\n**Reason [R]:** **Intersectional feminist theory** पर आधारित Design Justice यह पूछता है कि *डिजाइन के फैसलों में कौन शामिल है, किसके जीवित अनुभव को विशेषज्ञता माना जाता है, और सत्ता के ढांचे (`जाति, वर्ग, लिंग, दिव्यांगता`) में लाभ व बोझ कैसे बंटते हैं*।',
        options: [
          'Both [A] and [R] are true, and [R] explains [A] accurately.',
          'Both [A] and [R] are true, but [R] has no relation to [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] का सटीक स्पष्टीकरण करता है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R] का [A] से कोई संबंध नहीं है।',
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Costanza-Chock (`2018`) critiques top-down “designer empathy” for an imaginary unmarked default user (`typically able-bodied, affluent, light-skinned, male`) because unexamined design defaults reproduce structural marginalization (`[A]`). **Design Justice** remedies this via intersectional participatory co-design led by impacted communities (`[R]`).',
        teachingTakeaway:
          '**Design Justice (`Costanza-Chock 2018`):** Replace top-down “default user” assumptions with **intersectional community co-governance**.',
        explanationHi:
          'Costanza-Chock (2018) सिर्फ ऊपर से ’सहानुभूति’ दिखाने के बजाय सत्ता और भागीदारी के सवाल उठाती हैं—कि जिन समुदायों पर तकनीक का असर पड़ता है, वे खुद डिजाइन की प्रक्रिया में शामिल होने चाहिए।',
        distractorAnalysis: {
          1: {
            trapName: 'Disconnected Reason Trap',
            whyTempting:
              'Accepts both claims separately.',
            refutation:
              '[R] explicitly provides the intersectional power analysis explaining *why* generic designer empathy falls short in [A].',
          },
          2: {
            trapName: 'Anti-Intersectional Misreading',
            whyTempting:
              'Denies Costanza-Chock’s feminist framework.',
            refutation:
              'The subtitle itself is literally *“towards an intersectional feminist framework for design theory and practice.”*',
          },
          3: {
            trapName: 'Empathy-Is-Enough Illusion',
            whyTempting:
              'Defends top-down empathy workshops.',
            refutation:
              'Design Justice insists lived community accountability must replace unchallenged elite assumptions.',
          },
        },
      },
      {
        id: 'u2_q6',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Shannon Vallor (2024, pp. 133–160): “The Empathy Box” in The AI Mirror',
        sourceAnchor: 'Shannon Vallor (2024), The AI Mirror, “The Empathy Box”, pp. 133–160',
        stem: 'In **Shannon Vallor’s (2024)** *The AI Mirror* (“The Empathy Box”, pp. 133–160), what moral danger arises when humans treat AI interfaces as effortless **empathy machines or relational replacements**?',
        stemHi: '**Shannon Vallor (2024)** की *The AI Mirror* (“The Empathy Box”, pp. 133–160) में, जब इंसान AI इंटरफेस को सहज **सहानुभूति की मशीन या रिश्तों का विकल्प** मानने लगते हैं तो कौन-सा नैतिक खतरा पैदा होता है?',
        options: [
          'AI systems feel overwhelming physical exhaustion when listening to human problems.',
          'Because AI mirrors past human data rather than exercising real moral care, relying on smooth artificial “empathy” risks **moral and empathic deskilling**—atrophying the patient human virtues forged only through vulnerable mutual relationships.',
          'Empathy is a purely mathematical equation that AI solves better than any human parent or friend.',
          'Using AI mirrors guarantees humans will immediately become more courageous and self-sacrificing citizens.',
        ],
        optionsHi: [
          'इंसानों की समस्याएं सुनते समय AI सिस्टम भारी शारीरिक थकान महसूस करते हैं।',
          'क्योंकि AI सच्ची नैतिक देखभाल करने के बजाय सिर्फ पुराने मानवीय डेटा को आईने की तरह दिखाता है, इसलिए नकली AI ’सहानुभूति’ पर निर्भर रहने से **moral और empathic deskilling** का खतरा बढ़ता है—जिससे वे मानवीय सद्गुण कमजोर पड़ते हैं जो सिर्फ असुरक्षित आपसी रिश्तों में ही बनते हैं।',
          'सहानुभूति एक शुद्ध गणितीय समीकरण है जिसे AI किसी भी माता-पिता या दोस्त से बेहतर हल करता है।',
          'AI दर्पणों का उपयोग करने से गारंटी है कि इंसान तुरंत अधिक साहसी और आत्म-बलिदानी नागरिक बन जाएंगे।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Drawing on Philip K. Dick’s *Empathy Box* metaphor, **Vallor (2024, pp. 133–160)** argues that AI reflects our statistical past back to us without genuine feeling or shared vulnerability. Substituting frictionless AI companions or algorithmic feeds for messy human relationships weakens the **moral muscles** (`patience, attentiveness, solidarity`) needed for human flourishing.',
        teachingTakeaway:
          '**Vallor (2024, The AI Mirror):** AI simulates mirror-reflections, not real care—over-reliance risks **empathic deskilling**.',
        explanationHi:
          'Vallor (2024) समझाती हैं कि AI सिर्फ हमारे पुराने डेटा का एक आईना है, उसमें असली संवेदना नहीं है; इसलिए बिना किसी उलझन वाले AI साथी पर निर्भर होने से हमारी असली मानवीय सहानुभूति (`empathic deskilling`) कुंद पड़ सकती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Machine Suffering Fiction',
            whyTempting:
              'Anthropomorphizes AI fatigue.',
            refutation:
              'Vallor warns about *human* moral atrophy, not tired chatbots.',
          },
          2: {
            trapName: 'Algorithmic Empathy Myth',
            whyTempting:
              'Confuses statistical sentiment output with genuine care.',
            refutation:
              'Vallor explicitly rejects reducing moral empathy to predictive pattern matching.',
          },
          3: {
            trapName: 'Utopian Reversal',
            whyTempting:
              'Assumes all tech automatically cultivates virtue.',
            refutation:
              'Vallor’s central thesis warns against passive moral mirror-dependency!',
          },
        },
      },
      {
        id: 'u2_q7',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Dark Patterns (Gray & Mildner 2023) & Child–Robot Ethics (Singh et al. 2023)',
        sourceAnchor: 'Gray & Mildner (2023); Singh et al. (2023), Int. J. Social Robotics 15(12)',
        stem: 'Inspect three Unit 2 frontier claims on **Human–Machine Interfaces**:\n(I) **Gray & Mildner (2023)** develop a transdisciplinary **Ontology of Dark Patterns** showing how manipulative UI/UX designs (`nagging, obstruction, sneaking, forced action`) distort user choice architecture.\n(II) **Singh et al. (2023)** find that deploying social robots with children in **under-resourced communities** raises zero ethical concerns once the robot speaks loudly.\n(III) **Singh et al. (2023)** warn that child–robot interactions in under-resourced settings involve heightened risks around **illusory emotional reciprocity, pressured consent, privacy fragility, and cultural or infrastructural mismatch**.\nWhich statements are valid?',
        stemHi: '**Human–Machine Interfaces** पर Unit 2 के इन तीन आधुनिक दावों की जांच करें:\n(I) **Gray & Mildner (2023)** **Dark Patterns का एक बहु-विषयक वर्गीकरण (Ontology)** विकसित करते हैं, जो दिखाता है कि कैसे हेरफेर करने वाले UI/UX डिजाइन (`nagging, obstruction, sneaking, forced action`) उपयोगकर्ता के चुनने की आज़ादी को विकृत करते हैं।\n(II) **Singh et al. (2023)** पाते हैं कि **कम संसाधन वाले समुदायों** में बच्चों के साथ सोशल रोबोट का उपयोग करने पर कोई नैतिक चिंता नहीं उठती, बशर्ते रोबोट जोर से बोले।\n(III) **Singh et al. (2023)** चेतावनी देते हैं कि कम संसाधन वाली जगहों में बच्चे–रोबोट संवाद में **भ्रामक भावनात्मक जुड़ाव, दबाव वाली सहमति, गोपनीयता की कमजोरी और सांस्कृतिक या ढांचागत बेमेल** के बढ़े हुए जोखिम होते हैं।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) and (III) only',
          '(I) and (III) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II) और (III)',
          'केवल (I) और (III)',
          '(I), (II), और (III)',
        ],
        correctIndex: 2,
        correctExplanation:
          '(I) accurately summarizes **Gray & Mildner (2023)** on manipulative UI choice architecture, and (III) captures the core ethical findings of **Singh et al. (2023)** on child–robot interactions in under-resourced communities. Statement (II) is blatantly false—loud speech solves none of the structural, consent, privacy, or cultural ethics issues!',
        teachingTakeaway:
          '**HMI Ethics Frontier:** **Dark Patterns (`Gray & Mildner 2023`)** manipulate adult choice architecture; **CRI in under-resourced communities (`Singh et al. 2023`)** demands heightened consent, privacy, and cultural care.',
        explanationHi:
          '(I) Gray & Mildner (2023) के Dark Patterns को और (III) Singh et al. (2023) की कम संसाधन वाले क्षेत्रों में बच्चों और रोबोट से जुड़ी नैतिक चिंताओं को सही दिखाता है। (II) साफ तौर पर गलत है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Global CRI Ethics',
            whyTempting:
              'Caught Gray & Mildner while skipping Singh et al.',
            refutation:
              '(III) directly reflects Singh et al.’s (`2023`) published ethical analysis.',
          },
          1: {
            trapName: 'Self-Contradictory Pair',
            whyTempting:
              'Missed that (II) denies (III).',
            refutation:
              'Saying “raises zero ethical concerns” in (II) directly contradicts (III)!',
          },
          3: {
            trapName: 'Uncritical All-True',
            whyTempting:
              'Failed to catch the absurdity in (II).',
            refutation:
              'Volume never resolves consent, privacy, or infrastructural inequity.',
          },
        },
      },
      {
        id: 'u2_q8',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Formalizing O’Neil’s Feedback-Loop Fallacy & Proxy Injustice',
        sourceAnchor: 'Cathy O’Neil (2016, Ch. 5); Buolamwini & Gebru (2018)',
        stem: 'Let **P(g)** mean “historical arrest proxies over-flag group g (`due to unequal past policing`),” **M(g)** mean “the predictive algorithm assigns higher risk scores to g,” **S(g)** mean “police concentrate patrols on g generating new arrests,” and **O** mean “the algorithm is genuinely objective and unbiased.” Which formal structure exposes **O’Neil’s (2016, Ch. 5) WMD feedback-loop fallacy**?',
        stemHi: 'मान लें **P(g)** = “ऐतिहासिक गिरफ्तारी के आंकड़े (`असमान पुरानी पुलिसिंग के कारण`) समूह g को ज्यादा चिह्नित करते हैं,” **M(g)** = “भविष्यवाणी करने वाला एल्गोरिदम g को ऊँचा जोखिम स्कोर देता है,” **S(g)** = “पुलिस g पर गश्त केंद्रित करती है जिससे नई गिरफ्तारियां होती हैं,” और **O** = “एल्गोरिदम सचमुच वस्तुनिष्ठ और निष्पक्ष है।” कौन-सा औपचारिक ढांचा **O’Neil (2016, Ch. 5) के WMD feedback-loop भ्रम** को उजागर करता है?',
        options: [
          'P(g) → O (`historical arrest disparity guarantees algorithmic objectivity`)',
          'M(g) → ¬S(g) (`high risk scores eliminate future patrols`)',
          'O ↔ ¬P(g) whenever software code is kept secret (`Opacity guarantees fairness`)',
          '[P(g) → M(g)] ∧ [M(g) → S(g)] ∧ [S(g) → P′(g)], showing that **self-fulfilling proxy amplification (`S(g) → P′(g)`)** refutes **O** (`confusing cyclical confirmation with neutral objectivity`).',
        ],
        optionsHi: [
          'P(g) → O (`ऐतिहासिक गिरफ्तारी असमानता एल्गोरिदमिक निष्पक्षता की गारंटी देती है`)',
          'M(g) → ¬S(g) (`ऊंचे जोखिम स्कोर भविष्य की गश्त को खत्म कर देते हैं`)',
          'O ↔ ¬P(g) जब भी सॉफ्टवेयर कोड गुप्त रखा जाए (`Opacity निष्पक्षता की गारंटी देती है`)',
          '[P(g) → M(g)] ∧ [M(g) → S(g)] ∧ [S(g) → P′(g)], जो दिखाता है कि **आत्म-पुष्टिकारक प्रॉक्सी विस्तार (`S(g) → P′(g)`)** **O** का खंडन करता है (`चक्रिय पुष्टि को तटस्थ निष्पक्षता मानने की भूल`)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'This formal chain expresses O’Neil’s (`2016, Ch. 5`) exact feedback loop: unequal past arrest proxies (`P`) bias model risk scores (`M`), which redirect patrol surveillance (`S`), generating amplified new arrests (`P′`) that circularly “validate” the model! Treating that closed loop as objective proof (`O`) commits the **WMD proxy-validation fallacy**.',
        teachingTakeaway:
          '**Formal WMD Loop:** `Unequal Proxy (P) → Risk Score (M) → Targeted Policing (S) → Amplified Arrests (P′)` ≠ objective ground truth!',
        explanationHi:
          'यह श्रृंखला O’Neil के WMD फीडबैक लूप को सटीक दिखाती है: पुरानी असमान गिरफ्तारियाँ (`P`) मॉडल स्कोर (`M`) बढ़ाती हैं, जिससे वहां पुलिस गश्त (`S`) बढ़ती है और नई गिरफ्तारियाँ (`P′`) निकलती हैं—जो गोल घूमकर उसी पक्षपात को ’सच्चाई’ साबित करती हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Proxy-Equals-Truth Fallacy',
            whyTempting:
              'Assumes arrest records equal objective crime rates.',
            refutation:
              'O’Neil proves arrest proxies reflect *policing choices*, not pure crime distribution.',
          },
          1: {
            trapName: 'Arrow Reversal',
            whyTempting:
              'Inverts how predictive policing operates.',
            refutation:
              'High predicted risk *increases* patrols (`S`), driving more arrests.',
          },
          2: {
            trapName: 'Opacity-Fairness Myth',
            whyTempting:
              'Confuses secrecy with neutrality.',
            refutation:
              'Opacity blocks auditing and appeal—it is a core hallmark of a **WMD**, never a safeguard of objectivity!',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1: AI Paradigms, ML & Philosophical Critiques',
        instruction: 'Match each Unit 1 thinker or technical concept accurately with its core thesis.',
        instructionHi:
          'Unit 1 के प्रत्येक विचारक या तकनीकी अवधारणा को उसके मुख्य सिद्धांत से सटीक मिलाएं।',
        columnAHeader: 'Thinker / AI Concept',
        columnBHeader: 'Philosophical & Technical Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Mark Coeckelbergh (2020, “The Technology”)',
            right: 'AI is narrow socio-technical computation lacking embodied human consciousness and moral interiority',
            rationale: 'Reframes AI ethics away from sci-fi AGI toward real-world datasets, hardware, and institutions.',
            rationaleHi:
              'Mark Coeckelbergh (2020) कहते हैं कि आज का AI चेतन AGI नहीं, बल्कि शरीर और नैतिकता से रहित एक `narrow socio-technical computation` है।',
          },
          {
            id: 'p2',
            left: 'Meredith Broussard (2018) — Technochauvinism',
            right: 'Ideological belief that mathematical or algorithmic fixes are always superior to human and social solutions',
            rationale: 'Exposed through Machine Learning mechanics showing models merely optimize patterns on historical training data.',
            rationaleHi:
              'Meredith Broussard (2018) की `Technochauvinism` यह गलत धारणा है कि कोड और गणित हमेशा इंसानी व सामाजिक समाधानों से बेहतर होते हैं।',
          },
          {
            id: 'p3',
            left: 'GOFAI vs. Connectionism (Carter 2007)',
            right: 'Explicit symbolic IF-THEN rule processing contrasted with weighted artificial neural networks',
            rationale: 'Maps the two historical architectures underlying philosophy of AI debates.',
            rationaleHi:
              '`GOFAI vs. Connectionism` (Carter 2007) स्पष्ट `IF–THEN` प्रतीकात्मक नियमों और भारित कृत्रिम न्यूरल नेटवर्क्स के बीच का अंतर दिखाता है।',
          },
          {
            id: 'p4',
            left: 'Searle’s Chinese Room (Carter 2007)',
            right: 'Demonstrates that syntactic symbol manipulation sufficient for a Turing Test does not entail semantic understanding',
            rationale: 'Separates behavioral simulation (Weak AI) from grounded intentional comprehension (Strong AI).',
            rationaleHi:
              '`Searle’s Chinese Room` (Carter 2007) साबित करता है कि Turing Test पास करने वाला `syntax` अपने आप `semantic understanding` नहीं लाता।',
          },
          {
            id: 'p5',
            left: 'Z. Song (2021) — Affective ML',
            right: 'Integrates philosophical theories of emotion and context with machine learning for facial expression recognition',
            rationale: 'Corrects crude pixel-behaviorism while acknowledging pattern detection differs from felt qualia.',
            rationaleHi:
              'Z. Song (2021) चेहरे के भावों की ML पहचान में सतही पिक्सल-व्यवहारवाद को सुधारने के लिए भावनाओं के दार्शनिक सिद्धांतों को जोड़ते हैं।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Advanced',
        title: 'Unit 2: Algorithmic Justice, Moral Phenomenology & Design Frameworks',
        instruction: 'Match each Unit 2 thinker or framework precisely with its core analytical contribution.',
        instructionHi:
          'Unit 2 के प्रत्येक विचारक या ढांचे को उसके मुख्य विश्लेषणात्मक योगदान से सटीक मिलाएं।',
        columnAHeader: 'Thinker / Framework',
        columnBHeader: 'Core Ethical & Design Thesis',
        pairs: [
          {
            id: 'p1',
            left: 'Cathy O’Neil (2016, WMD Ch. 5)',
            right: 'Opaque, scaled predictive policing and recidivism models create self-fulfilling injustice loops from biased proxies',
            rationale: 'Defines Weapons of Math Destruction via Opacity, Scale, and Damage.',
            rationaleHi:
              'Cathy O’Neil (2016, WMD Ch. 5) दिखाती हैं कि Opacity, Scale और Damage वाले मॉडल पक्षपाती `proxies` से अन्याय के फीडबैक लूप बनाते हैं।',
          },
          {
            id: 'p2',
            left: 'Mark Coeckelbergh (2016, Self-Driving Cars)',
            right: 'Automation alters lived embodied agency (moral phenomenology) and opens shared responsibility gaps',
            rationale: 'Moves beyond abstract trolley dilemmas to how interfaces reshape human care and control.',
            rationaleHi:
              'Mark Coeckelbergh (2016) अमूर्त ट्रॉली पहेलियों से आगे बढ़कर ऑटोमेशन से बदलते शारीरिक अनुभव (`moral phenomenology`) और `responsibility gaps` पर बात करते हैं।',
          },
          {
            id: 'p3',
            left: 'Buolamwini & Gebru (2018, Gender Shades)',
            right: 'Intersectional audits expose sharp facial-classification error disparities harming darker-skinned females',
            rationale: 'Proves aggregate accuracy headlines conceal severe demographic failures.',
            rationaleHi:
              'Buolamwini & Gebru (2018, *Gender Shades*) इंटरसेक्शनल ऑडिट के जरिए दिखाती हैं कि चेहरे की पहचान वाले AI में गहरी त्वचा वाली महिलाओं पर सबसे ज्यादा गलतियाँ होती हैं।',
          },
          {
            id: 'p4',
            left: 'Friedman et al. (2002) vs. Costanza-Chock (2018)',
            right: 'Tripartite VSD (Conceptual, Empirical, Technical) contrasted with intersectional feminist community-led Design Justice',
            rationale: 'Highlights the shift from proactive designer value-modeling to structural power sharing.',
            rationaleHi:
              'Friedman et al. (2002) के तीन-चरणीय `VSD` के मुकाबले Costanza-Chock (2018) का `Design Justice` हाशिए के समुदायों की सत्ता में भागीदारी पर जोर देता है।',
          },
          {
            id: 'p5',
            left: 'Vallor (2024), Gray & Mildner (2023), Singh et al. (2023)',
            right: 'Diagnose empathic deskilling in AI mirrors, manipulative UI dark patterns, and ethical risks in under-resourced child-robot settings',
            rationale: 'Unites psychological, interface-level, and Global South vulnerability critiques of HMI design.',
            rationaleHi:
              'Vallor (2024), Gray & Mildner (2023), और Singh et al. (2023) क्रमशः AI से `empathic deskilling`, UI के `dark patterns`, और कम संसाधन वाले बच्चे-रोबोट जोखिमों को उजागर करते हैं।',
          },
        ],
      },
    ],

    writtenQAs: [
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Clarify what **“intelligence” in Artificial Intelligence** actually entails according to **Mark Coeckelbergh (2020, pp. 63–82)**, and distinguish **Supervised** from **Unsupervised Machine Learning** using **Meredith Broussard (2018, pp. 87–121)**.',
        questionHi:
          '**Mark Coeckelbergh (2020, pp. 63–82)** के अनुसार Artificial Intelligence में **“intelligence”** का वास्तव में क्या अर्थ है, और **Meredith Broussard (2018, pp. 87–121)** के आधार पर **Supervised** और **Unsupervised Machine Learning** में अंतर स्पष्ट करें।',
        keyTermsToInclude: [
          'Narrow / Weak AI vs. Strong AI (AGI)',
          'Embodied & socio-technical intelligence',
          'Supervised Learning (labeled input–output pairs)',
          'Unsupervised Learning (unlabeled clustering)',
          'Statistical optimization ≠ human comprehension',
        ],
        answerOutline: [
          'Contrast **Narrow/Weak AI** (`task-specific data computation inside socio-technical systems`) against embodied, conscious human intelligence (`Coeckelbergh 2020, pp. 63–82`).',
          'Define **Supervised ML** (`learning from labeled examples like Titanic survival records or spam tags`) versus **Unsupervised ML** (`finding hidden clusters without labels`) (`Broussard 2018, pp. 87–121`).',
          'Conclude why ML “learning” means mathematical parameter tuning rather than human semantic understanding.',
        ],
        modelAnswer:
          'In *AI Ethics* (“The Technology”, pp. 63–82), **Mark Coeckelbergh (2020)** dispels science-fiction myths equating Artificial Intelligence with conscious, autonomous **Artificial General Intelligence (`Strong AI`)**. Real-world deployed AI consists of **Narrow (`Weak`) AI**: specialized computational tools embedded within physical hardware, energy networks, datasets, and human organizations (**socio-technical systems**). Whereas human intelligence is **embodied, situated, social, and conscious**, machine “intelligence” operates through bounded mathematical processing without inner phenomenal experience.\n\nIn *Artificial Unintelligence* (“Machine Learning: The DL on ML”, pp. 87–121), **Meredith Broussard (2018)** explains how modern AI achieves pattern recognition through **Machine Learning (`ML`)** optimization over historical training data rather than human-like comprehension. Two foundational paradigms illustrate this:\n1. **Supervised Learning** trains algorithms on **labeled input–output pairs** (`for example, Titanic passenger records labeled Survived/Died, or emails tagged Spam/Not Spam`) to predict outcomes on new cases.\n2. **Unsupervised Learning** scans **unlabeled datasets** without predefined answer keys to detect latent clusters, groupings, or anomalies (`such as customer shopping segments`).\n\nTogether, Coeckelbergh and Broussard show that “learning” in AI is strictly **statistical parameter adjustment**, never conscious understanding.',
        simpleAnswerHi:
          '5 अंकों के इस उत्तर में पहले Coeckelbergh (2020) के अनुसार बताएं कि असली AI कोई साइंस-फिक्शन वाला चेतन `Strong AI / AGI` नहीं है, बल्कि हार्डवेयर, डेटासेट और संस्थाओं से जुड़ा **Narrow (`Weak`) AI** है। फिर Broussard (2018) के उदाहरणों से दोनों ML प्रकार समझाएं: **Supervised ML** पहले से लेबल किए गए उदाहरणों (जैसे Titanic के यात्रियों का डेटा या स्पैम टैग) से भविष्यवाणी सीखता है, जबकि **Unsupervised ML** बिना किसी लेबल के डेटा में छिपे समूह खुद ढूँढता है। अंत में निष्कर्ष दें कि ML का ’सीखना’ असल में गणितीय पैरामीटर ट्यून करना है, मानवीय अर्थ की समझ नहीं।',
        examinerNote:
          'Award full marks for pairing Coeckelbergh’s Narrow/socio-technical distinction accurately with Broussard’s labeled vs. unlabeled ML breakdown.',
        sourceAnchor: 'Coeckelbergh (2020), pp. 63–82; Broussard (2018), pp. 87–121',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Compare **GOFAI symbolic AI** and **Connectionism** (`Matt Carter 2007`) in light of the **Turing Test** and **Searle’s Chinese Room**, and explain how **Broussard’s (2018)** critique of **technochauvinism** alongside **Z. Song (2021)** exposes the limits of purely computational intelligence.',
        questionHi:
          '**Turing Test** और **Searle के Chinese Room** के आलोक में **GOFAI प्रतीकात्मक AI** और **Connectionism** (`Matt Carter 2007`) की तुलना करें, और समझाएं कि **Z. Song (2021)** के साथ **Broussard (2018)** की **technochauvinism** आलोचना किस प्रकार शुद्ध संगणनात्मक बुद्धिमत्ता की सीमाओं को उजागर करती है।',
        keyTermsToInclude: [
          'GOFAI (symbolic rules) vs. Connectionism (neural weights)',
          'Turing Test (behavioral criterion)',
          'Searle’s Chinese Room (syntax ≠ semantics)',
          'Technochauvinism & historical training bias (Broussard 2018)',
          'Philosophical–ML integration in emotion recognition (Song 2021)',
        ],
        answerOutline: [
          'Contrast **GOFAI** (`explicit symbolic IF–THEN rules`) with **Connectionism** (`distributed neural-network weights`) (`Carter 2007`).',
          'Evaluate **behavioral Turing Test passing** against **Searle’s Chinese Room**, proving formal syntax does not entail semantic consciousness.',
          'Connect to **Broussard’s (2018)** critique of **technochauvinism** (`statistical correlation on flawed past records cannot replace social judgment`) and **Song’s (2021)** demonstration that facial emotion AI requires philosophical emotion theory (`context & appraisal`) rather than naive pixel mapping.',
        ],
        modelAnswer:
          'Unit 1 of SBC 6 evaluates computational “intelligence” from two complementary angles: **philosophy of mind** (`Matt Carter 2007`) and **critical machine-learning epistemology** (`Meredith Broussard 2018; Z. Song 2021`).\n\n**1. GOFAI, Connectionism, and the Syntax–Semantics Divide (`Carter 2007`):** Classical **GOFAI** (*Good Old-Fashioned AI*) models thought as rule-governed manipulation of explicit symbols (`IF–THEN` logic), succeeding in formal deduction yet faltering on messy perceptual context. **Connectionism** instead distributes learning across brain-inspired **neural networks**, adjusting numeric weights across interconnected layers to recognize noisy images or speech. Yet **John Searle’s Chinese Room Argument** proves that neither symbolic rules nor numerical transformations guarantee genuine mind: a person following formal rules to pass **Alan Turing’s behavioral Imitation Game (`Turing Test`)** manipulates **syntax** convincingly without grasping **semantics** (`conscious meaning`). Thus behavioral competence (**Weak AI**) remains distinct from literal thinking (**Strong AI**).\n\n**2. Technochauvinism and Training-Data Limits (`Broussard 2018, pp. 87–121`):** Extending this insight to modern ML, **Meredith Broussard** warns against **technochauvinism**—the ideological assumption that mathematical computation is inherently superior to human judgment or social reform. Because Supervised, Unsupervised, and Deep Learning models optimize statistical correlations strictly over digitized **historical datasets**, they inherit historical inequalities, suffer overfitting, and misunderstand open-ended social reality.\n\n**3. Affective Computing and Philosophical Integration (`Z. Song 2021`):** Even in subtle domains like **facial expression emotion recognition**, **Song (2021)** shows that naive pixel-classification reduces rich human feeling to brittle surface templates. Integrating **philosophical theories of emotion, context, and cognitive appraisal** with ML models yields more coherent systems—while reminding us that recognizing an emotional expression statistically is never identical to *feeling* or *living* human emotion.',
        simpleAnswerHi:
          '10 अंकों के इस उत्तर को तीन जुड़े हुए हिस्सों में लिखें। **1. GOFAI, Connectionism और Syntax–Semantics (`Carter 2007`)**: स्पष्ट `IF–THEN` नियमों वाले GOFAI और न्यूरल नेटवर्क्स वाले Connectionism की तुलना करें; फिर दिखाएं कि कैसे Searle का Chinese Room साबित करता है कि Turing Test पास करने भर का `syntax` असली अर्थ की समझ (`semantics`) पैदा नहीं करता। **2. Technochauvinism (`Broussard 2018`)**: समझाएं कि चूँकि ML सिर्फ पुराने डेटासेट के पैटर्न पर गणितीय वक्र (curve-fitting) बनाता है, इसलिए इसे सामाजिक समस्याओं का सबसे श्रेष्ठ समाधान मान लेना गलत है। **3. Affective ML (`Song 2021`)**: दिखाएं कि चेहरे के पिक्सल से भावनाएं पहचानने के लिए भी संदर्भ और इरादे के दार्शनिक सिद्धांतों की जरूरत पड़ती है, हालांकि पैटर्न पहचानना फिर भी जीवित अनुभव (`qualia`) से अलग रहता है।',
        examinerNote:
          'Strong answers weave all four Unit 1 authors cleanly (`Carter`, `Searle/Turing`, `Broussard`, `Song`) around the unifying thesis: simulation/correlation ≠ semantic or embodied understanding.',
        sourceAnchor: 'Carter (2007); Broussard (2018), pp. 87–121; Song (2021)',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain how **Weapons of Math Destruction (`WMDs`)** manufacture social injustice in criminal justice according to **Cathy O’Neil (2016, Ch. 5)**, and show how **Buolamwini & Gebru’s (2018) *Gender Shades*** corroborates algorithmic bias empirically.',
        questionHi:
          '**Cathy O’Neil (2016, Ch. 5)** के अनुसार आपराधिक न्याय में **Weapons of Math Destruction (`WMDs`)** सामाजिक अन्याय कैसे पैदा करते हैं, और दिखाएं कि **Buolamwini & Gebru (2018) की *Gender Shades*** किस प्रकार एल्गोरिदमिक पक्षपात की अनुभवजन्य पुष्टि करती है।',
        keyTermsToInclude: [
          'Opacity, Scale, Damage (WMD triad)',
          'Proxy variables (arrests, zip codes)',
          'Pernicious feedback loops',
          'Intersectional accuracy disparities (Gender Shades)',
          'Fitzpatrick skin-type × gender auditing',
        ],
        answerOutline: [
          'Define **WMDs** via **Opacity, Scale, and Damage** (`O’Neil 2016, Ch. 5`).',
          'Trace **predictive policing / recidivism feedback loops** (`biased arrest proxies → targeted patrols → extra arrests confirming the model`).',
          'Cite **Buolamwini & Gebru (2018)** showing how aggregate accuracy masks sharp **intersectional disparities** against darker-skinned women.',
        ],
        modelAnswer:
          'In Chapter 5 of *Weapons of Math Destruction* (**“Civilian Casualties: Justice in the Age of Big Data”**, 2016), **Cathy O’Neil** dismantles the myth that Big Data policing and sentencing models offer neutral objectivity. An algorithm becomes a **Weapon of Math Destruction (`WMD`)** when it combines **Opacity** (proprietary black-box scoring hidden from defendants), **Scale** (governing entire cities or court systems), and **Damage** (harming vulnerable lives). Because predictive policing and recidivism models cannot directly measure future crime, they substitute **biased historical proxies**—such as prior arrest logs and neighborhood zip codes. Directing extra police patrols into historically over-policed low-income areas generates more nuisance arrests, feeding back into the software as circular “proof” of accuracy (**pernicious feedback loops**) and locking poor and minority citizens into harsher sentencing.\n\n**Joy Buolamwini & Timnit Gebru’s (2018) *Gender Shades*** provides striking empirical corroboration in computer vision: by auditing commercial gender-classification AI across **disaggregated intersectional subgroups** (`Fitzpatrick skin type × gender`), they uncovered dramatic accuracy gaps—near-perfect scores on lighter-skinned men contrasted with severe error rates on **darker-skinned women**—proving unexamined datasets automate structural inequality behind a veneer of mathematical neutrality.',
        simpleAnswerHi:
          '5 अंकों के इस उत्तर में पहले O’Neil (2016, Ch. 5) के WMD की तीन पहचान लिखें: **Opacity** (बंद ब्लैक-बॉक्स नियम), **Scale** (बड़े पैमाने पर उपयोग), और **Damage** (नुकसान)। फिर समझाएं कि कैसे प्रेडिक्टिव पुलिसिंग मॉडल पुराने असमान गिरफ्तारी के `proxies` से ऊँचा जोखिम स्कोर निकालते हैं, जिससे उन्हीं इलाकों में ज्यादा पुलिस जाती है और नई गिरफ्तारियां करके अपने पुराने पक्षपात को ही ’सही’ साबित करने वाला **feedback loop** बनाती हैं। अंत में **Buolamwini & Gebru (2018, *Gender Shades*)** का ठोस सबूत दें कि कुल सटीकता अच्छी दिखने पर भी जब मॉडल को `skin type × gender` में परखा गया, तो गहरी त्वचा वाली महिलाओं पर भारी त्रुटि दर (`intersectional disparity`) पाई गई।',
        examinerNote:
          'Check for clear explanation of *feedback loops via proxy variables* plus the specific *intersectional* (`skin type × gender`) finding of *Gender Shades*.',
        sourceAnchor: 'Cathy O’Neil (2016), Ch. 5; Buolamwini & Gebru (2018), PMLR',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically synthesize **Unit 2 (*Human-Machine Interface: Designing Systems for Human Flourishing*)**, uniting **Coeckelbergh’s (2016) moral phenomenology**, **Vallor’s (2024) *The AI Mirror***, **O’Neil’s (2016) & Buolamwini & Gebru’s (2018) algorithmic injustice**, **Gray & Mildner’s (2023) dark patterns**, and **Singh et al.’s (2023) child-robot ethics** to evaluate **Value Sensitive Design (`Friedman et al. 2002`)** against **Design Justice (`Costanza-Chock 2018`)**.',
        questionHi:
          '**Unit 2 (*Human-Machine Interface: Designing Systems for Human Flourishing*)** का आलोचनात्मक संश्लेषण करें—**Coeckelbergh (2016) की moral phenomenology**, **Vallor (2024) की *The AI Mirror***, **O’Neil (2016) व Buolamwini & Gebru (2018) के एल्गोरिदमिक अन्याय**, **Gray & Mildner (2023) के dark patterns**, और **Singh et al. (2023) की बच्चे-रोबोट नैतिकता** को जोड़कर **Design Justice (`Costanza-Chock 2018`)** के सामने **Value Sensitive Design (`Friedman et al. 2002`)** का मूल्यांकन करें।',
        keyTermsToInclude: [
          'Moral phenomenology & responsibility gaps (Coeckelbergh 2016)',
          'The AI Mirror & empathic deskilling (Vallor 2024)',
          'WMDs, feedback loops & intersectional bias (O’Neil 2016; Buolamwini & Gebru 2018)',
          'Ontology of Dark Patterns & choice architecture (Gray & Mildner 2023)',
          'Child-robot ethics in under-resourced communities (Singh et al. 2023)',
          'Value Sensitive Design (Conceptual, Empirical, Technical)',
          'Intersectional Design Justice & participatory co-governance',
        ],
        answerOutline: [
          '**Introduction**: Why Human–Machine Interfaces (`HMIs`) are never neutral tools—they actively sculpt moral agency, choice architecture, empathy, and social power.',
          '**Part 1 — Moral Phenomenology, Empathy & Choice Architecture**: Analyze **Coeckelbergh (2016)** on embodied driving experience and **responsibility gaps** (`beyond trolley dilemmas`), **Vallor (2024, pp. 133–160)** on AI mirrors and **moral/empathic deskilling**, and **Gray & Mildner (2023)** on manipulative **Dark Patterns** exploiting user autonomy.',
          '**Part 2 — Structural & Global Algorithmic Harm**: Integrate **O’Neil (2016, Ch. 5)** on WMD policing/recidivism feedback loops, **Buolamwini & Gebru (2018)** on intersectional error disparities, and **Singh et al. (2023)** on vulnerable child–robot interactions in under-resourced communities (`illusory reciprocity, consent, privacy, cultural mismatch`).',
          '**Part 3 — Constructive Design Paradigms (`VSD` vs. `Design Justice`)**: Compare **Friedman, Kahn & Borning’s (2002)** tripartite **Value Sensitive Design** (`Conceptual, Empirical, Technical`) with **Sasha Costanza-Chock’s (2018)** **intersectional feminist Design Justice** (`centering impacted communities in ownership and governance`).',
          '**Conclusion**: Argue why human flourishing requires uniting VSD’s systematic engineering rigor with Design Justice’s structural accountability.',
        ],
        modelAnswer:
          '**1. From Neutral Tool Myths to Normative Interfaces:** A central philosophical insight of **SBC 6 Unit 2** is that **Human–Machine Interfaces (`HMIs`)** never function as passive, value-neutral conduits. Every interface reshapes human perception, distributes accountability, encodes cultural defaults, and restructures social power. Designing AI for **human flourishing** therefore requires diagnosing three interlocking threats—*phenomenological/moral erosion*, *manipulative choice architecture*, and *structural–global injustice*—before assessing how **Value Sensitive Design (`VSD`)** and **Design Justice** can rebuild technological practice.\n\n**2. Moral Phenomenology, Responsibility Gaps & The AI Mirror (`Coeckelbergh 2016`; `Vallor 2024`):** In *“Responsibility and the moral phenomenology of using self-driving cars”* (`2016`), **Mark Coeckelbergh** critiques the philosophical obsession with hypothetical “trolley problems,” arguing that automation’s real ethical upheaval lies in **moral phenomenology**—how machines transform our *lived, bodily, skillful engagement* with the world. When semi-autonomous vehicles distance drivers from road sensation and sustained attention, sudden handovers fracture control and open **responsibility gaps** between users, designers, and corporate operators. **Shannon Vallor (`2024`, *The AI Mirror*, “The Empathy Box”, pp. 133–160)** deepens this diagnosis across social AI: because statistical models merely mirror aggregated human data rather than feeling mutual vulnerability, turning to frictionless AI companions or automated judgment risks **moral and empathic deskilling**, weakening the patient human virtues forged through real relational struggle.\n\n**3. Manipulative Choice Architecture & Algorithmic Injustice (`Gray & Mildner 2023`; `O’Neil 2016`; `Buolamwini & Gebru 2018`; `Singh et al. 2023`):** Interfaces also steer behavior coercively and unequally:\n- **At the Interface Layer (`Gray & Mildner 2023`):** Through an **Ontology of Dark Patterns** (`nagging, sneaking, obstruction, interface interference, forced action`), commercial platforms engineer friction to subvert informed consent and exploit cognitive limits—shaping users’ daily choice architecture (`matching SBC 6’s classroom reflection on social-media apps`).\n- **At the Institutional Scale (`O’Neil 2016, Ch. 5`; `Buolamwini & Gebru 2018`):** Opaque, scaled **Weapons of Math Destruction (`WMDs`)** convert unequal arrest proxies into self-fulfilling predictive policing and recidivism feedback loops, while **Gender Shades** proves that aggregate accuracy metrics mask catastrophic **intersectional error disparities** against darker-skinned women.\n- **At the Global Equity Frontier (`Singh et al. 2023`):** Studying **child–robot interactions in under-resourced communities**, Singh and colleagues reveal how importing Western social robots without local grounding exploits children’s tendency toward anthropomorphic attachment, pressures fragile informed consent, compromises privacy, and fails across local languages and unstable infrastructure.\n\n**4. Value Sensitive Design (`Friedman et al. 2002`) vs. Design Justice (`Costanza-Chock 2018`):** How should designers respond constructively?\n- **Value Sensitive Design (`VSD`)** offers a disciplined **tripartite iterative methodology**—**Conceptual** (`defining values and direct/indirect stakeholders`), **Empirical** (`investigating lived user interaction`), and **Technical** (`translating values into architecture and defaults`)—preventing ethics from remaining a post-hoc legal patch.\n- **Design Justice (`Costanza-Chock 2018`)** pushes further via an **intersectional feminist framework**: even well-meaning VSD teams remain trapped inside elite blind spots if marginalized people are treated merely as “user research subjects.” Design Justice asks *who designs, who decides, who benefits, and who bears harm* across intersecting axes of race, class, gender, and disability—demanding participatory co-governance (`“nothing about us without us”`) and empowering communities even to refuse harmful deployments.\n\n**5. Critical Synthesis:** Together, Unit 2 demonstrates that **VSD supplies indispensable conceptual–technical methods** for translating values into non-manipulative interfaces (`banning dark patterns, preserving human-in-the-loop agency`), while **Design Justice supplies the missing political compass** (`auditing intersectional equity, dismantling WMD feedback loops, and protecting under-resourced communities`). Only by uniting technical rigor with intersectional accountability can AI interfaces serve genuine human flourishing.',
        simpleAnswerHi:
          '20 अंकों के इस निबंध की शुरुआत इस बात से करें कि `HMIs` कभी तटस्थ औज़ार नहीं होते। **1. अनुभव, सहानुभूति और UI चयन**: Coeckelbergh (2016) की `moral phenomenology` और `responsibility gaps` को ट्रॉली पहेलियों से अलग दिखाएं; Vallor (2024) के AI दर्पण से होने वाले `empathic deskilling` को समझाएं; और Gray & Mildner (2023) के `dark patterns` से यूज़र की स्वायत्तता पर हमला दिखाएं। **2. संरचनात्मक व वैश्विक नुकसान**: O’Neil के WMD फीडबैक लूप, Buolamwini & Gebru के *Gender Shades* (`intersectional disparity`) और Singh et al. (2023) द्वारा कम संसाधन वाले क्षेत्रों में बच्चों-रोबोट संवाद के जोखिमों को जोड़ें। **3. रचनात्मक डिजाइन मॉडल**: Friedman et al. (2002) के त्रि-आयामी `VSD` (Conceptual, Empirical, Technical) की तुलना Costanza-Chock (2018) के नारीवादी व समुदाय-केंद्रित `Design Justice` से करें। **4. निष्कर्ष**: तर्क दें कि मानवीय खुशहाली के लिए `VSD` की व्यवस्थित इंजीनियरिंग और `Design Justice` की सत्ता-साझेदारी दोनों का मेल जरूरी है।',
        examinerNote:
          'Top-tier DU M.A. essays distinguish **Coeckelbergh’s moral phenomenology** from trolley dilemmas, articulate **O’Neil’s WMD triad + Buolamwini/Gebru’s intersectionality**, connect **Vallor / Gray & Mildner / Singh et al.**, and sharply contrast **VSD (`Friedman et al.`)** with **Design Justice (`Costanza-Chock`)**.',
        sourceAnchor: 'Full Unit 2 Synthesis: O’Neil (2016), Coeckelbergh (2016), Costanza-Chock (2018), Buolamwini & Gebru (2018), Friedman et al. (2002), Vallor (2024), Gray & Mildner (2023), Singh et al. (2023)',
      },
    ],
  },
};

export default suite;
