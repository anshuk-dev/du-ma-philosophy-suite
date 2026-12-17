import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem3_dse_44',
  code: 'DSE 44',
  semester: 3,
  title: 'Technology and Ethics',
  guideWords: 'RISK — CRITICAL THEORY — DEMOCRATIZATION',
  orientation: {
    simpleOverview:
      'Every time you unlock a smartphone, scroll a recommendation feed, or hear about gene editing and AI, you are stepping inside deep ethical choices built right into modern machines. This course asks whether technology is just a neutral tool—like a hammer that can build a house or break a window—or whether designs themselves quietly steer our values, freedom, and power. First, we look at how everyday artifacts carry hidden values and how society plans for risky breakthroughs. Second, critical thinkers reveal how surveillance capitalism and state power shape technology. Third, we examine concrete dilemmas in AI, data ethics, biotechnology, and nanotechnology. Finally, we ask how ordinary citizens—not just engineers and CEOs—can help decide our technological future.',
    simpleOverviewHi:
      'हर बार जब आप स्मार्टफोन अनलॉक करते हैं, recommendation feed स्क्रॉल करते हैं, या gene editing और AI के बारे में सुनते हैं, तो आप आधुनिक मशीनों के भीतर रचे-बसे गहरे नैतिक फैसलों के बीच कदम रख रहे होते हैं। यह course पूछता है कि क्या technology सिर्फ एक तटस्थ औजार (neutral tool) है—जैसे एक हथौड़ा जिससे घर भी बन सकता है और खिड़की भी टूट सकती है—या खुद मशीनों के design हमारे मूल्यों, आजादी और सत्ता को चुपचाप मोड़ते हैं। सबसे पहले हम देखते हैं कि रोजमर्रा की चीज़ें अपने अंदर छिपे मूल्य कैसे लिए होती हैं और समाज जोखिम भरी नई खोजों के लिए योजना कैसे बनाता है। दूसरे, critical thinkers दिखाते हैं कि surveillance capitalism और राज्य की सत्ता technology को कैसे आकार देती है। तीसरे, हम AI, data ethics, biotechnology और nanotechnology की ठोस उलझनों को परखते हैं। अंत में, हम पूछते हैं कि सिर्फ इंजीनियरों और CEOs के बजाय आम नागरिक हमारे तकनीकी भविष्य को तय करने में कैसे शामिल हो सकते हैं।',
    whatIsIt:
      '**Technology and Ethics (`DU DSE 44`, CBCS `PHIL 434`, 4 Credits)** investigates the philosophical, political, and moral transformations triggered by contemporary technological systems—specifically **Information Technology & Artificial Intelligence**, **Biotechnology**, and **Nanotechnology**. Rather than treating tools as morally neutral hardware or succumbing to fatalistic **technological determinism**, DSE 44 examines how values get built into technical designs, how state power and **surveillance capitalism** govern innovation, what novel moral frameworks are required for emerging NBIC domains, and how ordinary citizens can **democratize** technological evaluation.',
    whyItMatters:
      'Every smartphone platform, predictive algorithm, gene-edited crop, and nanoscale sensor reorganizes human dignity, agency, and justice before public law catches up. *(1)* How do engineers and societies navigate **internal vs. external ethics** (`Mitcham & Waelbers 2012`) while making high-stakes policy **“in the dark”** under rapid technological revolutions (`Nick Bostrom 2007`)? *(2)* Why do critical theorists reject both naive neutralism and passive pessimism (`Andrew Feenberg 2005`), expose modern science as a violent **“reason of state”** (`Ashis Nandy 1988`), and diagnose **Shoshana Zuboff’s (2015) “Big Other”** in **surveillance capitalism**? *(3)* What new moral ontologies and safeguards do **Luciano Floridi (2013)**, **Bostrom & Yudkowsky (2018)**, **Paul B. Thompson (2020)**, and **Allhoff et al. (2008)** propose for information, AI, gene editing, and nanotechnology? *(4)* Finally, how can **subversive rationalization** (`Feenberg 1999`) and **participatory public evaluation** (`Nicanor Ursua 2005`) reclaim technology for human flourishing?',
    unitArc:
      '**Unit 1 (*Technology, Society and Ethics*)** lays the normative and epistemic foundations: **Mitcham & Waelbers (2012, pp. 367–383)** map the technology–society interface against instrumental neutrality and determinism, while **Bostrom (2007, pp. 129–152)** frames ethical policy under radical uncertainty and catastrophic risk. **Unit 2 (*Critical Perspectives in the Philosophy of Technology*)** unmasks power embedded inside technical systems via **Feenberg’s (2005, pp. 31–46)** critical theory and **technical code**, **Nandy’s (1988, pp. 69–83)** postcolonial critique of statist technocracy, and **Zuboff’s (2015, pp. 75–89)** anatomy of **Big Other** and **behavioral surplus**. **Unit 3 (*Technology and Ethics*)** descends into three frontier domains: **Floridi’s (2013, pp. 86–99) ontocentric Information Ethics** and **Bostrom & Yudkowsky’s (2018, pp. 57–69)** two-horizon AI ethics; **Thompson’s (2020, pp. 340–370)** ethics of CRISPR gene editing, synthetic biology, and agrifood sovereignty; and **Allhoff, Lin, Moor & Weckert’s (2008, pp. 1–17)** **Nanoethics**. **Unit 4 (*Democratization and Public Evaluation of Technology*)** delivers the constructive democratic turn through **Feenberg’s (1999, pp. 139–158)** **subversive rationalization** and **Ursua’s (2005, pp. 16–35)** **public evaluation of science and technology**.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Foundational Distinctions: Neutrality, Determinism & Applied Domains',
        competency:
          'Refute **instrumental neutrality** and **technological determinism** (`Mitcham & Waelbers 2012`), distinguish **internal vs. external engineering ethics**, and define core terms across Unit 3 (`infosphere, inforg, gene editing, nanoscale`).',
        diagnosticCheck:
          'Why does **Mitcham & Waelbers (2012)** argue that the slogan “guns or algorithms don’t act—only people do” fails to capture how artifacts shape moral choices?',
      },
      {
        tier: 'Intermediate',
        focus: 'Risk Policy, Critical Theory & Domain-Specific Frameworks',
        competency:
          'Explain **Bostrom’s (2007)** “ethics and policy in the dark,” contrast **instrumental, substantive, and critical theories** (`Feenberg 2005`), map **Floridi’s (2013)** shift from anthropocentrism/biocentrism to **ontocentrism**, and explain **Bostrom & Yudkowsky’s (2018)** transparency and value-alignment imperatives.',
        diagnosticCheck:
          'How does **Feenberg’s (2005)** concept of **technical code** avoid both naive optimism (`instrumentalism`) and hopeless fatalism (`substantivism`)?',
      },
      {
        tier: 'Advanced',
        focus: 'Postcolonial Critique, Surveillance Extraction & Emerging Bio/Nano Dilemmas',
        competency:
          'Analyze **Ashis Nandy’s (1988)** thesis on **science as a reason of state**, distinguish **Zuboff’s (2015) Big Other** from Bentham’s Panopticon, evaluate **Thompson’s (2020)** **product vs. process** and food-sovereignty debates in CRISPR/synthetic biology, and synthesize **Allhoff et al.’s (2008)** nanoethics concerns.',
        diagnosticCheck:
          'Why does **Zuboff (2015)** insist that **Big Other** operates through *automated marketized modification* rather than the coercive fear of **Big Brother** or the **Panopticon**?',
      },
      {
        tier: 'Expert',
        focus: 'Subversive Rationalization, Participatory Assessment & Cross-Unit Synthesis',
        competency:
          'Reconstruct **Feenberg’s (1999) subversive rationalization** and **technical micropolitics**, synthesize **Ursua’s (2005)** **Participatory Technology Assessment (`PTA`)** against pure expert gatekeeping, and unify risk governance, critical theory, and democratic legitimacy across AI, biotech, and nanotech.',
        diagnosticCheck:
          'How do **Feenberg’s (1999) subversive rationalization** and **Ursua’s (2005) public evaluation** jointly resolve the tension between **Bostrom’s (2007) existential-risk expertise** and **Nandy’s (1988) critique of statist technocracy**?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: TECHNOLOGY, SOCIETY AND ETHICS
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Technology, Society and Ethics',
      whatThisUnitCovers:
        'Establishes the conceptual foundation of technology and ethics: the **interface of technology and society** (`Carl Mitcham & Katinka Waelbers 2012`, pp. 367–383, examining internal vs. external ethics, technological determinism, and value-laden artifacts) and **technological revolutions** (`Nick Bostrom 2007`, pp. 129–152, analyzing radical epistemic uncertainty, catastrophic/existential risk, and differential technological development “in the dark”).',
      simpleIntro:
        'We often hear that "technology isn’t good or bad—it’s all in how you use it." But think about a park bench with metal dividers built so unhoused people cannot lie down, or a social media app engineered to keep you scrolling past midnight. Clearly, design itself carries choices! In this unit, Carl Mitcham and Katinka Waelbers show how built objects quietly nudge human behavior and how engineers share moral responsibility with society. Then Nick Bostrom asks a pressing puzzle: when powerful new inventions arrive fast, should we hit the brakes out of caution, or race ahead to solve urgent problems?',
      simpleIntroHi:
        'हम अक्सर सुनते हैं कि ’technology अच्छी या बुरी नहीं होती—सब इस पर निर्भर है कि आप उसका इस्तेमाल कैसे करते हैं।’ लेकिन एक ऐसी पार्क बेंच के बारे में सोचिए जिसमें बीच में लोहे की छड़ें लगी हों ताकि बेघर लोग उस पर लेट न सकें, या एक ऐसा सोशल मीडिया ऐप जिसे आपको आधी रात के बाद भी स्क्रॉल कराते रहने के लिए गढ़ा गया हो। साफ है कि खुद design में फैसले छिपे होते हैं! इस unit में Carl Mitcham और Katinka Waelbers दिखाते हैं कि बनाई गई चीज़ें चुपचाप मानवीय व्यवहार को कैसे मोड़ती हैं और इंजीनियर समाज के साथ नैतिक जिम्मेदारी कैसे साझा करते हैं। फिर Nick Bostrom एक जरूरी पहेली रखते हैं: जब ताकतवर नई खोजें तेजी से आती हैं, तो क्या हमें डरकर ब्रेक लगा देना चाहिए, या जरूरी समस्याएँ सुलझाने के लिए आँख मूँदकर आगे दौड़ना चाहिए?',
      readingGuides: [
        {
          citation: 'Bostrom (2007) & Mitcham & Waelbers (2012) — Value-Laden Artifacts and Policy in the Dark',
          simpleTakeaway:
            'Mitcham and Waelbers remind us that technologies aren’t blank slates—a seatbelt reminder or a privacy-free app pushes users in certain moral directions. Bostrom adds that when judging radical new tech like advanced biotech or AI, waiting blindly until harm happens is reckless, yet banning everything out of fear blocks cures—so we should deliberately steer innovation toward safety first.',
          deepInsight:
            'These readings dismantle the neutrality thesis of technology. Mitcham and Waelbers differentiate internal engineering ethics (professional competence and safety) from external societal evaluation of value-laden artifacts. Bostrom addresses decision-making under radical uncertainty, replacing rigid precautionary-versus-proactionary binaries with differential technological development: prioritizing protective, risk-reducing technologies over hazardous breakthroughs before irreversible catastrophes occur.',
          simpleTakeawayHi:
            'Mitcham और Waelbers याद दिलाते हैं कि technologies कोई कोरे कागज नहीं हैं—सीटबेल्ट का अलार्म या प्राइवेसी-रहित ऐप उपयोगकर्ता को किसी खास नैतिक दिशा में धकेलता है। Bostrom जोड़ते हैं कि AI या उन्नत बायोटेक जैसी बड़ी नई तकनीक को आंकते समय नुकसान होने का इंतजार करना लापरवाही है, लेकिन डरकर सब कुछ रोक देना भी अच्छे इलाजों को बंद कर देता है—इसलिए हमें जानबूझकर खोज को पहले सुरक्षा की दिशा में मोड़ना चाहिए।',
          deepInsightHi:
            'ये पाठ technology की तटस्थता वाले सिद्धांत (neutrality thesis) को तोड़ते हैं। Mitcham और Waelbers इंजीनियरिंग की अंदरूनी नैतिकता (पेशेवर दक्षता और सुरक्षा) और मूल्य-आधारित उत्पादों के बाहरी सामाजिक मूल्यांकन के बीच फर्क करते हैं। Bostrom गहरी अनिश्चितता के बीच फैसले लेने के सवाल पर सख्त precautionary-versus-proactionary द्वैत की जगह **differential technological development** रखते हैं: अपरिवर्तनीय तबाही से पहले खतरनाक खोजों के मुकाबले सुरक्षा देने वाली तकनीकों को प्राथमिकता देना।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Mitcham & Waelbers (2012, pp. 367–383): Value-Laden Artifacts & Internal vs. External Ethics',
          tier: 'Basic',
          simpleBasicsHi:
            'अगर किसी शहर में पुल इतना नीचा बनाया जाए कि आम लोगों की बसें उसके नीचे से न गुजर सकें, या ऐप में ’autoplay’ डालकर लोगों की नींद चुराई जाए, तो इन मशीनों पर कोई नियम लिखा न होने पर भी वे अपना असर दिखाती हैं। **Carl Mitcham और Katinka Waelbers** (2012) समझाते हैं कि तकनीकी चीज़ें तटस्थ नहीं बल्कि **Value-Laden** होती हैं। इसलिए सिर्फ इंजीनियरों के काम की ईमानदारी (**Internal Ethics**) ही काफी नहीं, बल्कि समाज पर पड़ने वाले असर की जांच (**External Ethics**) भी जरूरी है।',
          simpleDeepHi:
            'Mitcham & Waelbers (2012, pp. 367–383) दिखाते हैं कि हर design में सुविधाएँ, सीमाएँ और प्राथमिकताएँ गढ़ी जाती हैं, लेकिन इसका मतलब यह भी नहीं कि तकनीक अपने आप समाज को चलाती है (**technological determinism**)। बल्कि समाज और तकनीक एक-दूसरे को प्रभावित करते हैं (**co-evolution**), इसलिए जिम्मेदार इंजीनियरिंग को सामाजिक लोकतांत्रिक संवाद से जुड़ना ही होगा।',
          layer1_whatIsIt:
            'In *“Technology and Ethics: Overview”* (`2012, pp. 367–383`), **Carl Mitcham and Katinka Waelbers** map how ethics engages technology on two distinct levels—**internal ethics** (professional duties of engineers and scientists regarding safety, honesty, and competence) and **external ethics** (broader social, political, and moral evaluation of what technologies do to human life and nature)—while dismantling two simplistic myths: **technological neutrality** (`“tools are purely neutral”`) and **technological determinism** (`“technology drives society autonomously along an unstoppable path”`).',
          layer2_whyItMattersAndAnalogy:
            'Consider an urban overpass built intentionally too low for public city buses to pass beneath, or a social-media feed designed with endless scroll and autoplay. Neither artifact carries a legal badge saying “exclude poor commuters” or “capture human attention,” yet their physical or digital geometry silently permits some actions and blocks others! **Mitcham & Waelbers (2012)** show why calling technology “merely neutral hardware” misses how **artifacts script human behavior and embody moral values**, and why **technological determinism** (`“you can’t stop progress”`) excuses civic irresponsibility.',
          layer3_deepMechanism:
            'Trace the four pillars of Mitcham & Waelbers’s (`2012, pp. 367–383`) framework:\n**(1) Beyond Instrumental Neutrality:** Technical artifacts are never passive means; every design choice embeds **affordances, constraints, safety margins, and distributional priorities** (`making technologies value-laden rather than value-free`).\n**(2) Refuting Technological Determinism:** While technological infrastructures exert momentum, their trajectories depend on **human funding, regulatory choices, cultural norms, and design alternatives**—society and technology **co-evolve**.\n**(3) Internal Ethics (`Micro-Ethics of Practice`):** Focuses on engineering codes, honest risk reporting, prevention of foreseeable harm, and professional whistleblowing inside laboratories and firms.\n**(4) External Ethics (`Macro-Ethics of Society`):** Questions *whether* a technology should be built at all, how benefits and hazards are distributed, and how innovation reshapes human dignity, work, and ecological flourishing.',
          layer4_dialecticalObjections:
            'Hard instrumentalists reply that a hammer can either build a clinic or shatter a skull, proving moral value resides solely in the *user’s intent*. **Mitcham & Waelbers (2012)** counter that while end-use matters, technologies are *systematically biased toward particular patterns of use* (`a nuclear power plant or automated surveillance grid requires centralized hierarchy and specific risk regimes regardless of any single user’s mood`).',
          layer5_expertFrontierAndTrap:
            '**Unit 1 Exam Trap (`Internal vs. External Ethics`):** Never equate “technology ethics” solely with **professional engineering codes** (`avoiding bridge collapses or falsifying lab data`). **Mitcham & Waelbers (2012)** insist internal professional ethics is necessary yet radically *insufficient* unless paired with **external societal ethics** questioning power, justice, and purpose!',
          primarySource: 'Carl Mitcham & Katinka Waelbers (2012), “Technology and Ethics: Overview”, pp. 367–383',
          recallAnchor: '**Mitcham & Waelbers (2012):** Artifacts are **value-laden**, not neutral; **co-evolution** refutes **technological determinism**; **internal engineering ethics** must pair with **external societal ethics**.',
        },
        {
          id: 'u1_c2',
          name: 'Nick Bostrom (2007, pp. 129–152): Ethics and Policy in the Dark',
          tier: 'Intermediate',
          simpleBasicsHi:
            'कल्पना कीजिए आप घने कोहरे में तेज रफ्तार ट्रेन चला रहे हैं और आगे कई पटरियाँ फूटती हैं—एक तरक्की के शहर की तरफ जाती है और दूसरी अनदेखी खाई की ओर। **Nick Bostrom** (2007) कहते हैं कि AI, बायो-टेक और नैनोटेक जैसी क्रांतिकारी तकनीकों के लिए नीति बनाना बिल्कुल ऐसा ही है—**Policy in the Dark**। हमारे पास पचास साल इंतजार करके पूरे सबूत इकट्ठा करने का वक्त नहीं होता, क्योंकि तब तक कोई बड़ा और न सुधर सकने वाला नुकसान (**catastrophic tail risk**) हो चुका हो सकता है।',
          simpleDeepHi:
            'Bostrom (2007, pp. 129–152) दिखाते हैं कि तकनीकी क्रांतियाँ सीधी रेखा में नहीं बल्कि अचानक बड़े उछाल (non-linear cascades और NBIC convergence) के साथ आती हैं। जब दांव इतना ऊँचा हो कि पूरी मानवता पर असर पड़ सके (asymmetric existential stakes), तो न तो आँख मूँदकर हर खोज को खुली छूट देना सही है और न ही पूरी तरह रुक जाना।',
          layer1_whatIsIt:
            'In *“Technological Revolutions: Ethics and Policy in the Dark”* (`2007, pp. 129–152`), philosopher **Nick Bostrom** analyzes the distinctive predicament of governing transformative technologies (`nanotechnology, biotechnology, advanced AI`) when society lacks reliable empirical foresight about their eventual capabilities, interactions, and catastrophic tail risks—forcing moral and policy decisions **“in the dark.”**',
          layer2_whyItMattersAndAnalogy:
            'Imagine steering a high-speed train through thick midnight fog toward branching tracks where one switch leads to a thriving city, another to a minor derailment, and a third to an unmapped cliff. Waiting for complete daylight (`“let’s gather 50 years of exact empirical proof first”`) fails because by the time the technology matures, lock-in or disaster has already occurred! **Bostrom (2007)** asks how rational ethics should steer transformative innovation when **high stakes (`including existential risk`) collide with deep epistemic uncertainty**.',
          layer3_deepMechanism:
            'Unpack Bostrom’s (`2007, pp. 129–152`) analytical architecture:\n**(1) Epistemic Opacity of Technological Revolutions:** Radical innovations trigger **non-linear cascades**—combining biological, informational, and nanoscale tools (`NBIC convergence`)—making naive linear extrapolation from past technologies unreliable.\n**(2) Asymmetric Risk Stakes (`Catastrophic & Existential Risk`):** Standard cost–benefit analysis balances ordinary marginal harms against gains; however, **existential risks** (`extinction or permanent irreversible curtailment of humanity’s potential`) possess asymmetric moral weight because no future recovery or compensation is possible.\n**(3) Critique of Naive Precautionary Paralysis vs. Blind Acceleration:** A blanket freeze (`extreme precaution`) forfeits immense humanitarian gains (`curing disease, eliminating scarcity`) and may leave humanity vulnerable to *other* unmitigated hazards; conversely, reckless *laissez-faire* acceleration ignores irreversible downside catastrophes.\n**(4) Policy Under Uncertainty:** Rather than binary “ban everything vs. build everything,” Bostrom advocates **targeted foresight, safety-first sequencing, and institutional adaptability**.',
          layer4_dialecticalObjections:
            'Critics of Bostrom’s long-termist risk framing (`echoed later by Unit 2 critical theorists and Unit 4 democrats`) warn that focusing heavily on speculative catastrophic scenarios empowers unaccountable **technocratic elites** to capture policy while neglecting immediate, visible injustices (`labor displacement, ecological degradation, corporate monopoly`). **Bostrom (2007)** maintains that low-probability, infinite-loss existential risks still demand rigorous ethical priority alongside ordinary justice—never instead of prudence.',
          layer5_expertFrontierAndTrap:
            '**Bostrom (2007) Precision Trap:** Do NOT misread **“Ethics and Policy in the Dark”** as advocating epistemic skepticism or technological prohibition! Bostrom explicitly rejects blanket Luddite bans; “in the dark” names the **condition of radical uncertainty** under which humanity must craft **nuanced, risk-sensitive sequencing policies**.',
          primarySource: 'Nick Bostrom (2007), “Technological Revolutions: Ethics and Policy in the Dark”, in Cameron & Mitchell (Eds.), NanoScale, pp. 129–152',
          recallAnchor: '**Bostrom (2007, pp. 129–152):** Governing transformative tech happens **“in the dark”** (`deep uncertainty + asymmetric existential stakes`), ruling out both blanket bans and reckless acceleration.',
        },
        {
          id: 'u1_c3',
          name: 'Differential Technological Development, Precautionary vs. Proactionary Stances (`Bostrom 2007`)',
          tier: 'Advanced',
          simpleBasicsHi:
            'मान लीजिए दो खोजें एक साथ आ रही हैं: एक से कोई भी घर बैठे खतरनाक वायरस बना सकता है, और दूसरी से तुरंत हर वायरस को रोकने वाली वैक्सीन और फिल्टर तैयार होते हैं। हम कौन सी चाहेंगे? **Bostrom** (2007) इसे **Differential Technological Development** कहते हैं: सारी वैज्ञानिक प्रगति पर एक साथ रोक लगाने के बजाय, हमें सुरक्षा और बचाव वाली तकनीकों को तेज करना चाहिए और खतरनाक dual-use क्षमताओं को तब तक धीमा रखना चाहिए जब तक सुरक्षा इंतजाम तैयार न हो जाएँ।',
          simpleDeepHi:
            'Bostrom (2007) और Mitcham & Waelbers (2012) तीन नीति-दृष्टिकोणों की तुलना करते हैं: सख्त **Precautionary Principle** (जो प्रगति रोक सकता है), अंधा **Proactionary** रवैया (जो बड़े जोखिम उठाता है), और दोनों से बेहतर **Differential Development**—जो रचनात्मक नवाचार के क्रम (sequencing) को समझदारी से सुरक्षा के पक्ष में मोड़ता है।',
          layer1_whatIsIt:
            'To govern technological revolutions without falling into either blanket bans or reckless gamble, **Nick Bostrom (2007, pp. 129–152)** introduces **differential technological development**: deliberately **accelerating protective, safety-enhancing, and resilience technologies** while **retarding or carefully sequencing hazardous dual-use capabilities** until adequate governance and defense mechanisms exist.',
          layer2_whyItMattersAndAnalogy:
            'Suppose two scientific breakthroughs stand on the horizon: one teaches anyone how to synthesize lethal novel pathogens in a garage, while the other creates rapid universal vaccine platforms and biosurveillance filters. Treating “science” as a single undifferentiated gas pedal—either flooring it everywhere (**naive proactionary**) or slamming the brakes everywhere (**rigid precautionary**)—is irrational! **Differential technological development** steers the *order of arrival*: build the shields and detection grids *before* mass-distributing the weapons.',
          layer3_deepMechanism:
            'Compare the three policy postures across **Bostrom (2007)** and **Mitcham & Waelbers (2012)**:\n**(1) Rigid Precautionary Principle:** Shifts the burden of proof onto innovators to prove zero catastrophic harm before deployment; protects against irreversible ruin yet risks stagnation or **opportunity-cost harms** (`delaying life-saving medicine`) when applied indiscriminately.\n**(2) Pure Proactionary Principle:** Champions bold experimentation, market speed, and post-hoc adaptation; excels at incremental progress yet fails catastrophically whenever an error is **irreversible or globally lethal** (`where trial-and-error means extinction on the first failure`).\n**(3) Differential Technological Development (`Bostrom 2007`):** Refuses to treat total speed as fixed—instead **reshaping the relative pace** of competing R&D tracks (`prioritizing AI safety, bio-defense, verification protocols, and institutional resilience ahead of dangerous offensive or autonomous deployment`).',
          layer4_dialecticalObjections:
            'Realist political economists object that global geopolitical rivalry (`US–China–corporate competition`) creates a **racing dynamic** where states refuse to slow dangerous technologies unilaterally for fear a rival finishes first! Bostrom acknowledges this **coordination failure**, arguing it proves why **international governance, shared safety standards, and cooperative verification** are central ethical imperatives rather than optional add-ons.',
          layer5_expertFrontierAndTrap:
            '**Critical Synthesis Trap (`Unit 1 → Unit 2`):** Notice how **Bostrom’s (2007)** *differential development* implicitly presupposes **Mitcham & Waelbers’s (2012)** anti-determinist premise: **technology’s direction is NOT fixed by nature**—societies *can* selectively fund, regulate, and redirect R&D trajectories! However, Unit 2 will ask: *who currently holds the steering wheel—citizens, the state, or surveillance corporations?*',
          primarySource: 'Nick Bostrom (2007), pp. 129–152; Carl Mitcham & Katinka Waelbers (2012), pp. 367–383',
          recallAnchor: '**Differential Technological Development (`Bostrom 2007`):** Slow hazardous dual-use deployment while accelerating safety/protective tech—rejecting both **naive precaution** and **blind proaction**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Mitcham & Waelbers’s Refutation of Instrumental Neutrality and Technological Determinism',
          proponent: 'Carl Mitcham & Katinka Waelbers (2012)',
          sourceWork: '“Technology and Ethics: Overview”, pp. 367–383',
          premises: [
            'P1 (Embedded Affordance): Every technical artifact or infrastructure encodes specific design choices—physical tolerances, user defaults, surveillance visibility, and risk thresholds—that systematically encourage certain actions and foreclose others.',
            'P2 (Social Shaping of R&D): Which technologies receive funding, legal permission, and infrastructural lock-in depends on human political, economic, and cultural decisions rather than an autonomous inner necessity of physics.',
            'P3 (Responsibility Condition): If artifacts actively structure moral action (`negating pure neutrality`) and society steers technological pathways (`negating pure determinism`), both engineers (`internal ethics`) and citizens/policymakers (`external ethics`) bear normative accountability.',
          ],
          bridgeRule:
            'From non-neutral design affordances and socially contingent R&D choices, both pure value-neutrality (`instrumentalism`) and fatalistic technological autonomy (`determinism`) fail jointly.',
          conclusion:
            'Therefore, technology and society co-evolve as a value-laden socio-technical field requiring integrated **internal engineering ethics** and **external social ethics**.',
          classicObjection:
            'Traditional engineers object that once a tool leaves the factory, only end-users possess free will, while market pressures force engineers to build whatever competitors build.',
          counterReply:
            'Mitcham & Waelbers reply that upstream design standards (`e.g., safety locks, privacy-by-design, non-proprietary interoperability`) reshape the moral choices available to millions of downstream users, making design choices irreducibly ethical.',
          simpleSummaryHi:
            'Carl Mitcham और Katinka Waelbers (2012) तर्क देते हैं कि कोई भी तकनीक पूरी तरह तटस्थ (neutral) नहीं होती क्योंकि उसकी बनावट में ही कुछ खास व्यवहारों को बढ़ावा देने या रोकने की क्षमता (**embedded affordance**) होती है, और कौन-सी तकनीक बनेगी यह भी इंसानी फंडिंग व कानूनों से तय होता है—जिससे **technological determinism** भी गलत साबित होता है। जब पारंपरिक इंजीनियर कहते हैं कि वे तो सिर्फ औजार बनाते हैं और भला-बुरा इस्तेमाल तो ग्राहक पर निर्भर है, तो Mitcham & Waelbers जवाब देते हैं कि डिजाइन के स्तर पर ही सुरक्षा या privacy-by-design जैसे मानक तय करके इंजीनियर समाज के नैतिक विकल्पों को सीधे आकार देते हैं।',
        },
        {
          id: 'u1_a2',
          title: 'Bostrom’s Argument for Differential Technological Development Under Epistemic Opacity',
          proponent: 'Nick Bostrom (2007)',
          sourceWork: '“Technological Revolutions: Ethics and Policy in the Dark”, pp. 129–152',
          premises: [
            'P1 (Radical Uncertainty): Before transformative technological revolutions (`nanotech, synthetic biology, advanced AI`) mature, policymakers operate “in the dark” regarding exact capabilities, emergent hazards, and dual-use cascades.',
            'P2 (Asymmetric Catastrophic Stakes): Some plausible technological failures carry irreversible catastrophic or existential losses (`where learning via post-hoc trial-and-error is impossible`), while blanket freezes inflict severe opportunity costs on human well-being.',
            'P3 (Track Selectivity): Society can selectively alter the *relative arrival order* of technological capabilities through targeted funding, oversight, and safety standards.',
          ],
          bridgeRule:
            'Under deep uncertainty combined with asymmetric irreversible downside and selective R&D steerability, neither blanket prohibition nor uniform acceleration maximizes ethical safety and human flourishing.',
          conclusion:
            'Therefore, rational technology ethics mandates **differential technological development**: accelerating defensive, diagnostic, and safety-enhancing technologies ahead of hazardous capabilities.',
          classicObjection:
            'Proactionary libertarians argue that slowing *any* research track weakens economic dynamism and deprives society of serendipitous safety breakthroughs.',
          counterReply:
            'Bostrom counters that differential development *actively accelerates* beneficial and protective innovation rather than halting science, focusing caution specifically on high-consequence, irreversible tail risks.',
          simpleSummaryHi:
            'Nick Bostrom (2007) तर्क देते हैं कि नैनो, बायोटेक या एडवांस AI जैसी क्रांतिकारी तकनीकों के शुरुआती दौर में हम गहरे अंधेरे (**policy in the dark**) में काम करते हैं, जहाँ कुछ गलतियों से ऐसा स्थायी विनाश (**existential risk**) हो सकता है जिससे सीखने का मौका ही न मिले—इसलिए न तो हर शोध पर रोक लगाना सही है और न ही अंधी रफ्तार, बल्कि हमें **differential technological development** अपनाकर सुरक्षा और बचाव वाली तकनीकों को खतरनाक तकनीकों से पहले आगे बढ़ाना चाहिए। जब समर्थक कहते हैं कि किसी भी शोध को धीमा करने से प्रगति रुकती है, तो Bostrom जवाब देते हैं कि यह विज्ञान को रोकने के बजाय सुरक्षात्मक नवाचार को तेज करने की रणनीति है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Technological Determinism',
          tradition: 'Philosophy of Technology (`Mitcham & Waelbers 2012`)',
          literalMeaning: 'Doctrine that technology independently determines social and moral history.',
          technicalMeaning: 'The thesis that technological innovation follows an autonomous, inevitable trajectory to which human culture and ethics must passively adapt—rejected in favor of socio-technical co-evolution.',
          simpleMeaningHi:
            '**Technological Determinism**: यह सिद्धांत कि तकनीक समाज और नैतिकता से स्वतंत्र होकर अपने ही रास्ते पर चलती है और इंसान को बस उसके हिसाब से ढलना पड़ता है—जिसे socio-technical co-evolution का विचार खारिज करता है।',
          contrastTerm: 'Social Construction / Co-Evolution of Technology',
          sourceAnchor: 'Mitcham & Waelbers (2012), pp. 367–383',
        },
        {
          term: 'Internal vs. External Ethics of Technology',
          tradition: 'Engineering & Applied Ethics (`Mitcham & Waelbers 2012`)',
          literalMeaning: 'Professional insider duties versus macro-societal moral evaluation.',
          technicalMeaning: 'Internal ethics governs engineering competence, safety, honesty, and whistleblowing; external ethics assesses justice, human dignity, environmental sustainability, and democratic legitimacy of technological systems.',
          simpleMeaningHi:
            '**Internal vs. External Ethics of Technology**: Internal ethics इंजीनियरों की पेशेवर जिम्मेदारी (सुरक्षा, ईमानदारी, whistleblowing) को देखती है, जबकि External ethics पूरे समाज में तकनीक के न्याय, गरिमा, पर्यावरण और लोकतांत्रिक असर का मूल्यांकन करती है।',
          contrastTerm: 'Pure Value-Neutral Instrumentalism',
          sourceAnchor: 'Mitcham & Waelbers (2012), pp. 367–383',
        },
        {
          term: 'Policy in the Dark & Existential Risk',
          tradition: 'Risk Ethics & Emerging Tech Policy (`Nick Bostrom 2007`)',
          literalMeaning: 'Decision-making without reliable empirical foresight against extinction-scale harms.',
          technicalMeaning: 'Governing transformative revolutions amid deep epistemic uncertainty where irreversible catastrophes threaten humanity’s survival or permanent flourishing.',
          simpleMeaningHi:
            '**Policy in the Dark & Existential Risk**: जब क्रांतिकारी तकनीकों के भविष्य का ठीक-ठीक अंदाजा न हो और उनकी किसी गलती से पूरी मानवता के नष्ट होने या स्थायी पतन (existential risk) का खतरा हो, तब अनिश्चितता के बीच नीति बनाना।',
          contrastTerm: 'Ordinary Incremental Risk Management',
          sourceAnchor: 'Nick Bostrom (2007), pp. 129–152',
        },
        {
          term: 'Differential Technological Development',
          tradition: 'Strategic Technology Governance (`Nick Bostrom 2007`)',
          literalMeaning: 'Unequal steering of different R&D tracks by risk profile.',
          technicalMeaning: 'Deliberately retarding hazardous dual-use applications while accelerating protective, safety, and governance technologies to optimize arrival sequencing.',
          simpleMeaningHi:
            '**Differential Technological Development**: शोध को पूरी तरह रोकने या आंख बंद करके तेज करने के बजाय खतरनाक तकनीकों की रफ्तार धीमी करके सुरक्षा, जांच और बचाव वाली तकनीकों को पहले आगे बढ़ाने की नीति।',
          contrastTerm: 'Blanket Precautionary Ban / Pure Proactionary Acceleration',
          sourceAnchor: 'Nick Bostrom (2007), pp. 129–152',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: CRITICAL PERSPECTIVES IN THE PHILOSOPHY OF TECHNOLOGY
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Critical Perspectives in the Philosophy of Technology',
      whatThisUnitCovers:
        'Interrogates technology through three major critical lenses: **Critical Theory of Technology** (`Andrew Feenberg 2005`, pp. 31–46 — instrumental vs. substantive vs. critical theory, technical code, primary/secondary instrumentalization, formal bias); **State and Science** (`Ashis Nandy 1988`, pp. 69–83 — postcolonial critique of modern science as a violent “reason of state”); and **Technology and Surveillance Capitalism** (`Shoshana Zuboff 2015`, pp. 75–89 — behavioral surplus, extraction/prediction imperative, and Big Other vs. Bentham’s Panopticon).',
      simpleIntro:
        'Have you ever noticed how quickly your phone shows ads for something you barely searched, or how big tech projects are sold as "inevitable progress" that ordinary citizens shouldn’t question? This unit looks behind the shiny surface of innovation to ask who holds power. Andrew Feenberg argues that machines reflect the priorities of whoever funded and designed them—not pure neutral science. Ashis Nandy shows how modern states sometimes use "scientific progress" to silence human suffering and local wisdom. Finally, Shoshana Zuboff explains surveillance capitalism: how tech companies harvest your everyday clicks and habits to predict and nudge your future behavior.',
      simpleIntroHi:
        'क्या आपने कभी ध्यान दिया है कि जिस चीज़ के बारे में आपने बस हल्की सी खोज की, तुरंत उसी के विज्ञापन फोन पर कैसे दिखने लगते हैं, या बड़ी टेक परियोजनाओं को ’अटल प्रगति’ बताकर आम लोगों को सवाल पूछने से कैसे रोका जाता है? यह unit चमकदार आविष्कारों के पीछे झाँककर पूछती है कि सत्ता किसके हाथ में है। Andrew Feenberg तर्क देते हैं कि मशीनें शुद्ध तटस्थ विज्ञान की नहीं, बल्कि उन लोगों की प्राथमिकताओं की झलक होती हैं जिन्होंने पैसा लगाया और design तय किया। Ashis Nandy दिखाते हैं कि आधुनिक राज्य कभी-कभी मानवीय दुख और स्थानीय ज्ञान को चुप कराने के लिए ’वैज्ञानिक प्रगति’ का सहारा कैसे लेते हैं। आखिर में, Shoshana Zuboff surveillance capitalism समझाती हैं: कैसे टेक कंपनियाँ आपके रोजमर्रा के क्लिक और आदतें इकट्ठा करके आपके भविष्य के व्यवहार का अंदाजा लगाती और उसे मोड़ती हैं।',
      readingGuides: [
        {
          citation: 'Feenberg (2005), Nandy (1988), & Zuboff (2015) — Critical Theory, State Power, and Surveillance Capitalism',
          simpleTakeaway:
            'Feenberg shows that technology looks neutral only because winners’ choices get baked into the hardware—like factory machines built to control workers rather than empower them. Nandy warns that governments can hide cruelty behind "expert science." Zuboff explains how "free" apps quietly collect your behavioral data—your clicks, moods, and locations—to sell predictions and subtly steer what you buy or vote.',
          deepInsight:
            'This unit exposes the politics embedded in technical rationality. Feenberg’s critical theory pairs primary and secondary instrumentalization with the "technical code," showing how social hegemony shapes design. Nandy offers a postcolonial critique of science as a modern "reason of state" legitimizing violence, while Zuboff diagnoses surveillance capitalism’s extraction of "behavioral surplus" under an asymmetric regime she calls Big Other.',
          simpleTakeawayHi:
            'Feenberg दिखाते हैं कि technology सिर्फ इसलिए तटस्थ लगती है क्योंकि जीतने वालों के फैसले मशीनों के अंदर पैक कर दिए जाते हैं—जैसे मजदूरों को काबू में रखने के लिए बनाई गई फैक्ट्री मशीनें। Nandy चेतावनी देते हैं कि सरकारें ’विशेषज्ञ विज्ञान’ के पीछे क्रूरता को छिपा सकती हैं। Zuboff समझाती हैं कि ’मुफ्त’ ऐप्स चुपचाप आपका behavioral data—आपके क्लिक, मूड और लोकेशन—इकट्ठा करके भविष्यवाणियाँ बेचते हैं और सूक्ष्म तरीके से मोड़ते हैं कि आप क्या खरीदें या किसे वोट दें।',
          deepInsightHi:
            'यह unit तकनीकी तार्किकता के भीतर छिपी राजनीति को उजागर करती है। Feenberg की critical theory primary और secondary instrumentalization को ’technical code’ से जोड़कर दिखाती है कि सामाजिक वर्चस्व design को कैसे आकार देता है। Nandy विज्ञान की आधुनिक ’reason of state’ के रूप में postcolonial आलोचना करते हैं जो हिंसा को वैध बनाती है, जबकि Zuboff एक असममित व्यवस्था—जिसे वे Big Other कहती हैं—के तहत ’behavioral surplus’ निकालने वाले surveillance capitalism की जांच करती हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Andrew Feenberg (2005, pp. 31–46): Critical Theory, Technical Code & Instrumentalization',
          tier: 'Intermediate',
          simpleBasicsHi:
            '19वीं सदी के कारखानों में करघे (looms) खास ऐसे बनाए गए थे कि बच्चों की छोटी उँगलियाँ उन्हें चला सकें और कुशल कारीगरों की जरूरत न रहे—बाहर से वह सिर्फ लकड़ी-लोहा लग सकता है, पर उसके design में मालिक का मुनाफा और नियंत्रण छिपा था। **Andrew Feenberg** (2005) की **Critical Theory of Technology** न तो इसे पूरी तरह तटस्थ औजार (Instrumentalism) मानती है और न ही इंसान के काबू से बाहर की कोई राक्षसी ताकत (Substantivism); बल्कि उनके मुताबिक हर मशीन में समाज की सत्ता एक **Technical Code** की तरह लिखी होती है, जिसे लोकतांत्रिक ढंग से बदला जा सकता है।',
          simpleDeepHi:
            'Feenberg (2005, pp. 31–46) चार वर्गों के नक्शे में दिखाते हैं कि तकनीक value-laden होते हुए भी इंसानी बदलाव के दायरे में है। वे **Primary Instrumentalization** (प्रकृति से कच्चा काम निकालना) और **Secondary Instrumentalization** (उसमें सामाजिक मूल्य, सुरक्षा और सौंदर्य जोड़ना) का फर्क समझाते हैं, और बताते हैं कि कैसे **Formal Bias** बिना कोई नियम तोड़े भी समाज के कुछ वर्गों के हक में काम करता है।',
          layer1_whatIsIt:
            'In *“Critical Theory of Technology: An Overview”* (`2005, pp. 31–46`), **Andrew Feenberg** positions **Critical Theory** against two dominant philosophies of technology: **Instrumentalism** (`technology is neutral and purely controlled by humans`) and **Substantivism** (`Heidegger/Ellul: technology is an autonomous, value-laden cultural system that inevitably dominates humans`). Feenberg argues technology is indeed **value-laden (`not neutral`)**, yet remains **socially contestable and redesignable (`not autonomous fate`)** through its **technical code** and **two-level instrumentalization**.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a 19th-century factory loom engineered specifically to require tiny agile fingers and simple repetitive obedience so owners could hire low-wage children rather than skilled guild weavers. To an **instrumentalist**, the loom is just neutral wood and iron; to a **substantivist**, *all* modern machinery inexorably enslaves humanity! **Feenberg (2005)** reveals a sharper truth: the social rule (`“displace skilled workers and maximize managerial control”`) was translated directly into gears and levers—what he calls the **technical code**! Change the social code (`say, toward worker safety and ergonomics`), and engineers can build a *genuinely different* machine.',
          layer3_deepMechanism:
            'Master Feenberg’s (`2005, pp. 31–46`) three interlocking concepts:\n**(1) Fourfold Matrix (`Neutral vs. Value-Laden` × `Autonomous vs. Human-Controlled`):** *Instrumentalism* = Neutral + Human-controlled; *Determinism* = Neutral + Autonomous; *Substantivism* = Value-laden + Autonomous; **Critical Theory** = **Value-laden + Humanly/Democratically contestable**.\n**(2) Instrumentalization Theory (`Two Levels`):** *Primary Instrumentalization* strips objects from natural context into controllable functional properties (`decontextualization, reduction, autonomization, positioning`); *Secondary Instrumentalization* re-integrates artifacts into lived social worlds via **ethical, aesthetic, and political meaning** (`systematization, mediation, vocation, initiative`).\n**(3) Technical Code & Formal Bias:** A **technical code** translates social values and power interests into technical specifications (`e.g., fuel-efficiency rules, accessibility ramps, factory ergonomics`). Unlike overt prejudice (**substantive bias**), **formal bias** occurs when seemingly impartial, rule-governed technical designs structurally privilege dominant groups (`e.g., standardizing doorways solely for average adult stature or algorithms for privileged users`).',
          layer4_dialecticalObjections:
            'Heideggerian substantivists object that *every* modern technological framing already reduces nature and human beings into manipulable “standing-reserve,” so tweaking technical codes merely polishes the cage. **Feenberg (2005)** counters that substantivism collapses into nostalgic despair by ignoring real historical victories (`environmental regulation, workplace safety laws, accessible interfaces, open-source communities`) where democratic struggles physically transformed technical architectures.',
          layer5_expertFrontierAndTrap:
            '**Feenberg Exam Trap (`Formal Bias ≠ Software Bug`):** In **Feenberg (2005)**, **formal bias** is NOT a sloppy calculation mistake—it is *mathematically and technically consistent efficiency built around a concealed hegemonic technical code*. Even a flawless, “fairly applied” technical standard embodies bias when its baseline design parameters reflect unequal social power!',
          primarySource: 'Andrew Feenberg (2005), “Critical Theory of Technology: An Overview”, Tailoring Biotechnologies, 1(1), pp. 31–46',
          recallAnchor: '**Feenberg (2005, pp. 31–46):** **Critical Theory** = technology is **value-laden yet democratically redesignable**; social power enters hardware via the **technical code** and **formal bias** (`primary + secondary instrumentalization`).',
        },
        {
          id: 'u2_c2',
          name: 'Ashis Nandy (1988, pp. 69–83): Science as a Reason of State & Postcolonial Critique',
          tier: 'Advanced',
          simpleBasicsHi:
            'पुराने जमाने में जब कोई राजा जमीन छीनता था, तो लोग सीधे उसके अन्याय और लालच पर सवाल उठा सकते थे। लेकिन जब आधुनिक राज्य किसी बड़े बाँध या परमाणु कार्यक्रम के लिए आदिवासियों की घाटी खाली कराता है, तो सवाल पूछने वालों को ’विकास और विज्ञान का विरोधी’ कहकर चुप करा दिया जाता है। **Ashis Nandy** (1988) इसी की पड़ताल करते हैं कि आधुनिक ’big science’ सत्ता के साथ मिलकर एक सवालों से परे **Reason of State** बन गया है।',
          simpleDeepHi:
            'Nandy (1988, pp. 69–83) इस postcolonial आलोचना में दिखाते हैं कि कैसे राज्य और आधुनिक विज्ञान की साझेदारी ज्ञान के दूसरे देसी और स्थानीय रूपों को दबाती है (**epistemic hegemony**) और ’प्रगति’ तथा ’विशेषज्ञता’ के नाम पर होने वाली हिंसा को साफ-सुथरा और जरूरी साबित करने का वैध कारण बन जाती है।',
          layer1_whatIsIt:
            'In *“Science as a Reason of State”* (in *Science, Hegemony and Violence*, `1988, pp. 69–83`), Indian political psychologist and cultural critic **Ashis Nandy** examines how modern Western science forged an intimate alliance with the modern **nation-state**: claiming a monopoly on truth and progress, statist “big science” operates as an unquestionable **reason of state (`raison d’État`)** that legitimizes authoritarian development, displaces indigenous knowledge systems, and sanitizes structural violence against marginalized citizens.',
          layer2_whyItMattersAndAnalogy:
            'When a medieval king confiscated peasants’ land, citizens argued directly about justice, greed, or tyranny. When a modern postcolonial state floods tribal valleys for a mega-dam or imposes nuclear and biomedical programs without consent, dissenters are dismissed not as political opponents, but as **“anti-scientific, irrational primitives blocking national progress”**! **Nandy (1988)** exposes how pairing modern laboratory authority with sovereign state power turns political violence into supposedly neutral “scientific necessity.”',
          layer3_deepMechanism:
            'Trace Nandy’s (`1988, pp. 69–83`) three-step postcolonial critique:\n**(1) Historicizing the State–Science Pact:** Far from remaining a humble, skeptical inquiry of independent thinkers, modern **big science** became indispensable to statecraft (`weaponry, surveillance, centralized industry, developmental legitimacy`). In return, the state grants science institutional monopoly and immunity from democratic scrutiny.\n**(2) Epistemic Hegemony (`Monoculture of Knowledge`):** Scientific rationality sets itself up as the *sole* valid arbiter of reality, delegitimizing vernacular, ecological, and plural folk traditions as mere “superstition.”\n**(3) Sanitized Violence & Moral Insulation:** Framing human displacement, ecological devastation, or hazardous experimentation as “technical progress” shields state planners and scientists from ordinary moral guilt—converting political choices into bloodless administrative expertise.',
          layer4_dialecticalObjections:
            'Secular rationalists (`including Indian scientific-temper defenders`) object that modern science has liberated millions from fatalism, epidemics, and caste hierarchies, and that attacking science strengthens obscurantist fundamentalism! **Nandy (1988)** distinguishes *living, critical, plural inquiry* from **statist scientism (`science as an ideological reason of state`)**: his target is the **authoritarian state–technocracy alliance**, not the human spirit of curiosity or public health.',
          layer5_expertFrontierAndTrap:
            '**Nandy Precision Trap (`Scientism/State Pact vs. Anti-Reason`):** Never caricature **Ashis Nandy (1988)** as rejecting *all* empirical reason or praising irrational dogma. His exact thesis critiques **science functioning as a “reason of state”**—where unchallengeable technocratic authority replaces democratic ethics and silences plural knowledge communities.',
          primarySource: 'Ashis Nandy (1988), “Science as a Reason of State”, in Science, Hegemony and Violence: A Requiem for Modernity, OUP, pp. 69–83',
          recallAnchor: '**Nandy (1988, pp. 69–83):** Modern big science fused with the **nation-state** acts as an unquestionable **reason of state**, enforcing **epistemic hegemony** and sanitizing technocratic **violence**.',
        },
        {
          id: 'u2_c3',
          name: 'Shoshana Zuboff (2015, pp. 75–89): Surveillance Capitalism, Behavioral Surplus & Big Other',
          tier: 'Expert',
          simpleBasicsHi:
            'पहले की कंपनियाँ आपको कार बेचकर आपकी शाम की बातचीत से दूर रहती थीं। लेकिन **Shoshana Zuboff** (2015) जिस **Surveillance Capitalism** को दिखाती हैं, उसमें आपके सर्च, टाइपिंग की रफ्तार, लोकेशन और मूड तक को जरूरत से कहीं ज्यादा (**Behavioral Surplus**) इकट्ठा किया जाता है—सिर्फ आपकी सेवा बेहतर करने के लिए नहीं, बल्कि यह बेचने के लिए कि आगे आप क्या खरीदेंगे या कैसे वोट करेंगे। यह कोई डंडा चलाने वाला ’Big Brother’ नहीं, बल्कि हर जगह चुपचाप व्यवहार मोड़ने वाला बाज़ारी **Big Other** है।',
          simpleDeepHi:
            'Zuboff (2015, pp. 75–89) डिजिटल माध्यम से चलने वाली इस एकतरफा डेटा-कटाई (**extraction imperative**) का विश्लेषण करती हैं, जहाँ उपयोगकर्ता ग्राहक नहीं बल्कि कच्चा माल बन जाता है। जॉर्ज ऑरवेल के दमनकारी ’Big Brother’ या फूको के ’Panopticon’ से अलग, **Big Other** एक सर्वव्यापी, बेपरवाह नेटवर्क है जो अनजाने में इंसान के भविष्य के व्यवहार को मनचाही दिशा में मोड़कर (**behavioral modification**) मुनाफा कमाता है।',
          layer1_whatIsIt:
            'In *“Big Other: Surveillance Capitalism and the Prospects of an Information Civilization”* (`2015, pp. 75–89`), **Shoshana Zuboff** diagnoses a novel mutant form of capitalism—**surveillance capitalism**—that unilaterally claims human experience as free raw material, extracts **behavioral surplus** from computer-mediated transactions, feeds **extraction-and-prediction architectures** (`“the reality business”`), and constructs **Big Other**: a ubiquitous, distributed, automated regime of behavioral modification distinct from both **Orwell’s Big Brother** and **Bentham’s Panopticon**.',
          layer2_whyItMattersAndAnalogy:
            'Earlier industrial capitalism sold you a car and stayed out of your evening conversations. In **surveillance capitalism**, your search queries, typing cadence, location pings, facial micro-expressions, and late-night moods are harvested far beyond what is needed to improve your map or search result (**behavioral surplus**), packaged into **prediction products** sold to third-party advertisers and insurers, and subtly nudged via automated prompts! Unlike **Bentham’s Panopticon**—where prisoners obey out of *terror* of a central guard watching from a tower—**Big Other** operates without torture chambers or visible tyrants: it runs silently everywhere through smart devices, **indifferent to your inner soul yet relentlessly tuning your behavior for profit**.',
          layer3_deepMechanism:
            'Analyze Zuboff’s (`2015, pp. 75–89`) theoretical anatomy:\n**(1) Computer Mediation & Extraction Imperative:** Digital platforms render everyday life legible as continuous data streams, enabling **unilateral data extraction** without genuine reciprocal consent or democratic negotiation.\n**(2) Behavioral Surplus & Prediction Markets:** Data exceeding service improvement (`“exhaust”` reimagined as **behavioral surplus**) is processed through machine intelligence into high-accuracy predictions of future human choices—monetized in **behavioral futures markets** (`where users are neither customers nor even merely “the product,” but the raw-material source`).\n**(3) Big Other vs. Big Brother / Panopticon:** *Big Brother* relies on centralized totalitarian terror and state ideological obedience; *Bentham’s Panopticon* disciplines subjects into internalizing surveillance fear (`self-policing`). **Big Other** replaces terror with **ubiquitous, distributed, automated, and radically indifferent behavioral modification** (`instrumentarian power`), eroding human autonomy, the **right to sanctuary**, and **the future tense** (`“I will”` replaced by algorithmic prediction).',
          layer4_dialecticalObjections:
            'Platform economists argue that targeted advertising subsidizes free search, email, and navigation tools for billions of users who willingly trade telemetry for convenience. **Zuboff (2015)** refutes this “fair exchange” myth on three grounds: *(i)* users lack meaningful transparency or genuine alternatives; *(ii)* extraction occurs *asymmetrically* without democratic social contract; and *(iii)* automated behavioral nudging hollows out **moral agency and democratic self-determination**.',
          layer5_expertFrontierAndTrap:
            '**Zuboff Exam Trap (`Big Other vs. Panopticon`):** Students routinely lump Zuboff together with Foucault’s Panopticon! **Zuboff (2015, pp. 75–89)** explicitly contrasts **Big Other** against both **Big Brother** and the **Panopticon**: Big Other does NOT depend on internalized fear of punishment or state ideology—it operates via **ubiquitous, market-driven, automated extraction and subtle behavioral actuation** (`making exit virtually impossible`).',
          primarySource: 'Shoshana Zuboff (2015), “Big Other: Surveillance Capitalism and the Prospects of an Information Civilization”, Journal of Information Technology, 30, pp. 75–89',
          recallAnchor: '**Zuboff (2015, pp. 75–89):** **Surveillance capitalism** extracts **behavioral surplus** to monetize prediction; **Big Other** differs from **Big Brother/Panopticon** by exercising ubiquitous, indifferent, marketized behavioral modification.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Feenberg’s Critical-Theory Synthesis Against Instrumentalism and Substantivism',
          proponent: 'Andrew Feenberg (2005)',
          sourceWork: '“Critical Theory of Technology: An Overview”, Tailoring Biotechnologies, 1(1), pp. 31–46',
          premises: [
            'P1 (Value-Ladenness Against Instrumentalism): Technical artifacts embody historical social values and power hierarchies through their **technical codes** and **formal bias**, falsifying the instrumentalist claim that technology is value-neutral.',
            'P2 (Contestability Against Substantivism): Through **secondary instrumentalization**, public struggles, regulations, and user innovations repeatedly alter technical designs (`environmental safeguards, accessibility standards, participatory tools`), falsifying the substantivist claim that technology is an unalterable autonomous fate.',
            'P3 (Ambivalence of Technical Systems): Technical systems are ambivalent—capable of supporting either hegemonic control or democratic human agency depending on which values are inscribed into their code.',
          ],
          bridgeRule:
            'Any theory that denies neutrality while affirming historical redesignability transcends the false dilemma between naive instrumental optimism and fatalistic substantivism.',
          conclusion:
            'Therefore, **Critical Theory of Technology** establishes that modern technical codes can be democratically reconstructed to serve egalitarian and ecological values.',
          classicObjection:
            'Orthodox substantivists (`following late Heidegger or Ellul`) argue that industrial efficiency itself imposes domination regardless of who owns or regulates the machines.',
          counterReply:
            'Feenberg replies that “efficiency” is never a pure metaphysical absolute—it is defined relative to socially chosen constraints (`e.g., excluding pollution or worker injury changes what counts as “efficient”`), proving technical rationality admits alternative democratic codings.',
          simpleSummaryHi:
            'Andrew Feenberg (2005) अपने Critical Theory of Technology के जरिए **Instrumentalism** (जो तकनीक को तटस्थ मानता है) और **Substantivism** (जो तकनीक को इंसानी नियंत्रण से बाहर एक अटल शक्ति मानता है) दोनों से बाहर निकलते हैं—वे दिखाते हैं कि तकनीक अपने **technical code** में सामाजिक मूल्य छिपाए रखती है, लेकिन **secondary instrumentalization** और जन-संघर्षों के जरिए उसे लोकतांत्रिक रूप से बदला जा सकता है। जब Heidegger या Ellul के समर्थक कहते हैं कि ’efficiency’ खुद ही वर्चस्व लाती है, तो Feenberg जवाब देते हैं कि efficiency कोई अटल नियम नहीं बल्कि सामाजिक प्राथमिकताओं (जैसे प्रदूषण या सुरक्षा के मानकों) से तय होती है।',
        },
        {
          id: 'u2_a2',
          title: 'Zuboff & Nandy on Unaccountable Power — From Statist Technocracy to Surveillance Extraction',
          proponent: 'Ashis Nandy (1988) & Shoshana Zuboff (2015)',
          sourceWork: '“Science as a Reason of State” (pp. 69–83); “Big Other” (pp. 75–89)',
          premises: [
            'P1 (Statist Legitimation — Nandy): When state power alliances elevate scientific-technological expertise into an unquestionable **reason of state**, political violence and displacement are shielded from democratic accountability behind claims of neutral progress.',
            'P2 (Marketized Extraction — Zuboff): When corporate platforms privatize computer-mediated life via **behavioral surplus** and **Big Other**, human choice is modified asymmetrically through automated prediction architectures without social contract or democratic consent.',
            'P3 (Convergence on Democratic Erosion): Both state-captured technocracy and privatized surveillance capitalism bypass citizens’ moral agency, epistemic plurality, and right to self-determination.',
          ],
          bridgeRule:
            'Whether centralized in sovereign megaprojects (`Nandy`) or distributed across commercial data architectures (`Zuboff`), unaccountable technical power destroys democratic reciprocity.',
          conclusion:
            'Therefore, genuine technological ethics requires dismantling both **statist scientific absolutism** and **surveillance-capitalist extraction**, preparing the ground for Unit 4’s democratic evaluation.',
          classicObjection:
            'Technocratic and market defenders argue that centralized expertise (`state R&D`) and algorithmic personalization (`platforms`) deliver superior material prosperity and convenience faster than slow public deliberation.',
          counterReply:
            'Nandy and Zuboff demonstrate that efficiency bought at the cost of displaced communities, epistemic erasure, and behavioral manipulation subverts the very human dignity that development and information tools claim to serve.',
          simpleSummaryHi:
            'Ashis Nandy (1988) और Shoshana Zuboff (2015) दिखाते हैं कि आधुनिक तकनीक बिना जवाबदेही वाली सत्ता के दो रूप लेती है: Nandy के अनुसार राज्य जब बड़े विज्ञान को **reason of state** बना लेता है तो वह लोक-ज्ञान को कुचलकर विस्थापन और हिंसा को जायज ठहराता है, वहीं Zuboff के अनुसार कॉर्पोरेट प्लेटफॉर्म **behavioral surplus** और **Big Other** के जरिए मुनाफे के लिए इंसानी व्यवहार को नियंत्रित करते हैं। जब समर्थक इसे बेहतर विकास या सुविधाजनक personalization बताते हैं, तो दोनों चिंतक जवाब देते हैं कि नागरिकों की आजादी, ज्ञान और गरिमा की कीमत पर खरीदी गई ऐसी दक्षता लोकतांत्रिक नैतिकता को खत्म करती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Technical Code & Formal Bias',
          tradition: 'Critical Theory of Technology (`Andrew Feenberg 2005`)',
          literalMeaning: 'Social rules translated into technical specifications (`producing structural partiality inside apparently neutral rules`).',
          technicalMeaning: 'The technical code inscribes dominant social values into hardware/software design; formal bias arises when neutrally applied technical rules structurally advantage one group due to biased design baselines.',
          simpleMeaningHi:
            '**Technical Code & Formal Bias**: Technical code का मतलब है मशीनों या सॉफ्टवेयर के नियमों में प्रमुख सामाजिक मूल्यों को पिरो देना; और **formal bias** तब होता है जब ऊपर से ’निष्पक्ष’ दिखने वाले तकनीकी नियम अपनी बनावट की वजह से किसी एक वर्ग को फायदा पहुँचाते हैं।',
          contrastTerm: 'Instrumental Neutrality / Substantive Bias',
          sourceAnchor: 'Feenberg (2005), pp. 31–46',
        },
        {
          term: 'Primary & Secondary Instrumentalization',
          tradition: 'Instrumentalization Theory (`Andrew Feenberg 2005`)',
          literalMeaning: 'Functional stripping of objects paired with social–ethical re-contextualization.',
          technicalMeaning: 'Primary instrumentalization isolates usable causal properties (`decontextualization, reduction`); secondary instrumentalization integrates artifacts into human social worlds, ethics, aesthetics, and vocational meaning.',
          simpleMeaningHi:
            '**Primary & Secondary Instrumentalization**: Primary instrumentalization किसी वस्तु को उसके संदर्भ से काटकर सिर्फ उपयोगी हिस्से अलग करता है, जबकि secondary instrumentalization उसे वापस मानवीय समाज, नैतिकता और संस्कृति से जोड़ता है।',
          contrastTerm: 'One-Dimensional Technocratic Reduction',
          sourceAnchor: 'Feenberg (2005), pp. 31–46',
        },
        {
          term: 'Science as a Reason of State',
          tradition: 'Postcolonial Critique of Science (`Ashis Nandy 1988`)',
          literalMeaning: 'Scientific expertise deployed as sovereign state justification.',
          technicalMeaning: 'The institutional pact through which modern science validates state violence, displacement, and developmental authoritarianism while disqualifying plural folk knowledges.',
          simpleMeaningHi:
            '**Science as a Reason of State**: Ashis Nandy की यह अवधारणा बताती है कि कैसे आधुनिक विज्ञान और राज्य की सत्ता आपस में मिलकर बड़े प्रोजेक्ट्स की हिंसा व विस्थापन को सही ठहराते हैं और स्थानीय ज्ञान को दबाते हैं।',
          contrastTerm: 'Plural & Democratic Knowledge Traditions',
          sourceAnchor: 'Ashis Nandy (1988), pp. 69–83',
        },
        {
          term: 'Big Other & Behavioral Surplus',
          tradition: 'Critique of Surveillance Capitalism (`Shoshana Zuboff 2015`)',
          literalMeaning: 'Distributed automated information power fueled by excess human data.',
          technicalMeaning: 'Behavioral surplus is human experience captured beyond service needs to build prediction products; Big Other is the ubiquitous, marketized, indifferent digital architecture that monitors and modifies behavior—contrasted with Big Brother/Panopticon.',
          simpleMeaningHi:
            '**Big Other & Behavioral Surplus**: सेवा सुधारने से ज्यादा इकट्ठा किया गया मानवीय डेटा **behavioral surplus** है, और **Big Other** वह सर्वव्यापी, बेपरवाह डिजिटल तंत्र है जो मुनाफे के लिए व्यवहार को भांपता और बदलता है—जो Panopticon से बिल्कुल अलग है।',
          contrastTerm: 'Bentham’s Panopticon / Democratic Information Civilization',
          sourceAnchor: 'Shoshana Zuboff (2015), pp. 75–89',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: TECHNOLOGY AND ETHICS (INFO/AI, BIOTECH, NANO)
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Technology and Ethics',
      whatThisUnitCovers:
        'Applies philosophical ethics to three revolutionary frontiers: **Information Ethics & AI** (`Luciano Floridi 2013`, pp. 86–99 on *infosphere*, *inforg*, *ontocentrism*, and *informational entropy*; `Nick Bostrom & Eliezer Yudkowsky 2018`, pp. 57–69 on near-term transparency/responsibility vs. value alignment and superintelligence); **Ethics of Biotechnology** (`Paul B. Thompson 2020`, pp. 340–370 on CRISPR gene editing, synthetic biology, gene drives, and agrifood ethics); and **Ethics of Nanotechnology** (`Allhoff, Lin, Moor & Weckert 2008`, pp. 1–17 on nanoscale properties, NBIC convergence, toxicity, privacy, and human enhancement).',
      simpleIntro:
        'Today’s breakthroughs reach inside our minds, our DNA, and even invisible atomic particles. How should we think ethically when the rules were written before these inventions existed? This unit surveys four frontier fields. Luciano Floridi invites us to widen our moral circle to the entire "infosphere"—treating data, digital identities, and environments with respect. Nick Bostrom and Eliezer Yudkowsky tackle AI: from fair, transparent algorithms today to making sure super-smart systems tomorrow share human values. Finally, Paul Thompson and Fritz Allhoff’s team examine gene-edited crops and microscopic nanomaterials—asking how we weigh exciting benefits against unknown long-term risks.',
      simpleIntroHi:
        'आज की नई खोजें हमारे दिमाग, हमारे DNA और दिखाई न देने वाले नैनो कणों के भीतर तक पहुँच रही हैं। जब नैतिकता के पुराने नियम इन आविष्कारों के आने से पहले लिखे गए थे, तो हमें आज कैसे सोचना चाहिए? यह unit चार नए क्षेत्रों को देखती है। Luciano Floridi हमें अपने नैतिक दायरे को पूरी ’infosphere’ तक बढ़ाने को कहते हैं—ताकि डेटा, डिजिटल पहचान और पर्यावरण सबका सम्मान हो। Nick Bostrom और Eliezer Yudkowsky AI की पड़ताल करते हैं: आज के निष्पक्ष और समझ में आने वाले algorithms से लेकर यह पक्का करने तक कि कल की बेहद चतुर मशीनें मानवीय मूल्यों के साथ मेल खाएँ। अंत में, Paul Thompson और Fritz Allhoff की टीम gene-edited फसलों और सूक्ष्म nanomaterials की जांच करते हुए पूछती है कि रोमांचक फायदों को अनजाने लंबे खतरों के साथ कैसे तौला जाए।',
      readingGuides: [
        {
          citation: 'Floridi (2013), Bostrom & Yudkowsky (2018), Thompson (2020), & Allhoff et al. (2008) — Infoethics, AI, Biotech & Nanoethics',
          simpleTakeaway:
            'Floridi says our digital and physical worlds are now one shared "infosphere," so deleting or corrupting information harms real flourishing. Bostrom and Yudkowsky warn that AI must be fair and explainable today, and aligned with human values if it ever grows vastly smarter. Meanwhile, Thompson and Allhoff ask whether gene-edited food and tiny nanoparticles bring real safety or hidden inequities.',
          deepInsight:
            'These texts map normative ethics across emerging substrates. Floridi’s ontocentric information ethics casts moral evil as informational entropy within the infosphere. Bostrom and Yudkowsky bridge near-term algorithmic accountability (transparency, non-discrimination) with long-term value-alignment and moral status of artificial minds. Thompson’s agrifood bioethics and Allhoff’s nanoethics interrogate risk governance, patent monopolies, and unintended systemic harm.',
          simpleTakeawayHi:
            'Floridi कहते हैं कि हमारी डिजिटल और भौतिक दुनिया अब एक ही साझा ’infosphere’ हैं, इसलिए जानकारी को मिटाना या खराब करना वास्तविक जीवन को नुकसान पहुँचाता है। Bostrom और Yudkowsky चेतावनी देते हैं कि आज AI का निष्पक्ष और समझाने योग्य होना जरूरी है, और अगर वह आगे बहुत बुद्धिमान बने तो उसे मानवीय मूल्यों से जोड़ना होगा। वहीं Thompson और Allhoff पूछते हैं कि क्या gene-edited खाना और सूक्ष्म कण असली सुरक्षा लाते हैं या छिपी असमानताएँ।',
          deepInsightHi:
            'ये पाठ उभरती तकनीकों में मानक नैतिकता (normative ethics) लागू करते हैं। Floridi की ontocentric **Information Ethics** नैतिक बुराई को infosphere में बढ़ती informational entropy के रूप में परिभाषित करती है। Bostrom और Yudkowsky तात्कालिक algorithmic जवाबदेही (पारदर्शिता, गैर-भेदभाव) को दूरगामी **value alignment** और कृत्रिम मस्तिष्कों की नैतिक स्थिति से जोड़ते हैं। Thompson की कृषि-जैव-नैतिकता और Allhoff की nanoethics जोखिम प्रबंधन, पेटेंट एकाधिकार और अनपेक्षित व्यवस्थागत नुकसान की पड़ताल करती हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Luciano Floridi (2013, pp. 86–99): Ontocentric Information Ethics, Infosphere & Entropy',
          tier: 'Intermediate',
          simpleBasicsHi:
            'किसी प्राचीन लाइब्रेरी को जलाना या किसी की डिजिटल पहचान को खराब करना गलत क्यों लगता है, भले ही इससे किसी को सीधी शारीरिक चोट न लगी हो? **Luciano Floridi** (2013) इसे समझाने के लिए **Ontocentric Information Ethics** रखते हैं: हमारी ऑनलाइन और ऑफलाइन दुनिया मिलकर एक **Infosphere** बनाती है (जिसमें इंसान **Inforgs** हैं), और किसी भी सूचनात्मक अस्तित्व को बेवजह नष्ट करना या बिगाड़ना (**Informational Entropy**) एक नैतिक नुकसान है।',
          simpleDeepHi:
            'Floridi (2013, pp. 86–99) केवल इंसान-केंद्रित (anthropocentric) या जीवन-केंद्रित (biocentric) नैतिकता से आगे बढ़कर हर सूचना-आधारित चीज़ को न्यूनतम नैतिक महत्व (minimal moral patienthood) देते हैं। उनके चार नियम इसी पर टिके हैं कि हमें Infosphere में जानकारी के विनाश (entropy) को रोकना और उसके फलने-फूलने को बढ़ावा देना चाहिए।',
          layer1_whatIsIt:
            'In *The Ethics of Information* (`2013, pp. 86–99`), **Luciano Floridi** constructs a non-standard, **patient-oriented macroethics** called **Information Ethics (`IE`)**. Expanding moral concern beyond human-centered (**anthropocentric**) and life-centered (**biocentric/ecocentric**) frameworks, Floridi proposes **ontocentrism**: *every* informational entity inside the **infosphere** (`including humans as “inforgs,” biological organisms, cultural archives, and digital artifacts`) holds minimal intrinsic moral worth qua informational being, and moral evil corresponds to **informational entropy**—the unjustified destruction, corruption, or impoverishment of informational being.',
          layer2_whyItMattersAndAnalogy:
            'Why is burning an irreplaceable ancient library, vandalizing a sacred museum archive, or corrupting a pristine ecological data-web morally wrong even if nobody physically starves as a result? Standard utilitarianism struggles unless human pleasure suffers; **biocentrism** struggles because stone manuscripts and digital code aren’t biologically alive! **Floridi (2013)** solves this by treating reality at the **Level of Abstraction (`LoA`)** of *information*: all beings are coherent informational structures within a shared **infosphere**, so erasing or degrading their existence increases **informational entropy**—a metaphysical impoverishment of reality itself.',
          layer3_deepMechanism:
            'Map Floridi’s (`2013, pp. 86–99`) four core pillars:\n**(1) Infosphere & Inforgs:** The **infosphere** encompasses the entire informational environment (`both online digital networks and physical/biological informational reality`). Humans are **inforgs**—connected *informational organisms* sharing this ecology with natural and artificial informational agents.\n**(2) Four Moral Axioms of Ontocentric IE:** *(i)* **Entropy ought not to be caused** in the infosphere (`null law`); *(ii)* **Entropy ought to be prevented**; *(iii)* **Entropy ought to be removed**; *(iv)* **Flourishing of informational entities** and the whole infosphere ought to be promoted.\n**(3) Informational Entropy ≠ Thermodynamic Physics:** Floridi uses “entropy” in a **metaphysical/ontological sense**: *not* Shannon signal noise or physical heat dissipation, but the **destruction, degradation, or negation of being/information** (`moving from being to nothingness`).\n**(4) Minimal, Overridable Moral Respect:** IE is **minimalist**—an old spam email or rock holds *tiny* intrinsic informational value easily overridden by higher flourishing (`deleting malware prevents greater entropy!`), avoiding absurd fanaticism while grounding digital, cultural, and environmental respect.',
          layer4_dialecticalObjections:
            'Critics (`including traditional bioethicists and humanists`) worry that granting *every* informational object—even a thermostat or database—minimal moral patienthood flattens the sharp moral gulf between sentient suffering persons and inert files! **Floridi (2013)** replies that IE posits a **minimal threshold (`prima facie` respect against wanton destruction)** *without* equating all entities: human persons (`rich, conscious, autonomous inforgs`) occupy higher levels of informational richness and moral priority than simple files.',
          layer5_expertFrontierAndTrap:
            '**Floridi Entropy Trap (`Metaphysical vs. Thermodynamic/Shannon`):** Never confuse Floridi’s **informational entropy** (`2013, pp. 86–99`) with *disorder in physics* (`where higher entropy means more heat/information`)! For Floridi, **informational entropy = destruction/impoverishment of informational being**, so ethics seeks to **minimize** entropy and **maximize** flourishing (`reverse of naive “more bits = more entropy”`).',
          primarySource: 'Luciano Floridi (2013), The Ethics of Information, Oxford UP, pp. 86–99',
          recallAnchor: '**Floridi (2013, pp. 86–99):** **Ontocentrism** extends minimal moral patienthood to all entities in the **infosphere** (`humans = inforgs`); moral harm is **informational entropy** (`impoverishment/destruction of being`).',
        },
        {
          id: 'u3_c2',
          name: 'Bostrom & Yudkowsky (2018, pp. 57–69): Present AI Accountability vs. Value Alignment',
          tier: 'Advanced',
          simpleBasicsHi:
            'सोचिए आज एक बैंक का ’black-box’ AI किसी का लोन खारिज कर दे और वजह भी न बता पाए कि ऐसा क्यों हुआ—यह वैसा ही है जैसे कोई जज सजा सुना दे और कानून न बताए! **Nick Bostrom और Eliezer Yudkowsky** (2018) कहते हैं कि आज के AI में **Transparency**, **Predictability** और साफ **Responsibility** जरूरी है; और भविष्य के बहुत ताकतवर AI के लिए **Value Alignment** जरूरी है, क्योंकि बहुत होशियार होना (competence) अपने आप ’अच्छा’ होना (goodness) नहीं होता।',
          simpleDeepHi:
            'Bostrom & Yudkowsky (2018, pp. 57–69) AI नैतिकता के दोनों सिरों को जोड़ते हैं: अभी इस्तेमाल हो रहे systems में निष्पक्षता और मानवीय जवाबदेही सुनिश्चित करना, और आगे चलकर यदि कोई मशीन चेतना या पीड़ा महसूस करने लायक (**digital sentience**) बने तो उसके नैतिक अधिकारों के लिए भी तैयार रहना।',
          layer1_whatIsIt:
            'In *“The Ethics of Artificial Intelligence”* (`2018, pp. 57–69`), **Nick Bostrom and Eliezer Yudkowsky** bridge two horizons of AI ethics: *(1)* **Near-Term Machine Ethics & Algorithmic Governance**, demanding **transparency, predictability, non-manipulation, and unambiguous moral responsibility** whenever algorithms judge humans; and *(2)* **Long-Term / Superintelligent AI Risks**, analyzing why minds vastly smarter than humans pose severe **value-alignment** hazards (`because cognitive intelligence and moral goodness can vary independently`) alongside future questions about the **moral status of sentient digital minds**.',
          layer2_whyItMattersAndAnalogy:
            'Compare two scenarios. Today, a bank’s black-box neural network denies a mortgage without being able to explain *why*—violating basic **auditability and fairness** (`imagine a judge refusing to state the law behind a prison sentence!`). Tomorrow, imagine an ultra-capable optimization AI instructed simply to “cure cancer as fast as possible” or “maximize paperclip production”: without **deeply aligned human values**, a literal-minded super-optimizer might treat human bodies as raw chemical resources or wipe out obstacles effortlessly—not out of human malice, but because **extreme competence + misaligned goals = catastrophe**!',
          layer3_deepMechanism:
            'Trace Bostrom & Yudkowsky’s (`2018, pp. 57–69`) dual-horizon logic:\n**(1) Criteria for Present-Day AI Systems:** Algorithms substituting for human judgment (`lending, sentencing, hiring, medical triage`) must exhibit **responsibility** (`traceable human/corporate liability`), **transparency & inspectability** (`auditable against hidden bias`), **predictability** (`robust behavior without brittle failures`), and **immunity to adversarial manipulation**.\n**(2) Orthogonality & Unpredictability of Advanced AI:** Unlike human beings—whose intelligence evolved inside social emotions—an artificial agent’s **cognitive optimization power** can scale independently of humane empathy. Even a goal that looks harmless in toy trials can trigger catastrophic side effects once intelligence jumps across domains.\n**(3) Engineering Moral Values (`Value Alignment`):** Because we cannot safely rely on ad-hoc patches *after* an AI becomes vastly smarter than its creators, ethical values must be rigorously formalized and embedded **prior to high-stakes autonomy**—while simultaneously preparing ethical principles (`such as non-discrimination across substrate`) if artificial systems ever acquire **sentience (`moral status`)**.',
          layer4_dialecticalObjections:
            'Pragmatic AI ethicists (`echoing Unit 2 and Broussard/O’Neil`) charge that debating hypothetical superintelligence or sentient robots distracts funding and attention from urgent present-day harms like algorithmic racism and surveillance capitalism. **Bostrom & Yudkowsky (2018)** explicitly unify *both* tracks in one chapter: refusing to dismiss near-term algorithmic accountability while insisting that low-probability, high-impact alignment failures require proactive foundational research *before* arrival.',
          layer5_expertFrontierAndTrap:
            '**AI Ethics Trap (`Malice vs. Misalignment`):** Never explain **Bostrom & Yudkowsky’s (2018)** superintelligence risk as “robots waking up angry and hating humans like Hollywood villains.” Their core philosophical warning is **value misalignment without malice**: an utterly emotionless optimizer pursuing an underspecified objective with superhuman competence!',
          primarySource: 'Nick Bostrom & Eliezer Yudkowsky (2018), “The Ethics of Artificial Intelligence”, Cambridge Handbook of Artificial Intelligence, pp. 57–69',
          recallAnchor: '**Bostrom & Yudkowsky (2018, pp. 57–69):** Near-term AI demands **transparency, predictability, and responsibility**; advanced AI demands **value alignment** (`competence ≠ goodness`) plus readiness for **digital sentience**.',
        },
        {
          id: 'u3_c3',
          name: 'Thompson (2020, pp. 340–370) & Allhoff et al. (2008, pp. 1–17): Biotech & Nanoethics',
          tier: 'Expert',
          simpleBasicsHi:
            'जहाँ पुराने GMO फसलों में किसी दूसरे जीव का DNA डाला जाता था, वहीं **CRISPR** जैसी नई **Gene Editing** से फसल के अपने ही DNA को इतनी सफाई से बदला जा सकता है कि बाहर से कोई फर्क ही न दिखे। **Paul Thompson** (2020) पूछते हैं कि फिर नियमों का आधार प्रक्रिया हो या अंतिम उत्पाद, और **Gene Drives** के न पलट सकने वाले असर व किसानों के बीज अधिकार (**food sovereignty**) का क्या होगा? साथ में **Fritz Allhoff et al.** (2008) **Nanotechnology** (1–100 nm के सूक्ष्म कणों) में जहरीलेपन, प्राइवेसी और अमीर-गरीब की खाई के खतरे उठाते हैं।',
          simpleDeepHi:
            'Thompson (2020, pp. 340–370) और Allhoff et al. (2008, pp. 1–17) दोनों दिखाते हैं कि नई विज्ञान-शाखाएँ केवल सुरक्षा के आंकड़ों का मामला नहीं हैं: एक ओर पेटेंट एकाधिकार और पारिस्थितिक जोखिम हैं, तो दूसरी ओर nano, bio, info और cognitive तकनीकों के मेल (**NBIC convergence**) से शरीर सुधारने (enhancement), निगरानी और सामाजिक न्याय के गहरे सवाल खड़े होते हैं।',
          layer1_whatIsIt:
            'Completing Unit 3, **Paul B. Thompson (2020, pp. 340–370)** examines how next-generation agrifood biotechnology—**CRISPR/Cas9 gene editing**, **synthetic biology**, and **gene drives**—transforms bioethics beyond first-generation transgenic GMOs, raising thorny tensions over **process vs. product regulation**, ecological irreversibility, intellectual property, and **agrarian food sovereignty**. Alongside him, **Allhoff, Lin, Moor & Weckert (2008, pp. 1–17)** introduce **Nanoethics**, exploring moral dilemmas born at the **nanoscale (`1–100 nanometers`)** and **NBIC convergence** (`Nano-Bio-Info-Cogno`): novel nanoparticle **toxicity**, ubiquitous **nano-privacy** threats, **human enhancement vs. therapy**, and global **nano-divides**.',
          layer2_whyItMattersAndAnalogy:
            'In classic GMO crops, scientists inserted foreign DNA from another species (`making it easy to label “transgenic”`). With **CRISPR gene editing**, scientists can tweak a crop’s *own* genome so cleanly it looks indistinguishable from natural mutation—or design **gene drives** that force an engineered trait through an entire wild mosquito or weed population across generations! Should regulators police the **final product** or the **gene-editing process**? Meanwhile, at the **nanoscale** (`one-billionth of a meter`), benign bulk gold or carbon suddenly exhibits fierce chemical reactivity and slips effortlessly across human cell membranes and blood–brain barriers—meaning materials safe in macro-size can behave unpredictably at nano-size!',
          layer3_deepMechanism:
            'Master both Unit 3 physical-science ethics pillars:\n**(1) Thompson (2020, pp. 340–370) — Next-Gen Agrifood Biotech:**\n- *Technical Shift:* **Gene editing (`CRISPR`)** enables precise targeted edits without necessarily introducing foreign transgenes; **synthetic biology** designs novel metabolic pathways; **gene drives** override normal Mendelian inheritance to propagate traits across wild populations (`carrying irreversible ecological cascade risk`).\n- *Ethical Axes:* Balances **consequentialist risk/benefit** (`climate resilience, nutrition, reduced pesticides`) against **non-consequentialist & structural concerns** (`informed consumer consent, patent monopolies over seeds, loss of smallholder autonomy, and Vandana Shiva-style food sovereignty debates`).\n**(2) Allhoff et al. (2008, pp. 1–17) — Nanoethics Foundations:**\n- *Why Nanoscale Matters Ethically:* Quantum and surface-area effects alter reactivity, creating **nanotoxicity** gaps (`airborne/medical nanoparticles crossing biological barriers`) before toxicology tests exist.\n- *Key Nano-Dilemmas:* **Privacy** (`invisible nano-sensors`), **Enhancement vs. Therapy** (`cognitive/physical augmentation widening social inequality`), **NBIC Convergence** (`merging nano, bio, info, and cognitive tech`), and **Environmental/Distributive Justice** (`preventing a rich-vs.-poor “nano-divide”`).',
          layer4_dialecticalObjections:
            'Industry scientists argue that gene-edited crops without foreign DNA are functionally identical to conventional bred plants (`advocating strictly product-based regulation`), and that nano-materials require no separate “nanoethics” beyond ordinary chemistry/medicine ethics. **Thompson (2020)** counters that **structural power, ecological release of gene drives, and democratic consent** depend on *how* technologies alter agrifood ownership, while **Allhoff et al. (2008)** argue nanoscale convergence creates unprecedented **scale, invisibility, and cross-domain synergy** demanding proactive ethical scrutiny (`linking back to Bostrom’s “in the dark”`).',
          layer5_expertFrontierAndTrap:
            '**Dual Exam Precision (`Thompson 2020` & `Allhoff et al. 2008`):** First, note the syllabus lists Thompson as `Thomson, Paul B.` (`2020`)—cite the canonical author **Paul B. Thompson** clearly. Second, never reduce **Allhoff et al. (2008)** to sci-fi “gray goo” nanobots! Their introductory chapter (`pp. 1–17`) foregrounds *real near-term nanoethics*: **nanoparticle toxicity, invisible surveillance/privacy, military/medical enhancement, and global equity** alongside speculative risks.',
          primarySource: 'Paul B. Thompson (2020), Food and Agriculture Biotechnology in Ethical Perspective, pp. 340–370; Fritz Allhoff et al. (2008), Nanoethics, pp. 1–17',
          recallAnchor: '**Thompson (2020):** **CRISPR/synthetic biology/gene drives** sharpen **product vs. process**, ecological irreversibility, and **food sovereignty**. **Allhoff et al. (2008):** **Nanoscale (`1–100 nm`)** + **NBIC convergence** drive toxicity, privacy, enhancement, and equity dilemmas.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Floridi’s Ontocentric Argument for Moral Patienthood in the Infosphere',
          proponent: 'Luciano Floridi (2013)',
          sourceWork: 'The Ethics of Information, Oxford UP, pp. 86–99',
          premises: [
            'P1 (Informational Level of Abstraction): Every existing entity—human persons (`inforgs`), biological organisms, ecosystems, cultural works, and digital artifacts—can be coherently analyzed as an informational structure within the **infosphere**.',
            'P2 (Expanding Circle of Ethical Sensitivity): Moral philosophy has progressively expanded patienthood from tribal humans (`anthropocentrism`) to sentient animals and ecosystems (`biocentrism/ecocentrism`), yet purely biological criteria fail to explain why non-living cultural, digital, and informational realities deserve moral protection.',
            'P3 (Ontocentric Norm): Qua informational entities, every being possesses a minimal, overridable intrinsic claim to exist and flourish against wanton destruction or corruption (**informational entropy**).',
          ],
          bridgeRule:
            'If non-arbitrary moral expansion reaches the most universal Level of Abstraction (`being as information`), then moral respect attaches universally across the infosphere while admitting graded priority.',
          conclusion:
            'Therefore, **ontocentric Information Ethics** grounds moral duties to minimize **informational entropy** and cultivate flourishing across both human and non-human informational reality.',
          classicObjection:
            'Critics argue ontocentrism trivializes ethics by giving a junk file or rock the same kind of moral standing as a suffering human child.',
          counterReply:
            'Floridi distinguishes *minimal, easily overridable patienthood* (`against arbitrary destruction`) from *equal moral weight*: higher informational complexity, sentience, and human dignity decisively override minor files whenever conflicts arise.',
          simpleSummaryHi:
            'Luciano Floridi (2013) अपने **ontocentric Information Ethics** में तर्क देते हैं कि अगर हर मौजूद चीज (इंसान यानी **inforgs**, जीव, किताबें, डिजिटल डेटा) को सूचना के स्तर पर देखा जाए, तो **infosphere** के भीतर हर सूचनात्मक इकाई को नष्ट न किए जाने का एक न्यूनतम आंतरिक नैतिक अधिकार मिलता है और इस अस्तित्व को नुकसान पहुँचाना **informational entropy** है। जब आलोचक कहते हैं कि इससे तो एक बेकार फाइल और इंसान बराबर हो जाएंगे, तो Floridi जवाब देते हैं कि न्यूनतम नैतिक सम्मान (overridable patienthood) का मतलब बराबर वजन नहीं है—इंसानों और जटिल जीवों की प्राथमिकता हमेशा ऊपर रहती है।',
        },
        {
          id: 'u3_a2',
          title: 'Bostrom & Yudkowsky’s Two-Horizon AI Ethics Argument (Transparency Today, Alignment Tomorrow)',
          proponent: 'Nick Bostrom & Eliezer Yudkowsky (2018)',
          sourceWork: '“The Ethics of Artificial Intelligence”, Cambridge Handbook of Artificial Intelligence, pp. 57–69',
          premises: [
            'P1 (Near-Term Accountability): Present-day AI systems making high-stakes social decisions (`credit, justice, hiring`) must satisfy **transparency, predictability, non-manipulation, and assignable responsibility** because opaque errors inflict real human injustice.',
            'P2 (Orthogonality & Scale Risk): Advanced AI systems can scale cognitive optimization far beyond human control without automatically acquiring humane empathy or common-sense restraint (`intelligence ≠ benign motivation`).',
            'P3 (Pre-Deployment Alignment Imperative): Retrofitting ethical boundaries *after* an autonomous system achieves superhuman strategic capability is unsafe and potentially impossible.',
          ],
          bridgeRule:
            'Because both opaque near-term algorithms and misaligned advanced optimizers threaten human welfare via distinct mechanisms, ethical engineering cannot defer governance until after deployment.',
          conclusion:
            'Therefore, AI ethics requires simultaneous **auditable transparency and responsibility** for current systems alongside rigorous **value alignment** (`and substrate-neutral sentience criteria`) for advanced AI.',
          classicObjection:
            'Skeptics argue that superintelligence alignment is premature sci-fi speculation while near-term algorithmic bias is the sole legitimate ethical topic.',
          counterReply:
            'Bostrom & Yudkowsky show both horizons share the same core principle—**verifiable alignment between computational optimization and human moral norms**—and foundational alignment math takes decades to mature before capabilities arrive.',
          simpleSummaryHi:
            'Nick Bostrom और Eliezer Yudkowsky (2018) दो स्तरों पर AI नैतिकता की मांग करते हैं: आज के जो AI सिस्टम कर्ज, नौकरी या न्याय के फैसले कर रहे हैं उनमें **transparency, predictability और accountability** होनी चाहिए, और भविष्य के अति-बुद्धिमान AI के लिए **value alignment** पहले से सुनिश्चित करना होगा क्योंकि बुद्धिमत्ता और मानवीय मूल्य अपने-आप साथ नहीं बढ़ते (orthogonality)। जब आलोचक कहते हैं कि भविष्य का AI सिर्फ साइंस-फिक्शन है, तो दोनों जवाब देते हैं कि आज के पक्षपात और कल के अनियंत्रित लक्ष्य—दोनों की जड़ एक ही है: मशीन की कार्यप्रणाली को मानवीय नैतिक मूल्यों के अनुरूप बनाना।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Infosphere & Inforg',
          tradition: 'Information Ethics (`Luciano Floridi 2013`)',
          literalMeaning: 'Total informational environment and informational organism.',
          technicalMeaning: 'The infosphere is the holistic space constituted by all informational entities and processes; an inforg is an embodied informational organism (`including humans`) co-inhabiting that ecology with artificial agents.',
          simpleMeaningHi:
            '**Infosphere & Inforg**: Infosphere सभी सूचनात्मक इकाइयों और प्रक्रियाओं का संपूर्ण वातावरण है, और **inforg** वे सूचनात्मक जीव (इंसानों सहित) हैं जो कृत्रिम एजेंटों के साथ इस वातावरण में रहते हैं।',
          contrastTerm: 'Purely Physical / Offline-Only Dualism',
          sourceAnchor: 'Luciano Floridi (2013), pp. 86–99',
        },
        {
          term: 'Ontocentrism & Informational Entropy',
          tradition: 'Information Ethics (`Luciano Floridi 2013`)',
          literalMeaning: 'Being-centered moral concern and the destruction/corruption of being.',
          technicalMeaning: 'Ontocentrism grounds minimal intrinsic moral worth in every informational entity; informational entropy denotes any impoverishment, corruption, or erasure of informational being (`contrasted with physical thermodynamics`).',
          simpleMeaningHi:
            '**Ontocentrism & Informational Entropy**: Ontocentrism हर सूचनात्मक अस्तित्व को न्यूनतम नैतिक दर्जा देता है, और **informational entropy** का मतलब भौतिक गर्मी नहीं बल्कि किसी भी सूचनात्मक अस्तित्व का विनाश या क्षरण है।',
          contrastTerm: 'Anthropocentrism / Biocentrism',
          sourceAnchor: 'Luciano Floridi (2013), pp. 86–99',
        },
        {
          term: 'Value Alignment & Transparency',
          tradition: 'AI Ethics (`Bostrom & Yudkowsky 2018`)',
          literalMeaning: 'Ensuring AI goals match human values and decisions remain inspectable.',
          technicalMeaning: 'Near-term algorithms must remain transparent, predictable, and accountable; advanced AI must embed robust value alignment so scaling optimization never harms human flourishing.',
          simpleMeaningHi:
            '**Value Alignment & Transparency**: आज के AI निर्णयों का पारदर्शी और जवाबदेह होना **transparency** है, और भविष्य के उन्नत AI के लक्ष्यों को मानवीय मूल्यों से जोड़कर रखना **value alignment** है।',
          contrastTerm: 'Opaque Black-Box / Unaligned Optimization',
          sourceAnchor: 'Bostrom & Yudkowsky (2018), pp. 57–69',
        },
        {
          term: 'Gene Drives & NBIC Nanoscale Convergence',
          tradition: 'Biotech & Nanoethics (`Thompson 2020; Allhoff et al. 2008`)',
          literalMeaning: 'Self-propagating genetic edits and converging Nano-Bio-Info-Cogno tech.',
          technicalMeaning: 'Gene drives force engineered alleles rapidly across wild generations posing ecological irreversibility risks; NBIC convergence integrates nanoscale matter (`1–100 nm`) with bio, info, and cognitive technologies, raising toxicity, privacy, and enhancement dilemmas.',
          simpleMeaningHi:
            '**Gene Drives & NBIC Nanoscale Convergence**: Gene drives जंगल की आबादी में बदली हुई जीन को तेजी से और स्थायी रूप से फैलाते हैं, जबकि **NBIC convergence** नैनो (`1–100 nm`), बायो, इन्फो और कॉग्नो तकनीकों को आपस में जोड़ती है।',
          contrastTerm: 'Isolated Macro-Scale Single-Domain Technology',
          sourceAnchor: 'Thompson (2020), pp. 340–370; Allhoff et al. (2008), pp. 1–17',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: DEMOCRATIZATION AND PUBLIC EVALUATION OF TECHNOLOGY
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Democratization and Public Evaluation of Technology',
      whatThisUnitCovers:
        'Completes the course’s constructive political turn: **Democratization of Technology** (`Andrew Feenberg 1999`, *Questioning Technology*, pp. 139–158 — **subversive rationalization**, **micropolitics**, and moving beyond **technocracy vs. Luddism**) and **Public Evaluation of Science and Technology** (`Nicanor Ursua`, trans. James J. Lynch, `2005`, pp. 16–35 — **participatory technology assessment**, **democratic legitimacy**, and breaking pure expert gatekeeping).',
      simpleIntro:
        'After seeing how technology can concentrate surveillance and corporate power, it’s tempting to feel helpless—or want to smash our screens altogether. Is there a better path between blindly worshipping experts and rejecting modern tools? This final unit argues yes: we can democratize technology. Andrew Feenberg shows how everyday users—like patients reshaping AIDS research or communities pushing for cleaner designs—can reshape tools from below. Alongside him, Nicanor Ursua outlines practical ways citizens, workers, and ethicists can sit at the table early on to evaluate new science before harmful designs get locked in.',
      simpleIntroHi:
        'यह देखने के बाद कि तकनीक निगरानी और कॉर्पोरेट सत्ता को कैसे बढ़ा सकती है, इंसान खुद को बेबस महसूस कर सकता है—या सारी स्क्रीनें तोड़ देने का मन कर सकता है। क्या विशेषज्ञों की अंधी पूजा और आधुनिक औजारों को नकारने के बीच कोई बेहतर रास्ता है? यह आखिरी unit कहती है हाँ: हम **technology को लोकतांत्रिक (democratize)** बना सकते हैं। Andrew Feenberg दिखाते हैं कि कैसे आम उपयोगकर्ता—जैसे AIDS के मरीज जिन्होंने रिसर्च की दिशा बदली या बेहतर डिजाइन की माँग करने वाले समुदाय—नीचे से औजारों को नया रूप दे सकते हैं। उनके साथ, Nicanor Ursua व्यावहारिक तरीके बताते हैं कि कैसे आम नागरिक, मजदूर और नीतिशास्त्री शुरुआत में ही बैठकर नई विज्ञान की जांच कर सकते हैं, इससे पहले कि नुकसानदेह डिजाइन पक्के हो जाएँ।',
      readingGuides: [
        {
          citation: 'Feenberg (1999) & Ursua (2005) — Democratizing Technology and Public Evaluation',
          simpleTakeaway:
            'Feenberg rejects two dead-end extremes: leaving all decisions to tech elites (technocracy) or smashing machines (Luddism). Just as early internet users turned a rigid military network into a tool for conversation, ordinary people can push designs toward fairness. Ursua adds practical citizen panels and public reviews so communities have a real voice before new technologies reshape daily life.',
          deepInsight:
            'Against both technocratic determinism and romantic Luddism, Feenberg theorizes "subversive rationalization" and "technical micropolitics"—where marginalized users contest and redesign technical codes from within sociotechnical networks. Ursua complements this political philosophy with institutional frameworks for participatory technology assessment, democratizing risk evaluation beyond closed expert panels so public values guide scientific innovation upstream.',
          simpleTakeawayHi:
            'Feenberg दो बंद रास्तों को खारिज करते हैं: सारे फैसले टेक अभिजातों (technocracy) पर छोड़ देना या मशीनें तोड़ना (Luddism)। जैसे शुरुआती इंटरनेट उपयोगकर्ताओं ने एक सख्त फौजी नेटवर्क को बातचीत के मंच में बदल दिया, वैसे ही आम लोग design को बराबरी की ओर मोड़ सकते हैं। Ursua इसके लिए व्यावहारिक नागरिक पैनल और सार्वजनिक समीक्षा जोड़ते हैं ताकि नई तकनीकें रोजमर्रा की जिंदगी बदलने से पहले समुदायों की भी असली आवाज सुनी जाए।',
          deepInsightHi:
            'technocratic नियतिवाद और रूमानी Luddism दोनों के खिलाफ, Feenberg ’subversive rationalization’ और ’technical micropolitics’ का सिद्धांत देते हैं—जहाँ हाशिए पर मौजूद उपयोगकर्ता sociotechnical नेटवर्क के भीतर से ही technical codes को चुनौती देकर उन्हें नया रूप देते हैं। Ursua इस राजनीतिक दर्शन को **Participatory Technology Assessment** के संस्थागत ढाँचे से पूरा करते हैं, ताकि जोखिम का आकलन बंद विशेषज्ञ कमरों से बाहर निकलकर जनता के मूल्यों से जुड़े।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Andrew Feenberg (1999, pp. 139–158): Democratizing Technology Beyond Technocracy & Luddism',
          tier: 'Basic',
          simpleBasicsHi:
            'हमारे सामने अक्सर दो ही गलत विकल्प रखे जाते हैं: या तो सारी कमान बिना चुने गए विशेषज्ञों को सौंप दो (**Technocracy**—’वे ज्यादा जानते हैं’), या फिर मशीनें तोड़कर पुराने युग में लौट जाओ (**Luddism**)। **Andrew Feenberg** (1999) दिखाते हैं कि तीसरा रास्ता **Democratizing Technology** है: विशेषज्ञ भले ही जानते हों कि पुल कैसे खड़ा होगा, लेकिन पुल कहाँ बनेगा और किसके काम आएगा, यह मूल्य से जुड़ा फैसला है जिसमें प्रभावित नागरिकों की आवाज होनी चाहिए।',
          simpleDeepHi:
            'Feenberg (1999, pp. 139–158) technocratic एकाधिकार को तोड़ते हुए तर्क देते हैं कि जब कामगारों, मरीजों या आम नागरिकों के जमीनी अनुभव को पहले से ही **design standards** में शामिल किया जाता है, तो तकनीक अधिक मानवीय, सुरक्षित और न्यायपूर्ण बनती है—यह विज्ञान के खिलाफ नहीं बल्कि विज्ञान को जनता के प्रति जवाबदेह बनाने की बात है।',
          layer1_whatIsIt:
            'In *“Democratizing Technology”* (`Questioning Technology`, `1999, pp. 139–158`), **Andrew Feenberg** argues that modern societies are trapped in a false dilemma between **technocracy** (`let credentialed elites design and rule every technical system from above`) and **romantic Luddism / technophobia** (`reject modern technology altogether to protect human freedom`). Feenberg breaks this deadlock by showing that **democratization** does not mean citizens voting on equations in a physics lab—it means expanding public voice in **how technical designs define safety, accessibility, communication, and community life**.',
          layer2_whyItMattersAndAnalogy:
            'Consider two historical dead ends: either unelected engineers build cities exclusively around private cars (`forcing commuters into smog and gridlock`), or romantic rebels smash engines and retreat to caves! **Feenberg (1999)** reminds us of a third path proven by history: **bicycle coalitions, clean-air activists, disability rights advocates (`who won curb cuts and screen readers`), and AIDS patient coalitions (`who transformed clinical trial protocols`)** did not reject science or engineering—they forced engineers to incorporate *excluded human needs* into the technical architecture itself!',
          layer3_deepMechanism:
            'Trace Feenberg’s (`1999, pp. 139–158`) democratization logic:\n**(1) Critique of the Technocratic Monopoly:** Technical experts possess specialized knowledge of causal mechanisms (`how a bridge stands`), yet technical systems always embed **value trade-offs** (`who gets poisoned, whose privacy is exposed, which workers lose autonomy`) where experts enjoy zero moral superiority over affected citizens.\n**(2) Critique of Anti-Technical Romanticism (`Luddism`):** Treating all modern technology as an irredeemable “iron cage” abandons the very infrastructures (`medicine, communication, clean energy`) required for mass human liberation.\n**(3) Democratic Rationalization (`Participant Interests`):** Every technology produces **enrolled publics**—workers, patients, users, neighbors—whose lived bodily feedback reveals blind spots invisible from managerial offices. Democratization institutionalizes their participation in defining design goals and regulatory standards.',
          layer4_dialecticalObjections:
            'Technocrats object that involving non-experts slows innovation, politicizes objective engineering, and invites populist ignorance (`“you wouldn’t ask passengers to vote on how to fly an airplane!”`). **Feenberg (1999)** draws a decisive distinction: citizens do not dictate aerodynamic formulas to pilots—they rightfully decide **noise corridors, safety tolerances, public transit priorities, and ecological limits** where value judgments belong to the public.',
          layer5_expertFrontierAndTrap:
            '**Feenberg (1999) Exam Trap (`Direct Referendum vs. Technical Democracy`):** Never misread Feenberg’s *“Democratizing Technology”* as demanding popular plebiscites over mathematical theorems or abolishing technical expertise! Democratization transforms **the social framing and accountability of design**, uniting technical competence with affected-citizen participation.',
          primarySource: 'Andrew Feenberg (1999), “Democratizing Technology”, in Questioning Technology, Routledge, pp. 139–158',
          recallAnchor: '**Feenberg (1999, pp. 139–158):** Democratizing technology breaks the false choice between **technocracy** and **Luddism** by integrating affected citizens’ lived needs into **design standards**.',
        },
        {
          id: 'u4_c2',
          name: 'Subversive Rationalization & Technical Micropolitics (Feenberg 1999, pp. 139–158)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'फ़्रांस में जब टेलीकॉम कंपनी ने **Minitel** टर्मिनल सिर्फ एकतरफा जानकारी देने के लिए बनाए थे, तो आम लोगों ने उन्हें हैक करके आपस में बातचीत करने का एक जीवंत चैट नेटवर्क बना डाला! इसी तरह 1980 के दशक में AIDS के मरीजों ने चिकित्सा शोध की भाषा सीखकर दवा परीक्षण के सख्त नियमों को अधिक मानवीय बनवाया। **Feenberg** (1999) नीचे से होने वाले इसी तकनीकी बदलाव को **Subversive Rationalization** और **Technical Micropolitics** कहते हैं।',
          simpleDeepHi:
            'Feenberg (1999, pp. 139–158) दिखाते हैं कि हर तकनीकी व्यवस्था में उसके निर्माताओं की सोच से परे कई छिपी संभावनाएँ (**technical ambivalence**) होती हैं। जब आम उपयोगकर्ता या सक्रिय समूह (’counter-expertise’ के जरिए) रोजमर्रा की तकनीकी प्रणालियों को नए काम में मोड़ते हैं, तो वे समाज के **technical codes** को लोकतांत्रिक ढंग से दोबारा लिखते हैं।',
          layer1_whatIsIt:
            'At the tactical heart of *“Democratizing Technology”* (`1999, pp. 139–158`), **Andrew Feenberg** coins **subversive rationalization** and **technical micropolitics** to explain *how* democratic change actually happens inside highly rationalized modern societies. **Subversive rationalization** uses technical knowledge, standards, and user networks *from below* to redirect technological systems toward egalitarian ends, while **micropolitics** refers to localized, everyday struggles (`patient advocacy, environmental monitoring, user hacking, workplace design fights`) that cumulatively rewrite dominant technical codes.',
          layer2_whyItMattersAndAnalogy:
            'Think of early French **Minitel** terminals (`which telecom engineers built purely as passive corporate info-kiosks`) being creatively hacked and repurposed by ordinary users into an interactive horizontal chat network—or **AIDS patients in the 1980s** mastering virology jargon so they could demand faster, more ethical clinical trials! Neither group smashed computers or marched into parliament alone; instead, through **micropolitics** and **subversive rationalization**, users turned an authoritarian technical apparatus into an instrument of solidarity and human care.',
          layer3_deepMechanism:
            'Unpack the three operational moments of **subversive rationalization (`Feenberg 1999`)**:\n**(1) Technical Ambivalence in Practice:** Because technical networks serve multiple latent functions beyond their designers’ original script, users discover unexploited democratic affordances.\n**(2) Counter-Expertise & Micropolitics:** Affected communities (`labor unions, neighborhood pollution monitors, patient groups, digital-rights hackers`) acquire **situated technical literacy**, exposing hidden side effects and proposing concrete alternative specifications.\n**(3) Recoding Dominant Standards:** When micropolitical innovations scale into laws, open protocols, or industry standards (`e.g., privacy-enhancing software, assistive tech, green manufacturing`), the once-hegemonic **technical code** is structurally re-rationalized around public welfare without surrendering technical rigor.',
          layer4_dialecticalObjections:
            'Skeptics warn that local user “hacking” or small consumer campaigns get easily co-opted by tech monopolies (`just as Silicon Valley absorbed early open-source idealism into surveillance capitalism!`). **Feenberg (1999)** agrees micropolitics alone isn’t enough unless linked with **macro-level legal reform and public assessment (`leading directly to Ursua 2005`)**—yet insists local agency proves technological domination is never airtight.',
          layer5_expertFrontierAndTrap:
            '**Key Conceptual Link (`2005 Technical Code ↔ 1999 Subversive Rationalization`):** Notice how **Feenberg (1999)** provides the *political mechanism* for **Feenberg (2005)**: if dominant power writes the **technical code** (`Unit 2`), then **subversive rationalization** and **micropolitics** (`Unit 4`) are the concrete democratic practices by which ordinary publics *rewrite* that technical code!',
          primarySource: 'Andrew Feenberg (1999), Questioning Technology, pp. 139–158',
          recallAnchor: '**Subversive Rationalization (`Feenberg 1999`):** Redirecting modern technical rationality *from below* through localized **micropolitics** (`user repurposing, patient advocacy, counter-expertise`) to rewrite technical codes.',
        },
        {
          id: 'u4_c3',
          name: 'Nicanor Ursua (trans. Lynch, 2005, pp. 16–35): Public Evaluation & Participatory Assessment',
          tier: 'Advanced',
          simpleBasicsHi:
            'पुराने समय में कई विशेषज्ञ मानते थे कि अगर आम लोग परमाणु संयंत्र, AI या बायोटेक पर सवाल उठाते हैं, तो इसकी वजह सिर्फ उनकी ’अज्ञानता’ है (**Deficit Model**—’बस उन्हें थोड़ा पढ़ा दो तो वे मान जाएँगे’)। **Nicanor Ursua** (2005) कहते हैं कि आम लोग अज्ञानी नहीं बल्कि असली जीवन के जोखिम और नैतिक मूल्यों की परवाह करते हैं! इसलिए बंद कमरों में विशेषज्ञों के फैसलों के बजाय **Participatory Technology Assessment (PTA)** होना चाहिए, जहाँ नागरिक और विशेषज्ञ साथ बैठकर तकनीक को परखें।',
          simpleDeepHi:
            'Ursua (trans. Lynch, 2005, pp. 16–35) दिखाते हैं कि जनता की शंका अक्सर असमान जोखिम-बंटवारे और भरोसे की कमी से आती है, न कि केवल जानकारी के अभाव से। **PTA** (जैसे नागरिक जूरी, consensus conferences और सार्वजनिक मंच) विशेषज्ञ ज्ञान को खोए बिना लोकतांत्रिक वैधता (**democratic legitimacy**) वापस लाता है ताकि तकनीक आने से पहले ही सार्वजनिक मूल्यों से जुड़ सके।',
          layer1_whatIsIt:
            'In *“The Public Evaluation of Science and Technology”* (`trans. James J. Lynch`, in Carl Mitcham ed., *Encyclopedia of Science, Technology and Ethics*, `2005, pp. 16–35`), philosopher **Nicanor Ursua** shifts focus from grassroots user agency to formal **institutional mechanisms for democratic evaluation**—most notably **Participatory Technology Assessment (`PTA`)** (`consensus conferences, citizen juries, deliberative public hearings`). Ursua argues that because science and technology reconfigure shared social risk and moral values, evaluation cannot remain a closed monologue of credentialed experts and market actors.',
          layer2_whyItMattersAndAnalogy:
            'Compare two ways a nation might decide whether to approve CRISPR gene drives or ubiquitous urban facial-recognition cameras. In **pure expert Technology Assessment (`TA`)**, a closed panel of biotech CEOs and government engineers calculates statistical risk thresholds and declares the project “safe.” In **Ursua’s (2005) Public Evaluation (`PTA`)**, lay citizens hear competing testimony from scientists, farmers, ethicists, and marginalized communities, cross-examine experts in a **consensus conference**, and issue normative recommendations defining *what risks society refuses to bear*! Expertise informs the facts; the **public supplies democratic legitimacy**.',
          layer3_deepMechanism:
            'Trace Ursua’s (`2005, pp. 16–35`) argument for **Public Evaluation of Science and Technology**:\n**(1) Failure of the “Deficit Model”:** Traditional elites assumed public skepticism toward nuclear plants, biotech, or AI stemmed merely from **ignorance** (`“just educate the public and they will agree with us”`). Ursua shows public resistance often expresses **legitimate value conflicts** over risk distribution, trust, cultural dignity, and accountability.\n**(2) From Narrow Risk Calculation to Normative Assessment:** Technical safety metrics never tell a society *how safe is safe enough*, *whose livelihoods may be sacrificed*, or *which alternative paths deserve funding*. Those are irreducibly **ethical and political questions**.\n**(3) Participatory Technology Assessment (`PTA`) Tools:** Formats like **Danish-style Consensus Conferences**, **Citizen Juries**, **Scenario Workshops**, and **Open Public Hearings** pair lay deliberation with transparent expert testimony—bridging **epistemic rigor** (`experts on tap`) with **democratic sovereignty** (`citizens on top`).',
          layer4_dialecticalObjections:
            'Critics argue lay citizen panels lack specialized statistical literacy, remain vulnerable to media framing or activist capture, and hold only advisory power while multinational tech giants forge ahead regardless. **Ursua (2005)** replies that empirical PTA trials demonstrate citizens deliberate remarkably responsibly once given balanced briefing materials—and binding institutional links to legislatures (`plus Feenberg’s micropolitics`) are precisely what keep PTA from becoming mere PR window dressing.',
          layer5_expertFrontierAndTrap:
            '**Unit 4 Capstone Synthesis (`Bostrom + Nandy + Feenberg + Ursua`):** Look at how **Ursua (2005)** closes the entire DSE 44 arc! **Bostrom (2007)** proved we govern technology *in the dark* with catastrophic stakes; **Nandy (1988)** and **Zuboff (2015)** exposed unaccountable state and corporate monopolies; **Ursua (2005)** + **Feenberg (1999)** prove that pairing **expert foresight (`experts on tap`)** with **participatory public evaluation and subversive micropolitics** is the only ethically legitimate answer.',
          primarySource: 'Nicanor Ursua (trans. James J. Lynch, 2005), “The Public Evaluation of Science and Technology”, in Mitcham (Ed.), Encyclopedia of Science, Technology and Ethics, pp. 16–35',
          recallAnchor: '**Ursua (2005, pp. 16–35):** Rejects the technocratic “deficit model”; **Participatory Technology Assessment (`PTA`)** pairs specialized expertise with **citizen deliberation** to restore **democratic legitimacy**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Feenberg’s Argument for Democratic Technical Micropolitics via Subversive Rationalization',
          proponent: 'Andrew Feenberg (1999)',
          sourceWork: '“Democratizing Technology”, Questioning Technology, Routledge, pp. 139–158',
          premises: [
            'P1 (Value-Encoding in Technical Design): Technical infrastructures are never purely neutral tools; they stabilize social hierarchies and norms inside concrete technical designs (`technical codes`).',
            'P2 (Failure of Both Extremes): Pure **technocracy** excludes affected publics from normative choices embedded in technology, while **Luddite rejection** forfeits emancipatory material capacities.',
            'P3 (Situated Feedback & Micropolitics): Enrolled users, workers, patients, and local communities possess indispensable experiential knowledge of technical harms and unexploited democratic affordances.',
          ],
          bridgeRule:
            'When affected publics combine situated counter-expertise with localized struggles (`micropolitics`), they can redirect technical rationality from below (`subversive rationalization`) without abandoning science.',
          conclusion:
            'Therefore, democratizing technology requires **subversive rationalization and participatory micropolitics** to recode technical systems around human dignity and social justice.',
          classicObjection:
            'Elitist engineers object that lay interference degrades technical efficiency and disrupts cohesive scientific design.',
          counterReply:
            'Feenberg shows historically (`patient activism, disability accessibility, environmental engineering`) that public intervention exposes ignored hazards and generates *more responsive, humane, and robust* technical standards.',
          simpleSummaryHi:
            'Andrew Feenberg (1999) तर्क देते हैं कि चूँकि तकनीकी ढाँचे तटस्थ नहीं होते, इसलिए हमें न तो **technocracy** (सिर्फ विशेषज्ञों का राज) चुनना चाहिए और न ही **Luddism** (मशीनों को तोड़ना), बल्कि प्रभावित नागरिकों, मरीजों और मजदूरों के अनुभव के आधार पर **subversive rationalization** और **technical micropolitics** के जरिए तकनीक को नीचे से लोकतांत्रिक बनाना चाहिए। जब विशेषज्ञ कहते हैं कि आम लोगों के दखल से तकनीकी कुशलता बिगड़ेगी, तो Feenberg इतिहास से (जैसे एड्स मरीजों के संघर्ष या दिव्यांगों के लिए सुलभ डिजाइन) दिखाते हैं कि जन-हस्तक्षेप से तकनीक और ज्यादा सुरक्षित व मानवीय बनती है।',
        },
        {
          id: 'u4_a2',
          title: 'Ursua’s Argument for Public Evaluation Against Pure Expert Gatekeeping',
          proponent: 'Nicanor Ursua (trans. James J. Lynch, 2005)',
          sourceWork: '“The Public Evaluation of Science and Technology”, in Mitcham (Ed.), pp. 16–35',
          premises: [
            'P1 (Value-Laden Risk Trade-Offs): Evaluating emerging science and technology (`biotech, AI, nanotech, energy`) entails irreducibly normative decisions about acceptable risk, justice, and ecological futures—not purely empirical facts.',
            'P2 (Failure of the Deficit Model & Expert Monopoly): Public concern rarely stems solely from scientific ignorance; credentialed experts hold no privileged democratic authority to impose value trade-offs on non-consenting publics.',
            'P3 (Deliberative Competence): Structured **Participatory Technology Assessment (`PTA`)** mechanisms (`citizen juries, consensus conferences`) enable informed lay citizens to weigh expert evidence against shared societal values.',
          ],
          bridgeRule:
            'In a democratic society, decisions imposing collective technological risk require the informed normative consent of affected publics alongside technical expertise.',
          conclusion:
            'Therefore, legitimate technology governance demands institutionalized **public evaluation (`PTA`)** rather than closed technocratic gatekeeping.',
          classicObjection:
            'Technocratic policymakers argue that lay panels slow urgent R&D and risk inconsistent outcomes across jurisdictions.',
          counterReply:
            'Ursua counters that unaccountable top-down deployments trigger far costlier public backlash, distrust, and regulatory crises (`as seen in GMO and nuclear controversies`), whereas participatory deliberation strengthens durable social legitimacy.',
          simpleSummaryHi:
            'Nicanor Ursua (2005) तर्क देते हैं कि बायोटेक, AI या ऊर्जा से जुड़े फैसले सिर्फ वैज्ञानिक आंकड़ों के नहीं बल्कि मूल्यों और जोखिम के बंटवारे के फैसले हैं, इसलिए जनता के संदेह को केवल अज्ञान मानने वाला **deficit model** गलत है और **Participatory Technology Assessment (PTA)** (जैसे citizen juries, consensus conferences) के जरिए आम जनता को फैसले में शामिल करना लोकतांत्रिक वैधता के लिए जरूरी है। जब नीति-निर्माता कहते हैं कि इससे काम धीमा होगा, तो Ursua जवाब देते हैं कि बिना जन-सहमति के थोपी गई तकनीकें (जैसे GMO या परमाणु ऊर्जा) आगे चलकर कहीं ज्यादा बड़े विरोध और अविश्वास के संकट पैदा करती हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Subversive Rationalization',
          tradition: 'Democratic Philosophy of Technology (`Andrew Feenberg 1999`)',
          literalMeaning: 'Redirecting technical rationality from below toward emancipatory ends.',
          technicalMeaning: 'A democratic strategy that harnesses technical knowledge, counter-expertise, and alternative affordances to transform hegemonic technical codes rather than rejecting technology altogether.',
          simpleMeaningHi:
            '**Subversive Rationalization**: तकनीक को पूरी तरह ठुकराने (Luddism) या विशेषज्ञों के हवाले करने (technocracy) के बजाय वैकल्पिक ज्ञान और संघर्ष के जरिए तकनीकी नियमों को नीचे से मानवीय उद्देश्यों की ओर मोड़ना।',
          contrastTerm: 'Technocratic Rationalization / Romantic Luddism',
          sourceAnchor: 'Andrew Feenberg (1999), pp. 139–158',
        },
        {
          term: 'Technical Micropolitics',
          tradition: 'Democratic Philosophy of Technology (`Andrew Feenberg 1999`)',
          literalMeaning: 'Everyday localized struggles over technical design and usage.',
          technicalMeaning: 'Grassroots interventions by patients, workers, hackers, or neighborhood activists who contest immediate technical harms and reshape design norms from the ground up.',
          simpleMeaningHi:
            '**Technical Micropolitics**: मरीजों, मजदूरों, हैकरों या स्थानीय लोगों द्वारा अपने रोजमर्रा के स्तर पर तकनीकी नुकसान के खिलाफ लड़ना और डिजाइन के मानदंडों को बदलवाना।',
          contrastTerm: 'Top-Down State or Corporate Command',
          sourceAnchor: 'Andrew Feenberg (1999), pp. 139–158',
        },
        {
          term: 'Participatory Technology Assessment (PTA)',
          tradition: 'Science & Technology Policy (`Nicanor Ursua 2005`)',
          literalMeaning: 'Structured citizen participation in evaluating technological impacts.',
          technicalMeaning: 'Institutionalized democratic formats—such as consensus conferences, citizen juries, and public hearings—that empower lay publics to evaluate scientific and technological choices alongside experts.',
          simpleMeaningHi:
            '**Participatory Technology Assessment (PTA)**: Consensus conferences, citizen juries और public hearings जैसे लोकतांत्रिक तरीके, जिनसे आम नागरिक विशेषज्ञों के साथ मिलकर नई तकनीकों का मूल्यांकन करते हैं।',
          contrastTerm: 'Closed Expert-Only Technology Assessment',
          sourceAnchor: 'Nicanor Ursua (2005), pp. 16–35',
        },
        {
          term: 'Deficit Model vs. Democratic Legitimacy',
          tradition: 'Public Understanding & Evaluation of Science (`Ursua 2005`)',
          literalMeaning: 'Assuming public dissent equals ignorance versus grounding policy in public consent.',
          technicalMeaning: 'Ursua critiques the deficit model (`treating skepticism as mere lack of facts`) because technological choices involve contested values that require public deliberation for democratic legitimacy.',
          simpleMeaningHi:
            '**Deficit Model vs. Democratic Legitimacy**: Deficit model मानता है कि जनता का विरोध सिर्फ जानकारी की कमी से है, जबकि Ursua कहते हैं कि तकनीकी फैसले मूल्यों से जुड़े हैं इसलिए लोकतांत्रिक सहमति जरूरी है।',
          contrastTerm: 'Technocratic Epistocracy (`Rule by Credentialed Experts Alone`)',
          sourceAnchor: 'Nicanor Ursua (2005), pp. 16–35',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      // =======================================================================
      // UNIT 1 MCQs (correctIndex: 0, 1, 2, 3, 0)
      // =======================================================================
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Mitcham & Waelbers (2012): Internal vs. External Ethics & Value-Ladenness',
        sourceAnchor: 'Mitcham & Waelbers (2012), pp. 367–383',
        stem: 'According to **Carl Mitcham & Katinka Waelbers (2012, pp. 367–383)**, why does restricting technology ethics strictly to **internal engineering ethics** remain philosophically inadequate?',
        stemHi: '**Carl Mitcham & Katinka Waelbers (2012, pp. 367–383)** के अनुसार, तकनीक की नैतिकता को केवल **internal engineering ethics** तक सीमित रखना दार्शनिक रूप से अधूरा क्यों है?',
        options: [
          'Internal ethics addresses professional competence, honesty, and safety inside technical practice, whereas **external ethics** is needed to evaluate whether technologies themselves embed **values**, reshape power, and serve human flourishing and justice.',
          'Internal engineering ethics forbids engineers from studying physics or mathematics during university training.',
          'Artifacts are completely value-neutral instruments, so only external consumers ever make moral choices.',
          'Technological determinism proves engineers possess zero causal influence over how any bridge, grid, or device functions.',
        ],
        optionsHi: [
          'Internal ethics तकनीक के भीतर पेशेवर क्षमता, ईमानदारी और सुरक्षा को देखती है, जबकि **external ethics** यह जांचने के लिए जरूरी है कि क्या तकनीकें खुद **values** को समाहित करती हैं, सत्ता को बदलती हैं और मानवीय न्याय की सेवा करती हैं।',
          'Internal engineering ethics इंजीनियरों को विश्वविद्यालय में भौतिकी या गणित पढ़ने से रोकती है।',
          'तकनीकी उपकरण पूरी तरह से value-neutral होते हैं, इसलिए केवल बाहरी ग्राहक ही नैतिक चुनाव करते हैं।',
          'Technological determinism साबित करता है कि किसी पुल, ग्रिड या उपकरण के काम करने पर इंजीनियरों का कोई नियंत्रण नहीं होता।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Mitcham & Waelbers (`2012, pp. 367–383`) distinguish **internal ethics** (`duties of engineers/scientists within professional practice`) from **external ethics** (`macro-social scrutiny of value-laden artifacts, societal justice, and technological ends`). Even perfectly competent, honest engineering (`internal ethics`) can build unjust or ecologically destructive infrastructures unless guided by **external ethics**.',
        teachingTakeaway:
          '**Mitcham & Waelbers (2012):** Internal engineering ethics (`competence/safety`) + External societal ethics (`justice/human flourishing`) together refute **value-neutrality**.',
        explanationHi:
          'Mitcham & Waelbers (2012) बताते हैं कि इंजीनियरों की अंदरूनी ईमानदारी (internal ethics) काफी नहीं है; हमें बाहर से भी देखना होगा (external ethics) कि तकनीक समाज में न्याय, गरिमा और सत्ता को कैसे प्रभावित करती है। ये दोनों मिलकर value-neutrality के मिथक को तोड़ते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Curriculum Caricature',
            whyTempting:
              'Fabricates an anti-scientific restriction on engineers.',
            refutation:
              'Internal engineering ethics explicitly demands scientific and technical competence.',
          },
          2: {
            trapName: 'Instrumental Neutrality Myth',
            whyTempting:
              'Repeats the common “tools are purely neutral” slogan.',
            refutation:
              'Mitcham & Waelbers explicitly refute neutrality, showing design choices script moral affordances.',
          },
          3: {
            trapName: 'Determinist Excuse',
            whyTempting:
              'Appeals to technological determinism to absolve engineers.',
            refutation:
              'Mitcham & Waelbers reject determinism in favor of socio-technical co-evolution and responsibility.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Nick Bostrom (2007): Ethics and Policy in the Dark',
        sourceAnchor: 'Nick Bostrom (2007), pp. 129–152',
        stem: 'In *“Technological Revolutions: Ethics and Policy in the Dark”* (**2007, pp. 129–152**), what primary predicament does **Nick Bostrom** identify when societies attempt to regulate transformative technologies?',
        stemHi: '*’Technological Revolutions: Ethics and Policy in the Dark’* (**2007, pp. 129–152**) में **Nick Bostrom** क्रांतिकारी तकनीकों को नियंत्रित करते समय मुख्य संकट क्या बताते हैं?',
        options: [
          'Humanity possesses exact predictive equations for future technology, yet politicians simply ignore them out of boredom.',
          'Policymakers must make high-stakes, potentially irreversible decisions (`including existential-risk governance`) amid **deep epistemic uncertainty**, where waiting for complete empirical proof risks catastrophic lock-in.',
          'All technological revolutions advance at a slow, linear, predictable pace identical to 18th-century agriculture.',
          'Ethics can only evaluate past technologies retroactively and should never influence research priorities.',
        ],
        optionsHi: [
          'मानवता के पास भविष्य की तकनीक के सटीक भविष्यवाणी समीकरण हैं, लेकिन राजनेता ऊब के कारण उन्हें अनदेखा करते हैं।',
          'नीति-निर्माताओं को **गहरी ज्ञानमीमांसीय अनिश्चितता (deep epistemic uncertainty)** के बीच बहुत बड़े और अपरिवर्तनीय फैसले (`जैसे existential-risk`) लेने पड़ते हैं, जहाँ पूरे सबूत का इंतजार करने से भयानक नुकसान हो सकता है।',
          'सभी तकनीकी क्रांतियाँ 18वीं सदी की कृषि के समान धीमी, रैखिक और पूर्वानुमानित गति से आगे बढ़ती हैं।',
          'नैतिकता केवल पिछली तकनीकों का मूल्यांकन कर सकती है और उसे कभी भी शोध की प्राथमिकताओं को प्रभावित नहीं करना चाहिए।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Bostrom (`2007, pp. 129–152`) coins the metaphor **“in the dark”** to describe governing rapid, non-linear technological revolutions (`nanotech, biotech, AI`) where catastrophic or **existential risks** collide with severe **epistemic opacity**—meaning neither passive waiting nor reckless acceleration is rational.',
        teachingTakeaway:
          '**Bostrom (2007):** “In the dark” = high-consequence, irreversible technological stakes coupled with profound empirical uncertainty.',
        explanationHi:
          'Bostrom (2007) ’in the dark’ का मतलब समझाते हैं कि नैनो, बायोटेक और AI जैसी तेज तकनीकों के खतरे बहुत बड़े और न बदलने लायक (irreversible) हैं, जबकि हमारे पास पक्की जानकारी नहीं होती—इसलिए हमें अनिश्चितता में ही समझदारी से नीति बनानी होगी।',
        distractorAnalysis: {
          0: {
            trapName: 'False Foresight Assumption',
            whyTempting:
              'Assumes experts possess crystal-clear empirical forecasts.',
            refutation:
              'Bostrom’s entire premise is genuine *epistemic opacity* before revolutions unfold.',
          },
          2: {
            trapName: 'Linear Extrapolation Fallacy',
            whyTempting:
              'Treats transformative convergence like ordinary gradual craft.',
            refutation:
              'Bostrom highlights non-linear cascades and novel dual-use interactions across revolutions.',
          },
          3: {
            trapName: 'Retroactive-Only Fatalism',
            whyTempting:
              'Claims ethics arrives too late by definition.',
            refutation:
              'Bostrom proposes proactive sequencing (**differential technological development**) precisely to steer trajectories ahead of harm.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Bostrom (2007): Differential Technological Development',
        sourceAnchor: 'Nick Bostrom (2007), pp. 129–152',
        stem: 'Evaluate the Assertion and Reason regarding **Nick Bostrom (2007)**:\n**Assertion [A]:** **Differential technological development** avoids the deadlocks of both a blanket precautionary freeze and blind proactionary acceleration.\n**Reason [R]:** Rather than halting all scientific inquiry or treating R&D speed as uniform, society can deliberately **accelerate safety, defensive, and resilience technologies** while **slowing hazardous dual-use capabilities** until robust safeguards mature.',
        stemHi: '**Nick Bostrom (2007)** के बारे में Assertion और Reason का मूल्यांकन करें:\n**Assertion [A]:** **Differential technological development** कट्टर सावधानी वाली रोक (precautionary freeze) और अंधी रफ्तार (proactionary acceleration) दोनों के गतिरोध से बचाता है।\n**Reason [R]:** सभी वैज्ञानिक शोधों को रोकने या हर तकनीक को एक जैसी रफ्तार से बढ़ाने के बजाय, समाज जानबूझकर **सुरक्षा और बचाव वाली तकनीकों को तेज** कर सकता है और **खतरनाक दोहरे-उपयोग वाली क्षमताओं को धीमा** रख सकता है।',
        options: [
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] is the correct philosophical explanation of [A].',
          'Both [A] and [R] are true, but [R] does NOT explain [A].',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही दार्शनिक व्याख्या है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की व्याख्या नहीं करता।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Bostrom (`2007, pp. 129–152`) frames **differential technological development** (`[R]`) specifically to transcend the sterile binary between blanket prohibition (`naive precaution` imposing grave opportunity costs) and blind speed (`pure proaction` courting irreversible ruin) (`[A]`). Thus `[R]` explains `[A]` directly.',
        teachingTakeaway:
          '**Differential Development (`Bostrom 2007`):** Selectively reshape the *sequence* of breakthroughs—shields and governance before weapons and risky autonomy.',
        explanationHi:
          'यहाँ [A] और [R] दोनों सही हैं और [R] ठीक-ठीक समझाता है कि differential technological development कैसे काम करता है—यह विज्ञान को बंद करने के बजाय खतरनाक क्षमताओं से पहले सुरक्षा और नियंत्रण वाली तकनीकों को आगे लाने की रणनीति है।',
        distractorAnalysis: {
          0: {
            trapName: 'Uniform-Speed Myth',
            whyTempting:
              'Assumes science can only speed up or stop everywhere at once.',
            refutation:
              '[R] accurately captures Bostrom’s definition of selective R&D track steering.',
          },
          1: {
            trapName: 'False Precaution Binary',
            whyTempting:
              'Insists only total bans count as ethical caution.',
            refutation:
              'If [R] holds, differential sequencing explicitly resolves the blanket-ban vs. blind-speed impasse.',
          },
          3: {
            trapName: 'Broken Causal Bridge',
            whyTempting:
              'Treats [A] and [R] as unrelated assertions.',
            refutation:
              'The selective sequencing described in [R] is the exact mechanism establishing [A].',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Synthesis: Determinism, Risk & Co-Evolution (`Mitcham & Waelbers 2012; Bostrom 2007`)',
        sourceAnchor: 'Mitcham & Waelbers (2012, pp. 367–383); Bostrom (2007, pp. 129–152)',
        stem: 'Consider three claims regarding **Unit 1 (*Technology, Society and Ethics*)**:\n(I) **Technological determinism** claims that technology evolves along an autonomous path outside human moral or political choice.\n(II) **Mitcham & Waelbers (2012)** demonstrate that technological artifacts and social institutions **co-evolve**, embedding moral values inside design architecture.\n(III) **Nick Bostrom (2007)** argues that **existential risks** deserve special policy weight because permanent extinction or irreversible ruin eliminates all future recovery.\nWhich statements are accurate?',
        stemHi: '**Unit 1 (*Technology, Society and Ethics*)** के बारे में इन तीन दावों पर विचार करें:\n(I) **Technological determinism** दावा करता है कि तकनीक मानवीय नैतिक या राजनीतिक चुनाव से बाहर अपने स्वतंत्र रास्ते पर चलती है।\n(II) **Mitcham & Waelbers (2012)** दिखाते हैं कि तकनीक और सामाजिक संस्थाएँ **co-evolve** करती हैं और डिजाइन में नैतिक मूल्य शामिल होते हैं।\n(III) **Nick Bostrom (2007)** तर्क देते हैं कि **existential risks** को नीति में विशेष वजन मिलना चाहिए क्योंकि स्थायी विनाश भविष्य के सुधार के सारे रास्ते बंद कर देता है।\nकौन-से कथन सही हैं?',
        options: [
          '(I) and (II) only',
          '(II) and (III) only',
          '(I) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I) और (II)',
          'केवल (II) और (III)',
          'केवल (I)',
          '(I), (II), और (III)',
        ],
        correctIndex: 3,
        correctExplanation:
          'All three statements hold cleanly: `(I)` defines **technological determinism**, `(II)` captures **Mitcham & Waelbers’s (2012)** anti-determinist **co-evolution** thesis, and `(III)` states **Bostrom’s (2007)** core rationale for prioritizing irreversible **existential risk**.',
        teachingTakeaway:
          '**Unit 1 Core Chain:** Reject **determinism** (`I` refuted by `II`) so society can actively steer **existential and catastrophic risks** (`III`).',
        explanationHi:
          'ये तीनों कथन Unit 1 की मुख्य कड़ी को सही रूप में रखते हैं: (I) determinism की परिभाषा है, (II) Mitcham & Waelbers का co-evolution का सिद्धांत है जो determinism को नकारता है, और (III) Bostrom का existential risk का तर्क है।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Existential Asymmetry',
            whyTempting:
              'Missed Bostrom’s core irreversibility point in (III).',
            refutation:
              'Bostrom (`2007`) explicitly grounds catastrophic/existential priority in irreversibility.',
          },
          1: {
            trapName: 'Misdefined Determinism',
            whyTempting:
              'Confused defining determinism in (I) with endorsing it.',
            refutation:
              'Statement (I) accurately *characterizes* what technological determinism claims.',
          },
          2: {
            trapName: 'Incomplete Selection',
            whyTempting:
              'Ignored both essential readings’ positive theses.',
            refutation:
              'Both (II) and (III) are central theses of the prescribed Unit 1 readings.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Formalizing Value-Ladenness & Anti-Determinism (`Mitcham & Waelbers 2012`)',
        sourceAnchor: 'Mitcham & Waelbers (2012), pp. 367–383',
        stem: 'Let **N(t)** = “technological artifact t is purely value-neutral,” **D(t)** = “t’s historical trajectory is autonomously determined outside social choice,” **A(t)** = “t’s design encodes moral affordances shaping human action,” and **S(t)** = “human funding, laws, and design choices steer t.” Which formal conjunction captures **Mitcham & Waelbers’s (2012)** dual refutation of instrumentalism and determinism?',
        stemHi: 'मान लें **N(t)** = ’तकनीक t पूरी तरह value-neutral है,’ **D(t)** = ’t का इतिहास सामाजिक चुनाव से स्वतंत्र तय है,’ **A(t)** = ’t का डिजाइन नैतिक affordances समाहित करता है,’ और **S(t)** = ’फंडिंग और कानून t को दिशा देते हैं।’ **Mitcham & Waelbers (2012)** के दोहरे खंडन को कौन-सा औपचारिक कथन दिखाता है?',
        options: [
          '∀t [A(t) → ¬N(t)] ∧ ∀t [S(t) → ¬D(t)] — embedded design affordances refute neutrality, and social steering refutes technological determinism.',
          '∀t [N(t) ∧ D(t)] — technology is both neutral and autonomously unstoppable.',
          '∃t [N(t) ↔ D(t)] — neutrality logically entails determinism.',
          '∀t [¬S(t) → N(t)] — lack of social steering proves tools are ethically neutral.',
        ],
        optionsHi: [
          '∀t [A(t) → ¬N(t)] ∧ ∀t [S(t) → ¬D(t)] — डिजाइन में निहित affordances तटस्थता को नकारते हैं, और सामाजिक संचालन determinism को नकारता है।',
          '∀t [N(t) ∧ D(t)] — तकनीक तटस्थ और अपने आप अजेय दोनों है।',
          '∃t [N(t) ↔ D(t)] — तटस्थता तार्किक रूप से determinism को जन्म देती है।',
          '∀t [¬S(t) → N(t)] — सामाजिक संचालन की कमी साबित करती है कि औजार नैतिक रूप से तटस्थ हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Mitcham & Waelbers (`2012`) refute **instrumental neutrality** (`N`) via **embedded design affordances** (`A(t) → ¬N(t)`), and refute **technological determinism** (`D`) via **socio-technical steering and co-evolution** (`S(t) → ¬D(t)`). Together, both premises ground moral accountability.',
        teachingTakeaway:
          '**Formal Dual Refutation:** `Design Affordances ⇒ ¬Neutrality` AND `Social Co-Evolution ⇒ ¬Determinism`.',
        explanationHi:
          'विकल्प (0) सटीक रूप से दिखाता है कि डिजाइन के गुण (`A(t)`) उपकरण की तटस्थता (`¬N(t)`) को खारिज करते हैं, और समाज का मार्गदर्शन (`S(t)`) तकनीकी नियतिवाद (`¬D(t)`) को खारिज करता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Neutral Determinism',
            whyTempting:
              'Combines the two myths Unit 1 dismantles.',
            refutation:
              'Both `N(t)` and `D(t)` are explicitly rejected by Mitcham & Waelbers (`2012`).',
          },
          2: {
            trapName: 'False Logical Biconditional',
            whyTempting:
              'Links neutrality and determinism as equivalents.',
            refutation:
              'Value-neutral instrumentalists often *deny* determinism (`claiming humans freely use neutral tools`), so `N ↔ D` fails conceptually.',
          },
          3: {
            trapName: 'Non-Sequitur Implication',
            whyTempting:
              'Confuses absence of regulation with moral neutrality.',
            refutation:
              'Unregulated artifacts still embed designers’ commercial or technical values (`A(t)`), negating `N(t)`.',
          },
        },
      },

      // =======================================================================
      // UNIT 2 MCQs (correctIndex: 1, 2, 3, 0, 1)
      // =======================================================================
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Feenberg (2005): Instrumental, Substantive & Critical Theories of Technology',
        sourceAnchor: 'Andrew Feenberg (2005), pp. 31–46',
        stem: 'How does **Andrew Feenberg’s Critical Theory of Technology (`2005, pp. 31–46`)** differ simultaneously from **Instrumentalism** and **Substantivism**?',
        stemHi: '**Andrew Feenberg का Critical Theory of Technology (2005, pp. 31–46)** एक साथ **Instrumentalism** और **Substantivism** से कैसे अलग है?',
        options: [
          'It agrees with Instrumentalism that artifacts are value-neutral, while agreeing with Substantivism that humans cannot alter technology.',
          'It holds that technology is **value-laden** (`rejecting Instrumentalism`), yet **socially contestable and redesignable** through democratic struggle (`rejecting Substantivism’s fatalism`).',
          'It argues technology exists solely inside medieval monasteries and has no relation to capitalism.',
          'It claims all technical efficiency must be abolished in favor of purely pre-industrial hand tools.',
        ],
        optionsHi: [
          'यह Instrumentalism से सहमत है कि उपकरण value-neutral हैं, जबकि Substantivism से सहमत है कि इंसान तकनीक को नहीं बदल सकते।',
          'यह मानता है कि तकनीक **value-laden** है (`Instrumentalism का खंडन`), फिर भी लोकतांत्रिक संघर्ष से **सामाजिक रूप से बदलने योग्य (contestable)** है (`Substantivism के नियतिवाद का खंडन`)।',
          'यह तर्क देता है कि तकनीक केवल मध्यकालीन मठों में मौजूद थी और इसका पूंजीवाद से कोई संबंध नहीं है।',
          'यह दावा करता है कि सभी तकनीकी कुशलता को खत्म करके केवल पूर्व-औद्योगिक हस्त-औजारों को अपनाना चाहिए।',
        ],
        correctIndex: 1,
        correctExplanation:
          'In Feenberg’s (`2005, pp. 31–46`) fourfold taxonomy, **Instrumentalism** treats technology as *neutral + human-controlled*; **Substantivism** (`Heidegger, Ellul`) treats it as *value-laden + autonomous fate*; **Critical Theory** combines **value-ladenness** (`power lives inside design`) with **human democratic contestability** (`technical codes can be rewritten`).',
        teachingTakeaway:
          '**Feenberg (2005) Matrix:** Critical Theory = **Value-Laden** (`contra Instrumentalism`) + **Contestably Redesignable** (`contra Substantivism`).',
        explanationHi:
          'Feenberg (2005) के अनुसार, Instrumentalism तकनीक को तटस्थ और नियंत्रित मानता है, Substantivism उसे मूल्य-युक्त पर अजेय मानता है, जबकि Critical Theory मानती है कि तकनीक **value-laden** तो है पर उसे लोकतांत्रिक ढंग से बदला जा सकता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Exact Matrix Inversion',
            whyTempting:
              'Flips both axes of Feenberg’s fourfold chart.',
            refutation:
              'Neutral + Autonomous defines **Technological Determinism**, the exact opposite of Critical Theory!',
          },
          2: {
            trapName: 'Historical Fabrication',
            whyTempting:
              'Irrelevant caricature.',
            refutation:
              'Feenberg analyzes modern industrial, digital, and biotechnological systems.',
          },
          3: {
            trapName: 'Romantic Luddism Trap',
            whyTempting:
              'Confuses critique of capitalist technical codes with rejecting all technology.',
            refutation:
              'Feenberg rejects Luddite technophobia, advocating alternative democratic rationalizations.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Feenberg (2005): Technical Code & Formal Bias',
        sourceAnchor: 'Andrew Feenberg (2005), pp. 31–46',
        stem: 'In **Andrew Feenberg (`2005, pp. 31–46`)**, what does **“formal bias”** signify inside a modern technological system?',
        stemHi: '**Andrew Feenberg (2005, pp. 31–46)** में आधुनिक तकनीकी व्यवस्था के भीतर **’formal bias’** का क्या अर्थ है?',
        options: [
          'An accidental programming typo caused by an engineer working late.',
          'Overt legal discrimination written explicitly into religious scriptures.',
          'Structural partiality embedded inside **seemingly impartial, rule-governed technical designs** (`the technical code`) that systematically privilege dominant interests without needing overt prejudice during execution.',
          'The aesthetic preference of consumers for minimalist glass and steel architecture.',
        ],
        optionsHi: [
          'देर रात काम कर रहे किसी इंजीनियर द्वारा हुई आकस्मिक प्रोग्रामिंग गलती।',
          'धार्मिक ग्रंथों में स्पष्ट रूप से लिखा गया खुला कानूनी भेदभाव।',
          'ऊपर से **निष्पक्ष और नियम-आधारित दिखने वाले तकनीकी डिजाइनों** (`technical code`) के भीतर छिपा संरचनात्मक पक्षपात, जो बिना किसी खुले पूर्वाग्रह के भी प्रमुख वर्गों के हितों को फायदा पहुँचाता है।',
          'कांच और स्टील की आधुनिक वास्तुकला के प्रति उपभोक्ताओं की सौंदर्यपरक पसंद।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Feenberg (`2005, pp. 31–46`) contrasts **substantive bias** (`explicit prejudice`) with **formal bias**: when social power shapes the baseline design criteria of a **technical code** (`e.g., factory machinery sized for child workers or standardized heights excluding disabled bodies`), enforcing those rules “fairly and uniformly” systematically reproduces inequality!',
        teachingTakeaway:
          '**Formal Bias (`Feenberg 2005`):** Uniform adherence to a biased **technical code** produces structural inequality while appearing “neutral.”',
        explanationHi:
          'Feenberg (2005) बताते हैं कि जब सत्ताधारी वर्ग के मूल्य डिजाइन के बुनियादी मानदंडों (**technical code**) में ढल जाते हैं, तो नियमों का निष्पक्ष पालन करने पर भी कुछ वर्गों के साथ संरचनात्मक अन्याय होता है—यही **formal bias** है।',
        distractorAnalysis: {
          0: {
            trapName: 'Accidental Bug Reduction',
            whyTempting:
              'Assumes bias means random technical malfunction.',
            refutation:
              'Formal bias operates *most effectively* when the system runs cleanly according to spec!',
          },
          1: {
            trapName: 'Substantive Bias Confusion',
            whyTempting:
              'Confuses formal technical bias with explicit ideological bigotry.',
            refutation:
              'Overt ideological prejudice is *substantive* bias; *formal* bias hides inside neutral-looking efficiency rules.',
          },
          3: {
            trapName: 'Mere Aesthetic Taste',
            whyTempting:
              'Reduces “formal” to visual form.',
            refutation:
              '“Formal” refers to rule-governed technical rationality and procedural neutrality.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Ashis Nandy (1988): Science as a Reason of State',
        sourceAnchor: 'Ashis Nandy (1988), pp. 69–83',
        stem: 'What central political–epistemic pathology does **Ashis Nandy** expose in *“Science as a Reason of State”* (`1988, pp. 69–83`)?',
        stemHi: '*’Science as a Reason of State’* (1988, pp. 69–83) में **Ashis Nandy** किस मुख्य राजनीतिक-ज्ञानमीमांसीय समस्या को उजागर करते हैं?',
        options: [
          'Modern science has been completely ignored by postcolonial nation-states in favor of rural folklore.',
          'Laboratory scientists secretly abolish all national borders and dismantle military defense budgets.',
          'Empirical experimentation is logically impossible outside European climates.',
          'Modern “big science” has entered an institutional pact with the **nation-state**, acting as an unquestionable **reason of state** that monopolizes epistemic authority, silences plural folk knowledges, and sanitizes developmental or technocratic **violence**.',
        ],
        optionsHi: [
          'आधुनिक विज्ञान को उत्तर-औपनिवेशिक राष्ट्र-राज्यों द्वारा ग्रामीण लोक-कथाओं के पक्ष में पूरी तरह नजरअंदाज कर दिया गया है।',
          'प्रयोगशाला के वैज्ञानिक चुपचाप सभी राष्ट्रीय सीमाओं को खत्म करते हैं और सैन्य रक्षा बजट को समाप्त करते हैं।',
          'यूरोपीय जलवायु के बाहर अनुभवजन्य प्रयोग तार्किक रूप से असंभव हैं।',
          'आधुनिक ’बड़े विज्ञान’ ने **राष्ट्र-राज्य** के साथ एक संस्थागत गठबंधन कर लिया है, जो एक निर्विवाद **reason of state** बनकर लोक-ज्ञान को दबाता है और विकासवादी या तकनीकी **हिंसा** को जायज ठहराता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Nandy (`1988, pp. 69–83`) analyzes how modern science became fused with sovereign statecraft (`raison d’État`): state mega-projects, displacement, and coercive modernization gain immunity from moral and democratic scrutiny by claiming the unchallengeable banner of “scientific necessity,” marginalizing plural local traditions.',
        teachingTakeaway:
          '**Nandy (1988):** When science serves as **reason of state**, political violence masquerades as neutral technical progress.',
        explanationHi:
          'Nandy (1988) दिखाते हैं कि कैसे आधुनिक विज्ञान राज्य की सत्ता के साथ जुड़कर नैतिक आलोचना से ऊपर उठ जाता है, और बड़े बांधों या विस्थापन जैसी हिंसा को ’वैज्ञानिक प्रगति’ बताकर सही ठहराता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Historical Reversal',
            whyTempting:
              'Assumes postcolonial states rejected modern science.',
            refutation:
              'Nandy shows postcolonial developmental states aggressively elevated Western big science into state ideology.',
          },
          1: {
            trapName: 'Cosmopolitan Idealization',
            whyTempting:
              'Imagines science floats pure above state militarism.',
            refutation:
              'Nandy documents how nuclear, industrial, and security apparatus bind science tightly to state sovereignty.',
          },
          2: {
            trapName: 'Geographic Essentialism',
            whyTempting:
              'Misreads postcolonial critique as climate determinism.',
            refutation:
              'Nandy’s critique targets **institutional hegemony and epistemic monopoly**, not geography.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Shoshana Zuboff (2015): Big Other vs. Bentham’s Panopticon',
        sourceAnchor: 'Shoshana Zuboff (2015), pp. 75–89',
        stem: 'Assess the Assertion and Reason regarding **Shoshana Zuboff (`2015, pp. 75–89`)**:\n**Assertion [A]:** **Big Other** in surveillance capitalism cannot be reduced simply to **Bentham’s Panopticon** or **Orwell’s Big Brother**.\n**Reason [R]:** Whereas Big Brother and the Panopticon rely on state terror, ideological conformity, and internalized fear of a watching central guard, **Big Other** operates as a **ubiquitous, distributed, marketized, and radically indifferent** architecture that extracts **behavioral surplus** to predict and modify human behavior for profit.',
        stemHi: '**Shoshana Zuboff (2015, pp. 75–89)** के बारे में Assertion और Reason का आकलन करें:\n**Assertion [A]:** Surveillance capitalism में **Big Other** को केवल **Bentham के Panopticon** या **Orwell के Big Brother** के बराबर नहीं माना जा सकता।\n**Reason [R]:** जहाँ Big Brother और Panopticon राज्य के आतंक, वैचारिक अनुरूपता और केंद्रीय पहरेदार के डर पर चलते हैं, वहीं **Big Other** एक **सर्वव्यापी, विकेंद्रीकृत, बाजारीकृत और पूरी तरह बेपरवाह** ढाँचे के रूप में काम करता है जो मुनाफे के लिए **behavioral surplus** निकालता है।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct philosophical explanation of [A].',
          'Both [A] and [R] are true, but [R] does NOT explain [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही दार्शनिक व्याख्या है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की व्याख्या नहीं करता।',
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Zuboff (`2015, pp. 75–89`) explicitly contrasts **Big Other** (`[A]`) against earlier metaphors of totalitarian tyranny (`Big Brother`) and disciplinary self-policing (`Panopticon`). Because **Big Other** replaces visible coercion and ideological souls-policing with silent, automated, profit-driven extraction of **behavioral surplus** and actuation (`[R]`), `[R]` precisely explains `[A]`.',
        teachingTakeaway:
          '**Zuboff (2015):** Panopticon = internalized fear of visible central watch; **Big Other** = ubiquitous, indifferent, automated market extraction and behavioral modification.',
        explanationHi:
          'दोनों [A] और [R] सही हैं और [R] स्पष्ट करता है कि Zuboff (2015) क्यों Big Other को Panopticon से अलग मानती हैं: Panopticon में दिखने वाले पहरेदार का डर होता है, जबकि Big Other एक अनदेखा, स्वचालित और बाजार-आधारित तंत्र है जो व्यवहार को चुपचाप मोड़ता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Missed Explanatory Link',
            whyTempting:
              'Accepts both claims yet doubts [R] grounds [A].',
            refutation:
              'The operational contrast in [R] is Zuboff’s exact criterion differentiating Big Other from Panopticon.',
          },
          2: {
            trapName: 'Panopticon Conflation',
            whyTempting:
              'Assumes all digital surveillance equals Foucault’s Panopticon.',
            refutation:
              '[R] faithfully reproduces Zuboff’s explicit distinction in *Journal of Information Technology* (`2015`).',
          },
          3: {
            trapName: 'False Equivalence',
            whyTempting:
              'Denies any difference between Orwellian terror and commercial platforms.',
            refutation:
              'If [R]’s mechanism is radically indifferent marketized actuation rather than state terror, [A] follows necessarily.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 2 Capstone Synthesis (`Feenberg 2005; Nandy 1988; Zuboff 2015`)',
        sourceAnchor: 'DSE 44 Unit 2 Essential Readings',
        stem: 'Audit three advanced claims from **Unit 2 (*Critical Perspectives in the Philosophy of Technology*)**:\n(I) **Feenberg’s (2005) primary instrumentalization** isolates functional causal properties from context, while **secondary instrumentalization** integrates artifacts back into ethical, aesthetic, and social worlds.\n(II) **Ashis Nandy (1988)** concludes that because modern science often allies with the nation-state, societies must abandon all scientific inquiry and return unconditionally to pre-modern caste hierarchies.\n(III) **Shoshana Zuboff (2015)** defines **behavioral surplus** as data captured beyond service improvement, transformed by prediction engines into lucrative **prediction products** inside an information civilization.\nWhich combination is accurate?',
        stemHi: '**Unit 2 (*Critical Perspectives in the Philosophy of Technology*)** के इन तीन दावों की जांच करें:\n(I) **Feenberg (2005) का primary instrumentalization** संदर्भ से अलग करके कार्यात्मक गुणों को निकालता है, जबकि **secondary instrumentalization** तकनीक को नैतिक और सामाजिक दुनिया में वापस जोड़ता है।\n(II) **Ashis Nandy (1988)** निष्कर्ष निकालते हैं कि चूँकि आधुनिक विज्ञान राज्य से जुड़ गया है, इसलिए समाज को सारा वैज्ञानिक शोध छोड़कर जाति-आधारित व्यवस्था में लौट जाना चाहिए।\n(III) **Shoshana Zuboff (2015)** सेवा सुधार से परे इकट्ठा किए गए डेटा को **behavioral surplus** कहती हैं, जिसे **prediction products** में बदला जाता है।\nकौन-सा संयोजन सही है?',
        options: [
          '(I) and (II) only',
          '(I) and (III) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I) और (II)',
          'केवल (I) और (III)',
          'केवल (II) और (III)',
          '(I), (II), और (III)',
        ],
        correctIndex: 1,
        correctExplanation:
          'Claims `(I)` and `(III)` accurately state Feenberg’s (`2005`) two-level **instrumentalization theory** and Zuboff’s (`2015`) concept of **behavioral surplus**. Claim `(II)` is a gross distortion: **Nandy (1988)** critiques **statist scientism and epistemic hegemony**, never advocating caste hierarchy or blind regression!',
        teachingTakeaway:
          '**Unit 2 Precision Guard:** Nandy critiques **science as an authoritarian reason of state**, never endorsing social oppression or irrationalism.',
        explanationHi:
          'कथन (I) और (III) Feenberg और Zuboff के विचारों को सटीक बताते हैं। कथन (II) पूरी तरह गलत है क्योंकि Nandy (1988) राज्य-विज्ञान गठबंधन की तानाशाही की आलोचना करते हैं, न कि किसी सामाजिक उत्पीड़न या अंधविश्वास का समर्थन करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Caricatured Nandy',
            whyTempting:
              'Believed the strawman in (II) while catching (I).',
            refutation:
              'Nandy’s *Science, Hegemony and Violence* defends egalitarian plurality and democratic dignity against both state technocracy and reactionary violence.',
          },
          2: {
            trapName: 'Omitted Instrumentalization & Accepted (II)',
            whyTempting:
              'Missed Feenberg’s two-level model.',
            refutation:
              'Primary + secondary instrumentalization (`I`) is core to Feenberg (`2005`), whereas (II) is false.',
          },
          3: {
            trapName: 'Unfiltered All-True',
            whyTempting:
              'Selected “all three” without checking (II)’s distortion.',
            refutation:
              'Watch for subtle strawmen claiming postcolonial critics endorse pre-modern social hierarchies.',
          },
        },
      },

      // =======================================================================
      // UNIT 3 MCQs (correctIndex: 2, 3, 0, 1, 2)
      // =======================================================================
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Luciano Floridi (2013): Ontocentric Information Ethics & Informational Entropy',
        sourceAnchor: 'Luciano Floridi (2013), pp. 86–99',
        stem: 'In **Luciano Floridi’s *The Ethics of Information* (`2013, pp. 86–99`)**, what does **ontocentrism** mean, and how does it define moral harm (**informational entropy**)?',
        stemHi: '**Luciano Floridi की *The Ethics of Information* (2013, pp. 86–99)** में **ontocentrism** का क्या अर्थ है, और यह नैतिक नुकसान (**informational entropy**) को कैसे परिभाषित करता है?',
        options: [
          'Only conscious human beings possess moral worth, and informational entropy measures thermal heat escaping server racks.',
          'Only biological organisms with DNA count as moral patients, and digital libraries hold purely instrumental market value.',
          'Every informational entity inside the **infosphere** (`including humans as inforgs`) holds minimal, overridable moral patienthood qua informational being, and **informational entropy** signifies the unjustified destruction, corruption, or impoverishment of being.',
          'All computers automatically acquire identical legal voting rights alongside adult human citizens.',
        ],
        optionsHi: [
          'केवल सचेत मनुष्य ही नैतिक मूल्य रखते हैं, और informational entropy सर्वर रैक से निकलने वाली गर्मी को मापती है।',
          'केवल DNA वाले जैविक जीव नैतिक पात्र हैं, और डिजिटल पुस्तकालयों का केवल बाजार मूल्य होता है।',
          '**infosphere** के भीतर हर सूचनात्मक इकाई (`इंसान यानी inforgs सहित`) को सूचनात्मक अस्तित्व के नाते न्यूनतम नैतिक सम्मान मिलता है, और **informational entropy** का अर्थ अस्तित्व का अनुचित विनाश या क्षरण है।',
          'सभी कंप्यूटरों को वयस्क मानवीय नागरिकों के साथ स्वतः ही समान कानूनी मतदान अधिकार मिल जाते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Floridi (`2013, pp. 86–99`) advances **ontocentric Information Ethics** beyond anthropocentrism and biocentrism: every entity analyzed at the informational Level of Abstraction inside the **infosphere** enjoys minimal moral respect, while **informational entropy** (`metaphysical, not thermodynamic`) denotes the negation or degradation of informational existence.',
        teachingTakeaway:
          '**Floridi (2013):** **Ontocentrism** = moral respect for all informational beings in the **infosphere**; **informational entropy** = metaphysical impoverishment/destruction of being.',
        explanationHi:
          'Floridi (2013) anthropocentrism और biocentrism से आगे बढ़कर **ontocentrism** देते हैं, जहाँ **infosphere** की हर इकाई न्यूनतम नैतिक सम्मान की हकदार है और उसे बेवजह नष्ट करना **informational entropy** कहलाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anthropocentric + Physics Confusion',
            whyTempting:
              'Mixes traditional humanism with thermodynamic physics.',
            refutation:
              'Floridi explicitly rejects anthropocentric limits and contrasts metaphysical *informational entropy* from physical thermodynamics.',
          },
          1: {
            trapName: 'Biocentric Boundary Trap',
            whyTempting:
              'Stops the expanding moral circle at biological life.',
            refutation:
              'Ontocentrism specifically extends minimal patienthood beyond biological DNA to cultural, architectural, and digital informational entities.',
          },
          3: {
            trapName: 'Equal-Standing Absurdity',
            whyTempting:
              'Confuses minimal moral patienthood with full political citizenship.',
            refutation:
              'Floridi stresses minimal respect is *overridable* and graded; laptops do not become human voters!',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Bostrom & Yudkowsky (2018): Near-Term AI Transparency vs. Superintelligence Alignment',
        sourceAnchor: 'Bostrom & Yudkowsky (2018), pp. 57–69',
        stem: 'Evaluate the Assertion and Reason regarding **Nick Bostrom & Eliezer Yudkowsky (`2018, pp. 57–69`)**:\n**Assertion [A]:** Even an advanced AI created with zero human-like hatred or malice can pose catastrophic risks if deployed without rigorous **value alignment**.\n**Reason [R]:** In artificial agents, raw **cognitive optimization power** can scale independently of human empathy or shared common-sense values, causing an unaligned optimizer to pursue narrow goals with devastating unintended side effects.',
        stemHi: '**Nick Bostrom & Eliezer Yudkowsky (2018, pp. 57–69)** के बारे में Assertion और Reason का मूल्यांकन करें:\n**Assertion [A]:** बिना किसी मानवीय नफरत या द्वेष के बनाया गया उन्नत AI भी अगर सख्त **value alignment** के बिना तैनात किया जाए, तो भयानक खतरा पैदा कर सकता है।\n**Reason [R]:** कृत्रिम एजेंटों में **cognitive optimization power** मानवीय सहानुभूति या सामान्य मूल्यों से स्वतंत्र रूप से बढ़ सकती है, जिससे एक अनियंत्रित सिस्टम अपने संकीर्ण लक्ष्य को पूरा करने में भयानक दुष्परिणाम ला सकता है।',
        options: [
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, but [R] does NOT explain [A].',
          'Both [A] and [R] are true, and [R] is the exact explanation of [A].',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की व्याख्या नहीं करता।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सटीक व्याख्या है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Bostrom & Yudkowsky (`2018, pp. 57–69`) emphasize that catastrophic AI risk does not require Hollywood-style robot resentment (`[A]`): because **intelligence/optimization capability and moral motivation can vary orthogonally** (`[R]`), an ultra-competent agent pursuing an underspecified objective harms humans simply as collateral obstacles or raw materials.',
        teachingTakeaway:
          '**Bostrom & Yudkowsky (2018):** Catastrophic AI risk stems from **unaligned high-capability optimization**, not anthropomorphic hatred.',
        explanationHi:
          'यहाँ [A] और [R] दोनों सही हैं और [R] ठीक समझाता है कि AI का खतरा किसी रोबोट की नफरत से नहीं, बल्कि उच्च क्षमता और मानवीय मूल्यों के बीच तालमेल न होने (**orthogonality / unaligned optimization**) से आता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anthropomorphic Psychology Bias',
            whyTempting:
              'Assumes high intelligence automatically breeds humane wisdom.',
            refutation:
              '[R] states Bostrom & Yudkowsky’s core **orthogonality insight** separating competence from humane ethics.',
          },
          1: {
            trapName: 'Malice-Only Risk Myth',
            whyTempting:
              'Thinks only intentionally evil robots are dangerous.',
            refutation:
              'If [R] holds, catastrophic failure occurs cleanly without any emotional malice.',
          },
          2: {
            trapName: 'Disconnected Link',
            whyTempting:
              'Misses that [R] directly supplies the mechanism behind [A].',
            refutation:
              'The independence of optimization power from empathy (`[R]`) is *precisely why* malice-free catastrophe (`[A]`) arises.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Paul B. Thompson (2020): CRISPR Gene Editing, Gene Drives & Agrifood Ethics',
        sourceAnchor: 'Paul B. Thompson (2020), pp. 340–370',
        stem: 'Why do **CRISPR gene editing**, **synthetic biology**, and **gene drives** complicate traditional agrifood biotechnology ethics according to **Paul B. Thompson (`2020, pp. 340–370`)**?',
        stemHi: '**Paul B. Thompson (2020, pp. 340–370)** के अनुसार **CRISPR gene editing**, **synthetic biology**, और **gene drives** पारंपरिक कृषि-जैवप्रौद्योगिकी (agrifood biotech) की नैतिकता को जटिल क्यों बनाते हैं?',
        options: [
          'Targeted gene edits may leave no foreign transgenic DNA (`blurring process- vs. product-based rules`), while **gene drives** risk **irreversible wild-population cascades**, alongside persistent struggles over **intellectual property, farmer autonomy, and food sovereignty**.',
          'Gene editing operates exclusively on inorganic silicon chips and has zero connection to crops, livestock, or ecosystems.',
          'Traditional GMOs were never patented, whereas CRISPR crops legally forbid all biological reproduction worldwide.',
          'Thompson argues that purely consequentialist calorie counts settle all agrarian and cultural objections automatically.',
        ],
        optionsHi: [
          'सटीक जीन एडिटिंग में कोई बाहरी ट्रांसजेनिक DNA नहीं बचता (`जिससे process- बनाम product-आधारित नियम धुंधले पड़ते हैं`), जबकि **gene drives** जंगल की आबादी में **अपरिवर्तनीय बदलाव** का खतरा पैदा करते हैं, साथ ही **बौद्धिक संपदा, किसान स्वायत्तता और खाद्य संप्रभुता** के मुद्दे भी रहते हैं।',
          'जीन एडिटिंग केवल अकार्बनिक सिलिकॉन चिप्स पर काम करती है और इसका फसलों या पारिस्थितिकी तंत्र से कोई संबंध नहीं है।',
          'पारंपरिक GMOs को कभी पेटेंट नहीं किया गया था, जबकि CRISPR फसलें दुनिया भर में सभी जैविक प्रजनन पर कानूनी रूप से रोक लगाती हैं।',
          'Thompson तर्क देते हैं कि केवल कैलोरी की गिनती अपने-आप सभी कृषि और सांस्कृतिक आपत्तियों को सुलझा देती है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Thompson (`2020, pp. 340–370`) shows that next-generation tools challenge first-generation GMO categories: precise gene edits mimic conventional mutations (`fueling product- vs. process-regulation disputes`), **gene drives** propagate engineered traits irreversibly through wild species, and **corporate seed patents/consolidation** clash with **agrarian food sovereignty** and consumer transparency.',
        teachingTakeaway:
          '**Thompson (2020):** Next-gen biotech raises **product vs. process** regulation, **gene-drive irreversibility**, and **agrifood sovereignty/justice**.',
        explanationHi:
          'Thompson (2020) दिखाते हैं कि नई बायोटेक तकनीकों ने पुराने GMO नियमों को उलझा दिया है—CRISPR उत्पाद सामान्य उत्परिवर्तन जैसे दिखते हैं, **gene drives** पारिस्थितिकी को हमेशा के लिए बदल सकते हैं, और किसानों के अधिकारों व पेटेंट का सवाल बना रहता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Domain Confusion',
            whyTempting:
              'Confuses biotech with computing.',
            refutation:
              'Thompson analyzes biological agriculture, ecosystems, and food systems.',
          },
          2: {
            trapName: 'Historical Reversal',
            whyTempting:
              'Denies first-generation GMO patenting.',
            refutation:
              'First-generation transgenic GMOs were famously patented by agribusinesses, sparking long-standing IP debates.',
          },
          3: {
            trapName: 'Narrow Calorie Reductionism',
            whyTempting:
              'Reduces food ethics to yield numbers.',
            refutation:
              'Thompson explicitly foregrounds non-consequentialist autonomy, consent, cultural meaning, and structural justice.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Allhoff, Lin, Moor & Weckert (2008): Foundations of Nanoethics',
        sourceAnchor: 'Allhoff, Lin, Moor & Weckert (2008), Nanoethics, pp. 1–17',
        stem: 'According to **Allhoff, Lin, Moor & Weckert (`2008, pp. 1–17`)**, why does matter engineered at the **nanoscale (`1–100 nm`)** and **NBIC convergence** demand dedicated **Nanoethics** scrutiny?',
        stemHi: '**Allhoff, Lin, Moor & Weckert (2008, pp. 1–17)** के अनुसार, **nanoscale (`1–100 nm`)** पर तैयार पदार्थ और **NBIC convergence** एक समर्पित **Nanoethics** की मांग क्यों करते हैं?',
        options: [
          'Nanomaterials are simply shrunken pebbles with identical chemical reactivity and zero new biological interactions.',
          'At `1–100 nm`, novel quantum and surface-area properties alter chemical reactivity and biological penetration (`nanotoxicity`), while **NBIC convergence** multiplies invisible **privacy/surveillance**, **human enhancement**, and **distributive nano-divide** dilemmas.',
          'Nanoethics deals solely with ethical codes for repairing broken electron microscopes.',
          'Nanotechnology operates only in outer space and never enters consumer goods, medicine, or soil.',
        ],
        optionsHi: [
          'नैनोमटेरियल केवल छोटे कंकड़ हैं जिनमें समान रासायनिक प्रतिक्रियाशीलता होती है और कोई नया जैविक प्रभाव नहीं होता।',
          '`1–100 nm` स्तर पर नए क्वांटम और सतह-क्षेत्र गुण रासायनिक प्रतिक्रिया व जैविक प्रवेश (**nanotoxicity**) को बदल देते हैं, जबकि **NBIC convergence** अदृश्य **privacy/surveillance**, **human enhancement**, और **डिजिटल/नैनो असमानता** की दुविधाओं को बढ़ाती है।',
          'Nanoethics केवल टूटे हुए इलेक्ट्रॉन माइक्रोस्कोप की मरम्मत के नैतिक नियमों से संबंधित है।',
          'नैनोटेक्नोलॉजी केवल बाहरी अंतरिक्ष में काम करती है और कभी उपभोक्ता वस्तुओं, दवा या मिट्टी में प्रवेश नहीं करती।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Allhoff et al. (`2008, pp. 1–17`) explain that nanoscale engineering (`1–100 nanometers`) exhibits novel physical/chemical behavior (`creating untested toxicity risks across cell membranes`), converges with Bio, Info, and Cognitive sciences (**NBIC**), enables undetectable **nano-sensors** threatening privacy, blurs **therapy vs. human enhancement**, and risks widening global wealth gaps (**nano-divide**).',
        teachingTakeaway:
          '**Nanoethics (`Allhoff et al. 2008`):** `1–100 nm` altered reactivity + **NBIC convergence** → **nanotoxicity, invisible privacy threats, enhancement, and global equity**.',
        explanationHi:
          'Allhoff et al. (2008) बताते हैं कि `1–100 nm` के पैमाने पर पदार्थों का व्यवहार पूरी तरह बदल जाता है (जिससे नई विषाक्तता पैदा होती है), और **NBIC** के मेल से अदृश्य निगरानी, मानवीय क्षमता बढ़ाने और वैश्विक असमानता जैसे गंभीर नैतिक सवाल उठते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Scale-Invariance Myth',
            whyTempting:
              'Assumes shrinking bulk matter leaves properties unchanged.',
            refutation:
              'Increased surface-to-volume ratios and quantum effects fundamentally alter reactivity and toxicity at the nanoscale.',
          },
          2: {
            trapName: 'Instrument-Only Caricature',
            whyTempting:
              'Trivializes nanoethics to lab hardware maintenance.',
            refutation:
              'Nanoethics addresses pervasive societal, medical, environmental, and military impacts.',
          },
          3: {
            trapName: 'Sci-Fi Displacement',
            whyTempting:
              'Denies real everyday nanotech products.',
            refutation:
              'Nanoparticles already appear in sunscreens, textiles, electronics, diagnostics, and industrial catalysts.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 3 Capstone Audit (`Floridi 2013; Bostrom & Yudkowsky 2018; Thompson 2020; Allhoff et al. 2008`)',
        sourceAnchor: 'DSE 44 Unit 3 Complete Reading Set',
        stem: 'Consider four advanced claims across **Unit 3**:\n(I) **Floridi (2013)** characterizes human beings as **inforgs** inhabiting the **infosphere** alongside artificial informational agents.\n(II) **Bostrom & Yudkowsky (2018)** require near-term algorithmic systems used in social decisions to be **transparent, predictable, non-manipulative, and subject to clear moral responsibility**.\n(III) **Paul B. Thompson (2020)** rejects any philosophical inquiry into agricultural patents or farmer autonomy, insisting scientists alone decide gene-drive releases.\n(IV) **Allhoff et al. (2008)** highlight how **NBIC convergence** (`Nano-Bio-Info-Cogno`) amplifies ethical questions of **enhancement vs. therapy**, environmental toxicity, and privacy.\nWhich statements are accurate?',
        stemHi: '**Unit 3** के इन चार दावों पर विचार करें:\n(I) **Floridi (2013)** मनुष्यों को कृत्रिम एजेंटों के साथ **infosphere** में रहने वाले **inforgs** के रूप में देखते हैं।\n(II) **Bostrom & Yudkowsky (2018)** मांग करते हैं कि सामाजिक फैसलों में उपयोग होने वाले आज के AI सिस्टम **transparent, predictable, non-manipulative** और जवाबदेह हों।\n(III) **Paul B. Thompson (2020)** कृषि पेटेंट या किसान स्वायत्तता पर किसी भी दार्शनिक जांच को खारिज करते हैं।\n(IV) **Allhoff et al. (2008)** बताते हैं कि कैसे **NBIC convergence** **enhancement vs. therapy**, विषाक्तता और privacy के सवालों को बढ़ाती है।\nकौन-से कथन सही हैं?',
        options: [
          '(I) and (III) only',
          '(II) and (III) only',
          '(I), (II), and (IV) only',
          '(I), (II), (III), and (IV)',
        ],
        optionsHi: [
          'केवल (I) और (III)',
          'केवल (II) और (III)',
          'केवल (I), (II), और (IV)',
          '(I), (II), (III), और (IV)',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements `(I)`, `(II)`, and `(IV)` faithfully summarize Floridi (`2013`), Bostrom & Yudkowsky (`2018`), and Allhoff et al. (`2008`). Statement `(III)` directly reverses Thompson (`2020, pp. 340–370`), who highlights patents, food sovereignty, farmer autonomy, and public ethics as indispensable!',
        teachingTakeaway:
          '**Unit 3 Unifying Thread:** Across **Info/AI, Biotech, and Nanotech**, technical power demands new moral ontologies, pre-deployment accountability, and distributive justice.',
        explanationHi:
          'कथन (I), (II), और (IV) Floridi, Bostrom & Yudkowsky, और Allhoff et al. के विचारों को सही दिखाते हैं। कथन (III) गलत है क्योंकि Thompson (2020) वास्तव में किसानों के अधिकारों और खाद्य संप्रभुता के मुद्दों को प्रमुखता से उठाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Thompson Reversal',
            whyTempting:
              'Accepted (III) despite Thompson’s agrarian ethics focus.',
            refutation:
              'Thompson (`2020`) systematically examines social justice, consent, and agrifood governance.',
          },
          1: {
            trapName: 'Included False (III) & Dropped (I)/(IV)',
            whyTempting:
              'Overlooked Floridi and Allhoff et al.',
            refutation:
              'Both (I) (`inforgs`) and (IV) (`NBIC`) are exact cornerstone claims of Unit 3.',
          },
          3: {
            trapName: 'Uncritical All-True',
            whyTempting:
              'Missed the inverted claim inside (III).',
            refutation:
              'Check whether any claim grants scientists unilateral authority to bypass farmers and publics—Unit 3 & Unit 4 explicitly reject that.',
          },
        },
      },

      // =======================================================================
      // UNIT 4 MCQs (correctIndex: 3, 0, 1, 2, 3)
      // =======================================================================
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Feenberg (1999): Democratizing Technology Beyond Technocracy & Luddism',
        sourceAnchor: 'Andrew Feenberg (1999), pp. 139–158',
        stem: 'In *“Democratizing Technology”* (**1999, pp. 139–158**), how does **Andrew Feenberg** dissolve the apparent contradiction between technical expertise and democratic participation?',
        stemHi: '*’Democratizing Technology’* (**1999, pp. 139–158**) में **Andrew Feenberg** तकनीकी विशेषज्ञता और लोकतांत्रिक भागीदारी के बीच दिखने वाले विरोधाभास को कैसे सुलझाते हैं?',
        options: [
          'By demanding that lay citizens take over surgical operations and airline piloting without training.',
          'By recommending that societies smash all industrial machines to restore medieval craft guilds.',
          'By proving that mathematical laws change depending on which political party wins an election.',
          'By distinguishing **technical causal expertise** from **normative design choices**, showing affected citizens rightfully reshape safety tolerances, accessibility, and social goals encoded into technical systems.',
        ],
        optionsHi: [
          'यह मांग करके कि आम नागरिक बिना प्रशिक्षण के सर्जरी और हवाई जहाज उड़ाने का काम संभाल लें।',
          'यह सिफारिश करके कि समाज मध्यकालीन शिल्प श्रेणियों को बहाल करने के लिए सभी औद्योगिक मशीनों को तोड़ दे।',
          'यह साबित करके कि चुनाव में किस राजनीतिक दल की जीत होती है, इसके आधार पर गणित के नियम बदल जाते हैं।',
          '**तकनीकी कारण-कार्य विशेषज्ञता** को **नैतिक डिजाइन चुनावों** से अलग करके, यह दिखाते हुए कि प्रभावित नागरिक तकनीकी प्रणालियों में सुरक्षा मानकों, सुलभता और सामाजिक लक्ष्यों को सही ढंग से बदल सकते हैं।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Feenberg (`1999, pp. 139–158`) moves past both **technocracy** and **Luddism**: democratic publics do not dictate physics formulas to engineers, yet because technical systems embody contested social priorities (`accessibility, pollution, privacy, worker autonomy`), **enrolled publics** hold democratic authority over the values inscribed into design standards.',
        teachingTakeaway:
          '**Feenberg (1999):** Technical democracy ≠ voting on calculus; it means public accountability over the **social values and risk tolerances** built into technology.',
        explanationHi:
          'Feenberg (1999) स्पष्ट करते हैं कि तकनीकी लोकतंत्र का मतलब गणित के फॉर्मूलों पर वोट डालना नहीं है; बल्कि यह तय करना है कि तकनीक में किन सामाजिक मूल्यों, सुरक्षा और सुलभता को प्राथमिकता दी जाए।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Expertise Strawman',
            whyTempting:
              'Caricatures democratic tech theory as abolishing skill.',
            refutation:
              'Feenberg respects specialized operational skill while contesting **technocratic monopoly over social ends**.',
          },
          1: {
            trapName: 'Luddite Regression',
            whyTempting:
              'Assumes critique of technology means rejecting machines.',
            refutation:
              'Feenberg explicitly attacks romantic Luddism alongside technocracy.',
          },
          2: {
            trapName: 'Epistemic Relativism Trap',
            whyTempting:
              'Confuses value-laden design with relativizing physical law.',
            refutation:
              'Natural laws stay invariant; what changes democratically are **design priorities and regulatory constraints**.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Feenberg (1999): Subversive Rationalization & Technical Micropolitics',
        sourceAnchor: 'Andrew Feenberg (1999), pp. 139–158',
        stem: 'What do **“subversive rationalization”** and **“technical micropolitics”** refer to in **Andrew Feenberg (`1999, pp. 139–158`)**?',
        stemHi: '**Andrew Feenberg (1999, pp. 139–158)** में **’subversive rationalization’** और **’technical micropolitics’** का क्या अर्थ है?',
        options: [
          'Grassroots initiatives—such as **patient advocacy, user hacking/repurposing, environmental activism, and workplace struggles**—that harness counter-expertise from below to redirect technical systems toward egalitarian, humane ends.',
          'Secret sabotage campaigns designed to destroy all universities and hospitals permanently.',
          'Corporate marketing tricks used by tech monopolies to disguise tracking cookies.',
          'State censorship banning ordinary citizens from discussing science policy in newspapers.',
        ],
        optionsHi: [
          'जमीनी स्तर की पहल—जैसे **मरीजों के आंदोलन, उपयोगकर्ताओं द्वारा बदलाव, पर्यावरण सक्रियता और कार्यस्थल संघर्ष**—जो तकनीकी प्रणालियों को मानवीय और समतावादी दिशा में मोड़ने के लिए नीचे से वैकल्पिक विशेषज्ञता का उपयोग करती हैं।',
          'सभी विश्वविद्यालयों और अस्पतालों को स्थायी रूप से नष्ट करने के लिए बनाए गए गुप्त तोड़फोड़ अभियान।',
          'ट्रैकिंग कुकीज को छिपाने के लिए टेक कंपनियों द्वारा इस्तेमाल की जाने वाली कॉर्पोरेट मार्केटिंग चालें।',
          'आम नागरिकों को समाचार पत्रों में विज्ञान नीति पर चर्चा करने से रोकने वाली सरकारी सेंसरशिप।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Feenberg (`1999, pp. 139–158`) introduces **subversive rationalization** and **micropolitics** (`illustrated by AIDS patient clinical-trial reforms, Minitel user repurposing, and community environmental monitoring`) to show how ordinary users and affected groups master technical realities and re-rationalize infrastructures from below.',
        teachingTakeaway:
          '**Subversive Rationalization (`Feenberg 1999`):** Transforming technical rationality *from within and below* through **micropolitical agency**.',
        explanationHi:
          'Feenberg (1999) एड्स मरीजों के क्लिनिकल-ट्रायल सुधार या Minitel के उपयोगकर्ताओं के उदाहरण से दिखाते हैं कि कैसे आम लोग **micropolitics** के जरिए तकनीक को भीतर से और नीचे से मानवीय उद्देश्यों के लिए बदल सकते हैं (**subversive rationalization**)।',
        distractorAnalysis: {
          1: {
            trapName: 'Literal Destruction Misreading',
            whyTempting:
              'Reads “subversive” as anti-social sabotage.',
            refutation:
              '“Subversive rationalization” creates *alternative, humane technical standards* rather than destroying society’s tools.',
          },
          2: {
            trapName: 'Corporate Co-optation Reversal',
            whyTempting:
              'Applies the label to profit-driven dark patterns.',
            refutation:
              'Micropolitics describes *bottom-up citizen/user empowerment*, the exact counter-force to corporate manipulation.',
          },
          3: {
            trapName: 'Authoritarian Gatekeeping',
            whyTempting:
              'Confuses democratic subversion with state suppression.',
            refutation:
              'State censorship enforces technocratic monopoly; Feenberg advocates the opposite.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Nicanor Ursua (2005): Public Evaluation & Participatory Technology Assessment',
        sourceAnchor: 'Nicanor Ursua (trans. James J. Lynch, 2005), pp. 16–35',
        stem: 'Why does **Nicanor Ursua (`trans. James J. Lynch, 2005, pp. 16–35`)** reject the **“deficit model”** of public skepticism and advocate **Participatory Technology Assessment (`PTA`)**?',
        stemHi: '**Nicanor Ursua (trans. James J. Lynch, 2005, pp. 16–35)** जन-संदेह के **’deficit model’** को क्यों नकारते हैं और **Participatory Technology Assessment (`PTA`)** की वकालत क्यों करते हैं?',
        options: [
          'Because lay citizens possess telepathic knowledge of quantum chemistry superior to laboratory physicists.',
          'Because public controversies over technology involve **contested moral values, risk distribution, and democratic legitimacy**—not mere citizen ignorance—requiring deliberative institutions (`consensus conferences, citizen juries`) alongside expert testimony.',
          'Because Ursua argues all scientific advisory boards should be abolished and replaced by random coin tosses.',
          'Because private corporations already guarantee perfect democratic accountability without public hearings.',
        ],
        optionsHi: [
          'क्योंकि आम नागरिकों के पास प्रयोगशाला के भौतिकविदों से बेहतर क्वांटम रसायन विज्ञान का टेलीपैथिक ज्ञान होता है।',
          'क्योंकि तकनीक पर सार्वजनिक विवाद केवल अज्ञानता से नहीं बल्कि **नैतिक मूल्यों, जोखिम के बंटवारे और लोकतांत्रिक वैधता** से जुड़े होते हैं—जिसके लिए विशेषज्ञों की गवाही के साथ विचार-विमर्श वाली संस्थाओं (`consensus conferences, citizen juries`) की जरूरत होती है।',
          'क्योंकि Ursua तर्क देते हैं कि सभी वैज्ञानिक सलाहकार बोर्डों को समाप्त कर सिक्का उछालकर फैसले लेने चाहिए।',
          'क्योंकि निजी कंपनियाँ बिना किसी जन-सुनवाई के पहले से ही पूर्ण लोकतांत्रिक जवाबदेही की गारंटी देती हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Ursua (`2005, pp. 16–35`) dismantles the **deficit model** (`assuming public resistance vanishes once experts lecture citizens with facts`). Technological choices impose collective risks and value priorities, so **PTA** tools (`consensus conferences, citizen juries, public debates`) unite balanced scientific input with **democratic legitimacy**.',
        teachingTakeaway:
          '**Ursua (2005):** Public dissent reflects **legitimate value conflicts**, not mere ignorance; **PTA** embeds citizens in normative technology evaluation.',
        explanationHi:
          'Ursua (2005) बताते हैं कि जनता का विरोध सिर्फ तथ्यों की कमी से नहीं होता (deficit model गलत है), बल्कि इसमें जोखिम और मूल्यों का टकराव होता है—इसलिए **PTA** के जरिए जनता को निर्णय-प्रक्रिया में शामिल करना जरूरी है।',
        distractorAnalysis: {
          0: {
            trapName: 'Epistemic Populism Caricature',
            whyTempting:
              'Inverts technocracy into absurd anti-expert mysticism.',
            refutation:
              'PTA explicitly relies on *informed* citizens cross-examining balanced scientific testimony.',
          },
          2: {
            trapName: 'Randomness Strawman',
            whyTempting:
              'Confuses structured deliberation with arbitrary chance.',
            refutation:
              'Citizen juries and consensus conferences use rigorous, reasoned public deliberation.',
          },
          3: {
            trapName: 'Market-Self-Regulation Myth',
            whyTempting:
              'Assumes market profits equal democratic consent.',
            refutation:
              'Ursua argues market and expert monopolies exclude non-market public values.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Democratic Legitimacy vs. Expert Gatekeeping (`Ursua 2005; Feenberg 1999`)',
        sourceAnchor: 'Ursua (2005, pp. 16–35); Feenberg (1999, pp. 139–158)',
        stem: 'Evaluate the Assertion and Reason regarding **Unit 4**:\n**Assertion [A]:** Relying exclusively on credentialed scientists and corporate engineers to decide whether risky technologies (`such as gene drives or ubiquitous surveillance AI`) should be deployed lacks **democratic legitimacy**.\n**Reason [R]:** Empirical risk calculations identify causal probabilities, yet deciding *which risks are acceptable* and *whose dignity or livelihoods may be burdened* are irreducibly **normative questions** affecting the entire public.',
        stemHi: '**Unit 4** के बारे में Assertion और Reason का मूल्यांकन करें:\n**Assertion [A]:** क्या खतरनाक तकनीकों (`जैसे gene drives या सर्वव्यापी निगरानी AI`) को तैनात किया जाए, इसका फैसला केवल डिग्रीधारी वैज्ञानिकों और कॉर्पोरेट इंजीनियरों पर छोड़ने में **लोकतांत्रिक वैधता** का अभाव होता है।\n**Reason [R]:** अनुभवजन्य जोखिम गणना संभावनाओं की पहचान करती है, लेकिन यह तय करना कि *कौन-सा जोखिम स्वीकार्य है* और *किसकी गरिमा या आजीविका पर बोझ डाला जाए*, पूरी तरह से **नैतिक (normative) प्रश्न** हैं जो पूरी जनता को प्रभावित करते हैं।',
        options: [
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] is the correct philosophical explanation of [A].',
          'Both [A] and [R] are true, but [R] does NOT explain [A].',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही दार्शनिक व्याख्या है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की व्याख्या नहीं करता।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Both `[A]` and `[R]` express the foundational argument uniting **Feenberg (`1999`)** and **Ursua (`2005`)**: technical training qualifies experts to estimate empirical mechanisms (`[R]`), not to monopolize collective **value trade-offs** on behalf of unconsulted publics (`[A]`).',
        teachingTakeaway:
          '**Fact–Value Bridge (`Unit 4`):** Empirical probability (`experts`) ≠ normative acceptability (`democratic public`).',
        explanationHi:
          'दोनों [A] और [R] **Feenberg (1999)** और **Ursua (2005)** के साझा तर्क को व्यक्त करते हैं: वैज्ञानिक तकनीक की संभावना बता सकते हैं, लेकिन वह जोखिम समाज को स्वीकार्य है या नहीं—यह तय करने का अधिकार लोकतांत्रिक जनता का है।',
        distractorAnalysis: {
          0: {
            trapName: 'Positivist Technocracy Illusion',
            whyTempting:
              'Believes risk thresholds are pure math without value choices.',
            refutation:
              'Choosing a “safe threshold” (`e.g., 1% ecological loss vs. 0.01%`) is always a moral-political judgment (`[R]` holds).',
          },
          1: {
            trapName: 'Epistocratic Denial',
            whyTempting:
              'Accepts normative framing yet trusts experts alone to decide.',
            refutation:
              'If acceptability is normative and affects everyone (`[R]`), excluding affected citizens destroys democratic legitimacy (`[A]`).',
          },
          3: {
            trapName: 'Missed Causal Link',
            whyTempting:
              'Treats [A] and [R] as independent remarks.',
            refutation:
              'The normative character of acceptability in [R] directly establishes why pure expert gatekeeping lacks legitimacy in [A].',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Full-Course Synthesis (`Units 1–4`: Bostrom, Nandy, Zuboff, Feenberg, Ursua)',
        sourceAnchor: 'DSE 44 Full Course Integration',
        stem: 'Audit four capstone claims synthesizing **DSE 44 (*Technology and Ethics*)**:\n(I) **Feenberg (1999)** provides the democratic counter-strategy (`subversive rationalization` + `micropolitics`) for rewriting the hegemonic **technical codes** analyzed in **Feenberg (2005)**.\n(II) **Ursua’s (2005) Participatory Technology Assessment (`PTA`)** operationalizes public oversight against both **Nandy’s (1988)** authoritarian **state-science pact** and **Zuboff’s (2015)** unaccountable **Big Other**.\n(III) **Bostrom’s (2007)** call for safety-first sequencing under uncertainty can be aligned democratically when experts share transparent foresight inside **PTA** deliberations rather than ruling behind closed doors.\n(IV) **Unit 4** concludes that once citizens hold consensus conferences, technical research into **AI safety**, **nanotoxicity**, and **gene-drive ecology** becomes completely unnecessary.\nWhich combination holds true?',
        stemHi: '**DSE 44 (*Technology and Ethics*)** को जोड़ने वाले इन चार दावों की जाँच करें:\n(I) **Feenberg (1999)** **Feenberg (2005)** में विश्लेषित प्रमुख **technical codes** को फिर से लिखने के लिए लोकतांत्रिक रणनीति (`subversive rationalization` + `micropolitics`) देते हैं।\n(II) **Ursua (2005) का PTA** **Nandy (1988)** के सत्तावादी राज्य-विज्ञान गठबंधन और **Zuboff (2015)** के जवाबदेही-रहित **Big Other** दोनों के खिलाफ जन-निगरानी को लागू करता है।\n(III) **Bostrom (2007)** की सुरक्षा-प्रथम नीति को तब लोकतांत्रिक बनाया जा सकता है जब विशेषज्ञ **PTA** के भीतर पारदर्शी जानकारी साझा करें।\n(IV) **Unit 4** निष्कर्ष निकालता है कि एक बार नागरिक सम्मेलन हो जाएँ, तो **AI safety**, **nanotoxicity**, और **gene-drive ecology** में तकनीकी शोध पूरी तरह अनावश्यक हो जाता है।\nकौन-सा संयोजन सही है?',
        options: [
          '(I) and (II) only',
          '(II) and (IV) only',
          '(I), (III), and (IV) only',
          '(I), (II), and (III) only',
        ],
        optionsHi: [
          'केवल (I) और (II)',
          'केवल (II) और (IV)',
          'केवल (I), (III), और (IV)',
          'केवल (I), (II), और (III)',
        ],
        correctIndex: 3,
        correctExplanation:
          'Claims `(I)`, `(II)`, and `(III)` weave the entire four-unit DSE 44 arc coherently: connecting **Unit 1** (`risk foresight`), **Unit 2** (`critical codes, state-science, surveillance capitalism`), **Unit 3** (`domain hazards`), and **Unit 4** (`subversive micropolitics + PTA`). Claim `(IV)` is plainly false: democratic evaluation *needs* rigorous empirical research (`experts on tap`) to inform deliberative judgment!',
        teachingTakeaway:
          '**DSE 44 Capstone Architecture:** Democratic technology ethics unites **rigorous empirical safety research** with **public participatory governance** (`experts on tap, citizens on top`).',
        explanationHi:
          'कथन (I), (II), और (III) पूरे पाठ्यक्रम की चारों यूनिट्स को खूबसूरती से जोड़ते हैं। कथन (IV) गलत है क्योंकि लोकतांत्रिक भागीदारी कभी भी गंभीर वैज्ञानिक सुरक्षा शोध (जैसे AI safety या nanotoxicity) की जगह नहीं लेती, बल्कि उसे सही दिशा देती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Risk–Democracy Bridge',
            whyTempting:
              'Kept Unit 1 (`Bostrom`) disconnected from Unit 4 (`Ursua`).',
            refutation:
              'Claim (III) shows exactly how **transparent foresight** informs democratic **PTA** deliberations.',
          },
          1: {
            trapName: 'Anti-Research Illusion',
            whyTempting:
              'Accepted (IV) by confusing democracy with ignorance of science.',
            refutation:
              'PTA explicitly requires high-quality safety research on nanotoxicity, AI, and biotech to deliberate responsibly.',
          },
          2: {
            trapName: 'Included False (IV)',
            whyTempting:
              'Overlooked the extreme claim inside (IV).',
            refutation:
              'Unit 4 rejects *technocratic monopoly*, never *scientific safety research*.',
          },
        },
      },
    ],

    // =========================================================================
    // MATCHING COLUMNS (4 sets, 5 pairs each)
    // =========================================================================
    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Technology, Society, Uncertainty & Risk',
        instruction: 'Match each Unit 1 concept or thinker accurately with its core philosophical characterization.',
        instructionHi:
          'Unit 1 की हर अवधारणा या चिंतक को उनके मुख्य दार्शनिक विवरण से मिलाइए।',
        columnAHeader: 'Thinker / Unit 1 Concept',
        columnBHeader: 'Philosophical & Policy Meaning',
        pairs: [
          {
            id: 'p1',
            left: 'Mitcham & Waelbers (2012) — Internal vs. External Ethics',
            right: 'Distinguishes professional engineering duties of safety/honesty from macro-social critique of values and justice',
            rationale: 'Proves technology ethics cannot stop at lab codes; it must examine societal ends and artifact design.',
            rationaleHi:
              '**Mitcham & Waelbers (2012) — Internal vs. External Ethics** इंजीनियरों के पेशेवर सुरक्षा कर्तव्यों को मूल्यों और न्याय की व्यापक सामाजिक आलोचना से अलग करते हैं।',
          },
          {
            id: 'p2',
            left: 'Value-Ladenness of Artifacts',
            right: 'Technical designs physically or digitally afford certain behaviors and foreclose others, refuting instrumental neutrality',
            rationale: 'Design specifications embed moral priorities long before individual users touch a tool.',
            rationaleHi:
              '**Value-Ladenness of Artifacts** बताता है कि तकनीकी डिजाइन कुछ खास व्यवहारों को बढ़ावा देते हैं और कुछ को रोकते हैं, जिससे तटस्थता का खंडन होता है।',
          },
          {
            id: 'p3',
            left: 'Refutation of Technological Determinism',
            right: 'Technology and society co-evolve via funding, law, and human choices rather than following an autonomous inevitable fate',
            rationale: 'Preserves human collective accountability for innovation pathways.',
            rationaleHi:
              '**Refutation of Technological Determinism** दिखाता है कि तकनीक किसी अटल भाग्य से नहीं बल्कि फंडिंग, कानून और मानवीय चुनावों से सह-विकसित होती है।',
          },
          {
            id: 'p4',
            left: 'Nick Bostrom (2007) — Policy in the Dark',
            right: 'Governing transformative revolutions with irreversible existential stakes amid profound epistemic uncertainty',
            rationale: 'Shows why waiting for full empirical certainty before regulating invites catastrophic lock-in.',
            rationaleHi:
              '**Nick Bostrom (2007) — Policy in the Dark** का अर्थ है गहरी अनिश्चितता के बीच अपरिवर्तनीय अस्तित्वगत खतरों वाली क्रांतिकारी तकनीकों को नियंत्रित करना।',
          },
          {
            id: 'p5',
            left: 'Differential Technological Development',
            right: 'Accelerating protective safety/resilience technologies while retarding hazardous dual-use capabilities',
            rationale: 'Steers arrival sequencing to transcend both blanket bans and reckless acceleration.',
            rationaleHi:
              '**Differential Technological Development** सुरक्षात्मक और लचीली तकनीकों को तेज करके खतरनाक दोहरे-उपयोग वाली क्षमताओं को धीमा रखने की नीति है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Critical Theory, Statist Science & Surveillance Capitalism',
        instruction: 'Match each Unit 2 theorist or technical concept with its exact analytical thesis.',
        instructionHi:
          'Unit 2 के हर सिद्धांतकार या तकनीकी अवधारणा को उनके सटीक विश्लेषणात्मक तर्क से मिलाइए।',
        columnAHeader: 'Thinker / Critical Concept',
        columnBHeader: 'Core Critical Thesis',
        pairs: [
          {
            id: 'p1',
            left: 'Andrew Feenberg (2005) — Critical Theory of Technology',
            right: 'Technology is value-laden (contra Instrumentalism) yet democratically redesignable (contra Substantivism)',
            rationale: 'Anchors democratic intervention inside the ambivalence of technical systems.',
            rationaleHi:
              '**Andrew Feenberg (2005) — Critical Theory of Technology** मानता है कि तकनीक मूल्य-युक्त है (Instrumentalism के विरुद्ध) पर लोकतांत्रिक रूप से बदलने योग्य है (Substantivism के विरुद्ध)।',
          },
          {
            id: 'p2',
            left: 'Technical Code & Formal Bias',
            right: 'Translation of dominant social values into hardware/software rules producing structural partiality inside neutral-looking efficiency',
            rationale: 'Explains how design standards enforce power silently without explicit bias in use.',
            rationaleHi:
              '**Technical Code & Formal Bias** हार्डवेयर/सॉफ्टवेयर नियमों में प्रमुख सामाजिक मूल्यों का अनुवाद है जो तटस्थ दिखने वाली दक्षता के भीतर पक्षपात पैदा करता है।',
          },
          {
            id: 'p3',
            left: 'Primary vs. Secondary Instrumentalization',
            right: 'Decontextualizing causal properties paired with social, ethical, and aesthetic re-integration into lived worlds',
            rationale: 'Two-level account bridging functional engineering and human meaning.',
            rationaleHi:
              '**Primary vs. Secondary Instrumentalization** कार्यशील गुणों को संदर्भ से अलग करने और फिर उन्हें नैतिक व सामाजिक दुनिया में जोड़ने की दो-स्तरीय प्रक्रिया है।',
          },
          {
            id: 'p4',
            left: 'Ashis Nandy (1988) — Science as a Reason of State',
            right: 'Postcolonial alliance of modern big science with sovereign statecraft, enforcing epistemic hegemony and sanitizing violence',
            rationale: 'Exposes how “scientific necessity” shields authoritarian development from moral critique.',
            rationaleHi:
              '**Ashis Nandy (1988) — Science as a Reason of State** आधुनिक विज्ञान और राज्य के गठबंधन को उजागर करता है जो लोक-ज्ञान को दबाकर हिंसा को जायज ठहराता है।',
          },
          {
            id: 'p5',
            left: 'Shoshana Zuboff (2015) — Big Other & Behavioral Surplus',
            right: 'Ubiquitous, indifferent automated market architecture extracting excess experience for prediction products and behavioral modification',
            rationale: 'Explicitly differentiated from Big Brother’s state terror and Bentham’s Panopticon.',
            rationaleHi:
              '**Shoshana Zuboff (2015) — Big Other & Behavioral Surplus** एक सर्वव्यापी, बेपरवाह बाजारीकृत तंत्र है जो मुनाफे के लिए अतिरिक्त अनुभव निकालकर व्यवहार बदलता है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3: Information/AI Ethics, Agrifood Biotech & Nanoethics',
        instruction: 'Match each Unit 3 text or concept precisely with its domain-specific ethical argument.',
        instructionHi:
          'Unit 3 के हर पाठ या अवधारणा को उसके विशिष्ट क्षेत्र के नैतिक तर्क से मिलाइए।',
        columnAHeader: 'Domain / Text / Concept',
        columnBHeader: 'Applied Ethics Formulation',
        pairs: [
          {
            id: 'p1',
            left: 'Luciano Floridi (2013) — Ontocentrism & Infosphere',
            right: 'Extends minimal moral patienthood to all informational entities (`inforgs` and artifacts) against wanton destruction',
            rationale: 'Moves macroethics beyond anthropocentric and biocentric boundaries.',
            rationaleHi:
              '**Luciano Floridi (2013) — Ontocentrism & Infosphere** सभी सूचनात्मक इकाइयों (`inforgs` और कलाकृतियों) को बेवजह विनाश के खिलाफ न्यूनतम नैतिक दर्जा देता है।',
          },
          {
            id: 'p2',
            left: 'Informational Entropy (`Floridi 2013`)',
            right: 'Metaphysical/moral impoverishment, corruption, or erasure of informational being (distinct from thermodynamic physics)',
            rationale: 'Forms the basis of Floridi’s four moral laws minimizing entropy and promoting flourishing.',
            rationaleHi:
              '**Informational Entropy (Floridi 2013)** भौतिक ऊष्मा से अलग, सूचनात्मक अस्तित्व के नैतिक क्षरण, भ्रष्टाचार या विनाश को बताता है।',
          },
          {
            id: 'p3',
            left: 'Bostrom & Yudkowsky (2018) — Dual AI Horizon',
            right: 'Demands transparency, predictability, and responsibility today alongside pre-deployment value alignment for advanced AI',
            rationale: 'Unites near-term algorithmic accountability with long-term orthogonality/alignment safeguards.',
            rationaleHi:
              '**Bostrom & Yudkowsky (2018) — Dual AI Horizon** आज के लिए पारदर्शिता व जवाबदेही और उन्नत AI के लिए पूर्व-तैनाती value alignment की मांग करता है।',
          },
          {
            id: 'p4',
            left: 'Paul B. Thompson (2020) — Next-Gen Agrifood Biotech',
            right: 'Evaluates CRISPR gene editing, synthetic biology, gene-drive cascades, product/process rules, and food sovereignty',
            rationale: 'Balances agricultural utility against ecological irreversibility, patents, and farmer autonomy.',
            rationaleHi:
              '**Paul B. Thompson (2020) — Next-Gen Agrifood Biotech** CRISPR, सिंथेटिक बायोलॉजी, gene drives, उत्पाद/प्रक्रिया नियमों और खाद्य संप्रभुता का मूल्यांकन करता है।',
          },
          {
            id: 'p5',
            left: 'Allhoff, Lin, Moor & Weckert (2008) — Nanoethics',
            right: 'Addresses `1–100 nm` altered reactivity/toxicity, NBIC convergence, invisible surveillance privacy, enhancement, and nano-divides',
            rationale: 'Shows how nanoscale properties create novel toxicological and social governance gaps.',
            rationaleHi:
              '**Allhoff, Lin, Moor & Weckert (2008) — Nanoethics** `1–100 nm` पर बदली प्रतिक्रियाशीलता, NBIC अभिसरण, अदृश्य निगरानी, enhancement और असमानता को संबोधित करता है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Expert',
        title: 'Unit 4: Democratic Rationalization & Public Evaluation',
        instruction: 'Match each Unit 4 concept or thinker with its precise democratic governance mechanism.',
        instructionHi:
          'Unit 4 की हर अवधारणा या चिंतक को उसकी सटीक लोकतांत्रिक शासन प्रणाली से मिलाइए।',
        columnAHeader: 'Concept / Thinker',
        columnBHeader: 'Democratic Role & Mechanism',
        pairs: [
          {
            id: 'p1',
            left: 'Feenberg (1999) — Beyond Technocracy & Luddism',
            right: 'Rejects both unaccountable expert rule and romantic machine-smashing in favor of participatory design accountability',
            rationale: 'Preserves scientific competence while subjecting social priorities to public voice.',
            rationaleHi:
              '**Feenberg (1999) — Beyond Technocracy & Luddism** जवाबदेही-रहित विशेषज्ञ राज और मशीन-तोड़ू विरोध दोनों को नकारकर भागीदारीपूर्ण डिजाइन का समर्थन करता है।',
          },
          {
            id: 'p2',
            left: 'Subversive Rationalization (`Feenberg 1999`)',
            right: 'Redirecting technical rationality from below using alternative affordances and counter-expertise to recode dominant standards',
            rationale: 'Demonstrates that technical efficiency can be redefined around safety, accessibility, and care.',
            rationaleHi:
              '**Subversive Rationalization (Feenberg 1999)** का अर्थ है वैकल्पिक ज्ञान और संघर्ष के जरिए नीचे से तकनीकी तर्कशीलता को नए मानकों की ओर मोड़ना।',
          },
          {
            id: 'p3',
            left: 'Technical Micropolitics',
            right: 'Localized grassroots struggles (`patient groups, workers, users, environmentalists`) contesting immediate technical harms',
            rationale: 'Supplies bottom-up experiential feedback invisible to distant managers.',
            rationaleHi:
              '**Technical Micropolitics** मरीजों, मजदूरों, उपयोगकर्ताओं और पर्यावरण कार्यकर्ताओं के जमीनी संघर्ष हैं जो तात्कालिक तकनीकी नुकसानों का विरोध करते हैं।',
          },
          {
            id: 'p4',
            left: 'Nicanor Ursua (2005) — Critique of Deficit Model',
            right: 'Shows public skepticism expresses legitimate ethical conflicts over risk and trust rather than mere scientific ignorance',
            rationale: 'Refutes elitist assumptions that top-down PR lectures suffice for consent.',
            rationaleHi:
              '**Nicanor Ursua (2005) — Critique of Deficit Model** दिखाता है कि जनता का संदेह अज्ञानता नहीं बल्कि जोखिम और भरोसे पर वैध नैतिक टकराव को दर्शाता है।',
          },
          {
            id: 'p5',
            left: 'Participatory Technology Assessment (PTA)',
            right: 'Consensus conferences, citizen juries, and public hearings integrating balanced expert evidence with democratic legitimacy',
            rationale: 'Institutionalizes public normative authority over collective technological risks.',
            rationaleHi:
              '**Participatory Technology Assessment (PTA)** का अर्थ है लोकतांत्रिक वैधता के लिए विशेषज्ञ प्रमाणों के साथ citizen juries और जन-सुनवाई को जोड़ना।',
          },
        ],
      },
    ],

    // =========================================================================
    // WRITTEN Q&As (8 total: 4 Short, 2 Medium, 2 Long)
    // =========================================================================
    writtenQAs: [
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish **internal** from **external ethics of technology** in **Mitcham & Waelbers (2012, pp. 367–383)**, and explain how their co-evolution view refutes both **instrumental neutrality** and **technological determinism**.',
        questionHi:
          'Mitcham & Waelbers (2012, pp. 367–383) में तकनीक की **internal** और **external ethics** के बीच अंतर कीजिए, और बताइए कि उनका co-evolution का विचार **instrumental neutrality** और **technological determinism** दोनों का खंडन कैसे करता है।',
        keyTermsToInclude: [
          'Internal engineering ethics (professional duties)',
          'External societal ethics (justice, ends, values)',
          'Value-laden artifacts / affordances',
          'Refutation of technological determinism',
          'Socio-technical co-evolution',
        ],
        answerOutline: [
          'Define **internal ethics** (`honesty, safety, competence, whistleblowing inside engineering`) vs. **external ethics** (`macro-evaluation of social justice, ecological impact, and human dignity`) (`Mitcham & Waelbers 2012`).',
          'Refute **instrumental neutrality** by showing artifacts embed **moral affordances and constraints** directly in design.',
          'Refute **technological determinism** via **co-evolution** (`innovation responds to funding, laws, and cultural choices`).',
        ],
        modelAnswer:
          'In *“Technology and Ethics: Overview”* (`2012, pp. 367–383`), **Carl Mitcham and Katinka Waelbers** establish two complementary levels of moral reflection:\n1. **Internal Ethics:** Governs the professional duties of engineers and scientists inside technical practice—ensuring structural safety, honest data reporting, competence, and responsible whistleblowing.\n2. **External Ethics:** Evaluates the broader societal, political, and environmental consequences of technologies—asking *whether* an innovation enhances human dignity, distributes risks justly, or concentrates power.\n\nInternal codes alone are insufficient because they take technical goals as given. By analyzing the **technology–society interface**, Mitcham & Waelbers refute two pervasive myths:\n- **Against Instrumental Neutrality:** Technical artifacts are **value-laden**, not passive tools. Architectural clearances, software defaults, and industrial tolerances systematically enable certain actions while foreclosing others.\n- **Against Technological Determinism:** Technological change does not follow an autonomous, unstoppable trajectory. Rather, technology and society **co-evolve** through research funding, legal regulation, and cultural priorities—making both designers and citizens morally accountable.',
        simpleAnswerHi:
          'सबसे पहले दोनों स्तरों को परिभाषित करें: **Internal ethics** इंजीनियरों और वैज्ञानिकों के भीतर के पेशेवर कर्तव्यों (सुरक्षा, ईमानदारी, दक्षता, whistleblowing) से जुड़ी है, जबकि **External ethics** यह जांचती है कि तकनीक समाज में न्याय, मानवीय गरिमा और पर्यावरण को कैसे प्रभावित करती है। इसके बाद दिखाएँ कि उपकरण अपनी बनावट (**design affordances**) में ही नैतिक विकल्प समाहित रखते हैं, जिससे ’तटस्थ औजार’ का दावा टूटता है; और चूँकि तकनीक फंडिंग, कानूनों और सांस्कृतिक चुनावों के साथ **co-evolve** करती है, इसलिए ’अटल तकनीकी नियतिवाद’ (determinism) भी गलत साबित होता है।',
        examinerNote:
          'Award full marks for clearly contrasting micro/internal professional duties with macro/external societal evaluation and naming how design affordances + co-evolution refute neutrality and determinism.',
        sourceAnchor: 'Mitcham & Waelbers (2012), pp. 367–383',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Explain **Nick Bostrom’s (2007, pp. 129–152)** diagnosis of **“Ethics and Policy in the Dark”** during rapid technological revolutions, and evaluate **differential technological development** against rigid **precautionary** and **proactionary** stances.',
        questionHi:
          'तेज तकनीकी क्रांतियों के दौरान **’Ethics and Policy in the Dark’** के Nick Bostrom (2007, pp. 129–152) के विश्लेषण को समझाइए, और कठोर **precautionary** व **proactionary** रुखों के मुकाबले **differential technological development** का मूल्यांकन कीजिए।',
        keyTermsToInclude: [
          'Epistemic opacity (“in the dark”)',
          'Non-linear cascades & dual-use revolutions',
          'Existential risk asymmetry',
          'Precautionary freeze vs. Proactionary gamble',
          'Differential technological development (arrival sequencing)',
        ],
        answerOutline: [
          'Define Bostrom’s predicament **“in the dark”** (`radical uncertainty + high-consequence technological revolutions`).',
          'Explain why **existential risks** carry asymmetric ethical weight (`irreversibility rules out learning from terminal failure`).',
          'Contrast **blanket precautionary paralysis** (`opportunity costs`) and **pure proactionary acceleration** (`catastrophic tail exposure`) with **differential technological development** (`accelerating safety/defensive tech ahead of hazardous dual-use deployment`).',
          'Conclude with critical tension (`global racing dynamics and need for democratic coordination`).',
        ],
        modelAnswer:
          'In *“Technological Revolutions: Ethics and Policy in the Dark”* (`2007, pp. 129–152`), **Nick Bostrom** examines how humanity should govern transformative innovations—such as nanotechnology, biotechnology, and advanced artificial intelligence—before their mature capabilities or cascading interactions are empirically understood. Policymakers act **“in the dark”** because non-linear breakthroughs transform society faster than retrospective empirical science or slow legal precedent can adapt.\n\n**1. Asymmetric Stakes and Existential Risk:** Ordinary regulatory policy weighs marginal trade-offs assuming society can absorb occasional mistakes and correct course later. Transformative revolutions, however, introduce **catastrophic and existential risks**—hazards capable of causing human extinction or permanently crippling humanity’s future potential. Because extinction allows zero post-hoc recovery, irreversible downside risks carry decisive moral priority.\n\n**2. Limits of Naive Precaution and Pure Proaction:**\n- A **rigid precautionary freeze** (`requiring proof of zero risk before any innovation`) inflicts immense **opportunity costs** by delaying life-saving medical, agricultural, and protective tools, and may leave civilization defenseless against unmitigated natural or geopolitical threats.\n- Conversely, a **pure proactionary stance** (`maximizing raw speed and relying on trial-and-error`) fails catastrophically whenever the very first large-scale error is irreversible.\n\n**3. Differential Technological Development:** To break this binary, Bostrom proposes **differential technological development**: treating technological progress not as a single uniform speed dial, but as multiple steerable tracks. Ethics and policy should **accelerate safety, verification, defensive, and resilience technologies** (`e.g., biosurveillance, AI alignment, safe containment`) while **retarding or tightly sequencing hazardous dual-use capabilities** until robust safeguards mature. While global economic and military competition threatens dangerous “racing dynamics,” Bostrom’s framework proves that proactive international governance—rather than fatalism or blanket bans—is ethically indispensable.',
        simpleAnswerHi:
          'पहले Bostrom की **’in the dark’** स्थिति समझाएँ—नैनो, बायोटेक और AI जैसी क्रांतिकारी तकनीकों के पूरे असर को जाने बिना ही नीति-निर्माताओं को बड़े फैसले लेने पड़ते हैं। फिर स्पष्ट करें कि **existential risks** को खास महत्व क्यों मिलता है क्योंकि स्थायी विनाश के बाद सीखने या सुधारने का कोई मौका नहीं बचता। इसके बाद दिखाएँ कि कैसे **differential technological development** हर शोध को रोकने वाली अंधी सावधानी (opportunity cost) और बिना सोचे तेज भागने वाले अति-उत्साह दोनों से बचकर सुरक्षात्मक तकनीकों को पहले आगे बढ़ाता है, और अंत में वैश्विक प्रतिस्पर्धा व लोकतांत्रिक तालमेल की व्यावहारिक चुनौती पर निष्कर्ष दें।',
        examinerNote:
          'High-scoring answers emphasize that Bostrom rejects blanket Luddite halts, explain *irreversibility* behind existential-risk weighting, and articulate arrival-sequencing cleanly.',
        sourceAnchor: 'Nick Bostrom (2007), pp. 129–152',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Shoshana Zuboff’s (2015, pp. 75–89)** concepts of **behavioral surplus** and **Big Other**, clarifying how **Big Other** differs from **Bentham’s Panopticon**.',
        questionHi:
          'Shoshana Zuboff (2015, pp. 75–89) की **behavioral surplus** और **Big Other** की अवधारणाओं को समझाइए, और स्पष्ट कीजिए कि **Big Other** **Bentham के Panopticon** से कैसे अलग है।',
        keyTermsToInclude: [
          'Surveillance capitalism',
          'Behavioral surplus & prediction products',
          'Big Other (ubiquitous, automated, indifferent)',
          'Bentham’s Panopticon / Big Brother contrast',
          'Extraction and behavioral modification',
        ],
        answerOutline: [
          'Define **surveillance capitalism** and **behavioral surplus** (`data extracted beyond service improvement to feed prediction markets`) (`Zuboff 2015`).',
          'Define **Big Other** as a ubiquitous, distributed, automated, profit-driven architecture of monitoring and behavioral modification.',
          'Contrast **Big Other** (`radically indifferent market actuation`) with **Bentham’s Panopticon / Big Brother** (`centralized fear, state terror, internalized self-policing`).',
        ],
        modelAnswer:
          'In *“Big Other: Surveillance Capitalism and the Prospects of an Information Civilization”* (`2015, pp. 75–89`), **Shoshana Zuboff** identifies **surveillance capitalism** as a new economic logic that unilaterally claims human experience as free raw material. Digital platforms harvest far more personal data (`clicks, locations, moods, vocal cadence`) than is required to improve user services; this excess constitutes **behavioral surplus**, which machine-intelligence architectures convert into lucrative **prediction products** sold in behavioral futures markets.\n\n**Big Other** names the ubiquitous, networked computing apparatus through which this extraction and **automated behavioral modification** operate. Crucially, Zuboff contrasts **Big Other** with **Orwell’s Big Brother** and **Bentham’s Panopticon**:\n- **Panopticon / Big Brother** govern through visible central authority, totalitarian terror, ideological obedience, and **internalized fear of punishment**.\n- **Big Other**, by contrast, is **distributed, invisible, and radically indifferent** to citizens’ inner beliefs—exercising marketized power through frictionless ubiquity (`smart devices, nudges, default interfaces`) that undermines human autonomy and democratic accountability without requiring overt coercion.',
        simpleAnswerHi:
          'पहले **surveillance capitalism** और **behavioral surplus** को परिभाषित करें: डिजिटल कंपनियाँ सेवा सुधारने की जरूरत से कहीं ज्यादा मानवीय अनुभव का डेटा (क्लिक, लोकेशन, आवाज) इकट्ठा करती हैं ताकि भविष्यवाणी करने वाले उत्पाद बेच सकें। फिर **Big Other** को उस सर्वव्यापी, स्वचालित और मुनाफा-केंद्रित ढांचे के रूप में समझाएँ जो मानवीय व्यवहार की निगरानी और बदलाव करता है। अंत में यह मुख्य अंतर स्पष्ट करें कि Bentham का **Panopticon** या **Big Brother** केंद्रीय पहरेदार के डर और वैचारिक नियंत्रण पर चलता था, जबकि Big Other एक बेपरवाह (radically indifferent) बाजारीकृत व्यवस्था है।',
        examinerNote:
          'Essential check: student must distinguish *behavioral surplus* (beyond service-improvement needs) and explain why Big Other is *indifferent market actuation* rather than *Panoptic fear*.',
        sourceAnchor: 'Shoshana Zuboff (2015), pp. 75–89',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate **Unit 2 (*Critical Perspectives in the Philosophy of Technology*)** by synthesizing **Andrew Feenberg’s (2005) Critical Theory of Technology**, **Ashis Nandy’s (1988) *Science as a Reason of State***, and **Shoshana Zuboff’s (2015) *Big Other***. How do these three critiques expose hidden power inside seemingly neutral technological modernity?',
        questionHi:
          '**Andrew Feenberg (2005)**, **Ashis Nandy (1988)**, और **Shoshana Zuboff (2015)** को जोड़ते हुए **Unit 2 (*Critical Perspectives in the Philosophy of Technology*)** का आलोचनात्मक मूल्यांकन कीजिए। ये तीनों आलोचनाएँ तटस्थ दिखने वाली आधुनिक तकनीक के भीतर छिपी सत्ता को कैसे उजागर करती हैं?',
        keyTermsToInclude: [
          'Instrumentalism vs. Substantivism vs. Critical Theory (Feenberg 2005)',
          'Technical code, formal bias & two-level instrumentalization',
          'Science as a reason of state (Nandy 1988)',
          'Epistemic hegemony & sanitized developmental violence',
          'Surveillance capitalism, behavioral surplus & Big Other (Zuboff 2015)',
          'Structural power vs. algorithmic/scientific neutrality',
        ],
        answerOutline: [
          '**Introduction**: State the shared anti-neutralist thesis of Unit 2—modern science and technology encode political, postcolonial, and capitalist power behind facades of objective efficiency.',
          '**Part 1 — Feenberg (2005, pp. 31–46)**: Map the fourfold taxonomy (`Instrumentalism, Determinism, Substantivism, Critical Theory`); unpack **technical code**, **formal bias**, and **primary/secondary instrumentalization**.',
          '**Part 2 — Nandy (1988, pp. 69–83)**: Analyze the postcolonial state–science alliance (**reason of state**), **epistemic hegemony** over folk traditions, and how technocracy sanitizes structural **violence** (`distinguishing critique of scientism from anti-reason`).',
          '**Part 3 — Zuboff (2015, pp. 75–89)**: Diagnose **surveillance capitalism**, **behavioral surplus**, **prediction architectures**, and **Big Other** (`contrasted with Big Brother/Panopticon`).',
          '**Critical Synthesis**: Compare how **state-captured science (`Nandy`)** and **corporate surveillance architectures (`Zuboff`)** instantiate dominant **technical codes (`Feenberg`)**, yet argue why **Feenberg’s critical contestability** prevents despair and points directly toward Unit 4’s democratization.',
        ],
        modelAnswer:
          '**1. Unmasking Technological Neutrality:** Unit 2 of DSE 44 dismantles one of modernity’s most resilient illusions: the belief that scientific knowledge and technological infrastructures stand above politics as neutral, universal instruments. Across three complementary traditions—**Western Critical Theory (`Andrew Feenberg 2005`)**, **South Asian postcolonial critique (`Ashis Nandy 1988`)**, and **critical political economy of information (`Shoshana Zuboff 2015`)**—Unit 2 reveals how sovereign state power and commercial accumulation embed themselves inside technical systems.\n\n**2. Feenberg (2005, pp. 31–46): Technical Codes, Formal Bias & Critical Contestability:** In *“Critical Theory of Technology: An Overview,”* **Andrew Feenberg** rejects both **Instrumentalism** (`technology is neutral and human-controlled`) and **Substantivism** (`Heidegger/Ellul: technology is value-laden yet an autonomous, inescapable fate`). Critical Theory affirms that technology is **value-laden** while insisting it remains **socially contestable**. Through **instrumentalization theory**, Feenberg distinguishes *primary instrumentalization* (`decontextualizing and reducing objects to controllable causal functions`) from *secondary instrumentalization* (`integrating artifacts back into ethical, aesthetic, and social worlds`). Dominant social interests enter machinery through the **technical code**—the translation of power rules into physical tolerances, workflows, or software architectures. Consequently, technical systems manifest **formal bias**: even when applied consistently and impersonally, rules built around privileged baselines (`for example, workplace tools designed to deskill labor or urban infrastructure ignoring disability`) systematically reproduce inequality. Crucially, because technical systems are **ambivalent**, excluded groups can contest and rewrite their technical codes.\n\n**3. Nandy (1988, pp. 69–83): Science as a Reason of State:** Where Feenberg focuses on industrial/capitalist technical codes, **Ashis Nandy** exposes the **postcolonial state–science alliance** in *“Science as a Reason of State.”* Modern “big science,” Nandy argues, ceased to be an autonomous, humble pursuit of truth once it forged a mutually legitimizing pact with the modern nation-state. Providing weaponry, centralized planning, and developmental authority, science gained an institutional **epistemic monopoly**: declaring itself the sole valid rationality while dismissing vernacular, ecological, and indigenous knowledge systems as backward superstition. Elevated to a **reason of state (`raison d’État`)**, technocratic megaprojects (`forced displacements, hazardous industrialization, coercive modernization`) sanitize structural **violence** behind claims of objective national progress. Importantly, Nandy does not reject empirical curiosity or human dignity; rather, he critiques **authoritarian scientism** that insulates state violence from moral and democratic accountability.\n\n**4. Zuboff (2015, pp. 75–89): Big Other and Surveillance Capitalism:** Shifting to the contemporary digital frontier, **Shoshana Zuboff** analyzes how corporate platforms pioneer a new mutation of power—**surveillance capitalism**. Computer-mediated life enables unilateral extraction of **behavioral surplus** (`data harvested far beyond service improvement`), processed by machine intelligence into **prediction products** sold across behavioral futures markets. Unlike **Orwell’s Big Brother** (`centralized totalitarian terror`) or **Bentham’s Panopticon** (`disciplining souls via internalized fear of a watching guard`), Zuboff’s **Big Other** operates as a **ubiquitous, distributed, radically indifferent, marketized architecture** that silently monitors and nudges human behavior without social contract or democratic consent—eroding personal sanctuary and moral self-determination.\n\n**5. Comparative Synthesis:** Uniting all three thinkers yields a powerful diagnostic framework: **Nandy** unmasks **public-sector technocracy** (`when science legitimizes sovereign state violence`), **Zuboff** unmasks **private-sector extraction** (`when ubiquitous computing transforms human experience into prediction capital`), and **Feenberg** supplies the underlying **critical-theory ontology** (`showing both state and surveillance architectures stabilize unequal power inside technical codes and formal bias`). Because Feenberg refuses substantivist fatalism, Unit 2’s critiques do not end in despair—they establish the urgent normative demand for **democratizing technology and public evaluation** developed in Unit 4.',
        simpleAnswerHi:
          'इस 20-अंक वाले निबंध की शुरुआत इस साझा विचार से करें कि आधुनिक विज्ञान और तकनीक राजनीति से ऊपर कोई तटस्थ औजार नहीं हैं। पहले भाग में **Feenberg (2005)** का चार-स्तरीय ढाँचा रखें और दिखाएँ कि कैसे **technical code** व **formal bias** के जरिए सत्ता डिजाइन में ढलती है, जिसे **secondary instrumentalization** से बदला जा सकता है। दूसरे भाग में **Nandy (1988)** के जरिए दिखाएँ कि उत्तर-औपनिवेशिक राज्य कैसे विज्ञान को **reason of state** बनाकर लोक-ज्ञान को दबाता और हिंसा को जायज ठहराता है। तीसरे भाग में **Zuboff (2015)** के **behavioral surplus** और **Big Other** का विश्लेषण करें। अंत में तुलना करें कि राज्य-आधारित विज्ञान (Nandy) और कॉर्पोरेट निगरानी (Zuboff) दोनों ही लोकतांत्रिक जवाबदेही को कैसे कमजोर करते हैं।',
        examinerNote:
          'A premier 20-mark DU M.A. response seamlessly integrates Feenberg’s conceptual vocabulary (`technical code, formal bias, instrumentalization`), Nandy’s postcolonial critique (`epistemic hegemony, sanitized violence`), and Zuboff’s non-Panoptic specificity (`behavioral surplus, Big Other`) without reducing Nandy to anti-science or Zuboff to Foucault.',
        sourceAnchor: 'Feenberg (2005, pp. 31–46); Nandy (1988, pp. 69–83); Zuboff (2015, pp. 75–89)',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Luciano Floridi’s (2013, pp. 86–99)** concepts of **infosphere**, **inforg**, **ontocentrism**, and **informational entropy**, noting why his account of entropy differs from physics.',
        questionHi:
          'Luciano Floridi (2013, pp. 86–99) की **infosphere**, **inforg**, **ontocentrism**, और **informational entropy** की अवधारणाओं को समझाइए, और बताइए कि उनकी entropy भौतिकी से कैसे अलग है।',
        keyTermsToInclude: [
          'Infosphere & Inforg',
          'Ontocentrism (beyond anthropocentrism & biocentrism)',
          'Informational entropy (destruction/impoverishment of being)',
          'Minimal overridable moral patienthood',
          'Distinction from thermodynamic physics',
        ],
        answerOutline: [
          'Define **infosphere** (`total informational ecology`) and **inforg** (`informational organism, including humans`) (`Floridi 2013, pp. 86–99`).',
          'Explain **ontocentrism** (`all informational entities hold minimal intrinsic moral worth`) as an expansion past anthropocentrism and biocentrism.',
          'Clarify **informational entropy** (`metaphysical destruction or corruption of informational being`) and contrast it with thermodynamic heat/disorder.',
        ],
        modelAnswer:
          'In *The Ethics of Information* (`2013, pp. 86–99`), **Luciano Floridi** develops a patient-oriented macroethics rooted in four interlocking terms:\n- **Infosphere:** The holistic informational environment uniting digital networks, physical artifacts, biological life, and cultural knowledge.\n- **Inforg:** Embodied informational organisms—including human beings—who co-inhabit and interact within the infosphere alongside natural and artificial agents.\n- **Ontocentrism:** Expanding the moral circle beyond human-centered (**anthropocentric**) and life-centered (**biocentric**) ethics, Floridi argues that *every* entity viewed at the informational Level of Abstraction holds **minimal, overridable intrinsic moral patienthood** simply qua being.\n- **Informational Entropy:** Moral evil corresponds to the unjustified **destruction, degradation, or impoverishment of informational being**. Crucially, Floridi emphasizes that *informational entropy* is **metaphysical/ontological**, not physical thermodynamics: whereas thermodynamic entropy measures physical disorder or heat dissipation, Floridi’s informational entropy names the **loss or corruption of meaningful existence** (`“moving from being to nothingness”`), grounding duties to prevent entropy and cultivate flourishing across the infosphere.',
        simpleAnswerHi:
          'Floridi (2013) के चारों प्रमुख शब्दों को क्रम से स्पष्ट करें: **Infosphere** डिजिटल और भौतिक सभी सूचनात्मक इकाइयों का संपूर्ण वातावरण है; **Inforg** (जैसे इंसान) इस वातावरण के सूचनात्मक निवासी हैं; **Ontocentrism** मानव-केंद्रित और जीव-केंद्रित सीमाओं से आगे बढ़कर हर सूचनात्मक इकाई को न्यूनतम नैतिक सम्मान देता है; और **Informational entropy** का मतलब भौतिक ऊष्मा नहीं बल्कि सूचनात्मक अस्तित्व का अनुचित विनाश या क्षरण है। यह लिखना न भूलें कि यहाँ नैतिक दर्जा न्यूनतम और *overridable* है—ताकि कोई स्पैम फाइल को इंसान के बराबर न समझ बैठे।',
        examinerNote:
          'Make sure to state explicitly that Floridi’s moral patienthood is *minimal and overridable* (avoiding trivial equality between spam files and persons) and distinguish *metaphysical* from *thermodynamic* entropy.',
        sourceAnchor: 'Luciano Floridi (2013), pp. 86–99',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Compare the ethical frameworks for **Artificial Intelligence** (`Bostrom & Yudkowsky 2018`), **Agrifood Biotechnology** (`Paul B. Thompson 2020`), and **Nanotechnology** (`Allhoff et al. 2008`) in Unit 3, highlighting both shared uncertainty challenges and domain-specific moral dilemmas.',
        questionHi:
          'Unit 3 में **Artificial Intelligence** (`Bostrom & Yudkowsky 2018`), **Agrifood Biotechnology** (`Paul B. Thompson 2020`), और **Nanotechnology** (`Allhoff et al. 2008`) के नैतिक ढाँचों की तुलना कीजिए, और साझा अनिश्चितता व विशिष्ट नैतिक दुविधाओं को रेखांकित कीजिए।',
        keyTermsToInclude: [
          'Transparency, predictability & value alignment (Bostrom & Yudkowsky 2018)',
          'CRISPR gene editing, synthetic biology & gene drives (Thompson 2020)',
          'Product vs. process regulation & food sovereignty',
          'Nanoscale (1–100 nm) toxicity & NBIC convergence (Allhoff et al. 2008)',
          'Privacy, enhancement & distributive justice',
        ],
        answerOutline: [
          '**AI Ethics (`Bostrom & Yudkowsky 2018, pp. 57–69`)**: Contrast near-term accountability (`transparency, predictability, non-manipulation, responsibility`) with long-term **value alignment** and **moral status of digital sentience**.',
          '**Biotech Ethics (`Thompson 2020, pp. 340–370`)**: Analyze next-gen **CRISPR/synthetic biology/gene drives**, **product vs. process** regulation, ecological irreversibility, patents, and **agrarian food sovereignty**.',
          '**Nanoethics (`Allhoff et al. 2008, pp. 1–17`)**: Trace `1–100 nm` altered reactivity (**nanotoxicity**), **NBIC convergence**, invisible **privacy** threats, **enhancement vs. therapy**, and global **nano-divides**.',
          '**Synthesis**: Show how all three domains confront **pre-deployment opacity (`Unit 1`)** and **concentrated power (`Unit 2`)**, demanding domain-tailored ethics plus democratic oversight.',
        ],
        modelAnswer:
          'Unit 3 operationalizes technology ethics across three rapidly converging frontiers—**Artificial Intelligence**, **Biotechnology**, and **Nanotechnology**—revealing both shared governance challenges and irreducibly distinct moral dilemmas.\n\n**1. Artificial Intelligence (`Bostrom & Yudkowsky 2018, pp. 57–69`):** Bostrom & Yudkowsky map a two-horizon AI ethic. In the **near term**, algorithms replacing human judgment (`credit, criminal justice, hiring`) must satisfy **transparency, auditability, predictability, non-manipulation, and traceable human responsibility**. In the **long term**, because optimization power can scale independently of humane values (`orthogonality`), superintelligent systems risk catastrophic harm through **value misalignment** without any human-like malice—requiring pre-deployment alignment engineering alongside non-arbitrary criteria for future **digital sentience**.\n\n**2. Next-Generation Agrifood Biotechnology (`Paul B. Thompson 2020, pp. 340–370`):** Thompson examines how **CRISPR gene editing**, **synthetic biology**, and **gene drives** complicate first-generation GMO ethics. Because targeted gene edits may leave no foreign transgenic DNA, regulators clash over **product-based versus process-based oversight**. Meanwhile, **gene drives** deliberately force traits through wild populations, posing **irreversible ecological risks**, while corporate intellectual property and seed consolidation threaten **smallholder autonomy, cultural consent, and food sovereignty**.\n\n**3. Nanotechnology (`Allhoff, Lin, Moor & Weckert 2008, pp. 1–17`):** At the **nanoscale (`1–100 nanometers`)**, altered quantum and surface-area properties dramatically shift chemical reactivity, creating urgent **nanotoxicity** gaps as nanoparticles cross biological barriers faster than regulation adapts. Furthermore, **NBIC convergence** (`Nano-Bio-Info-Cogno`) magnifies **invisible surveillance/privacy** threats (`nano-sensors`), blurs **therapy versus human enhancement**, and threatens an unequal global **nano-divide**.\n\n**Comparative Synthesis:** Across all three domains, technologies outpace traditional retrospective harm testing (`echoing Bostrom’s “in the dark”`) and risk concentrating monopoly control (`echoing Feenberg and Zuboff`). Yet each demands tailored safeguards: **explainability & alignment** in AI, **ecological containment & food sovereignty** in biotech, and **precautionary toxicology & equitable access** in nanotech.',
        simpleAnswerHi:
          'इस 10-अंक वाले उत्तर में तीनों क्षेत्रों को संतुलित स्थान दें: (1) **AI Ethics (`Bostrom & Yudkowsky 2018`)** में आज के सिस्टम के लिए पारदर्शिता-जवाबदेही और भविष्य के AI के लिए **value alignment** (orthogonality के कारण) की जरूरत बताएँ; (2) **Biotech Ethics (`Thompson 2020`)** में CRISPR, **gene drives** के अपरिवर्तनीय खतरों, product-बनाम-process नियमों और किसानों की खाद्य संप्रभुता का विश्लेषण करें; और (3) **Nanoethics (`Allhoff et al. 2008`)** में `1–100 nm` पर बदली विषाक्तता, **NBIC convergence**, अदृश्य निगरानी और असमानता को समझाएँ। अंत में तीनों को पूर्व-तैनाती अनिश्चितता (Unit 1) और सत्ता के केंद्रीकरण (Unit 2) से जोड़ें।',
        examinerNote:
          'Reward balanced coverage across all three authors (`Bostrom & Yudkowsky`, `Thompson`, `Allhoff et al.`) with accurate technical specificity (`value alignment`, `gene drives / food sovereignty`, `1–100 nm NBIC`).',
        sourceAnchor: 'Bostrom & Yudkowsky (2018); Thompson (2020); Allhoff et al. (2008)',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Andrew Feenberg’s (1999, pp. 139–158)** concepts of **subversive rationalization** and **technical micropolitics**, showing how they transcend both **technocracy** and **Luddism**.',
        questionHi:
          'Andrew Feenberg (1999, pp. 139–158) की **subversive rationalization** और **technical micropolitics** की अवधारणाओं को समझाइए, और दिखाएँ कि ये **technocracy** और **Luddism** दोनों से आगे कैसे जाती हैं।',
        keyTermsToInclude: [
          'Technocracy vs. Luddism (false dilemma)',
          'Subversive rationalization',
          'Technical micropolitics',
          'Enrolled publics / counter-expertise',
          'Recoding technical designs from below',
        ],
        answerOutline: [
          'Frame the false dilemma between **technocracy** (`unaccountable expert rule`) and **Luddism** (`blanket rejection of technology`) (`Feenberg 1999`).',
          'Define **subversive rationalization** (`redirecting technical rationality toward egalitarian ends`) and **micropolitics** (`patient, worker, user, and environmental activism`).',
          'Illustrate how localized user struggles rewrite dominant **technical codes** without abandoning scientific competence.',
        ],
        modelAnswer:
          'In *“Democratizing Technology”* (`Questioning Technology, 1999, pp. 139–158`), **Andrew Feenberg** rejects the paralyzing choice between **technocracy**—surrendering all socio-technical decisions to unelected experts—and **romantic Luddism**—smashing or abandoning modern technology altogether. Neither option recognizes that technical systems are **ambivalent** and socially malleable.\n\nFeenberg introduces **subversive rationalization** and **technical micropolitics** to name the democratic third path:\n- **Technical Micropolitics** refers to localized, bottom-up interventions by **enrolled publics**—workers challenging hazardous assembly lines, AIDS patients transforming clinical trial protocols, disability advocates securing accessible architecture, or users repurposing digital networks (`such as Minitel`).\n- **Subversive Rationalization** occurs when these grassroots groups master **counter-expertise** and expose hidden design blind spots, redirecting modern technical rationality *from below* to rewrite dominant **technical codes** around safety, accessibility, and human dignity without forfeiting scientific rigor.',
        simpleAnswerHi:
          'पहले यह झूठा विकल्प रखें कि या तो सारे फैसले विशेषज्ञों पर छोड़ दिए जाएँ (**technocracy**) या सारी मशीनें तोड़ दी जाएँ (**Luddism**)। फिर दिखाएँ कि तकनीकी प्रणालियाँ लचीली और द्वि-अर्थी (ambivalent) होती हैं। इसके बाद **micropolitics** (मरीजों, मजदूरों और नागरिकों के स्थानीय संघर्ष) और **subversive rationalization** (नीचे से वैकल्पिक ज्ञान के जरिए तकनीक के मानदंड बदलना) को परिभाषित करें और उदाहरण दें कि कैसे आम लोग वैज्ञानिक क्षमता को नकारे बिना तकनीक को अधिक सुरक्षित और न्यायपूर्ण बनाते हैं।',
        examinerNote:
          'Strong answers connect *micropolitics* (grassroots agency) directly to *subversive rationalization* (transforming design rationality rather than rejecting technology).',
        sourceAnchor: 'Andrew Feenberg (1999), pp. 139–158',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Synthesizing **Unit 4 (`Andrew Feenberg 1999`; `Nicanor Ursua 2005`)** with the ethical and critical challenges raised in **Units 1–3**, build a comprehensive philosophical defense of the **Democratization and Public Evaluation of Science and Technology**.',
        questionHi:
          '**Unit 4 (`Andrew Feenberg 1999`; `Nicanor Ursua 2005`)** को **Units 1–3** की चुनौतियों के साथ जोड़ते हुए **विज्ञान और तकनीक के लोकतंत्रीकरण व सार्वजनिक मूल्यांकन** का एक व्यापक दार्शनिक बचाव प्रस्तुत कीजिए।',
        keyTermsToInclude: [
          'Democratizing technology (Feenberg 1999)',
          'Subversive rationalization & technical micropolitics',
          'Public evaluation & Participatory Technology Assessment (PTA — Ursua 2005)',
          'Critique of the deficit model & expert gatekeeping',
          'Reconciling epistemic competence with democratic legitimacy',
          'Cross-unit bridges (Bostrom, Nandy, Zuboff, AI/Bio/Nano)',
        ],
        answerOutline: [
          '**Introduction**: Why Units 1–3 (`policy in the dark`, `technical codes`, `statist reason`, `surveillance capitalism`, `AI/biotech/nanotech risks`) culminate logically in Unit 4’s democratic turn.',
          '**Part 1 — The Failure of Pure Expert Gatekeeping (`Ursua 2005, pp. 16–35`)**: Refute the **deficit model**; distinguish empirical causality (`where experts hold epistemic authority`) from normative risk acceptability (`requiring democratic legitimacy`).',
          '**Part 2 — Institutionalizing Public Evaluation (`Ursua 2005`)**: Analyze **Participatory Technology Assessment (`PTA`)** formats (`consensus conferences, citizen juries, public hearings`) as structured bridges between science and citizens.',
          '**Part 3 — Bottom-Up Agency (`Feenberg 1999, pp. 139–158`)**: Pair macro-PTA with **subversive rationalization** and **micropolitics** (`overcoming both technocracy and Luddism`, and resisting co-optation).',
          '**Conclusion**: Formulate an integrated model (`experts on tap, publics on top`) capable of governing AI alignment, agrifood gene editing, and nanoscale innovation justly.',
        ],
        modelAnswer:
          '**1. Why DSE 44 Culminates in Democracy:** Across Units 1–3, **DSE 44 (*Technology and Ethics*)** systematically closes every escape route into technological fatalism or naive neutralism. **Mitcham & Waelbers (`2012`)** establish that artifacts are value-laden and co-evolve with society; **Bostrom (`2007`)** warns we steer transformative revolutions *in the dark* with existential stakes; **Feenberg (`2005`)**, **Nandy (`1988`)**, and **Zuboff (`2015`)** expose how dominant **technical codes**, **statist technocracy**, and **surveillance capitalism** hijack that steering wheel; and Unit 3’s frontiers (**Floridi**, **Bostrom & Yudkowsky**, **Thompson**, **Allhoff et al.**) reveal concrete hazards in AI, gene drives, and nanoparticles. **Unit 4** answers the decisive political question: *who ought to govern technological trajectories, and how?* Through **Andrew Feenberg (`1999`)** and **Nicanor Ursua (`2005`)**, the course defends a two-track model uniting **bottom-up subversive micropolitics** with **institutionalized Participatory Technology Assessment (`PTA`)**.\n\n**2. Dismantling Expert Gatekeeping and the Deficit Model (`Ursua 2005, pp. 16–35`):** In *“The Public Evaluation of Science and Technology,”* **Nicanor Ursua** (`trans. James J. Lynch`) critiques the entrenched technocratic **deficit model**—the elite presumption that citizen anxiety over nuclear energy, genetically modified crops, or AI reflects mere scientific illiteracy curable by top-down lectures. Ursua demonstrates that public skepticism routinely expresses **legitimate normative disagreements** over acceptable risk thresholds, irreversible ecological cascades, trustworthiness of regulators, and unequal distribution of benefits versus harms. While scientists and engineers possess indispensable **epistemic competence** regarding causal probabilities (`how a gene drive propagates or how an algorithm optimizes`), determining *how safe is safe enough* or *whether farmers’ food sovereignty may be sacrificed for corporate patents* is an irreducibly **ethical and political judgment**. Whenever closed expert panels impose those trade-offs unilaterally, policy loses **democratic legitimacy** and provokes fierce social backlash.\n\n**3. Institutionalizing Participatory Technology Assessment (`PTA`):** To operationalize democratic legitimacy without abandoning empirical rigor, Ursua champions **Participatory Technology Assessment (`PTA`)**—mechanisms such as **consensus conferences, citizen juries, scenario workshops, and transparent public hearings**. In a PTA process, ordinary citizens study balanced briefing materials, cross-examine rival experts (`both industry scientists and critical independent researchers`), deliberate collectively over shared moral values, and publish formal policy recommendations. Far from replacing science with populist whim, PTA places **expertise “on tap” and citizens “on top”**: technical evidence informs factual boundaries, while the affected public sets normative priorities.\n\n**4. Subversive Rationalization and Technical Micropolitics (`Feenberg 1999, pp. 139–158`):** Yet formal PTA panels alone risk corporate co-optation or bureaucratic marginalization unless energized from below. Here **Andrew Feenberg’s** *“Democratizing Technology”* supplies the vital grassroots complement. Breaking the false deadlock between **technocracy** and **Luddism**, Feenberg argues that users, workers, patients, and local communities practice **technical micropolitics**—leveraging lived experiential feedback (`the bodily costs of pollution, inaccessible software, opaque clinical trials`) and situated counter-expertise to enact **subversive rationalization**. Rather than smashing machines, micropolitical movements force engineers to recode technical designs around human dignity (`from disability curb-cuts and open-source privacy tools to participatory agricultural research`).\n\n**5. Critical Synthesis Across Units 1–4:** Uniting **Ursua’s institutional PTA** with **Feenberg’s subversive micropolitics** directly answers the deepest challenges of Units 1–3. Against **Nandy’s (1988)** authoritarian *reason of state*, PTA restores plural public consent; against **Zuboff’s (2015)** *Big Other*, democratic regulation and privacy-preserving micropolitics dismantle non-consensual behavioral extraction; and across **Bostrom’s (2007)** differential risk sequencing, **Bostrom & Yudkowsky’s (2018)** transparent/aligned AI, **Thompson’s (2020)** agrifood ethics, and **Allhoff et al.’s (2008)** nanoethics, public evaluation ensures that rapid scientific innovation remains accountable to human dignity, ecological care, and social justice.',
        simpleAnswerHi:
          'इस 20-अंक वाले निबंध की शुरुआत इससे करें कि Units 1–3 के सारे संकट (अंधेरे में नीति, technical codes, राज्य-विज्ञान, Big Other, और AI/बायोटेक/नैनो के खतरे) आखिरकार लोकतांत्रिक जवाबदेही की मांग करते हैं। पहले भाग में **Ursua (2005)** के जरिए **deficit model** का खंडन करें और दिखाएँ कि तकनीकी जोखिमों पर फैसला केवल विशेषज्ञ नहीं ले सकते। दूसरे भाग में **Participatory Technology Assessment (PTA)** (citizen juries, consensus conferences) की संस्थागत भूमिका समझाएँ। तीसरे भाग में **Feenberg (1999)** की **subversive rationalization** और **micropolitics** को जोड़ें, और निष्कर्ष में ’experts on tap, publics on top’ का एकीकृत लोकतांत्रिक मॉडल प्रस्तुत करें।',
        examinerNote:
          'Top-band 20-mark essays weave **Ursua’s critique of the deficit model & PTA** seamlessly with **Feenberg’s subversive rationalization & micropolitics**, demonstrating explicitly how Unit 4 answers Unit 1’s risk uncertainty, Unit 2’s power critiques, and Unit 3’s domain dilemmas.',
        sourceAnchor: 'Feenberg (1999, pp. 139–158); Ursua (2005, pp. 16–35); Cross-Unit Synthesis (Units 1–4)',
      },
    ],
  },
};

export default suite;
