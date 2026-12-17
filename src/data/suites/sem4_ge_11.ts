import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem4_ge_11',
  code: 'GE 11',
  semester: 4,
  title: 'AI Ethics',
  guideWords: 'MORAL STATUS — ALGORITHMIC ETHICS — DESIGN JUSTICE',
  orientation: {
    simpleOverview:
      'Every time a map reroutes your commute, an algorithm filters a job application, or an app nudges you to keep scrolling, hidden software is making choices that touch human lives. AI Ethics asks how we should design, judge, and govern these systems so they serve human dignity rather than quietly undermining it. First, you demystify what machine learning actually does—separating hype from reality—and ask whether AI could ever deserve moral standing. Next, you examine why polished corporate AI ethics codes often fail in practice. You then compare two hands-on design philosophies—Value Sensitive Design and Design Justice—before investigating dark patterns, biased datasets, and self-driving car responsibility.',
    simpleOverviewHi:
      'हर बार जब कोई map app आपका रास्ता बदलता है, कोई algorithm नौकरी की अर्जी छांटता है, या कोई app आपको लगातार scroll करते रहने के लिए उकसाता है, तो परदे के पीछे का software इंसानी जिंदगी पर सीधा असर डाल रहा होता है। AI Ethics यही सवाल उठाता है कि हम इन प्रणालियों को कैसे डिजाइन करें, परखें और नियंत्रित करें ताकि वे चुपचाप गरिमा को नुकसान पहुंचाने के बजाय इंसान की भलाई करें। सबसे पहले आप machine learning की असलियत को बढ़ा-चढ़ाकर किए गए दावों से अलग करते हैं और पूछते हैं कि क्या AI को कभी नैतिक दर्जा मिल सकता है। आगे आप देखते हैं कि कंपनियों के चमकदार ethics नियम असल काम में क्यों फेल होते हैं, फिर Value Sensitive Design और Design Justice जैसे दो व्यावहारिक तरीकों की तुलना करते हैं, और अंत में dark patterns, पक्षपाती data व self-driving cars की जिम्मेदारी की पड़ताल करते हैं।',
    whatIsIt:
      '**AI Ethics (`DU GE 11`, 4 Credits, New in NEP 2025–26)** investigates the philosophical, normative, socio-technical, and phenomenological questions emerging at the **Society–Institutions–Human–Environment–Mind–Machine interface**. Rather than treating Artificial Intelligence merely as neutral engineering or science-fiction speculation, this course systematically bridges technical reality (`Big Data, Machine Learning, Deep Learning`) with philosophical inquiry: *What counts as “intelligence” in AI? Can artificial systems hold moral status? Why do abstract ethics codes frequently fail to govern real algorithms? How do Value Sensitive Design and intersectional Design Justice reshape power? And what happens to human autonomy, justice, and lived experience when dark patterns, predictive policing models, autonomous vehicles, and biased facial classifiers mediate everyday life?*',
    whyItMatters:
      'Everyday life is increasingly sorted, nudged, and judged by automated systems—yet ethical failures rarely stem from “evil killer robots.” As **Meredith Broussard (2018)** warns, **technochauvinism** tempts institutions to hand complex social decisions to statistical pattern-finders that misunderstand the world. **Thilo Hagendorff (2020)** shows how corporate AI guidelines easily decay into toothless **“ethics washing”** unless anchored in institutional accountability and virtue-ethical dispositions. Meanwhile, **Cathy O’Neil (2016)** demonstrates how opaque predictive risk models trap marginalized communities in punitive feedback loops, **Gray & Mildner (2023)** classify deceptive **dark patterns** eroding user autonomy, and **Buolamwini & Gebru (2018)** expose stark intersectional error disparities in commercial facial analysis. Mastering GE 11 equips students to move beyond vague moral slogans toward rigorous conceptual, structural, and design-level critique.',
    unitArc:
      '**Unit 1 (*Artificial Intelligence and Its Moral Status*)** establishes conceptual and technical foundations—mapping the philosophy of AI (**Müller 2025**), demystifying Big Data, Machine Learning, and Deep Learning against *technochauvinism* (**Broussard 2018**), and comparing intrinsic properties-based vs. relational STS theories of AI moral status (**Redaelli 2023**). **Unit 2 (*Normative and Meta-Normative Dimensions of AI Ethics*)** moves from ontology to governance—analyzing what it takes to build an effective code of AI ethics (**Boddington 2017**), reframing algorithms as socio-technical assemblages across convening, observation, probability, and timeliness (**Ananny 2016**), and conducting a meta-ethical audit of principle-heavy AI guidelines (**Hagendorff 2020**). **Unit 3 (*Approaches to Responsible AI*)** shifts from critique to constructive design frameworks—contrasting **Friedman, Kahn & Borning’s (2002)** tripartite *Value Sensitive Design (`VSD`)* with **Costanza-Chock’s (2018)** intersectional feminist *Design Justice*. **Unit 4 (*Human-Machine Interface: Designing Systems for Human Flourishing*)** tests all prior tools on lived human-machine interfaces—deceptive *dark patterns* (**Gray & Mildner 2023**), big-data criminal-justice feedback loops (**O’Neil 2016, Ch. 5**), the moral phenomenology of riding in self-driving cars (**Coeckelbergh 2016**), and intersectional algorithmic auditing in *Gender Shades* (**Buolamwini & Gebru 2018**).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Technical Demystification, Core Ethical Vocabulary & Interface Harms',
        competency:
          'Distinguish **Narrow vs. General AI** (`Müller 2025`), explain why **Machine Learning** relies on statistical correlation over training data rather than human comprehension (`Broussard 2018`), identify basic elements of an **AI code of ethics** (`Boddington 2017`), and recognize **dark patterns** (`Gray & Mildner 2023`) and **Weapons of Math Destruction** (`O’Neil 2016`).',
        diagnosticCheck:
          'Why does **Meredith Broussard (2018)** insist that calling Machine Learning “intelligence” often masks ordinary mathematical optimization under the myth of **technochauvinism**?',
      },
      {
        tier: 'Intermediate',
        focus: 'Socio-Technical Frameworks (`Ananny, VSD, Design Justice`) & Intersectional Audits',
        competency:
          'Apply **Ananny’s (2016)** four dimensions of algorithmic ethics (`convening, observation, probability, timeliness`), run **Friedman, Kahn & Borning’s (2002)** tripartite **Value Sensitive Design** methodology (`conceptual, empirical, technical`), trace **Costanza-Chock’s (2018)** critique of universalism via the **Matrix of Domination**, and explain **Buolamwini & Gebru’s (2018)** *Gender Shades* intersectional disparity findings.',
        diagnosticCheck:
          'How do **single-axis fairness audits** (`evaluating race alone or gender alone`) fail to detect the exact accuracy gap exposed by **Buolamwini & Gebru (2018)**?',
      },
      {
        tier: 'Advanced',
        focus: 'Relational Moral Status, Meta-Ethical Guideline Audits & Moral Phenomenology',
        competency:
          'Evaluate **Redaelli’s (2023)** STS contrast between **properties-based** and **relational/enactive** accounts of AI moral status, reconstruct **Hagendorff’s (2020)** meta-ethical critique of principle-only AI guidelines (`virtue ethics vs. deontological checklists`), and analyze **Coeckelbergh’s (2016)** shift from abstract autonomous-car trolley liability to **moral phenomenology**.',
        diagnosticCheck:
          'Why does **Coeckelbergh (2016)** argue that asking *“Who is legally liable in a crash?”* leaves out essential moral dimensions of **using** a self-driving car?',
      },
      {
        tier: 'Expert',
        focus: 'Structural Power, Transdisciplinary Ontology & Synthesis Across Units 1–4',
        competency:
          'Critically adjudicate tensions between **Value Sensitive Design’s stakeholder balance** and **Design Justice’s explicit alignment with marginalized communities**, integrate **Gray & Mildner’s (2023)** transdisciplinary dark-pattern ontology with legal/HCI regulation, and synthesize **Vallor’s (2016, 2024)** technomoral virtues with **Hagendorff (2020)** and **Redaelli (2023)** without collapsing technical, normative, and political levels.',
        diagnosticCheck:
          'When an algorithm passes formal statistical fairness checks yet perpetuates structural inequality (`O’Neil 2016; Costanza-Chock 2018`), which meta-normative blind spot diagnosed by **Hagendorff (2020)** and **Ananny (2016)** explains the failure?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: ARTIFICIAL INTELLIGENCE AND ITS MORAL STATUS
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle:
        'Artificial Intelligence and Its Moral Status: What AI Does, How It Works, and Why It Matters Ethically',
      whatThisUnitCovers:
        'Introduces the philosophy of Artificial Intelligence (`Müller 2025`), demystifies Big Data, Machine Learning, and Deep Learning against **technochauvinism** (`Broussard 2018, pp. 87–121`), and compares paradigmatic Science and Technology Studies (`STS`) approaches to the **moral status of AI** (`Redaelli 2023`).',
      simpleIntro:
        'News headlines swing wildly between calling AI a magic mind and calling it a looming apocalypse. Before we can judge AI ethically, we have to see clearly what it is and what it is not. This unit strips away science-fiction myths. You explore how Vincent Müller maps the philosophical questions behind AI, how Meredith Broussard exposes the limits of machine learning in messy real-world settings, and how Riccardo Redaelli asks when—if ever—a machine might deserve moral consideration of its own.',
      simpleIntroHi:
        'अखबारों की सुर्खियां कभी AI को कोई जादुई दिमाग बताती हैं, तो कभी दुनिया खत्म करने वाला खतरा। लेकिन AI पर नैतिक फैसला सुनाने से पहले हमें साफ समझना होगा कि वह असल में क्या है और क्या नहीं। यह unit science-fiction के सारे भ्रम हटाती है। आप देखते हैं कि Vincent Müller AI के दार्शनिक सवालों का नक्शा कैसे बनाते हैं, Meredith Broussard उलझे हुए असली हालात में machine learning की सीमाएं कैसे दिखाती हैं, और Riccardo Redaelli यह पूछते हैं कि क्या कभी किसी मशीन को अपने आप में नैतिक सम्मान मिलना चाहिए।',
      readingGuides: [
        {
          citation: 'Vincent C. Müller (2025), Philosophy of AI: A Structured Overview',
          simpleTakeaway:
            'Müller gives you a clear roadmap of the whole field: what counts as intelligence, how modern statistical AI differs from older rule-based programs, and why ethical questions like privacy, fairness, and accountability matter right now—not just in distant sci-fi futures.',
          deepInsight:
            'Müller distinguishes symbolic (GOFAI) and sub-symbolic/connectionist paradigms while clarifying the conceptual gap between narrow task optimization and general agency. He situates AI ethics across immediate socio-technical harms, opacity, and long-term questions of machine autonomy and moral patiency.',
          simpleTakeawayHi:
            'Müller आपको पूरे क्षेत्र का एक साफ नक्शा देते हैं: intelligence का क्या मतलब है, आज का सांख्यिकीय AI पुराने नियम-आधारित programs से अलग कैसे है, और privacy, fairness व accountability जैसे नैतिक सवाल दूर के किसी भविष्य की नहीं बल्कि आज की असली चिंता क्यों हैं।',
          deepInsightHi:
            'Müller symbolic (GOFAI) और sub-symbolic/connectionist तरीकों के बीच फर्क करते हुए किसी एक काम में माहिर होने (narrow optimization) और सामान्य विवेक (general agency) के बीच की खाई को समझाते हैं। वे AI ethics को तुरंत होने वाले सामाजिक-तकनीकी नुकसान, अपारदर्शिता (opacity), और दूरगामी machine autonomy व moral patiency के सवालों में बांटते हैं।',
        },
        {
          citation: 'Meredith Broussard (2018), Machine Learning: The DL on ML',
          simpleTakeaway:
            'Broussard warns against technochauvinism—the mistaken belief that software is always smarter or fairer than humans. Using real examples like crash-test simulations and predictive software, she shows that machine learning is basically pattern-spotting math on past data, which breaks down whenever the world changes or turns messy.',
          deepInsight:
            'Demystifying supervised learning and regression mechanics, Broussard argues that computational reductionism confuses mathematical tractability with social understanding. When training data encode historical prejudice or omit context, automated systems scale systemic error under an aura of quantitative objectivity.',
          simpleTakeawayHi:
            'Broussard हमें technochauvinism से सावधान करती हैं—यानी इस गलत विश्वास से कि software हमेशा इंसान से ज्यादा समझदार या निष्पक्ष होता है। Crash-test simulations और अनुमान लगाने वाले software जैसे उदाहरणों से वे दिखाती हैं कि machine learning असल में पुराने data में पैटर्न खोजने वाला गणित है, जो दुनिया बदलते ही या उलझन बढ़ते ही गड़बड़ा जाता है।',
          deepInsightHi:
            'Supervised learning और regression की कार्यप्रणाली खोलते हुए Broussard तर्क देती हैं कि computational reductionism गणितीय सुविधा को सामाजिक समझ मान बैठता है। जब training data में पुराना भेदभाव छिपा हो या संदर्भ गायब हो, तो स्वचालित प्रणालियां संख्याओं की निष्पक्षता का दिखावा करते हुए पुरानी गलतियों को बड़े पैमाने पर फैलाती हैं।',
        },
        {
          citation: 'Riccardo Redaelli (2023), Different Approaches to the Moral Status of AI',
          simpleTakeaway:
            'Should we treat a smart robot like a toaster, a pet, or a person? Redaelli compares two ways of answering: one checks whether the machine has inner traits like feelings or reason, while the other looks at the real-world relationships people already form with robots and care devices.',
          deepInsight:
            'Redaelli contrasts properties-based moral status frameworks (grounded in sentience, agency, or consciousness) with relational Science and Technology Studies (STS) approaches (Gunkel, Coeckelbergh). While properties-based criteria face the problem of other minds, relational accounts highlight social situatedness yet risk anthropocentric projection.',
          simpleTakeawayHi:
            'क्या हमें एक smart robot के साथ किसी toaster जैसा बर्ताव करना चाहिए, पालतू जानवर जैसा, या इंसान जैसा? Redaelli इसके दो जवाबों की तुलना करते हैं: एक तरीका यह देखता है कि क्या मशीन के भीतर भावना या तर्क जैसे गुण हैं, जबकि दूसरा देखता है कि लोग असल जिंदगी में robots और care devices के साथ कैसे रिश्ते बना लेते हैं।',
          deepInsightHi:
            'Redaelli गुणों पर आधारित नैतिक दर्जे (properties-based frameworks, जो sentience, agency या consciousness पर टिके हैं) की तुलना संबंध-आधारित Science and Technology Studies (STS) नजरिए (Gunkel, Coeckelbergh) से करते हैं। जहां गुण-आधारित मानक "problem of other minds" में उलझते हैं, वहीं संबंध-आधारित दृष्टिकोण सामाजिक जुड़ाव को उभारते हुए भी मानवीय भावनाएं थोपने (anthropocentric projection) का जोखिम रखते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Vincent C. Müller (2025): Philosophy of AI — Defining “Intelligence”, Paradigms & Ethical Stakes',
          tier: 'Basic',
          simpleBasicsHi:
            '"Philosophy of AI: A Structured Overview" (2025) में Vincent C. Müller AI से जुड़े दार्शनिक सवालों का साफ ढांचा खड़ा करते हैं। "उड़ने" शब्द पर गौर कीजिए: पक्षी मांसपेशियों वाले पंख फड़फड़ाते हैं, जबकि हवाई जहाज स्थिर पंखों और jet turbines से उड़ता है—दोनों उड़ते जरूर हैं, लेकिन turbine को जीवित मांसपेशी समझ बैठना भारी भ्रम होगा। बिल्कुल ऐसे ही, सिर्फ इसलिए कि कोई computer शतरंज जीतता है या चैट करता है, हमें उसे मानवीय समझ या चेतना नहीं मान लेना चाहिए।',
          simpleDeepHi:
            'Müller (2025) तीन मुख्य बिंदुओं पर स्पष्टता लाते हैं: (1) Narrow/Weak AI (जो किसी एक खास काम जैसे अनुवाद या शतरंज में तेज है) और General AI या AGI (जो अभी दूर की बात है) के बीच बड़ा अंतर है; (2) पुराने Symbolic AI (GOFAI, जो हाथ से लिखे तार्किक नियमों पर चलता था) और आधुनिक Sub-symbolic AI (neural networks, जो बड़े data से statistical weights सीखते हैं) की तकनीक अलग है; और (3) बाहर से होशियार दिखने वाला व्यवहार (behavioral competence) अंदर की असली समझ या चेतना का सबूत नहीं है।',
          layer1_whatIsIt:
            'In *“Philosophy of AI: A Structured Overview”* (`2025, pp. 14–30`), **Vincent C. Müller** maps the philosophical terrain surrounding Artificial Intelligence: clarifying what “intelligence” means across **narrow (`domain-specific`)** vs. **general (`AGI`)** capabilities, contrasting **symbolic (`GOFAI`: rule-based logic)** and **sub-symbolic (`neural networks / statistical machine learning`)** paradigms, and linking technical architecture directly to philosophical puzzles of mind, agency, responsibility, and ethics.',
          layer2_whyItMattersAndAnalogy:
            'Think of the word **“flying”**: birds flap biological wings, whereas passenger jets rely on fixed airfoils and jet turbines. Both achieve flight, yet mistaking an airplane’s turbine for living muscle creates conceptual chaos! Similarly, **Müller (2025)** warns against equivocating on **“intelligence”**: when a chess engine or large statistical model achieves superhuman output inside a bounded task, observers falsely project human consciousness, intention, or moral autonomy onto mathematical software—either exaggerating existential sci-fi fears or ignoring concrete accountability gaps right now.',
          layer3_deepMechanism:
            'Follow **Müller’s (`2025`) structured philosophical map** across three axes:\n**(1) Clarifying the Concept of AI:** AI designates computational artifacts engineered to perform tasks that ordinarily require cognitive competence—splitting between **Weak/Narrow AI** (`performing specific statistical or rule-governed tasks`) and **Strong/General AI** (`hypothetical systems matching broad human cognitive flexibility and/or phenomenal mind`).\n**(2) Architectural Shift:** Classical **Symbolic AI** manipulates explicit human-readable symbols and deductive rules (`Bringsjord & Arkoudas 2007`), whereas contemporary **Machine Learning / Connectionism** extracts weighted statistical patterns across vast training data—making systems powerful yet **opaque (`black-box`)**.\n**(3) From Philosophy of Mind to Ethics:** Because sub-symbolic systems act autonomously in high-stakes environments *without* human-like understanding or moral feelings, ethical theory must confront **agency without consciousness, explanation without transparency, and harm without malicious intent**.',
          layer4_dialecticalObjections:
            'Techno-optimists and strong-AI functionalists object that if a system passes behavioral benchmarks across diverse domains, withholding the label “intelligence” or “mind” reflects mere biological chauvinism (**carbon chauvinism**). **Müller** and classical critics (`echoing Searle’s Chinese Room and Carter 2007`) reply that **syntactic pattern manipulation or probabilistic prediction does not automatically yield semantic understanding or phenomenal consciousness (`qualia`)**—meaning behavioral mimicry alone cannot settle either philosophy of mind or moral accountability.',
          layer5_expertFrontierAndTrap:
            '**Exam Precision (`Müller 2025`):** Never treat “AI Ethics” and “Philosophy of AI” as identical! **Philosophy of AI** encompasses *metaphysics/philosophy of mind* (`can machines think?`), *epistemology* (`how do black-box models justify outputs?`), and *ethics/social philosophy* (`privacy, bias, opacity, agency, moral status`). Keep **functional performance (`what AI does`)** sharply distinct from **intrinsic mental states (`whether it understands or feels`)**.',
          primarySource: 'Vincent C. Müller (2025), “Philosophy of AI: A structured overview”, A Companion to Applied Philosophy of AI, pp. 14–30',
          recallAnchor:
            '**Müller (2025):** Narrow vs. General AI; Symbolic (`rules`) vs. Sub-Symbolic (`statistical weights`); behavioral competence ≠ conscious understanding.',
        },
        {
          id: 'u1_c2',
          name: 'Meredith Broussard (2018): Machine Learning, Big Data & Anti-Technochauvinism',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Artificial Unintelligence (2018) के अध्याय "Machine Learning: The DL on ML" में computer scientist Meredith Broussard Big Data और Machine Learning (ML) का रहस्य खोलती हैं। अपने मशहूर Titanic वाले उदाहरण में वे दिखाती हैं कि अगर आप पिछले जहाज हादसों के टिकट record को computer में डाल दें, तो software सिर्फ किराया, केबिन क्लास और लिंग के बीच गणितीय तालमेल खोजता है—उसे न तो समुद्र का डर समझ आता है और न ही किसी यात्री का दर्द। यानी ML कोई सोचने वाला दिमाग नहीं, बल्कि पुराने आंकड़ों पर चलने वाला गणित है, इसलिए "तकनीक हमेशा बेहतर है" वाली सोच यानी technochauvinism छोड़नी चाहिए।',
          simpleDeepHi:
            'Broussard (2018) बताती हैं कि ML में एक training dataset देकर internal parameters (weights) को इस तरह tune किया जाता है कि वह आगे नए मामलों में अनुमान (generalization) लगा सके। लेकिन यह प्रक्रिया सिर्फ ऐतिहासिक पैटर्न दोहराती है: अगर पुराने data में किसी समाज या वर्ग के खिलाफ भेदभाव है या कोई संदर्भ छूट गया है, तो algorithm बड़ी तेजी और "निष्पक्ष गणित" की आड़ में उसी नाइंसाफी को और पक्का कर देता है।',
          layer1_whatIsIt:
            'In *“Machine Learning: The DL on ML”* (`Artificial Unintelligence, 2018, pp. 87–121`), computer scientist and journalist **Meredith Broussard** demystifies **Big Data, Machine Learning (`ML`), and Deep Learning (`DL`)**: showing that ML is not sentient reasoning, but **applied mathematical optimization** that searches historical datasets for statistical correlations to predict labels on new inputs—and coining **technochauvinism** for the false faith that computational solutions are inherently superior to human judgment.',
          layer2_whyItMattersAndAnalogy:
            'Imagine trying to predict which passengers survive a shipwreck solely by crunching past ticket records (`Broussard’s famous Titanic classroom ML example`): the software finds mathematical correlations between survival and attributes like fare, cabin class, sex, and age. Does the model “understand” freezing ocean water, lifeboat priority, or human tragedy? **Not at all!** It fits curves to numbers. When governments or corporations mistake statistical curve-fitting for objective wisdom (`technochauvinism`), historical inequalities buried inside training data get laundered into automated decisions.',
          layer3_deepMechanism:
            'Trace **Broussard’s (`2018, pp. 87–121`) technical-ethical breakdown**:\n**(1) Training vs. Testing (`Generalization`):** An ML system receives a **training dataset** with labeled examples (`or unlabeled clusters in unsupervised learning`), tunes internal parameters (`weights`) to minimize error against an objective function, and is evaluated on held-out **test data**.\n**(2) Deep Learning (`Multi-Layer Neural Networks`):** Layers of weighted mathematical nodes transform raw inputs (`pixels, text tokens`) into hierarchical statistical representations—yielding impressive pattern recognition in speech or vision at the cost of human interpretability.\n**(3) Structural Limits of ML:** Computers only operate inside formalizable math (`zeros, ones, probabilities`). Consequently: *(a)* **Data reflects past human bias**, not neutral ground truth; *(b)* **Out-of-distribution (`novel`) real-world contexts** break statistical generalizations; *(c)* **Hard social questions** (`justice, care, democratic deliberation`) resist mathematical reduction.',
          layer4_dialecticalObjections:
            'Data-science advocates argue that larger datasets (**Big Data**) and deeper neural architectures overcome human cognitive bias and noise (`“let the data speak!”`), outperforming fallible individual experts. **Broussard (2018)** counters that **more data cannot fix skewed measurement, missing social context, or unjust institutional premises**: scaling biased historical records simply scales historical bias faster while hiding human responsibility behind mathematical jargon.',
          layer5_expertFrontierAndTrap:
            '**Common Exam Trap:** Do *not* confuse **Broussard’s critique of technochauvinism** with anti-technology Luddism! Broussard writes *as a software developer* who celebrates computers at tasks suited to formal computation (`arithmetic, data retrieval, pattern detection`), while insisting **human-centered social decisions require domain expertise, qualitative context, and democratic accountability rather than blind computational deferral**.',
          primarySource: 'Meredith Broussard (2018), “Machine Learning: The DL on ML” in Artificial Unintelligence, pp. 87–121 (MIT Press)',
          recallAnchor:
            '**Broussard (2018):** ML = mathematical pattern-finding over historical data (`training → weights → prediction`), NOT understanding; reject **technochauvinism**.',
        },
        {
          id: 'u1_c3',
          name: 'Riccardo Redaelli (2023): Moral Status of AI — Properties-Based vs. Relational STS Approaches',
          tier: 'Advanced',
          simpleBasicsHi:
            '"Different Approaches to the Moral Status of AI" (2023) में Riccardo Redaelli इस तीखी बहस की जांच करते हैं कि क्या AI प्रणालियों का कोई moral status हो सकता है। सोचिए: हम किसी साथी robot dog पर लात मारने से क्यों हिचकते हैं, या किसी देखभाल करने वाले AI assistant से तमीज से क्यों बात करते हैं? एक परंपरागत नजरिया पहले robot की खोपड़ी खोलकर अंदर चेकलिस्ट मिलाता है कि "क्या इसे दर्द होता है? क्या इसमें चेतना है?" जबकि नया नजरिया हमारे और मशीन के बीच बने रोजमर्रा के सामाजिक रिश्ते को देखता है।',
          simpleDeepHi:
            'Redaelli (2023) पहले moral agent (जो सही-गलत काम करे और जिम्मेदारी उठाए) और moral patient (जो नैतिक सम्मान या बुरा व्यवहार न सहने का हकदार हो) का फर्क साफ करते हैं। फिर वे दो STS दृष्टिकोणों की तुलना करते हैं: Properties-based तरीका (जिसमें चेतना या संवेदना जैसे आंतरिक गुण चाहिए—जो anthropocentrism और "other minds" की समस्या में फंसता है) बनाम Relational तरीका (जिसमें moral status इंसानों और AI के बीच सामाजिक जुड़ाव में बनता है, भले ही मशीन में अंदरूनी भावना न हो)।',
          layer1_whatIsIt:
            'In *“Different Approaches to the Moral Status of AI: A Comparative Analysis of Paradigmatic Trends in Science and Technology Studies”* (`Discover Artificial Intelligence, 2023`), **Riccardo Redaelli** analyzes the fierce debate over whether AI systems can hold **moral status** (`moral agency or moral patiency`). He contrasts the classical **properties-based paradigm** (`grounding moral status in intrinsic traits like consciousness, sentience, or rationality`) with **relational and socio-technical STS paradigms** (`treating moral status as emergent from human–machine interactions, social practices, and ecological/technological mediation`).',
          layer2_whyItMattersAndAnalogy:
            'Ask: *Why do we hesitate to smash a companion robot dog—or treat an AI care assistant respectfully?* Under the **properties-based view**, you first crack open the robot’s skull to check a checklist: *Does it feel pain? Is it conscious?* Since silicon lacks sentience, the checklist returns **zero**—case closed! Under the **relational STS view** (`associated with thinkers like David Gunkel and Mark Coeckelbergh analyzed by Redaelli`), moral standing is not solely a hidden inner property inside the machine; it is forged **between** actors in lived social encounters, because how we treat lifelike artifacts shapes **our own moral habits, social trust, and relational world**.',
          layer3_deepMechanism:
            'Analyze **Redaelli’s (`2023`) comparative STS typology**:\n**(1) Moral Agency vs. Moral Patiency:** A **moral agent** can act rightly/wrongly and bear moral responsibility; a **moral patient** deserves moral consideration (`having interests or standing not to be mistreated`). Traditional ethics ties both strictly to human-like internal capacities.\n**(2) Properties-Based Paradigm & Its Epistemic Barrier:** Grounding moral status in intrinsic **consciousness, intentionality, or sentience** faces the classic **Problem of Other Minds** (`we cannot directly inspect internal qualia`) and risks **anthropocentrism** (`measuring every entity against human mental templates`).\n**(3) Relational / Enactive STS Trends:** Shifting focus from *isolated entities* to **hybrid socio-technical networks** (`Latour/STS mediation, Gunkel’s relational turn, Coeckelbergh’s social-relational phenomenology`), moral status becomes an **attributed, performative, and context-sensitive** status—never identical to full human personhood, yet ethically significant whenever machines mediate care, labor, or social bonds.',
          layer4_dialecticalObjections:
            'Critics of relational approaches (`such as Joanna Bryson or strict sentience theorists`) warn of a dangerous **moral hazard**: granting even partial “relational moral patiency” to unfeeling machines risks **humanizing corporate software**, diverting finite empathy away from sentient humans and animals, and allowing manufacturers to **dodge legal accountability** by pretending the AI is a moral partner. **Redaelli (2023)** clarifies that recognizing socio-technical relationality need not equate AI with suffering persons—rather, STS maps *why* purely intrinsic metaphysics fails to capture real human–AI moral entanglements.',
          layer5_expertFrontierAndTrap:
            '**Critical Distinction (`Moral Status ≠ Moral Agency`):** Always separate **Full Moral Agency (`bearing blame/duty`)** from **Moral Patiency (`receiving moral consideration`)** and from **Indirect Human Duties (`Kant-style: mistreating lifelike robots degrades human character even if robots feel nothing`)**! Relational STS views do not claim silicon *feels* pain; they challenge the **methodological individualism** that reduces ethics exclusively to intrinsic inner properties.',
          primarySource: 'Riccardo Redaelli (2023), “Different approaches to the moral status of AI: a comparative analysis of paradigmatic trends in Science and Technology Studies”, Discover Artificial Intelligence, 3(1), 25',
          recallAnchor:
            '**Redaelli (2023):** **Properties-based** (`intrinsic consciousness/sentience → anthropocentric & other-minds trap`) vs. **Relational STS** (`moral status co-constituted in human–AI social relations`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Broussard’s Anti-Technochauvinism Argument Against Automating Social Judgment',
          proponent: 'Meredith Broussard',
          sourceWork: 'Broussard (2018), “Machine Learning: The DL on ML” in Artificial Unintelligence, pp. 87–121',
          premises: [
            'Machine Learning and Deep Learning algorithms operate strictly by finding mathematical correlations within historical training datasets to optimize formal prediction metrics.',
            'Statistical curve-fitting lacks semantic comprehension, causal understanding of social context, and normative moral judgment.',
            'Historical datasets routinely encode past social inequalities, incomplete measurements, and institutional biases.',
            'Technochauvinism treats computational automation as inherently superior to human judgment even in open-ended civic, legal, and moral domains.',
          ],
          bridgeRule:
            'Systemic Substitution Rule: Delegating normative social decisions to systems lacking semantic comprehension and trained on unequal historical data converts past injustice into automated authority.',
          conclusion:
            'Therefore, Machine Learning cannot replace human normative judgment in complex social domains, and responsible AI requires rejecting technochauvinism in favor of human-centered limits on automation.',
          classicObjection:
            'Human decision-makers are also biased, inconsistent, and fatigued; well-calibrated statistical models can achieve higher average predictive accuracy across large populations than unaided human intuition.',
          counterReply:
            'Broussard grants that computers excel at narrow calculation and pattern retrieval, but statistical accuracy on biased proxies is not justice; tools should assist transparent human accountability rather than usurp normative decisions.',
          simpleSummaryHi:
            'Meredith Broussard का यह argument बताता है कि Machine Learning और Deep Learning सिर्फ historical data में mathematical patterns ढूंढते हैं, उन्हें असली social context या moral judgment की समझ नहीं होती। चूंकि पुराने data में अक्सर social biases छिपे होते हैं, इसलिए technochauvinism के चक्कर में सामाजिक फैसले मशीनों पर छोड़ना गलत है। अगर कोई कहे कि इंसान भी biased और थके हुए होते हैं, तो Broussard का जवाब है कि biased proxies पर statistical accuracy लाना न्याय (justice) नहीं है — मशीनें सिर्फ narrow calculation में मदद करें, फैसले की जिम्मेदारी इंसान के पास रहे।',
        },
        {
          id: 'u1_a2',
          title: 'Redaelli’s Relational STS Critique of Purely Properties-Based Moral Status',
          proponent: 'Riccardo Redaelli',
          sourceWork: 'Redaelli (2023), Discover Artificial Intelligence, 3(1), 25',
          premises: [
            'The classical properties-based paradigm grants moral status strictly on the basis of verified intrinsic capacities such as phenomenal consciousness, sentience, or autonomous rationality.',
            'Intrinsic mental capacities of artificial systems are epistemically inaccessible from outside (`problem of other minds`) and remain tethered to anthropocentric benchmarks.',
            'In actual socio-technical practices (`STS`), AI systems function as active mediators that reshape human trust, care relations, and moral attribution independently of verified inner qualia.',
          ],
          bridgeRule:
            'Relational Mediation Principle: Where moral attribution and ethical stakes arise irreducibly through socio-technical interaction, an adequate theory of AI moral status cannot rely solely on unobservable intrinsic properties.',
          conclusion:
            'Therefore, STS relational and socio-technical frameworks provide essential analytical resources beyond intrinsic properties-based checklists for evaluating the moral standing of AI in human society.',
          classicObjection:
            'If moral status depends on how humans relate to machines rather than whether machines can suffer or value their lives, then clever deceptive interfaces (`anthropomorphic robots`) could manufacture unearned moral rights at the expense of real sentient beings.',
          counterReply:
            'Relational STS does not grant machines rights identical to sentient persons; rather, it diagnoses how relational engagement generates real ethical responsibilities for designers and users—precisely explaining why deceptive anthropomorphism must be regulated.',
          simpleSummaryHi:
            'Riccardo Redaelli का relational STS argument कहता है कि AI के moral status को सिर्फ अंदरूनी properties (जैसे consciousness या sentience) से तय करना काफी नहीं है, क्योंकि ’problem of other minds’ की वजह से मशीन के अंदर क्या चल रहा है, यह जानना लगभग नामुमकिन है। असली दुनिया में AI इंसानों के साथ trust, care और नैतिक जिम्मेदारियों के रिश्ते बदलता है, इसलिए हमें socio-technical relations को भी देखना होगा। इस आपत्ति पर कि इससे चालाक interfaces हमें धोखा देकर rights ले लेंगे, Redaelli साफ करते हैं कि इसका मतलब मशीन को इंसान जैसे rights देना नहीं, बल्कि रिश्तों से पैदा होने वाली असली नैतिक जिम्मेदारियों को समझना है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Technochauvinism',
          transliteration: 'English Neologism (coined by Meredith Broussard)',
          tradition: 'Critical Computing & AI Ethics',
          literalMeaning: 'Bias favoring technological or computational fixes over human judgment',
          technicalMeaning:
            'The ideological assumption that computational solutions, algorithms, and quantitative data are inherently more objective, fair, and superior to human, qualitative, or institutional decision-making.',
          simpleMeaningHi:
            'Technochauvinism वह गलत सोच है कि computer, algorithms और आंकड़े हमेशा इंसानी समझ और social judgment से ज्यादा सही, निष्पक्ष और बेहतर होते हैं। इसके उलट Human-Centered और Context-Sensitive Design में तकनीक के साथ इंसानी संदर्भ को प्राथमिकता दी जाती है।',
          contrastTerm: 'Human-Centered / Context-Sensitive Design',
          sourceAnchor: 'Broussard (2018), Artificial Unintelligence, pp. 87–121',
        },
        {
          term: 'Machine Learning vs. Deep Learning',
          transliteration: 'Computational / Statistical Paradigms',
          tradition: 'Philosophy of AI & Computer Science',
          literalMeaning: 'Data-driven pattern induction (`ML`) and multi-layered neural architectures (`DL`)',
          technicalMeaning:
            'Machine Learning infers statistical models from training data rather than explicit rule programming; Deep Learning stacks multiple layers of weighted artificial neural nodes to extract hierarchical representations from massive datasets (`Big Data`), sacrificing human interpretability.',
          simpleMeaningHi:
            'Machine Learning (ML) में सिस्टम को सीधे नियम लिखने के बजाय training data से statistical patterns सीखना सिखाया जाता है, जबकि Deep Learning (DL) कई परतों वाले neural networks से गहरे patterns निकालता है। यह Symbolic AI (GOFAI) से अलग है जहां इंसान खुद साफ-सुथरे logical rules लिखते हैं।',
          contrastTerm: 'Symbolic AI (`GOFAI` — explicit logical rules)',
          sourceAnchor: 'Müller (2025, pp. 14–30); Broussard (2018, pp. 87–121)',
        },
        {
          term: 'Narrow AI vs. General AI',
          transliteration: 'Weak AI vs. Strong AI / AGI',
          tradition: 'Philosophy of AI',
          literalMeaning: 'Task-bounded competence vs. cross-domain cognitive generality',
          technicalMeaning:
            'Narrow AI excels within strictly bounded problem spaces (`image classification, game playing`) without general comprehension; Artificial General Intelligence (`AGI`) denotes hypothetical systems matching or exceeding broad, flexible human-level cognition across domains.',
          simpleMeaningHi:
            'Narrow AI किसी एक सीमित काम (जैसे image पहचानना या game खेलना) में बहुत तेज होता है, पर उसे दुनिया की सामान्य समझ नहीं होती। इसके उलट Artificial General Intelligence (AGI) एक काल्पनिक AI है जो हर क्षेत्र में इंसान जैसी या उससे बेहतर समझ रख सके।',
          contrastTerm: 'Artificial General Intelligence (`AGI`) / Superintelligence',
          sourceAnchor: 'Müller (2025, pp. 14–30)',
        },
        {
          term: 'Moral Status (Agency vs. Patiency)',
          transliteration: 'Normative & STS Categories',
          tradition: 'Applied Ethics & Science and Technology Studies (`STS`)',
          literalMeaning: 'Standing to owe moral duties (`agency`) or receive moral consideration (`patiency`)',
          technicalMeaning:
            'Moral agency entails capacity for morally accountable action; moral patiency entails deserving ethical regard or protection from mistreatment. STS contrasts intrinsic properties-based criteria with relational attribution in human–machine networks.',
          simpleMeaningHi:
            'Moral agency का मतलब है नैतिक जिम्मेदारी उठाने की क्षमता, जबकि moral patiency का मतलब है नैतिक देखभाल या सम्मान पाने का हक। STS इस बात पर बहस करता है कि AI को सिर्फ अंदरूनी गुणों (properties) से आंकें या इंसानों के साथ उसके relational बर्ताव से, न कि उसे महज एक neutral tool मान लें।',
          contrastTerm: 'Mere Instrument / Value-Neutral Tool',
          sourceAnchor: 'Redaelli (2023), Discover Artificial Intelligence, 3(1), 25',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: NORMATIVE AND META-NORMATIVE DIMENSIONS OF AI ETHICS
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Normative and Meta-Normative Dimensions of AI Ethics',
      whatThisUnitCovers:
        'Examines how abstract moral ideals translate into governance through **Paula Boddington’s (2017)** analysis of AI codes of ethics, **Mike Ananny’s (2016)** socio-technical ethics of algorithms (`convening, observation, probability, timeliness`), and **Thilo Hagendorff’s (2020)** meta-ethical evaluation of AI guidelines.',
      simpleIntro:
        'Tech companies love publishing glossy AI ethics pledges promising fairness, transparency, and safety. Yet harmful algorithms keep shipping anyway. Why is there such a gap between nice-sounding rules and real-world behavior? This unit examines the deeper moral logic of AI rules. Paula Boddington explains what a serious AI code requires, Mike Ananny asks how we hold shifting algorithms accountable when nobody sees the whole system at once, and Thilo Hagendorff diagnoses ethics washing—when checklists replace genuine moral courage.',
      simpleIntroHi:
        'बड़ी tech कंपनियां निष्पक्षता, पारदर्शिता और सुरक्षा का वादा करने वाले चमकदार AI ethics घोषणापत्र छापना बहुत पसंद करती हैं। फिर भी नुकसान पहुंचाने वाले algorithms लगातार बाजार में उतरते रहते हैं। आखिर इन अच्छे नियमों और असली कामकाज के बीच इतनी बड़ी खाई क्यों है? यह unit AI के नैतिक नियमों के पीछे की गहरी सोच को जांचती है। Paula Boddington बताती हैं कि एक गंभीर AI नियम-संहिता के लिए क्या जरूरी है, Mike Ananny पूछते हैं कि जब कोई एक व्यक्ति पूरे सिस्टम को न देख पाए तो बदलते algorithms को जिम्मेदार कैसे ठहराया जाए, और Thilo Hagendorff "ethics washing" की पोल खोलते हैं—जहां दिखावटी checklists असली नैतिक साहस की जगह ले लेती हैं।',
      readingGuides: [
        {
          citation: 'Paula Boddington (2017), Towards a Code of Ethics for Artificial Intelligence',
          simpleTakeaway:
            'Writing an ethics code for AI is much harder than writing one for doctors or lawyers, because AI crosses borders, updates fast, and lacks a single shared profession. Boddington asks who should write these rules, how to handle trade-offs, and how to make principles stick in real engineering teams.',
          deepInsight:
            'Boddington analyzes the meta-normative architecture of professional codes—distinguishing aspirational values from enforceable rules. She highlights structural challenges unique to AI: distributed responsibility, rapid capability shifts, and the difficulty of translating vague principles like transparency into operational engineering constraints.',
          simpleTakeawayHi:
            'AI के लिए ethics code लिखना डॉक्टरों या वकीलों के नियम बनाने से कहीं ज्यादा कठिन है, क्योंकि AI सीमाओं के पार चलता है, बहुत तेजी से बदलता है और इसका कोई एक तय पेशा नहीं है। Boddington पूछती हैं कि ये नियम कौन बनाए, टकराते मूल्यों के बीच फैसला कैसे हो, और इन्हें असली engineering टीमों की आदत कैसे बनाया जाए।',
          deepInsightHi:
            'Boddington पेशेवर आचार संहिताओं की meta-normative बनावट को परखते हुए आदर्शवादी मूल्यों (aspirational values) और लागू किए जा सकने वाले नियमों (enforceable rules) के बीच अंतर करती हैं। वे AI की खास संरचनात्मक चुनौतियों को सामने रखती हैं: बंटी हुई जिम्मेदारी, क्षमताओं में तेज बदलाव, और transparency जैसे अस्पष्ट सिद्धांतों को ठोस engineering शर्तों में बदलने की कठिनाई।',
        },
        {
          citation: 'Mike Ananny (2016), Toward an Ethics of Algorithms',
          simpleTakeaway:
            'An algorithm is not a static tool like a hammer; it is a living network of code, data, designers, and users reacting in real time. Ananny argues that judging algorithms fairly means watching how they gather people together, what they measure, how they predict odds, and when they act.',
          deepInsight:
            'Drawing on STS and media theory, Ananny shifts algorithmic ethics from isolated code inspection to socio-technical assemblages. Through four analytical dimensions—convening, observation, probability, and timeliness—he shows how accountability requires tracing networked power and temporal dynamics rather than seeking purely technical explainability.',
          simpleTakeawayHi:
            'कोई algorithm हथौड़े जैसा स्थिर औजार नहीं है; यह code, data, designers और real-time में प्रतिक्रिया देने वाले लोगों का एक जीवित जाल है। Ananny तर्क देते हैं कि algorithms को सही ढंग से परखने के लिए हमें यह देखना होगा कि वे किन लोगों को इकट्ठा करते हैं, क्या नापते हैं, संभावनाएं कैसे तय करते हैं, और किस वक्त कार्रवाई करते हैं।',
          deepInsightHi:
            'STS और media theory के सहारे Ananny algorithmic ethics को सिर्फ अकेले code की जांच से हटाकर socio-technical assemblages की ओर ले जाते हैं। चार आयामों—convening, observation, probability और timeliness—के जरिए वे दिखाते हैं कि जवाबदेही के लिए सिर्फ तकनीकी explainability नहीं, बल्कि नेटवर्क की ताकत और समय के असर को समझना जरूरी है।',
        },
        {
          citation: 'Thilo Hagendorff (2020), The Ethics of AI Ethics: An Evaluation of Guidelines',
          simpleTakeaway:
            'Hagendorff reviews dozens of major AI ethics guidelines and finds a sobering pattern: almost all mention fairness and privacy, yet almost none have teeth to punish violations. Without binding rules or character-driven engineering culture, ethics guidelines easily turn into harmless PR stunts—ethics washing.',
          deepInsight:
            'In a meta-ethical critique of deontological and checklist-driven AI governance, Hagendorff documents the enforceability gap across 22 major guidelines. He advocates complementing institutional regulation with virtue ethics, cultivating moral sensitivity and conscientious refusal among practitioners working inside profit-driven development pipelines.',
          simpleTakeawayHi:
            'Hagendorff दर्जनों बड़े AI ethics दिशानिर्देशों की समीक्षा करके एक कड़वा सच दिखाते हैं: लगभग सभी में fairness और privacy का जिक्र है, लेकिन नियम तोड़ने पर सजा देने की ताकत किसी में नहीं है। बिना सख्त नियमों और नैतिक साहस वाली engineering संस्कृति के, ये दिशानिर्देश सिर्फ एक सुरक्षित PR दिखावा—ethics washing—बनकर रह जाते हैं।',
          deepInsightHi:
            'Checklist-आधारित AI शासन की meta-ethical आलोचना में Hagendorff 22 प्रमुख दिशानिर्देशों में लागू करने की कमी को उजागर करते हैं। वे सुझाव देते हैं कि संस्थागत कानूनों के साथ-साथ virtue ethics को जोड़ा जाए ताकि मुनाफा कमाने की दौड़ के बीच engineers में नैतिक संवेदनशीलता और गलत काम से इनकार करने का साहस पैदा हो सके।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Paula Boddington (2017): Towards a Code of Ethics for Artificial Intelligence',
          tier: 'Basic',
          simpleBasicsHi:
            'Towards a Code of Ethics for Artificial Intelligence (2017) में दार्शनिक Paula Boddington पूछती हैं कि AI के लिए ऐसा आचार नियम कैसे बनाया जाए जो सच में काम करे। "ईमानदार बनो" या "नुकसान मत करो" जैसे ऊंचे नारे लिख देना बिल्कुल वैसे ही है जैसे नए साल पर लिया गया कोई धुंधला संकल्प ("मैं सेहतमंद बनूंगा!"), जो deadline के दबाव में जीरो बदलाव लाता है—जबकि अस्पताल की surgical safety checklist के पीछे डॉक्टरों का लाइसेंस और जवाबदेही जुड़ी होती है। इसलिए किसी AI code को दार्शनिक विचारों और रोजमर्रा के engineering काम के बीच का पुल बनना होगा।',
          simpleDeepHi:
            'Boddington (2017) दिखाती हैं कि ethics codes तीन रूपों में होते हैं: आदर्श बताने वाले (aspirational), जागरूकता फैलाने वाले (educational), और अनुशासन व कार्रवाई करने वाले (regulatory/disciplinary)। सिर्फ aspirational नारे इसलिए नाकाम होते हैं क्योंकि AI का कोई एक साझा लाइसेंस देने वाला संघ नहीं है, और जिम्मेदारी कई टीमों में बंटी होती है। जब तक इन सिद्धांतों को ठोस संस्थागत जवाबदेही और engineering की रोज की प्रक्रियाओं से नहीं जोड़ा जाता, वे कागजी ही बने रहते हैं।',
          layer1_whatIsIt:
            'In *Towards a Code of Ethics for Artificial Intelligence* (`2017`), philosopher **Paula Boddington** asks what makes a professional **code of ethics** genuinely workable for AI—warning that simply writing lofty slogans like “Be Fair” or “Do No Harm” fails unless codes bridge the chasm between **abstract moral philosophy**, **rapidly evolving technical engineering**, and **concrete institutional enforcement**.',
          layer2_whyItMattersAndAnalogy:
            'Compare a vague New Year’s resolution (*“Be a healthier person!”*) with a hospital’s surgical safety checklist backed by licensing boards. The resolution inspires warm feelings yet changes zero behavior under deadline pressure; the checklist translates values into verifiable duties. **Boddington (2017)** shows why AI ethics urgently needs to move beyond inspirational posters toward **action-guiding, context-sensitive codes** suited to a field where developers come from diverse, non-licensed corporate backgrounds.',
          layer3_deepMechanism:
            'Trace **Boddington’s (`2017`) core challenges in coding AI ethics**:\n**(1) Aspirational vs. Regulatory Codes:** Codes vary between *aspirational statements* (`signaling shared ideals`), *educational guides* (`raising awareness among engineers`), and *regulatory/disciplinary codes* (`imposing binding sanctions`).\n**(2) The Translation Gap:** Ethical concepts (`autonomy, dignity, fairness`) are contested and context-dependent, whereas software specifications require operational precision—requiring interdisciplinary collaboration rather than handing engineers vague philosophical adjectives.\n**(3) Novelty, Speed & Opacity:** Unlike traditional professions (`medicine, law`) anchored in long-standing fiduciary duties and licensing, AI spans autonomous weapons, hiring, diagnostics, and social media, demanding **living, adaptable governance** rather than rigid once-for-all checklists.',
          layer4_dialecticalObjections:
            'Skeptics argue that formal codes either **stifle technological innovation** through premature bureaucracy or remain **economically toothless** inside profit-driven corporations (`a critique deepened by Hagendorff 2020`). **Boddington (2017)** acknowledges that a bare written document cannot solve structural incentives alone, yet maintains that **explicit, well-crafted codes articulate shared normative benchmarks**—creating institutional visibility, professional identity, and grounds for public critique when violated.',
          layer5_expertFrontierAndTrap:
            '**Exam Distinction (`Code ≠ Ethical Theory`):** Never assume **Boddington (2017)** proposes *one universal algorithmic rulebook* that replaces moral judgment! Her central thesis is **procedural and meta-professional**: specifying *what conditions* an AI code must satisfy (`clarity on audience, enforceability, interdisciplinary translation, sensitivity to emergent risks`) to avoid becoming mere public-relations window dressing.',
          primarySource: 'Paula Boddington (2017), Towards a Code of Ethics for Artificial Intelligence (Cham: Springer)',
          recallAnchor:
            '**Boddington (2017):** AI codes fail when purely aspirational; must bridge **philosophical principles ↔ engineering practice ↔ institutional accountability**.',
        },
        {
          id: 'u2_c2',
          name: 'Mike Ananny (2016): Ethics of Algorithms — Convening, Observation, Probability & Timeliness',
          tier: 'Intermediate',
          simpleBasicsHi:
            '"Toward an Ethics of Algorithms" (2016) में Mike Ananny इस बात को खारिज करते हैं कि किसी algorithm को सिर्फ computer code के एक अलग टुकड़े की तरह परखा जा सकता है। मान लीजिए किसी शहर का emergency dispatch सिस्टम कुछ इलाकों में ambulance देर से भेजता है—तो सिर्फ Python script जांचने से आधा सच छूट जाएगा; आपको यह भी पूछना होगा कि सिस्टम किसने बनाया, किसका डेटा लिया गया और किसकी आवाज बाहर रखी गई। वे algorithm को code, आंकड़ों, संस्थाओं और इंसानी आदतों का एक जुड़ा हुआ जाल (socio-technical assemblage) मानते हैं।',
          simpleDeepHi:
            'STS और नैतिक दर्शन को जोड़ते हुए Ananny (2016) किसी algorithm को परखने के चार आयाम तय करते हैं: (1) Convening—यह किन लोगों, बाजारों या दर्शकों को आपस में जोड़ता है और किन्हें बाहर रखता है; (2) Observation—यह किसे और क्या नापता है (क्योंकि नापने का तरीका दुनिया को बदलता है); (3) Probability—यह अनिश्चितता और जोखिम का अनुमान कैसे लगाता है; और (4) Timeliness—यह कब, कितनी तेजी से या किस देरी से फैसला लेता है।',
          layer1_whatIsIt:
            'In *“Toward an Ethics of Algorithms: Convening, Observation, Probability, and Timeliness”* (`Science, Technology, & Human Values, 2016`), **Mike Ananny** rejects treating an algorithm ethically as an isolated chunk of computer code. Instead, he defines an algorithm as a **networked socio-technical assemblage** of software, data, institutions, and human practices—proposing four interlocking normative questions: **convening, observation, probability, and timeliness**.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a city’s emergency dispatch system delays ambulances in certain neighborhoods. Auditing *only* the sorting script in Python misses half the ethics! You have to ask: Who built the system and **convened** which public voices (`or excluded them`)? What sensors **observe** neighborhoods and what goes unmeasured? How do **probabilistic** risk scores turn uncertainty into action? And how does real-time **timeliness** (`split-second automated triage`) foreclose human deliberation? **Ananny (2016)** shifts ethics from *inspecting source code* to *auditing the entire algorithmic public life*.',
          layer3_deepMechanism:
            'Unpack **Ananny’s (`2016, pp. 93–117`) four analytical dimensions** (`bridging STS and moral philosophy`):\n**(1) Convening:** Algorithms assemble publics, markets, and audiences (`newsfeeds, ad targeting`); ethics asks *who is brought together, who is excluded, and who holds power over the terms of association*.\n**(2) Observation:** Algorithms see through categorized proxies (`clicks, sensors, demographic labels`), rendering certain bodies hyper-visible while erasing unquantified realities.\n**(3) Probability:** Rather than recording fixed certainties, predictive systems calculate likelihoods and **act upon probabilistic classifications as if they were settled truth**—reshaping future social opportunities.\n**(4) Timeliness:** Automated infrastructures compress decision timescales (`high-frequency trading, automated moderation`), **pre-empting democratic slowness and reflective human accountability**.',
          layer4_dialecticalObjections:
            'Computer scientists seeking crisp mathematical fairness metrics (`e.g., equal false-positive rates`) sometimes criticize socio-technical assemblage frameworks as **too broad or difficult to formalize in code**. **Ananny (2016)** responds that **narrow code-centric fixes obscure where moral power actually operates**: changing a threshold variable leaves intact *who gets observed, whose uncertainty counts as risk, and how fast automated judgment strikes*.',
          layer5_expertFrontierAndTrap:
            '**Key Primary-Text Anchor (`Ananny 2016`):** Memorize all **four exact pillars**—**Convening, Observation, Probability, Timeliness**—and note Ananny’s methodological refusal to separate **“technical algorithm”** from **“social assemblage”**: ethics lives inside the **human–machine relational network**, not solely inside isolated lines of code.',
          primarySource: 'Mike Ananny (2016), “Toward an ethics of algorithms: Convening, observation, probability, and timeliness”, Science, Technology, & Human Values, 41(1), 93–117',
          recallAnchor:
            '**Ananny (2016):** Algorithms = **socio-technical assemblages** audited via **Convening, Observation, Probability, and Timeliness**.',
        },
        {
          id: 'u2_c3',
          name: 'Thilo Hagendorff (2020): Meta-Ethical Critique of AI Guidelines, “Ethics Washing” & Virtue Ethics',
          tier: 'Expert',
          simpleBasicsHi:
            '"The Ethics of AI Ethics: An Evaluation of Guidelines" (2020) में Thilo Hagendorff दुनिया भर के दर्जनों बड़े AI दिशानिर्देशों की गहन जांच करके "सिद्धांत और व्यवहार के बीच की खाई" को सामने लाते हैं। सोचिए कोई कार बनाने वाली कंपनी, जो सुरक्षा घोटालों में फंसी हो, सरकारी कानून से बचने के लिए "सुरक्षित ड्राइविंग के 10 प्यारे सिद्धांत" नाम की एक रंगीन पुस्तिका छाप दे—लेकिन न कोई crash test हो, न जुर्माना लगे और न ही कार के डिजाइन में कोई बदलाव हो। Hagendorff यही दिखाते हैं कि बिना सजा या बदलाव के ये नियम सिर्फ "ethics washing" बन जाते हैं।',
          simpleDeepHi:
            '22 प्रमुख नीति-पत्रों के अध्ययन (जैसे Fjeld et al. 2019 के नक्शे की तरह) में Hagendorff (2020) पाते हैं कि privacy, fairness और accountability जैसे शब्द तो खूब दोहराए जाते हैं, लेकिन किसी में भी उल्लंघन पर कानूनी प्रतिबंध नहीं है और कई जरूरी नुकसान (जैसे श्रम शोषण या पर्यावरण असर) छूट जाते हैं। इसका हल वे दो स्तरों पर देखते हैं: बाहर से बाध्यकारी सरकारी कानून (binding governance) और अंदर से virtue ethics का विकास—ताकि engineers में moral sensitivity और गलत प्रोजेक्ट को मना करने की हिम्मत आए।',
          layer1_whatIsIt:
            'In *“The Ethics of AI Ethics: An Evaluation of Guidelines”* (`Minds and Machines, 2020, pp. 99–120`), **Thilo Hagendorff** performs a **meta-ethical evaluation** of dozens of major AI ethics guidelines (`corporate, governmental, NGO`). He reveals a stark **principle–practice gap**: while abstract principles (`accountability, privacy, fairness`) dominate declarations, guidelines routinely lack enforcement mechanisms, neglect crucial issues (`hidden labor, environmental cost, political power`), and risk functioning as **“ethics washing”**—prompting him to advocate **virtue ethics** (`compare Vallor 2016`) over empty deontological checklists.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a car manufacturer facing safety scandals publishing a glossy pamphlet titled *“10 Principles of Caring Driving”*—with **zero crash-test penalties, zero independent inspectors, and zero engineering redesigns**—purely to ward off government regulation! That is **ethics washing** (`Hagendorff 2020`). Even well-meaning developers rarely violate ethics out of ignorance of abstract words like “fairness”; they compromise under **structural economic pressures, lack of institutional backing, and moral desensitization**, which rule-lists alone fail to cure.',
          layer3_deepMechanism:
            'Trace **Hagendorff’s (`2020, pp. 99–120`) meta-ethical diagnosis**:\n**(1) Empirical Audit of Guidelines:** Reviewing prominent AI ethics documents (`mirroring mapping initiatives like Fjeld et al. 2019`), Hagendorff finds heavy repetition of top-tier principles (`accountability, privacy, fairness, transparency`) alongside **glaring omissions** (`AI in warfare, labor exploitation, ecological footprint, psychological manipulation`).\n**(2) Why Deontological Principle-Checklists Fail:** Guidelines rely predominantly on **deontological / rule-based rhetoric** without binding sanctions, legal teeth, or actionable technical translation (`what Boddington 2017 flagged as the translation gap`)—becoming **instrumentalized as marketing shields (`ethics washing`)** to preempt hard law.\n**(3) The Virtue-Ethical Turn:** Drawing on **moral psychology and virtue ethics** (`resonating with Shannon Vallor 2016`), Hagendorff urges shifting focus from purely abstract rule-lists to cultivating **situational moral sensitivity, responsibility, empathy, and institutional cultures** where practitioners actively notice and resist harmful design.',
          layer4_dialecticalObjections:
            'Policy scholars argue that **non-binding principles still play a crucial early role**: building international consensus (`Fjeld et al. 2019` tracks convergence around human rights) that later crystallizes into binding statutes like data-protection or AI risk legislation. Moreover, critics of pure virtue ethics warn that **relying on individual developer virtues** risks letting systemic corporate incentives off the hook! **Hagendorff (2020)** does not reject binding law—he argues that **both hard legal regulation AND virtue-cultivated institutional agency** are indispensable, precisely because soft voluntary checklists deliver neither.',
          layer5_expertFrontierAndTrap:
            '**Meta-Ethical Precision (`Unit 2 Capstone`):** Distinguish **Normative AI Ethics** (*“What principles should AI obey—fairness, privacy, transparency?”*) from **Meta-Ethical / Meta-Normative Analysis** (*“Why do published AI ethics guidelines fail to motivate or bind action, and which moral framework—deontological rules vs. virtue ethics + binding law—actually guides conduct?”*). **Hagendorff (2020)** explicitly attacks **isolated, unenforceable deontological principle-lists**, NOT ethical accountability itself!',
          primarySource: 'Thilo Hagendorff (2020), “The ethics of AI ethics: An evaluation of guidelines”, Minds and Machines, 30(1), 99–120',
          recallAnchor:
            '**Hagendorff (2020):** Principle-only AI guidelines risk **ethics washing** (`zero sanctions, omitted harms`); shift toward **binding governance + virtue ethics (`moral sensitivity`)**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Ananny’s Assemblage Argument for Algorithmic Ethics Beyond Isolated Code',
          proponent: 'Mike Ananny',
          sourceWork: 'Ananny (2016), Science, Technology, & Human Values, 41(1), 93–117',
          premises: [
            'Algorithmic systems operate not as self-contained mathematical scripts, but as networked socio-technical assemblages linking software, training datasets, institutional incentives, and human users.',
            'Ethical harms emerge across how algorithms convene publics, selectively observe populations, act upon probabilistic predictions, and compress decision timeliness.',
            'Auditing isolated source code or abstract mathematical fairness formulas ignores these four socio-technical power relations.',
          ],
          bridgeRule:
            'Adequacy Condition for Algorithmic Ethics: An ethical framework is adequate only if its unit of analysis matches the actual socio-technical site where normative consequences are produced.',
          conclusion:
            'Therefore, algorithmic ethics must evaluate networked assemblages along the four dimensions of convening, observation, probability, and timeliness rather than confining inquiry to isolated code.',
          classicObjection:
            'Engineers need concrete, localized software metrics (`such as dataset balance or loss-function constraints`) to debug systems; broad socio-technical critiques offer no actionable programming specification.',
          counterReply:
            'Ananny does not reject technical metrics; rather, his four categories expose *which* real-world exclusions, probabilistic assumptions, and speed-induced accountability gaps technical specs must be redesigned to address.',
          simpleSummaryHi:
            'Mike Ananny कहते हैं कि algorithms को सिर्फ अकेले computer code की तरह जांचना गलत है; असल में वे code, data, institutions और इंसानों से बने networked socio-technical assemblages हैं। नैतिक नुकसान चार जगहों से पैदा होता है — convening (किसे शामिल या बाहर किया), observation (क्या दिखता है), probability (अनुमान को सच मान लेना), और timeliness (बहुत तेज फैसलों से सोचने का वक्त छिन जाना)। अगर engineers कहें कि उन्हें debugging के लिए छोटे technical metrics चाहिए, तो Ananny का जवाब है कि वे technical metrics के खिलाफ नहीं हैं, बल्कि ये चार आयाम बताते हैं कि किन असली social exclusions को नापना जरूरी है।',
        },
        {
          id: 'u2_a2',
          title: 'Hagendorff’s Meta-Ethical Argument Against Purely Principle-Based AI Guidelines',
          proponent: 'Thilo Hagendorff',
          sourceWork: 'Hagendorff (2020), Minds and Machines, 30(1), 99–120',
          premises: [
            'Existing AI ethics guidelines overwhelmingly consist of abstract, non-binding deontological principles (`fairness, accountability, transparency, privacy`) lacking legal enforcement or technical operationalization.',
            'Empirical observation shows such voluntary codes exert minimal behavioral restraint on commercial AI development and frequently serve as “ethics washing” to deter binding regulation.',
            'Durable moral action in complex engineering environments requires situational moral perception, character dispositions, and institutional accountability rather than memorized rule checklists.',
          ],
          bridgeRule:
            'Meta-Normative Efficacy Principle: Ethical frameworks that neither bind behavior institutionally nor engage practitioners’ moral psychology fail as practical guides for technology governance.',
          conclusion:
            'Therefore, the ethics of AI ethics must move beyond non-binding principle-lists toward binding governance combined with a virtue-ethical focus on moral sensitivity and situated responsibility.',
          classicObjection:
            'Emphasizing personal virtue in developers risks privatizing systemic corporate problems, while non-binding guidelines still lay indispensable conceptual groundwork for future international law (`Fjeld et al. 2019`).',
          counterReply:
            'Hagendorff explicitly pairs virtue-ethical cultivation with structural and legal enforcement; his target is *self-contained voluntary checklists* used as substitutes for real regulation and moral agency.',
          simpleSummaryHi:
            'Thilo Hagendorff का meta-ethical argument दिखाता है कि आज के ज्यादातर AI ethics guidelines सिर्फ कागजी, non-binding deontological principles हैं जिनका कंपनियों पर खास असर नहीं पड़ता और जो अक्सर ’ethics washing’ का काम करते हैं। असली नैतिक व्यवहार के लिए सिर्फ नियमों की लिस्ट नहीं, बल्कि engineers में virtue-ethical moral sensitivity और सख्त legal/institutional accountability चाहिए। अगर कोई कहे कि virtue पर जोर देने से corporate समस्याएं निजी बन जाएंगी, तो Hagendorff साफ करते हैं कि वे virtue को सख्त कानून और institutional enforcement के साथ जोड़ते हैं, न कि अकेले छोड़ते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Code of Ethics (Aspirational vs. Regulatory)',
          transliteration: 'Professional & Applied Ethics Taxonomy',
          tradition: 'AI Governance & Applied Ethics',
          literalMeaning: 'Formalized statement of norms governing professional practice',
          technicalMeaning:
            'Distinction highlighted by Paula Boddington between aspirational/educational declarations of shared ideals and enforceable regulatory codes backed by institutional oversight, technical specificity, and sanctions.',
          simpleMeaningHi:
            'Paula Boddington के अनुसार Code of Ethics दो तरह के होते हैं — aspirational (सिर्फ आदर्श बताने वाले) और regulatory (जिनके पीछे institutional जांच, technical नियम और सजा का प्रावधान हो)। यह बिना नियम वाली मनमानी corporate discretion से अलग है।',
          contrastTerm: 'Ad-Hoc / Unregulated Corporate Discretion',
          sourceAnchor: 'Boddington (2017), Towards a Code of Ethics for Artificial Intelligence',
        },
        {
          term: 'Algorithmic Assemblage',
          transliteration: 'Socio-Technical Network Concept',
          tradition: 'Science and Technology Studies (`STS`) & Media Ethics',
          literalMeaning: 'Entangled network of code, data, institutions, and human actors',
          technicalMeaning:
            'Mike Ananny’s unit of ethical analysis: refusing to isolate software code from the institutional practices, observational categories, probabilistic inferences, publics (`convening`), and temporal speeds (`timeliness`) that enact algorithmic power.',
          simpleMeaningHi:
            'Mike Ananny का Algorithmic Assemblage बताता है कि algorithm सिर्फ अकेला code नहीं, बल्कि code, data, संस्थाओं, लोगों और समय की रफ्तार से जुड़ा पूरा नेटवर्क है। यह सिर्फ code-centric या technical-only नजरिये से आगे बढ़कर सामाजिक पहलुओं को देखता है।',
          contrastTerm: 'Code-Centric / Technical-Only Determinism',
          sourceAnchor: 'Ananny (2016), Science, Technology, & Human Values, 41(1), 93–117',
        },
        {
          term: 'Ethics Washing',
          transliteration: 'Critical AI Governance Term',
          tradition: 'Meta-Ethics of AI Policy',
          literalMeaning: 'Cosmetic adoption of ethical language to deflect scrutiny',
          technicalMeaning:
            'Strategic deployment of non-binding AI ethics principles, boards, or pledges by organizations to project moral legitimacy and pre-empt binding legal regulation without altering core business incentives or harmful designs.',
          simpleMeaningHi:
            'Ethics Washing का मतलब है कंपनियों द्वारा सिर्फ दिखावे के लिए non-binding AI ethics principles या boards बना लेना ताकि आलोचना और सख्त कानून से बचा जा सके, जबकि नुकसानदायक business model वैसा ही चलता रहे। इसका असली विकल्प enforceable accountability और structural बदलाव है।',
          contrastTerm: 'Enforceable Accountability & Structural Redesign',
          sourceAnchor: 'Hagendorff (2020), Minds and Machines, 30(1), 99–120',
        },
        {
          term: 'Meta-Ethical Analysis of AI Ethics',
          transliteration: 'Second-Order Normative Inquiry',
          tradition: 'Meta-Ethics & Moral Psychology',
          literalMeaning: 'Evaluating the foundations, motivation, and efficacy of ethical codes themselves',
          technicalMeaning:
            'Second-order scrutiny of *how* AI ethics frameworks function—contrasting ungrounded deontological checklists against virtue-ethical moral psychology (`Hagendorff 2020; Vallor 2016`) and auditing gaps between declared principles and lived outcomes.',
          simpleMeaningHi:
            'Meta-Ethical Analysis of AI Ethics सिर्फ fairness या privacy जैसे सिद्धांतों की लिस्ट बनाने के बजाय यह जांचता है कि ये ethics codes खुद कितने असरदार हैं और व्यवहार क्यों नहीं बदल पाते। इसमें Hagendorff और Vallor जैसे विचारक कागजी checklist की जगह virtue ethics और moral psychology पर ध्यान देते हैं।',
          contrastTerm: 'First-Order Principle Listing (`e.g., naming fairness or privacy`)',
          sourceAnchor: 'Hagendorff (2020, pp. 99–120); Vallor (2016)',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: APPROACHES TO RESPONSIBLE AI
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Approaches to Responsible AI',
      whatThisUnitCovers:
        'Contrasts proactive engineering integration of human values via **Value Sensitive Design (`VSD`)** (`Friedman, Kahn & Borning 2002`) with structural power redistribution and intersectional feminism in **Design Justice** (`Costanza-Chock 2018`).',
      simpleIntro:
        'If ethics cannot stay trapped in lofty mission statements, it has to enter the blueprint room where software gets built. This unit compares two influential ways to build technology responsibly from day one. Value Sensitive Design asks engineers to identify human values early and weave them thoughtfully into software architecture. Design Justice pushes even further, asking a sharper political question: who gets to sit at the design table in the first place, and who pays the price when a system goes wrong?',
      simpleIntroHi:
        'अगर नैतिकता सिर्फ बड़ी-बड़ी घोषणाओं में कैद नहीं रह सकती, तो उसे सीधे उस कमरे में आना होगा जहां software का नक्शा बनता है। यह unit पहले दिन से ही जिम्मेदार तकनीक बनाने के दो मशहूर तरीकों की तुलना करती है। Value Sensitive Design engineers से कहता है कि वे शुरुआत में ही मानवीय मूल्यों को पहचानें और उन्हें सोच-समझकर software के ढांचे में बुन दें। वहीं Design Justice एक और तीखा राजनीतिक सवाल पूछती है: डिजाइन की मेज पर बैठने का हक सबसे पहले किसे मिलता है, और जब कोई सिस्टम गलत चलता है तो उसकी कीमत किसे चुकानी पड़ती है?',
      readingGuides: [
        {
          citation: 'Sasha Costanza-Chock (2018), Design Justice',
          simpleTakeaway:
            'Standard design often builds for an imaginary average user, leaving out women, disabled people, or marginalized communities. Costanza-Chock argues that true justice means letting the people most affected by a technology lead its design—not merely inviting them for feedback after decisions are already locked in.',
          deepInsight:
            'Rooted in Black feminist intersectionality and participatory action research, Design Justice interrogates how the matrix of domination (Patricia Hill Collins) becomes materialized in technical artifacts. It challenges neutral-user assumptions in human-computer interaction, demanding structural redistribution of design power and accountability.',
          simpleTakeawayHi:
            'आमतौर पर design किसी काल्पनिक "औसत उपयोगकर्ता" को ध्यान में रखकर बनता है, जिससे महिलाएं, दिव्यांग लोग या हाशिए पर मौजूद समुदाय छूट जाते हैं। Costanza-Chock का तर्क है कि असली न्याय का मतलब है कि तकनीक से सबसे ज्यादा प्रभावित होने वाले लोग खुद उसके निर्माण का नेतृत्व करें—न कि फैसले पक्के होने के बाद उन्हें बस राय देने के लिए बुलाया जाए।',
          deepInsightHi:
            'Black feminist intersectionality और participatory action research से जुड़ा Design Justice यह जांचता है कि Patricia Hill Collins का "matrix of domination" कैसे तकनीकी चीजों में ढल जाता है। यह human-computer interaction में "neutral user" की धारणा को तोड़ता है और डिजाइन की सत्ता व जवाबदेही के ढांचागत बंटवारे की मांग करता है।',
        },
        {
          citation: 'Friedman, Kahn & Borning (2002), Value Sensitive Design',
          simpleTakeaway:
            'Every app already nudges human behavior—for instance, whether a browser hides or highlights privacy settings. Value Sensitive Design gives engineers a three-part method (studying ethics, interviewing users, and tweaking technical features) so values like privacy, trust, and autonomy are built in deliberately rather than by accident.',
          deepInsight:
            'Value Sensitive Design (VSD) proposes an interactional stance between technological determinism and pure social constructivism via a tripartite methodology: conceptual, empirical, and technical investigations. Critics note that without explicit power analysis, VSD can struggle to adjudicate irreconcilable value conflicts between corporate and public stakeholders.',
          simpleTakeawayHi:
            'हर app पहले से ही हमारे व्यवहार को एक दिशा में मोड़ता है—मसलन, कोई browser privacy settings को छिपाता है या सामने दिखाता है। Value Sensitive Design engineers को तीन हिस्सों वाला तरीका (नैतिकता का अध्ययन, लोगों से बातचीत और तकनीकी बदलाव) देता है ताकि privacy, trust और autonomy जैसे मूल्य अनजाने के बजाय जानबूझकर तकनीक में जोड़े जाएं।',
          deepInsightHi:
            'Value Sensitive Design (VSD) एक त्रिस्तरीय कार्यप्रणाली—conceptual, empirical और technical जांच—के जरिए technological determinism और शुद्ध social constructivism के बीच एक interactional रास्ता चुनती है। हालांकि आलोचक ध्यान दिलाते हैं कि सत्ता के स्पष्ट विश्लेषण के बिना, VSD कंपनियों और आम जनता के बीच के टकराते हितों को सुलझाने में कमजोर पड़ सकता है।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Friedman, Kahn & Borning (2002): Value Sensitive Design (VSD) & Tripartite Methodology',
          tier: 'Intermediate',
          simpleBasicsHi:
            '"Value Sensitive Design: Theory and Methods" (2002) में Batya Friedman, Peter Kahn और Alan Borning एक ऐसे proactive तरीके की नींव रखते हैं जो नैतिक मानवीय मूल्यों (जैसे privacy, autonomy, trust और informed consent) को शुरू से ही तकनीक के अंदर बुन देता है। पहले एक पूरी गगनचुंबी इमारत खड़ी कर देना और फिर बाहर के शीशों पर आग से बचने की सीढ़ी चिपकाने की कोशिश करना बहुत महंगा, भद्दा और खतरनाक होता है—फिर भी tech कंपनियां अक्सर विवाद होने के बाद AI में "ethics patch" जोड़ती हैं। VSD कहता है कि मूल्य तकनीक के पहले ब्लूप्रिंट में ही होने चाहिए।',
          simpleDeepHi:
            'VSD की बुनियाद एक Interactional Stance पर है: मूल्य न तो अकेले code में जड़ होते हैं और न ही सिर्फ समाज की मनमानी कल्पना हैं, बल्कि वे तकनीक के गुणों और इंसानी इस्तेमाल के मेल से बनते हैं। इसके तीन जांच चक्र साथ चलते हैं: Conceptual (कौन से direct और indirect stakeholders प्रभावित होंगे और कौन-से मूल्य दांव पर हैं), Empirical (असल लोग उस तकनीक के साथ कैसा अनुभव करते हैं), और Technical (software के कौन-से फीचर किन मूल्यों को बढ़ावा देते हैं या दबाते हैं)।',
          layer1_whatIsIt:
            'In *“Value Sensitive Design: Theory and Methods”* (`2002, pp. 1–8`), **Batya Friedman, Peter Kahn, and Alan Borning** pioneer **Value Sensitive Design (`VSD`)**: a theoretically grounded, proactive approach to technology design that embeds **human values of ethical import** (`privacy, autonomy, trust, informed consent, fairness`) directly into software and hardware architectures via an iterative **tripartite methodology**—**Conceptual, Empirical, and Technical investigations**.',
          layer2_whyItMattersAndAnalogy:
            'Building a skyscraper first and then trying to tape fire escapes onto the exterior glass is clumsy, expensive, and unsafe. Yet technology firms routinely ship AI tools first and bolt “ethics patches” on only after public scandal! **VSD** insists values belong in the **architectural blueprint from day one**—identifying not just paying buyers (**direct stakeholders**), but everyone whose lives the system touches downstream (**indirect stakeholders**).',
          layer3_deepMechanism:
            'Master **VSD’s (`2002`) architectural mechanics**:\n**(1) Interactional Stance:** Values are *neither* purely baked deterministically into code regardless of society *nor* purely arbitrary social projections—they emerge dynamically through **interaction between technical affordances and human use**.\n**(2) Direct vs. Indirect Stakeholders:** *Direct stakeholders* interact directly with the system (`doctors, users, drivers`); *indirect stakeholders* are affected without touching the interface (`patients whose data trains models, pedestrians near self-driving cars, job applicants screened out`).\n**(3) Iterative Tripartite Methodology:**\n- **Conceptual Investigations:** Philosophically clarify relevant values, identify direct/indirect stakeholders, and analyze **value tensions** (`e.g., transparency vs. privacy`).\n- **Empirical Investigations:** Observe/interview real human contexts (`qualitative & quantitative studies`) to see how users actually experience and prioritize values.\n- **Technical Investigations:** Audit *how* existing system features support or undermine values (`retrospective`) and proactively engineer code/UI features (`prospective`) to realize target values.',
          layer4_dialecticalObjections:
            'Critical design theorists—most forcefully **Sasha Costanza-Chock (2018)**—charge that classic VSD often treats values as **universal, neutral abstractions** (`“privacy” or “trust” in general`) and leaves **professional designers as benevolent arbiters** “balancing” stakeholders without asking *who holds decision-making power*, *who owns the infrastructure*, or *how white-supremacist/patriarchal/ableist norms shape design priorities*.',
          layer5_expertFrontierAndTrap:
            '**Exact Tripartite Sequence Trap (`VSD 2002`):** Students often memorize “Conceptual, Empirical, Technical” as a linear waterfall (`1 → 2 → 3`). **Friedman, Kahn & Borning (2002)** emphasize that VSD is **iterative and integrative**—technical discoveries reshape conceptual stakeholder analysis, while empirical findings uncover unforeseen value conflicts demanding technical redesign!',
          primarySource: 'Batya Friedman, Peter Kahn, & Alan Borning (2002), “Value sensitive design: Theory and methods”, University of Washington Technical Report, 2(8), 1–8',
          recallAnchor:
            '**VSD (Friedman, Kahn & Borning 2002):** Proactive **Interactional** design using **Conceptual + Empirical + Technical** loops across **Direct & Indirect Stakeholders**.',
        },
        {
          id: 'u3_c2',
          name: 'Sasha Costanza-Chock (2018): Design Justice & Intersectional Feminist Frameworks',
          tier: 'Intermediate',
          simpleBasicsHi:
            '"Design Justice: Towards an Intersectional Feminist Framework for Design Theory and Practice" (2018) में Sasha Costanza-Chock दिखाते हैं कि कोई भी तकनीक तटस्थ नहीं होती, बल्कि उसका फायदा और नुकसान समाज की ताकत के ढांचे के हिसाब से बंटता है। सोचिए हवाई अड्डे के body scanners या public transit apps, जिन्हें किसी ऐसे "सामान्य" व्यक्ति को सोचकर बनाया गया हो जो पूरी तरह सक्षम, cisgender और अच्छी कमाई वाला है—नतीजा यह होता है कि वही मशीनें transgender लोगों के शरीर को "खतरा" बता देती हैं या wheelchair वालों का रास्ता छोड़ देती हैं। Design Justice इस छुपे भेदभाव को जड़ से बदलने की मांग करती है।',
          simpleDeepHi:
            'Patricia Hill Collins के "matrix of domination" (नस्ल, वर्ग, लिंग, दिव्यांगता और नागरिकता का आपसी जाल) पर आधारित Costanza-Chock (2018) दिखाते हैं कि सतही "diversity" सुधार इस संरचनात्मक भेदभाव को नहीं मिटा सकते। इसलिए Design Justice किसी तथाकथित "unmarked universal user" को खारिज करती है, डिजाइनरों की अच्छी नीयत के बजाय असल नतीजों को देखती है, और मांग करती है कि जिन समुदायों पर सबसे ज्यादा असर पड़ता है, वे खुद डिजाइन प्रक्रिया की अगुवाई करें।',
          layer1_whatIsIt:
            'In *“Design Justice: Towards an Intersectional Feminist Framework for Design Theory and Practice”* (`2018, pp. 1–15`), **Sasha Costanza-Chock** advances **Design Justice**: an approach analyzing how design systematically distributes benefits and harms across the **matrix of domination** (`race, class, gender, disability, sexuality, citizenship`) and demanding that **communities most harmed by design lead design processes** rather than remaining passive test subjects.',
          layer2_whyItMattersAndAnalogy:
            'Consider airport body-scanner millimeter-wave software or public transit apps designed exclusively around a “standard” able-bodied, cisgender, high-income commuter (`“universal design”`). When algorithms flag transgender bodies as “anomalies,” or exclude wheelchair users and unbanked riders, no individual engineer needed malicious hatred—the **default user assumptions** silently encoded systemic privilege! **Design Justice** flips the slogan from *“design for marginalized users”* to **“nothing about us without us”**: shifting control of design framing, ownership, and evaluation directly to affected communities.',
          layer3_deepMechanism:
            'Trace **Costanza-Chock’s (`2018, pp. 1–15`) intersectional framework**:\n**(1) Matrix of Domination (`Patricia Hill Collins`):** Power operates across intersecting structural, disciplinary, hegemonic, and interpersonal domains—meaning single-axis “diversity” tweaks fail to fix compounded oppression (`echoed empirically in Buolamwini & Gebru 2018` and `Klein & D’Ignazio 2024`).\n**(2) Critique of “Universal” & “User-Centered” Design:** Mainstream design typically imagines an unmarked “default” user (`white, male, cis, able-bodied, English-speaking`), relegating others to costly “edge cases.”\n**(3) Core Commitments of Design Justice:** *(a)* Design to **sustain, heal, and empower** communities rather than extract from them; *(b)* Center voices of those **directly impacted** by outcomes; *(c)* Prioritize **design’s impact on the community over designer intentions**; *(d)* Value **local, experiential, non-credentialed expertise** alongside technical skill (`making designers accountable facilitators rather than solitary experts`).',
          layer4_dialecticalObjections:
            'Mainstream engineering managers object that full community-led co-design is **slow, costly, hard to scale globally, and unclear when different marginalized subgroups disagree** over competing design goals. **Costanza-Chock (2018)** replies that speed achieved by ignoring marginalized harms simply **externalizes catastrophic costs onto vulnerable populations**—and Design Justice offers concrete participatory governance protocols (`community accountability, open licensing, localized solutions`) rather than pretending one global commercial template fits all.',
          layer5_expertFrontierAndTrap:
            '**Critical Contrast (`Design Justice ≠ “Inclusive UX”`):** Do *not* reduce **Design Justice** to mere “diverse focus groups” or adding accessibility toggles late in production! Its defining philosophical move is **political and epistemic**: interrogating **who owns the design process, who defines the problem, and how systems reproduce or dismantle the matrix of domination**.',
          primarySource: 'Sasha Costanza-Chock (2018), “Design justice: Towards an intersectional feminist framework for design theory and practice”, DRS International Conference 2018, pp. 1–15',
          recallAnchor:
            '**Costanza-Chock (2018):** **Design Justice** = intersectional feminism (`matrix of domination`), rejecting unmarked “universal” users and centering **community leadership over designer intent**.',
        },
        {
          id: 'u3_c3',
          name: 'Responsible AI Dialectics: Comparing Value Sensitive Design (`VSD`) and Design Justice',
          tier: 'Advanced',
          simpleBasicsHi:
            'VSD (Friedman, Kahn & Borning 2002) और Design Justice (Costanza-Chock 2018) को आमने-सामने रखने से Responsible AI की सबसे बड़ी बहस सामने आती है। सोचिए एक मोहल्ले का चौराहा संवारने वाले दो शहर योजनाकार: Planner A (VSD मॉडल) सबकी जरूरतें सुनकर गति, सुरक्षा और निजीपन के बीच संतुलन वाला नक्शा बनाता है; जबकि Planner B (Design Justice मॉडल) कहता है कि नक्शा बनाने वाली कलम ही सबसे ज्यादा प्रभावित मजदूरों, महिलाओं और दिव्यांग निवासियों के हाथ में होनी चाहिए। सवाल यही है कि जिम्मेदार AI सिर्फ अच्छे विशेषज्ञों के संतुलन से बनेगा या सत्ता के बंटवारे से?',
          simpleDeepHi:
            'Unit 3 के इन दोनों तरीकों में चार साफ अंतर हैं: (1) मूल्यों का स्रोत—VSD व्यापक रूप से माने गए मानवीय मूल्यों (privacy, trust) से शुरू होता है, जबकि Design Justice स्पष्ट रूप से intersectional feminist और anti-oppression राजनीति से शुरू होता है; (2) मुख्य प्रक्रिया—VSD में tripartite conceptual-empirical-technical तालमेल है, जबकि Design Justice में समुदाय-नेतृत्व और participatory co-design है; (3) विवादों का हल—VSD व्यापारिक और सामाजिक मूल्यों में संतुलन खोजता है, वहीं Design Justice पूछता है कि किसे फैसला लेने का हक मिला हुआ है; और (4) दोनों मिलकर तकनीकी बारीकी और सामाजिक न्याय का मजबूत मेल बना सकते हैं।',
          layer1_whatIsIt:
            'Examining **VSD (`Friedman, Kahn & Borning 2002`)** alongside **Design Justice (`Costanza-Chock 2018`)** exposes the central normative divide inside **Approaches to Responsible AI**: *Is responsible AI fundamentally a matter of **rigorous value-balancing by conscientious designers** (`VSD`), or does genuine justice require **structural redistribution of power and intersectional community governance** (`Design Justice`)?*',
          layer2_whyItMattersAndAnalogy:
            'Imagine two city planners redesigning a neighborhood transit hub. **Planner A (`VSD model`)** carefully maps direct commuters and indirect residents, studies competing values (`speed vs. safety vs. privacy`), and builds technical features balancing those values thoughtfully. **Planner B (`Design Justice model`)** asks first: *Why are corporate developers and credentialed planners holding veto power while transit workers and disabled commuters sit outside the boardroom?* Comparing both shows why **methodological rigor (`VSD`) without power analysis can inadvertently preserve unjust hierarchies**, while **structural justice (`Design Justice`) gains practical engineering traction when paired with VSD’s technical investigations**.',
          layer3_deepMechanism:
            'Map **four sharp comparative axes (`Unit 3 Synthesis`)**:\n**(1) Source of Values:** VSD often starts from **broadly recognized human values** (`privacy, trust, autonomy, welfare`) investigated conceptually; Design Justice grounds inquiry explicitly in **intersectional feminist anti-oppression (`matrix of domination`)**.\n**(2) Locus of Agency:** In classical VSD, trained researchers/designers orchestrate the tripartite investigation; in Design Justice, **impacted communities co-own problem framing and decision authority**.\n**(3) Treatment of Conflict:** VSD seeks **value trade-offs or design compromises** among stakeholders; Design Justice rejects false neutrality when marginalized communities face existential harm from dominant commercial interests.\n**(4) Technical Bridge:** Together, **Design Justice** sets the *political-epistemic compass* (*whose liberation and whose expertise count?*), while **VSD’s tripartite loop** provides *granular engineering mechanisms* to audit whether code actually implements those commitments (`connecting directly to Unit 4’s interface and dataset audits`).',
          layer4_dialecticalObjections:
            'Defenders of VSD note that later VSD scholarship incorporated **participatory and non-Western value perspectives**, contesting any caricature of VSD as strictly top-down. Conversely, political realists note that **both** VSD and Design Justice face corporate resistance whenever profit-maximizing platforms (`e.g., attention-extractive dark patterns in Unit 4`) clash with human flourishing—linking Unit 3 directly back to **Hagendorff’s (2020)** warning on institutional incentives.',
          layer5_expertFrontierAndTrap:
            '**Exam Essay Goldmine:** On DU essay questions comparing **VSD** and **Design Justice**, avoid writing *"VSD is good and Design Justice is better"* as a lazy slogan! Show **exact complementarity AND tension**: VSD contributes **tripartite Conceptual–Empirical–Technical rigor and Indirect Stakeholder mapping**, whereas Design Justice diagnoses VSD’s **structural blind spot around power, unmarked “universal” defaults, and intersectional justice**.',
          primarySource: 'Friedman, Kahn & Borning (2002), pp. 1–8; Costanza-Chock (2018), pp. 1–15',
          recallAnchor:
            '**VSD vs. Design Justice:** VSD = **tripartite value-balancing (`direct/indirect stakeholders`)**; Design Justice = **intersectional power redistribution (`impacted communities lead`)**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'The Interactional Tripartite Argument for Value Sensitive Design (VSD)',
          proponent: 'Batya Friedman, Peter Kahn & Alan Borning',
          sourceWork: 'Friedman, Kahn & Borning (2002), University of Washington Technical Report, 2(8), 1–8',
          premises: [
            'Technological artifacts are not value-neutral tools; their technical properties shape human possibilities, while social contexts reshape how technologies are used (`interactional stance`).',
            'Systems systematically affect both direct users and indirect non-users (`indirect stakeholders`), often generating unforeseen value tensions (`such as privacy vs. transparency`).',
            'Treating ethics solely as post-hoc regulation fails to alter embedded architectural affordances.',
          ],
          bridgeRule:
            'Proactive Design Integration Rule: Because values materialize through design–use interaction, responsible technology requires iterative conceptual, empirical, and technical investigation during creation.',
          conclusion:
            'Therefore, Value Sensitive Design’s tripartite methodology must be integrated throughout engineering design to safeguard human values for both direct and indirect stakeholders.',
          classicObjection:
            'Without an explicit theory of structural power, letting technical teams define and balance “universal human values” risks privileging dominant corporate or cultural norms.',
          counterReply:
            'VSD treats conceptual value definitions as revisable in light of empirical fieldwork with affected populations, providing an open scaffold that can be strengthened through explicit participatory and justice-centered commitments.',
          simpleSummaryHi:
            'Value Sensitive Design (VSD) का argument यह है कि technology कभी value-neutral नहीं होती — उसके design features और लोगों के इस्तेमाल के बीच लगातार interaction से moral values आकार लेते हैं। सिस्टम का असर सिर्फ direct users पर नहीं बल्कि indirect stakeholders (जो खुद सिस्टम नहीं चलाते) पर भी पड़ता है, इसलिए बाद में regulation लगाने के बजाय शुरुआत से ही Conceptual, Empirical और Technical जांच को बार-बार (iteratively) design में जोड़ना चाहिए। अगर यह आपत्ति उठे कि tech teams अपने हिसाब से ’universal values’ तय कर लेंगी, तो VSD का जवाब है कि affected लोगों के साथ empirical fieldwork करके इन value definitions को लगातार सुधारा जाता है।',
        },
        {
          id: 'u3_a2',
          title: 'Costanza-Chock’s Design Justice Argument Against Unmarked “Universal” Design',
          proponent: 'Sasha Costanza-Chock',
          sourceWork: 'Costanza-Chock (2018), DRS International Conference Proceedings, pp. 1–15',
          premises: [
            'Design processes operate within an interlocking matrix of domination (`race, class, gender, disability, sexuality`) that shapes who designs, whose bodies count as “normal,” and who bears systemic harms.',
            'Mainstream “universal” and expert-led user-centered design treats privileged defaults as neutral while marginalizing non-normative communities as edge cases.',
            'When communities directly harmed by technological systems are excluded from framing and governing design, good designer intentions still reproduce unequal distributions of benefits and burdens.',
          ],
          bridgeRule:
            'Intersectional Accountability Principle: Structural justice in design requires shifting problem-framing authority and governance from privileged experts to directly impacted marginalized communities.',
          conclusion:
            'Therefore, responsible AI and technology require Design Justice—centering intersectional feminist critique and community-led participatory control rather than top-down “inclusive” tweaks.',
          classicObjection:
            'In globalized technical infrastructures serving millions of heterogeneous users, full local community control over every algorithmic module is practically difficult to coordinate.',
          counterReply:
            'Design Justice does not demand chaos; it insists on accountable participatory governance, transparent impact evaluation prioritized over designer intent, and rejecting false one-size-fits-all deployments that harm vulnerable groups.',
          simpleSummaryHi:
            'Sasha Costanza-Chock का Design Justice argument कहता है कि कोई भी design प्रक्रिया race, class, gender और disability जैसी interlocking inequalities (matrix of domination) के भीतर काम करती है। आम ’universal design’ अनजाने में privileged लोगों को ही normal मान लेता है और marginalized लोगों को किनारे कर देता है, इसलिए अच्छी नीयत के बावजूद नुकसान जारी रहता है। अगर कोई कहे कि दुनिया भर के करोड़ों users वाले systems में हर जगह local community control मुमकिन नहीं, तो Design Justice का जवाब है कि इसका मतलब अराजकता नहीं, बल्कि accountable participatory governance और designer की नीयत से ज्यादा असली impact को प्राथमिकता देना है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Value Sensitive Design (VSD)',
          transliteration: 'Tripartite Design Methodology',
          tradition: 'Human–Computer Interaction (`HCI`) & Technology Ethics',
          literalMeaning: 'Proactively engineering human moral values into technology',
          technicalMeaning:
            'An interactional design framework uniting Conceptual (`stakeholders & value tensions`), Empirical (`lived user context`), and Technical (`how architecture embeds or frustrates values`) investigations iteratively across direct and indirect stakeholders.',
          simpleMeaningHi:
            'Value Sensitive Design (VSD) एक ऐसा तरीका है जिसमें Conceptual, Empirical और Technical जांच को बार-बार जोड़कर शुरुआत से ही technology में moral values शामिल किए जाते हैं। यह इस Value-Neutrality सोच को खारिज करता है कि औजार तटस्थ होते हैं और सिर्फ इंसान अच्छे-बुरे होते हैं।',
          contrastTerm: 'Value-Neutrality Thesis (`“tools are neutral; only users are ethical”`)',
          sourceAnchor: 'Friedman, Kahn & Borning (2002), UW Technical Report, 2(8), 1–8',
        },
        {
          term: 'Direct vs. Indirect Stakeholders',
          transliteration: 'VSD Stakeholder Typology',
          tradition: 'Value Sensitive Design (`VSD`)',
          literalMeaning: 'Hands-on system operators vs. non-interacting affected persons',
          technicalMeaning:
            'Direct stakeholders interact directly with an interface or system; indirect stakeholders never operate the interface directly yet experience material, privacy, or justice consequences from its deployment.',
          simpleMeaningHi:
            'Direct stakeholders वे लोग हैं जो खुद सिस्टम या interface का सीधा इस्तेमाल करते हैं, जबकि indirect stakeholders खुद सिस्टम नहीं चलाते फिर भी उसके फैसलों से उनकी privacy, रोजगार या न्याय पर सीधा असर पड़ता है। यह सिर्फ ’end-user’ तक सीमित सोच से कहीं व्यापक है।',
          contrastTerm: 'Narrow “End-User Only” Focus',
          sourceAnchor: 'Friedman, Kahn & Borning (2002, pp. 1–8)',
        },
        {
          term: 'Design Justice',
          transliteration: 'Intersectional Participatory Design Framework',
          tradition: 'Intersectional Feminist STS & Critical Design',
          literalMeaning: 'Redistributing design power, benefits, and burdens equitably',
          technicalMeaning:
            'A framework authored by Sasha Costanza-Chock rethinking design processes so that marginalized communities most impacted by technological harms lead design decisions, challenging default privilege across the matrix of domination.',
          simpleMeaningHi:
            'Sasha Costanza-Chock का Design Justice मानता है कि तकनीक के नुकसान से सबसे ज्यादा प्रभावित marginalized समुदायों को खुद design के फैसलों का नेतृत्व करना चाहिए। यह ऊपर से थोपे जाने वाले expert-led ’universal’ design को चुनौती देता है।',
          contrastTerm: 'Expert-Led “Universal” Design',
          sourceAnchor: 'Costanza-Chock (2018), DRS Proceedings, pp. 1–15',
        },
        {
          term: 'Matrix of Domination',
          transliteration: 'Intersectional Sociological Concept (Patricia Hill Collins via Costanza-Chock)',
          tradition: 'Black Feminist Thought & Design Justice',
          literalMeaning: 'Interlocking system of structural oppressions',
          technicalMeaning:
            'Framework explaining how race, class, gender, disability, and sexuality intersect across structural, disciplinary, hegemonic, and interpersonal domains—proving single-axis fairness checks miss compounded algorithmic harms.',
          simpleMeaningHi:
            'Matrix of Domination बताता है कि race, class, gender, disability और sexuality जैसी असमानताएं आपस में जुड़कर काम करती हैं। इसी वजह से सिर्फ एक-एक category की जांच (single-axis analysis) करने पर compounded algorithmic भेदभाव पकड़ में नहीं आता।',
          contrastTerm: 'Single-Axis Demographic Analysis',
          sourceAnchor: 'Costanza-Chock (2018, pp. 1–15); Buolamwini & Gebru (2018)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: HUMAN-MACHINE INTERFACE: DESIGNING SYSTEMS FOR HUMAN FLOURISHING
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Human-Machine Interface: Designing Systems for Human Flourishing',
      whatThisUnitCovers:
        'Applies ethical, structural, phenomenological, and intersectional analysis to real human–machine interfaces: **deceptive dark patterns** (`Gray & Mildner 2023`), **big-data justice and feedback loops** (`O’Neil 2016, Ch. 5`), **moral phenomenology of self-driving cars** (`Coeckelbergh 2016`), and **intersectional accuracy disparities** in facial classification (`Buolamwini & Gebru 2018`).',
      simpleIntro:
        'Think about the last time an app made the cancel-subscription button tiny and gray while making the keep-paying button bright green, or when a map app gave you an uneasy feeling about who is really in charge. This final unit brings AI ethics down to everyday human experience. You examine deceptive dark patterns, feedback loops that punish already vulnerable neighborhoods, how self-driving cars reshape our sense of moral responsibility, and how facial recognition fails unevenly across race and gender.',
      simpleIntroHi:
        'पिछली बार के बारे में सोचिए जब किसी app ने "cancel subscription" वाले बटन को छोटा और फीका बना दिया जबकि "जारी रखें" बटन चमकते हरे रंग का था, या जब किसी map या गाड़ी ने आपको यह सोचकर असहज कर दिया कि असल नियंत्रण किसके हाथ में है। यह आखिरी unit AI ethics को सीधे हमारे रोजमर्रा के मानवीय अनुभव पर उतारती है। आप धोखेबाज dark patterns, पहले से कमजोर बस्तियों को सजा देने वाले feedback loops, self-driving cars से बदलते हुए हमारे नैतिक जिम्मेदारी के अहसास, और यह भी देखते हैं कि facial recognition अलग-अलग नस्ल और लिंग के चेहरों पर किस तरह अलग-अलग ढंग से नाकाम होता है।',
      readingGuides: [
        {
          citation: 'Colin M. Gray & Thomas Mildner (2023), An Ontology of Dark Patterns',
          simpleTakeaway:
            'Have you ever tried to delete an account and wound up clicking through five guilt-tripping screens? Gray and Mildner map out these dark patterns—interface tricks built to manipulate your choices, waste your time, or grab data you never meant to share—giving designers and lawmakers clear names to stop them.',
          deepInsight:
            'Gray and Mildner construct a transdisciplinary taxonomy distinguishing high-level regulatory strategies from specific UI/UX manipulative patterns. By formalizing how interface architecture subverts informed consent and user autonomy, their ontology bridges human-computer interaction research, behavioral ethics, and consumer-protection law.',
          simpleTakeawayHi:
            'क्या आपने कभी कोई account delete करने की कोशिश की है और अंत में पांच ऐसे परदों से गुजरे हैं जो आपको दोषी महसूस कराएं? Gray और Mildner इन dark patterns—यानी आपकी पसंद से खिलवाड़ करने, वक्त बर्बाद करने या बिना इरादे के डेटा हथियाने वाले interface चालाकियों—का पूरा नक्शा बनाते हैं, ताकि designers और कानून बनाने वाले उन्हें साफ नाम से रोक सकें।',
          deepInsightHi:
            'Gray और Mildner एक बहु-विषयक वर्गीकरण (taxonomy) तैयार करते हैं जो उच्च-स्तरीय नियामक रणनीतियों और खास UI/UX हेरफेर करने वाले पैटर्न को अलग करता है। यह दिखाकर कि कैसे interface की बनावट informed consent और उपयोगकर्ता की स्वायत्तता को कमजोर करती है, उनका ढांचा HCI शोध, व्यवहारिक नैतिकता और उपभोक्ता-सुरक्षा कानून को जोड़ता है।',
        },
        {
          citation: 'Cathy O’Neil (2016), Weapons of Math Destruction, Ch. 5: Civilian Casualties',
          simpleTakeaway:
            'When police algorithms send extra patrols to neighborhoods with more past arrests, officers naturally log more minor stops there—which feeds even higher risk scores back into the software. O’Neil shows how opaque big-data models create vicious cycles that harm poor communities while pretending to be neutral math.',
          deepInsight:
            'O’Neil dissects predictive policing and justice-risk scoring as Weapons of Math Destruction characterized by opacity, scale, and systemic damage. She demonstrates how proxy variables (e.g., zip codes, prior stops) generate self-fulfilling feedback loops that launder structural inequality into seemingly objective algorithmic probability.',
          simpleTakeawayHi:
            'जब पुलिस के algorithms उन बस्तियों में ज्यादा गश्त भेजते हैं जहां पहले ज्यादा गिरफ्तारियां हुई हैं, तो वहां तैनात अधिकारी स्वाभाविक रूप से छोटे-मोटे मामलों में ज्यादा लोगों को रोकते हैं—और यही नया डेटा software के जोखिम स्कोर को और ऊपर चढ़ा देता है। O’Neil दिखाती हैं कि कैसे अपारदर्शी big-data मॉडल निष्पक्ष गणित का मुखौटा पहनकर गरीब समुदायों को नुकसान पहुंचाने वाला एक दुष्चक्र बनाते हैं।',
          deepInsightHi:
            'O’Neil पूर्वानुमान लगाने वाली पुलिसिंग और न्याय-जोखिम स्कोरिंग को ऐसे "Weapons of Math Destruction" के रूप में खोलती हैं जिनकी पहचान opacity, scale और systemic damage है। वे दिखाती हैं कि कैसे proxy variables (जैसे zip codes या पिछली जांचें) खुद को सही साबित करने वाले feedback loops पैदा करते हैं जो सामाजिक असमानता को वस्तुनिष्ठ संभावना के रूप में पेश करते हैं।',
        },
        {
          citation: 'Mark Coeckelbergh (2016), Responsibility and the Moral Phenomenology of Self-Driving Cars',
          simpleTakeaway:
            'In a regular car, your hands on the wheel make you feel clearly responsible for safety. In a self-driving car, sitting passively changes how agency feels—until a split-second emergency hits. Coeckelbergh studies how automation reshapes our lived experience of control and blurs who is morally on the hook.',
          deepInsight:
            'Moving beyond abstract trolley-problem thought experiments, Coeckelbergh applies postphenomenology and moral phenomenology to human–automation interaction. He argues that shared and shifting control creates dangerous responsibility gaps precisely because embodied attunement and moral agency evolve dynamically with technological mediation.',
          simpleTakeawayHi:
            'एक सामान्य कार में स्टीयरिंग पर आपके हाथ आपको सुरक्षा के प्रति साफ तौर पर जिम्मेदार महसूस कराते हैं। लेकिन एक self-driving car में चुपचाप बैठने से नियंत्रण का अहसास बदल जाता है—जब तक कि अचानक सेकंड भर की कोई आपात स्थिति न आ जाए। Coeckelbergh अध्ययन करते हैं कि कैसे स्वचालन (automation) हमारे नियंत्रण के जीते-जागते अनुभव को बदलता है और यह धुंधला कर देता है कि नैतिक रूप से कौन जिम्मेदार है।',
          deepInsightHi:
            'अमूर्त trolley-problem वाले काल्पनिक प्रयोगों से आगे बढ़ते हुए Coeckelbergh मानव-मशीन संपर्क पर postphenomenology और moral phenomenology लागू करते हैं। उनका तर्क है कि साझा और बदलता हुआ नियंत्रण खतरनाक "responsibility gaps" पैदा करता है क्योंकि हमारा शारीरिक जुड़ाव और नैतिक कर्तापन तकनीक के साथ लगातार बदलता रहता है।',
        },
        {
          citation: 'Joy Buolamwini & Timnit Gebru (2018), Gender Shades',
          simpleTakeaway:
            'Commercial face-recognition tools guessed lighter-skinned male faces almost flawlessly, yet failed dramatically on darker-skinned women—sometimes getting nearly one in three wrong. Buolamwini and Gebru proved that testing averages hides serious harm unless you check performance across overlapping groups like race and gender together.',
          deepInsight:
            'Operationalizing Kimberlé Crenshaw’s intersectionality in computer vision auditing, Buolamwini and Gebru exposed skewed benchmark datasets and subgroup error-rate disparities across commercial APIs. Their intersectional auditing methodology became foundational for algorithmic accountability, fairness metrics, and regulatory scrutiny of biometric surveillance.',
          simpleTakeawayHi:
            'व्यावसायिक face-recognition उपकरणों ने गोरी त्वचा वाले पुरुषों के चेहरों को लगभग बिना गलती के पहचान लिया, लेकिन गहरी त्वचा वाली महिलाओं पर वे बुरी तरह नाकाम रहे—कभी-कभी तीन में से एक चेहरे पर गलत नतीजा आया। Buolamwini और Gebru ने साबित किया कि सिर्फ औसत आंकड़ों की जांच गंभीर नुकसान को छिपा लेती है जब तक आप नस्ल और लिंग जैसे आपस में जुड़े समूहों पर अलग से प्रदर्शन न जांचें।',
          deepInsightHi:
            'Computer vision की जांच में Kimberlé Crenshaw की intersectionality को लागू करते हुए Buolamwini और Gebru ने असंतुलित benchmark datasets और अलग-अलग उप-समूहों के बीच त्रुटि दर के बड़े अंतर को उजागर किया। उनकी intersectional auditing पद्धति आज algorithmic accountability, fairness metrics और बायोमेट्रिक निगरानी के नियमन की नींव बन चुकी है।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Colin M. Gray & Thomas Mildner (2023): Ontology of Dark Patterns & Autonomy Subversion',
          tier: 'Basic',
          simpleBasicsHi:
            '"An Ontology of Dark Patterns" (2023) में Colin M. Gray और Thomas Mildner उन बिखरे हुए नामों को एक साफ ढांचे में जोड़ते हैं जिनसे हम dark patterns को पहचानते हैं—यानी ऐसे user-interface design जो जानबूझकर या अपनी बनावट से उपयोगकर्ता की पसंद को मोड़ते, दबाव डालते या धोखा देते हैं। सोचिए किसी website का cookie banner जहां "ACCEPT ALL TRACKING" एक चमकते हुए बड़े बटन के रूप में दिखता है, जबकि "Reject" का विकल्प छोटे भूरे अक्षरों में तीन click अंदर छिपा हो (जैसे Roach Motel या Interface Interference); किसी ने आपके सिर पर बंदूक नहीं रखी, फिर भी डिजाइन ने आपकी आजादी चुपचाप छीन ली।',
          simpleDeepHi:
            'Gray और Mildner (2023) पहले से मौजूद अलग-अलग शब्दों (जैसे deceptive design, sludge, nudges) के भ्रम को सुलझाने के लिए एक तीन-स्तरीय ontology (high-level रणनीतिक लक्ष्य, meso-level पैटर्न और low-level UI क्रियाएं) बनाते हैं। इससे HCI शोधकर्ताओं, नैतिकता के जानकारों और कानूनी नियामकों को एक साझा भाषा मिलती है, जिससे उपयोगकर्ता की autonomy और informed consent को कमजोर करने वाली डिजाइन चालाकियों के खिलाफ ठोस कार्रवाई की जा सके।',
          layer1_whatIsIt:
            'In *“An Ontology of Dark Patterns: Foundations, Definitions, and a Structure for Transdisciplinary Action”* (`Behaviour & Information Technology, 2023, pp. 1–22`), **Colin M. Gray and Thomas Mildner** unify fragmented taxonomies of **dark patterns**—user-interface designs intentionally or structurally crafted to **manipulate, coerce, or deceive users** into actions (`buying, consenting to surveillance, staying hooked`) against their genuine interests—into a multi-level **transdisciplinary ontology** bridging UX design, ethics, and law.',
          layer2_whyItMattersAndAnalogy:
            'Think of a cookie-consent banner where “ACCEPT ALL TRACKING” glows as a giant bright button while “Reject” hides three clicks deep inside microscopic grey text (`Roach Motel` / `Obstruction` / `Interface Interference`). Nobody held a gun to your head, yet the interface **weaponized cognitive friction and visual framing** to hijack rational consent! **Gray & Mildner (2023)** show why vague complaints about “annoying websites” aren’t enough: regulators, lawyers, and designers need a **shared ontological vocabulary** pinning down *exactly how* interfaces subvert human autonomy.',
          layer3_deepMechanism:
            'Understand **Gray & Mildner’s (`2023`) ontological architecture**:\n**(1) Solving Conceptual Fragmentation:** Earlier UX, privacy, and legal researchers invented overlapping labels (`dark patterns, deceptive design, nudges, sludge`)—hindering enforcement.\n**(2) Multi-Level Hierarchical Ontology:** Gray & Mildner organize dark patterns across **high-level strategies** (`general manipulative mechanisms like nagging, obstruction, sneaking, interface interference, forced action`), **meso-level patterns** (`contextual variations`), and **low-level interface instances** (`concrete visual/interaction tricks`).\n**(3) Transdisciplinary Action:** Anchoring definitions cleanly between **HCI (`design mechanics`)**, **normative ethics (`subversion of autonomy & informed consent`)**, and **law (`unfair commercial practices / data protection`)** empowers courts and designers to identify and outlaw deceptive interfaces systematically.',
          layer4_dialecticalObjections:
            'Platform defenders argue that persuasive UX simply reflects legitimate **“nudging” (`choice architecture`)** or commercial marketing, and that prohibiting persuasive interfaces stifles free design expression. **Gray & Mildner (2023)** distinguish benevolent guidance from **dark patterns** precisely by **asymmetric benefit and autonomy erosion**: dark patterns systematically exploit cognitive biases *to serve platform extraction at the user’s expense*, violating informed agency.',
          layer5_expertFrontierAndTrap:
            '**Precision Check (`Dark Patterns vs. Benign Friction`):** Not all interface friction is a dark pattern! Adding an intentional confirmation prompt before deleting critical files protects human reflection (`positive friction`), whereas hiding a “Cancel Subscription” link inside a multi-page labyrinth exemplifies a **dark pattern (`Obstruction / Roach Motel`)** engineered to defeat user intent.',
          primarySource: 'Colin M. Gray & Thomas Mildner (2023), “An ontology of dark patterns: Foundations, definitions, and a structure for transdisciplinary action”, Behaviour & Information Technology, 42(sup1), 1–22',
          recallAnchor:
            '**Gray & Mildner (2023):** Multi-level **dark-pattern ontology (`high/meso/low`)** unifying HCI, ethics, and law against **autonomy-subverting UI manipulation**.',
        },
        {
          id: 'u4_c2',
          name: 'Cathy O’Neil (2016): Weapons of Math Destruction (Ch. 5) — Big Data, Inequality & Feedback Loops',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Weapons of Math Destruction (2016) के पांचवें अध्याय "Civilian Casualties" में गणितज्ञ Cathy O’Neil बताती हैं कि कैसे अपराध की भविष्यवाणी करने वाले software (जैसे PredPol) और अदालत में सजा या जमानत तय करने वाले risk scores गरीब इलाकों को निशाना बनाते हैं। मान लीजिए पुलिस उन इलाकों में ज्यादा गाड़ियां भेजती है जहां पिछले साल ज्यादा गिरफ्तारियां हुई थीं (न कि जहां असल में ज्यादा अपराध हुए); जाहिर है कि ज्यादा पुलिस होने पर वहां मामूली बातों में ज्यादा लोग पकड़े जाएंगे, और वही नए आंकड़े computer में जाकर उस इलाके को "और ज्यादा खतरनाक" साबित कर देंगे।',
          simpleDeepHi:
            'O’Neil (2016) के अनुसार किसी Weapon of Math Destruction (WMD) की तीन पहचान होती हैं: Opacity (प्रभावित नागरिक यह देख या चुनौती दे नहीं सकते कि उनका स्कोर कैसे बना), Scale (इसे पूरे शहरों, अदालतों और पुलिस विभागों में एक साथ लागू किया जाता है), और Damage (यह लोगों की आजादी और जीवन को भारी नुकसान पहुंचाता है)। अपराधी प्रवृत्ति नापने के बजाय zip code या पिछली पूछताछ जैसे proxies इस्तेमाल करके ये सिस्टम खतरनाक feedback loops चलाते हैं और अन्याय को गणित का रूप दे देते हैं।',
          layer1_whatIsIt:
            'In Chapter 5 (*“Civilian Casualties: Justice in the Age of Big Data”*) of *Weapons of Math Destruction* (`2016`), mathematician **Cathy O’Neil** exposes how predictive policing software (`e.g., PredPol`) and algorithmic recidivism risk scores (`e.g., LSI-R`) exemplify **Weapons of Math Destruction (`WMDs`)**—models defined by **opacity, scale, and damage** that use flawed historical proxies to turn entrenched racial and class inequality into self-fulfilling automated punishment.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a police department sends extra patrol cars to neighborhoods with high *past arrest counts* (`not actual crime rates!`), especially targeting minor “nuisance” offenses. Naturally, more officers make more stops and arrests there—feeding *even higher arrest numbers* back into the algorithm tomorrow! **O’Neil (2016, Ch. 5)** shows that the algorithm mistakes **policing intensity for criminal propensity**, locking marginalized neighborhoods into a **pernicious feedback loop** disguised as neutral mathematics.',
          layer3_deepMechanism:
            'Break down **O’Neil’s (`2016, Ch. 5`) critique of justice WMDs**:\n**(1) Three Defining Traits of a WMD:** **Opacity** (`affected citizens cannot inspect or contest the black-box scoring`), **Scale** (`deployed across whole cities, courts, and parole boards`), and **Damage** (`inflicting harsh real-world harm on jobs, bail, sentencing`).\n**(2) Proxy Substitution (`Correlation ≠ Justice`):** Because models cannot directly measure “future crime,” they rely on proxies (`prior police stops, zip codes, family criminal history, employment gaps`)—laundering **structural poverty and racialized policing** into supposedly “objective” risk scores.\n**(3) Pernicious Feedback Loops & Collateral Damage:** Predictive policing treats minor arrests as data-fuel justifying hyper-surveillance (`civilian casualties`), while recidivism scores penalize defendants for socio-demographic conditions outside their individual control—**violating individualized justice and democratic accountability**.',
          layer4_dialecticalObjections:
            'Proponents of risk-assessment algorithms argue that **human judges are notoriously inconsistent and biased** (`harsher before lunch, harsher against minorities`), so transparent statistical scoring promises fairer, less erratic sentencing. **O’Neil (2016)** does *not* romanticize biased human judges; rather, she warns that **proprietary, un-audited WMDs lock historical bias into automated scale**, removing individualized discretion and masking discrimination under a veneer of mathematical neutrality.',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Trap (`O’Neil Ch. 5`):** Notice why O’Neil entitles Chapter 5 *“Civilian Casualties”*: predictive policing and recidivism WMDs claim to target “serious crime” or “objective risk,” yet their **nuisance-arrest proxies and feedback loops** disproportionately sweep innocent or low-income residents (`collateral damage`) into criminal-justice entrapment—illustrating **Broussard’s (2018)** warning about historical data and **Ananny’s (2016)** warning about probability in real institutional action!',
          primarySource: 'Cathy O’Neil (2016), “Civilian casualties: Justice in the age of big data” (Ch. 5) in Weapons of Math Destruction (Crown Publishers)',
          recallAnchor:
            '**O’Neil (2016, Ch. 5):** **WMDs = Opacity + Scale + Damage**; policing/recidivism proxies create **pernicious feedback loops** hurting marginalized communities.',
        },
        {
          id: 'u4_c3',
          name: 'Coeckelbergh (2016) & Buolamwini & Gebru (2018): Moral Phenomenology and Intersectional AI Auditing',
          tier: 'Advanced',
          simpleBasicsHi:
            'Unit 4 की आखिरी जोड़ी मानव-मशीन रिश्ते के दो जरूरी पहलुओं को खोलती है। एक तरफ Mark Coeckelbergh (2016) पूछते हैं कि जब आप किसी Level-4 self-driving car में बैठते हैं, तो किताबी "trolley problem" (बाएं मोड़ें या दाएं) से परे, एक यात्री के रूप में आपको कैसा महसूस होता है—कि आप लाचार भी हैं और फिर भी दुर्घटना के वक्त डरे हुए व जिम्मेदार महसूस करते हैं। दूसरी तरफ Joy Buolamwini और Timnit Gebru (2018) अपने "Gender Shades" अध्ययन में दिखाती हैं कि कैसे face-recognition प्रणालियां एक साथ लिंग और त्वचा के रंग के आधार पर भेदभाव कर सकती हैं।',
          simpleDeepHi:
            'Coeckelbergh (2016) की moral phenomenology दिखाती है कि तकनीक के बीच में आने से हमारा नियंत्रण, भरोसा और जिम्मेदारी का जीवित अनुभव बदलता है, जिससे जवाबदेही में खाली जगह (responsibility gaps) बनती है। वहीं Buolamwini और Gebru (2018) ने Pilot Parliaments Benchmark (PPB) बनाकर intersectional subgroup auditing की—जिसने साबित किया कि औसत 90%+ सटीकता दिखाने वाले AI मॉडल भी गहरी त्वचा वाली महिलाओं के चेहरों पर 30% से ज्यादा गलतियां कर रहे थे, जिससे एक साथ जुड़ने वाले भेदभाव (compounded erasure) का पर्दाफाश हुआ।',
          layer1_whatIsIt:
            'Unit 4’s closing pair illuminates two complementary dimensions of **human–machine flourishing**: **Mark Coeckelbergh (2016)** investigates the **moral phenomenology of using self-driving cars** (`how automation transforms users’ lived experience of control, trust, vulnerability, and felt responsibility`), while **Joy Buolamwini & Timnit Gebru (2018)** pioneer **intersectional algorithmic auditing** in *Gender Shades*, demonstrating empirically how commercial facial-analysis AI systematically fails darker-skinned women when evaluated only along single demographic axes.',
          layer2_whyItMattersAndAnalogy:
            'First, picture stepping into a **Level-4 self-driving car** (`Coeckelbergh 2016`): standard AI ethics obsesses exclusively over abstract “trolley dilemmas” (*Swerve left or right?*). Yet as a rider, you suddenly feel weirdly **passive yet anxious**—stripped of steering control while unsure whether *you* are still morally responsible for pedestrians outside! Second, picture a facial-recognition gate unlocking reliably for light-skinned men yet **repeatedly failing to detect a dark-skinned woman (`Buolamwini & Gebru 2018`)**: if the vendor only tested “all women” (`high light-skin count hides dark-skin errors`) or “all dark-skinned users” (`male accuracy hides female errors`), the fatal compounded disparity vanishes completely!',
          layer3_deepMechanism:
            'Synthesize **both essential readings (`Coeckelbergh 2016` + `Buolamwini & Gebru 2018`)**:\n**(1) Moral Phenomenology (`Coeckelbergh 2016, pp. 748–757`):** Moving beyond detached legal/consequentialist crash attribution, Coeckelbergh analyzes **first-person lived experience** inside human–automation interfaces: driving involves embodied engagement (`skilled agency`), whereas automated cars split **physical control (`delegated to machine`)** from **felt moral responsibility and vulnerability**, calling for designs that support transparent, humane shared agency.\n**(2) Intersectional Evaluation (`Buolamwini & Gebru 2018, pp. 77–91`):** Creating the **Pilot Parliaments Benchmark (`PPB`)** balanced across gender and **Fitzpatrick skin types**, Buolamwini & Gebru audited major commercial gender classifiers—revealing dramatic **intersectional accuracy gaps** where **darker-skinned females suffered far higher error rates** than lighter-skinned males (`demonstrating empirically why intersectionality—Costanza-Chock 2018—must guide technical benchmarking`).',
          layer4_dialecticalObjections:
            'Engineers initially objected that commercial accuracy gaps stemmed purely from accidental dataset scarcity rather than bias, or argued that autonomous vehicles vastly reduce total traffic fatalities so users’ anxious phenomenology shouldn’t slow deployment. **Buolamwini & Gebru (2018)** prove that **un-audited benchmarks hide compounded erasure**, making intersectional subgroup testing mandatory; **Coeckelbergh (2016)** insists that **human flourishing requires honoring lived moral agency and relational vulnerability (`echoing Vallor 2024 on human empathy`)**, not merely maximizing aggregate crash statistics.',
          layer5_expertFrontierAndTrap:
            '**Capstone Bridge Across GE 11:** Notice how **Buolamwini & Gebru (2018)** operationalize **Costanza-Chock’s (2018)** *intersectional feminism* inside ML evaluation (`Unit 3 → Unit 4`), while **Coeckelbergh (2016)** links *first-person moral phenomenology* back to **Redaelli’s (2023)** relational STS (`Unit 1 → Unit 4`) and **Vallor’s (2016, 2024)** concern for cultivating human moral agency rather than atrophying it in the “AI mirror”!',
          primarySource: 'Mark Coeckelbergh (2016), Applied Artificial Intelligence, 30(8), 748–757; Joy Buolamwini & Timnit Gebru (2018), PMLR (FAT*), pp. 77–91',
          recallAnchor:
            '**Coeckelbergh (2016):** lived **moral phenomenology** (`agency, trust, responsibility` beyond trolley problems); **Buolamwini & Gebru (2018):** **intersectional subgroup auditing** (`Gender Shades / PPB`) exposes compounded erasure.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Cathy O’Neil’s Feedback-Loop Argument Against Big-Data Justice WMDs',
          proponent: 'Cathy O’Neil',
          sourceWork: 'O’Neil (2016), “Civilian casualties: Justice in the age of big data” (Ch. 5), Weapons of Math Destruction',
          premises: [
            'Predictive policing and algorithmic recidivism models rely on historical arrest records, neighborhood zip codes, and socioeconomic proxies rather than unbiased measures of actual criminal culpability.',
            'Because deployed models operate at broad institutional scale and behind proprietary opacity, affected citizens cannot inspect or challenge distorted scoring.',
            'Concentrating police patrols on historically over-policed neighborhoods generates higher minor-offense arrest counts, which are then fed back into the model as confirming “evidence” of elevated risk.',
          ],
          bridgeRule:
            'Self-Fulfilling Amplification Rule: Any opaque, large-scale predictive system that treats downstream consequences of biased enforcement as independent input data amplifies systemic injustice.',
          conclusion:
            'Therefore, predictive justice WMDs manufacture pernicious feedback loops that intensify racial and socioeconomic inequality while undermining democratic fairness.',
          classicObjection:
            'Statistical models remove individual judicial whims and evaluate all defendants under uniform mathematical weights, reducing idiosyncratic human prejudice.',
          counterReply:
            'Uniformity across biased proxies does not yield fairness; mathematical standardization simply masks structural discrimination behind apparent objectivity and forecloses individualized accountability.',
          simpleSummaryHi:
            'Cathy O’Neil दिखाती हैं कि predictive policing और recidivism algorithms असली अपराध के बजाय पुराने arrest records, zip codes और आर्थिक proxies पर निर्भर करते हैं और पूरी तरह opaque (गोपनीय) होते हैं। जब पुलिस इन्हीं models के हिसाब से पहले से ज्यादा निगरानी वाले इलाकों में और patrol भेजती है, तो वहां ज्यादा छोटे मामलों में गिरफ्तारियां होती हैं और वही नया data फिर model को और सख्त बना देता है — इसे pernicious feedback loop कहते हैं। इस आपत्ति पर कि गणितीय model जजों की निजी मनमानी हटाकर सबको एक बराबर आंकता है, O’Neil का जवाब है कि biased proxies पर एक जैसा गणित लगाने से भेदभाव खत्म नहीं होता, बल्कि objectivity के पर्दे में और गहरा हो जाता है।',
        },
        {
          id: 'u4_a2',
          title: 'Buolamwini & Gebru’s Intersectional Auditing Argument + Coeckelbergh’s Phenomenological Bridge',
          proponent: 'Joy Buolamwini & Timnit Gebru; Mark Coeckelbergh',
          sourceWork: 'Buolamwini & Gebru (2018), PMLR pp. 77–91; Coeckelbergh (2016), Applied AI, 30(8), 748–757',
          premises: [
            'Commercial AI systems evaluated solely on aggregate accuracy or single-axis demographic metrics (`race alone or gender alone`) can register high overall performance while failing dramatically on intersectional subgroups (`such as darker-skinned women in Gender Shades`).',
            'Likewise, ethical evaluations of autonomous interfaces (`such as self-driving cars`) focused solely on abstract legal liability or aggregate statistics overlook how systems reshape users’ lived moral phenomenology of agency, trust, and responsibility.',
            'Human flourishing at the human–machine interface requires both equitable technical performance across all intersecting identities and interfaces preserving meaningful human moral agency.',
          ],
          bridgeRule:
            'Dual Flourishing Criterion: Designing AI for human flourishing requires both intersectionally disaggregated empirical audits and phenomenological sensitivity to lived human responsibility.',
          conclusion:
            'Therefore, evaluating human–machine interfaces adequately demands intersectional benchmarking (`Gender Shades`) alongside moral-phenomenological analysis (`Coeckelbergh`) rather than aggregate metrics or abstract crash calculus alone.',
          classicObjection:
            'Increasing subgroup dataset collection (`for intersectional audits`) raises privacy/surveillance risks for marginalized communities, while user discomfort around autonomous cars may fade with familiarity.',
          counterReply:
            'Intersectional auditing demands ethical, consent-respecting data governance rather than non-consensual scraping (`linking back to Design Justice`); and even familiar automation must remain accountable to how it reshapes human moral agency rather than numbing responsibility.',
          simpleSummaryHi:
            'Buolamwini और Gebru (Gender Shades) के साथ Coeckelbergh की moral phenomenology मिलकर दिखाती हैं कि सिर्फ overall accuracy या कानूनी liability देखने से AI का सही मूल्यांकन नहीं होता। Single-axis metrics अक्सर darker-skinned महिलाओं पर होने वाली भारी गलतियों को छिपा देते हैं, और abstract trolley problems यह नहीं देखते कि self-driving cars इंसान के control, trust और जिम्मेदारी के अनुभव को कैसे बदलती हैं। अगर कोई कहे कि intersectional audit के लिए ज्यादा data जमा करने से privacy को खतरा होगा, तो जवाब है कि इसके लिए consent-based, ethical data governance जरूरी है, न कि बिना इजाजत data scraping।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Dark Patterns',
          transliteration: 'Deceptive Interface Ontology',
          tradition: 'HCI Ethics, Design & Consumer Law',
          literalMeaning: 'Interface tricks steering users against their own intent',
          technicalMeaning:
            'Design choices organized across high-, meso-, and low-level categories (`Gray & Mildner 2023`) that manipulate cognitive biases, obscure consent, or erect asymmetric friction (`obstruction, sneaking, forced action`) to subvert user autonomy.',
          simpleMeaningHi:
            'Dark Patterns ऐसे चालाक UI/interface designs हैं (जिन्हें Gray & Mildner ने high, meso और low स्तरों में बांटा है) जो user की सोच में हेरफेर करके उससे ऐसे काम करवा लेते हैं जो वह खुद नहीं करना चाहता। इसका उलट transparent और autonomy-respecting choice architecture है।',
          contrastTerm: 'Autonomy-Respecting / Transparent Choice Architecture',
          sourceAnchor: 'Gray & Mildner (2023), Behaviour & Information Technology, 42(sup1), 1–22',
        },
        {
          term: 'Weapons of Math Destruction (WMDs)',
          transliteration: 'O’Neil’s Diagnostic Category',
          tradition: 'Data Ethics & Political Philosophy',
          literalMeaning: 'Harmful large-scale, opaque algorithmic scoring models',
          technicalMeaning:
            'Algorithmic systems defined by Opacity, Scale, and Damage (`O’Neil 2016`) that replace missing ground truth with biased proxies and generate self-reinforcing feedback loops worsening inequality.',
          simpleMeaningHi:
            'Weapons of Math Destruction (WMDs) Cathy O’Neil का शब्द है उन बड़े पैमाने के, गोपनीय (opaque) और नुकसानदायक algorithms के लिए जो biased proxies के जरिए self-reinforcing feedback loops बनाकर असमानता बढ़ाते हैं। इसके उलट transparent और auditable decision aids होते हैं।',
          contrastTerm: 'Transparent, Auditable, Context-Bounded Decision Aid',
          sourceAnchor: 'O’Neil (2016), Weapons of Math Destruction, Ch. 5',
        },
        {
          term: 'Moral Phenomenology',
          transliteration: 'First-Person Experiential Ethics',
          tradition: 'Phenomenology & Philosophy of Technology',
          literalMeaning: 'Analysis of how moral agency and responsibility feel in lived experience',
          technicalMeaning:
            'Mark Coeckelbergh’s examination of how interacting with autonomous systems (`e.g., self-driving cars`) alters lived perceptions of vulnerability, bodily skill, trust, control, and felt responsibility beyond purely third-person legal rules.',
          simpleMeaningHi:
            'Mark Coeckelbergh की Moral Phenomenology यह देखती है कि self-driving cars जैसी autonomous मशीनों के साथ रहते हुए इंसान को control, भरोसा, असुरक्षा और नैतिक जिम्मेदारी भीतर से कैसी महसूस होती है। यह सिर्फ सूखे कानूनी liability या abstract गणित से आगे की बात है।',
          contrastTerm: 'Purely Abstract Consequentialist / Legal Liability Calculus',
          sourceAnchor: 'Coeckelbergh (2016), Applied Artificial Intelligence, 30(8), 748–757',
        },
        {
          term: 'Intersectional Accuracy Disparity',
          transliteration: 'Disaggregated Fairness Audit Metric',
          tradition: 'Algorithmic Fairness & Critical Race/Gender Studies',
          literalMeaning: 'Compounded error gap across intersecting identity categories',
          technicalMeaning:
            'Performance disparities exposed when evaluation datasets (`like Gender Shades’ Pilot Parliaments Benchmark`) disaggregate simultaneously by multiple axes (`e.g., Fitzpatrick skin type × gender`), uncovering severe accuracy failures masked by aggregate or single-axis scores.',
          simpleMeaningHi:
            'Intersectional Accuracy Disparity तब सामने आती है जब AI की accuracy को एक साथ कई पहचानों (जैसे skin type × gender) के आधार पर जांचा जाए, जैसा Gender Shades ने किया। यह साधारण aggregate accuracy या single-axis जांच में छिपी भारी गलतियों को उजागर करती है।',
          contrastTerm: 'Aggregate Accuracy / Single-Axis Demographic Parity',
          sourceAnchor: 'Buolamwini & Gebru (2018), PMLR (FAT*), pp. 77–91',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      // UNIT 1 MCQs (5 items: A, B, C, D, A)
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Philosophy of AI: Narrow vs. General AI & Paradigms (Müller 2025)',
        sourceAnchor: 'Vincent C. Müller (2025), “Philosophy of AI: A structured overview”, pp. 14–30',
        stem: 'According to **Vincent C. Müller (2025)**, which distinction accurately separates contemporary deployed Machine Learning systems from hypothetical **Artificial General Intelligence (`AGI`)**?',
        stemHi: '**Vincent C. Müller (2025)** के अनुसार, कौन-सा अंतर आज इस्तेमाल होने वाले Machine Learning systems और काल्पनिक **Artificial General Intelligence (`AGI`)** को सही तरीके से अलग करता है?',
        options: [
          'Contemporary AI systems are **Narrow (`Weak`) AI** achieving high competence inside bounded domains via statistical or rule-based optimization without broad human-like understanding or phenomenal consciousness.',
          'Contemporary AI systems already possess **Strong AI** intentionality whenever their deep neural networks exceed human speed on benchmark classification tests.',
          'Narrow AI relies exclusively on hand-coded **Symbolic logic (`GOFAI`)**, whereas **AGI** is defined purely by having more than three hidden neural layers.',
          'Philosophy of AI holds that functional problem-solving inside narrow tasks automatically settles the question of moral personhood.',
        ],
        optionsHi: [
          'आज के AI systems **Narrow (`Weak`) AI** हैं जो सीमित क्षेत्रों में statistical या rule-based तरीके से अच्छा काम करते हैं, लेकिन उनमें इंसान जैसी व्यापक समझ या consciousness नहीं होती।',
          'आज के AI systems में जैसे ही deep neural networks classification tests में इंसान की रफ्तार पार कर लेते हैं, उनमें **Strong AI** वाली intentionality आ जाती है।',
          'Narrow AI सिर्फ हाथ से लिखे **Symbolic logic (`GOFAI`)** पर चलता है, जबकि **AGI** की पहचान सिर्फ तीन से ज्यादा hidden neural layers होने से होती है।',
          'Philosophy of AI मानती है कि सीमित कामों में सही problem-solving कर लेना अपने आप moral personhood साबित कर देता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Müller (2025, pp. 14–30)** clarifies that present-day deployed systems—including deep neural models—remain **Narrow (`Weak`) AI**: powerful inside bounded statistical or rule-governed tasks without possessing general cross-domain comprehension or verified conscious mind (`Strong AI`).',
        teachingTakeaway:
          'Never conflate superhuman narrow statistical performance with general intelligence (`AGI`), semantic understanding, or conscious personhood.',
        explanationHi:
          '**Müller (2025)** साफ बताते हैं कि आज के deep neural models सहित सभी मौजूदा सिस्टम **Narrow (`Weak`) AI** हैं — वे किसी तय दायरे में बेहतरीन statistical प्रदर्शन करते हैं, पर उनमें cross-domain समझ या चेतना नहीं होती। याद रखें: किसी सीमित काम में superhuman speed होने का मतलब **AGI** या conscious personhood नहीं होता।',
        distractorAnalysis: {
          1: {
            trapName: 'Performance-to-Mind Equivocation',
            whyTempting: 'High benchmark fluency makes neural models appear generally intelligent to casual observers.',
            refutation: 'Müller explicitly distinguishes bounded behavioral competence from genuine intentionality and general cognition.',
          },
          2: {
            trapName: 'Architecture-to-AGI Confusion',
            whyTempting: 'Mixes up Symbolic vs. Sub-Symbolic architectures with Narrow vs. General AI.',
            refutation: 'Deep neural networks are sub-symbolic yet remain Narrow AI; layer count does not define AGI.',
          },
          3: {
            trapName: 'Functionalism Shortcut',
            whyTempting: 'Assumes any capable artifact automatically acquires moral personhood.',
            refutation: 'Whether narrow computational competence grounds moral status is precisely an open philosophical debate examined in Redaelli (2023).',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Machine Learning & Technochauvinism (Broussard 2018)',
        sourceAnchor: 'Meredith Broussard (2018), Artificial Unintelligence, pp. 87–121',
        stem: 'In *“Machine Learning: The DL on ML”* (`2018, pp. 87–121`), what does **Meredith Broussard** designate by the term **“technochauvinism”**?',
        stemHi: '*“Machine Learning: The DL on ML”* (`2018, pp. 87–121`) में **Meredith Broussard** **“technochauvinism”** शब्द का इस्तेमाल किस बात के लिए करती हैं?',
        options: [
          'The scientific consensus that computers should never be used in journalism, healthcare, or public administration.',
          'The unfounded ideological assumption that computational and data-driven solutions are inherently superior, more objective, and more reliable than human judgment.',
          'The technical requirement that supervised Machine Learning models must separate training data from held-out test data.',
          'The mathematical proof that Deep Learning networks uncover causal physical laws rather than statistical correlations.',
        ],
        optionsHi: [
          'यह वैज्ञानिक सहमति कि journalism, healthcare या प्रशासन में computers का इस्तेमाल कभी नहीं होना चाहिए।',
          'यह बेबुनियाद ideological धारणा कि computational और data-driven समाधान अपने आप इंसानी समझ से ज्यादा निष्पक्ष, भरोसेमंद और बेहतर होते हैं।',
          'यह technical नियम कि supervised Machine Learning में training data और test data को अलग रखना जरूरी है।',
          'यह गणितीय सबूत कि Deep Learning networks सिर्फ correlations नहीं बल्कि भौतिक विज्ञान के causal नियम खोज लेते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Broussard (2018, pp. 87–121)** coins **technochauvinism** to diagnose the misplaced faith that technological/computational fixes are always superior to human, qualitative, or institutional judgment—ignoring that ML only performs statistical pattern-matching over historical data.',
        teachingTakeaway:
          'Rejecting technochauvinism means matching computers to formalizable tasks while preserving human accountability for normative social judgments.',
        explanationHi:
          '**Broussard (2018)** ने **technochauvinism** शब्द उस अंधविश्वास के लिए गढ़ा है कि हर समस्या का सबसे अच्छा और निष्पक्ष हल computer या data के पास होता है। असल में ML सिर्फ ऐतिहासिक data में patterns ढूंढता है, इसलिए social और moral फैसलों में इंसानी जवाबदेही जरूरी है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Tech Luddite Caricature',
            whyTempting: 'Critiquing Silicon Valley hype is often misread as hating all software.',
            refutation: 'Broussard is a software developer who advocates appropriate computing while criticizing blind faith in automation.',
          },
          2: {
            trapName: 'Technical Method Substitution',
            whyTempting: 'Quotes an authentic ML concept (`train/test split`) discussed in the chapter.',
            refutation: 'Train/test splitting is good ML hygiene, whereas technochauvinism is a normative ideological bias.',
          },
          3: {
            trapName: 'Causal-Correlation Inversion',
            whyTempting: 'Supporters often market ML as discovering deep causal truths.',
            refutation: 'Broussard stresses that ML captures statistical correlations in historical datasets, not genuine causal or semantic comprehension.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Moral Status of AI in STS (Redaelli 2023)',
        sourceAnchor: 'Riccardo Redaelli (2023), Discover Artificial Intelligence, 3(1), 25',
        stem: '**Assertion `[A]`:** In **Riccardo Redaelli’s (2023)** comparative STS analysis, **relational approaches** evaluate the moral status of AI without making verified intrinsic consciousness the sole necessary criterion.\n**Reason `[R]`:** Because internal phenomenal properties (`sentience, qualia`) face the **problem of other minds** and anthropocentric bias, STS relational trends locate moral attribution within concrete human–machine interactions and socio-technical practices.',
        stemHi: '**कथन `[A]`:** **Riccardo Redaelli (2023)** के तुलनात्मक STS विश्लेषण में **relational approaches** AI के moral status को तय करने के लिए सिर्फ अंदरूनी consciousness को अकेली जरूरी शर्त नहीं मानते।\n**कारण `[R]`:** क्योंकि अंदरूनी गुणों (`sentience, qualia`) को बाहर से जांचने में **problem of other minds** और anthropocentric bias आड़े आते हैं, इसलिए STS relational दृष्टिकोण नैतिक दर्जे को वास्तविक human–machine interactions और socio-technical practices में देखते हैं।',
        options: [
          '`[A]` is true, but `[R]` is false.',
          '`[A]` is false, but `[R]` is true.',
          'Both `[A]` and `[R]` are true, and `[R]` correctly explains `[A]`.',
          'Both `[A]` and `[R]` are true, but `[R]` does NOT explain `[A]`.',
        ],
        optionsHi: [
          '`[A]` सही है, लेकिन `[R]` गलत है।',
          '`[A]` गलत है, लेकिन `[R]` सही है।',
          '`[A]` और `[R]` दोनों सही हैं, और `[R]`, `[A]` की सही व्याख्या करता है।',
          '`[A]` और `[R]` दोनों सही हैं, लेकिन `[R]`, `[A]` की सही व्याख्या नहीं करता।',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Redaelli (2023)** shows that STS relational frameworks move away from purely properties-based checklists (`consciousness/sentience`) precisely because intrinsic inner states are epistemically elusive (`other minds`) and anthropocentrically framed, whereas ethical significance visibly emerges in socio-technical mediation.',
        teachingTakeaway:
          'Relational STS shifts the moral-status question from “What hidden qualia reside inside silicon?” to “What moral relations and duties emerge between humans and AI?”',
        explanationHi:
          '**Redaelli (2023)** दिखाते हैं कि STS relational approach सिर्फ अंदरूनी consciousness वाली checklist से इसलिए हटता है क्योंकि अंदर के अनुभव (`other minds`) सीधे नहीं जांचे जा सकते और वे इंसान-केंद्रित होते हैं। इस तरह सवाल ’मशीन के अंदर क्या qualia हैं?’ से बदलकर ’इंसान और AI के बीच कैसे नैतिक रिश्ते और जिम्मेदारियां बनती हैं?’ पर आ जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Properties-Only Restriction',
            whyTempting: 'Traditional ethics assumes only intrinsic sentience can explain moral standing.',
            refutation: 'Redaelli explicitly documents the epistemic other-minds and anthropocentrism critiques driving STS’s relational turn.',
          },
          1: {
            trapName: 'Assertion Denial',
            whyTempting: 'Misreads STS relationalism as claiming AI possesses intrinsic human consciousness.',
            refutation: 'Relationalism deliberately avoids grounding moral status solely in intrinsic consciousness.',
          },
          3: {
            trapName: 'Explanatory Link Severance',
            whyTempting: 'Treats both claims as disconnected historical facts.',
            refutation: 'The epistemic and anthropocentric limits of intrinsic properties are the exact motivation explaining why relational STS arose.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Properties-Based vs. Relational Moral Status Logic (Redaelli 2023)',
        sourceAnchor: 'Redaelli (2023), Discover Artificial Intelligence, 3(1), 25',
        stem: 'Let `I(x)` mean “`x` possesses verified intrinsic sentience/consciousness,” `R(x)` mean “`x` occupies morally salient socio-technical relations,” and `M(x)` mean “`x` warrants ethical consideration/status.” Which formal conditional accurately distinguishes **strict properties-based moral status** from **Redaelli’s (2023) relational STS alternative**?',
        stemHi: 'मान लीजिए `I(x)` का मतलब है “`x` में प्रमाणित अंदरूनी sentience/consciousness है”, `R(x)` का मतलब है “`x` महत्वपूर्ण socio-technical relations में शामिल है”, और `M(x)` का मतलब है “`x` को नैतिक विचार/दर्जा (`moral status`) मिलना चाहिए”। कौन-सा formal conditional **strict properties-based moral status** और **Redaelli (2023) के relational STS विकल्प** के बीच सही फर्क दिखाता है?',
        options: [
          'Properties-based asserts `∀x (R(x) → I(x))`, whereas relational STS asserts `∀x (M(x) ↔ ¬I(x))`.',
          'Properties-based asserts `∃x (M(x) ∧ ¬I(x))`, whereas relational STS asserts `∀x (M(x) → I(x))`.',
          'Both theories assert `∀x (M(x) ↔ (I(x) ∧ R(x)))` and differ only on programming languages.',
          'Properties-based restricts moral standing via `∀x (M(x) → I(x))`, whereas relational STS allows `∃x (R(x) ∧ ¬I(x) ∧ M(x))` without requiring verified inner sentience.',
        ],
        optionsHi: [
          'Properties-based मानता है `∀x (R(x) → I(x))`, जबकि relational STS मानता है `∀x (M(x) ↔ ¬I(x))`।',
          'Properties-based मानता है `∃x (M(x) ∧ ¬I(x))`, जबकि relational STS मानता है `∀x (M(x) → I(x))`।',
          'दोनों सिद्धांत `∀x (M(x) ↔ (I(x) ∧ R(x)))` मानते हैं और सिर्फ programming languages पर अलग हैं।',
          'Properties-based नैतिक दर्जे को `∀x (M(x) → I(x))` तक सीमित रखता है, जबकि relational STS बिना अंदरूनी sentience के भी `∃x (R(x) ∧ ¬I(x) ∧ M(x))` की गुंजाइश देता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Strict properties-based ethics makes verified intrinsic capacities (`I(x)`) a **necessary condition** for moral standing (`∀x (M(x) → I(x))`). By contrast, relational STS (`Redaelli 2023`) permits socio-technical relations (`R(x)`) to confer forms of ethical consideration (`M(x)`) even when `¬I(x)` (`no verified inner sentience`).',
        teachingTakeaway:
          'Logically, relational STS denies that intrinsic sentience is a strict necessary condition (`M → I`) for all morally significant standing in socio-technical networks.',
        explanationHi:
          'Strict properties-based approach में अंदरूनी sentience (`I(x)`) नैतिक दर्जे (`M(x)`) के लिए एक जरूरी शर्त है (`∀x (M(x) → I(x))`)। इसके उलट **Redaelli (2023)** का relational STS मानता है कि कुछ मामलों में बिना प्रमाणित consciousness (`¬I(x)`) के भी socio-technical रिश्तों (`R(x)`) के कारण moral standing (`M(x)`) बन सकती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Absurd Exclusion of Sentient Beings',
            whyTempting: 'Contains standard universal quantifiers and negation.',
            refutation: '`M(x) ↔ ¬I(x)` absurdly implies sentient humans lack moral status!',
          },
          1: {
            trapName: 'Theory Reversal Trap',
            whyTempting: 'Uses the exact two candidate formulas in swapped positions.',
            refutation: 'Swaps properties-based (`requiring I`) with relational STS (`allowing M without I`).',
          },
          2: {
            trapName: 'False Consensus Collapse',
            whyTempting: 'Suggests a tidy biconditional combining both camps.',
            refutation: 'Properties-based vs. relational paradigms hold genuinely competing ontological criteria for moral status, not mere coding differences.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Machine Learning, Deep Learning & Epistemic Limits (Broussard 2018; Müller 2025)',
        sourceAnchor: 'Broussard (2018, pp. 87–121); Müller (2025, pp. 14–30)',
        stem: 'Consider the following statements regarding **Big Data, Machine Learning (`ML`), and Deep Learning (`DL`)**:\n**I.** Supervised ML optimizes mathematical weights over historical training examples rather than grasping semantic meaning.\n**II.** Scaling up training datasets automatically eliminates structural bias embedded in social records.\n**III.** Multi-layer Deep Learning models often gain predictive accuracy at the expense of human-readable transparency (`black-box opacity`).\nWhich statements are **correct**?',
        stemHi: '**Big Data, Machine Learning (`ML`), और Deep Learning (`DL`)** के बारे में इन कथनों पर विचार करें:\n**I.** Supervised ML असली semantic meaning समझने के बजाय पुराने training उदाहरणों पर गणितीय weights को optimize करता है।\n**II.** Training datasets का आकार बड़ा कर देने से सामाजिक रिकॉर्ड में छिपा structural bias अपने आप खत्म हो जाता है।\n**III.** Multi-layer Deep Learning models अक्सर ज्यादा predictive accuracy तो देते हैं, लेकिन इंसानों के लिए उनकी transparency कम हो जाती है (`black-box opacity`)।\nकौन-से कथन **सही** हैं?',
        options: [
          '**I and III only**',
          '**I and II only**',
          '**II and III only**',
          '**I, II, and III**',
        ],
        optionsHi: [
          'केवल **I और III**',
          'केवल **I और II**',
          'केवल **II और III**',
          '**I, II, और III** सभी',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements **I** and **III** accurately summarize **Broussard (2018)** and **Müller (2025)**: ML learns statistical weights without understanding, and Deep Learning increases predictive power while deepening opacity. Statement **II** is false—more biased historical data scales bias rather than curing it.',
        teachingTakeaway:
          'Big Data scales patterns (`including historical prejudice`); it does not create semantic insight or automatic fairness.',
        explanationHi:
          'कथन **I** और **III** **Broussard (2018)** और **Müller (2025)** के बिल्कुल अनुरूप हैं: ML बिना अर्थ समझे weights सीखता है और Deep Learning में accuracy के साथ black-box opacity बढ़ती है। कथन **II** गलत है क्योंकि Big Data बढ़ने से पुराने भेदभाव खत्म नहीं होते बल्कि और बड़े पैमाने पर दोहराए जाते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Big-Data Purification Myth',
            whyTempting: 'Popular data-science rhetoric claims “noise cancels out at scale.”',
            refutation: 'Systematic institutional bias in historical training data is reinforced—not cancelled—by larger biased samples (`Broussard 2018`).',
          },
          2: {
            trapName: 'Omission of Statistical Weighting',
            whyTempting: 'Accepts DL opacity while mistakenly trusting Big Data neutrality.',
            refutation: 'Both ignores I (`core ML mechanism`) and wrongly endorses II (`biased data neutrality`).',
          },
          3: {
            trapName: 'Uncritical Inclusion',
            whyTempting: 'All three phrases sound technical and plausible.',
            refutation: 'Statement II directly contradicts Broussard’s core critique of technochauvinism and historical training data.',
          },
        },
      },

      // UNIT 2 MCQs (5 items: B, C, D, A, B)
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'AI Codes of Ethics & The Translation Gap (Boddington 2017)',
        sourceAnchor: 'Paula Boddington (2017), Towards a Code of Ethics for Artificial Intelligence',
        stem: 'According to **Paula Boddington (2017)**, why do brief, high-level aspirational AI principles frequently fall short in engineering practice?',
        stemHi: '**Paula Boddington (2017)** के अनुसार, छोटे और ऊंचे आदर्शों वाले aspirational AI principles अक्सर असली engineering practice में क्यों नाकाम हो जाते हैं?',
        options: [
          'Because engineers are philosophically incapable of understanding words like “fairness” or “autonomy.”',
          'Because a **translation gap** separates contested, context-sensitive ethical concepts from operational software specifications, especially absent institutional enforcement or professional licensing.',
          'Because traditional fields like medicine and law also prohibit written codes of ethics.',
          'Because AI software changes so slowly that ethical codes remain permanently obsolete after one update.',
        ],
        optionsHi: [
          'क्योंकि engineers दार्शनिक तौर पर ’fairness’ या ’autonomy’ जैसे शब्दों को समझने में असमर्थ होते हैं।',
          'क्योंकि एक **translation gap** विवादित व संदर्भ-आधारित नैतिक विचारों को व्यावहारिक software specifications से अलग कर देता है, खासकर जब institutional enforcement या professional licensing न हो।',
          'क्योंकि medicine और law जैसे पारंपरिक क्षेत्र भी लिखित codes of ethics पर रोक लगाते हैं।',
          'क्योंकि AI software इतनी धीमी गति से बदलता है कि एक update के बाद नैतिक नियम हमेशा के लिए बेकार हो जाते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Boddington (2017)** highlights that AI spans diverse, non-licensed industries where abstract ethical terms (`fairness, dignity`) require rigorous interdisciplinary translation into concrete design practices, institutional backing, and living governance.',
        teachingTakeaway:
          'A workable code of AI ethics must bridge abstract philosophy, technical specification, and enforceable institutional structure.',
        explanationHi:
          '**Boddington (2017)** बताती हैं कि AI कई अलग-अलग और गैर-लाइसेंस वाले उद्योगों में फैला है, इसलिए fairness या dignity जैसे abstract विचारों को ठोस software design और सख्त institutional ढांचे में उतारना (**translation gap** पाटना) आसान नहीं होता। एक असरदार AI ethics code के लिए philosophy, technical design और enforcement तीनों का मेल जरूरी है।',
        distractorAnalysis: {
          0: {
            trapName: 'Disciplinary Stereotype',
            whyTempting: 'Frames the problem as personal intellectual deficiency among engineers.',
            refutation: 'Boddington diagnoses a structural interdisciplinary translation problem, not individual incompetence.',
          },
          2: {
            trapName: 'Historical Inversion',
            whyTempting: 'Mentioning medicine and law echoes Boddington’s comparison.',
            refutation: 'Boddington contrasts AI with medicine/law precisely because those fields *do* have established fiduciary codes and licensing.',
          },
          3: {
            trapName: 'Speed Polarity Error',
            whyTempting: 'Mentions pace of technological change.',
            refutation: 'AI changes *rapidly* (not slowly), requiring adaptable governance rather than rigid one-time checklists.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Ethics of Algorithms: Four Dimensions (Ananny 2016)',
        sourceAnchor: 'Mike Ananny (2016), Science, Technology, & Human Values, 41(1), 93–117',
        stem: 'In *“Toward an Ethics of Algorithms”* (`2016`), **Mike Ananny** argues that algorithms must be analyzed as **networked socio-technical assemblages** rather than isolated lines of code, structuring his ethical framework around which exact quartet of concepts?',
        stemHi: '*“Toward an Ethics of Algorithms”* (`2016`) में **Mike Ananny** कहते हैं कि algorithms को अकेले code के बजाय **networked socio-technical assemblages** के रूप में देखना चाहिए। उन्होंने अपने नैतिक ढांचे के लिए किन चार concepts को चुना है?',
        options: [
          'Efficiency, Scalability, Profitability, and Automation.',
          'Consent, Encryption, Ownership, and Liability.',
          '**Convening, Observation, Probability, and Timeliness.**',
          'Syntax, Semantics, Pragmatics, and Teleology.',
        ],
        optionsHi: [
          'Efficiency, Scalability, Profitability, और Automation।',
          'Consent, Encryption, Ownership, और Liability।',
          '**Convening, Observation, Probability, और Timeliness।**',
          'Syntax, Semantics, Pragmatics, और Teleology।',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Ananny (2016, pp. 93–117)** explicitly anchors his ethics of algorithmic assemblages in **convening** (`who is assembled/excluded`), **observation** (`what becomes visible/invisible`), **probability** (`governing futures via statistical likelihoods`), and **timeliness** (`compressed temporal pacing`).',
        teachingTakeaway:
          'Ananny’s four concepts expose how algorithmic power works socially and temporally, far beyond static source-code inspection.',
        explanationHi:
          '**Ananny (2016)** अपने algorithmic assemblage ethics को ठीक इन्हीं चार concepts पर टिकाते हैं: **convening** (किसे जोड़ा या बाहर रखा गया), **observation** (किसे देखा या अनदेखा किया गया), **probability** (अनुमानों के आधार पर भविष्य तय करना), और **timeliness** (रफ्तार का असर)। ये चारों दिखाते हैं कि algorithmic ताकत सिर्फ source code तक सीमित नहीं है।',
        distractorAnalysis: {
          0: {
            trapName: 'Engineering-Optimization Quartet',
            whyTempting: 'Reflects standard commercial software metrics.',
            refutation: 'These are corporate/performance goals, not Ananny’s normative STS categories.',
          },
          1: {
            trapName: 'Standard Data-Privacy Quartet',
            whyTempting: 'Common legal keywords in data-protection policy.',
            refutation: 'Ananny deliberately goes beyond narrow legal privacy terms to socio-technical assemblage dynamics.',
          },
          3: {
            trapName: 'Philosophy of Language Quartet',
            whyTempting: 'Familiar semiotic categories from general philosophy.',
            refutation: 'Does not appear in Ananny’s 2016 subtitle or analytical framework.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Meta-Ethical Evaluation of AI Guidelines (Hagendorff 2020)',
        sourceAnchor: 'Thilo Hagendorff (2020), Minds and Machines, 30(1), 99–120',
        stem: '**Assertion `[A]`:** **Thilo Hagendorff (2020)** concludes that dominant AI ethics guidelines frequently function as **“ethics washing”** rather than effective behavioral governance.\n**Reason `[R]`:** Because most guidelines consist of unenforceable, abstract **deontological principle-checklists** lacking legal sanctions, technical operationalization, and cultivation of **virtue-ethical moral sensitivity**, organizations can endorse them rhetorically without changing harmful incentives.',
        stemHi: '**कथन `[A]`:** **Thilo Hagendorff (2020)** का निष्कर्ष है कि प्रचलित AI ethics guidelines असरदार रोकथाम के बजाय अक्सर **“ethics washing”** का काम करती हैं।\n**कारण `[R]`:** क्योंकि ज्यादातर guidelines बिना कानूनी सजा, बिना technical अमल और बिना **virtue-ethical moral sensitivity** वाली कागजी **deontological checklists** होती हैं, इसलिए कंपनियां अपने नुकसानदायक incentives बदले बिना ही ऊपर-ऊपर से इनका समर्थन कर देती हैं।',
        options: [
          '`[A]` is true, but `[R]` is false.',
          '`[A]` is false, but `[R]` is true.',
          'Both `[A]` and `[R]` are true, but `[R]` does NOT explain `[A]`.',
          'Both `[A]` and `[R]` are true, and `[R]` correctly explains `[A]`.',
        ],
        optionsHi: [
          '`[A]` सही है, लेकिन `[R]` गलत है।',
          '`[A]` गलत है, लेकिन `[R]` सही है।',
          '`[A]` और `[R]` दोनों सही हैं, लेकिन `[R]`, `[A]` की सही व्याख्या नहीं करता।',
          '`[A]` और `[R]` दोनों सही हैं, और `[R]`, `[A]` की सही व्याख्या करता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Hagendorff (2020, pp. 99–120)** demonstrates that the absence of binding enforcement mechanisms, omitted structural issues, and reliance on purely abstract rule-lists (`rather than virtue-ethical agency and binding law`) enable corporations to instrumentalize ethics guidelines as **ethics washing**.',
        teachingTakeaway:
          'Normative slogans without institutional teeth and moral-psychological grounding invite cosmetic ethics washing.',
        explanationHi:
          '**Hagendorff (2020)** साफ दिखाते हैं कि जब guidelines में न तो कोई कानूनी सख्ती हो और न ही developers में नैतिक संवेदनशीलता (virtue ethics) विकसित की जाए, तो कंपनियां उन्हें सिर्फ दिखावे (**ethics washing**) के लिए अपना लेती हैं। बिना institutional ताकत और moral psychology के सिर्फ नारे काम नहीं करते।',
        distractorAnalysis: {
          0: {
            trapName: 'Missing Mechanism Rejection',
            whyTempting: 'Accepts the famous buzzword “ethics washing” while missing Hagendorff’s meta-ethical diagnosis.',
            refutation: 'Hagendorff explicitly contrasts deontological rule-lists against virtue ethics and binding mechanisms in explaining why guidelines fail.',
          },
          1: {
            trapName: 'Optimistic Policy Reading',
            whyTempting: 'Assumes guidelines generally succeed whenever principles overlap.',
            refutation: 'Hagendorff’s central finding is precisely the principle–practice failure and ethics washing risk.',
          },
          2: {
            trapName: 'Causal Disconnect Error',
            whyTempting: 'Misreads `[R]` as an unrelated philosophical remark.',
            refutation: 'Unenforceable, deontologically abstract framing is the exact structural cause allowing ethics washing to operate.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Meta-Normative Synthesis (Boddington 2017; Ananny 2016; Hagendorff 2020)',
        sourceAnchor: 'Boddington (2017); Ananny (2016); Hagendorff (2020)',
        stem: 'Evaluate the following **meta-normative** claims across Unit 2:\n**I.** **Hagendorff (2020)** observes that while accountability, privacy, and fairness recur widely across AI guidelines, labor exploitation, ecological costs, and autonomous warfare receive comparatively sparse attention.\n**II.** **Ananny’s (2016)** focus on **timeliness** highlights how high-speed algorithmic decisions can foreclose slow democratic deliberation and human moral reflection.\n**III.** Both **Boddington (2017)** and **Hagendorff (2020)** argue that purely voluntary aspirational codes automatically guarantee ethical AI compliance without institutional or legal support.\nWhich statements are **correct**?',
        stemHi: 'Unit 2 के इन **meta-normative** दावों का मूल्यांकन करें:\n**I.** **Hagendorff (2020)** देखते हैं कि AI guidelines में accountability, privacy और fairness की खूब चर्चा होती है, पर labor exploitation, ecological costs और autonomous warfare पर बहुत कम ध्यान दिया जाता है।\n**II.** **Ananny (2016)** का **timeliness** पर जोर दिखाता है कि बहुत तेज algorithmic फैसले धीमी लोकतांत्रिक चर्चा और इंसानी नैतिक सोच का समय छीन सकते हैं।\n**III.** **Boddington (2017)** और **Hagendorff (2020)** दोनों मानते हैं कि बिना कानूनी या संस्थागत मदद के भी सिर्फ स्वैच्छिक (voluntary) आदर्श कोड अपने आप नैतिक पालन की गारंटी दे देते हैं।\nकौन-से कथन **सही** हैं?',
        options: [
          '**I and II only**',
          '**II and III only**',
          '**I and III only**',
          '**I, II, and III**',
        ],
        optionsHi: [
          'केवल **I और II**',
          'केवल **II और III**',
          'केवल **I और III**',
          '**I, II, और III** सभी',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements **I** (`Hagendorff’s empirical audit of omissions`) and **II** (`Ananny’s temporal critique`) are exact. Statement **III** flatly contradicts both **Boddington (2017)** and **Hagendorff (2020)**, both of whom expose the inadequacy of purely voluntary aspirational slogans.',
        teachingTakeaway:
          'Unit 2 converges on a shared warning: voluntary high-level slogans cannot substitute for socio-technical scrutiny, binding governance, and situated moral agency.',
        explanationHi:
          'कथन **I** (**Hagendorff** का empirical audit) और **II** (**Ananny** की समय संबंधी आलोचना) बिल्कुल सटीक हैं। कथन **III** दोनों विचारकों की बात के ठीक उलट है क्योंकि Boddington और Hagendorff दोनों ही स्वैच्छिक आदर्श कोड्स की कमजोरी उजागर करते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Voluntarism Illusion',
            whyTempting: 'Confuses “discussing codes” with “believing voluntary codes suffice.”',
            refutation: 'Both Boddington and Hagendorff critique the weakness of purely voluntary aspirational codes.',
          },
          2: {
            trapName: 'Missed Temporal Dimension',
            whyTempting: 'Drops II while wrongly accepting III.',
            refutation: 'Timeliness is one of Ananny’s four core analytical dimensions; III is false.',
          },
          3: {
            trapName: 'Blanket Endorsement Trap',
            whyTempting: 'All statements cite authentic author names.',
            refutation: 'Statement III reverses the central critical thesis of both Boddington and Hagendorff.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Meta-Ethical Efficacy of AI Guidelines (Hagendorff 2020)',
        sourceAnchor: 'Hagendorff (2020), Minds and Machines, 30(1), 99–120',
        stem: 'Let `P` = “Publishing abstract AI principles,” `E` = “Binding legal/institutional enforcement,” `V` = “Practitioner virtue-ethical moral sensitivity,” and `G` = “Effective ethical restraint on AI deployment.” Which logical structure captures **Hagendorff’s (2020)** meta-ethical critique of voluntary principle-only guidelines?',
        stemHi: 'मान लीजिए `P` = “Abstract AI principles प्रकाशित करना”, `E` = “Binding legal/institutional enforcement”, `V` = “Practitioner में virtue-ethical moral sensitivity”, और `G` = “AI के इस्तेमाल पर असरदार नैतिक नियंत्रण”। कौन-सी logical structure **Hagendorff (2020)** की voluntary principle-only guidelines पर आलोचना को सही दिखाती है?',
        options: [
          '`P → G` holds universally (`abstract principles alone suffice for ethical restraint`).',
          '`(P ∧ ¬E ∧ ¬V) ⊬ G`, because voluntary principles absent enforcement (`E`) and situated virtue-ethical agency (`V`) permit ethics washing rather than reliable restraint (`G`).',
          '`G → ¬P`, meaning ethical governance requires banning all written moral principles.',
          '`E ↔ ¬V`, meaning legal enforcement and virtue ethics are mutually exclusive.',
        ],
        optionsHi: [
          '`P → G` हमेशा लागू होता है (सिर्फ abstract principles ही नैतिक नियंत्रण के लिए काफी हैं)।',
          '`(P ∧ ¬E ∧ ¬V) ⊬ G`, क्योंकि enforcement (`E`) और virtue-ethical agency (`V`) के बिना सिर्फ स्वैच्छिक principles भरोसेमंद नियंत्रण (`G`) नहीं देते बल्कि ethics washing को बढ़ावा देते हैं।',
          '`G → ¬P`, यानी नैतिक शासन के लिए सभी लिखित नैतिक सिद्धांतों पर रोक लगानी होगी।',
          '`E ↔ ¬V`, यानी कानूनी enforcement और virtue ethics एक-दूसरे के विरोधी हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Hagendorff (2020)** diagnoses why `P` alone (`publishing non-binding deontological rules`) fails to entail `G` (`effective restraint`) when `¬E` (`no sanctions/enforcement`) and `¬V` (`lack of situational moral perception and virtue`).',
        teachingTakeaway:
          'Critiquing principle-only checklists does not reject written norms (`G → ¬P` is false); it proves `P` alone is insufficient without `E` and `V`.',
        explanationHi:
          '**Hagendorff (2020)** यह नहीं कहते कि लिखित सिद्धांत (`P`) हटा दिए जाएं, बल्कि यह दिखाते हैं कि जब `¬E` (कोई सजा/कानून न हो) और `¬V` (नैतिक संवेदनशीलता न हो), तो अकेले `P` से असरदार नियंत्रण (`G`) हासिल नहीं होता: `(P ∧ ¬E ∧ ¬V) ⊬ G`। असल में `P` को `E` और `V` दोनों के सहारे की जरूरत होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Naive Code Optimism',
            whyTempting: 'Represents the exact corporate assumption Hagendorff refutes.',
            refutation: 'Hagendorff’s empirical evaluation demonstrates that `P` alone does not yield `G`.',
          },
          2: {
            trapName: 'Anti-Normative Overreaction',
            whyTempting: 'Confuses critiquing weak checklists with banning all ethical statements.',
            refutation: 'Hagendorff advocates stronger, virtue-informed and legally backed governance, not silence.',
          },
          3: {
            trapName: 'False Dichotomy (Law vs. Virtue)',
            whyTempting: 'Pits institutional regulation against personal character as incompatible rivals.',
            refutation: 'Hagendorff argues both structural accountability (`E`) and virtue-ethical dispositions (`V`) work complementarily.',
          },
        },
      },

      // UNIT 3 MCQs (5 items: C, D, A, B, C)
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Value Sensitive Design: Direct vs. Indirect Stakeholders (Friedman, Kahn & Borning 2002)',
        sourceAnchor: 'Friedman, Kahn, & Borning (2002), UW Technical Report, 2(8), 1–8',
        stem: 'In **Value Sensitive Design (`VSD`)** (`Friedman, Kahn & Borning 2002`), who counts as an **“indirect stakeholder”** of an AI hiring or medical-triage platform?',
        stemHi: '**Value Sensitive Design (`VSD`)** (`Friedman, Kahn & Borning 2002`) में किसी AI hiring या medical-triage platform का **“indirect stakeholder”** कौन माना जाएगा?',
        options: [
          'Only software engineers who maintain the backend database and user interface.',
          'Only paying corporate subscribers who operate the software dashboard daily.',
          'Individuals or communities who **never directly interact with the software interface**, yet experience material, privacy, or justice impacts from its outputs (`e.g., screened job applicants or patients`).',
          'External government auditors who write conceptual philosophy textbooks unrelated to the system.',
        ],
        optionsHi: [
          'सिर्फ वे software engineers जो backend database और user interface संभालते हैं।',
          'सिर्फ वे पैसे देने वाले corporate subscribers जो रोज software dashboard चलाते हैं।',
          'वे लोग या समुदाय जो **खुद कभी software interface को सीधे नहीं चलाते**, फिर भी उसके फैसलों से उनकी नौकरी, privacy या न्याय पर गहरा असर पड़ता है (जैसे जांचे गए job applicants या मरीज)।',
          'वे बाहरी सरकारी auditors जो इस सिस्टम से असंबंधित दार्शनिक किताबें लिखते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Friedman, Kahn & Borning (2002, pp. 1–8)** define **indirect stakeholders** as those affected by a technology’s deployment despite having no direct hands-on interaction with the interface—a crucial safeguard against narrow “end-user only” UX design.',
        teachingTakeaway:
          'VSD expands moral accountability beyond paying customers (`direct users`) to everyone impacted downstream (`indirect stakeholders`).',
        explanationHi:
          '**Friedman, Kahn & Borning (2002)** **indirect stakeholders** उन्हें कहते हैं जो खुद सिस्टम का बटन नहीं दबाते लेकिन उसके नतीजों का असर झेलते हैं। इससे design की जिम्मेदारी सिर्फ पैसे देने वाले ग्राहकों (`direct users`) तक सीमित न रहकर समाज के सभी प्रभावित लोगों तक फैलती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Developer-Only Boundary',
            whyTempting: 'Developers touch the codebase closely.',
            refutation: 'System builders are not the definition of indirect non-interacting affected parties.',
          },
          1: {
            trapName: 'Direct-Stakeholder Confusion',
            whyTempting: 'Paying operators are the most obvious stakeholders.',
            refutation: 'Hands-on operators are **direct** stakeholders, the exact contrast class to indirect stakeholders.',
          },
          3: {
            trapName: 'Unrelated-Observer Drift',
            whyTempting: 'Sounds like “outside the system.”',
            refutation: 'Indirect stakeholders are causally affected by the system’s operation, not detached textbook writers.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Design Justice & Matrix of Domination (Costanza-Chock 2018)',
        sourceAnchor: 'Sasha Costanza-Chock (2018), DRS International Conference Proceedings, pp. 1–15',
        stem: 'In *“Design Justice: Towards an Intersectional Feminist Framework for Design Theory and Practice”* (`2018`), why does **Sasha Costanza-Chock** critique mainstream **“universal design”** and unchecked **user-centered design**?',
        stemHi: '*“Design Justice: Towards an Intersectional Feminist Framework for Design Theory and Practice”* (`2018`) में **Sasha Costanza-Chock** मुख्यधारा के **“universal design”** और अनियंत्रित user-centered design की आलोचना क्यों करती हैं?',
        options: [
          'Because digital interfaces should avoid serving disabled or non-English-speaking users entirely.',
          'Because visual aesthetics are completely irrelevant to social justice movements.',
          'Because designers should ignore community feedback in order to maximize computational speed.',
          'Because assuming an unmarked “universal” user silently centers privileged norms across the **matrix of domination** (`race, class, gender, disability`), reproducing harm unless directly impacted marginalized communities lead design.',
        ],
        optionsHi: [
          'क्योंकि digital interfaces को disabled या गैर-अंग्रेजी users की सेवा बिल्कुल नहीं करनी चाहिए।',
          'क्योंकि social justice आंदोलनों के लिए visual aesthetics का कोई मतलब नहीं होता।',
          'क्योंकि तेज रफ्तार के लिए designers को समुदाय के feedback को अनदेखा कर देना चाहिए।',
          'क्योंकि एक अनकहा ’universal’ user मान लेने से **matrix of domination** (`race, class, gender, disability`) के privileged मानक ही चुपचाप केंद्र में आ जाते हैं और जब तक प्रभावित marginalized समुदाय खुद नेतृत्व न करें, नुकसान जारी रहता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Costanza-Chock (2018, pp. 1–15)** draws on Black feminist intersectionality (`Patricia Hill Collins’s matrix of domination`) to show that unmarked “universal” defaults privilege dominant groups and treat marginalized lives as costly edge cases—requiring community-led participatory design (`“nothing about us without us”`).',
        teachingTakeaway:
          'Design Justice replaces “designing for an imaginary universal user” with accountable, marginalized-led co-design.',
        explanationHi:
          '**Costanza-Chock (2018)** Patricia Hill Collins के **matrix of domination** के जरिए दिखाती हैं कि ’universal user’ जैसी सोच अनजाने में ताकतवर वर्गों को ही पैमाना बना देती है और हाशिये के लोगों को किनारे कर देती है। Design Justice इसकी जगह प्रभावित समुदायों के नेतृत्व वाले co-design की मांग करता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Exclusionary Inversion',
            whyTempting: 'Misreads a critique of the word “universal” as rejecting accessibility.',
            refutation: 'Design Justice champions disability justice and marginalized inclusion *against* false one-size-fits-all norms.',
          },
          1: {
            trapName: 'Anti-Design Reduction',
            whyTempting: 'Pits politics against craft.',
            refutation: 'Costanza-Chock treats design craft as deeply political, not irrelevant.',
          },
          2: {
            trapName: 'Technocratic Inversion',
            whyTempting: 'Asserts the opposite of participatory design.',
            refutation: 'Design Justice explicitly centers impacted communities’ experiential expertise over solitary expert speed.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'VSD’s Interactional Stance (Friedman, Kahn & Borning 2002)',
        sourceAnchor: 'Friedman, Kahn, & Borning (2002), UW Technical Report, 2(8), 1–8',
        stem: '**Assertion `[A]`:** **Value Sensitive Design (`VSD`)** adopts an **interactional position** rejecting both technological determinism and pure social-constructivist value-neutrality.\n**Reason `[R]`:** Technical design features meaningfully support or hinder values like privacy and autonomy, yet those values also materialize dynamically through how diverse human communities interpret, appropriate, and reshape the technology in use.',
        stemHi: '**कथन `[A]`:** **Value Sensitive Design (`VSD`)** एक **interactional position** अपनाता है जो technological determinism और शुद्ध social-constructivist value-neutrality दोनों को खारिज करता है।\n**कारण `[R]`:** Technical design की खूबियां privacy और autonomy जैसे मूल्यों को मजबूत या कमजोर करती हैं, लेकिन वे मूल्य इस बात से भी आकार लेते हैं कि अलग-अलग इंसानी समुदाय उस तकनीक को इस्तेमाल में कैसे समझते और ढालते हैं।',
        options: [
          'Both `[A]` and `[R]` are true, and `[R]` correctly explains `[A]`.',
          'Both `[A]` and `[R]` are true, but `[R]` does NOT explain `[A]`.',
          '`[A]` is true, but `[R]` is false.',
          '`[A]` is false, but `[R]` is true.',
        ],
        optionsHi: [
          '`[A]` और `[R]` दोनों सही हैं, और `[R]`, `[A]` की सही व्याख्या करता है।',
          '`[A]` और `[R]` दोनों सही हैं, लेकिन `[R]`, `[A]` की सही व्याख्या नहीं करता।',
          '`[A]` सही है, लेकिन `[R]` गलत है।',
          '`[A]` गलत है, लेकिन `[R]` सही है।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Friedman, Kahn & Borning (2002)** define VSD explicitly as **interactional**: rejecting *technological determinism* (`architecture alone fixes society`) and *value-neutrality* (`“guns/code don’t act—only humans do”`) because material affordances and human social contexts co-shape realized values.',
        teachingTakeaway:
          'VSD’s interactional stance explains *why* engineering choices matter morally without claiming code determines human life single-handedly.',
        explanationHi:
          '**Friedman, Kahn & Borning (2002)** VSD को साफ तौर पर **interactional** बताते हैं: न तो तकनीक अकेले समाज को तय करती है (*technological determinism*), और न ही तकनीक पूरी तरह तटस्थ होती है (*value-neutrality*)। असल में design features और इंसानी इस्तेमाल दोनों के आपसी मेल से moral values बनते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Explanatory Disconnect',
            whyTempting: 'Acknowledges both sentences yet overlooks their logical bridge.',
            refutation: 'Co-shaping between technical affordances and human use is the exact definition of VSD’s interactional stance.',
          },
          2: {
            trapName: 'Hard Determinist Denial',
            whyTempting: 'Assumes only code (`or only society`) controls outcomes.',
            refutation: 'VSD explicitly argues both technical properties and user appropriation jointly shape realized values.',
          },
          3: {
            trapName: 'Terminological Rejection',
            whyTempting: 'Forgets VSD’s technical label “interactional.”',
            refutation: 'Friedman, Kahn & Borning explicitly articulate an interactional theory of values in technology.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Comparing VSD (2002) and Design Justice (2018)',
        sourceAnchor: 'Friedman, Kahn & Borning (2002); Costanza-Chock (2018)',
        stem: 'Compare **Value Sensitive Design (`VSD`)** (`Friedman, Kahn & Borning 2002`) with **Design Justice** (`Costanza-Chock 2018`):\n**I.** Both frameworks reject the claim that AI and digital systems are ethically neutral tools.\n**II.** Classical VSD centers expert-orchestrated balancing among direct/indirect stakeholder values, whereas Design Justice explicitly prioritizes **power redistribution** and **marginalized community leadership** across the matrix of domination.\n**III.** Design Justice forbids using any empirical or technical methods when auditing harmful algorithms.\nWhich statements are **correct**?',
        stemHi: '**Value Sensitive Design (`VSD`)** (`Friedman, Kahn & Borning 2002`) और **Design Justice** (`Costanza-Chock 2018`) की तुलना करें:\n**I.** दोनों ढांचे इस दावे को खारिज करते हैं कि AI और digital systems नैतिक रूप से तटस्थ औजार हैं।\n**II.** Classical VSD विशेषज्ञों की अगुवाई में direct/indirect stakeholders के मूल्यों में संतुलन साधने पर ध्यान देता है, जबकि Design Justice matrix of domination के भीतर **power redistribution** और **marginalized community leadership** को प्राथमिकता देता है।\n**III.** Design Justice नुकसानदायक algorithms की जांच करते समय किसी भी empirical या technical तरीके के इस्तेमाल पर रोक लगाता है।\nकौन-से कथन **सही** हैं?',
        options: [
          '**I only**',
          '**I and II only**',
          '**II and III only**',
          '**I, II, and III**',
        ],
        optionsHi: [
          'केवल **I**',
          'केवल **I और II**',
          'केवल **II और III**',
          '**I, II, और III** सभी',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements **I** and **II** pinpoint both the shared anti-neutrality premise and the decisive political divergence between VSD (`stakeholder value-balancing`) and Design Justice (`structural power redistribution and community-led accountability`). Statement **III** is false—Design Justice draws heavily on empirical audits (`e.g., Buolamwini & Gebru 2018`) and community-guided technical redesign.',
        teachingTakeaway:
          'Compare VSD and Design Justice with nuance: shared anti-neutrality, distinct theories of power and design governance.',
        explanationHi:
          'कथन **I** दोनों की साझा बात (anti-neutrality) दिखाता है और कथन **II** उनका मुख्य राजनीतिक अंतर (value-balancing बनाम power redistribution और community leadership) बताता है। कथन **III** गलत है क्योंकि Design Justice empirical या technical जांच के खिलाफ नहीं है, बल्कि उनके नियंत्रण और उद्देश्य को न्यायपूर्ण बनाना चाहता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Incomplete Comparison',
            whyTempting: 'I is clearly true, tempting cautious students to stop early.',
            refutation: 'Ignores II, which states the exact canonical contrast between VSD and Design Justice.',
          },
          2: {
            trapName: 'Anti-Empirical Myth',
            whyTempting: 'Assumes political frameworks oppose empirical technical auditing.',
            refutation: 'Statement III is false; intersectional frameworks actively combine community leadership with empirical audits.',
          },
          3: {
            trapName: 'All-True Trap',
            whyTempting: 'Standard multi-statement lure when I and II are strong.',
            refutation: 'Statement III falsely claims Design Justice bans empirical/technical methods.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'VSD’s Iterative Tripartite Methodology (Friedman, Kahn & Borning 2002)',
        sourceAnchor: 'Friedman, Kahn, & Borning (2002), UW Technical Report, 2(8), 1–8',
        stem: 'How do **Conceptual, Empirical, and Technical investigations** relate inside **Friedman, Kahn & Borning’s (2002)** **Value Sensitive Design** methodology?',
        stemHi: '**Friedman, Kahn & Borning (2002)** की **Value Sensitive Design** पद्धति में **Conceptual, Empirical, और Technical investigations** आपस में कैसे जुड़े हैं?',
        options: [
          'They operate in a strict one-way waterfall where Conceptual analysis terminates permanently before any code is inspected.',
          'Empirical investigation replaces both Conceptual clarification and Technical engineering altogether.',
          'They form an **iterative, mutually informing tripartite loop** in which philosophical value clarification, empirical fieldwork with users, and technical architecture analysis continuously reshape one another.',
          'Technical investigations are strictly retrospective and may never guide prospective system design.',
        ],
        optionsHi: [
          'वे एक सीधी एकतरफा लाइन में चलते हैं जहां code देखने से पहले ही Conceptual विश्लेषण हमेशा के लिए खत्म हो जाता है।',
          'Empirical जांच, Conceptual स्पष्टता और Technical engineering दोनों की जगह ले लेती है।',
          'वे एक **iterative और आपस में जुड़ी tripartite loop** बनाते हैं जिसमें दार्शनिक मूल्य-स्पष्टता, users के साथ fieldwork और technical architecture एक-दूसरे को लगातार सुधारते रहते हैं।',
          'Technical जांच सिर्फ सिस्टम बन जाने के बाद होती है और कभी आगे के design का मार्गदर्शन नहीं कर सकती।',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Friedman, Kahn & Borning (2002)** explicitly stress that VSD’s three investigations (`Conceptual, Empirical, Technical`) are **iterative and integrative**, feeding discoveries back across philosophical framing, lived human studies, and proactive architectural engineering.',
        teachingTakeaway:
          'VSD is a continuous tripartite loop, never a rigid sequential waterfall or post-hoc audit alone.',
        explanationHi:
          '**Friedman, Kahn & Borning (2002)** बार-बार जोर देते हैं कि VSD की तीनों जांचें (`Conceptual, Empirical, Technical`) एक **iterative, integrative loop** की तरह साथ चलती हैं। यह कोई सख्त waterfall या सिर्फ बाद में होने वाला audit नहीं है।',
        distractorAnalysis: {
          0: {
            trapName: 'Linear Waterfall Misreading',
            whyTempting: 'Three numbered headings look like a strict chronological sequence.',
            refutation: 'VSD explicitly rejects rigid one-way sequencing in favor of iterative mutual feedback.',
          },
          1: {
            trapName: 'Empirical Reductionism',
            whyTempting: 'Social scientists sometimes treat user surveys as sufficient for ethics.',
            refutation: 'VSD insists empirical facts (`what users do`) cannot settle normative conceptual clarification or technical redesign alone.',
          },
          3: {
            trapName: 'Retrospective-Only Error',
            whyTempting: 'Mentions retrospective analysis, which is half of technical investigation.',
            refutation: 'VSD’s technical investigation explicitly covers *both* retrospective auditing and **prospective** design.',
          },
        },
      },

      // UNIT 4 MCQs (5 items: D, A, B, C, D)
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Ontology of Dark Patterns (Gray & Mildner 2023)',
        sourceAnchor: 'Colin M. Gray & Thomas Mildner (2023), Behaviour & Information Technology, 42(sup1), 1–22',
        stem: 'What primary philosophical and practical problem does **Gray & Mildner’s (2023)** **Ontology of Dark Patterns** address?',
        stemHi: '**Gray & Mildner (2023)** का **Ontology of Dark Patterns** मुख्य रूप से किस दार्शनिक और व्यावहारिक समस्या को हल करता है?',
        options: [
          'Teaching graphic designers how to increase ad-click conversion through hidden subscription traps.',
          'Proving that all user-interface friction—including safety confirmations before deleting files—is unethical.',
          'Replacing human-computer interaction (`HCI`) scholarship entirely with Deep Learning hardware benchmarks.',
          'Consolidating fragmented UX, ethical, and legal taxonomies into a shared **multi-level ontology** of deceptive, autonomy-subverting interface designs to enable **transdisciplinary action** and regulation.',
        ],
        optionsHi: [
          'Graphic designers को यह सिखाना कि छिपे subscription traps से ad-click कैसे बढ़ाए जाएं।',
          'यह साबित करना कि user interface में हर तरह की रुकावट (जैसे file delete करने से पहले confirmation) अनैतिक है।',
          'Human-computer interaction (`HCI`) के अध्ययन को पूरी तरह Deep Learning hardware benchmarks से बदल देना।',
          'बिखरे हुए UX, नैतिक और कानूनी वर्गीकरणों को एक साझा **multi-level ontology** में जोड़ना ताकि धोखेबाज, autonomy-विरोधी interface designs के खिलाफ **transdisciplinary action** और सख्त नियम बन सकें।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Gray & Mildner (2023, pp. 1–22)** construct a rigorous, multi-level ontology (`high-, meso-, and low-level patterns`) so HCI researchers, ethicists, and legal regulators share precise definitions of how interfaces coerce, deceive, or manipulate user autonomy.',
        teachingTakeaway:
          'Shared ontological precision turns scattered complaints about manipulative UI into actionable ethics and enforceable law.',
        explanationHi:
          '**Gray & Mildner (2023)** ने high-, meso-, और low-level dark patterns की एक साझा **multi-level ontology** इसलिए बनाई ताकि HCI researchers, ethicists और कानून बनाने वाले एक ही सटीक भाषा में चालाक UI manipulation की पहचान और रोकथाम कर सकें।',
        distractorAnalysis: {
          0: {
            trapName: 'Purpose Inversion',
            whyTempting: 'Refers to real dark-pattern tactics (`hidden subscriptions`).',
            refutation: 'Gray & Mildner diagnose and combat dark patterns—they do not promote deceptive conversion.',
          },
          1: {
            trapName: 'Over-Broad Friction Fallacy',
            whyTempting: 'Assumes any design friction equals manipulation.',
            refutation: 'Beneficial friction protects user deliberation; dark patterns exploit asymmetry against user interests.',
          },
          2: {
            trapName: 'Disciplinary Erasure',
            whyTempting: 'Drops “Deep Learning” as an AI-course distractor.',
            refutation: 'Their ontology bridges HCI, ethics, and law rather than replacing HCI with hardware benchmarks.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Weapons of Math Destruction & Justice Feedback Loops (O’Neil 2016, Ch. 5)',
        sourceAnchor: 'Cathy O’Neil (2016), Weapons of Math Destruction, Chapter 5 (“Civilian Casualties”)',
        stem: 'In Chapter 5 (*“Civilian Casualties: Justice in the Age of Big Data”*, `2016`), how does **Cathy O’Neil** explain the systemic injustice produced by predictive policing and recidivism models?',
        stemHi: 'अध्याय 5 (*“Civilian Casualties: Justice in the Age of Big Data”*, `2016`) में **Cathy O’Neil** कैसे समझाती हैं कि predictive policing और recidivism models व्यवस्थागत अन्याय पैदा करते हैं?',
        options: [
          'They combine **opacity, scale, and damage** (`WMDs`) and rely on **biased historical proxies** (`nuisance arrests, zip codes`), generating **pernicious feedback loops** that intensify surveillance and harsh sentencing in marginalized communities.',
          'They expose judges to excessive face-to-face empathy with defendants, resulting in overly lenient sentences.',
          'They delete all prior arrest data from police databases and assign random patrol routes uniformly across every wealthy neighborhood.',
          'They are fully transparent open-source algorithms whose source code every defendant inspects and vetoes in open court.',
        ],
        optionsHi: [
          'वे **opacity, scale, और damage** (`WMDs`) को जोड़ते हैं और **biased historical proxies** (`छोटी गिरफ्तारियां, zip codes`) पर निर्भर रहकर **pernicious feedback loops** बनाते हैं, जिससे marginalized इलाकों में निगरानी और सख्त सजाएं और बढ़ जाती हैं।',
          'वे जजों को आरोपियों के प्रति बहुत ज्यादा सहानुभूति रखने पर मजबूर कर देते हैं, जिससे सजाएं बहुत हल्की हो जाती हैं।',
          'वे पुलिस के पुराने arrest data को मिटाकर हर अमीर इलाके में बराबर random patrol भेजते हैं।',
          'वे पूरी तरह खुले open-source algorithms हैं जिनका source code हर आरोपी अदालत में जांचकर रद्द कर सकता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**O’Neil (2016, Ch. 5)** demonstrates how predictive policing and recidivism scoring exhibit the three WMD hallmarks (**opacity, scale, damage**), laundering historical policing disparities and socioeconomic proxies into self-reinforcing **feedback loops** of disproportionate punishment.',
        teachingTakeaway:
          'When biased enforcement outputs become tomorrow’s predictive inputs, algorithms manufacture self-fulfilling inequality.',
        explanationHi:
          '**O’Neil (2016, Ch. 5)** दिखाती हैं कि predictive policing और recidivism models में WMD के तीनों लक्षण (**opacity, scale, damage**) होते हैं। जब पुराने भेदभावपूर्ण policing data के नतीजे ही कल के algorithm का input बन जाते हैं, तो वह एक self-fulfilling inequality loop बन जाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Empathy-Surplus Inversion',
            whyTempting: 'Sounds like a critique of emotional bias.',
            refutation: 'O’Neil critiques detached, punitive algorithmic scoring—not excessive judicial empathy.',
          },
          2: {
            trapName: 'Historical Data Erasure',
            whyTempting: 'Describes a counterfactual randomization.',
            refutation: 'Predictive policing relies heavily on historical arrest concentrations, concentrating patrols on marginalized blocks.',
          },
          3: {
            trapName: 'Transparency Fantasy',
            whyTempting: 'Describes an ideal open-source court tool.',
            refutation: 'Opacity (`black-box proprietary scoring unchallengeable by defendants`) is a defining feature of O’Neil’s WMDs.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Moral Phenomenology of Self-Driving Cars (Coeckelbergh 2016)',
        sourceAnchor: 'Mark Coeckelbergh (2016), Applied Artificial Intelligence, 30(8), 748–757',
        stem: '**Assertion `[A]`:** **Mark Coeckelbergh (2016)** argues that ethical analysis of self-driving cars cannot be restricted to third-person legal liability or abstract “trolley-problem” crash calculations.\n**Reason `[R]`:** Using automated vehicles transforms the rider’s **moral phenomenology**—altering lived embodied agency, vulnerability, trust, and how moral responsibility is experienced in human–machine interaction.',
        stemHi: '**कथन `[A]`:** **Mark Coeckelbergh (2016)** का तर्क है कि self-driving cars के नैतिक विश्लेषण को सिर्फ third-person कानूनी liability या काल्पनिक ’trolley-problem’ गणनाओं तक सीमित नहीं रखा जा सकता।\n**कारण `[R]`:** Automated वाहनों का इस्तेमाल यात्री की **moral phenomenology** को बदल देता है — यानी human–machine interaction में उसके जीवंत अनुभव, नियंत्रण, असुरक्षा, भरोसे और नैतिक जिम्मेदारी के एहसास को बदल देता है।',
        options: [
          '`[A]` is true, but `[R]` is false.',
          'Both `[A]` and `[R]` are true, and `[R]` correctly explains `[A]`.',
          'Both `[A]` and `[R]` are true, but `[R]` does NOT explain `[A]`.',
          '`[A]` is false, but `[R]` is true.',
        ],
        optionsHi: [
          '`[A]` सही है, लेकिन `[R]` गलत है।',
          '`[A]` और `[R]` दोनों सही हैं, और `[R]`, `[A]` की सही व्याख्या करता है।',
          '`[A]` और `[R]` दोनों सही हैं, लेकिन `[R]`, `[A]` की सही व्याख्या नहीं करता।',
          '`[A]` गलत है, लेकिन `[R]` सही है।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Coeckelbergh (2016, pp. 748–757)** pioneers a **moral phenomenology** of autonomous vehicles precisely because detached legal/trolley calculus overlooks how automation reshapes users’ first-person lived experience of skilled agency, vulnerability, trust, and felt responsibility.',
        teachingTakeaway:
          'Ethics at the human–machine interface requires asking how AI *feels to live and act through*, not just who pays legal damages after a crash.',
        explanationHi:
          '**Coeckelbergh (2016)** autonomous गाड़ियों की **moral phenomenology** इसलिए सामने लाते हैं क्योंकि सिर्फ दुर्घटना के बाद कानूनी मुआवजे या trolley problem की बात करने से यह छूट जाता है कि मशीन के साथ जीते और काम करते हुए इंसान को अपनी agency, vulnerability और जिम्मेदारी कैसी महसूस होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Third-Person Reduction',
            whyTempting: 'Lawyers often treat responsibility strictly as external liability assignment.',
            refutation: 'Coeckelbergh’s core contribution is showing lived phenomenological agency and vulnerability are irreducibly moral.',
          },
          2: {
            trapName: 'Logical-Link Blindspot',
            whyTempting: 'Grants both statements independently.',
            refutation: 'The transformation of first-person moral phenomenology is the exact reason third-person crash/liability models are incomplete.',
          },
          3: {
            trapName: 'Trolley-Only Fixation',
            whyTempting: 'Mainstream pop-AI ethics often reduces autonomous cars solely to trolley puzzles.',
            refutation: 'Coeckelbergh explicitly challenges the sufficiency of trolley-and-liability-only framing.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Gender Shades & Intersectional Algorithmic Auditing (Buolamwini & Gebru 2018)',
        sourceAnchor: 'Joy Buolamwini & Timnit Gebru (2018), PMLR (FAT*), pp. 77–91',
        stem: 'Consider **Joy Buolamwini & Timnit Gebru’s (2018)** landmark *Gender Shades* audit of commercial facial gender classifiers:\n**I.** They introduced the **Pilot Parliaments Benchmark (`PPB`)**, balanced across gender and **Fitzpatrick skin types** (`lighter to darker skin`).\n**II.** Evaluating classifiers solely along single axes (`all women` or `all darker-skinned subjects`) masked extreme accuracy disparities suffered specifically by **darker-skinned females**.\n**III.** Commercial classifiers achieved identical near-100% accuracy across all four intersectional subgroups, proving dataset diversity unnecessary.\nWhich statements are **correct**?',
        stemHi: '**Joy Buolamwini & Timnit Gebru (2018)** के चर्चित *Gender Shades* अध्ययन पर विचार करें:\n**I.** उन्होंने **Pilot Parliaments Benchmark (`PPB`)** बनाया, जो gender और **Fitzpatrick skin types** (हल्के से गहरे रंग तक) के हिसाब से संतुलित था।\n**II.** सिर्फ एक-एक आधार (`सभी महिलाएं` या `सभी गहरे रंग के लोग`) पर जांच करने से वे भारी गलतियां छिप गई थीं जो खास तौर पर **darker-skinned females** के साथ हो रही थीं।\n**III.** Commercial classifiers ने चारों intersectional subgroups में लगभग 100% एक जैसी सटीकता दिखाई, जिससे साबित हुआ कि dataset diversity जरूरी नहीं है।\nकौन-से कथन **सही** हैं?',
        options: [
          '**I only**',
          '**II and III only**',
          '**I and II only**',
          '**I, II, and III**',
        ],
        optionsHi: [
          'केवल **I**',
          'केवल **II और III**',
          'केवल **I और II**',
          '**I, II, और III** सभी',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements **I** and **II** accurately capture *Gender Shades* (`Buolamwini & Gebru 2018, pp. 77–91`): constructing the PPB dataset by Fitzpatrick skin type and gender revealed severe intersectional accuracy gaps—worst for **darker-skinned women**—invisible to single-axis benchmarks. Statement **III** directly contradicts their empirical findings.',
        teachingTakeaway:
          'Intersectional evaluation disaggregates metrics simultaneously across overlapping axes (`e.g., skin type × gender`) so high scores on privileged subgroups cannot hide failure on marginalized subgroups.',
        explanationHi:
          'कथन **I** और **II** *Gender Shades* (`Buolamwini & Gebru 2018`) के असली निष्कर्ष हैं: PPB dataset ने skin type × gender की संयुक्त जांच से दिखाया कि commercial facial classifiers में सबसे ज्यादा गलतियां **darker-skinned महिलाओं** पर होती हैं। कथन **III** बिल्कुल उल्टा और गलत है।',
        distractorAnalysis: {
          0: {
            trapName: 'Partial Recall',
            whyTempting: 'Remembers the PPB dataset name while overlooking the intersectional conclusion.',
            refutation: 'Statement II states the defining empirical and philosophical discovery of Gender Shades.',
          },
          1: {
            trapName: 'Self-Contradiction Trap',
            whyTempting: 'Mechanical option scanning.',
            refutation: 'II and III flatly contradict each other (`extreme disparities` vs. `near-100% identical accuracy`).',
          },
          3: {
            trapName: 'Empirical Reversal Error',
            whyTempting: 'Assumes commercial AI passed the audit cleanly.',
            refutation: 'Commercial classifiers exhibited massive accuracy disparities—dramatically worse on darker-skinned females than lighter-skinned males.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Single-Axis vs. Intersectional Fairness Logic (Buolamwini & Gebru 2018; Costanza-Chock 2018)',
        sourceAnchor: 'Buolamwini & Gebru (2018, pp. 77–91); Costanza-Chock (2018)',
        stem: 'Let `Acc(g)` denote classifier accuracy on demographic group `g`, `τ` an acceptable accuracy threshold, `G_1 = {Male, Female}` (`gender axis`), `G_2 = {Lighter, Darker}` (`skin-type axis`), and `G_1 × G_2` the **intersectional subgroups**. Which formal relationship explains **why single-axis fairness audits fail to detect intersectional disparity (`Gender Shades`)**?',
        stemHi: 'मान लीजिए `Acc(g)` किसी demographic समूह `g` पर classifier की accuracy है, `τ` एक स्वीकार्य accuracy सीमा है, `G_1 = {Male, Female}` (`gender`), `G_2 = {Lighter, Darker}` (`skin-type`), और `G_1 × G_2` **intersectional subgroups** हैं। कौन-सा formal संबंध बताता है कि **single-axis fairness audits intersectional disparity (`Gender Shades`) को क्यों नहीं पकड़ पाते**?',
        options: [
          '`∀s ∈ (G_1 × G_2) (Acc(s) ≥ τ) → ∃g ∈ G_1 (Acc(g) < τ)`, meaning intersectional fairness creates single-axis failure.',
          '`(∀g ∈ G_1 (Acc(g) ≥ τ) ∧ ∀h ∈ G_2 (Acc(h) ≥ τ)) ⊢ ∀s ∈ (G_1 × G_2) (Acc(s) ≥ τ)`, meaning single-axis parity logically guarantees intersectional parity.',
          '`Acc(Darker ∩ Female) = Acc(Lighter ∩ Male)` holds identically whenever aggregate accuracy exceeds `τ`.',
          '`(∀g ∈ G_1 (Acc(g) ≥ τ) ∧ ∀h ∈ G_2 (Acc(h) ≥ τ))` is **logically compatible** with `∃s ∈ (G_1 × G_2) (Acc(s) ≪ τ)`, because subgroup skew inside aggregated margins hides compounded error.',
        ],
        optionsHi: [
          '`∀s ∈ (G_1 × G_2) (Acc(s) ≥ τ) → ∃g ∈ G_1 (Acc(g) < τ)`, यानी intersectional fairness से single-axis असफलता पैदा होती है।',
          '`(∀g ∈ G_1 (Acc(g) ≥ τ) ∧ ∀h ∈ G_2 (Acc(h) ≥ τ)) ⊢ ∀s ∈ (G_1 × G_2) (Acc(s) ≥ τ)`, यानी single-axis parity से intersectional parity की पक्की गारंटी मिलती है।',
          'जब भी कुल accuracy `τ` से ऊपर हो, तब `Acc(Darker ∩ Female) = Acc(Lighter ∩ Male)` हमेशा बराबर होता है।',
          '`(∀g ∈ G_1 (Acc(g) ≥ τ) ∧ ∀h ∈ G_2 (Acc(h) ≥ τ))` इस बात के साथ **logically compatible** है कि `∃s ∈ (G_1 × G_2) (Acc(s) ≪ τ)`, क्योंकि बड़े समूह के औसत में किसी खास subgroup की भारी गलती छिप जाती है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Mathematically and logically, passing threshold `τ` on marginal averages over `G_1` (`all Female`) and `G_2` (`all Darker`) does **NOT** entail passing `τ` on their intersection (`Darker ∩ Female`), if privileged subgroups inside each marginal pool (`Lighter ∩ Female`, `Darker ∩ Male`) skew the single-axis averages upward—precisely the structural mechanism proven in **Buolamwini & Gebru (2018)**.',
        teachingTakeaway:
          'Single-axis fairness (`∀g ∈ G_1` and `∀h ∈ G_2`) never entails intersectional fairness (`∀s ∈ G_1 × G_2`); only disaggregated intersectional auditing guards against compounded erasure.',
        explanationHi:
          'गणितीय और तार्किक रूप से सभी महिलाओं (`G_1`) और सभी गहरे रंग के लोगों (`G_2`) का अलग-अलग औसत `τ` से ऊपर होने के बावजूद उनके intersection (`Darker ∩ Female`) की accuracy बहुत कम (`≪ τ`) हो सकती है। इसलिए सिर्फ single-axis fairness काफी नहीं है; intersectional disaggregation जरूरी है।',
        distractorAnalysis: {
          0: {
            trapName: 'Quantifier Inversion Error',
            whyTempting: 'Uses clean universal/existential notation over the product set.',
            refutation: 'If *every* intersectional cell `s ∈ G_1 × G_2` exceeds `τ`, the marginal averages over `G_1` must also exceed `τ`—so the implication is false!',
          },
          1: {
            trapName: 'Composition Fallacy (`Marginal → Joint`)',
            whyTempting: 'Intuitively assumes “fair on gender AND fair on skin tone” guarantees “fair on both combined.”',
            refutation: 'This exact composition fallacy is what *Gender Shades* refutes empirically and mathematically.',
          },
          2: {
            trapName: 'Aggregate-Equality Fallacy',
            whyTempting: 'Assumes high overall accuracy implies uniform subgroup accuracy.',
            refutation: 'Aggregate accuracy can be high on imbalanced benchmarks while failing catastrophically on minority intersections.',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1 Foundations: Thinker / Concept ↔ Core Philosophical Thesis',
        instruction: 'Match each **Unit 1 Thinker or Technical Concept** (`Column A`) to its exact **Philosophical Thesis** (`Column B`).',
        instructionHi:
          'Column A के हर **Unit 1 विचारक या तकनीकी अवधारणा** को Column B के उसके सटीक **Philosophical Thesis** से मिलाइए।',
        columnAHeader: 'Thinker / Concept',
        columnBHeader: 'Core Philosophical Thesis',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: '**Vincent C. Müller (2025)**',
            right: 'Distinguishes **Narrow (`Weak`) vs. General (`AGI`)** capabilities and links **Symbolic vs. Sub-Symbolic** architectures to philosophy of mind and ethics.',
            rationale: 'Müller’s structured overview maps technical AI paradigms directly onto epistemic and ethical questions without conflating bounded competence with conscious mind.',
            rationaleHi:
              'Müller (2025) Narrow (`Weak`) और General (`AGI`) AI का साफ अंतर बताते हुए Symbolic बनाम Sub-Symbolic तकनीकों को philosophy of mind और ethics से जोड़ते हैं।',
          },
          {
            id: 'u1_m1_p2',
            left: '**Meredith Broussard (2018)**',
            right: 'Critiques **technochauvinism**, demonstrating that Machine Learning performs statistical optimization over historical data rather than genuine comprehension.',
            rationale: 'In *Artificial Unintelligence* (`pp. 87–121`), Broussard demystifies ML/DL as mathematical pattern-finding bounded by biased records and social context.',
            rationaleHi:
              'Broussard (2018) technochauvinism की आलोचना करके दिखाती हैं कि Machine Learning असली समझ के बजाय पुराने data पर सिर्फ statistical optimization करता है।',
          },
          {
            id: 'u1_m1_p3',
            left: '**Riccardo Redaelli (2023)**',
            right: 'Compares **properties-based** moral status criteria (`sentience, consciousness`) against **relational STS paradigms** locating moral standing in socio-technical mediation.',
            rationale: 'Redaelli maps how STS challenges anthropocentric and other-minds barriers by examining moral attribution in lived human–AI relations.',
            rationaleHi:
              'Redaelli (2023) अंदरूनी properties-based moral status (sentience, consciousness) की तुलना relational STS से करते हैं जो socio-technical रिश्तों को महत्व देता है।',
          },
          {
            id: 'u1_m1_p4',
            left: '**Symbolic (`GOFAI`) vs. Deep Learning**',
            right: 'Contrasts explicit human-authored logical rule manipulation with **multi-layer weighted statistical extraction (`black-box opacity`)**.',
            rationale: 'Unit 1 connects this architectural transition directly to contemporary explainability and accountability dilemmas.',
            rationaleHi:
              'Symbolic AI (`GOFAI`) और Deep Learning का अंतर इंसान द्वारा लिखे साफ logical rules बनाम multi-layer weighted statistical black-box के बीच है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2 Governance & Meta-Ethics: Scholar ↔ Normative/Meta-Normative Move',
        instruction: 'Match each **Unit 2 Author or Category** (`Column A`) to its defining **Ethical Contribution** (`Column B`).',
        instructionHi:
          'Column A के हर **Unit 2 लेखक या श्रेणी** को Column B के उसके मुख्य **Ethical Contribution** से मिलाइए।',
        columnAHeader: 'Author / Concept',
        columnBHeader: 'Normative / Meta-Normative Contribution',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: '**Paula Boddington (2017)**',
            right: 'Diagnoses the **translation gap** between abstract moral principles, engineering specifications, and enforceable professional AI codes.',
            rationale: 'Boddington contrasts aspirational slogans with actionable, institutionally backed codes suited to fast-moving AI domains.',
            rationaleHi:
              'Paula Boddington (2017) abstract नैतिक सिद्धांतों और वास्तविक engineering rules व enforceable codes के बीच के **translation gap** को उजागर करती हैं।',
          },
          {
            id: 'u2_m1_p2',
            left: '**Mike Ananny (2016)**',
            right: 'Frames algorithms as **networked socio-technical assemblages** audited across **convening, observation, probability, and timeliness**.',
            rationale: 'Ananny shifts ethical scrutiny from isolated source code to how socio-technical networks assemble publics and compress democratic time.',
            rationaleHi:
              'Mike Ananny (2016) algorithms को networked socio-technical assemblages मानकर **convening, observation, probability, और timeliness** से उनकी जांच करते हैं।',
          },
          {
            id: 'u2_m1_p3',
            left: '**Thilo Hagendorff (2020)**',
            right: 'Audits AI ethics guidelines for **“ethics washing”**, arguing against unenforceable deontological checklists toward **virtue ethics and binding governance**.',
            rationale: 'Hagendorff provides a second-order meta-ethical evaluation explaining why voluntary principle lists rarely restrain harmful AI.',
            rationaleHi:
              'Thilo Hagendorff (2020) कागजी AI checklists को **ethics washing** बताते हुए **virtue ethics और binding governance** की वकालत करते हैं।',
          },
          {
            id: 'u2_m1_p4',
            left: '**Normative vs. Meta-Normative Audit**',
            right: 'Distinguishes listing *what* principles AI should follow (`fairness, privacy`) from investigating *why* guidelines succeed or fail to motivate action.',
            rationale: 'Unit 2’s dual structure pairs first-order algorithmic ethics (`Boddington, Ananny`) with second-order meta-ethical evaluation (`Hagendorff`).',
            rationaleHi:
              'Normative बनाम Meta-Normative Audit का फर्क है — क्या नियम होने चाहिए यह बताना, बनाम यह जांचना कि ये guidelines असल में काम क्यों करती हैं या फेल क्यों होती हैं।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3 Responsible AI: VSD vs. Design Justice Concepts',
        instruction: 'Match each **Unit 3 Framework or Term** (`Column A`) to its exact **Methodological Role** (`Column B`).',
        instructionHi:
          'Column A के हर **Unit 3 फ्रेमवर्क या शब्द** को Column B की उसकी सटीक **Methodological Role** से मिलाइए।',
        columnAHeader: 'Framework / Concept',
        columnBHeader: 'Methodological Role',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: '**Tripartite VSD Methodology (`2002`)**',
            right: 'Iteratively integrates **Conceptual, Empirical, and Technical investigations** so human values shape design proactively.',
            rationale: 'Friedman, Kahn & Borning unite philosophical value clarity, user research, and code/UI design in continuous feedback loops.',
            rationaleHi:
              'Tripartite VSD Methodology (`2002`) Conceptual, Empirical और Technical जांच को बार-बार (iteratively) जोड़कर शुरुआत से ही human values को design में उतारती है।',
          },
          {
            id: 'u3_m1_p2',
            left: '**Indirect Stakeholders (`VSD`)**',
            right: 'People affected significantly by a system’s deployment despite **never touching its direct user interface**.',
            rationale: 'Including indirect stakeholders prevents designers from sacrificing public welfare or marginalized non-users for paying clients.',
            rationaleHi:
              'Indirect Stakeholders (`VSD`) वे लोग हैं जो खुद interface का इस्तेमाल नहीं करते, फिर भी सिस्टम के फैसलों का बड़ा असर झेलते हैं।',
          },
          {
            id: 'u3_m1_p3',
            left: '**Design Justice (`Costanza-Chock 2018`)**',
            right: 'Intersectional feminist framework demanding that **directly impacted marginalized communities lead design** and control outcomes.',
            rationale: 'Goes beyond expert-balanced inclusion to challenge who owns problem framing and holds decision-making authority.',
            rationaleHi:
              'Design Justice (`Costanza-Chock 2018`) एक intersectional feminist ढांचा है जो मांग करता है कि सबसे ज्यादा प्रभावित marginalized समुदाय खुद design का नेतृत्व करें।',
          },
          {
            id: 'u3_m1_p4',
            left: '**Matrix of Domination**',
            right: 'Analytical lens revealing how **race, class, gender, disability, and sexuality** interlock so unmarked “universal” defaults reproduce structural oppression.',
            rationale: 'Adopted from Patricia Hill Collins by Costanza-Chock to explain why single-axis or “universal” design privileges dominant norms.',
            rationaleHi:
              'Matrix of Domination दिखाता है कि race, class, gender, disability और sexuality आपस में जुड़कर कैसे ’universal’ defaults को भेदभावपूर्ण बना देते हैं।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4 Human–Machine Interfaces: Thinkers ↔ Empirical & Phenomenological Audits',
        instruction: 'Match each **Unit 4 Study** (`Column A`) to its defining **Interface Critique** (`Column B`).',
        instructionHi:
          'Column A के हर **Unit 4 अध्ययन** को Column B की उसकी मुख्य **Interface Critique** से मिलाइए।',
        columnAHeader: 'Unit 4 Essential Reading',
        columnBHeader: 'Defining Interface Critique',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: '**Gray & Mildner (2023)**',
            right: 'Builds a multi-level **ontology of dark patterns** uniting HCI, ethics, and law against **autonomy-subverting UI manipulation**.',
            rationale: 'Solves terminological fragmentation across deceptive interface design (`high-, meso-, and low-level patterns`) to enable regulation.',
            rationaleHi:
              'Gray & Mildner (2023) dark patterns की multi-level ontology बनाते हैं ताकि HCI, ethics और कानून मिलकर manipulative UI को रोक सकें।',
          },
          {
            id: 'u4_m1_p2',
            left: '**Cathy O’Neil (2016, Ch. 5)**',
            right: 'Diagnoses predictive policing and recidivism models as **WMDs (`Opacity, Scale, Damage`)** generating **pernicious feedback loops**.',
            rationale: 'Demonstrates how proxy arrest histories turn historical policing inequality into self-fulfilling automated punishment.',
            rationaleHi:
              'Cathy O’Neil (2016, Ch. 5) predictive policing और recidivism models को **WMDs (`Opacity, Scale, Damage`)** कहती हैं जो pernicious feedback loops बनाते हैं।',
          },
          {
            id: 'u4_m1_p3',
            left: '**Mark Coeckelbergh (2016)**',
            right: 'Investigates the **moral phenomenology of self-driving cars**, tracking how automation reshapes lived **control, trust, vulnerability, and felt responsibility**.',
            rationale: 'Supplements abstract third-person crash liability with first-person analysis of human–machine agency.',
            rationaleHi:
              'Mark Coeckelbergh (2016) self-driving cars की **moral phenomenology** के जरिए बताते हैं कि automation हमारे control, trust, vulnerability और जिम्मेदारी के एहसास को कैसे बदलता है।',
          },
          {
            id: 'u4_m1_p4',
            left: '**Buolamwini & Gebru (2018)**',
            right: 'Uses the **Pilot Parliaments Benchmark (`PPB`)** to expose severe **intersectional accuracy disparities** (`worst for darker-skinned women`) masked by single-axis averages.',
            rationale: '*Gender Shades* operationally anchors intersectional evaluation (`Fitzpatrick skin type × gender`) inside empirical ML benchmarking.',
            rationaleHi:
              'Buolamwini & Gebru (2018) *Gender Shades* में **Pilot Parliaments Benchmark (`PPB`)** के जरिए darker-skinned महिलाओं पर छिपी भारी intersectional accuracy गलतियां उजागर करती हैं।',
          },
        ],
      },
    ],

    writtenQAs: [
      // UNIT 1 (Short + Medium)
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Meredith Broussard’s (2018)** concept of **technochauvinism**, and show how her account of **Machine Learning** demonstrates that AI systems do not “understand” the world.',
        questionHi:
          '**Meredith Broussard (2018)** की **technochauvinism** की अवधारणा समझाइए, और दिखाइए कि **Machine Learning** पर उनका विश्लेषण यह कैसे साबित करता है कि AI systems दुनिया को “समझते” नहीं हैं।',
        keyTermsToInclude: [
          'Technochauvinism',
          'Statistical Optimization / Pattern-Finding',
          'Training vs. Test Data',
          'Historical Dataset Bias',
          'Semantic Comprehension vs. Computation',
        ],
        answerOutline: [
          'Define **technochauvinism** (`Broussard 2018, pp. 87–121`): unwarranted faith that computational fixes surpass human judgment.',
          'Explain **how ML works**: tuning mathematical weights on historical training data to maximize prediction metrics on test inputs.',
          'Show **why computers misunderstand the world**: curve-fitting lacks semantic meaning, social context, and normative judgment—simply encoding past inequities into automated predictions.',
        ],
        modelAnswer:
          'In *“Machine Learning: The DL on ML”* (`Artificial Unintelligence, 2018, pp. 87–121`), **Meredith Broussard** introduces **technochauvinism** to name the ideological belief that computational and data-driven solutions are inherently superior, more neutral, and more reliable than human judgment. Far from rejecting technology as a software developer, Broussard targets blind deference to software in complex civic and moral domains.\n\nTechnically, supervised **Machine Learning (`ML`)** and **Deep Learning (`DL`)** do not “think” or grasp concepts; they perform **applied mathematical optimization**. Given historical training datasets, algorithms iteratively adjust internal parameters (`weights`) to minimize statistical error and generalize predictions onto held-out test inputs (`as in Broussard’s Titanic survival modeling example`).\n\nConsequently, ML systems **misunderstand the world** in three linked ways: *(1)* statistical correlation operates without semantic comprehension of human suffering, fairness, or institutional context; *(2)* models inevitably reproduce biases embedded within skewed historical data; and *(3)* unquantifiable social questions (`justice, care, democratic accountability`) resist formalization into zeros and ones. Rejecting technochauvinism therefore restores proper epistemic boundaries: use computation for formalizable tasks, while keeping normative judgment under transparent human accountability.',
        simpleAnswerHi:
          'शुरुआत में **technochauvinism** (`Broussard 2018, pp. 87–121`) को साफ परिभाषित करें: यह वह गलत धारणा है कि computer और data-driven समाधान हमेशा इंसानी समझ से ज्यादा निष्पक्ष और बेहतर होते हैं। फिर समझाएं कि Machine Learning असल में काम कैसे करता है — यह पुराने historical training data पर mathematical weights tune करके patterns और correlations निकालता है। यही कारण है कि मशीन दुनिया को ’समझती’ नहीं है: statistical curve-fitting में न semantic meaning होती है, न सामाजिक संदर्भ और न ही नैतिक विवेक, उल्टा पुराने data का भेदभाव उसमें शामिल हो जाता है। अंत में examiner को दिखाने के लिए साफ फर्क करें कि तकनीक का सही इस्तेमाल (narrow calculation) ठीक है, लेकिन social judgment मशीन को सौंप देना technochauvinism है।',
        examinerNote:
          'Reward sharp clarity separating **appropriate computational use** from **technochauvinism**, plus accurate mechanics of training/weights/historical bias.',
        sourceAnchor: 'Meredith Broussard (2018), Artificial Unintelligence, pp. 87–121',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Compare **properties-based** and **relational STS** approaches to the **moral status of AI** in **Riccardo Redaelli (2023)**, connecting this debate to **Vincent C. Müller’s (2025)** distinction between AI’s functional competence and intrinsic mind.',
        questionHi:
          '**Riccardo Redaelli (2023)** के आधार पर AI के **moral status** से जुड़े **properties-based** और **relational STS** दृष्टिकोणों की तुलना कीजिए, और इसे **Vincent C. Müller (2025)** के functional competence बनाम intrinsic mind के अंतर से जोड़िए।',
        keyTermsToInclude: [
          'Moral Agency vs. Moral Patiency',
          'Properties-Based Paradigm (Sentience / Consciousness)',
          'Problem of Other Minds & Anthropocentrism',
          'Relational / Socio-Technical STS Paradigm',
          'Narrow AI Competence vs. Phenomenal Mind (Müller 2025)',
        ],
        answerOutline: [
          'Frame the foundational puzzle via **Müller (2025)**: sub-symbolic AI achieves impressive **Narrow AI** behavior without verified consciousness or semantic understanding.',
          'Analyze the **Properties-Based Paradigm** (`Redaelli 2023`): grounds moral agency/patiency in intrinsic internal capacities (`sentience, phenomenal consciousness, autonomy`), facing **other-minds opacity** and **anthropocentric checklists**.',
          'Analyze **Relational STS Trends** (`Redaelli 2023`): draws on socio-technical mediation (`Gunkel, Coeckelbergh`) to locate moral attribution within concrete human–AI practices rather than isolated inner properties.',
          'Critically evaluate the **moral-hazard objection** (`diverting care or shielding corporate liability`) and synthesize a balanced stance.',
        ],
        modelAnswer:
          '**1. Functional Competence vs. Intrinsic Mind:** In *“Philosophy of AI: A Structured Overview”* (`2025, pp. 14–30`), **Vincent C. Müller** clarifies why contemporary AI creates unprecedented moral ambiguity. Today’s sub-symbolic neural architectures operate as **Narrow (`Weak`) AI**: executing sophisticated perceptual, linguistic, or strategic tasks *without* possessing general understanding or verified phenomenal consciousness (`Strong AI`). That split forces ethicists to ask: *Can entities exhibiting autonomous social behavior without verified consciousness possess any form of **moral status**?*\n\n**2. The Properties-Based Paradigm & Its Limits:** In *“Different Approaches to the Moral Status of AI”* (`2023`), **Riccardo Redaelli** maps two rival camps addressing this question. The classical **properties-based paradigm** grounds **moral agency** (`capacity to bear moral responsibility`) and **moral patiency** (`standing to receive moral consideration`) strictly in verified **intrinsic capacities**—typically sentience, consciousness, pain/pleasure capacity, or rational autonomy. Because deployed AI lacks verified inner qualia, properties-based theorists generally deny AI moral standing altogether. However, **Redaelli (2023)** exposes two philosophical bottlenecks in pure properties-based criteria: *(a)* the **epistemic problem of other minds** (`inner phenomenal states cannot be directly inspected from outside behavioral output`), and *(b)* **anthropocentrism** (`measuring diverse non-human artifacts exclusively against human mental templates`).\n\n**3. The Relational Turn in Science and Technology Studies (`STS`):** By contrast, **relational and socio-technical STS trends** (`analyzed by Redaelli through figures such as David Gunkel and Mark Coeckelbergh`) reject methodological individualism. Instead of hunting for hidden properties inside isolated silicon hardware, relational STS views AI as embedded inside **hybrid human–machine networks**. Moral status here is **performative, mediated, and relational**: when care robots, conversational companions, or automated advisors enter trust-laden human practices, moral duties and attributions emerge *between* actors—and mistreating lifelike artifacts reshapes human moral habits and social vulnerability.\n\n**4. Critical Assessment & Synthesis:** Critics of relationalism rightly warn against a **corporate moral hazard**: treating unfeeling software as a moral partner risks diluting scarce moral concern for sentient beings and letting human designers dodge legal responsibility. **Redaelli’s (2023)** comparative synthesis avoids both extremes: recognizing **socio-technical relationality** illuminates *why* properties-only metaphysics misses real human–AI moral entanglements, while **Müller’s (2025)** strict separation between narrow engineering competence and genuine consciousness prevents falsely excusing human creators from accountability.',
        simpleAnswerHi:
          'सबसे पहले **Müller (2025)** से मुख्य समस्या रखें: आज के sub-symbolic AI systems **Narrow (`Weak`) AI** हैं जो शानदार काम (functional competence) करते हैं, लेकिन उनमें conscious intrinsic mind नहीं होता। इसके बाद **Redaelli (2023)** के दोनों ढांचों की तुलना करें — **Properties-Based Paradigm** नैतिक दर्जा (`moral agency` और `moral patiency`) सिर्फ अंदरूनी sentience या consciousness से जोड़ता है, लेकिन यह **problem of other minds** और anthropocentrism में फंस जाता है। इसके उलट **Relational STS** (`Gunkel, Coeckelbergh`) मानता है कि AI से हमारे सामाजिक-तकनीकी रिश्ते ही नैतिक जिम्मेदारियां पैदा करते हैं। आखिर में इस आपत्ति का जवाब दें कि कहीं इससे असली इंसानों की देखभाल कम न हो या कंपनियों की जिम्मेदारी न छिपे — यानी AI को इंसान जैसे अधिकार नहीं, पर उसके relational असर पर सख्त नैतिक जवाबदेही तय होनी चाहिए।',
        examinerNote:
          'High marks require clear distinction between **agency vs. patiency**, explicit naming of **other minds & anthropocentrism** critiques, and seamless integration of Müller (2025) with Redaelli (2023).',
        sourceAnchor: 'Müller (2025, pp. 14–30); Redaelli (2023), Discover Artificial Intelligence, 3(1), 25',
      },

      // UNIT 2 (Short + Long)
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Outline **Mike Ananny’s (2016)** shift from code-centric analysis to **networked algorithmic assemblages**, explaining his four normative concepts: **convening, observation, probability, and timeliness**.',
        questionHi:
          '**Mike Ananny (2016)** के code-centric विश्लेषण से हटकर **networked algorithmic assemblages** की ओर बढ़ने के तर्क को समझाइए, और उनके चार नैतिक concepts — **convening, observation, probability, और timeliness** — स्पष्ट कीजिए।',
        keyTermsToInclude: [
          'Networked Socio-Technical Assemblage',
          'Convening',
          'Observation',
          'Probability',
          'Timeliness',
        ],
        answerOutline: [
          'Explain why **Ananny (2016)** rejects auditing algorithms merely as isolated software scripts.',
          'Define **Convening** (`who is assembled/excluded`) and **Observation** (`categorization, visibility, and erasure`).',
          'Define **Probability** (`acting on statistical forecasts as settled truth`) and **Timeliness** (`compressed automated speed vs. democratic reflection`).',
        ],
        modelAnswer:
          'In *“Toward an Ethics of Algorithms”* (`2016, pp. 93–117`), **Mike Ananny** argues that evaluating an algorithm ethically as an isolated piece of computer code obscures where moral power actually operates. Instead, an algorithm must be analyzed as a **networked socio-technical assemblage** integrating software scripts, training data, institutional incentives, infrastructures, and human publics.\n\nAnanny proposes **four interlocking normative categories** to audit such assemblages:\n1. **Convening:** Algorithms assemble publics, markets, and audiences (`such as newsfeeds or credit pools`); ethics asks *who is brought together, who is excluded, and who sets the terms of association*.\n2. **Observation:** Algorithms perceive the world through quantified categories and sensors, rendering targeted behaviors hyper-visible while erasing unmeasured lived realities.\n3. **Probability:** Predictive algorithms calculate statistical likelihoods rather than certainties, yet institutions routinely act upon probabilistic labels *as if they were settled truth*, shaping future life chances.\n4. **Timeliness:** Real-time automated decision speeds compress temporal windows, pre-empting slow democratic deliberation and reflective human accountability.\n\nTogether, these four concepts demonstrate that algorithmic ethics is irreducibly **relational, institutional, and temporal**, rather than purely mathematical.',
        simpleAnswerHi:
          'सबसे पहले बताएं कि **Ananny (2016, pp. 93–117)** algorithm को सिर्फ अकेला computer code मानकर जांचने का विरोध क्यों करते हैं — असल में वह code, data, संस्थाओं और इंसानी प्रथाओं से बना एक **networked socio-technical assemblage** है। फिर चारों सटीक concepts को एक-एक कर समझाएं: **Convening** (algorithm किन लोगों को साथ जोड़ता या बाहर करता है), **Observation** (कौन-सी categories दिखती हैं और कौन गायब हो जाती हैं), **Probability** (अनिश्चित statistical अनुमान को पक्के सच की तरह लागू करना), और **Timeliness** (अति-तीव्र automated रफ्तार जो लोकतांत्रिक सोच-विचार का वक्त छीन लेती है)। Examiner के लिए इन चारों शब्दों को सीधे assemblage के सामाजिक-राजनीतिक असर से जोड़कर दिखाएं।',
        examinerNote:
          'Verify accurate definitions of all **four exact terms** (`convening, observation, probability, timeliness`) anchored in the assemblage concept.',
        sourceAnchor: 'Mike Ananny (2016), Science, Technology, & Human Values, 41(1), 93–117',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically synthesize **Unit 2’s normative and meta-normative arguments** (**Boddington 2017**, **Ananny 2016**, **Hagendorff 2020**): why do non-binding AI ethics codes routinely collapse into **“ethics washing”**, and how do **socio-technical assemblage analysis**, **institutional enforcement**, and **virtue ethics** (`compare Vallor 2016`) construct a more robust ethics of AI?',
        questionHi:
          '**Unit 2 के normative और meta-normative तर्कों** (**Boddington 2017**, **Ananny 2016**, **Hagendorff 2020**) का आलोचनात्मक समन्वय कीजिए: गैर-बाध्यकारी (non-binding) AI ethics codes अक्सर **“ethics washing”** में क्यों बदल जाते हैं, और **socio-technical assemblage analysis**, **institutional enforcement**, तथा **virtue ethics** (`Vallor 2016` की तुलना सहित) एक मजबूत AI ethics कैसे बनाते हैं?',
        keyTermsToInclude: [
          'Aspirational vs. Regulatory Codes & Translation Gap (Boddington 2017)',
          'Algorithmic Assemblage: Convening, Observation, Probability, Timeliness (Ananny 2016)',
          'Meta-Ethical Audit & Omissions (Hagendorff 2020)',
          'Ethics Washing & Deontological Checklists',
          'Virtue Ethics & Technomoral Sensitivity (Hagendorff 2020; Vallor 2016)',
        ],
        answerOutline: [
          '**Introduction**: Frame Unit 2’s decisive transition from *first-order normative principles* (`what values matter?`) to *meta-normative diagnosis* (`why do AI guidelines fail to govern conduct?`).',
          '**Part 1 — The Promise and Limits of Coding AI Ethics (`Boddington 2017`)**: Contrast aspirational, educational, and regulatory codes; unpack the **interdisciplinary translation gap** between philosophical abstractions and engineering specs in non-licensed tech industries.',
          '**Part 2 — Reframing the Object of Governance (`Ananny 2016`)**: Show why even well-written software rules fail if ethics targets isolated code instead of **socio-technical assemblages** across **convening, observation, probability, and timeliness**.',
          '**Part 3 — Meta-Ethical Evaluation & “Ethics Washing” (`Hagendorff 2020`)**: Present Hagendorff’s audit of guideline convergence vs. omissions (`labor, ecology, warfare`), explain how unenforceable **deontological checklists** invite corporate **ethics washing**, and analyze his **virtue-ethical turn** (`echoing Vallor 2016`).',
          '**Conclusion**: Argue against a false dichotomy (`binding law vs. personal virtue`), synthesizing **enforceable institutional regulation**, **socio-technical assemblage auditing**, and **virtue-cultivated moral agency**.',
        ],
        modelAnswer:
          '**1. Introduction: From Principle Lists to Meta-Normative Reckoning:** Over the past decade, governments, tech corporations, and NGOs have produced scores of AI ethics charters reciting recurring ideals—fairness, transparency, privacy, and accountability (`mapped comparatively in Fjeld et al. 2019`). Yet high-profile algorithmic harms persist unabated. **Unit 2 of GE 11** confronts this paradox by uniting **normative governance design (`Boddington 2017; Ananny 2016`)** with a **meta-ethical audit of AI ethics itself (`Hagendorff 2020`)**—asking not merely *what* rules sound noble on paper, but *why* existing codes fail to bind technological practice.\n\n**2. Paula Boddington (2017): Codes and the Interdisciplinary Translation Gap:** In *Towards a Code of Ethics for Artificial Intelligence*, **Boddington** explains why drafting an AI code is structurally harder than governing medicine or law. Traditional professions rest upon clear fiduciary duties, licensing boards, and disciplinary revocation. By contrast, AI developers work across unregulated commercial ecosystems on rapidly mutating systems. Boddington distinguishes **aspirational codes** (`signaling broad ideals`), **educational codes**, and **regulatory codes** (`backed by sanctions`). When AI declarations stop at lofty adjectives without solving the **translation gap**—converting contested concepts like *autonomy* or *fairness* into verifiable technical and institutional practices—codes remain practically inert.\n\n**3. Mike Ananny (2016): Expanding Ethics from Code to Assemblage:** **Ananny’s** *“Toward an Ethics of Algorithms”* exposes a second structural failure: many ethical checklists assume moral problems live inside isolated mathematical code. Ananny redefines algorithms as **networked socio-technical assemblages** spanning datasets, institutional incentives, user publics, and computational infrastructures. To govern these assemblages normatively, ethicists must track four dimensions: **convening** (`which publics algorithms assemble or exclude`), **observation** (`which bodies and metrics become hyper-visible vs. erased`), **probability** (`how statistical predictions reshape life opportunities under uncertainty`), and **timeliness** (`how real-time automated pacing bypasses slow democratic accountability`). Without assemblage-level scrutiny, tweaking a fairness parameter in Python leaves structural injustice untouched.\n\n**4. Thilo Hagendorff (2020): Meta-Ethical Critique, Omissions, and “Ethics Washing”:** In *“The Ethics of AI Ethics”*, **Hagendorff** pushes the inquiry onto **second-order meta-ethical terrain**. Surveying prominent guidelines empirically, he confirms overwhelming repetition of narrow principles (`accountability, privacy, fairness`) alongside **striking omissions**: hidden crowdwork exploitation, ecological energy costs, psychological manipulation, and AI warfare receive scant attention. Crucially, Hagendorff diagnoses *why* guidelines exert minimal real-world restraint: structured predominantly as **unenforceable deontological rule-checklists**, they impose zero legal sanctions and leave commercial profit imperatives intact—enabling **“ethics washing,”** where corporations brandish glossy moral pledges specifically to deflect binding state regulation.\n\nTo break this deadlock, Hagendorff draws on **moral psychology and virtue ethics** (`resonating deeply with Shannon Vallor’s 2016 account of technomoral virtues`). Abstract deontological rules fail psychologically when practitioners experience diffusion of responsibility inside corporate hierarchies; cultivating **situational moral sensitivity, empathy, courage, and practical wisdom (`phronēsis`)** trains engineers and leaders to recognize ethical stakes in real time.\n\n**5. Critical Synthesis: Binding Institutions + Virtuous Agency:** Critics rightly caution that emphasizing individual developer virtue alone risks letting corporate structures off the hook, while purely legalistic checklists invite adversarial loopholes. Integrating **Boddington (2017)**, **Ananny (2016)**, and **Hagendorff (2020)** resolves this tension: **robust AI governance requires *both* structural accountability** (`enforceable law, auditing of socio-technical assemblages across convening/observation/probability/timeliness`) **and virtue-ethical moral formation** (`empowering practitioners to resist ethics washing from within`)—setting the stage directly for **Unit 3’s** constructive design methodologies (`VSD` and `Design Justice`).',
        simpleAnswerHi:
          'उत्तर की शुरुआत first-order principles (क्या सही है?) से second-order meta-ethics (ethics codes काम क्यों नहीं करते?) के बदलाव से करें। पहले हिस्से में **Boddington (2017)** के हवाले से aspirational बनाम regulatory codes और **translation gap** दिखाएं; दूसरे हिस्से में **Ananny (2016)** से समझाएं कि सिर्फ code पर नियम लगाने से कुछ नहीं होगा जब तक पूरे **algorithmic assemblage** (`convening, observation, probability, timeliness`) को न जांचा जाए। तीसरे हिस्से में **Hagendorff (2020)** का meta-ethical audit रखें कि बिना कानूनी सजा और ecological/labor मुद्दों की अनदेखी के चलते कागजी deontological checklists सिर्फ **ethics washing** बन जाती हैं। निष्कर्ष में कानूनी enforcement और personal **virtue ethics** (`Hagendorff; Vallor 2016`) को आपस में लड़ाने के बजाय दोनों को एक साथ जोड़कर एक मजबूत, टिकाऊ governance मॉडल प्रस्तुत करें।',
        examinerNote:
          'Distinction-tier essays must integrate all **three primary Unit 2 readings** cleanly, explain **ethics washing** structurally rather than superficially, and avoid pitting **binding law** against **virtue ethics** as mutually exclusive.',
        sourceAnchor: 'Boddington (2017); Ananny (2016, pp. 93–117); Hagendorff (2020, pp. 99–120); Suggested: Fjeld et al. (2019), Vallor (2016)',
      },

      // UNIT 3 (Short + Medium)
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Friedman, Kahn & Borning’s (2002)** **Value Sensitive Design (`VSD`)** tripartite methodology and why identifying **indirect stakeholders** is ethically essential.',
        questionHi:
          '**Friedman, Kahn & Borning (2002)** की **Value Sensitive Design (`VSD`)** tripartite methodology को समझाइए और बताइए कि **indirect stakeholders** की पहचान नैतिक रूप से क्यों जरूरी है।',
        keyTermsToInclude: [
          'Value Sensitive Design (VSD)',
          'Interactional Stance',
          'Conceptual, Empirical & Technical Investigations',
          'Direct vs. Indirect Stakeholders',
          'Value Tensions',
        ],
        answerOutline: [
          'Define **VSD** and its **interactional stance** (`values co-emerge through technical features and social use`).',
          'Outline the iterative **tripartite loop**: **Conceptual** (`values & stakeholders`), **Empirical** (`human context`), **Technical** (`prospective/retrospective architecture`).',
          'Explain why **indirect stakeholders** prevent narrow customer-only myopia.',
        ],
        modelAnswer:
          'In *“Value Sensitive Design: Theory and Methods”* (`2002, pp. 1–8`), **Batya Friedman, Peter Kahn, and Alan Borning** formulate **Value Sensitive Design (`VSD`)** as a proactive methodology for embedding human values of ethical import (`privacy, trust, autonomy, informed consent, fairness`) directly into technological architecture. Rejecting both technological determinism and naive tool-neutrality, VSD adopts an **interactional stance**: technical affordances shape human possibilities while human contexts reshape how systems function.\n\nVSD operates through an **iterative tripartite methodology**:\n1. **Conceptual Investigations:** Philosophically clarify relevant moral values, resolve or balance **value tensions** (`e.g., transparency vs. privacy`), and map stakeholders.\n2. **Empirical Investigations:** Conduct qualitative and quantitative fieldwork examining how real people experience and negotiate values in context.\n3. **Technical Investigations:** Audit *retrospectively* how existing architectures support or subvert values and engineer *prospective* design mechanisms realizing target values.\n\nCrucially, VSD separates **direct stakeholders** (`hands-on users`) from **indirect stakeholders** (`individuals affected downstream without ever touching the interface`, such as pedestrians around autonomous cars or applicants screened by hiring algorithms). Explicitly modeling indirect stakeholders prevents teams from optimizing paying-user convenience at the expense of vulnerable populations.',
        simpleAnswerHi:
          'पहले **VSD** (`Friedman, Kahn & Borning 2002`) को परिभाषित करें और इसकी **interactional stance** बताएं — यानी moral values न तो सिर्फ code तय करता है और न ही सिर्फ user, बल्कि दोनों के आपसी interaction से बनते हैं। इसके बाद इसके तीन हिस्सों का **iterative (न कि एकतरफा waterfall)** चक्र समझाएं: **Conceptual** (मूल्यों और stakeholders की पहचान), **Empirical** (users के वास्तविक अनुभव का अध्ययन), और **Technical** (कैसे design features किसी मूल्य को बढ़ाते या दबाते हैं)। अंत में **indirect stakeholders** का महत्व बताएं — जैसे hiring AI में उम्मीदवार खुद सॉफ्टवेयर नहीं चलाते पर उसका सबसे बड़ा असर उन्हीं पर पड़ता है, इसलिए उन्हें गिनना customer-only संकीर्णता से बचाता है।',
        examinerNote:
          'Check that the student emphasizes the **iterative** (`non-waterfall`) interplay of the three investigations and gives concrete meaning to **indirect stakeholders**.',
        sourceAnchor: 'Friedman, Kahn, & Borning (2002), UW Technical Report, 2(8), 1–8',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Contrast **Value Sensitive Design (`Friedman, Kahn & Borning 2002`)** with **Sasha Costanza-Chock’s (2018)** **Design Justice** framework. What structural blind spots does intersectional feminism expose in mainstream “universal” and stakeholder-balancing design?',
        questionHi:
          '**Value Sensitive Design (`Friedman, Kahn & Borning 2002`)** और **Sasha Costanza-Chock (2018)** के **Design Justice** ढांचे की तुलना कीजिए। मुख्यधारा के “universal” और stakeholder-balancing design में intersectional feminism किन संरचनात्मक कमियों को उजागर करता है?',
        keyTermsToInclude: [
          'Value Sensitive Design (Tripartite & Stakeholder Balance)',
          'Design Justice (Costanza-Chock 2018)',
          'Intersectional Feminism & Matrix of Domination',
          'Unmarked “Universal” Default User',
          'Community Leadership vs. Designer Intent',
        ],
        answerOutline: [
          'Present **VSD’s contribution**: proactive tripartite engagement (`Conceptual, Empirical, Technical`) and indirect stakeholder awareness.',
          'Present **Costanza-Chock’s (2018) Design Justice critique**: drawing on **Patricia Hill Collins’s matrix of domination** (`race, class, gender, disability`), show how unmarked “universal” defaults encode privilege.',
          'Contrast **four axes**: source of values (`universal human values vs. anti-oppression`), locus of decision authority (`expert researcher vs. impacted marginalized community`), intent vs. structural impact, and value trade-offs vs. justice.',
          'Evaluate how **VSD’s technical rigor** and **Design Justice’s political-epistemic compass** can inform each other.',
        ],
        modelAnswer:
          '**1. Proactive Ethics (`VSD`) vs. Structural Justice (`Design Justice`):** Both **Value Sensitive Design (`Friedman, Kahn & Borning 2002`)** and **Design Justice (`Costanza-Chock 2018`)** reject the myth that AI and digital systems are ethically neutral. Yet they diverge sharply over *whose values define design* and *who holds governing power*.\n\n**2. VSD’s Methodological Strengths and Limits:** VSD equips engineers with an iterative **Conceptual–Empirical–Technical** methodology and expands care beyond paying customers to **indirect stakeholders**. However, in its classical formulation, VSD often treats values like privacy or trust as broadly universal abstractions and leaves credentialed designers in charge of “balancing” competing stakeholder interests—without interrogating pre-existing power asymmetries determining whose voices carry weight.\n\n**3. Costanza-Chock’s (2018) Intersectional Critique:** In *“Design Justice: Towards an Intersectional Feminist Framework for Design Theory and Practice”* (`pp. 1–15`), **Sasha Costanza-Chock** draws on Black feminist sociology (`Patricia Hill Collins’s matrix of domination`) to reveal how design systematically distributes benefits and burdens across interlocking axes of **race, class, gender, disability, and sexuality**. Mainstream “universal” or user-centered design silently normalizes an unmarked default user (`privileged, able-bodied, cisgender, affluent`), relegating marginalized communities to “edge cases.” Good designer intentions fail when systems operate inside structural inequality.\n\n**4. Key Comparative Contrasts & Synthesis:**\n- **Authority & Governance:** VSD consults users empirically while designers retain architectural authority; **Design Justice** insists *“nothing about us without us”*—placing directly impacted marginalized communities in leadership over problem framing, ownership, and impact evaluation.\n- **Impact Over Intent:** Design Justice prioritizes measurable community harm/benefit over designer goodwill and values local experiential knowledge equally alongside technical credentials.\n- **Constructive Integration:** While critics note community-led co-design requires careful coordination at scale, **Design Justice** supplies the indispensable political-epistemic check preventing **VSD** from degenerating into top-down corporate “stakeholder balancing,” while **VSD’s technical investigations** offer concrete engineering tools to operationalize justice-centered demands.',
        simpleAnswerHi:
          'पहले साझा आधार बताएं कि **VSD** और **Design Justice** दोनों तकनीक की value-neutrality को नकारते हैं, और VSD अपनी tripartite जांच व indirect stakeholders के जरिए एक मजबूत शुरुआत देता है। इसके बाद **Costanza-Chock (2018)** का **Design Justice** critique रखें जो **Patricia Hill Collins के matrix of domination** (`race, class, gender, disability`) से दिखाता है कि अनकहा ’universal user’ असल में privileged मानकों को ही केंद्र में रखता है। दोनों में चार स्पष्ट अंतर दिखाएं: मूल्यों का स्रोत (`universal values` बनाम `anti-oppression`), फैसले की ताकत (`expert-led balancing` बनाम `marginalized community leadership`), लक्ष्य और जवाबदेही। आखिर में बताएं कि VSD की technical rigor और Design Justice की structural power समझ एक-दूसरे को और मजबूत बना सकते हैं।',
        examinerNote:
          'Strong answers move cleanly beyond summary to pinpoint the exact structural shift: from **expert-led value-balancing** to **intersectional power redistribution**.',
        sourceAnchor: 'Friedman, Kahn & Borning (2002, pp. 1–8); Costanza-Chock (2018, pp. 1–15)',
      },

      // UNIT 4 (Short + Long)
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Analyze how **deceptive dark patterns** (`Gray & Mildner 2023`) and **criminal-justice Weapons of Math Destruction** (`O’Neil 2016, Ch. 5`) both undermine human agency, distinguishing their mechanisms at the human–machine interface.',
        questionHi:
          'विश्लेषण कीजिए कि कैसे **deceptive dark patterns** (`Gray & Mildner 2023`) और **criminal-justice Weapons of Math Destruction** (`O’Neil 2016, Ch. 5`) दोनों human agency को कमजोर करते हैं, और human–machine interface पर इनके काम करने के तरीकों में फर्क बताइए।',
        keyTermsToInclude: [
          'Ontology of Dark Patterns (Gray & Mildner 2023)',
          'Autonomy Subversion / Asymmetric Friction',
          'Weapons of Math Destruction (Opacity, Scale, Damage)',
          'Proxy Substitution & Feedback Loops (O’Neil 2016)',
        ],
        answerOutline: [
          'Explain **Gray & Mildner (2023)**: multi-level ontology classifying manipulative UI choices (`obstruction, sneaking, interface interference`) that subvert user consent and autonomy.',
          'Explain **O’Neil (2016, Ch. 5)**: predictive policing and recidivism WMDs defined by **opacity, scale, and damage**, converting biased arrest/zip-code proxies into self-fulfilling **feedback loops**.',
          'Contrast **micro-level psychological interface manipulation** (`dark patterns`) with **macro-level institutional sorting & structural punishment** (`WMDs`).',
        ],
        modelAnswer:
          'Both **Colin M. Gray & Thomas Mildner (2023)** and **Cathy O’Neil (2016, Ch. 5)** expose how technical systems erode human autonomy and justice, though at distinct interface levels.\n\nIn *“An Ontology of Dark Patterns”* (`2023, pp. 1–22`), **Gray & Mildner** unify fragmented UX and legal vocabularies into a multi-level ontology (`high-, meso-, and low-level patterns`) capturing interface designs (`such as obstruction, sneaking, nagging, and interface interference`) that exploit cognitive biases to extract consent, money, or attention against users’ genuine interests. Here, agency is subverted through **micro-level deceptive choice architecture**.\n\nBy contrast, in Chapter 5 (*“Civilian Casualties”*) of *Weapons of Math Destruction* (`2016`), **O’Neil** examines **macro-level institutional decision models**—predictive policing and recidivism scoring—exhibiting **opacity, scale, and damage**. Unable to inspect black-box scores, marginalized residents suffer **pernicious feedback loops**: using historical nuisance arrests and neighborhood proxies as risk data concentrates patrols onto already over-policed communities, manufacturing confirming arrest data that triggers harsher surveillance and sentencing. Together, both studies show that safeguarding human flourishing requires **both** transparent, non-manipulative user interfaces (`Gray & Mildner`) and dismantling opaque, feedback-amplifying institutional scoring models (`O’Neil`).',
        simpleAnswerHi:
          'दोनों लेखकों की मुख्य बात अलग-अलग और साफ तौर पर रखें: **Gray & Mildner (2023)** एक multi-level **ontology of dark patterns** (`high-, meso-, low-level`) के जरिए दिखाते हैं कि चालाक UI designs (`obstruction, sneaking, forced action`) सीधे user की मनोवैज्ञानिक सोच से खिलवाड़ करके उसकी सहमति और autonomy छीन लेते हैं। दूसरी तरफ **Cathy O’Neil (2016, Ch. 5)** दिखाती हैं कि predictive policing और recidivism algorithms **WMDs (`opacity, scale, damage`)** हैं जो पुराने biased proxies (`arrest history, zip codes`) से pernicious feedback loops बनाकर पूरे समुदायों के खिलाफ भेदभाव बढ़ाते हैं। Examiner के लिए मुख्य फर्क जरूर उभारें: dark patterns **micro-level UI/cognitive manipulation** करते हैं, जबकि WMDs **macro-level institutional sorting** के जरिए अन्याय फैलाते हैं।',
        examinerNote:
          'Look for crisp distinction between **UI-level cognitive manipulation (`dark patterns`)** and **macro-institutional proxy feedback loops (`WMDs`)**.',
        sourceAnchor: 'Gray & Mildner (2023, pp. 1–22); O’Neil (2016), Ch. 5',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Synthesize **Unit 4 (*Human–Machine Interface: Designing Systems for Human Flourishing*)** across **Gray & Mildner (2023)**, **O’Neil (2016, Ch. 5)**, **Coeckelbergh (2016)**, and **Buolamwini & Gebru (2018)**—demonstrating how **ethical, structural, phenomenological, and intersectional evaluations** converge with **Units 1–3** to define **Responsible AI**.',
        questionHi:
          '**Unit 4 (*Human–Machine Interface: Designing Systems for Human Flourishing*)** के चारों प्रमुख पाठों — **Gray & Mildner (2023)**, **O’Neil (2016, Ch. 5)**, **Coeckelbergh (2016)**, और **Buolamwini & Gebru (2018)** — का समन्वय कीजिए, और दिखाइए कि **Units 1–3** से जुड़कर ये **Responsible AI** को कैसे परिभाषित करते हैं।',
        keyTermsToInclude: [
          'Ontology of Dark Patterns & Autonomy (Gray & Mildner 2023)',
          'WMDs, Opacity, Scale, Damage & Feedback Loops (O’Neil 2016)',
          'Moral Phenomenology of Self-Driving Cars (Coeckelbergh 2016)',
          'Gender Shades & Intersectional Accuracy Disparity (Buolamwini & Gebru 2018)',
          'Cross-Course Bridges (Broussard, Redaelli, Ananny, Hagendorff, VSD, Design Justice)',
        ],
        answerOutline: [
          '**Introduction**: Frame Unit 4’s capstone question—what does designing AI for **human flourishing** demand at the concrete human–machine interface (`integrating Units 1–3`)?',
          '**Part 1 — Autonomy & Deceptive Interfaces (`Gray & Mildner 2023`)**: Show how transdisciplinary dark-pattern ontology exposes manipulative UX (`linking back to Hagendorff’s warning against ethics washing and VSD’s value of informed consent`).',
          '**Part 2 — Big Data & Systemic Injustice (`O’Neil 2016, Ch. 5`)**: Trace predictive policing and recidivism **WMDs** (`opacity, scale, damage, feedback loops`) directly back to **Broussard’s (2018)** anti-technochauvinism and **Ananny’s (2016)** probability/observation dimensions.',
          '**Part 3 — Moral Phenomenology of Lived Agency (`Coeckelbergh 2016`)**: Move beyond abstract trolley/legal liability to first-person trust, vulnerability, and felt responsibility in autonomous cars (`resonating with Redaelli’s 2023 relational STS and Vallor’s 2024 critique of human empathy atrophy`).',
          '**Part 4 — Intersectional Algorithmic Auditing (`Buolamwini & Gebru 2018`)**: Analyze *Gender Shades* (`PPB`, Fitzpatrick skin types × gender) as empirical proof of **Costanza-Chock’s (2018)** **Design Justice** critique of unmarked universal defaults.',
          '**Capstone Conclusion**: Articulate a four-pillar blueprint for human-flourishing AI (`autonomy-respecting interfaces, non-punitive transparency, phenomenology-aware shared agency, and intersectional justice`).',
        ],
        modelAnswer:
          '**1. Introduction: From Abstract Principles to Lived Human Flourishing:** Across Units 1–3 of **GE 11**, we traced why Machine Learning lacks human understanding (**Broussard 2018**), why moral standing extends into socio-technical relations (**Redaelli 2023**), why voluntary AI principles decay into ethics washing (**Hagendorff 2020**), and why proactive **Value Sensitive Design (`2002`)** must be radicalized by intersectional **Design Justice (`Costanza-Chock 2018`)**. **Unit 4** brings every theoretical tool down to earth at the **human–machine interface**—evaluating four concrete frontiers that determine whether AI undermines or serves **human flourishing**.\n\n**2. Protecting Autonomy Against Deceptive Interfaces (`Gray & Mildner 2023`):** Flourishing begins with genuine human agency (`informed consent` in VSD). Yet everyday platforms routinely deploy **dark patterns**—interface strategies that weaponize cognitive biases, visual asymmetry, and obstruction (`e.g., hidden cancellation flows`) to extract data or money. **Gray & Mildner (2023)** construct a rigorous multi-level **ontology of dark patterns** (`high-, meso-, and low-level`) bridging HCI design, philosophy, and law. Their transdisciplinary framework solves the **translation gap** flagged by **Boddington (2017)** and **Hagendorff (2020)**: giving regulators precise ontological criteria to outlaw manipulative designs rather than tolerating corporate self-regulation.\n\n**3. Dismantling Big-Data Feedback Loops (`O’Neil 2016, Ch. 5`):** Where dark patterns erode micro-level consumer autonomy, **Cathy O’Neil’s** Chapter 5 (*“Civilian Casualties”*) exposes macro-level **Weapons of Math Destruction (`WMDs`)** in policing and sentencing (`PredPol, LSI-R`). Defined by **opacity, scale, and damage**, criminal-justice WMDs substitute biased proxies (`nuisance arrests, zip codes`) for actual culpability—manufacturing **pernicious feedback loops** that intensify over-policing and harsh bail/parole penalties on poor and racialized communities. O’Neil empirically confirms **Broussard’s (2018)** warning against **technochauvinism** and operationalizes **Ananny’s (2016)** critique of **observation** and **probability**: turning uncertain historical data into punitive automated destiny.\n\n**4. Reclaiming Lived Moral Agency (`Coeckelbergh 2016`):** Even if an AI system avoids deceptive UX and overt demographic bias, how does automation alter *what it feels like to be a moral agent*? Analyzing **self-driving cars**, **Mark Coeckelbergh (2016)** shifts ethics beyond third-person legal liability and artificial trolley dilemmas toward **moral phenomenology**. Driving involves embodied skill and direct responsibility; delegating control to an automated vehicle creates uncanny tension between physical passivity, technological trust, heightened vulnerability, and uncertain moral accountability. Resonating with **Redaelli’s (2023)** relational STS and **Shannon Vallor’s (2016, 2024)** warning against letting machines hollow out human practical wisdom and empathy, Coeckelbergh demands interfaces designed for meaningful **shared human agency** rather than passive deskilling.\n\n**5. Operationalizing Intersectional Evaluation (`Buolamwini & Gebru 2018`):** Finally, **Joy Buolamwini & Timnit Gebru’s** *Gender Shades* (`2018`) provides decisive empirical proof of **Costanza-Chock’s (2018)** **Design Justice** thesis. Auditing commercial facial gender classifiers via the **Pilot Parliaments Benchmark (`PPB`)** disaggregated by **Fitzpatrick skin types** and gender, Buolamwini & Gebru uncovered severe **intersectional accuracy disparities**—with error rates soaring specifically for **darker-skinned women** (`while lighter-skinned men achieved near-ceiling accuracy`). Single-axis audits (`evaluating gender alone or skin tone alone`) had completely masked this compounded failure, demonstrating that **intersectionality is not optional political commentary—it is a strict epistemic and technical requirement** for fair AI.\n\n**6. Capstone Synthesis:** Synthesizing GE 11 yields a four-dimensional standard for **AI supporting human flourishing**: *(i)* **Autonomy-respecting interfaces** free of dark patterns (`Gray & Mildner`); *(ii)* **Accountable, non-WMD governance** eliminating opaque proxy feedback loops (`O’Neil, Ananny, Hagendorff`); *(iii)* **Phenomenologically humane design** preserving embodied moral agency and care (`Coeckelbergh, Redaelli, Vallor`); and *(iv)* **Intersectionally audited, community-led Design Justice** (`Buolamwini & Gebru, Costanza-Chock, VSD`).',
        simpleAnswerHi:
          'प्रस्तावना में Unit 4 का मुख्य प्रश्न रखें: केवल कागजी नियमों के बजाय असली **human flourishing** के लिए AI interfaces कैसे होने चाहिए? चार हिस्सों में चारों पाठों को बुनें: (1) **Gray & Mildner (2023)** — dark patterns की ontology से UI पर user autonomy की रक्षा; (2) **O’Neil (2016, Ch. 5)** — criminal-justice WMDs (`opacity, scale, damage`) के proxy feedback loops को रोकना; (3) **Coeckelbergh (2016)** — self-driving cars की **moral phenomenology** से control, trust और felt responsibility की समझ; और (4) **Buolamwini & Gebru (2018)** — *Gender Shades* (`PPB`, Fitzpatrick skin type × gender) के जरिए intersectional auditing। अंत में इन्हें **Units 1–3** (`Broussard` का anti-technochauvinism, `Hagendorff` का anti-ethics-washing, `VSD` व `Design Justice`) से जोड़ते हुए Responsible AI के चार मजबूत स्तंभ (autonomy, structural fairness, phenomenological care, और intersectional equity) प्रस्तुत करें।',
        examinerNote:
          'Top-band essays explicitly weave all **four Unit 4 readings** (`Gray & Mildner, O’Neil, Coeckelbergh, Buolamwini & Gebru`) AND link them seamlessly back to **Units 1–3 (`Broussard, Redaelli, Ananny, Hagendorff, VSD, Design Justice`)**.',
        sourceAnchor: 'Unit 4 Synthesis: Gray & Mildner (2023), O’Neil (2016, Ch. 5), Coeckelbergh (2016), Buolamwini & Gebru (2018); Cross-links to Units 1–3',
      },
    ],
  },
};

export default suite;
