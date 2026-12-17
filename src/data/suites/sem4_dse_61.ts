import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem4_dse_61',
  code: 'DSE 61',
  semester: 4,
  title: 'Philosophy of Science',
  guideWords: 'FALSIFICATION — EXPLANATION — LAWS — REALISM',
  orientation: {
    simpleOverview:
      'Science builds vaccines, rockets, and smartphones—so why do philosophers still argue fiercely about how science actually works? This course unpacks four big questions hiding underneath every lab experiment. In Unit 1, Karl Popper and Thomas Kuhn clash over whether science grows steadily by knocking down bad guesses, or leaps through dramatic "paradigm" revolutions. Unit 2 asks what makes a scientific answer a genuine *explanation*—is citing a general law enough, or must we trace causes? Unit 3 digs into "laws of nature": is gravity just a pattern of things falling, or an active link between natural properties? Finally, Unit 4 stages the realism debate: when a scientific theory predicts brilliantly, should we believe invisible things like electrons are truly real—or just useful tools?',
    simpleOverviewHi:
      'Science हमारे लिए vaccines, रॉकेट और स्मार्टफोन बनाती है—तो फिर philosophers आज भी इस पर इतनी तीखी बहस क्यों करते हैं कि science असल में काम कैसे करती है? यह course हर लैब एक्सपेरिमेंट के पीछे छुपे चार बड़े सवाल खोलता है। Unit 1 में Karl Popper और Thomas Kuhn इस बात पर भिड़ते हैं कि क्या science गलत अंदाज़ों को गिरा-गिराकर धीरे-धीरे बढ़ती है, या बड़े Paradigm revolutions के ज़रिए छलांग लगाती है। Unit 2 पूछता है कि किसी वैज्ञानिक जवाब को असली Explanation कौन बनाता है—सिर्फ कोई नियम बताना, या असली कारण (causes) ढूँढना? Unit 3 ’Laws of Nature’ की जांच करता है: क्या gravity सिर्फ चीज़ों के गिरने का एक पैटर्न है, या natural properties के बीच कोई गहरा जुड़ाव? और Unit 4 Scientific Realism की बहस लाता है: जब कोई थ्योरी शानदार prediction करे, तो क्या हमें electrons जैसी अनदेखी चीज़ों को सचमुच मौजूद मानना चाहिए या सिर्फ काम चलाने वाले tools?',
    whatIsIt:
      '**Philosophy of Science (`DU DSE 61 / CBCS PHIL 405`, 4 Credits)** investigates the rational architecture, metaphysical presuppositions, and epistemic limits of natural science. Moving systematically across four interlocking pillars—**scientific method and historical change**, **scientific explanation**, **laws of nature**, and **scientific realism versus antirealism**—the course asks what separates genuine science from pseudoscience, what turns a collection of facts into an authentic explanation, whether natural laws are mere cosmic patterns or expressions of real causal powers, and whether successful scientific theories reveal unseen reality or merely organize observable experience.',
    whyItMatters:
      'In contemporary debates over climate modeling, epidemiological forecasting, AI black-box models, and fundamental physics, the public constantly hears appeals to **“scientific proof,” “natural law,” “causal mechanism,”** and **“scientific truth.”** Yet philosophers of science expose deep puzzles hiding beneath every one of those slogans: *(1)* Why can no finite stack of confirming observations ever logically prove a universal theory—and why do scientists hold onto a paradigm even when data contradict it? *(2)* Why does knowing the height of a flagpole explain its shadow, whereas knowing the shadow’s length predicts the pole’s height without explaining it—and why does Nancy Cartwright argue that fundamental laws explain precisely because they are literally false? *(3)* Are laws of nature merely summaries of what happens (`Humean regularities`), governing relations between universals (`Dretske`), or necessary outgrowths of dispositional properties (`Bird`)? *(4)* Finally, if once-successful theories like phlogiston and caloric turned out false, why should we believe today’s unobservable posits (`quarks, fields, dark energy`) are true rather than merely empirically adequate (`van Fraassen, Stanford, Wray`)?',
    unitArc:
      '**Unit 1 (*The Nature of Science*)** opens at the level of **scientific methodology and history**, contrasting Karl Popper’s normative logic of **falsification** (*Godfrey-Smith 2016*) with Thomas Kuhn’s historical account of **normal science, paradigms, and revolutions** (*Bird 2004*). **Unit 2 (*Nature of Scientific Explanation*)** moves inward to what theories *do* once accepted: Carl Hempel’s **Deductive–Nomological (`D-N`) covering-law model** (*1998*) is dismantled by Wesley Salmon’s **causal-mechanical critique**, broadened by Alexander Reutlinger’s (**2017**) survey of causal and **non-causal explanations**, and challenged at its foundation by Nancy Cartwright’s (**1980**) thesis that true phenomenological laws explain little while explanatory fundamental laws “lie.” **Unit 3 (*Laws of Nature*)** zooms directly into the metaphysical engine assumed by Unit 2: Fred Dretske’s (**1977**) refutation of Humean **regularities** in favor of second-order **relations between universals**, followed by Alexander Bird’s (**2005**) **dispositionalist** derivation of laws from essential causal potencies. **Unit 4 (*Contemporary Debates on Scientific Realism*)** closes the epistemological circle by asking what our best explanatory and law-like theories entitle us to believe: Bas van Fraassen’s (**1998**) **constructive empiricism** (*empirical adequacy vs. truth*), P. Kyle Stanford’s (**2000**) antirealist explanation of predictive success via **predictive similarity**, and K. Brad Wray’s (**2013**) critical audit of the **success–truth link**.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Models, Demarcation & Fundamental Contrasts',
        competency:
          'State Popper’s **falsifiability** criterion, define Kuhnian **paradigm** and **normal science**, write out Hempel’s **D-N schema** (`laws + initial conditions ⊢ explanandum`), contrast **accidental vs. nomic generalizations** (`Dretske`), and distinguish **scientific realism** from van Fraassen’s **empirical adequacy**.',
        diagnosticCheck:
          'Can you show in two lines why observing 1,000 white swans fails to deductively verify “All swans are white,” whereas observing a single black swan deductively falsifies it—and state what Kuhn says scientists *actually* do when an anomaly appears?',
      },
      {
        tier: 'Intermediate',
        focus: 'Canonical Counterexamples & Explanatory / Metaphysical Pivots',
        competency:
          'Deploy Salmon’s **flagpole asymmetry** and **hexed-salt irrelevance** objections against Hempel’s D-N model; explain Dretske’s **opacity/intensionality** and **counterfactual** tests against regularity theories; analyze Bird’s **dispositional essentialism**; and reconstruct van Fraassen’s **Darwinian selection** reply to the No-Miracles Argument.',
        diagnosticCheck:
          'Why can a barometer drop reliably predict an approaching storm (`satisfying D-N conditions`) yet fail completely to *explain* the storm—and how do Salmon’s causal-mechanical model and Reutlinger’s interventionist framework diagnose that gap?',
      },
      {
        tier: 'Advanced',
        focus: 'Cross-Unit Polemics: Holism, Ceteris Paribus Idealization & Antirealist Explanations',
        competency:
          'Connect **Duhem–Quine holism** to Popper’s problem of auxiliary hypotheses (`Godfrey-Smith 2016`) and Kuhn’s crisis dynamics (`Bird 2004`); defend or critique Cartwright’s (**1980**) **facticity dilemma** (*truth vs. explanatory power*); evaluate Bird’s (**2005**) answer to Armstrong’s **Inference Problem** (`and finks/antidotes`); and test Stanford’s (**2000**) **predictive similarity** against realist defenses.',
        diagnosticCheck:
          'Why does Cartwright claim that Newton’s law of gravitation or Coulomb’s law only state what happens *ceteris paribus*—and how does that undermine Hempel’s requirement that the *explanans* be strictly true?',
      },
      {
        tier: 'Expert',
        focus: 'Structural Subtleties, Historiographic Nuances & Exam Traps',
        competency:
          'Hold sharp primary-text distinctions cleanly: **Popper’s *corroboration* is NOT probabilistic confirmation** (`Godfrey-Smith 2016`); **Kuhn does NOT endorse irrational mob psychology** (`Bird 2004` highlights shared epistemic values and exemplar cognition); **Reutlinger (2017)** shows counterfactual theories can cover *both* causal and mathematical/topological non-causal explanations; **Bird’s (2005)** dispositionalist laws are **metaphysically necessary**, unlike Dretske/Armstrong’s contingent nomic relations; and **Wray (2013)** shows how *selective realism* struggles against historical cases where non-referring theoretical posits generated genuine **novel predictions**.',
        diagnosticCheck:
          'Why is treating Kuhn’s **incommensurability** as “total mutual unintelligibility” an exam trap—and why is treating van Fraassen’s **observable/unobservable** distinction as identical to the positivists’ **observational/theoretical vocabulary** distinction a fatal misreading?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: THE NATURE OF SCIENCE
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'The Nature of Science',
      whatThisUnitCovers:
        'Examines competing accounts of scientific rationality, demarcation, and historical change: Karl Popper’s falsificationist methodology and its contemporary assessment in **Peter Godfrey-Smith (2016)** (*“Popper’s philosophy of science: Looking ahead”*), paired with Thomas Kuhn’s paradigm-centered model of normal science and revolutions in **Alexander Bird (2004)** (*“Kuhn and philosophy of science in the twentieth century”*).',
      simpleIntro:
        'What separates real science like astronomy from fake science like horoscopes? Karl Popper gave a crisp, famous answer: real science sticks its neck out and makes risky predictions you can *prove wrong* (falsify), while pseudo-science twists every outcome to look right. Then Thomas Kuhn looked at actual history books and shook everything up: scientists don’t spend all day trying to break their theories! Most of the time they do "normal science" inside a shared textbook framework—a "paradigm"—until stubborn weird clues trigger a total scientific revolution. Unit 1 weighs both giants through modern eyes.',
      simpleIntroHi:
        'Astronomy जैसी असली science और horoscope जैसी नकली science (pseudo-science) में फर्क कैसे करें? Karl Popper ने एक मशहूर और तेज़ जवाब दिया: असली science जोखिम उठाकर ऐसे दावे करती है जिन्हें आप गलत साबित (Falsify) कर सकें, जबकि नकली science हर नतीजे को मोड़कर खुद को सही बता देती है। फिर Thomas Kuhn ने विज्ञान का इतिहास देखा और पूरा खेल पलट दिया: वैज्ञानिक सारा दिन अपनी थ्योरी तोड़ने की कोशिश नहीं करते, बल्कि ज़्यादातर वक्त वे एक साझा नियम-पुस्तक—एक Paradigm—के अंदर ’Normal Science’ की पहेलियाँ सुलझाते हैं, जब तक कि अजीब उलझनें (Anomalies) किसी क्रांति को जन्म न दे दें। Unit 1 में हम दोनों दिग्गजों को आज के नज़रिए से परखते हैं।',
      readingGuides: [
        {
          citation: 'Godfrey-Smith, P. (2016) — Popper’s Philosophy of Science: Looking Ahead',
          simpleTakeaway:
            'Popper said scientists should test bold theories ruthlessly and ditch them the instant one experiment fails. Godfrey-Smith cheers Popper’s passion for honesty and fearless testing, yet points out a catch: in real labs, when a good theory fails once, scientists rarely throw it out right away—they check their telescope, tweak a side assumption, and keep looking!',
          deepInsight:
            'Godfrey-Smith reassesses Popper’s falsificationism and demarcation criterion in light of Quine–Duhem holism and Bayesian confirmation theory. While showing why strict falsificationism fails both descriptively (scientists tolerate anomalies) and normatively (discarding well-supported theories on single counter-instances is irrational), he salvages Popper’s enduring insight into critical openness, severe testing, and anti-dogmatic scientific institutions.',
          simpleTakeawayHi:
            'Popper का कहना था कि वैज्ञानिकों को दमदार थ्योरी की बेरहमी से परीक्षा लेनी चाहिए और एक भी एक्सपेरिमेंट फेल होते ही उसे छोड़ देना चाहिए। Godfrey-Smith Popper की ईमानदारी और निडर जांच की तारीफ तो करते हैं, लेकिन एक बड़ी दिक्कत भी दिखाते हैं: असली लैब में जब कोई अच्छी थ्योरी एक बार फेल होती है, तो वैज्ञानिक उसे तुरंत कचरे में नहीं फेंकते—वे पहले अपना टेलिस्कोप चेक करते हैं और दूसरी सह-मान्यताएँ (assumptions) सुधारते हैं!',
          deepInsightHi:
            'Godfrey-Smith Quine–Duhem Holism और Bayesian confirmation theory की रोशनी में Popper के Falsificationism और Demarcation criterion की दोबारा समीक्षा करते हैं। वे दिखाते हैं कि सख्त falsificationism न तो ऐतिहासिक रूप से सही है (वैज्ञानिक anomalies को सहते हैं) और न ही normatively समझदारी भरा (एक अकेले counter-instance पर मजबूत थ्योरी छोड़ना अतार्किक है), फिर भी वे Popper की खुली आलोचना और कठोर परीक्षण की भावना को बचाए रखते हैं।',
        },
        {
          citation: 'Bird, A. (2004) — Kuhn and Philosophy of Science in the Twentieth Century',
          simpleTakeaway:
            'Thomas Kuhn changed how everyone talks about science by coining "paradigm shift." Normally, scientists solve puzzles inside one trusted rulebook (like Newton’s physics). Only when weird mysteries pile up into a crisis does a brand-new rulebook (like Einstein’s relativity) take over—so radically that the old and new generations almost speak different languages! Bird evaluates what Kuhn got right and where he pushed too far.',
          deepInsight:
            'Bird surveys Kuhn’s Structure of Scientific Revolutions—normal science, anomalies, crisis, paradigm shifts, and incommensurability—against both logical empiricism and later sociological relativism. Arguing that Kuhn was less an irrationalist relativist than often portrayed, Bird shows how Kuhn’s naturalistic turn toward exemplars and cognitive psychology reshaped epistemology, even while criticizing Kuhn’s extreme semantic skepticism about cross-paradigm progress.',
          simpleTakeawayHi:
            'Thomas Kuhn ने ’Paradigm Shift’ शब्द को घर-घर पहुँचाया। आमतौर पर वैज्ञानिक एक ही भरोसेमंद नियम-पुस्तक (जैसे न्यूटन की फिजिक्स) के भीतर पहेलियाँ हल करते हैं। सिर्फ जब अनसुलझे रहस्य बढ़कर संकट (crisis) बन जाते हैं, तब एक बिल्कुल नई नियम-पुस्तक (जैसे आइंस्टीन की relativity) उसकी जगह लेती है—इतनी अलग कि पुरानी और नई पीढ़ी लगभग अलग-अलग भाषा बोलती दिखती है! Bird जांचते हैं कि Kuhn कहाँ सही थे और कहाँ उन्होंने बात को बहुत दूर खींच दिया।',
          deepInsightHi:
            'Bird logical empiricism और बाद के sociological relativism दोनों के मुकाबले Kuhn की किताब के मुख्य विचारों—Normal Science, Anomalies, Crisis, Paradigm Shifts और Incommensurability—का मूल्यांकन करते हैं। वे तर्क देते हैं कि Kuhn उतने irrational relativist नहीं थे जितना अक्सर मान लिया जाता है; Exemplars और cognitive psychology की तरफ उनका झुकाव epistemology को नया रूप देता है, हालाँकि Bird cross-paradigm प्रगति पर Kuhn के ज़्यादा semantic संदेह की आलोचना करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Falsification, Demarcation, and Popper’s Legacy',
          tier: 'Basic',
          simpleBasicsHi:
            'Karl Popper के अनुसार असली science की पहचान साबित होने (provability) में नहीं, बल्कि Falsifiability में है—यानी कोई थ्योरी तभी वैज्ञानिक है जब वह ऐसे risky और testable predictions करे जिन्हें अनुभव या एक्सपेरिमेंट गलत साबित कर सके। जैसे एक भविष्यवक्ता कहे कि ’जल्द ही कुछ अनपेक्षित होगा’ तो यह कभी गलत साबित नहीं हो सकता और इससे कुछ सीखने को नहीं मिलता; इसके उलट, Einstein की General Relativity ने ऐसा सटीक दावा किया था कि अगर तारे की रोशनी न मुड़ती तो थ्योरी फेल हो जाती।',
          simpleDeepHi:
            'Popper Hume की induction समस्या से बचने के लिए Deductive Asymmetry का सहारा लेते हैं: हज़ारों सही उदाहरण (Fa₁, Fa₂, …) किसी universal law ∀x(Fx → Gx) को साबित नहीं कर सकते, पर एक भी उल्टा उदाहरण Modus Tollens से उसे खारिज कर सकता है। फिर भी, Duhem–Quine Holism दिखाती है कि कोई थ्योरी अकेले टेस्ट नहीं होती बल्कि auxiliary assumptions के साथ टेस्ट होती है, इसलिए गलती थ्योरी की बजाय उपकरण में भी हो सकती है।',
          layer1_whatIsIt:
            'Karl Popper argued that the hallmark of genuine science is **falsifiability**, not provability or inductive confirmation. A theory is scientific only if it makes risky, testable predictions that could, in principle, collide with observation and be proven false via deductive *modus tollens*.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a fortune-teller whose horoscope says, “Something unexpected may affect your plans soon.” No matter what happens, the claim bends to fit it—it risks nothing, so it teaches nothing. By contrast, Einstein’s General Relativity risked a precise prediction about starlight bending during the 1919 eclipse (`Eddington`): had the stars appeared in their Newtonian positions, the theory would have been refuted. Without Popper’s **demarcation criterion**, astrology, conspiracy theories, and unfalsifiable dogma could wear the badge of science simply by collecting confirming anecdotes.',
          layer3_deepMechanism:
            '1. **Hume’s Problem Bypassed:** Popper accepts Hume’s verdict that no finite number of positive instances (`Fa₁, Fa₂, … Faₙ`) deductively justifies a universal law `∀x(Fx → Gx)`. Instead of induction, Popper grounds science in **deductive asymmetry**: while no observation set verifies `∀x(Fx → Gx)`, a single accepted singular counter-instance `Fa ∧ ¬Ga` *deductively refutes* it via *modus tollens*.\n2. **Conjectures and Refutations:** Science advances through bold, high-content **conjectures** followed by ruthless attempts at **refutation** (`eliminative trial and error`). Theories that survive severe tests earn **corroboration**—not probabilistic confirmation or certainty, merely a track record of having withstood attempts to kill them.\n3. **Godfrey-Smith’s (2016) Contemporary Audit:** Peter Godfrey-Smith credits Popper for embedding fallibilism, risk-taking, and anti-dogmatism in scientific culture, yet diagnoses deep structural flaws: **(a) Duhem–Quine holism** (observation tests a *bundle* of theory + auxiliary assumptions, never a lone hypothesis, so logic alone never dictates which strand to discard), **(b) statistical/probabilistic claims** (which cannot be strictly falsified by finite samples), and **(c) the exclusion of induction** (real decision-making and engineering require trusting corroborated theories as *reliable guides to the future*, something pure non-inductive corroboration cannot justify).',
          layer4_dialecticalObjections:
            '**Kuhn & Lakatos’s Historical Pūrvapakṣa:** If scientists strictly discarded any theory confronting a counter-observation, Newton’s mechanics would have been abandoned over Uranus’s orbital anomalies instead of prompting the discovery of Neptune! **Popper’s Reply:** Distinguish *logical falsifiability* from *methodological falsificationism*—scientists may propose auxiliary hypotheses (like an unseen planet), *provided* those adjustments are independently testable and increase empirical content rather than acting as *ad hoc* shields. **Godfrey-Smith’s Bridge:** Modern Bayesianism and naturalized philosophy of science retain Popper’s insistence on risky predictions while restoring inductive probability.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Corroboration ≠ Confirmation:** Never write that passing severe tests makes a Popperian theory “more probable” or “inductively confirmed.” For Popper, **corroboration** is strictly a *backward-looking* historical report card of past test survival, carrying zero inductive guarantee about tomorrow. Godfrey-Smith (2016) pinpoints precisely this tension—alongside the formal collapse of Popper’s quantitative **verisimilitude** (`truthlikeness`) definition by Miller and Tichý—as the point where Popper’s anti-inductivism strains scientific rationality.',
          primarySource:
            'Godfrey-Smith, P. (2016), “Popper’s philosophy of science: Looking ahead,” pp. 104–124; Popper, K. (1972), Objective Knowledge',
          recallAnchor:
            'Deductive Asymmetry: 1,000 confirmations ≠ proof; 1 counter-instance ⊢ refutation (yet Duhem–Quine holism blurs the target).',
        },
        {
          id: 'u1_c2',
          name: 'Paradigms, Normal Science, and Anomalies (Kuhn)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Thomas Kuhn (जिन्हें Alexander Bird समझाते हैं) कहते हैं कि परिपक्व science हर वक्त अपनी बुनियादी थ्योरी को गलत साबित करने में नहीं लगी रहती। इसके बजाय वह Normal Science में काम करती है: एक साझा Paradigm (नियमों और उदाहरणों का ढाँचा) मानकर अनुशासित तरीके से पहेलियाँ सुलझाती है—बिल्कुल शतरंज खेलने की तरह, जहाँ आप मोहरों के नियम बदलने के बजाय उन नियमों के भीतर नई चालें खोजते हैं, जब तक कि अनसुलझी Anomalies संकट न खड़ा कर दें।',
          simpleDeepHi:
            'Bird (2004) Kuhn के ’Paradigm’ शब्द के दो मतलब साफ करते हैं: पहला, Disciplinary Matrix (साझा गणितीय सूत्र जैसे F = ma, मॉडल और मूल्य); और दूसरा, Exemplar (समस्या हल करने के वे ठोस नमूने जिनसे नए छात्र सीखते हैं)। जब बार-बार कोशिश के बाद भी बुनियादी समस्याएँ (stubborn anomalies) हल नहीं होतीं, तो Normal Science टूटकर Crisis में बदल जाती है।',
          layer1_whatIsIt:
            'Thomas Kuhn (1962), as analyzed by Alexander Bird (2004), argued that mature science does not spend most of its time trying to falsify its own core theories. Instead, it operates inside **normal science**: disciplined **puzzle-solving** governed by a shared **paradigm** until stubborn mismatches (**anomalies**) accumulate into a crisis.',
          layer2_whyItMattersAndAnalogy:
            'Think of mastering chess versus constantly rewriting the rules of chess. Grandmasters discover breathtaking strategies *only because* everyone takes the rules of piece movement for granted. If players questioned whether knights move in L-shapes after every lost game, deep chess theory would never exist. Similarly, normal scientists assume their paradigm’s core laws so they can solve intricate, esoteric puzzles—like calculating exact planetary perturbations or mapping crystal structures—without reinventing foundational physics every Monday.',
          layer3_deepMechanism:
            '1. **Two Senses of Paradigm:** Bird (2004) highlights Kuhn’s dual usage (later clarified in the 1969 Postscript): *(i) Disciplinary Matrix*—shared symbolic generalizations (`F = ma`), metaphysical models, epistemic values, and standards; *(ii) Exemplar*—concrete problem-solutions (e.g., inclined-plane derivations or harmonic oscillators) through which apprentices learn *by similarity* how to see and tackle new phenomena.\n2. **Normal Science as Puzzle-Solving:** Unlike Popper’s permanent revolution, normal scientists do not treat a mismatch between theory and experiment as a refutation of the paradigm; they treat it as a test of *their own skill* (`a puzzle`), blaming apparatus, boundary approximations, or calculation errors first.\n3. **Anomalies and Crisis:** When a mismatch resists every ingenious repair by the finest practitioners over sustained time, it hardens into an **anomaly**. Proliferating anomalies eroding confidence in the paradigm’s puzzle-solving promise trigger **crisis**, loosening dogmatic rules and inviting radical speculative alternatives.',
          layer4_dialecticalObjections:
            '**Popper’s Critique of Normal Science:** Popper condemned Kuhn’s normal scientist as a pathetic, uncritical dogmatist who has “been taught badly” and poses a danger to civilization. **Kuhn & Bird’s (2004) Counter-Reply:** Dogmatic commitment is not intellectual laziness; it is the *epistemic precondition* for uncovering subtle anomalies! Without spending decades squeezing precision out of Newtonian mechanics or Ptolemaic epicycles, scientists would never have detected the tiny discrepancies (`e.g., Mercury’s perihelion precession`) that eventually made revolutionary breakthroughs necessary.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — “Paradigm” ≠ Mere Theory:** Do not reduce a Kuhnian paradigm to a propositional set of axioms. Alexander Bird (2004) emphasizes that Kuhn’s deepest philosophical innovation lies in **exemplars**: non-verbal, pattern-recognition prototypes embedded in scientific training and perceptual habit. That cognitive insight, rather than mere sociology, explains why textbooks and lab drills anchor normal science.',
          primarySource:
            'Bird, A. (2004), “Kuhn and philosophy of science in the twentieth century,” pp. 61–74; Kuhn, T. (1962), The Structure of Scientific Revolutions',
          recallAnchor:
            'Paradigm = Disciplinary Matrix + Exemplar → Normal Science (Puzzle-Solving) → Stubborn Anomaly → Crisis.',
        },
        {
          id: 'u1_c3',
          name: 'Scientific Revolutions, Incommensurability, and Progress',
          tier: 'Advanced',
          simpleBasicsHi:
            'जब पुराना Paradigm संकट में आकर टूटता है और उसकी जगह कोई नया प्रतिद्वंद्वी Paradigm ले लेता है, तो Scientific Revolution होती है। यह बदलाव वैसा ही है जैसे बत्तख-खरगोश (duck–rabbit) वाले चित्र में अचानक ’चोंच’ ’कान’ बन जाती है: नए और पुराने Paradigm के बीच कोई एक तटस्थ तराजू नहीं होता (जिसे Incommensurability कहते हैं), इसलिए Kuhn विज्ञान की प्रगति को एक अंतिम सत्य की ओर दौड़ की बजाय समस्याएँ सुलझाने की विकास-यात्रा मानते हैं।',
          simpleDeepHi:
            'Kuhn की Incommensurability के तीन पहलू हैं: Methodological (कौन-से सवाल और व्याख्याएँ मान्य हैं), Perceptual (एक ही चीज़ को अलग ढंग से देखना), और Semantic (उसी शब्द, जैसे ’mass’, का नया अर्थ हो जाना)। फिर भी इसका मतलब पूरी तरह अतार्किक होना नहीं है; Kuhn के अनुसार विज्ञान किसी तयशुदा अंतिम Truth की तरफ नहीं बल्कि evolutionary specialization और बेहतर problem-solving की तरफ बढ़ता है।',
          layer1_whatIsIt:
            'When crisis ends with the adoption of a rival paradigm, science undergoes a **scientific revolution**—a non-cumulative shift in concepts, standards, and perception. Because old and new paradigms lack a fully neutral common measure (**incommensurability**), Kuhn replaces the view of progress toward one final Truth with evolutionary **problem-solving growth**.',
          layer2_whyItMattersAndAnalogy:
            'Think of the duck–rabbit illusion. Nothing on the paper changes, yet once your mind flips from seeing a duck to seeing a rabbit, the “beak” instantly becomes “ears.” Similarly, when chemistry shifted from phlogiston to Lavoisier’s oxygen paradigm, or physics moved from Newton to Einstein, terms like *mass* or *element* changed their structural role, making direct, line-by-line translation into a single neutral court impossible.',
          layer3_deepMechanism:
            '1. **Three Dimensions of Incommensurability:** *(a) Methodological/Standards*—competing paradigms disagree over which problems matter most and what counts as an acceptable explanation (e.g., Cartesians demanding mechanical contact vs. Newtonians accepting action-at-a-distance gravity); *(b) Observational/Perceptual*—observation is **theory-laden**, shaped by exemplar training so scientists “see” different phenomena (`Galileo sees a pendulum where Aristotelians see constrained fall`); *(c) Semantic*—core theoretical terms (`mass` in Newton vs. relativistic `mass`) shift meaning holistically across paradigms.\n2. **Kuhn’s Reconfiguration of Progress:** If paradigms are incommensurable, science cannot be a monotonic march getting closer to absolute metaphysical truth. Instead, Kuhn likens scientific progress to **Darwinian evolution**: progress *from* earlier stages (increasing puzzle-solving power, precision, and specialized niches), not progress *toward* a pre-fixed teleological endpoint.\n3. **Bird’s (2004) Twentieth-Century Assessment:** Bird traces how Kuhn shattered Logical Empiricism’s tidy distinction between *context of discovery* and *context of justification*, accidentally inspiring radical **Sociology of Scientific Knowledge (`Strong Programme`)**—even though Kuhn himself insisted shared epistemic values (`accuracy, consistency, scope, simplicity, fruitfulness`) keep paradigm choice rational rather than arbitrary.',
          layer4_dialecticalObjections:
            '**Imre Lakatos & Realism’s Charge:** Calling paradigm switches “gestalt conversions” reduces theory choice to “mob psychology” and invites epistemological relativism. **Kuhn & Bird’s (2004) Reply:** Incommensurability means *no algorithmic neutral translation*, NOT *total incomparability*. Scientists share a concrete world of practical problems and five core epistemic values, even if individual scientists weigh accuracy vs. simplicity differently during revolutionary transitions.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Incommensurable ≠ Incomparable:** Students routinely mistake Kuhnian *incommensurability* for “scientists in rival paradigms cannot understand or rationally compare one another at all.” Bird (2004) carefully separates Kuhn’s modest semantic/taxonomic point (*no lossless point-by-point common metric*) from extreme relativist caricatures, and notes how Kuhn’s historicist turn paradoxically paved the way for **naturalized epistemology** (`cognitive science of exemplars`) rather than anti-science constructivism.',
          primarySource:
            'Bird, A. (2004), “Kuhn and philosophy of science in the twentieth century,” pp. 61–74; Kuhn, T. (1962), Ch. IX–XIII',
          recallAnchor:
            'Incommensurability = Semantic + Perceptual + Methodological shift (NOT total irrationality); Progress = Evolutionary specialization, not teleological Truth.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Popper’s Deductive Asymmetry & Anti-Inductivist Demarcation',
          proponent: 'Karl Popper (assessed by Peter Godfrey-Smith 2016)',
          sourceWork: 'Godfrey-Smith (2016), “Popper’s philosophy of science: Looking ahead”',
          premises: [
            'P1: Universal scientific laws have the logical form ∀x(Fx → Gx), which ranges over infinitely many actual and possible instances.',
            'P2: No finite set of positive observations (Fa₁ ∧ Ga₁, … Faₙ ∧ Gaₙ) can deductively entail ∀x(Fx → Gx) (Hume’s problem of induction).',
            'P3: By contrast, a single accepted basic statement of the form Fa ∧ ¬Ga deductively entails ¬∀x(Fx → Gx) via modus tollens.',
            'P4 (Demarcation Bridge): Genuine empirical science must operate through deductive logic alone, exposing claims to empirical refutation rather than seeking endless confirmations.',
          ],
          bridgeRule: 'Logical Asymmetry + Deductive Rationalism ⊢ Falsifiability as Demarcation',
          conclusion:
            'Therefore, scientific theories can never be verified or inductively confirmed as probable; they qualify as scientific iff they are falsifiable, and progress consists solely of bold conjectures surviving severe attempts at refutation (corroboration).',
          classicObjection:
            'Duhem–Quine Holism & Probabilistic Laws (Godfrey-Smith 2016): Observations never confront an isolated hypothesis—they test a whole web of auxiliary assumptions and instruments, so a negative result never tells us deductively *which* premise is false. Moreover, statistical hypotheses (`e.g., “70% of radium atoms decay within X years”`) are logically compatible with any finite sample.',
          counterReply:
            'Popper shifts from *naive* to **methodological falsificationism**: scientists treat background knowledge as provisionally unproblematic and forbid *ad hoc* auxiliary rescues that fail to generate new testable predictions. Yet Godfrey-Smith (2016) concludes that rejecting *all* inductive support leaves Popper unable to explain why we rationally rely on well-corroborated theories for bridges, medicine, and future predictions.',
          simpleSummaryHi:
            'Popper का तर्क कहता है कि वैज्ञानिक नियम universal form ∀x(Fx → Gx) में होते हैं, जिन्हें कितने भी सकारात्मक उदाहरणों से verify नहीं किया जा सकता, लेकिन एक ही counter-instance (Fa ∧ ¬Ga) उन्हें modus tollens से deductively झूठा साबित (falsify) कर सकता है। इसलिए science की पहचान falsifiability है, और वैज्ञानिक प्रगति bold conjectures व severe refutation tests से होती है। Godfrey-Smith (2016) Duhem–Quine holism का objection उठाते हैं कि टेस्ट में अकेली hypothesis नहीं बल्कि auxiliary assumptions का पूरा पैकेज परखा जाता है; Popper methodological falsificationism अपनाकर जवाब देते हैं कि वैज्ञानिक पृष्ठभूमि को अस्थायी रूप से स्थिर मानकर ad hoc बचाव पर रोक लगाते हैं।',
        },
        {
          id: 'u1_a2',
          title: 'Kuhn’s Defense of Normal-Science Dogmatism Against Falsificationism',
          proponent: 'Thomas Kuhn (analyzed by Alexander Bird 2004)',
          sourceWork: 'Bird (2004), “Kuhn and philosophy of science in the twentieth century”',
          premises: [
            'P1: Historically, every major scientific paradigm faces stubborn mismatches (“anomalies”) with observation or calculation from the moment of its birth (e.g., Newtonian discrepancies with lunar/planetary orbits).',
            'P2: If scientists obeyed naive falsificationism and immediately abandoned any theory facing a counter-instance, no paradigm would ever endure long enough to develop precise instruments, mathematical tools, and esoteric puzzle-solutions.',
            'P3: Detecting deep, revolutionary flaws in nature requires years of intense, focused puzzle-solving inside a stable paradigm.',
          ],
          bridgeRule: 'Historical Constraint + Epistemic Prerequisite for Deep Discovery',
          conclusion:
            'Therefore, dogmatic commitment to a paradigm during normal science is not anti-scientific; it is rationally indispensable for scientific progress, reserving paradigm rejection strictly for rare periods of sustained crisis.',
          classicObjection:
            'Irrationalism & Relativism Charge: If paradigms determine both what counts as a puzzle and what counts as a valid observation (`theory-ladenness`), then normal science looks closed-minded and revolutionary paradigm shifts look like non-rational religious conversions.',
          counterReply:
            'Alexander Bird (2004) shows that Kuhn’s appeal to **shared epistemic values** (accuracy, consistency, breadth of scope, simplicity, fruitfulness) plus concrete cognitive learning via **exemplars** preserves rational constraint across paradigms—even though those values guide judgment rather than acting as a mechanical decision algorithm.',
          simpleSummaryHi:
            'Kuhn इतिहास से दिखाते हैं कि हर बड़ा scientific paradigm शुरुआत से ही कई mismatches (anomalies) झेलता है; अगर वैज्ञानिक naive falsificationism मानकर पहली ही गड़बड़ पर paradigm छोड़ दें, तो कोई सिद्धांत कभी गहराई तक विकसित नहीं हो पाएगा। इसलिए normal science के दौरान paradigm के प्रति निष्ठा और focused puzzle-solving ही असली बड़ी खामियाँ पकड़ने की शर्त है, और paradigm सिर्फ गहरे crisis में बदलता है। Theory-ladenness से irrationalism या relativism के आरोप पर Alexander Bird (2004) दिखाते हैं कि Kuhn के shared epistemic values (accuracy, consistency, scope, simplicity, fruitfulness) तर्कसंगत तुलना को बनाए रखते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Falsifiability (Demarcation Criterion)',
          tradition: 'Critical Rationalism (Popper)',
          literalMeaning: 'Capability of being shown false by a possible observation',
          technicalMeaning:
            'A statement or theory is scientific iff it logically rules out at least one class of observable basic statements (`potential falsifiers`), exposing itself to refutation by *modus tollens*.',
          simpleMeaningHi:
            'Falsifiability (Demarcation Criterion) वह कसौटी है जिसके अनुसार कोई सिद्धांत तभी वैज्ञानिक माना जाएगा जब वह कम से कम ऐसे observable हालात बताए जो सच होने पर उसे modus tollens से गलत साबित कर दें (verifiability या inductivism से अलग)।',
          contrastTerm: 'Verifiability / Inductivism (Logical Positivism)',
          sourceAnchor: 'Godfrey-Smith (2016), pp. 104–124',
        },
        {
          term: 'Corroboration',
          tradition: 'Critical Rationalism (Popper)',
          literalMeaning: 'Strengthening or backing up through trial',
          technicalMeaning:
            'A strictly non-inductive, backward-looking report measuring the severity and number of sincere falsification tests a theory has survived so far—without implying higher probability of future truth.',
          simpleMeaningHi:
            'Corroboration किसी सिद्धांत के अतीत का एक non-inductive रिपोर्ट कार्ड है जो बताता है कि उसने कितने कड़े falsification tests झेले हैं—यह भविष्य में उसके सच होने की probability या inductive confirmation नहीं बढ़ाता।',
          contrastTerm: 'Confirmation / Degree of Probability',
          sourceAnchor: 'Godfrey-Smith (2016), pp. 104–124',
        },
        {
          term: 'Paradigm (Exemplar & Disciplinary Matrix)',
          tradition: 'Historicist Philosophy of Science (Kuhn)',
          literalMeaning: 'From Greek paradeigma — pattern, model, or example',
          technicalMeaning:
            'Dual structure governing normal science: *(1) Disciplinary Matrix* (laws, models, shared values) and *(2) Exemplars* (canonical concrete problem-solutions training perception and puzzle-solving).',
          simpleMeaningHi:
            'Paradigm (Exemplar & Disciplinary Matrix) Kuhn की वह दोहरी संरचना है जो normal science को चलाती है: इसमें नियम-मूल्यों का Disciplinary Matrix और वे ठोस Exemplars (नमूना हल) शामिल हैं जो वैज्ञानिकों की नजर और puzzle-solving की आदत गढ़ते हैं।',
          contrastTerm: 'Axiomatic Theory / Research Programme',
          sourceAnchor: 'Bird (2004), pp. 61–74; Kuhn (1962)',
        },
        {
          term: 'Incommensurability',
          tradition: 'Historicist Philosophy of Science (Kuhn)',
          literalMeaning: 'Lacking a common standard of measurement',
          technicalMeaning:
            'The impossibility of translating or adjudicating rival paradigms through a fully neutral, shared observational language and fixed algorithmic rules, spanning semantic, perceptual, and methodological shifts.',
          simpleMeaningHi:
            'Incommensurability का मतलब है कि दो विरोधी paradigms की तुलना किसी पूरी तरह neutral observational भाषा या पक्के algorithmic पैमाने से नहीं हो सकती, क्योंकि उनके अर्थ, देखने के तरीके और मानदंड बदल जाते हैं।',
          contrastTerm: 'Cumulative Reduction / Theory-Neutral Observation',
          sourceAnchor: 'Bird (2004), pp. 61–74; Kuhn (1962)',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: NATURE OF SCIENTIFIC EXPLANATION
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Nature of Scientific Explanation',
      whatThisUnitCovers:
        'Traces the classic rise and multi-front critique of law-based models of explanation: **Carl G. Hempel (1998)** (*Deductive–Nomological model*), **Wesley Salmon** (*critique of D-N and turn to causal explanation*), **Alexander Reutlinger (2017)** (*contemporary causal/interventionist vs. non-causal explanations*), and **Nancy Cartwright (1980)** (*“The truth can’t explain much”*).',
      simpleIntro:
        'Knowing THAT something happens isn’t the same as understanding WHY it happens! Unit 2 asks: what turns a pile of true facts into a real scientific *explanation*? Carl Hempel offered the neat "covering-law" recipe: you explain an event by showing a general law of nature forced it to happen. Yet clever puzzles broke that recipe! A flagpole’s height plus the sun’s angle explains the shadow’s length—yet the shadow’s length plus the sun’s angle can ALSO calculate the flagpole’s height, even though shadows don’t cause flagpoles! Wesley Salmon, Alexander Reutlinger, and Nancy Cartwright hunt for better answers.',
      simpleIntroHi:
        'यह जान लेना कि कोई चीज़ होती है, यह समझने जैसा नहीं है कि वह क्यों होती है! Unit 2 पूछता है कि सच्चाई के ढेर को असली Scientific Explanation कौन-सी चीज़ बनाती है? Carl Hempel ने अपना साफ-सुथरा Covering-Law (D-N) मॉडल दिया: किसी घटना को समझाना मतलब दिखाना कि प्रकृति के किसी नियम ने उसका होना पक्का कर दिया था। लेकिन मज़ेदार पहेलियों ने इस नियम को तोड़ दिया! झंडे के खंभे की ऊँचाई और सूरज के कोण से परछाई की लंबाई समझ आती है—पर परछाई की लंबाई से भी तो खंभे की ऊँचाई निकाली जा सकती है, जबकि परछाई खंभे को पैदा नहीं करती! Wesley Salmon, Alexander Reutlinger और Nancy Cartwright बेहतर जवाब खोजते हैं।',
      readingGuides: [
        {
          citation: 'Hempel, C. G. (1998) — The Deductive-Nomological Model (pp. 337–346)',
          simpleTakeaway:
            'Why did your water pipe burst last winter? Hempel says a proper scientific explanation works like a tidy logical deduction: start with particular facts (the pipe was full of water and temperature dropped below zero) plus a general law (water expands when freezing), and "the pipe burst" follows automatically! Under Hempel’s covering-law model, explaining why something happened is just showing it had to happen.',
          deepInsight:
            'Hempel formalizes the Deductive–Nomological (D-N) model of scientific explanation, requiring the explanandum to be logically deduced from an explanans containing at least one true general law and antecedent conditions. Designed to purge unscientific metaphysics like vitalism, the D-N model equates explanation with nomic expectability—setting up the symmetry thesis between explanation and prediction that critics subsequently dismantled.',
          simpleTakeawayHi:
            'पिछली सर्दियों में पानी का पाइप क्यों फट गया? Hempel कहते हैं कि वैज्ञानिक व्याख्या एक साफ तर्क (logical deduction) की तरह होती है: खास हालात लीजिए (पाइप पानी से भरा था और तापमान शून्य से नीचे गया) और एक आम नियम जोड़िए (जमने पर पानी फैलता है), तो ’पाइप फट गया’ अपने-आप निकल आएगा! इस Covering-Law मॉडल में, किसी चीज़ की वजह समझाना बस यह दिखाना है कि नियमों के मुताबिक उसका होना तय था।',
          deepInsightHi:
            'Hempel scientific explanation का Deductive–Nomological (D-N) मॉडल बनाते हैं, जिसमें Explanandum को ऐसे Explanans से तार्किक रूप से निकालना (deduce करना) होता है जिसमें कम-से-कम एक सच्चा universal law और प्रारंभिक शर्तें हों। Vitalism जैसी अस्पष्ट बातों को हटाने के लिए बनाया गया यह मॉडल explanation को nomic expectability से जोड़ता है, जिससे explanation और prediction में बराबरी (symmetry thesis) आती है—जिसे आगे आलोचकों ने तोड़ा।',
        },
        {
          citation: 'Salmon, W. — Scientific Explanation (pp. 7–41)',
          simpleTakeaway:
            'Suppose a man takes birth-control pills every day for a year and doesn’t get pregnant! That fits a true general rule (men on birth-control pills never get pregnant), yet obviously the pills didn’t *explain* why he wasn’t pregnant! Using funny counterexamples like this and the flagpole shadow, Wesley Salmon argues Hempel missed the real heart of explanation: tracing actual physical causes, not just logical patterns.',
          deepInsight:
            'Salmon exposes the decisive failures of Hempel’s D-N and Inductive-Statistical (I-S) models through the flagpole asymmetry problem and the birth-control/hexed-salt irrelevance counterexamples. Demonstrating that logical deduction from laws cannot distinguish genuine causal factors from irrelevant correlations or reverse-effects, Salmon champions causal-mechanical explanation grounded in statistical relevance and physical causal processes.',
          simpleTakeawayHi:
            'मान लीजिए एक आदमी रोज़ birth-control pills खाता है और पूरे साल गर्भवती नहीं होता! यह एक सच्चे नियम पर खरा उतरता है (’जो पुरुष birth-control pills खाते हैं वे गर्भवती नहीं होते’), पर ज़ाहिर है गोलियों ने यह explain नहीं किया कि वह गर्भवती क्यों नहीं हुआ! ऐसे ही मज़ेदार उदाहरणों और खंभे की परछाई वाले सवाल से Wesley Salmon दिखाते हैं कि Hempel असली बात भूल गए: हमें तर्क के पैटर्न नहीं, बल्कि असली physical causes पकड़ने होते हैं।',
          deepInsightHi:
            'Salmon flagpole asymmetry और birth-control/hexed-salt जैसे irrelevance counterexamples से Hempel के D-N और Inductive-Statistical (I-S) मॉडल्स की कमज़ोरियाँ उजागर करते हैं। वे साबित करते हैं कि नियमों से सिर्फ logical deduction करने से असली कारणों और बेकार सहसंबंधों (correlations) में फर्क नहीं होता; इसलिए वे statistical relevance और physical causal processes पर टिका Causal-Mechanical मॉडल पेश करते हैं।',
        },
        {
          citation: 'Reutlinger, A. (2017) — Explanation Beyond Causation? (Philosophy Compass, 12[2])',
          simpleTakeaway:
            'Wait—must EVERY scientific explanation be about billiard-ball causes? Think of why you cannot cross seven bridges of a city once without repeating a bridge, or why heavy objects fall on curved paths in Einstein’s relativity: those are explained by geometry and math structure, not tiny physical pushes! Reutlinger maps new debates showing how non-causal explanations work in math, physics, and biology.',
          deepInsight:
            'Reutlinger surveys the contemporary shift beyond strictly causal accounts of explanation, examining distinctively mathematical, topological, structural, and equilibrium explanations in science. Assessing "counterfactual" monist theories (extending Woodward’s interventionism to non-causal dependencies) alongside pluralist approaches, he clarifies how non-causal explanations still preserve explanatory asymmetry and answer "what-if-things-had-been-different" questions.',
          simpleTakeawayHi:
            'ज़रा सोचिए: क्या हर वैज्ञानिक व्याख्या बिलियर्ड बॉल्स के टकराने जैसे causes से ही होती है? जैसे किसी शहर के सात पुलों को एक भी पुल दोहराए बिना पार करना क्यों नामुमकिन है, या आइंस्टीन की relativity में भारी चीज़ें मुड़े हुए रास्ते पर क्यों चलती हैं—इनकी वजह किसी धक्के में नहीं, बल्कि गणित और ज्यामिति के ढाँचे में होती है! Reutlinger दिखाते हैं कि विज्ञान में बिना कारण वाली (Non-Causal) व्याख्याएँ कैसे काम करती हैं।',
          deepInsightHi:
            'Reutlinger विज्ञान में strictly causal मॉडल्स से आगे बढ़कर mathematical, topological, structural और equilibrium explanations पर हो रही समकालीन बहस का नक्शा खींचते हैं। वे Woodward के interventionism को आगे बढ़ाने वाली counterfactual monist theories और pluralist दृष्टिकोणों की तुलना करते हुए समझाते हैं कि Non-Causal explanations भी ’अगर चीज़ें अलग होतीं तो क्या होता’ के सवालों का जवाब देते हुए explanatory asymmetry बनाए रखती हैं।',
        },
        {
          citation: 'Cartwright, N. (1980) — The Truth Can’t Explain Much (APQ, 17, pp. 159–163)',
          simpleTakeaway:
            'We like to assume that big fundamental laws of physics are both literally true and explain everything messy in the real world. Nancy Cartwright drops a cheeky twist: the literal facts on the ground are too messy for neat laws, while neat laws—like "gravity pulls without air drag"—only describe imaginary frictionless worlds! Real explanation relies on simplified models, not sweeping "true" super-laws.',
          deepInsight:
            'Cartwright challenges the standard covering-law assumption that explanatory power guarantees truth. Analyzing how physics actually operates, she argues that low-level phenomenological descriptions are true yet lack unifying explanatory power, whereas high-level fundamental laws explain broadly only because they are idealized ceteris paribus fictions—forcing a radical rethinking of truth, idealization, and realism in scientific modeling.',
          simpleTakeawayHi:
            'हम मान लेते हैं कि फिजिक्स के बड़े बुनियादी नियम बिल्कुल सच भी हैं और दुनिया की हर उलझी चीज़ को समझा भी देते हैं। Nancy Cartwright एक तीखा मोड़ लाती हैं: ज़मीनी हकीकत के नियम सच तो होते हैं पर बहुत कम चीज़ें समझाते हैं, जबकि बड़े ’सुंदर’ नियम—जैसे बिना हवा के खिंचाव वाली gravity—सिर्फ एक काल्पनिक घर्षण-रहित दुनिया पर लागू होते हैं! असली व्याख्याएँ कामचलाऊ simplified models पर चलती हैं, न कि ’पूरी तरह सच’ महा-नियमों पर।',
          deepInsightHi:
            'Cartwright covering-law मॉडल की इस मान्यता पर चोट करती हैं कि जो चीज़ ज़्यादा समझाती है वही सच भी होती है। वे दिखाती हैं कि असल physics में जमीनी Phenomenological Laws सच होकर भी व्यापक व्याख्या नहीं दे पाते, जबकि उच्च स्तरीय Fundamental Laws व्यापक व्याख्या इसलिए दे पाते हैं क्योंकि वे आदर्श बनाई गई (idealized) ceteris paribus कल्पनाएँ होती हैं—जो scientific realism और idealization पर गंभीर सवाल खड़े करती हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Hempel’s Deductive–Nomological (D-N) Covering-Law Model',
          tier: 'Basic',
          simpleBasicsHi:
            'Carl Hempel का Deductive–Nomological (D-N) मॉडल कहता है कि किसी घटना को समझाना मतलब यह दिखाना कि प्रकृति के नियमों के हिसाब से उसका होना अपेक्षित था: आप घटना के विवरण (Explanandum) को सच्चे Universal Laws और शुरुआती हालात (Explanans) से तार्किक रूप से निकालते हैं। जैसे थर्मामीटर को गर्म पानी में डालने पर पारा पहले थोड़ा नीचे आकर फिर तेज़ी से ऊपर क्यों जाता है, इसकी व्याख्या कहानी सुनाकर नहीं बल्कि काँच और पारे के फैलाव के नियमों से होती है।',
          simpleDeepHi:
            'Hempel (1998) D-N मॉडल के लिए चार शर्तें तय करते हैं: (1) तर्क पूरी तरह वैध (deductively valid) हो, (2) Explanans में कम-से-कम एक आवश्यक universal law हो, (3) उसकी empirical सामग्री हो (टेस्ट किया जा सके), और (4) Explanans के सभी वाक्य सच हों। यही संरचना आगे चलकर explanation और prediction के एक जैसा होने (symmetry) के विवाद को जन्म देती है।',
          layer1_whatIsIt:
            'Carl Hempel’s **Deductive–Nomological (`D-N`) model** holds that explaining a phenomenon means showing it was *to be expected* given nature’s laws: you deduce a description of the event (`Explanandum`) from true **universal laws** combined with **initial conditions** (`Explanans`).',
          layer2_whyItMattersAndAnalogy:
            'Why did a mercury thermometer’s column first dip slightly and then rise sharply when plunged into hot water? To Hempel, answering “because magic” or merely telling a story fails; a scientific explanation *subsumes* the event under a **covering law** (`laws of thermal expansion of glass and mercury`) plus **antecedent facts** (`glass heats before the inner mercury does`). Explanation shows that given the universe’s regular rules, the event *had* to happen.',
          layer3_deepMechanism:
            '1. **Logical Structure of D-N (`Hempel 1998`):**\n`L₁, L₂, …, Lᵣ` (Universal Laws) + `C₁, C₂, …, Cₖ` (Antecedent Conditions) [`Explanans`] ⊢ `E` (Description of Phenomenon) [`Explanandum`].\n2. **Four Conditions of Adequacy:** *(i)* Deductive validity (`E` must logically follow); *(ii)* Essential nomic premise (`at least one universal law must genuinely do logical work`); *(iii)* Empirical content (`the explanans must be testable`); *(iv)* **Truth** (`every sentence in the explanans must actually be true`—distinguishing potential from real explanations).\n3. **Structural Symmetry & I-S Extension:** For Hempel, explanation and prediction share identical logical structure (differing only pragmatically in whether `E` is already known). Because statistical sciences lack exceptionless universal laws, Hempel adds the **Inductive–Statistical (`I-S`) model**, where statistical laws + conditions confer *high inductive probability* on `E`—though triggering the **problem of epistemic relativity / maximal specificity** when conflicting reference classes assign opposite probabilities to the same individual event.',
          layer4_dialecticalObjections:
            '**The Sufficiency Crisis (Salmon):** Even when an argument fulfills every Hempelian logical and truth requirement—containing genuine laws and deducing `E` cleanly—it can utterly fail to explain `E` (as in predicting a flagpole’s height from its shadow). **Hempel’s Reply:** Hempel resists equating explanation with “making intuitive sense” (`psychological familiarity`), insisting that objective deductive subsumption under laws captures science’s public logical ideal—while conceding later puzzles around *I-S* low-probability events (`e.g., untreated syphilis leading to paresis only ~25% of the time`).',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Mere Logical Deduction ≠ D-N Explanation:** A deduction `∀x(Fx → Gx), Fa ⊢ Ga` fails Hempel’s *essential-law* rule if you pad an ordinary deduction with a redundant law! Furthermore, never confuse **D-N (`deductive certainty from universal laws`)** with **I-S (`inductive support via high probability`)**—notice that *low-probability* outcomes (`Salmon’s paresis example`) cannot even *in principle* fit Hempel’s I-S requirement of high probability!',
          primarySource:
            'Hempel, C. G. (1998), “The deductive–nomological model of scientific explanation,” pp. 337–346',
          recallAnchor:
            'D-N = Universal Laws (L) + Conditions (C) ⊢ Explanandum (E); 4 rules: Validity + Essential Law + Empirical Content + Truth.',
        },
        {
          id: 'u2_c2',
          name: 'Asymmetry, Irrelevance, Causal & Non-Causal Explanations (Salmon & Reutlinger)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Wesley Salmon ने दो तेज़ उदाहरणों से Hempel के D-N मॉडल को तोड़ा: पहला Asymmetry (खंभे की ऊँचाई से परछाई की लंबाई तो समझ आती है, पर परछाई की लंबाई से खंभे की ऊँचाई नहीं समझाई जा सकती, जबकि गणित दोनों तरफ चलता है), और दूसरा Irrelevance (एक आदमी का birth-control pills खाकर गर्भवती न होना नियमों में तो फिट है, पर गोलियाँ उसका असली कारण नहीं हैं)। इसी के जवाब में Salmon ने Causal-Mechanical (C-M) मॉडल बनाया और Reutlinger ने Non-Causal व्याख्याएँ समझाईं।',
          simpleDeepHi:
            'Salmon का C-M मॉडल बताता है कि असली व्याख्या उन physical processes को पकड़ती है जो ऊर्जा या निशान (marks/conserved quantities) आगे बढ़ाते हैं। वहीं Alexander Reutlinger (2017) दिखाते हैं कि Euler के सात पुलों जैसी गणितीय और topological व्याख्याएँ बिना किसी physical causation के भी काम करती हैं, और एक व्यापक Counterfactual ढाँचे में Causal व Non-Causal दोनों व्याख्याएँ समझी जा सकती हैं।',
          layer1_whatIsIt:
            'Wesley Salmon demolished the D-N model by proving that logical deduction from true laws misses **causal direction** and **relevance**. In response, Salmon built the **Causal-Mechanical (`C-M`) model**, while Alexander Reutlinger (2017) maps both modern **interventionist causal** accounts and genuine **non-causal explanations**.',
          layer2_whyItMattersAndAnalogy:
            'Suppose John takes birth control pills regularly and does not get pregnant. We have a true universal law (“No biological male taking birth control pills gets pregnant”) and initial conditions (`John is male; John took the pills`), from which non-pregnancy follows deductively! Yet the pills are **completely irrelevant**—they explained nothing. Real explanation needs the difference-making *causal* link, not just a neat logical deduction.',
          layer3_deepMechanism:
            '1. **Salmon’s Two Knockouts Against D-N:** *(a) Asymmetry*—Given light-travel laws and solar angle, flagpole height deduces shadow length *and* shadow length equally deduces flagpole height; yet only height + sun explains the shadow, never vice versa (`breaking Hempel’s explanation–prediction symmetry`). *(b) Irrelevance & Low Probability*—Bromberger/Kyburg/Salmon cases (birth-control pill male; hexed dissolving salt) pass D-N checks with irrelevant premises, while low-probability causal outcomes (`paresis from untreated syphilis`) fail I-S high-probability rules despite being genuinely explained.\n2. **Salmon’s Causal-Mechanical (`C-M`) Model:** Rejecting pure epistemic/statistical relevance (`S-R`) alone, Salmon defines causal explanation ontically as embedding an event in the world’s physical nexus of **causal processes** (`continuous processes capable of transmitting a mark or conserved quantity like momentum/energy`) and **causal interactions** (`spatiotemporal intersections modifying those marks`, separating real processes from “pseudo-processes” like a moving spotlight beam).\n3. **Reutlinger (2017) — Causal Interventionism & Beyond Causation:** Modern causal theories (`Woodward’s interventionism`: `X` explains `Y` when an ideal intervention changing `X` systematically changes `Y`) solve asymmetry cleanly—intervening on the flagpole’s height changes the shadow, whereas painting over the shadow never alters the flagpole! Crucially, **Reutlinger (2017)** shows contemporary science also contains irreducibly **non-causal explanations**: e.g., **Euler’s Königsberg Bridges** (`topological graph theory explains why no path crosses every bridge once, regardless of physical forces`), **Hardy–Weinberg equilibrium**, or **renormalization group explanations**. Reutlinger proposes a **monistic counterfactual theory of explanation (`CTE`)** covering *both* causal and non-causal explanations via general non-backtracking counterfactual dependence (`what-if-things-had-been-different` questions).',
          layer4_dialecticalObjections:
            '**Critiques of Salmon’s C-M Model (`Reutlinger 2017`):** Pure mark-transmission / conserved-quantity mechanics struggles to explain **omissions / absences** (`why did the plant die? Because nobody watered it`—there is no conserved quantity transmitted by *not* watering!), high-level social/macro laws, and purely mathematical/structural constraints. **Van Fraassen’s (1977) Pragmatic Challenge:** What counts as *the* cause or explanation depends on context and *contrast classes* (`“Why did Adam eat the apple [rather than a pear / rather than Eve]?”`). **Reutlinger’s Synthesis:** Counterfactual dependence accommodates absences, macro-variables, and non-causal mathematical constraints while preserving objective modal structure.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Salmon’s Evolution (`S-R` → `C-M`):** Do not treat Salmon solely as a “Statistical Relevance” theorist! In *Scientific Explanation*, Salmon moves *from* statistical relevance (*showing why Hempel’s high-probability rule fails*) *to* **ontic Causal-Mechanical processes** (*distinguishing genuine mark-transmitting causal processes from pseudo-processes*). And note Reutlinger’s (**2017**) sharp distinction: **non-causal explanation ≠ non-explanatory mathematics**—the math explains *only when* paired with physical/structural boundary conditions answering counterfactual dependence!',
          primarySource:
            'Salmon, W., “Scientific Explanation,” pp. 7–41; Reutlinger, A. (2017), “Explanation beyond causation?” Philosophy Compass 12(2)',
          recallAnchor:
            'Flagpole + Hexed Salt kill D-N → Salmon’s Causal-Mechanical (marks/conserved quantities) → Reutlinger’s Counterfactual unity for Causal + Non-Causal (Euler bridges).',
        },
        {
          id: 'u2_c3',
          name: 'Cartwright’s Critique: “The Truth Can’t Explain Much”',
          tier: 'Advanced',
          simpleBasicsHi:
            'Nancy Cartwright (1980) कानून-आधारित मॉडल पर सबसे अनोखा हमला करती हैं: उनकी नज़र में Factual Truth और Explanatory Power में सीधा टकराव है। दुनिया की असली उथल-पुथल को दिखाने वाले छोटे Phenomenological Laws सच तो होते हैं पर कम समझाते हैं, जबकि फिजिक्स के बड़े Fundamental Laws (जैसे आदर्श gravity समीकरण) बहुत कुछ इसलिए समझा पाते हैं क्योंकि वे हवा के झोंके और घर्षण जैसी असली उलझनों को छोड़कर ’मान लीजिए सब कुछ आदर्श है’ पर चलते हैं।',
          simpleDeepHi:
            'Hempel की चौथी शर्त कहती है कि व्याख्या में इस्तेमाल होने वाले नियम ’literally true’ होने चाहिए। Cartwright दिखाती हैं कि उड़ते हुए सौ के नोट पर सिर्फ गुरुत्वाकर्षण का नियम GM/r² लागू नहीं होता; बड़े फंडामेंटल नियम केवल आदर्श परिस्थितियों (ceteris paribus) में ही सच होते हैं, यानी या तो नियम पूरी तरह सच होंगे या बहुत कुछ समझाएंगे—दोनों एक साथ नहीं मिल पाते।',
          layer1_whatIsIt:
            'Nancy Cartwright (1980) delivers a radical blow to law-based models like Hempel’s D-N: there is a sharp conflict between **factual truth** and **explanatory power**. Low-level **phenomenological laws** accurately describe messy real behavior yet explain very little, whereas grand **fundamental laws** of physics have massive explanatory reach *precisely because they are literally false*.',
          layer2_whyItMattersAndAnalogy:
            'Consider two bills flying through a windstorm. Newton’s law of gravity says a body accelerates downward at `GM/r²`. Does a crisp $100 bill in a swirling gust *actually* obey that equation alone? No—aerodynamic drag, updrafts, and electromagnetic forces pull it sideways and upward! A hyper-accurate phenomenological formula tailored to this gust tells the truth about the bill’s path, yet applies nowhere else. By contrast, Newton’s pure gravitational formula unifies falling apples, tides, and planets *only because it states what would happen in an idealized vacuum that nowhere exists*—a “white lie” telling us about isolated tendencies rather than literal actual motions.',
          layer3_deepMechanism:
            '1. **The Fact–Explanation Trade-off (`Cartwright 1980`):** Hempel requires the covering laws in an `explanans` to be **literally true** universal generalizations. Cartwright argues actual physics splits laws into two camps: **(a) Phenomenological laws**—mathematically messier, domain-specific equations matching real experimental measurements (`truthful, low unifying scope`); **(b) Fundamental theoretical laws**—elegant, universal equations (`Newton’s gravitation, Coulomb’s law, Schrödinger’s Hamiltonian`) possessing wide **explanatory power**.\n2. **Why Fundamental Laws Are Literally False:** Real physical bodies are almost always subject to *multiple overlapping causes* simultaneously (`gravity + electromagnetism + friction`). Taken as literal descriptions of how objects actually accelerate, Newton’s `F = Gm₁m₂/r²` is **false** wherever electric fields or air resistance act! Adding a *ceteris paribus* (`“all else being equal”`) clause makes the law true only in nonexistent ideal vacuums—turning a universal law into a vacuous conditional that rarely applies literally to nature.\n3. **Consequence for Covering-Law Models:** Since real explanatory power resides in fundamental laws that fail the truth requirement (`while true phenomenological laws fail wide unification`), the **D-N covering-law model collapses from within**. We must shift from viewing laws as *true universal regularities* toward seeing physics as describing interacting **causal capacities / powers** combined via models (`simulacrum account`).',
          layer4_dialecticalObjections:
            '**The Vector-Addition / Superposition Defense:** Realists object that fundamental force laws *remain strictly true* because `F_gravity` and `F_electric` denote real component forces that sum via vector addition (`F_net = F_g + F_e`)! **Cartwright’s Famous Counter-Reply:** Component forces do not independently float around as separate observable motions—only the *resultant* acceleration actually occurs! Treating `F_g` as a real hidden component force already abandons Humean/Hempelian true regularities about actual motions in favor of **realist causal capacities** (`or else reduces to an algebraic fiction`).',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Cartwright Is NOT an Antirealist About Causes:** Never confuse Cartwright (1980) with van Fraassen’s general skepticism about unobservables! Cartwright is often an *entity/causal realist* (“if you can spray positrons, they are real”) while being an **antirealist about universal fundamental laws** (`anti-fundamentalism`). Her target in *“The Truth Can’t Explain Much”* is specifically the **Hempelian assumption** that explanatory power proves the literal factual truth of universal covering laws.',
          primarySource:
            'Cartwright, N. (1980), “The truth can’t explain much,” American Philosophical Quarterly 17, pp. 159–163',
          recallAnchor:
            'Phenomenological laws = True, explain little; Fundamental laws = Explain much, literally false (ceteris paribus) → D-N truth condition breaks.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'The Asymmetry & Irrelevance Refutation of Hempel’s D-N Model',
          proponent: 'Wesley Salmon (critiquing Carl Hempel 1998; extended by Reutlinger 2017)',
          sourceWork: 'Salmon, “Scientific Explanation”; Hempel (1998); Reutlinger (2017)',
          premises: [
            'P1: According to Hempel’s D-N model, an explanation is any sound deductive argument containing at least one essential empirical universal law plus true antecedent conditions.',
            'P2 (Asymmetry): From laws of rectilinear light propagation, solar elevation θ, and shadow length s, we can validly deduce flagpole height h = s·tan(θ)—meeting every D-N requirement.',
            'P3 (Irrelevance): From the true law “No biological male who takes birth control pills becomes pregnant” and “John is male and took birth control pills,” we validly deduce “John did not become pregnant.”',
            'P4: Yet neither the shadow’s length explains the flagpole’s height nor the pills explain John’s non-pregnancy.',
          ],
          bridgeRule: 'Counterexample by Sufficiency Failure (Satisfies D-N ∧ Fails Genuine Explanation)',
          conclusion:
            'Therefore, Hempel’s D-N conditions are *not sufficient* for scientific explanation; genuine explanation tracks asymmetric causal/mechanistic production (Salmon) or counterfactual/interventionist dependence (Reutlinger), not mere deductive subsumption.',
          classicObjection:
            'Pragmatic Defense (van Fraassen 1977 / Hempel): Perhaps *causal* asymmetry is merely contextual—in an engineered sundial built *specifically to cast a 10m shadow*, the desired shadow *explains* why the architect cut the pole to height h!',
          counterReply:
            'Even in the sundial case, the explanation runs *causally* via the architect’s *intentions and construction action* producing height `h`, NOT via the physical shadow backwards causing the pole! Thus causal/interventionist directionality (`Reutlinger 2017`) remains indispensable.',
          simpleSummaryHi:
            'Hempel का D-N model मानता है कि true universal law और initial conditions से किसी घटना का valid deduction ही explanation है। लेकिन दो मशहूर counterexamples इसे तोड़ देते हैं: पहला asymmetry (धूप और परछाई की लंबाई से खंभे की ऊँचाई deduct तो हो जाती है, पर परछाई ऊँचाई को explain नहीं करती) और दूसरा irrelevance (John के birth control pills लेने से उसका गर्भवती न होना deduct हो जाता है, पर गोलियाँ असल वजह नहीं हैं)। Sundial जैसे pragmatic बचाव (van Fraassen) के जवाब में भी ऊँचाई की असली वजह परछाई नहीं बल्कि निर्माता का इरादा और निर्माण-कार्य ही होता है—यानी explanation के लिए causal या counterfactual dependence जरूरी है।',
        },
        {
          id: 'u2_a2',
          title: 'Cartwright’s Facticity Dilemma Against Law-Based Explanation',
          proponent: 'Nancy Cartwright (1980)',
          sourceWork: 'Cartwright (1980), “The truth can’t explain much,” APQ 17, pp. 159–163',
          premises: [
            'P1: Law-based explanation (Hempel’s D-N) requires explanatory laws to be both (a) literally true universal generalizations about actual events and (b) widely explanatory across diverse phenomena.',
            'P2: Phenomenological laws describe actual complex measurements truthfully, yet remain tied to narrow local setups and explain very little.',
            'P3: Fundamental theoretical laws (e.g., Newton’s gravity, Coulomb’s law) unify wide domains *only* under *ceteris paribus* idealizations (“when no other forces interfere”).',
            'P4: Because real natural systems virtually always involve multiple interfering causes, fundamental laws taken as literal universal statements about how actual bodies behave are false—and hedged with *ceteris paribus*, they lose universal applicability.',
          ],
          bridgeRule: 'Exhaustive Dichotomy (True-but-Shallow vs. Deep-but-Literally-False)',
          conclusion:
            'Therefore, truth and explanatory power diverge in fundamental science: the truth cannot explain much, refuting the covering-law assumption that good explanations deduce events from literally true universal laws.',
          classicObjection:
            'Component-Force Realism: Newton’s and Coulomb’s laws do *not* claim to state total resultant motion; they state true *component* forces that always act universally and sum by vector addition (`F_net = Σ F_i`).',
          counterReply:
            'Cartwright argues that invisible “component forces” existing separately inside a single resultant acceleration are no longer Humean/Hempelian observable regularities—defending them requires treating *causal capacities* or *abstract models* as primary, still fatal to D-N’s regularity-law ontology.',
          simpleSummaryHi:
            'Nancy Cartwright की facticity dilemma कहती है कि D-N model को ऐसे laws चाहिए जो सच (literally true) भी हों और बड़े पैमाने पर explain भी करें, पर विज्ञान में ये दोनों गुण एक साथ नहीं मिलते। Phenomenological laws प्रयोग के असली आँकड़ों के बारे में सच होते हैं, पर बहुत सीमित जगह तक काम करते हैं; जबकि fundamental theoretical laws (जैसे Newton या Coulomb का नियम) बड़े क्षेत्र को जोड़ते हैं लेकिन केवल ceteris paribus (’जब कोई और ताकत दखल न दे’) की आदर्श शर्त पर, इसलिए असली जटिल दुनिया में वे literally false हो जाते हैं। Component-force realism के objection पर Cartwright कहती हैं कि अदृश्य component forces मान लेना Hempel और Hume के सीधा-सादा empirical law वाले ढाँचे से बाहर निकल जाना है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Explanans & Explanandum (D-N Model)',
          tradition: 'Logical Empiricism (Hempel 1998)',
          literalMeaning: 'That which explains (`explanans`) and that which is explained (`explanandum`)',
          technicalMeaning:
            'In D-N explanation, the *explanans* (true universal laws + antecedent conditions) deductively entails the *explanandum* sentence describing the phenomenon to be explained.',
          simpleMeaningHi:
            'Explanans & Explanandum D-N model के दो हिस्से हैं: explanans में सच्चे universal laws और शुरुआती हालात (antecedent conditions) होते हैं, जिनसे explanandum (वह घटना जिसे समझाना है) deductively निकलता है।',
          contrastTerm: 'Inductive–Statistical (I-S) Explanation',
          sourceAnchor: 'Hempel (1998), pp. 337–346',
        },
        {
          term: 'Explanatory Asymmetry & Irrelevance',
          tradition: 'Causal Philosophy of Science (Salmon)',
          literalMeaning: 'One-way explanatory direction & non-contributing premises',
          technicalMeaning:
            'Twin defects of the D-N model: lawful deductions run symmetrically (`height ↔ shadow`) whereas explanation runs asymmetrically (`cause → effect`), and valid deductions can hide causally idle predicates (`hexed salt`).',
          simpleMeaningHi:
            'Explanatory Asymmetry & Irrelevance Hempel के D-N model की दो बड़ी खामियाँ हैं: deduction दोनों तरफ चल सकता है (ऊँचाई ↔ परछाई) पर explanation सिर्फ एक तरफ (cause → effect), और valid deduction में बेकार कारण (जैसे पुरुष का birth control pill लेना) भी घुस सकते हैं।',
          contrastTerm: 'Explanation–Prediction Symmetry Thesis',
          sourceAnchor: 'Salmon, “Scientific Explanation,” pp. 7–41',
        },
        {
          term: 'Causal Process (Mark Transmission) & Non-Causal Explanation',
          tradition: 'Causal-Mechanical & Contemporary Explanation (Salmon; Reutlinger 2017)',
          literalMeaning: 'Physical mark-carrying trajectory vs. structural/mathematical dependence',
          technicalMeaning:
            'Salmon defines real causal processes by capacity to transmit marks/conserved quantities; Reutlinger (2017) adds non-causal explanations (`topological/equilibrium`) unified under counterfactual dependence.',
          simpleMeaningHi:
            'Causal Process (Mark Transmission) & Non-Causal Explanation में Salmon असली causal process की पहचान mark या conserved quantity आगे ले जाने की क्षमता से करते हैं (चलती परछाई जैसे pseudo-process से अलग), जबकि Reutlinger (2017) counterfactual dependence से mathematical/topological non-causal explanations को भी जोड़ते हैं।',
          contrastTerm: 'Pseudo-Process (e.g., Moving Shadow)',
          sourceAnchor: 'Salmon, pp. 7–41; Reutlinger (2017)',
        },
        {
          term: 'Phenomenological vs. Fundamental Laws (Ceteris Paribus)',
          tradition: 'Stanford School / Model Pluralism (Cartwright 1980)',
          literalMeaning: 'Appearance-level empirical rules vs. deep theoretical “other things equal” laws',
          technicalMeaning:
            'Phenomenological laws track real messy experimental curves truthfully but lack scope; fundamental laws unify widely yet hold only *ceteris paribus* in idealized isolation.',
          simpleMeaningHi:
            'Phenomenological vs. Fundamental Laws Cartwright का फर्क है: phenomenological laws असली जटिल प्रयोगों को सचमुच पकड़ते हैं पर सीमित होते हैं, जबकि fundamental laws बड़ा दायरा जोड़ते हैं लेकिन केवल आदर्श ceteris paribus हालत में।',
          contrastTerm: 'Universal True Covering Law (Hempel)',
          sourceAnchor: 'Cartwright (1980), pp. 159–163',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: LAWS OF NATURE
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Laws of Nature',
      whatThisUnitCovers:
        'Investigates the metaphysical status of natural laws—contrasting Humean **regularity/pattern** accounts against **Fred I. Dretske’s (1977)** (*“Laws of nature”*) higher-order universals model and **Alexander Bird’s (2005)** (*“The dispositionalist conception of laws”*) dispositional essentialism.',
      simpleIntro:
        'Every copper wire conducts electricity, and every chunk of pure gold happens to be under a mile wide! Yet only one of those is a "law of nature"—nobody says there’s a cosmic law banning a giant gold boulder, it’s just an accident of mining! How do we tell a real law of nature apart from a lucky cosmic coincidence? Unit 3 investigates that deep metaphysical divide. David Hume’s followers think laws are just regular patterns in what actually happens. Fred Dretske proves that fails, arguing laws are real links between universal properties—while Alexander Bird goes even further, claiming properties themselves have built-in active powers.',
      simpleIntroHi:
        'हर तांबे का तार बिजली गुज़ारता है, और संयोग से दुनिया में शुद्ध सोने का हर गोला एक मील से छोटा ही है! लेकिन इनमें से सिर्फ पहला वाला एक ’Law of Nature’ है—कोई ब्रह्मांडीय नियम यह नहीं रोकता कि एक मील बड़ा सोने का गोला बन जाए, वह बस खनन का संयोग है! हम असली प्राकृतिक नियम और एक खुशकिस्मत इत्तेफाक (cosmic coincidence) के बीच फर्क कैसे करते हैं? Unit 3 इसी गहरी पहेली में उतरता है: David Hume के समर्थक कहते हैं कि नियम बस घटनाओं का एक पक्का पैटर्न हैं, Fred Dretske साबित करते हैं कि यह बात फेल होती है और नियम universal properties के बीच का असली रिश्ता हैं, जबकि Alexander Bird और आगे जाकर कहते हैं कि properties के अंदर ही सक्रिय ताकतें (powers) पहले से मौजूद होती हैं।',
      readingGuides: [
        {
          citation: 'Dretske, F. I. (1977) — Laws of Nature (Philosophy of Science, 44[2], 248–268)',
          simpleTakeaway:
            'Suppose every time anyone in history happened to flip a coin on a Tuesday, it landed heads—would "all Tuesday flips land heads" become a law of nature? Obviously not! Dretske shows why Humean theories ("a law is just a universal pattern") cannot separate real laws from lucky accidents or explain "what would happen if." Instead, laws link properties directly: being copper *necessarily* brings electrical conductivity.',
          deepInsight:
            'Dretske refutes naive Humean regularity accounts of laws by exposing their inability to support counterfactuals, confirm unexamined instances, or distinguish nomic necessity from accidental generalizations. Executing an ontological ascent—parallel to Armstrong and Tooley—Dretske analyzes laws not as universal quantifications over particulars (∀x(Fx → Gx)), but as higher-order extensional/intensional relations of nomic necessitation holding directly among universals (F-ness → G-ness).',
          simpleTakeawayHi:
            'मान लीजिए इतिहास में जब भी किसी ने मंगलवार को सिक्का उछाला, वह हमेशा चित्त (heads) ही आया—क्या ’मंगलवार को उछाला गया हर सिक्का चित्त आता है’ प्रकृति का नियम बन जाएगा? बिल्कुल नहीं! Dretske दिखाते हैं कि Humean विचार (’नियम बस हर जगह दिखने वाला पैटर्न है’) असली कानूनों को संयोगों से अलग नहीं कर सकता और न यह बता सकता है कि ’अगर ऐसा होता तो क्या होता’—बल्कि नियम सीधे properties को जोड़ते हैं कि तांबा होना अपने साथ बिजली का प्रवाह लाता ही है।',
          deepInsightHi:
            'Dretske सरल Humean regularity theories को यह दिखाकर खारिज करते हैं कि वे counterfactuals को सहारा नहीं दे पातीं, अनदेखे उदाहरणों की पुष्टि नहीं करतीं और nomic necessity को accidental generalizations से अलग नहीं कर पातीं। Armstrong और Tooley की तर्ज पर एक ontological छलांग लगाते हुए, Dretske नियमों को particulars पर ∀x(Fx → Gx) के बजाय सीधे universals के बीच उच्च-स्तरीय nomic necessitation संबंध (F-ness → G-ness) के रूप में परिभाषित करते हैं।',
        },
        {
          citation: 'Bird, A. (2005) — The Dispositionalist Conception of Laws (Foundations of Science, 10[4])',
          simpleTakeaway:
            'Dretske imagined natural properties sitting passively like bricks until an outside "law" came along to glue them together. Alexander Bird flips that picture: what IS an electron’s negative charge, except its built-in tendency (disposition) to push away other negative charges? If powers are already baked right into properties themselves, laws of nature flow automatically from what things fundamentally are!',
          deepInsight:
            'Rejecting both Humean contingency and Dretske–Armstrong’s external nomic necessitation relation, Bird defends dispositional essentialism: fundamental natural properties have essentially dispositional identities rather than inert "quiddities." Because a property’s causal profile is intrinsic to its essence, laws of nature supervene upon dispositional essences—explaining why laws hold with metaphysical necessity across all worlds sharing those properties.',
          simpleTakeawayHi:
            'Dretske ने सोचा कि प्राकृतिक गुण ईंटों की तरह चुपचाप बैठे रहते हैं और कोई बाहरी ’नियम’ आकर उन्हें जोड़ता है। Alexander Bird इस तस्वीर को पलटते हैं: किसी electron का नेगेटिव चार्ज आखिर है क्या, सिवाय दूसरे नेगेटिव चार्ज को दूर धकेलने की उसकी अंदरूनी ताकत (disposition) के? अगर ये ताकतें गुणों के अंदर ही बसी हैं, तो प्रकृति के नियम अपने-आप चीज़ों की बुनियादी पहचान से बहकर बाहर आते हैं!',
          deepInsightHi:
            'Humean संयोग और Dretske–Armstrong के बाहरी nomic necessitation दोनों को खारिज करते हुए, Bird Dispositional Essentialism का बचाव करते हैं: मूलभूत प्राकृतिक गुण निष्क्रिय ’quiddities’ नहीं बल्कि बुनियादी रूप से dispositional पहचान रखते हैं। चूँकि किसी गुण का कारण-प्रभाव वाला किरदार उसके सार (essence) में ही शामिल है, इसलिए प्रकृति के नियम उन गुणों पर निर्भर होकर सभी संभावित दुनियाओं में metaphysical necessity के साथ लागू होते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'The Humean Regularity Account and Dretske’s Refutation',
          tier: 'Basic',
          simpleBasicsHi:
            'Humean Regularity Account कहता है कि प्रकृति का नियम बस एक सच्चा और बिना अपवाद वाला सार्वभौमिक पैटर्न है—∀x(Fx → Gx)। Fred Dretske (1977) इसकी धज्जियाँ दो सोने और यूरेनियम के गोलों के उदाहरण से उड़ाते हैं: मान लीजिए ब्रह्मांड में न तो कभी एक मील बड़ा सोने का गोला बना और न यूरेनियम-235 का, तो दोनों वाक्य सच हैं; फिर भी सिर्फ यूरेनियम वाला नियम है (क्योंकि वह फट जाएगा), जबकि सोने का गोला न बनना सिर्फ एक संयोग है।',
          simpleDeepHi:
            'Dretske दिखाते हैं कि सिर्फ सच्चे होने के बावजूद सिर्फ यूरेनियम वाला वाक्य counterfactuals (’अगर बनाया जाता तो फटता’), वैज्ञानिक व्याख्या, confirmation और predicate opacity को संभाल पाता है। यहाँ तक कि Mill–Ramsey–Lewis का बेहतर Best System Account भी, जो सबसे सरल और ताकतवर सिस्टम के axioms को नियम मानता है, कई दार्शनिकों के मुताबिक असली प्राकृतिक बाध्यता (nomic necessity) को पकड़ने में चूक जाता है।',
          layer1_whatIsIt:
            'The **Regularity (`Humean`) account** claims that a law of nature is nothing more than a true, exceptionless universal pattern in events—`∀x(Fx → Gx)`. Fred Dretske (1977) refutes this by proving that genuine laws behave completely differently from mere universal generalizations.',
          layer2_whyItMattersAndAnalogy:
            'Compare two true universal sentences: *(A)* “All solid gold spheres in the universe have a diameter under one mile,” and *(B)* “All solid uranium-235 spheres in the universe have a diameter under one mile.” Both statements may be 100% true across all of cosmic history! Yet *(A)* is a cosmic **accident** (we *could* assemble a mile-wide gold sphere if billionaires funded it), while *(B)* is a **law of nature** (exceeding critical mass forces a nuclear explosion). A theory of laws that cannot tell gold spheres apart from uranium spheres misses the very heart of what a law is.',
          layer3_deepMechanism:
            '1. **Naive & Sophisticated Regularity Accounts:** Early Humeans equated laws with unrestricted true conditionals `∀x(Fx → Gx)` (`plus epistemic conditions`). Sophisticated Humeans (`Mill–Ramsey–Lewis Best System Account`) refine this: laws are axioms of the deductive system summarizing the entire Humean mosaic with the optimal balance of **simplicity** and **strength**.\n2. **Dretske’s Four Diagnostic Tests (`1977`):** Dretske demonstrates that `∀x(Fx → Gx)` fails four defining marks of lawhood:\n- *(i) Modality / Counterfactuals:* Laws support counterfactuals (“If this copper rod were heated, it would expand”); accidental truths (“All coins in my pocket are silver”) do not (“If this penny were in my pocket, it wouldn’t become silver”).\n- *(ii) Confirmation:* Observing positive instances (`Fa ∧ Ga`) inductively confirms a law and licenses projection onto the next unobserved `F`, whereas knowing five coins in my pocket are silver gives zero reason to expect the sixth coin put in is silver!\n- *(iii) Explanatory Force:* Laws explain *why* an `F` is `G`; “All `F`s are `G`” merely restates the fact across every `F`.\n- *(iv) Intensionality / Referential Opacity:* If `F` and `H` happen to pick out the exact same set of objects (`co-extensive predicates`), `∀x(Fx → Gx)` automatically keeps the same truth value when `F` is replaced by `H`. By contrast, swapping co-extensive predicates inside a *law* statement can turn a true law into a false or accidental statement!',
          layer4_dialecticalObjections:
            '**Best-System Humean Defense (`David Lewis`):** A sophisticated regularity theorist replies that the Best-System Account *does* separate gold spheres from uranium spheres: adding an axiom about gold sphere size adds ugly complexity with little extra strength, whereas critical-mass physics belongs inside the simplest, strongest cosmic summary! **Dretske’s Counter-Reply:** Even Best-System axioms still treat laws as *descriptive summaries* of what happens rather than *governing reasons* why it happens—and still struggle to explain why a law exhibits extensional opacity across co-extensive properties or why single observations confirm a law.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Epistemic Rescue Fails:** Early positivists tried patching regularity theory by defining laws as “universal truths *we believe/use for prediction*.” Dretske (1977) devastatingly rejects this subjectivist patch: laws of nature governed planetary orbits and atomic decay billions of years before humans evolved any beliefs or scientific textbooks!',
          primarySource:
            'Dretske, F. I. (1977), “Laws of nature,” Philosophy of Science 44(2), pp. 248–268',
          recallAnchor:
            'Gold vs. Uranium Spheres: Both ∀x(Fx → Gx) are true, yet only Uranium supports counterfactuals, explanation, confirmation, and predicate opacity.',
        },
        {
          id: 'u3_c2',
          name: 'Dretske’s Ontological Ascent: Relations Among Universals',
          tier: 'Intermediate',
          simpleBasicsHi:
            'असली नियमों को संयोग से अलग करने के लिए Dretske (1977) स्तर बदल देते हैं: प्रकृति का नियम अलग-अलग चीज़ों पर लागू होने वाला पैटर्न (∀x(Fx → Gx)) नहीं, बल्कि सीधे दो universal properties को जोड़ने वाला एक खास रिश्ता (F-ness → G-ness) है। जैसे किसी देश के लाखों नीले पासपोर्ट गिनने के बजाय, आप ऊपर कानून की किताब में देखते हैं कि ’पासपोर्ट होना’ और ’नीला होना’ सीधे नियम से बंधे हैं।',
          simpleDeepHi:
            'Dretske का यह मॉडल (जिसे बाद में Armstrong ने N(F, G) के रूप में औपचारिक रूप दिया) दूसरे दर्जे के Universals के बीच एक contingent nomic necessitation संबंध मानता है। इससे यह तो समझ आ जाता है कि नियम संयोग क्यों नहीं हैं और वे opaque क्यों होते हैं, लेकिन यह सवाल भी उठता है (जिसे van Fraassen का Inference Problem कहते हैं) कि ऊपर Universals के रिश्ते से नीचे हर एक चीज़ पर नियम लागू होने की गारंटी कैसे मिलती है।',
          layer1_whatIsIt:
            'To explain why laws differ from accidental patterns, Dretske (1977) shifts levels: a law of nature is **not** a generalization about particular objects (`∀x(Fx → Gx)`), but a **singular relationship directly linking universal properties** (`F-ness → G-ness`).',
          layer2_whyItMattersAndAnalogy:
            'Imagine asking why every passport issued by Country X has a blue cover. The Humean points at a million individual blue passports (`p₁, p₂, …`). Dretske points upstairs to the **official law statute** linking *Property: Passport-of-X* directly to *Property: Blue-Cover*. Individual passports are blue *because* the higher-order rule connects the two properties; you don’t change the law merely by counting different objects.',
          layer3_deepMechanism:
            '1. **From First-Order Particulars to Second-Order Universals (`Dretske 1977`, parallel to `Armstrong 1983`):** Instead of `∀x(Fx → Gx)`, Dretske symbolizes a law as `F-ness → G-ness` (later formalized by Armstrong as `N(F, G)`, a second-order contingent **nomic necessitation** relation between universals `F` and `G`).\n2. **How `F-ness → G-ness` Solves Dretske’s Four Puzzles:**\n- *(a) Non-Extensional Opacity:* Even if every actual `F` happens to be `H` (`co-extensive extensions`), the universal *property* `F-ness` is distinct from the universal `H-ness`! Thus `F-ness → G-ness` can be true while `H-ness → G-ness` is false.\n- *(b) Explanation:* Explaining *why* particular `a` is `G` avoids circularity (`“a is G because all Fs are G”`): rather, `a` is `G` because `a` has `F`, and `F-ness` necessitates `G-ness`.\n- *(c) Counterfactuals & Confirmation:* Because the universal relation holds independently of actual instances, counterfactual `F`s would fall under `F-ness → G-ness`, and discovering a relation between properties in one sample illuminates the universal link across all samples.',
          layer4_dialecticalObjections:
            '**Bas van Fraassen’s Twin Knockouts (`Inference` & `Identification Problems`):** First, *Identification Problem*: what *is* this mysterious relation `→` / `N(F, G)`? Saying “it is nomic necessitation” merely renames the mystery! Second, *Inference Problem*: `N(F, G)` is an abstract fact up in the heaven of universals—by what logical rule does `N(F, G)` *entail* the earthly regularity `∀x(Fx → Gx)` unless we simply stipulate it by fiat? **Dretske/Armstrong’s Reply:** `N` is a primitive irreducible metaphysical relation of physical necessitation whose very nature entails instantiation patterns (akin to causation linking event-types).',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Dretske’s Laws Are Still Contingent!** Unlike Alexander Bird’s dispositionalism, Dretske (1977) and Armstrong (1983) hold **Categoricalism** about properties: property `F` does *not* essentially contain `N(F, G)`. The link `N(F, G)` holds **contingently** in our universe—in another possible world, `F-ness` could exist without being hooked up to `G-ness`! Keep *Nomic Necessity (`Dretske/Armstrong`)* sharply separate from *Metaphysical Necessity (`Bird`)*.',
          primarySource:
            'Dretske, F. I. (1977), “Laws of nature,” pp. 248–268; Armstrong, D. M. (1983), What is a law of nature?',
          recallAnchor:
            'Dretske’s Law = Singular second-order link between Universals (F-ness → G-ness) [contingent across worlds], explaining opacity yet triggering van Fraassen’s Inference Problem.',
        },
        {
          id: 'u3_c3',
          name: 'Bird’s Dispositionalist Conception of Laws',
          tier: 'Advanced',
          simpleBasicsHi:
            'Alexander Bird (2005) दोनों पिछले विचारों को छोड़ते हुए Dispositional Essentialism देते हैं। Dretske की दुनिया में गुण शतरंज के बेजान मोहरों (quiddities) की तरह हैं जिन्हें कोई बाहरी रेफरी बताता है कि कैसे चलना है; इसके उलट Bird के मुताबिक चार्ज या मास जैसे बुनियादी गुण खुद सक्रिय शक्तियाँ (powers/potencies) हैं, और ’उल्टा चार्ज खींचता है’ जैसा नियम बाहर से थोपा नहीं जाता बल्कि चार्ज की अपनी पहचान का हिस्सा है।',
          simpleDeepHi:
            'Categoricalism (जहाँ गुणों का अपना कोई causal किरदार नहीं होता) के खिलाफ, Bird तर्क देते हैं कि हर मौलिक गुण के भीतर एक आवश्यक Stimulus-to-Manifestation (S → M) रिश्ता जड़ा होता है। इसका बड़ा नतीजा यह है कि प्रकृति के नियम किसी दूसरी दुनिया में बदल सकने वाले contingent नियम नहीं रह जाते, बल्कि वे हर उस दुनिया में Metaphysically Necessary बन जाते हैं जहाँ वे गुण मौजूद हैं।',
          layer1_whatIsIt:
            'Alexander Bird (2005) rejects both Humean regularities and Dretske/Armstrong’s external relation `N(F, G)`. Under **Dispositional Essentialism**, fundamental natural properties (`like charge or mass`) are essentially **powers/potencies** whose causal behavior is built into their very identity—and **laws of nature** simply describe what those dispositional properties necessarily do.',
          layer2_whyItMattersAndAnalogy:
            'Think of the rules of chess versus the nature of a triangle. In Dretske/Armstrong’s world, properties are blank, passive chess pieces (`quiddities`), and an external Referee (`N(F, G)`) decrees “Bishops move diagonally”—so in another world, the Referee could tell Bishops to jump like Knights. In Bird’s dispositionalist world, a fundamental property is like a *triangle*: having three interior angles summing to 180° (Euclidean) isn’t an external command glued onto a blank shape—it *just is* what being a triangle consists in! Similarly, repelling like charges isn’t an external decree added onto negative charge; it is the **essence** of what negative charge is.',
          layer3_deepMechanism:
            '1. **Critique of Categoricalism (`Quidditism`):** Humeans and Armstrong share *categoricalism*—the view that fundamental properties have no essential causal roles (`mere inert quiddities`), leaving laws either non-governing (`Hume`) or mysteriously imposed from outside (`Armstrong’s N(F, G)`).\n2. **Dispositional Essence (`Bird 2005`):** Fundamental properties (`P`) are **potencies** characterized essentially by a **stimulus (`S`) → manifestation (`M`)** relation (`□(Px ∧ Sx → Mx)`, modulo ideal/fink-free conditions). You cannot swap a property’s causal role in another possible world without changing it into a *different* property!\n3. **Derivation of Laws & Solution to Inference Problem:** Because `P` essentially confers power `(S → M)`, it follows straight from modal logic + property identity (`without any mysterious glue N(F, G)!`) that every `P` under `S` yields `M` (`∀x((Px ∧ Sx) → Mx)`). Laws therefore **supervene on properties** and hold with **metaphysical necessity** across every possible world where those properties exist.',
          layer4_dialecticalObjections:
            '**Three Standard Challenges to Bird (2005):** *(1) Finks & Antidotes:* A poisoned antidote can block arsenic’s lethal manifestation even when ingested (`S`), breaking simple `S → M` conditionals! **Bird’s Reply:** Fundamental micro-physical potencies lack external masks at the ultimate level, or else dispositional laws include *ceteris paribus* (“absent antidotes”) clauses grounded in fundamental ontology. *(2) Conservation & Symmetry Laws:* How can global principles like conservation of energy or least-action derive from *local* object dispositions? **Bird’s Reply:** Either such laws reflect dispositional properties of spacetime/the universe itself, or they serve as structural pseudo-laws/constraints over fundamental potencies. *(3) Modal Contingency Intuition:* Couldn’t Coulomb’s law have an `r⁻²·⁰⁰⁰¹` exponent? **Bird’s Reply:** That is merely *epistemic* conceivability (`just as before Kripke, people thought water might not be H₂O`); changing the law actually imagines a counterfeit `schm-charge`, not negative charge!',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Dispositionalism vs. Armstrong/Dretske:** Students often group Bird and Dretske together as “anti-Humean realists about laws.” While both reject Humean regularities, **Bird (2005) directly attacks Dretske/Armstrong’s contingent `N(F, G)`**! Under Dretske/Armstrong, laws are *ontologically distinct* relations governing passive categorical universals; under Bird, laws are **ontologically derivative** (`supervenient generalizations`) flowing with **metaphysical necessity** from essentially active potencies.',
          primarySource:
            'Bird, A. (2005), “The dispositionalist conception of laws,” Foundations of Science 10(4), pp. 353–370',
          recallAnchor:
            'Categorical Quiddity + Contingent N(F,G) [Dretske/Armstrong] vs. Essential Potency (S → M) → Metaphysically Necessary Laws [Bird 2005].',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Dretske’s Opacity & Modality Refutation of Regularity Theories',
          proponent: 'Fred I. Dretske (1977)',
          sourceWork: 'Dretske (1977), “Laws of nature,” Philosophy of Science 44(2), pp. 248–268',
          premises: [
            'P1: Under the regularity account, a law of nature has the logical form of an extensional universal truth ∀x(Fx → Gx) (possibly refined by epistemic or systematic criteria).',
            'P2: Extensional universal statements preserve truth-value whenever any predicate F is replaced by a co-extensive predicate H (∀x(Fx ↔ Hx) ∧ ∀x(Fx → Gx) ⊢ ∀x(Hx → Gx)).',
            'P3: Genuine law-statements are referentially opaque/intensional (`substituting a co-extensive predicate can turn a true law into a false or merely accidental claim`) and uniquely support counterfactuals, explanation, and single-case confirmation.',
          ],
          bridgeRule: 'Leibniz’s Law / Extensionality Mismatch (Regularities are Extensional ∧ Laws are Intensional)',
          conclusion:
            'Therefore, laws of nature cannot be identical to first-order universal regularities ∀x(Fx → Gx); they must consist in a singular relation between universal properties (F-ness → G-ness).',
          classicObjection:
            'Mill–Ramsey–Lewis Best-System Humeanism: Laws are not *every* true ∀x(Fx → Gx), only those universal axioms appearing in the deductive system that best balances simplicity and strength—which preserves extensional Humean ontology without mysterious universals.',
          counterReply:
            'Dretske (1977) insists that tying lawhood to “what fits humanly simple deductive systems” makes objective nature dependent on systematizers’ tastes, and still leaves unexplained *why* an `F` *must* be `G` (`supporting counterfactuals and explaining individual instances`).',
          simpleSummaryHi:
            'Fred Dretske regularity theory (कि law सिर्फ ∀x(Fx → Gx) है) को extensionality के फर्क से काटते हैं: अगर F और H एक ही वस्तुओं के सेट को चुनते हैं (∀x(Fx ↔ Hx)), तो extensional logic में ∀x(Fx → Gx) से ∀x(Hx → Gx) हमेशा सच निकलेगा। लेकिन असली laws referentially opaque (intensional) होते हैं—co-extensive predicate बदलने से एक सच्चा law महज संयोग (accidental) बन सकता है—इसलिए laws वस्तुओं के बजाय universal properties के बीच का रिश्ता (F-ness → G-ness) हैं। Mill–Ramsey–Lewis के Best-System Humeanism पर Dretske जवाब देते हैं कि प्रकृति के objective नियमों को इंसानी सरलता या सिस्टम बनाने के स्वाद पर नहीं छोड़ा जा सकता।',
        },
        {
          id: 'u3_a2',
          title: 'Bird’s Dispositionalist Derivation of Necessary Laws (Solving the Inference Problem)',
          proponent: 'Alexander Bird (2005)',
          sourceWork: 'Bird (2005), “The dispositionalist conception of laws,” Foundations of Science 10(4)',
          premises: [
            'P1: Under Dretske/Armstrong’s categoricalist model, `N(F, G)` links inert properties contingently, leaving unexplained *why* `N(F, G)` entails the first-order pattern ∀x(Fx → Gx) (van Fraassen’s Inference Problem).',
            'P2 (Dispositional Essentialism): Fundamental natural properties (P) are essentially potencies whose identity is constituted by a stimulus-manifestation profile: □(Px ∧ Sx → Mx) (absent finks/antidotes).',
            'P3: By basic modal and first-order logic, □(Px ∧ Sx → Mx) directly entails the universal law ∀x((Px ∧ Sx) → Mx) in every possible world containing P.',
          ],
          bridgeRule: 'Essentialist Identity + Modal Elimination (□φ ⊢ φ) ⊢ Nomic Regularity Without External Glue',
          conclusion:
            'Therefore, laws of nature flow directly and necessarily from the dispositional essences of fundamental properties—dissolving Armstrong’s Inference Problem and establishing laws as metaphysically necessary.',
          classicObjection:
            'Finks/Antidotes & Contingency of Physics: Masks and antidotes show a dispositional property P can receive stimulus S without manifesting M (`breaking strict entailment`), and physical laws like the inverse-square exponent intuitively seem metaphysically contingent.',
          counterReply:
            'Bird (2005) restricts basic dispositional essences to fundamental micro-level properties (or formulates *ceteris paribus* manifestation conditions) and applies Kripkean *a posteriori* necessity to dismiss apparent contingency as mere epistemic conceivability of distinct counterfeit properties.',
          simpleSummaryHi:
            'Alexander Bird दिखाते हैं कि Dretske और Armstrong के categoricalist model में N(F, G) का रिश्ता निष्क्रिय (inert) गुणों के बीच contingent होता है, जिससे यह रहस्य बना रहता है कि N(F, G) से जमीन पर ∀x(Fx → Gx) कैसे लागू होता है (Inference Problem)। Bird के dispositional essentialism में मूल प्राकृतिक गुण खुद सक्रिय potencies हैं जिनकी पहचान ही उनके stimulus-manifestation स्वभाव से बनती है, इसलिए □(Px ∧ Sx → Mx) सीधे modal elimination से हर संभावित दुनिया में universal law पैदा करता है। Finks और antidotes के objection पर Bird मूल micro-level properties (या ceteris paribus शर्तों) तक इस essence को सीमित रखकर जवाब देते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Accidental vs. Nomic Generalization',
          tradition: 'Metaphysics of Science (Dretske 1977)',
          literalMeaning: 'Coincidental universal pattern vs. law-governed necessity',
          technicalMeaning:
            'Both share the surface form `∀x(Fx → Gx)` (`gold spheres vs. uranium-235 spheres`), yet only nomic generalizations support counterfactuals, confirm inductively, explain instances, and resist co-extensive substitution.',
          simpleMeaningHi:
            'Accidental vs. Nomic Generalization का फर्क बताता है कि ’सभी सोने के गोले’ और ’सभी uranium-235 के गोले’ दोनों ∀x(Fx → Gx) जैसे दिखते हैं, पर सिर्फ nomic laws ही counterfactuals, induction, explanation और opacity को संभालते हैं।',
          contrastTerm: 'Naive Humean Regularity',
          sourceAnchor: 'Dretske (1977), pp. 248–268',
        },
        {
          term: 'Intensionality / Extensional Opacity of Laws',
          tradition: 'Analytic Metaphysics (Dretske 1977)',
          literalMeaning: 'Sensitivity to property identity rather than mere object sets',
          technicalMeaning:
            'Law-contexts block free substitution of co-extensive predicates (`∀x(Fx ↔ Hx)`), proving laws relate *universals* (`F-ness → G-ness`) rather than object classes.',
          simpleMeaningHi:
            'Intensionality / Extensional Opacity of Laws का मतलब है कि law के वाक्यों में एक ही वस्तु-समूह वाले दूसरे predicate (∀x(Fx ↔ Hx)) को बदल देने से सच वाक्य गलत हो सकता है—जिससे साबित होता है कि laws वस्तुओं के नहीं बल्कि universals (F-ness → G-ness) के रिश्ते हैं।',
          contrastTerm: 'Extensional Transparency',
          sourceAnchor: 'Dretske (1977), pp. 248–268',
        },
        {
          term: 'Categoricalism (Quiddity) vs. Dispositional Essentialism (Potency)',
          tradition: 'Metaphysics of Properties & Laws (Armstrong 1983; Bird 2005)',
          literalMeaning: 'Inert “whatness” vs. essentially active causal power',
          technicalMeaning:
            'Categoricalists treat fundamental properties as causally passive quiddities externally bound by contingent laws; Bird’s dispositionalism treats them as essentially active potencies whose causal roles fix laws.',
          simpleMeaningHi:
            'Categoricalism (Quiddity) vs. Dispositional Essentialism (Potency) दो विरोधी विचार हैं: categoricalists गुणों को निष्क्रिय मानकर बाहर से contingent law N(F, G) लगाते हैं, जबकि Bird के dispositionalism में गुण खुद सक्रिय potencies हैं जिनसे laws अपने आप तय होते हैं।',
          contrastTerm: 'Contingent Nomic Necessitation N(F, G)',
          sourceAnchor: 'Bird (2005), pp. 353–370',
        },
        {
          term: 'Inference & Identification Problems',
          tradition: 'Critique of Universals Account (van Fraassen; Bird 2005)',
          literalMeaning: 'Difficulty defining `N` and deriving `∀x(Fx → Gx)` from `N(F, G)`',
          technicalMeaning:
            'Van Fraassen’s twin objections to Dretske/Armstrong: *what* is the contingent relation `N` (Identification), and *why* must `N(F, G)` logically force particulars to obey `∀x(Fx → Gx)` (Inference)?',
          simpleMeaningHi:
            'Inference & Identification Problems van Fraassen की दो तीखी आपत्तियाँ हैं: Dretske/Armstrong का contingent रिश्ता N आखिर है क्या (Identification), और वह अमूर्त रिश्ता N(F, G) जमीन की वस्तुओं पर ∀x(Fx → Gx) को logically कैसे लागू करता है (Inference)?',
          contrastTerm: 'Dispositional Necessity Derivation',
          sourceAnchor: 'Bird (2005), pp. 353–370',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: CONTEMPORARY DEBATES ON SCIENTIFIC REALISM
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Contemporary Debates on Scientific Realism',
      whatThisUnitCovers:
        'Explores contemporary realism vs. antirealism debates over **unobservable entities, empirical adequacy, and explanatory success**: **Bas van Fraassen (1998)** (*Constructive Empiricism*), **P. Kyle Stanford (2000)** (*antirealist explanation of predictive success via predictive similarity*), and **K. Brad Wray (2013)** (*success and truth in selective/structural realism debates*).',
      simpleIntro:
        'Science tells us the world is packed with things nobody has ever seen with bare eyes—electrons, quarks, dark matter, tectonic plates. Should we take those theories literally as true portraits of hidden reality (Scientific Realism), or treat them carefully as smart, reliable prediction tools without claiming to know what’s truly "under the hood" (Anti-Realism)? Unit 4 lands right in the middle of modern science’s biggest philosophical showdown. Bas van Fraassen argues for "Constructive Empiricism"—accepting theories as true about what we can observe while staying agnostic about the invisible. P. Kyle Stanford and K. Brad Wray then duel over whether science’s astonishing practical success proves its invisible stories must be true!',
      simpleIntroHi:
        'Science हमें बताती है कि दुनिया ऐसी अनदेखी चीज़ों से भरी है जिन्हें कभी किसी ने खुली आँखों से नहीं देखा—electrons, quarks, dark matter, tectonic plates। क्या हमें इन थ्योरीज़ को सचमुच इस अनदेखी दुनिया की असली तस्वीर मान लेना चाहिए (Scientific Realism), या फिर इन्हें सिर्फ काम आने वाले सटीक prediction tools समझना चाहिए बिना यह दावा किए कि पर्दे के पीछे सचमुच क्या है (Anti-Realism)? Unit 4 हमें आधुनिक विज्ञान की सबसे बड़ी बहस में ले जाता है। Bas van Fraassen ’Constructive Empiricism’ के ज़रिए दिखने वाली चीज़ों पर भरोसा रखते हुए अनदेखी पर संदेह रखते हैं, जबकि P. Kyle Stanford और K. Brad Wray इस बात पर भिड़ते हैं कि थ्योरी की शानदार कामयाबी उसकी सच्चाई का सबूत है या नहीं।',
      readingGuides: [
        {
          citation: 'Van Fraassen, B. (1998) — Arguments Concerning Scientific Realism (pp. 1064–1087)',
          simpleTakeaway:
            'Realists often say: "If electrons weren’t real, lasers and computers working so well would be a miracle!" Bas van Fraassen replies calmly: wait—science doesn’t have to give us absolute truth about invisible things to be awesome! Under his "Constructive Empiricism," the goal of science is simply "empirical adequacy"—getting every observable measurement right, while keeping an open, skeptical mind about unseen entities.',
          deepInsight:
            'Van Fraassen sharpens the realism/anti-realism debate by replacing semantic verificationism with "constructive empiricism": accepting a theory commits us only to believing it is empirically adequate (saving observable phenomena), not literally true regarding unobservables. Attacking Inference to the Best Explanation (IBE) and the "No Miracles Argument," he uses an evolutionary analogy to explain why surviving theories succeed without invoking truth.',
          simpleTakeawayHi:
            'Realists अक्सर कहते हैं: ’अगर electrons सचमुच न होते, तो लेज़र और कंप्यूटर का इतना सही काम करना किसी चमत्कार से कम न होता!’ Bas van Fraassen शांति से जवाब देते हैं कि science के कमाल करने के लिए उसका अनदेखी चीज़ों पर पूरी तरह सच होना ज़रूरी नहीं है! उनके Constructive Empiricism के तहत, विज्ञान का लक्ष्य बस Empirical Adequacy है—यानी जो हम देख-माप सकते हैं वह सब सही बैठे, जबकि अनदेखी चीज़ों पर हम बिना कट्टर हुए चुप रह सकते हैं।',
          deepInsightHi:
            'Van Fraassen semantic verificationism के बजाय Constructive Empiricism रखकर realism/anti-realism बहस को धार देते हैं: किसी थ्योरी को स्वीकार करने का मतलब सिर्फ यह मानना है कि वह empirically adequate है (observables को बचाती है), न कि अनदेखी चीज़ों के बारे में भी सच है। वे Inference to the Best Explanation (IBE) और ’No Miracles Argument’ पर हमला करते हुए थ्योरीज़ की कामयाबी समझाने के लिए Darwinian selection जैसा उदाहरण देते हैं कि सिर्फ टिकने वाली थ्योरीज़ ही बचती हैं।',
        },
        {
          citation: 'Stanford, P. K. (2000) — An Antirealist Explanation of the Success of Science',
          simpleTakeaway:
            'Newton’s gravity theory sent astronauts close to the moon, even though Einstein later proved Newton’s invisible story about absolute space and force-at-a-distance was strictly wrong! P. Kyle Stanford argues you don’t need a theory to be "true" to succeed: it just needs "predictive similarity"—making predictions close enough to what a true (or better) theory would predict across the tests we’ve run so far.',
          deepInsight:
            'Stanford offers an explicit antirealist alternative to the No Miracles Argument by introducing "predictive similarity"—showing that false theories succeed whenever their empirical consequences align closely with those of a true theory within accessible experimental regimes. Reinforcing historical skepticism about unconceived alternatives, he decouples explanatory and predictive success from approximate truth about unobservables.',
          simpleTakeawayHi:
            'न्यूटन की gravity थ्योरी ने अंतरिक्ष यात्रियों को चाँद के करीब पहुँचाया, भले ही बाद में आइंस्टीन ने दिखाया कि न्यूटन की absolute space वाली अनदेखी कहानी सख्ती से गलत थी! P. Kyle Stanford कहते हैं कि किसी थ्योरी के सफल होने के लिए उसका ’सच्चा’ होना ज़रूरी नहीं: बस उसे Predictive Similarity रखनी होती है—यानी अभी तक हुए टेस्ट्स में उसके नतीजे किसी बेहतर या सच्ची थ्योरी के नतीजों से काफी मिलते-जुलते हों।',
          deepInsightHi:
            'Stanford No Miracles Argument का एक सीधा antirealist विकल्प ’Predictive Similarity’ पेश करते हैं: कोई गलत थ्योरी भी तब सफल रहती है जब उपलब्ध प्रयोगों के दायरे में उसके empirical नतीजे किसी सच्ची थ्योरी के बहुत करीब हों। अनदेखे विकल्पों (unconceived alternatives) के प्रति ऐतिहासिक संदेह को मजबूत करते हुए, वे भविष्यवाणी की सफलता को अनदेखी हकीकत की लगभग सच्चाई (approximate truth) से अलग कर देते हैं।',
        },
        {
          citation: 'Wray, K. B. (2013) — Success and Truth in the Realism/Anti-Realism Debate (Synthese, 190[9])',
          simpleTakeaway:
            'Realists and anti-realists have traded punches for decades—so who’s winning? K. Brad Wray audits the whole scorecard! Examining both the "No Miracles" cheer for truth and the grim "Pessimistic Induction" (remember how many once-famous theories like phlogiston turned out false!), Wray suggests a cautious middle path: maybe we should trust parts of working theories selectively, rather than going all-in or all-out.',
          deepInsight:
            'Wray audits contemporary selective-realism defenses (such as structural realism and entity/working-posit realism) against Stanford’s antirealism and historical theory-change. Analyzing whether realists can reliably isolate the "truth-bearing" components responsible for novel predictive success only in retrospect—or prospectively—Wray reveals deep methodological limits on how far explanatory success can ground realist metaphysical commitments.',
          simpleTakeawayHi:
            'Realists और anti-realists दशकों से लड़ रहे हैं—आखिर किसका पलड़ा भारी है? K. Brad Wray पूरे स्कोरकार्ड की जांच करते हैं! वे ’No Miracles’ के उत्साह और ’Pessimistic Induction’ की चेतावनी (याद कीजिए phlogiston जैसी कितनी मशहूर थ्योरीज़ बाद में गलत निकलीं!) दोनों को तौलते हैं, और दिखाते हैं कि कामयाबी के भरोसे थ्योरी के किन ’सच्चे हिस्सों’ को बचाया जाए, यह तय करना बहुत टेढ़ी खीर है।',
          deepInsightHi:
            'Wray समकालीन selective-realism (जैसे structural realism और working-posit realism) का Stanford के antirealism और ऐतिहासिक theory-change के खिलाफ ऑडिट करते हैं। वे जांचते हैं कि क्या realists भविष्य की नई सफलताओं के लिए जिम्मेदार ’truth-bearing’ हिस्सों को पहले ही पहचान सकते हैं या सिर्फ घटना के बाद पीछे मुड़कर चुनते हैं—जिससे पता चलता है कि explanatory success से metaphysical realism को साबित करने की बड़ी सीमाएँ हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Scientific Realism vs. Constructive Empiricism (van Fraassen)',
          tier: 'Basic',
          simpleBasicsHi:
            'Scientific Realism मानता है कि विज्ञान का मकसद हमें दुनिया की बिल्कुल सच्ची तस्वीर देना है—जिसमें electrons और quarks जैसी अनदेखी चीज़ें भी शामिल हैं। इसके उलट, Bas van Fraassen का Constructive Empiricism (1998) कहता है कि विज्ञान का उद्देश्य सिर्फ Empirical Adequacy (जो बातें आँखों या सीधे अनुभव से दिखती हैं उनका सच होना) है—जैसे अगर दो डॉक्टर अलग-अलग अनदेखी ताकतों की थ्योरी दें पर दोनों बुखार और टेस्ट के बिल्कुल एक जैसे नतीजे बताएँ, तो हमें किसी एक अनदेखी कहानी पर दाँव लगाने की ज़रूरत नहीं।',
          simpleDeepHi:
            'Van Fraassen दोनों के बीच semantic फर्क नहीं करते (वे शब्दों को literal ही मानते हैं), बल्कि epistemic attitude का फर्क रखते हैं: स्वीकार करने (acceptance) का मतलब अनदेखी सत्ता में belief नहीं बल्कि यह मानना है कि थ्योरी observable घटनाओं पर खरी उतरेगी। वे ’No Miracles Argument’ को Darwinian selection की मिसाल से काटते हैं कि पुरानी असफल थ्योरीज़ खत्म हो गईं, इसलिए आज की सफल थ्योरीज़ का बचना कोई चमत्कार नहीं है।',
          layer1_whatIsIt:
            '**Scientific Realism** holds that science aims to give us a *literally true* story of the world—including invisible entities like electrons and quarks—and accepting a theory means believing it is true. **Bas van Fraassen’s Constructive Empiricism (1998)** counters that science aims only at **empirical adequacy** (truth about *observable* things), so accepting a theory requires believing only that it saves the observable phenomena.',
          layer2_whyItMattersAndAnalogy:
            'Suppose two doctors prescribe completely different theories about invisible “vital humors” vs. “quantum bio-fields,” yet both theories predict identical fever curves, blood counts, and patient recovery rates. A scientific realist feels forced to bet on *which* invisible story is literally true; van Fraassen’s constructive empiricist treats the observable clinical outcome as the real target of belief, remaining **agnostic** about unobservable entities while cheerfully using the theory’s mathematical machinery as an instrument inside the lab.',
          layer3_deepMechanism:
            '1. **Core Contrast (`van Fraassen 1998`):**\n- *Scientific Realism:* Science aims to produce theories that are literally true (`both observable & unobservable claims`), and acceptance involves **belief** that the theory is true.\n- *Constructive Empiricism:* Science aims to produce theories that are **empirically adequate** (`what the theory says about observable things and events is true`), and acceptance involves **belief only in empirical adequacy** plus **pragmatic commitment** to work within the theory’s conceptual framework.\n2. **The Observable/Unobservable Boundary:** Crucially, van Fraassen separates his view from 1930s Logical Positivism: he **rejects** the positivists’ linguistic split between “observational” and “theoretical” vocabulary (all language is theory-laden!) and insists unobservable talk (`“electrons exist”`) is *literally meaningful*, NOT meaningless! The boundary is *epistemic/anthropocentric*—**observable** means detectable by the **unaided human senses** under suitable proximity (`moons of Jupiter seen by astronauts qualify; subatomic tracks in cloud chambers do not`).\n3. **Neutralizing the No-Miracles Argument (`NMA`):** Realists (`Putnam, Boyd 1983, Musgrave 2012`) argue that without approximate truth, science’s stunning predictive accuracy would be a miracle. Van Fraassen rejects **Inference to the Best Explanation (`IBE`)** as an inflated rule for truth, offering a **Darwinian selection analogy**: current theories are empirically successful for the same reason mice flee cats—not because mice carry true metaphysics, but because any theory (or organism) failing empirical competition perished long ago!',
          layer4_dialecticalObjections:
            '**Realist Counter-Attack (`Musgrave 2012; Boyd 1983`):** *(1) Arbitrary Epistemic Line:* Why trust human eyeballs over an electron microscope when both rely on causal optics? *(2) Darwinian Flaw:* Evolution explains why *the set of surviving theories* contains successful ones (`a selection effect`), NOT why *this particular theory* `T` succeeds tomorrow! **Van Fraassen’s Reply:** Every epistemic inquiry faces boundaries set by what our cognitive apparatus directly accesses (`human sensation is our non-inferential ground floor`), and demanding an underlying metaphysical explanation *why* `T` saves phenomena begs the realist question that every observable regularity requires an unobservable cause.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Constructive Empiricism ≠ Instrumentalism / Positivism:** Never claim van Fraassen says “electrons don’t exist” or “theoretical statements are just shorthand symbols lacking truth-values.” Constructive empiricism is **semantically literal** (statements about electrons are literally true or false!) and **epistemically agnostic** (*we lack warrant to believe unobservable claims, so we withhold belief above empirical adequacy*). Also note: **observability** is a modal notion (*what a human could observe unaided, e.g., dinosaurs or distant moons*), NOT merely “what humans have actually seen so far.”',
          primarySource:
            'van Fraassen, B. (1998), “Arguments concerning scientific realism,” pp. 1064–1087',
          recallAnchor:
            'Realism = Literal Truth + IBE; Constructive Empiricism = Literal Semantics + Belief only in Empirical Adequacy (Unaided Observables) + Darwinian Selection.',
        },
        {
          id: 'u4_c2',
          name: 'Scientific Success Without Truth: Stanford’s Predictive Similarity',
          tier: 'Intermediate',
          simpleBasicsHi:
            'अगर Darwinian selection सिर्फ यह समझाए कि कौन-सी थ्योरीज़ बचती हैं, तब भी realists पूछते हैं: ’पर यह एक खास गलत थ्योरी बार-बार सही भविष्यवाणियाँ क्यों कर रही है?’ P. Kyle Stanford (2000) बिना सच्चाई का सहारा लिए जवाब देते हैं: कोई गलत थ्योरी तब सफल होती है जब वह हमारे प्रयोगों के दायरे में किसी सच्ची थ्योरी के साथ Predictive Similarity रखती हो—ठीक जैसे घर बनाने के लिए धरती को सपाट (flat-Earth) मानने वाला नक्शा भी काम कर जाता है, भले ही धरती गोल है।',
          simpleDeepHi:
            'Boyd और Musgrave जैसे realists का दावा था कि Inference to the Best Explanation (IBE) हमें थ्योरी की approximate truth मानने पर मजबूर करता है। Stanford दिखाते हैं कि Ptolemy के epicycles हों या गलत अनदेखी मान्यताएँ, जब तक कोई थ्योरी T हमारे देखे जा सकने वाले दायरे में सच्ची थ्योरी T* जैसे ही नतीजे दे रही है, तब तक उसकी सफलता से उसकी ontological सच्चाई साबित नहीं होती।',
          layer1_whatIsIt:
            'Even if van Fraassen’s Darwinian selection explains *which* theories survive, realists still press: “*Why* does *this individual false theory* keep making accurate predictions?” **P. Kyle Stanford (2000)** answers without invoking truth: a false theory succeeds whenever it is **predictively similar** to the true theory across the observable domain we actually test.',
          layer2_whyItMattersAndAnalogy:
            'Think of Ptolemaic astronomy with epicycles versus Copernican–Newtonian orbits, or using a flat-Earth blueprint to build a suburban house. Neither Ptolemy’s spheres nor a flat-Earth blueprint is even *approximately true* about cosmic geometry or Earth’s shape! Yet within local angles or local square kilometers, their equations yield **predictions virtually indistinguishable** from the true geometry—explaining completely why builders and ancient navigators succeeded without needing true ontology.',
          layer3_deepMechanism:
            '1. **The Targeted Realist Challenge:** Boyd (1983) and Musgrave (2012) argue that **Inference to the Best Explanation (`IBE`)** forces realism upon us because the *only* explanation for an individual theory’s sustained predictive and experimental success is its **approximate truth**.\n2. **Stanford’s (2000) Antirealist Explanation:** Stanford breaks that monopoly (`“only truth explains success”`) by introducing **Predictive Similarity**: theory `T`’s predictions across tested conditions match the observable implications of the true theory `T*` within experimental tolerances—even when `T` and `T*` posit radically incompatible unobservable entities (`e.g., Newtonian action-at-a-distance gravity vs. Einsteinian curved spacetime; Fresnel’s elastic solid ether vs. Maxwellian electromagnetic fields; caloric fluid vs. kinetic molecular motion`).\n3. **Why Predictive Similarity Beats Miracles:** Because historically discarded theories (`caloric, phlogiston, luminiferous ether`) demonstrably succeeded without referring to real unobservables, **predictive similarity** is an *independently confirmed historical phenomenon*—giving the antirealist a concrete, non-miraculous explanation of scientific success without endorsing the approximate truth of unobservable ontology.',
          layer4_dialecticalObjections:
            '**The Realist “Parasitic Explanation” Rejoinder:** Realists ask: isn’t saying “`T` is predictively similar to true theory `T*`” just sneaking truth back in through the back door—and *why* would a completely false ontology match `T*`’s predictions across *novel* tests? **Stanford’s Reply:** First, predictive similarity uses “the true theory” purely as a *reference benchmark* for observable output overlap (`T` and `T*` share empirical curves, NOT ontology—just like a digital MP3 and vinyl grooves share acoustic output while having totally different mechanisms). Second, Stanford pairs this with the **Problem of Unconceived Alternatives**: scientists at any historical stage systematically fail to conceive radically different alternative theories that remain equally predictively similar to current data!',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Predictive Similarity ≠ Approximate Truth:** Do not summarize Stanford (2000) as saying “old theories were *approximately true*.” Stanford explicitly argues the opposite: caloric, Ptolemaic epicycles, and ether physics got **fundamental ontology completely wrong** yet achieved remarkable empirical success simply by mirroring the observable outputs (`predictive similarity`) of distinct successor theories within bounded domains.',
          primarySource:
            'Stanford, P. K. (2000), “An antirealist explanation of the success of science,” Philosophy of Science 67(2), pp. 266–284',
          recallAnchor:
            'No-Miracles Monopoly Broken: False Theory T succeeds whenever T is Predictively Similar to T* on observables—no approximate ontological truth required.',
        },
        {
          id: 'u4_c3',
          name: 'Explanatory Success, Selective Realism, and Wray’s Audit',
          tier: 'Advanced',
          simpleBasicsHi:
            'K. Brad Wray (2013) जांचते हैं कि realists Pessimistic Meta-Induction (PMI—कि अतीत की phlogiston, caloric और ether जैसी सफल थ्योरीज़ बाद में गलत निकलीं, इसलिए आज की थ्योरीज़ भी गलत निकल सकती हैं) से कैसे बचने की कोशिश करते हैं। कई realists कहते हैं कि हमें पूरी थ्योरी नहीं बल्कि सिर्फ उसके ’काम करने वाले हिस्से’ (Selective Realism) सच मानने चाहिए—ठीक जैसे एक शेफ पुरानी गलत किताब से भी बस सही मसालों वाला हिस्सा बचा ले।',
          simpleDeepHi:
            'Wray दिखाते हैं कि Selective और Structural Realism की यह बचाव-रणनीति पूरी तरह सफल नहीं हो पाती, क्योंकि इतिहास में कई बिल्कुल नए और चौंकाने वाले predictions (novel predictions) भी गलत मान ली गई इकाइयों (जैसे phlogiston या ether) की मदद से ही निकले थे। इसके अलावा, यह तय करने में कि थ्योरी का कौन-सा हिस्सा सच था, अक्सर hindsight bias काम करता है—जिसे हम भविष्य के लिए पहले से भरोसे के साथ अलग नहीं कर सकते।',
          layer1_whatIsIt:
            '**K. Brad Wray (2013)** examines how realists try to salvage the link between **predictive/explanatory success and truth** against the **Pessimistic Meta-Induction (`PMI`)**. Surveying historical revolutions and **selective/structural realism**, Wray concludes that even the strongest versions of success—including novel predictions—fail to guarantee that our current unobservable posits are true.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a master chef winning culinary awards for decades using a secret recipe book whose core chemical theory says “heat awakens invisible fire-spirits (`phlogiston`).” Realists (`selective realists`) try to rescue the recipe by saying: “Well, the *working parts*—oven temperature and timing—were true, while the fire-spirits were idle ornaments!” **Wray (2013)** checks history and discovers the catch: time and again, the very *false, non-referring parts* (`like caloric fluid or Fresnel’s ether`) were the engines that directly drove scientists to discover genuine novel predictions!',
          layer3_deepMechanism:
            '1. **The Pessimistic Meta-Induction (`PMI`) & Realist Retreats:** Because historically successful theories (`phlogiston, caloric, ether, Ptolemaic astronomy`) turned out false in their central theoretical terms, antirealists infer by induction that today’s best theories will likely meet the same fate. Realists respond with two major surgical retreats:\n- **Structural Realism (`Worrall 1982`):** What survives revolutions isn’t the *nature of entities* (`ether waves`), but **mathematical structure** (`Fresnel’s equations surviving intact inside Maxwell’s theory`).\n- **Selective Realism / Divide-et-Impera (`Psillos, Kitcher`):** Only *essential working posits* responsible for **novel predictive success** deserve realist commitment (`not idle theoretical scaffolding`).\n2. **Wray’s (2013) Critique of the Success–Truth Link:** Wray scrutinizes contemporary realism–antirealism debates (`referencing van Fraassen, Stanford, Laudan, and selective realists`): *(a)* Historical cases show **even novel predictions**—realism’s gold standard—were repeatedly generated by non-referring posits (`e.g., Sadi Carnot’s thermodynamic insights built directly upon false caloric conservation; Mendeleev’s chemical predictions alongside ether assumptions`); *(b)* Realists often identify “which posits were truly working” *retrospectively* (`cherry-picking after modern physics tells us who won!`); *(c)* Hence explanatory and predictive success shows only that theories are **adequate/accurate enough for our current epistemic and practical purposes**, never justifying blanket realist belief in unobservable truth (`contrasting also with Park 2020’s defense against antirealist “surrealism” critiques`).',
          layer4_dialecticalObjections:
            '**The Realist Counter-Attack (`Musgrave 2012; Park 2020`):** Realists reply that selective realism does *not* arbitrarily cherry-pick—prospective criteria (`e.g., indispensability in novel derivations`) distinguish Carnot’s reversible-cycle mathematics (`preserved`) from caloric substance (`dispensable`), while **Seungbae Park (2020)** charges antirealism/surrealism with incoherently assuming phenomena behave *as if* unobservable entities existed without granting them reality. **Wray’s Counter-Reply:** Even if prospective criteria tighten, the realist must still defeat **Stanford’s unconceived alternatives**: the fact that Carnot’s working mechanism was later salvaged mathematically does not show our *own* fundamental posits (`e.g., dark matter or quantum interpretations`) won’t be replaced by radically different future frameworks.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap — Selective Realism’s Retrospective Hindsight Trap:** When writing on **Wray (2013)**, highlight his sharpest methodological point: realists cannot use *today’s* accepted textbook physics to retrospectively split *yesterday’s* theory into “working true parts” vs. “idle false parts” without begging the very question of whether *today’s* theory will undergo the exact same future surgery! Distinguish clearly between **Worrall’s (1982) Structural Realism** (*structure preserved across change*) and **Wray’s (2013) Antirealist Synthesis** (*success tracks adequacy/accuracy, not guaranteed unobservable truth*).',
          primarySource:
            'Wray, K. B. (2013), “Success and truth in the realism/anti-realism debate,” Synthese 190(9), pp. 1719–1729; Worrall (1982); Park (2020)',
          recallAnchor:
            'PMI → Selective/Structural Realism retreats → Wray (2013): Even novel predictions relied on false posits + hindsight bias blocks selective rescue.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Van Fraassen’s Darwinian Selection Reply to the No-Miracles Argument',
          proponent: 'Bas van Fraassen (1998)',
          sourceWork: 'van Fraassen (1998), “Arguments concerning scientific realism,” pp. 1064–1087',
          premises: [
            'P1 (Realist NMA): The predictive success of mature scientific theories would be an inexplicable miracle unless those theories were approximately true about unobservable entities (via IBE).',
            'P2 (Darwinian Analogy): Just as biological species appear exquisitely adapted to their environments not by a cosmic designer’s blueprint, but because ill-adapted species perish in ruthless competition, scientific inquiry is a fierce Darwinian arena.',
            'P3: Any theory that fails empirical tests on observable phenomena is swiftly discarded, leaving only theories that happen to be empirically adequate.',
          ],
          bridgeRule: 'Selection-Effect Explanation Replaces Ontological Truth Inference',
          conclusion:
            'Therefore, it is no miracle that our surviving scientific theories are empirically successful—we need not accept IBE or believe in unobservable entities, only recognize that science selects for empirical adequacy.',
          classicObjection:
            'Musgrave (2012) & Boyd (1983): Darwinian selection explains a *population-level* fact (`why our shelf contains only successful theories`), NOT the *individual* fact (`why THIS specific theory T keeps predicting novel observable events accurately tomorrow`).',
          counterReply:
            'Van Fraassen replies that asking “why does `T` get observables right?” insists on an inflationary metaphysical demand (*the assumption that every observable regularity must have a hidden unobservable cause*). Empiricists recognize that explanation stops at empirical adequacy without endorsing speculative metaphysics.',
          simpleSummaryHi:
            'Realists के No-Miracles Argument (कि सिद्धांत लगभग सच न हों तो उनकी लगातार सटीक भविष्यवाणियाँ चमत्कार होंगी) का जवाब Bas van Fraassen Darwinian selection की मिसाल से देते हैं। जैसे जीव अपने माहौल के अनुकूल इसलिए दिखते हैं क्योंकि कमजोर जीव खत्म हो जाते हैं, वैसे ही आज हमारे पास सफल वैज्ञानिक सिद्धांत इसलिए बचे हैं क्योंकि गलत भविष्यवाणी करने वाले सिद्धांत टेस्ट में फेल होकर बाहर फेंक दिए जाते हैं—इसके लिए unobservable entities को सच मानना जरूरी नहीं। Musgrave (2012) और Boyd (1983) टोकते हैं कि यह सिर्फ समूह (population) की बात बताता है, किसी एक सिद्धांत T की कामयाबी की वजह नहीं; van Fraassen जवाब देते हैं कि हर observable सफलता के पीछे कोई छुपी हुई वास्तविकता माँगना एक बेवजह की metaphysical जिद है।',
        },
        {
          id: 'u4_a2',
          title: 'Stanford’s Predictive Similarity & Wray’s Audit of Selective Realism',
          proponent: 'P. Kyle Stanford (2000) & K. Brad Wray (2013)',
          sourceWork: 'Stanford (2000), Philosophy of Science 67(2); Wray (2013), Synthese 190(9)',
          premises: [
            'P1: The realist No-Miracles Argument depends on approximate truth being the *best or only* explanation for a theory’s predictive success (including novel predictions).',
            'P2 (Stanford 2000): A theory `T` with radically false unobservable posits can generate accurate predictions across tested domains whenever `T` is *predictively similar* to the true theory `T*` over those observable inputs.',
            'P3 (Wray 2013): History shows discarded theories (`caloric, phlogiston, luminiferous ether`) generated genuine *novel predictions* using theoretical posits now judged non-referring—making selective realists’ split between “working true parts” and “idle false parts” vulnerable to retrospective hindsight.',
          ],
          bridgeRule: 'Alternative Antirealist Explanation + Historical Counterevidence Against Selective Rescue',
          conclusion:
            'Therefore, neither general predictive success nor novel predictive success entitles realists to infer the literal or approximate truth of a theory’s unobservable ontology; success underdetermines truth in favor of empirical accuracy.',
          classicObjection:
            'Structural Realism (`Worrall 1982`) & Anti-Surrealism (`Park 2020`): What did Fresnel and Carnot preserve if not genuine *mathematical structure* reflecting reality? And isn’t denying real unobservables akin to “surrealism” (`accepting phenomena act *as if* atoms existed while denying atoms`)?',
          counterReply:
            'Stanford & Wray maintain that shared equations across bounded regimes still underdetermine radically different future ontologies (`unconceived alternatives`), and withholding belief in unobservables is disciplined epistemic modesty—not claiming *as-if* miracles—since empirical success tracks domain-restricted adequacy rather than final truth.',
          simpleSummaryHi:
            'P. Kyle Stanford (2000) और K. Brad Wray (2013) मिलकर realist के No-Miracles Argument और selective realism दोनों पर वार करते हैं। Stanford दिखाते हैं कि कोई गलत सिद्धांत भी सटीक भविष्यवाणियाँ दे सकता है अगर tested दायरों में उसके नतीजे असली सिद्धांत के साथ predictively similar हों, भले ही उसके unobservable posits गलत हों; वहीं Wray (2013) इतिहास से साबित करते हैं कि caloric, phlogiston और ether जैसे खारिज सिद्धांतों ने भी अपने गलत posits के दम पर genuine novel predictions दी थीं। Structural Realism (Worrall 1982) और Park (2020) के बचाव पर वे जवाब देते हैं कि समान गणितीय समीकरण भी भविष्य की अनदेखी (unconceived) ontologies को पूरी तरह तय नहीं करते।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Constructive Empiricism & Empirical Adequacy',
          tradition: 'Contemporary Antirealism (van Fraassen 1998)',
          literalMeaning: 'Accepting a theory strictly as true about observable phenomena',
          technicalMeaning:
            'The thesis that science aims at **empirical adequacy** (`truth regarding what is observable by unaided human senses`), treating theoretical assertions literally while remaining agnostic about unobservables.',
          simpleMeaningHi:
            'Constructive Empiricism & Empirical Adequacy van Fraassen का मत है कि विज्ञान का मकसद सिर्फ empirical adequacy (बिना मशीन की आँखों से दिखने वाली दुनिया के बारे में सच) है; यह unobservable बातों को literal मानता है पर उनके सच होने पर agnostic रहता है।',
          contrastTerm: 'Scientific Realism / Logical Positivism',
          sourceAnchor: 'van Fraassen (1998), pp. 1064–1087',
        },
        {
          term: 'No-Miracles Argument (NMA) & Inference to the Best Explanation (IBE)',
          tradition: 'Scientific Realism (Putnam; Boyd 1983; Musgrave 2012)',
          literalMeaning: 'Realism as the only non-miraculous explanation of scientific success',
          technicalMeaning:
            'An abductive argument claiming that unless successful mature theories are approximately true (and their theoretical terms refer), their sustained predictive accuracy would be an unbelievable cosmic miracle.',
          simpleMeaningHi:
            'No-Miracles Argument (NMA) & IBE वह abductive तर्क है कि अगर हमारे सफल वैज्ञानिक सिद्धांत लगभग सच न हों और उनके शब्द असली चीजों को न चुनें, तो उनकी लगातार सटीक भविष्यवाणियाँ एक असंभव चमत्कार होंगी।',
          contrastTerm: 'Darwinian Selection / Predictive Similarity',
          sourceAnchor: 'van Fraassen (1998); Stanford (2000); Musgrave (2012)',
        },
        {
          term: 'Predictive Similarity',
          tradition: 'Epistemic Antirealism (Stanford 2000)',
          literalMeaning: 'Overlap of empirical predictions without shared ontology',
          technicalMeaning:
            'The property whereby a false theory matches the observable predictions of the true theory across tested domains, enabling antirealists to explain individual theory success without truth.',
          simpleMeaningHi:
            'Predictive Similarity Stanford (2000) का विचार है कि एक गलत सिद्धांत भी अपने जाँचे गए दायरे में असली सिद्धांत जैसे observable नतीजे दे सकता है, जिससे antirealists बिना truth माने भी किसी एक सिद्धांत की सफलता समझा लेते हैं।',
          contrastTerm: 'Approximate Truth',
          sourceAnchor: 'Stanford (2000), pp. 266–284',
        },
        {
          term: 'Pessimistic Meta-Induction (PMI) & Selective/Structural Realism',
          tradition: 'Realism/Antirealism Debate (Laudan; Worrall 1982; Wray 2013)',
          literalMeaning: 'Past theory falsity projecting future revision vs. preserving working/structural parts',
          technicalMeaning:
            'PMI infers current theories’ likely falsity from past successful failures (`caloric, ether`); selective/structural realists try saving only working posits or mathematical structures, which Wray (2013) audits via historical novel predictions.',
          simpleMeaningHi:
            'Pessimistic Meta-Induction (PMI) & Selective/Structural Realism की बहस में PMI पुराने सफल-पर-गलत सिद्धांतों (caloric, ether) के आधार पर आज के सिद्धांतों के गलत होने का अनुमान लगाता है, जबकि selective/structural realists केवल काम करने वाले हिस्सों या गणितीय structure को बचाने की कोशिश करते हैं।',
          contrastTerm: 'Wholesale Naive Realism',
          sourceAnchor: 'Wray (2013), pp. 1719–1729; Worrall (1982)',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      // =======================================================================
      // UNIT 1 MCQs (5 items)
      // =======================================================================
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Popper’s Falsificationism & Corroboration',
        sourceAnchor: 'Godfrey-Smith (2016), pp. 104–124',
        stem: 'According to Karl Popper (as discussed by Peter Godfrey-Smith, 2016), what does it mean when a bold scientific theory survives repeated, severe attempts at experimental refutation?',
        stemHi: 'Karl Popper के अनुसार (जैसा Peter Godfrey-Smith, 2016 में चर्चा करते हैं), जब कोई bold scientific theory बार-बार होने वाले कड़े प्रयोगात्मक खंडन (refutation) के प्रयासों में टिक जाती है, तो इसका क्या मतलब होता है?',
        options: [
          'The theory has achieved a higher degree of corroboration, though it gains no inductive probability of being true in the future.',
          'The theory is inductively verified and therefore possesses higher Bayesian probability of truth.',
          'The theory is permanently immunized against future revision as a settled normal-science dogma.',
          'The theory converts from a conjectural universal generalization into a logically necessary truth.',
        ],
        optionsHi: [
          'सिद्धांत ने corroboration की ऊँची डिग्री हासिल कर ली है, हालांकि इससे भविष्य में उसके सच होने की कोई inductive probability नहीं बढ़ती।',
          'सिद्धांत inductively verify हो गया है और इसलिए उसकी सच होने की Bayesian probability बढ़ जाती है।',
          'सिद्धांत एक तयशुदा normal-science dogma के रूप में भविष्य के हर बदलाव से हमेशा के लिए सुरक्षित हो जाता है।',
          'सिद्धांत एक conjectural universal generalization से बदलकर logically necessary truth बन जाता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Popper insists that **corroboration** is strictly a backward-looking record of surviving severe tests, conferring zero inductive probability (`anti-inductivism`), whereas theories always remain fallible conjectures.',
        teachingTakeaway:
          'Never conflate Popperian **corroboration** (historical test-survival report) with **inductive confirmation / higher probability**.',
        explanationHi:
          'Popper जोर देते हैं कि corroboration केवल अतीत की एक रिपोर्ट है कि सिद्धांत ने कड़े टेस्ट झेले हैं; इसमें anti-inductivism के कारण भविष्य के सच होने की जरा भी inductive probability नहीं जुड़ती। सभी वैज्ञानिक सिद्धांत हमेशा fallible conjectures ही रहते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Inductivist Confusion Trap',
            whyTempting: 'In ordinary scientific usage, passing tests “confirms” a theory and raises its probability.',
            refutation: 'Popper explicitly rejects inductive support; Godfrey-Smith (2016) highlights this rejection of probability-raising as Popper’s most controversial departure from Bayesianism.',
          },
          2: {
            trapName: 'Kuhnian Normal-Science Slide',
            whyTempting: 'Scientists often treat successful theories as stable foundations for further work.',
            refutation: 'Treating a theory as immune dogma describes Kuhnian normal science (or Popper’s criticism of it), never Popper’s own fallibilist standard.',
          },
          3: {
            trapName: 'Modal Necessitation Error',
            whyTempting: 'Strong empirical laws can feel unbreakable once repeatedly tested.',
            refutation: 'Popper’s falsifiability requires empirical theories to remain contingently refutable (`potential falsifiers`), never logically necessary.',
          },
        },
      },
      {
        id: 'u1_m2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Godfrey-Smith’s Critique of Popper',
        sourceAnchor: 'Godfrey-Smith (2016), “Popper’s philosophy of science: Looking ahead,” pp. 104–124',
        stem: 'In Peter Godfrey-Smith’s (2016) assessment of Popper’s philosophy of science, which critical tension exposes the limits of Popper’s purely non-inductive methodology?',
        stemHi: 'Popper के philosophy of science पर Peter Godfrey-Smith (2016) के आकलन में कौन-सा महत्वपूर्ण तनाव Popper की पूरी तरह non-inductive methodology की सीमाएँ उजागर करता है?',
        options: [
          'Popper relied too heavily on Kuhnian exemplars when explaining how scientists choose instruments.',
          'Duhem–Quine holism shows tests hit theory-plus-auxiliary bundles, and denying induction leaves Popper unable to justify relying on corroborated theories for practical action.',
          'Popper claimed probabilistic hypotheses in quantum physics are more easily falsified than deterministic laws.',
          'Popper endorsed logical positivism’s verification principle for basic observation statements.',
        ],
        optionsHi: [
          'Popper ने उपकरण चुनने के वैज्ञानिक तरीके को समझाने में Kuhnian exemplars पर बहुत ज्यादा भरोसा किया।',
          'Duhem–Quine holism दिखाता है कि टेस्ट सिद्धांत और auxiliary assumptions के पूरे बंडल पर लगते हैं, और induction को नकारने से Popper व्यावहारिक काम में corroborated सिद्धांतों पर भरोसा करना सही नहीं ठहरा पाते।',
          'Popper ने दावा किया कि quantum physics की probabilistic hypotheses deterministic laws की तुलना में ज्यादा आसानी से falsify हो जाती हैं।',
          'Popper ने basic observation statements के लिए logical positivism के verification principle का समर्थन किया।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Godfrey-Smith (2016) underscores two classic difficulties for Popper: **(1) Duhem–Quine holism** prevents isolated falsification of a single claim, and **(2) total anti-inductivism** cannot explain why it is rational to trust well-corroborated science for future engineering or prediction.',
        teachingTakeaway:
          'Godfrey-Smith admires Popper’s fallibilism and risky-test ethos while diagnosing his **holism vulnerability** and **pragmatic induction gap**.',
        explanationHi:
          'Godfrey-Smith (2016) Popper की दो बड़ी अड़चनें पकड़ते हैं: पहला, Duhem–Quine holism अकेले दावे के सीधे falsification को रोकता है; दूसरा, पूरी तरह anti-inductivism अपनाने के बाद यह समझाना मुश्किल हो जाता है कि पुल बनाने या दवा लेने में हम corroborated सिद्धांत पर ही क्यों भरोसा करें।',
        distractorAnalysis: {
          0: {
            trapName: 'Thinker-Swap Trap',
            whyTempting: 'Exemplars and instrument choice are central themes in Unit 1.',
            refutation: 'Exemplars belong to Thomas Kuhn (examined by Bird 2004), not Karl Popper.',
          },
          2: {
            trapName: 'Reversal of Probabilistic Vulnerability',
            whyTempting: 'Quantum mechanics is famous in Popper’s later writings.',
            refutation: 'Probabilistic hypotheses are *harder* (strictly speaking, impossible) to falsify deductively with finite samples, posing a notorious headache for Popper.',
          },
          3: {
            trapName: 'Positivist Misattribution',
            whyTempting: 'Popper interacted closely with the Vienna Circle.',
            refutation: 'Popper defined falsifiability explicitly *against* the logical positivists’ verificationism.',
          },
        },
      },
      {
        id: 'u1_m3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Kuhn’s Normal Science & Anomalies',
        sourceAnchor: 'Bird (2004), pp. 61–74; Kuhn (1962)',
        stem: 'Consider the following Assertion [A] and Reason [R] regarding Thomas Kuhn’s model of science:\n\n**[A]:** During periods of normal science, scientists do not treat every mismatch between theoretical prediction and observation as a refutation of the reigning paradigm.\n**[R]:** According to Kuhn and Alexander Bird (2004), paradigms lack any shared standards of empirical accuracy until after a scientific revolution occurs.',
        stemHi: 'Thomas Kuhn के विज्ञान मॉडल के बारे में निम्नलिखित Assertion [A] और Reason [R] पर विचार करें:\n[A]: Normal science के दौर में वैज्ञानिक सिद्धांत की भविष्यवाणी और अवलोकन के हर mismatch को मौजूदा paradigm का खंडन (refutation) नहीं मानते।\n[R]: Kuhn और Alexander Bird (2004) के अनुसार, किसी वैज्ञानिक क्रांति से पहले paradigms में empirical accuracy के कोई साझा मानदंड (standards) होते ही नहीं हैं।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R] [A] की सही व्याख्या है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R] [A] की सही व्याख्या नहीं है।',
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
        ],
        correctIndex: 2,
        correctExplanation:
          '**[A] is true**: normal science treats mismatches as puzzles testing the scientist’s skill (or auxiliary error), not paradigm falsifications. **[R] is false**: far from lacking accuracy standards, normal science operates with *strict* shared standards of precision and puzzle-solving within the disciplinary matrix (`Bird 2004`).',
        teachingTakeaway:
          'Normal science resists falsification precisely *because* practitioners hold high confidence in a shared disciplinary matrix—NOT because standards are absent!',
        explanationHi:
          '[A] सही है क्योंकि normal science में mismatches को paradigm की हार नहीं बल्कि वैज्ञानिक के कौशल की पहेली (puzzle) या auxiliary गलती माना जाता है। लेकिन [R] गलत है क्योंकि normal science में accuracy के कड़े साझा मानदंड मौजूद रहते हैं—बल्कि उन्हीं पर गहरे भरोसे की वजह से paradigm तुरंत नहीं छोड़ा जाता।',
        distractorAnalysis: {
          0: {
            trapName: 'Relativist Caricature Acceptance',
            whyTempting: 'Critics sometimes claim Kuhn thinks standards vanish inside paradigms.',
            refutation: 'Bird (2004) emphasizes that normal science enforces rigorous internal puzzle-solving norms and epistemic values.',
          },
          1: {
            trapName: 'Half-Checked Reason Trap',
            whyTempting: '[A] is unmistakably Kuhnian, making a "Both true" choice tempting if [R] is skimmed.',
            refutation: '[R] falsely asserts that paradigms lack standards of accuracy before revolutions.',
          },
          3: {
            trapName: 'Popperian Inversion',
            whyTempting: 'Under Popper, mismatches *ought* to count as refutations.',
            refutation: 'In Kuhn’s descriptive-historical account, [A] accurately captures normal-science practice, whereas [R] is false.',
          },
        },
      },
      {
        id: 'u1_m4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Bird (2004) on Kuhn, Exemplars & Incommensurability',
        sourceAnchor: 'Bird (2004), “Kuhn and philosophy of science in the twentieth century,” pp. 61–74',
        stem: 'Evaluate the following statements in light of Alexander Bird’s (2004) analysis of Thomas Kuhn:\n\n**I.** Kuhn’s deepest notion of “paradigm” is the *exemplar*—concrete problem-solutions that train scientists’ pattern recognition and perception.\n**II.** Kuhnian incommensurability entails that rival paradigms cannot be rationally compared at all because scientists share zero epistemic values.\n**III.** Kuhn reconfigures scientific progress as an evolutionary growth in puzzle-solving capacity rather than convergence toward one fixed metaphysical truth.\n\nWhich of the above statements are correct?',
        stemHi: 'Thomas Kuhn पर Alexander Bird (2004) के विश्लेषण की रोशनी में इन कथनों का मूल्यांकन करें:\nI. Kuhn का “paradigm” का सबसे गहरा अर्थ exemplar है—वे ठोस problem-solutions जो वैज्ञानिकों की pattern recognition और नजर को प्रशिक्षित करते हैं।\nII. Kuhnian incommensurability का मतलब है कि विरोधी paradigms की आपस में कोई तर्कसंगत तुलना हो ही नहीं सकती क्योंकि वैज्ञानिकों में कोई साझा epistemic values नहीं होते।\nIII. Kuhn वैज्ञानिक प्रगति को एक स्थिर metaphysical truth की ओर बढ़ने के बजाय puzzle-solving क्षमता के evolutionary विकास के रूप में देखते हैं।\nइनमें से कौन-से कथन सही हैं?',
        options: [
          'I and II only',
          'II and III only',
          'I only',
          'I and III only',
        ],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I',
          'केवल I और III',
        ],
        correctIndex: 3,
        correctExplanation:
          '**I is true** (`Bird 2004 stresses Kuhn’s cognitive exemplar insight`), and **III is true** (`Kuhn’s Darwinian analogy: progress *from*, not teleological convergence *toward*`). **II is false**: Kuhn explicitly appeals to shared epistemic values (`accuracy, consistency, scope, simplicity, fruitfulness`), so incommensurability means *no neutral algorithmic translation*, NOT zero rational comparability.',
        teachingTakeaway:
          'Separate **no neutral common measure (`incommensurability`)** from the extreme myth of **total incomparability**.',
        explanationHi:
          'कथन I सही है (Bird 2004 exemplars को Kuhn की सबसे गहरी cognitive देन बताते हैं) और III भी सही है (Kuhn की Darwinian तुलना: प्रगति ’किसी लक्ष्य की ओर’ नहीं बल्कि ’पीछे से आगे’ बढ़ने की है)। कथन II गलत है क्योंकि Kuhn accuracy, simplicity आदि साझा epistemic values के जरिए तर्कसंगत तुलना को मानते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Extreme Relativism Trap',
            whyTempting: 'Popular summaries often equate incommensurability with complete mutual blindness.',
            refutation: 'Statement II misreads Kuhn; Bird (2004) clarifies how shared values sustain rational debate across paradigms.',
          },
          1: {
            trapName: 'Values-Missing Oversight',
            whyTempting: 'III is famously true of Kuhn’s Postscript.',
            refutation: 'Including II makes this option false, while omitting I ignores Bird’s central emphasis on exemplars.',
          },
          2: {
            trapName: 'Partial Recognition',
            whyTempting: 'I is a standout thesis of Bird (2004).',
            refutation: 'Leaving out III misses Kuhn’s core reconfiguration of scientific progress.',
          },
        },
      },
      {
        id: 'u1_m5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Logical Asymmetry & Holism in Falsification',
        sourceAnchor: 'Godfrey-Smith (2016), pp. 104–124',
        stem: 'In formal logical terms, Popper’s basic asymmetry rests on the contrast between `∀x(Fx → Gx)` and `∃x(Fx ∧ ¬Gx)`. When Duhem–Quine holism is introduced (`where a testable prediction P depends on hypothesis H together with auxiliary assumptions A₁ ∧ A₂`), what does a failed observation `¬P` deductively entail?',
        stemHi: 'औपचारिक तर्क में Popper की बुनियादी asymmetry ∀x(Fx → Gx) और ∃x(Fx ∧ ¬Gx) के अंतर पर टिकी है। जब Duhem–Quine holism जुड़ता है (जहाँ testable prediction P, hypothesis H और auxiliary assumptions A₁ ∧ A₂ पर निर्भर है), तो असफल अवलोकन ¬P से deductively क्या निकलता है?',
        options: [
          '¬(H ∧ A₁ ∧ A₂), which is equivalent to ¬H ∨ ¬A₁ ∨ ¬A₂—leaving logic unable to pinpoint H alone as false.',
          '¬H unconditionally via pure modus tollens, provided A₁ and A₂ were corroborated earlier.',
          '¬H ∧ ¬A₁ ∧ ¬A₂, forcing scientists to discard both the core theory and all instruments simultaneously.',
          '∀x(Hx → ¬Px) by universal generalization from the single falsifying experiment.',
        ],
        optionsHi: [
          '¬(H ∧ A₁ ∧ A₂), जो ¬H ∨ ¬A₁ ∨ ¬A₂ के बराबर है—इसलिए तर्क अकेले H को गलत नहीं ठहरा सकता।',
          'अगर A₁ और A₂ पहले corroborated थे, तो शुद्ध modus tollens से बिना शर्त ¬H निकलता है।',
          '¬H ∧ ¬A₁ ∧ ¬A₂, जिससे वैज्ञानिकों को मुख्य सिद्धांत और सभी उपकरण एक साथ फेंकने पड़ते हैं।',
          'अकेले falsifying प्रयोग से universal generalization द्वारा ∀x(Hx → ¬Px) निकलता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'From `(H ∧ A₁ ∧ A₂) → P` and `¬P`, *modus tollens* yields `¬(H ∧ A₁ ∧ A₂)`, which by De Morgan’s Law equals `¬H ∨ ¬A₁ ∨ ¬A₂`. Logic shows at least one conjunct failed, without specifying whether `H` or an auxiliary `Aᵢ` is to blame!',
        teachingTakeaway:
          'De Morgan’s Law applied to *modus tollens* (`¬(H ∧ A) ≡ ¬H ∨ ¬A`) is the exact formal engine of **Duhem–Quine holism**.',
        explanationHi:
          '(H ∧ A₁ ∧ A₂) → P और ¬P से modus tollens द्वारा ¬(H ∧ A₁ ∧ A₂) निकलता है, जो De Morgan’s Law से ¬H ∨ ¬A₁ ∨ ¬A₂ बनता है। इसका सीधा मतलब है कि कम से कम एक हिस्सा गलत है, पर सिर्फ तर्क से यह तय नहीं होता कि गलती H में है या किसी auxiliary Aᵢ में।',
        distractorAnalysis: {
          1: {
            trapName: 'Naive Isolation Fallacy',
            whyTempting: 'Popper’s *methodological* rule temporarily treats background `A` as unproblematic.',
            refutation: 'The question asks what `¬P` *deductively* entails; prior corroboration never makes `Aᵢ` deductively immune to error.',
          },
          2: {
            trapName: 'Conjunction–Disjunction De Morgan Slip',
            whyTempting: 'Students sometimes distribute negation across conjunction without flipping `∧` to `∨`.',
            refutation: 'By De Morgan’s Law, `¬(H ∧ A₁ ∧ A₂)` is a *disjunction* (`at least one is false`), not a *conjunction* (`all are false`).',
          },
          3: {
            trapName: 'Illicit Universal Generalization',
            whyTempting: 'Looks formally neat as a mirror of universal laws.',
            refutation: 'One counter-observation never entails a universal negative correlation `∀x(Hx → ¬Px)`.',
          },
        },
      },

      // =======================================================================
      // UNIT 2 MCQs (5 items)
      // =======================================================================
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Formal-Logic',
        topic: 'Hempel’s Deductive–Nomological (D-N) Schema',
        sourceAnchor: 'Hempel (1998), pp. 337–346',
        stem: 'In Carl Hempel’s (1998) Deductive–Nomological (`D-N`) model, if `L₁…Lᵣ` represent general laws, `C₁…Cₖ` represent particular antecedent conditions, and `E` describes the phenomenon to be explained, which condition is **violated** if `E` is validly deduced solely from true initial conditions `C₁ ∧ C₂` with `L₁` attached redundantly (`having no deductive role in deriving E`)?',
        stemHi: 'Carl Hempel (1998) के Deductive–Nomological (D-N) model में, यदि L₁…Lᵣ सामान्य नियम हैं, C₁…Cₖ शुरुआती हालात हैं, और E समझाए जाने वाली घटना है, तो कौन-सी शर्त टूटती है जब E केवल सच्चे initial conditions C₁ ∧ C₂ से ही validly deduct हो जाए और L₁ बस फालतू में जुड़ा हो (E निकालने में उसकी कोई भूमिका न हो)?',
        options: [
          'The requirement of empirical testability of the explanandum.',
          'The requirement that at least one universal law must be essentially used in the derivation.',
          'The requirement of Inductive–Statistical (I-S) high probability.',
          'The requirement that the explanandum precedes the explanans chronologically.',
        ],
        optionsHi: [
          'Explanandum की empirical testability की शर्त।',
          'यह शर्त कि derivation में कम से कम एक universal law का अनिवार्य (essential) उपयोग होना चाहिए।',
          'Inductive–Statistical (I-S) में high probability की शर्त।',
          'यह शर्त कि समय के क्रम में explanandum को explanans से पहले आना चाहिए।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Hempel (1998) specifies that the *explanans* must contain at least one universal law **essentially** required for deriving `E`—meaning the deduction of `E` would fail to remain valid if that law were deleted!',
        teachingTakeaway:
          'Hempel’s D-N model blocks trivial law-padding via the **essential-law condition** (`cannot derive E from C₁…Cₖ alone`).',
        explanationHi:
          'Hempel (1998) साफ शर्त रखते हैं कि explanans में कम से कम एक universal law ऐसा होना चाहिए जिसका E को deduct करने में अनिवार्य (essential) योगदान हो—यानी उस नियम को हटा देने पर deduction टूट जाए। यही शर्त बेकार law-padding को रोकती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Misplaced Testability Focus',
            whyTempting: 'Empirical content is indeed one of Hempel’s four adequacy rules.',
            refutation: 'Even with empirically testable sentences, attaching an unused law violates the *essential nomic premise* rule specifically.',
          },
          2: {
            trapName: 'D-N / I-S Cross-Swap',
            whyTempting: 'I-S is Hempel’s companion model for statistical sciences.',
            refutation: 'D-N demands deductive entailment (`probability 1`), not high statistical probability (`I-S`).',
          },
          3: {
            trapName: 'Temporal Order Misreading',
            whyTempting: 'Causes usually precede effects in time.',
            refutation: 'In Hempel’s D-N model, `E` is the conclusion (not chronologically prior!), and laws of coexistence (`e.g., pendulum period and length`) lack temporal sequence altogether.',
          },
        },
      },
      {
        id: 'u2_m2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Salmon’s Critique of D-N & Causal-Mechanical Model',
        sourceAnchor: 'Salmon, “Scientific Explanation,” pp. 7–41',
        stem: 'Why do Wesley Salmon’s famous counterexamples—such as explaining John’s non-pregnancy by his taking birth control pills, or deducing a flagpole’s height from the length of its shadow—refute Hempel’s D-N model?',
        stemHi: 'Wesley Salmon के मशहूर counterexamples—जैसे John के birth control pills लेने से उसका गर्भवती न होना समझाना, या परछाई की लंबाई से खंभे (flagpole) की ऊँचाई निकालना—Hempel के D-N model को क्यों खारिज करते हैं?',
        options: [
          'They prove that universal physical laws like light propagation are logically inconsistent.',
          'They show that Hempel’s D-N arguments fail deductive validity.',
          'They satisfy every logical and truth condition of the D-N model while failing to identify genuine causal relevance and explanatory asymmetry.',
          'They prove that only deterministic laws, never statistical laws, can explain empirical events.',
        ],
        optionsHi: [
          'वे साबित करते हैं कि प्रकाश के चलने जैसे universal physical laws आपस में असंगत (inconsistent) हैं।',
          'वे दिखाते हैं कि Hempel के D-N arguments में deductive validity नहीं होती।',
          'वे D-N model की हर तार्किक और सच्चाई की शर्त पूरी करते हैं, फिर भी असली causal relevance और explanatory asymmetry पकड़ने में नाकाम रहते हैं।',
          'वे साबित करते हैं कि केवल deterministic laws ही, न कि statistical laws, empirical घटनाओं को समझा सकते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Both counterexamples are **deductively valid** and use **true laws + true initial conditions**, proving Hempel’s D-N conditions are **insufficient** for explanation because deduction misses **explanatory relevance** (`birth-control pills on a biological male`) and **causal asymmetry** (`pole → shadow, not shadow → pole`).',
        teachingTakeaway:
          'Salmon’s counterexamples attack D-N’s **sufficiency**: satisfying all D-N rules does not guarantee an actual explanation.',
        explanationHi:
          'ये दोनों counterexamples deductively valid हैं और सच्चे नियमों व हालात का इस्तेमाल करते हैं, फिर भी वे असली explanation नहीं देते। इससे साबित होता है कि Hempel की D-N शर्तें पर्याप्त (sufficient) नहीं हैं क्योंकि deduction न तो कारण की दिशा (asymmetry) पकड़ता है और न ही causal relevance।',
        distractorAnalysis: {
          0: {
            trapName: 'Truth-Value Overreach',
            whyTempting: 'Refutations sometimes target false premises.',
            refutation: 'Optical light-travel laws are true; that is precisely *why* the flagpole derivation exposes a structural flaw in D-N rather than a false premise.',
          },
          1: {
            trapName: 'Validity Confusion',
            whyTempting: 'Bad explanations feel “invalid” informally.',
            refutation: 'Mathematically, `h = s·tan(θ)` follows with 100% deductive validity from `s` and `θ`.',
          },
          3: {
            trapName: 'Determinism Inversion',
            whyTempting: 'Salmon also critiques Hempel’s statistical I-S model (`e.g., paresis`).',
            refutation: 'Salmon accepts probabilistic/statistical causal explanations (`via statistical/causal relevance`), rejecting Hempel’s *high-probability* requirement, not statistical laws themselves.',
          },
        },
      },
      {
        id: 'u2_m3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Reutlinger (2017) on Explanation Beyond Causation',
        sourceAnchor: 'Reutlinger, A. (2017), “Explanation beyond causation?” Philosophy Compass 12(2)',
        stem: 'In Alexander Reutlinger’s (2017) survey *“Explanation beyond causation?”*, how does he account for seemingly **non-causal explanations** in science (such as Euler’s graph-theoretic explanation of why no walk crosses all seven bridges of Königsberg exactly once)?',
        stemHi: 'Alexander Reutlinger (2017) अपने सर्वे “Explanation beyond causation?” में विज्ञान में दिखने वाले non-causal explanations (जैसे Königsberg के सात पुलों को एक बार में पार न कर पाने का Euler का graph-theoretic explanation) को कैसे समझाते हैं?',
        options: [
          'He dismisses them as mere mathematical proofs that cannot count as genuine scientific explanations.',
          'He reduces them to Wesley Salmon’s conserved-quantity physical mark transmissions.',
          'He returns to Hempel’s D-N covering-law model as the only framework broad enough for mathematics.',
          'He argues a counterfactual theory of explanation (`CTE`), generalizing interventionist dependence, can unify both causal and non-causal explanations.',
        ],
        optionsHi: [
          'वे इन्हें महज गणितीय सबूत कहकर खारिज करते हैं जो असली scientific explanations नहीं हो सकते।',
          'वे इन्हें Wesley Salmon के conserved-quantity physical mark transmissions में बदल देते हैं।',
          'वे Hempel के D-N covering-law model पर लौट जाते हैं क्योंकि वही गणित के लिए काफी बड़ा ढाँचा है।',
          'वे तर्क देते हैं कि एक counterfactual theory of explanation (CTE), जो interventionist dependence को आगे बढ़ाती है, causal और non-causal दोनों explanations को एक सूत्र में जोड़ सकती है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Reutlinger (2017) accepts **genuine non-causal explanations** (`mathematical/topological, equilibrium, symmetry`) and proposes a **monistic Counterfactual Theory of Explanation (`CTE`)** showing that even non-causal constraints answer *what-if-things-had-been-different* counterfactual questions!',
        teachingTakeaway:
          'Reutlinger (2017) extends **counterfactual dependence** beyond physical interventions to encompass **non-causal structural explanations**.',
        explanationHi:
          'Reutlinger (2017) गणितीय, topological और equilibrium जैसे असली non-causal explanations को स्वीकार करते हैं और उन्हें एक monistic Counterfactual Theory of Explanation (CTE) के नीचे लाते हैं, जहाँ ’अगर संरचना अलग होती तो क्या होता’ (what-if-things-had-been-different) वाला सवाल दोनों को जोड़ता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Causal Chauvinism Trap',
            whyTempting: 'Pure causalists argue only physical causes explain.',
            refutation: 'Reutlinger’s article explicitly challenges pure causalism by defending genuine non-causal scientific explanations.',
          },
          1: {
            trapName: 'Conserved-Quantity Misapplication',
            whyTempting: 'Salmon’s C-M model is studied right alongside Reutlinger in Unit 2.',
            refutation: 'Graph topology in the Königsberg bridge problem involves zero conserved physical quantities (`energy/momentum`), which is precisely why Salmon’s C-M model misses it.',
          },
          2: {
            trapName: 'Hempelian Regression Trap',
            whyTempting: 'D-N does cover mathematical derivations superficially.',
            refutation: 'Reutlinger builds on **counterfactual/interventionist** dependence (`avoiding D-N asymmetry traps`), rather than reviving classic D-N subsumption.',
          },
        },
      },
      {
        id: 'u2_m4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Cartwright (1980) “The Truth Can’t Explain Much”',
        sourceAnchor: 'Cartwright, N. (1980), APQ 17, pp. 159–163',
        stem: 'Evaluate the following Assertion [A] and Reason [R] based on Nancy Cartwright’s (1980) *“The Truth Can’t Explain Much”*:\n\n**[A]:** Fundamental explanatory laws of physics (such as Newton’s law of universal gravitation) are literally false as universal descriptions of how real bodies actually move.\n**[R]:** Real bodies are almost always acted upon by multiple overlapping causes simultaneously, so fundamental laws describe only isolated *ceteris paribus* tendencies rather than actual resultant behaviors.',
        stemHi: 'Nancy Cartwright (1980) के “The Truth Can’t Explain Much” के आधार पर Assertion [A] और Reason [R] का मूल्यांकन करें:\n[A]: भौतिकी के fundamental explanatory laws (जैसे Newton का universal gravitation का नियम) असली पिंडों की वास्तविक गति के universal वर्णन के तौर पर literally false हैं।\n[R]: असली पिंडों पर लगभग हमेशा एक साथ कई कारण काम करते हैं, इसलिए fundamental laws वास्तविक परिणामी गति के बजाय केवल अलग-थलग ceteris paribus प्रवृत्तियाँ बताते हैं।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R] [A] की सही व्याख्या है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R] [A] की सही व्याख्या नहीं है।',
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Both **[A]** and **[R]** state Cartwright’s (1980) central thesis accurately, and **[R] explains [A]**: because actual bodies rarely experience one isolated force alone, a fundamental law expressing single-force behavior states literally what bodies *do not* actually do, gaining wide explanatory unification at the cost of literal descriptive truth.',
        teachingTakeaway:
          'Cartwright’s **facticity vs. explanatory power** trade-off directly attacks Hempel’s requirement that explanatory covering laws be strictly true.',
        explanationHi:
          '[A] और [R] दोनों Cartwright (1980) के मुख्य तर्क को सटीक रखते हैं और [R] सीधे [A] की वजह बताता है। चूँकि असली दुनिया में शायद ही कभी कोई एक अकेला बल काम करता है, इसलिए एक-बल वाले fundamental laws को literal universal सच मानने पर वे गलत ठहरते हैं—जो सीधे Hempel की सच्चे covering law वाली शर्त पर प्रहार है।',
        distractorAnalysis: {
          1: {
            trapName: 'Disconnect Trap',
            whyTempting: 'Students might verify both claims separately and overlook the causal link.',
            refutation: 'The *ceteris paribus* / multi-cause interference in [R] is Cartwright’s *exact* argument for why fundamental laws fail literal truth in [A].',
          },
          2: {
            trapName: 'Instrumentalist Denial of Causes',
            whyTempting: 'Someone might confuse Cartwright with an anti-causalist.',
            refutation: 'Cartwright embraces real overlapping causes (`[R]`); she denies that universal covering laws capture them literally (`[A]`).',
          },
          3: {
            trapName: 'Covering-Law Orthodoxy Trap',
            whyTempting: 'Hempelians assume fundamental physics laws *must* be literally true.',
            refutation: 'Cartwright (1980) explicitly denies that fundamental laws are literally true of actual resultant trajectories.',
          },
        },
      },
      {
        id: 'u2_m5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Salmon’s Marks, Absences & Cartwright’s Phenomenological Laws',
        sourceAnchor: 'Salmon, pp. 7–41; Reutlinger (2017); Cartwright (1980)',
        stem: 'Consider the following advanced claims across Unit 2:\n\n**I.** In Wesley Salmon’s Causal-Mechanical (`C-M`) model, a moving shadow cast across a wall counts as a genuine causal process because it travels continuously through spacetime.\n**II.** According to Reutlinger (2017), one major objection to Salmon’s C-M model is its difficulty accounting for explanations invoking *omissions or absences* (`e.g., a plant dying from lack of water`).\n**III.** According to Cartwright (1980), *phenomenological laws* possess greater factual accuracy in concrete experimental contexts than fundamental laws, even though they lack broad explanatory unification.\n\nWhich of the above statements are correct?',
        stemHi: 'Unit 2 से जुड़े इन उन्नत कथनों पर विचार करें:\nI. Wesley Salmon के Causal-Mechanical (C-M) model में, दीवार पर चलती परछाई एक असली causal process है क्योंकि वह spacetime में लगातार आगे बढ़ती है।\nII. Reutlinger (2017) के अनुसार, Salmon के C-M model के खिलाफ एक बड़ी आपत्ति यह है कि वह omissions या absences (जैसे पानी न मिलने से पौधे का सूखना) वाले explanations को ठीक से नहीं समझा पाता।\nIII. Cartwright (1980) के अनुसार, ठोस प्रयोगात्मक हालात में phenomenological laws की factual accuracy fundamental laws से अधिक होती है, भले ही उनमें बड़ा explanatory unification न हो।\nइनमें से कौन-से कथन सही हैं?',
        options: [
          'I and II only',
          'II and III only',
          'I and III only',
          'I, II, and III',
        ],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II और III सभी',
        ],
        correctIndex: 1,
        correctExplanation:
          '**I is false**: a moving shadow is Salmon’s classic **pseudo-process** because it cannot transmit a *mark* (`or conserved physical quantity`) across spacetime! **II is true**: absences transmit no conserved physical energy/momentum, creating a major problem for Salmon’s C-M model (`Reutlinger 2017`). **III is true**: Cartwright (1980) contrasts truthful local *phenomenological laws* with false unifying *fundamental laws*.',
        teachingTakeaway:
          'Salmon’s **mark-transmission criterion** specifically *excludes* moving shadows/spotlights (`pseudo-processes`) from genuine causal processes.',
        explanationHi:
          'कथन I गलत है क्योंकि दीवार पर चलती परछाई Salmon का सबसे मशहूर pseudo-process है—यह spacetime में कोई mark या conserved physical quantity आगे नहीं ले जा सकती। कथन II और III बिल्कुल सही हैं (absences कोई ऊर्जा नहीं भेजते, और Cartwright के अनुसार phenomenological laws ज्यादा सटीक पर कम व्यापक होते हैं)।',
        distractorAnalysis: {
          0: {
            trapName: 'Pseudo-Process Reversal',
            whyTempting: 'Moving shadows look continuous in spacetime.',
            refutation: 'Continuity alone is insufficient; Salmon uses shadows precisely to illustrate *pseudo-processes* unable to propagate marks.',
          },
          2: {
            trapName: 'Double Miss on I & II',
            whyTempting: 'III is clearly true.',
            refutation: 'Accepting I gets Salmon backward, while omitting II misses a key critique in Reutlinger (2017).',
          },
          3: {
            trapName: 'All-True Default Trap',
            whyTempting: 'Each statement sounds plausibly academic in isolation.',
            refutation: 'Statement I directly contradicts Salmon’s fundamental distinction between causal processes and pseudo-processes.',
          },
        },
      },

      // =======================================================================
      // UNIT 3 MCQs (5 items)
      // =======================================================================
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Accidental vs. Nomic Generalizations (Dretske 1977)',
        sourceAnchor: 'Dretske, F. I. (1977), “Laws of nature,” pp. 248–268',
        stem: 'Why does Fred Dretske (1977) compare “All solid gold spheres have a diameter less than one mile” with “All solid uranium-235 spheres have a diameter less than one mile”?',
        stemHi: 'Fred Dretske (1977) “सभी ठोस सोने के गोले एक मील से कम व्यास के हैं” की तुलना “सभी ठोस uranium-235 के गोले एक मील से कम व्यास के हैं” से क्यों करते हैं?',
        options: [
          'To prove that neither statement can be scientifically confirmed by empirical observation.',
          'To demonstrate that universal laws apply only to radioactive isotopes and never to stable metals.',
          'To show that two true universal generalizations can share identical surface form `∀x(Fx → Gx)` while one is merely accidental and the other is a genuine law of nature.',
          'To defend Hume’s claim that lawhood reduces strictly to constant conjunction across space and time.',
        ],
        optionsHi: [
          'यह साबित करने के लिए कि इनमें से किसी भी कथन की पुष्टि empirical observation से नहीं हो सकती।',
          'यह दिखाने के लिए कि universal laws केवल radioactive isotopes पर लागू होते हैं, स्थिर धातुओं पर कभी नहीं।',
          'यह दिखाने के लिए कि दो सच्चे universal generalizations का बाहरी रूप एक जैसा ∀x(Fx → Gx) हो सकता है, जबकि एक महज संयोग (accidental) है और दूसरा असली law of nature है।',
          'Hume के इस दावे का बचाव करने के लिए कि lawhood केवल समय और स्थान में लगातार साथ घटने (constant conjunction) तक सीमित है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Even if both generalizations are factually true across cosmic history, only the uranium-235 generalization reflects physical necessity (**nomic**), supporting counterfactuals and explanations—whereas the gold sphere limit is a cosmic **accident**, refuting naive regularity accounts (`∀x(Fx → Gx)`).',
        teachingTakeaway:
          'Gold vs. Uranium-235 spheres (`Reichenbach/Dretske`) is the classic intuition pump separating **accidental** from **nomic** universal truths.',
        explanationHi:
          'भले ही पूरे ब्रह्मांड में दोनों वाक्य सच हों, फिर भी सोने के गोले का छोटा होना एक ब्रह्मांडीय संयोग (accidental) है, जबकि uranium-235 का critical mass से बड़ा न हो पाना एक भौतिक नियम (nomic) है जो counterfactuals और explanation को सहारा देता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Skeptical Overreach',
            whyTempting: 'Dretske does discuss confirmation asymmetry.',
            refutation: 'Dretske argues positive instances *do* confirm genuine laws (`like uranium`), unlike accidental patterns—not that neither is confirmable.',
          },
          1: {
            trapName: 'Literal Example Misreading',
            whyTempting: 'Uranium happens to be radioactive.',
            refutation: 'Gold has plenty of genuine laws (`e.g., atomic number 79, melting point`); the sphere size comparison illustrates *accidental vs. nomic* structure.',
          },
          3: {
            trapName: 'Anti-Humean Inversion',
            whyTempting: 'Both generalizations share Humean constant conjunction.',
            refutation: 'Dretske uses the pair specifically to *refute* Humean constant-conjunction regularity theory!',
          },
        },
      },
      {
        id: 'u3_m2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Extensional Opacity vs. Universal Generalization (Dretske 1977)',
        sourceAnchor: 'Dretske (1977), “Laws of nature,” pp. 248–268',
        stem: 'Suppose predicates `F` and `H` happen contingently to pick out the exact same set of actual objects (`∀x(Fx ↔ Hx)`). If “It is a law that `F`s are `G`” is true while “It is a law that `H`s are `G`” is false, what does this formal failure of extensional substitution prove according to Dretske (1977)?',
        stemHi: 'मान लीजिए predicates F और H संयोग से बिल्कुल एक ही वास्तविक वस्तुओं के समूह को चुनते हैं (∀x(Fx ↔ Hx))। यदि “यह एक नियम है कि F, G हैं” सच है जबकि “यह एक नियम है कि H, G हैं” झूठ है, तो Dretske (1977) के अनुसार extensional substitution की यह विफलता क्या साबित करती है?',
        options: [
          'That universal laws must be logically necessary truths in first-order predicate logic.',
          'That no law of nature can ever entail a true universal generalization `∀x(Fx → Gx)`.',
          'That laws of nature are subjective linguistic conventions relative to whichever predicate scientists prefer.',
          'That laws of nature are intensional/non-extensional relations among universal properties (`F-ness → G-ness`), not reducible to extensional generalizations `∀x(Fx → Gx)`.',
        ],
        optionsHi: [
          'कि universal laws को first-order predicate logic में logically necessary truths होना चाहिए।',
          'कि कोई भी law of nature कभी एक सच्चे universal generalization ∀x(Fx → Gx) को entail नहीं कर सकता।',
          'कि laws of nature वैज्ञानिकों की पसंद के हिसाब से बदलते रहने वाले subjective linguistic conventions हैं।',
          'कि laws of nature universal properties के बीच intensional/non-extensional रिश्ते (F-ness → G-ness) हैं, जिन्हें extensional generalizations ∀x(Fx → Gx) में नहीं समेटा जा सकता।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Because `∀x(Fx → Gx)` together with `∀x(Fx ↔ Hx)` *validly entails* `∀x(Hx → Gx)` in extensional logic, yet lawhood fails substitution of co-extensive predicates, laws cannot be `∀x(Fx → Gx)`; they must relate **distinct universal properties** (`F-ness → G-ness` rather than `H-ness → G-ness`).',
        teachingTakeaway:
          'Extensional opacity (`failure of salva veritate substitution for co-extensive predicates`) is Dretske’s sharpest logical weapon against `∀x(Fx → Gx)` regularity accounts.',
        explanationHi:
          'Extensional logic में ∀x(Fx → Gx) और ∀x(Fx ↔ Hx) से ∀x(Hx → Gx) हर हाल में निकलता है, लेकिन law-contexts में co-extensive predicate बदलने से सच्चाई नहीं बचती। यही extensional opacity Dretske के लिए साबित करती है कि laws वस्तुओं के नहीं बल्कि universal properties के बीच के रिश्ते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Logical Necessity Slide',
            whyTempting: 'Intensional contexts often involve modal operators `□`.',
            refutation: 'Dretske explicitly holds laws of nature (`F-ness → G-ness`) are *nomically*, not *logically*, necessary.',
          },
          1: {
            trapName: 'Entailment Reversal',
            whyTempting: 'Dretske denies laws are *identical* to `∀x(Fx → Gx)`.',
            refutation: 'Dretske agrees `F-ness → G-ness` *entails* `∀x(Fx → Gx)`; he denies the converse (`regularity entails law`).',
          },
          2: {
            trapName: 'Conventionalist Misreading',
            whyTempting: 'Predicate sensitivity can sound merely linguistic.',
            refutation: 'For Dretske, `F-ness` and `H-ness` are objective *real universals*, not arbitrary linguistic labels.',
          },
        },
      },
      {
        id: 'u3_m3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Bird’s (2005) Dispositionalist Conception vs. Armstrong/Dretske',
        sourceAnchor: 'Bird, A. (2005), “The dispositionalist conception of laws,” Foundations of Science 10(4), pp. 353–370',
        stem: 'How does Alexander Bird’s (2005) dispositionalist conception of laws fundamentally differ from the Dretske (1977) / Armstrong (1983) universals account?',
        stemHi: 'Laws के बारे में Alexander Bird (2005) का dispositionalist विचार Dretske (1977) / Armstrong (1983) के universals account से बुनियादी रूप से कैसे अलग है?',
        options: [
          'For Bird, properties are essentially active potencies (`not inert categorical quiddities`), so laws flow metaphysically necessarily from property essences without needing an external contingent relation `N(F, G)`.',
          'For Bird, laws of nature are mere Humean summaries of cosmic patterns with no modal force whatsoever.',
          'For Bird, Dretske’s `N(F, G)` relation is metaphysically necessary while dispositional properties are purely contingent.',
          'For Bird, laws exist independently of all properties in a Platonic realm and coerce passive matter from outside.',
        ],
        optionsHi: [
          'Bird के अनुसार properties मूल रूप से सक्रिय potencies हैं (निष्क्रिय categorical quiddities नहीं), इसलिए laws बिना किसी बाहरी contingent रिश्ते N(F, G) के property essences से metaphysically necessarily निकलते हैं।',
          'Bird के अनुसार laws of nature केवल ब्रह्मांडीय पैटर्न के Humean सारांश हैं जिनमें कोई modal ताकत नहीं होती।',
          'Bird के अनुसार Dretske का N(F, G) रिश्ता metaphysically necessary है जबकि dispositional properties पूरी तरह contingent हैं।',
          'Bird के अनुसार laws सभी properties से स्वतंत्र एक Platonic लोक में रहते हैं और बाहर से निष्क्रिय पदार्थ को मजबूर करते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Bird (2005) replaces categorical universals + contingent external `N(F, G)` (`Dretske/Armstrong`) with **essentially dispositional properties (potencies)** whose stimulus-manifestation profiles directly generate **metaphysically necessary** laws—dissolving van Fraassen’s Inference Problem.',
        teachingTakeaway:
          'Dretske/Armstrong = **Categorical Properties + Contingent `N(F, G)`**; Bird = **Dispositional Potencies → Metaphysically Necessary Laws**.',
        explanationHi:
          'Dretske और Armstrong निष्क्रिय categorical properties को बाहर के contingent रिश्ते N(F, G) से जोड़ते हैं। Bird (2005) इसकी जगह सक्रिय dispositional potencies रखते हैं, जिनकी आंतरिक प्रकृति से ही metaphysically necessary laws सीधे निकलते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Humean Confusion Trap',
            whyTempting: 'Both Humeans and Bird reject Armstrong’s `N(F, G)` glue.',
            refutation: 'Bird rejects `N(F, G)` from an *anti-Humean* modal-essentialist direction, asserting real active powers and metaphysical necessity.',
          },
          2: {
            trapName: 'Exact Modal Inversion',
            whyTempting: 'Switches the two philosophers’ modal claims.',
            refutation: 'In reality, Armstrong/Dretske hold `N(F, G)` is *contingent*, whereas Bird holds dispositional laws are *metaphysically necessary*.',
          },
          3: {
            trapName: 'External Platonism Projection',
            whyTempting: 'Sounds like a caricature of governing laws.',
            refutation: 'Treating laws as external rulers over passive matter describes categoricalist governing views, precisely what Bird’s immanent dispositionalism rejects.',
          },
        },
      },
      {
        id: 'u3_m4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Inference & Identification Problems Against Universals',
        sourceAnchor: 'Bird (2005), pp. 353–370; Armstrong (1983)',
        stem: 'Consider Assertion [A] and Reason [R] regarding the debate between categoricalist universals (`Dretske/Armstrong`) and dispositionalism (`Bird 2005`):\n\n**[A]:** Van Fraassen’s “Inference Problem” poses a severe challenge for Dretske and Armstrong’s account of laws as contingent relations `N(F, G)` between universals.\n**[R]:** Because categorical universals `F` and `G` have no essential causal link to particular instances, it remains unexplained why an abstract higher-order relation `N(F, G)` logically entails the first-order pattern `∀x(Fx → Gx)`.',
        stemHi: 'Categoricalist universals (Dretske/Armstrong) बनाम dispositionalism (Bird 2005) की बहस पर Assertion [A] और Reason [R] देखें:\n[A]: Van Fraassen की “Inference Problem” Dretske और Armstrong के इस विचार के सामने गंभीर चुनौती खड़ी करती है कि laws universals के बीच contingent रिश्ते N(F, G) हैं।\n[R]: चूँकि categorical universals F और G का विशेष घटनाओं से कोई अनिवार्य causal जुड़ाव नहीं होता, इसलिए यह अनसुलझा रह जाता है कि एक अमूर्त higher-order रिश्ता N(F, G) जमीन के first-order पैटर्न ∀x(Fx → Gx) को logically कैसे entail करता है।',
        options: [
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          'Both [A] and [R] are true, and [R] IS the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, लेकिन [R] [A] की सही व्याख्या नहीं है।',
          '[A] और [R] दोनों सही हैं, और [R] [A] की सही व्याख्या है।',
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Both **[A]** and **[R]** are true, and **[R]** is the exact explanation of **[A]**: because categorical universals (`Dretske/Armstrong`) possess no intrinsic causal connection to instances, `N(F, G)` looks like external glue lacking deductive power to force `∀x(Fx → Gx)` (`van Fraassen’s Inference Problem`)—motivating Bird’s (2005) dispositionalist shift building `(S → M)` into property `P`’s essence!',
        teachingTakeaway:
          'Bird (2005) leverages van Fraassen’s **Inference Problem** (`why does N(F,G) entail ∀x(Fx → Gx)?`) as the decisive motive to abandon categorical `N(F,G)` for dispositional potencies.',
        explanationHi:
          'दोनों कथन सही हैं और [R] सटीक बताता है कि van Fraassen की Inference Problem क्या है। Bird (2005) इसी लॉजिकल गैप (कि contingent N(F, G) से ∀x(Fx → Gx) क्यों निकले?) को आधार बनाकर categoricalism छोड़ते हैं और dispositional potencies अपनाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Explanatory-Link Disconnect',
            whyTempting: 'Students may verify both claims separately without tracking why [R] generates the Inference Problem.',
            refutation: 'The lack of intrinsic causal linkage between categorical universals and instances in [R] is the *exact* reason why `N(F, G)` triggers the Inference Problem in [A].',
          },
          2: {
            trapName: 'Categoricalist Wishful Thinking',
            whyTempting: 'Armstrong replies that `N` entails regularity by definition.',
            refutation: 'Van Fraassen and Bird show stipulating entailment merely masks the gap diagnosed in [R], so [R] is true.',
          },
          3: {
            trapName: 'Problem Denial',
            whyTempting: 'Dretske’s paper predates van Fraassen’s formal label.',
            refutation: 'The Inference Problem is universally recognized as a major obstacle to Dretske/Armstrong’s universals model (`Bird 2005`).',
          },
        },
      },
      {
        id: 'u3_m5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Objections to Bird’s Dispositionalism (Finks, Antidotes & Modality)',
        sourceAnchor: 'Bird (2005), “The dispositionalist conception of laws,” pp. 353–370',
        stem: 'Assess the following statements regarding Alexander Bird’s (2005) dispositionalist account of laws:\n\n**I.** “Finks” and “antidotes” challenge the simple conditional analysis (`Px ∧ Sx → Mx`) because external interference can prevent a disposition from manifesting even when its stimulus occurs.\n**II.** Bird’s dispositionalism implies that fundamental physical laws hold with *metaphysical necessity* across all possible worlds where those fundamental properties exist.\n**III.** Bird concedes that whenever we can *imagine* Coulomb’s constant having a different value, we prove Coulomb’s law is metaphysically contingent.\n\nWhich of the above statements are correct?',
        stemHi: 'Alexander Bird (2005) के laws के dispositionalist विचार के बारे में इन कथनों का मूल्यांकन करें:\nI. “Finks” और “antidotes” सरल conditional विश्लेषण (Px ∧ Sx → Mx) को चुनौती देते हैं क्योंकि बाहरी दखल stimulus मिलने पर भी disposition को प्रकट होने से रोक सकता है।\nII. Bird के dispositionalism का निष्कर्ष है कि fundamental physical laws उन सभी संभावित दुनियाओं में metaphysical necessity के साथ लागू होते हैं जहाँ वे मूल गुण मौजूद हैं।\nIII. Bird मान लेते हैं कि जब भी हम Coulomb’s constant के किसी अलग मान की कल्पना कर सकते हैं, तो साबित हो जाता है कि Coulomb का नियम metaphysically contingent है।\nइनमें से कौन-से कथन सही हैं?',
        options: [
          'I only',
          'II and III only',
          'I and II only',
          'I, II, and III',
        ],
        optionsHi: [
          'केवल I',
          'केवल II और III',
          'केवल I और II',
          'I, II और III सभी',
        ],
        correctIndex: 2,
        correctExplanation:
          '**I is true** (`finks/antidotes—like Martin’s electro-fink or poison antidotes—block naive conditional entailment, prompting Bird’s fundamental-level / ceteris-paribus refinement`). **II is true** (`laws flow from property essences, hence hold with metaphysical necessity`). **III is false**: following Kripke, Bird argues conceiving a different constant confuses *epistemic* imaginability (`imagining a different “schm-charge”`) with *metaphysical* contingency!',
        teachingTakeaway:
          'Conceivability ≠ Metaphysical Possibility: Bird (2005) deploys **Kripkean *a posteriori* necessity** to defend necessary laws against Humean imagination arguments.',
        explanationHi:
          'कथन I और II सही हैं: finks/antidotes सरल conditional को चुनौती देते हैं और Bird के अनुसार मूल laws property essences से निकलने के कारण metaphysically necessary होते हैं। कथन III गलत है क्योंकि Bird Kripkean a posteriori necessity का सहारा लेकर कहते हैं कि किसी चीज़ की कल्पना कर लेना (conceivability) उसकी metaphysical possibility साबित नहीं करता।',
        distractorAnalysis: {
          0: {
            trapName: 'Partial Recognition',
            whyTempting: 'Finks and antidotes are the best-known objection to dispositions.',
            refutation: 'Omitting II misses the signature metaphysical consequence of Bird’s essentialism.',
          },
          1: {
            trapName: 'Humean Conceivability Trap',
            whyTempting: 'Hume famously equated conceivability with possibility.',
            refutation: 'Statement III directly contradicts Bird’s anti-Humean Kripkean defense of metaphysical necessity.',
          },
          3: {
            trapName: 'All-True Default Trap',
            whyTempting: 'III sounds plausible from an empiricist standpoint.',
            refutation: 'Bird explicitly rejects III as conflating epistemic imagination (`schm-properties`) with real metaphysical contingency.',
          },
        },
      },

      // =======================================================================
      // UNIT 4 MCQs (5 items)
      // =======================================================================
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Constructive Empiricism & Observability (van Fraassen 1998)',
        sourceAnchor: 'van Fraassen (1998), pp. 1064–1087',
        stem: 'In Bas van Fraassen’s (1998) **Constructive Empiricism**, what distinguishes his position from 20th-century Logical Positivism regarding unobservable theoretical entities like electrons?',
        stemHi: 'Bas van Fraassen (1998) के Constructive Empiricism में electrons जैसी unobservable theoretical entities के बारे में उनका नजरिया 20वीं सदी के Logical Positivism से कैसे अलग है?',
        options: [
          'Constructive empiricism treats statements about electrons as meaningless shorthand codes for meter readings.',
          'Constructive empiricism relies strictly on Inference to the Best Explanation (`IBE`) to prove electrons exist.',
          'Constructive empiricism classifies anything detected by a high-powered laboratory microscope as “observable.”',
          'Constructive empiricism construes statements about unobservables literally (`capable of being true or false`), yet holds that accepting a theory requires believing only its empirical adequacy (`truth about unaided observables`).',
        ],
        optionsHi: [
          'Constructive empiricism electrons के बारे में वाक्यों को meter readings के लिए अर्थहीन shorthand codes मानता है।',
          'Constructive empiricism electrons का वजूद साबित करने के लिए सख्ती से Inference to the Best Explanation (IBE) पर निर्भर करता है।',
          'Constructive empiricism उच्च-शक्ति वाले प्रयोगशाला microscope से दिखने वाली किसी भी चीज़ को “observable” मानता है।',
          'Constructive empiricism unobservables के बारे में बयानों को literal (सच या झूठ हो सकने वाले) मानता है, पर कहता है कि किसी सिद्धांत को स्वीकार करने के लिए केवल उसकी empirical adequacy (बिना मशीन की इंद्रियों से दिखने वाले तथ्यों की सच्चाई) पर विश्वास काफी है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Van Fraassen explicitly endorses **literal semantics** (`unobservable talk is fully meaningful, not positivist shorthand!`), while drawing an **epistemic line** at **unaided human observation**: science aims at empirical adequacy, remaining agnostic rather than believing unobservable claims.',
        teachingTakeaway:
          'Constructive Empiricism = **Literal Semantics** + **Epistemic Agnosticism about Unobservables** (`observable = unaided human senses`).',
        explanationHi:
          'Positivists के उलट van Fraassen literal semantics मानते हैं—यानी electrons की बातें पूरी तरह अर्थपूर्ण हैं, कोई shorthand नहीं। फर्क epistemic है: वे बिना सहायता के मानवीय इंद्रियों (unaided human senses) से दिखने वाली दुनिया तक विश्वास सीमित रखते हैं और unobservables पर agnostic रहते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Logical Positivist Confusion',
            whyTempting: 'Positivists reduced theoretical terms to observational language.',
            refutation: 'Van Fraassen (1998) explicitly rejects positivist linguistic reductionism in favor of literal construal.',
          },
          1: {
            trapName: 'Realist Rule Misattribution',
            whyTempting: 'IBE is the central engine of the realism debate.',
            refutation: 'Van Fraassen rejects IBE as a truth-conducive rule for unobservables.',
          },
          2: {
            trapName: 'Instrument-Observation Trap',
            whyTempting: 'Scientists casually speak of “observing” cells or atoms through microscopes/detectors.',
            refutation: 'Van Fraassen notoriously restricts “observable” to what can be perceived by **unaided human senses** (`e.g., moons of Jupiter by astronauts yes; electrons in cloud chambers no`).',
          },
        },
      },
      {
        id: 'u4_m2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Van Fraassen’s Darwinian Reply to No-Miracles',
        sourceAnchor: 'van Fraassen (1998), pp. 1064–1087',
        stem: 'How does Bas van Fraassen (1998) answer the scientific realist’s **No-Miracles Argument (`NMA`)**—the claim that only approximate truth explains why current scientific theories succeed so consistently?',
        stemHi: 'Bas van Fraassen (1998) scientific realist के No-Miracles Argument (NMA)—कि केवल approximate truth ही बता सकता है कि मौजूदा वैज्ञानिक सिद्धांत इतनी लगातार सफलता क्यों पाते हैं—का जवाब कैसे देते हैं?',
        options: [
          'By comparing science to Darwinian natural selection: unsuccessful theories are ruthlessly eliminated in empirical testing, so surviving theories are successful simply by selection without needing to be true about unobservables.',
          'By arguing that successful theories are literally false even about observable phenomena.',
          'By proving mathematically that two incompatible theories can never make identical predictions.',
          'By conceding IBE works for unobservable fields, though never for subatomic particles.',
        ],
        optionsHi: [
          'विज्ञान की तुलना Darwinian natural selection से करके: असफल सिद्धांत empirical testing में बेरहमी से बाहर हो जाते हैं, इसलिए बचे हुए सिद्धांत unobservables के बारे में सच हुए बिना केवल selection की वजह से सफल होते हैं।',
          'यह तर्क देकर कि सफल सिद्धांत observable घटनाओं के बारे में भी literally false होते हैं।',
          'गणितीय रूप से यह साबित करके कि दो असंगत सिद्धांत कभी एक जैसी भविष्यवाणियाँ नहीं कर सकते।',
          'यह मानकर कि IBE unobservable fields के लिए काम करता है, पर subatomic particles के लिए कभी नहीं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Van Fraassen’s **Darwinian analogy** dissolves the alleged “miracle”: just as mice successfully evade cats because clumsy mice are eaten, current theories succeed empirically because inadequate rivals were eliminated—needing no hidden unobservable truth!',
        teachingTakeaway:
          'Van Fraassen’s **selection-effect reply** explains why surviving theories succeed without invoking realism (`though Musgrave 2012 objects it still leaves individual theory T unexplained`).',
        explanationHi:
          'Van Fraassen की Darwinian मिसाल ’चमत्कार’ का भ्रम खत्म करती है: जैसे चूहे बिल्ली से इसलिए बच पाते हैं क्योंकि सुस्त चूहे खा लिए जाते हैं, वैसे ही सफल सिद्धांत इसलिए बचे हैं क्योंकि नाकाम सिद्धांत बाहर हो चुके हैं। (बाद में Musgrave 2012 इस पर टोकते हैं कि इससे किसी एक खास सिद्धांत T की सफलता नहीं समझ आती।)',
        distractorAnalysis: {
          1: {
            trapName: 'Radical Skepticism Misread',
            whyTempting: 'Antirealists deny truth about unobservables.',
            refutation: 'Empirical adequacy *requires* theories to be **true** about all *observable* phenomena.',
          },
          2: {
            trapName: 'Anti-Underdetermination Flip',
            whyTempting: 'Empirical equivalence is a core Unit 4 theme.',
            refutation: 'Antirealists emphasize that *multiple* incompatible theories *can* make identical observable predictions (`underdetermination`).',
          },
          3: {
            trapName: 'Selective Realism Swap',
            whyTempting: 'Some realists separate particles from fields.',
            refutation: 'Van Fraassen withholds belief across *all* unobservables equally.',
          },
        },
      },
      {
        id: 'u4_m3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Stanford’s (2000) Predictive Similarity Explanation',
        sourceAnchor: 'Stanford, P. K. (2000), “An antirealist explanation of the success of science,” Philosophy of Science 67(2)',
        stem: 'Consider Assertion [A] and Reason [R] based on P. Kyle Stanford (2000):\n\n**[A]:** P. Kyle Stanford (2000) breaks the realist monopoly behind the No-Miracles Argument by explaining an *individual* false theory’s empirical success without relying solely on van Fraassen’s population-level Darwinian selection.\n**[R]:** According to Stanford, a false theory achieves dramatic predictive success whenever its observable consequences across tested domains are *predictively similar* to those of the true theory, even while positing radically false unobservable entities.',
        stemHi: 'P. Kyle Stanford (2000) के आधार पर Assertion [A] और Reason [R] पर विचार करें:\n[A]: P. Kyle Stanford (2000) केवल van Fraassen के population-level Darwinian selection पर निर्भर हुए बिना किसी एक व्यक्तिगत (individual) गलत सिद्धांत की empirical सफलता समझाकर No-Miracles Argument पर realist का एकाधिकार तोड़ते हैं।\n[R]: Stanford के अनुसार, कोई गलत सिद्धांत तब शानदार predictive सफलता पाता है जब tested दायरों में उसके observable परिणाम असली सिद्धांत के साथ predictively similar हों, भले ही वह बिल्कुल गलत unobservable entities मानता हो।',
        options: [
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, लेकिन [R] [A] की सही व्याख्या नहीं है।',
          '[A] और [R] दोनों सही हैं, और [R] [A] की सही व्याख्या है।',
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Both **[A]** and **[R]** are true, and **[R]** directly explains **[A]**: whereas van Fraassen’s Darwinian reply explained only why *surviving theories* succeed as a group, Stanford (2000) explains why *individual false theories* (`like caloric or Newtonian mechanics`) succeed—via **predictive similarity** to `T*` on observable outputs without ontological truth.',
        teachingTakeaway:
          'Stanford (2000) upgrades antirealism from van Fraassen’s **selection effect** to a **positive explanation of individual theory success (`predictive similarity`)**.',
        explanationHi:
          'दोनों कथन सही हैं और [R] सीधे [A] का कारण देता है। जहाँ van Fraassen का Darwinian जवाब सिर्फ यह बताता था कि हमारे शेल्फ पर सफल सिद्धांत क्यों बचे हैं, वहीं Stanford (2000) predictive similarity के जरिए किसी एक खास गलत सिद्धांत की सटीक भविष्यवाणी को भी बिना truth के समझा देते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Argument-Link Oversight',
            whyTempting: 'Both claims look separately familiar.',
            refutation: 'Predictive similarity (`[R]`) is the exact explanatory mechanism answering individual-theory success (`[A]`).',
          },
          2: {
            trapName: 'Approximate-Truth Conflation',
            whyTempting: 'Someone might think only “approximately true” theories can match predictions.',
            refutation: 'Stanford’s entire paper proves *predictive similarity* requires zero ontological truth about unobservables.',
          },
          3: {
            trapName: 'Van Fraassen Collapse',
            whyTempting: 'Students may assume all antirealists stop at van Fraassen’s Darwinian reply.',
            refutation: 'Stanford explicitly identifies the gap in van Fraassen’s Darwinian reply as his motivation in [A].',
          },
        },
      },
      {
        id: 'u4_m4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Wray (2013) on Success, Novel Predictions & Selective Realism',
        sourceAnchor: 'Wray, K. B. (2013), “Success and truth in the realism/anti-realism debate,” Synthese 190(9)',
        stem: 'Evaluate the following claims regarding K. Brad Wray’s (2013) *“Success and truth in the realism/anti-realism debate”*:\n\n**I.** Realists frequently retreat from wholesale realism to *selective realism* (`claiming only the working posits generating novel predictions are true`) to escape the Pessimistic Meta-Induction (`PMI`).\n**II.** Wray (2013) argues that even genuine *novel predictions* in science history were sometimes generated by theoretical posits now known to be non-referring (`e.g., caloric assumptions in Carnot’s work`).\n**III.** Wray (2013) concludes that once we isolate novel predictions, predictive success becomes an infallible guarantee of literal truth.\n\nWhich of the above statements are correct?',
        stemHi: 'K. Brad Wray (2013) के “Success and truth in the realism/anti-realism debate” के बारे में इन दावों का मूल्यांकन करें:\nI. Realists अक्सर Pessimistic Meta-Induction (PMI) से बचने के लिए wholesale realism से हटकर selective realism (कि केवल novel predictions देने वाले working posits ही सच हैं) पर आ जाते हैं।\nII. Wray (2013) तर्क देते हैं कि विज्ञान के इतिहास में genuine novel predictions भी कई बार ऐसे theoretical posits से निकलीं जो आज non-referring साबित हो चुके हैं (जैसे Carnot के काम में caloric मान्यताएँ)।\nIII. Wray (2013) निष्कर्ष निकालते हैं कि एक बार हम novel predictions को अलग कर लें, तो predictive success literal truth की अचूक गारंटी बन जाती है।\nइनमें से कौन-से कथन सही हैं?',
        options: [
          'I only',
          'II and III only',
          'I and II only',
          'I, II, and III',
        ],
        optionsHi: [
          'केवल I',
          'केवल II और III',
          'केवल I और II',
          'I, II और III सभी',
        ],
        correctIndex: 2,
        correctExplanation:
          '**I is true** (`selective / structural realism emerged specifically as a response to PMI`). **II is true** (`Wray 2013 documents how non-referring posits drove novel predictions, challenging selective realism’s retrospective hindsight`). **III is false**: Wray concludes the opposite—predictive and explanatory success reflect *sufficient accuracy/adequacy for practical tasks*, NOT guaranteed truth of unobservables.',
        teachingTakeaway:
          'Wray (2013) targets realism’s strongest fallback—**novel predictive success + selective realism**—showing non-referring posits still drove novel successes.',
        explanationHi:
          'कथन I और II सही हैं: selective realism PMI से बचने की रणनीति है, और Wray (2013) इतिहास से दिखाते हैं कि caloric जैसे गैर-मौजूद posits के सहारे भी novel predictions निकली थीं। कथन III गलत है क्योंकि Wray का पूरा तर्क यही है कि novel सफलता भी literal truth की गारंटी नहीं देती।',
        distractorAnalysis: {
          0: {
            trapName: 'Incomplete Historical Audit',
            whyTempting: 'I accurately summarizes the PMI backdrop.',
            refutation: 'Leaving out II misses Wray’s signature empirical counterargument against selective realism.',
          },
          1: {
            trapName: 'Conclusion Reversal Trap',
            whyTempting: 'Selective realists *wish* III were true.',
            refutation: 'Wray (2013) explicitly argues *against* III.',
          },
          3: {
            trapName: 'All-True Trap',
            whyTempting: 'Reads like a clean three-step realist progression.',
            refutation: 'III directly contradicts Wray’s antirealist conclusion.',
          },
        },
      },
      {
        id: 'u4_m5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Comparing Structural Realism, Surrealism & Antirealism',
        sourceAnchor: 'Wray (2013); Worrall (1982); Park (2020); Musgrave (2012)',
        stem: 'Which pairing accurately matches a prominent move in the wider realism/antirealism debate (spanning Unit 4’s Essential and Suggested Readings) with its defining philosophical claim?',
        stemHi: 'Unit 4 की बड़ी realism/antirealism बहस (Essential और Suggested Readings सहित) में कौन-सी जोड़ी किसी प्रमुख दार्शनिक कदम को उसके सटीक दावे से मिलाती है?',
        options: [
          'John Worrall (1982) — *Structural Realism*: past revolutions discard mathematical equations while preserving unobservable substance natures like the luminiferous ether.',
          'Alan Musgrave (2012) — *Constructive Empiricism*: IBE is completely invalid even in everyday reasoning about observable objects.',
          'Seungbae Park (2020) — *Anti-Realist Defense*: surrealism successfully refutes scientific realism by proving theoretical entities are mere illusions.',
          'Wray (2013) vs. Worrall (1982) — While Worrall salvages mathematical structure across theory change (`e.g., Fresnel to Maxwell`), Wray argues historical success indicates only domain-adequate accuracy rather than guaranteed truth about reality.',
        ],
        optionsHi: [
          'John Worrall (1982) — Structural Realism: पुरानी क्रांतियाँ गणितीय समीकरणों को फेंक देती हैं जबकि luminiferous ether जैसे unobservable पदार्थों के स्वभाव को बचाए रखती हैं।',
          'Alan Musgrave (2012) — Constructive Empiricism: IBE दिखने वाली आम चीजों के बारे में रोजमर्रा के तर्क में भी पूरी तरह अमान्य है।',
          'Seungbae Park (2020) — Anti-Realist Defense: surrealism यह साबित करके scientific realism को खारिज करता है कि theoretical entities सिर्फ भ्रम हैं।',
          'Wray (2013) बनाम Worrall (1982) — जहाँ Worrall सिद्धांत बदलने पर भी गणितीय structure (जैसे Fresnel से Maxwell) को बचाते हैं, वहीं Wray तर्क देते हैं कि ऐतिहासिक सफलता वास्तविकता की पक्की सच्चाई के बजाय केवल domain-adequate accuracy दिखाती है।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**D is exact**: Worrall (1982) launched **Epistemic Structural Realism** (`Fresnel’s wave equations survive inside Maxwell’s electromagnetism even though elastic-solid ether vanished`), whereas Wray (2013) contends that historical success tracks pragmatic/empirical accuracy rather than warranting realist truth-claims.',
        teachingTakeaway:
          'Master the Unit 4 map: **van Fraassen** (`empirical adequacy`), **Stanford** (`predictive similarity`), **Worrall** (`structural realism`), **Wray** (`success ≠ truth`), **Musgrave/Boyd/Park** (`NMA & anti-surrealism defenses`).',
        explanationHi:
          'विकल्प D सटीक है: Worrall (1982) ने Epistemic Structural Realism के जरिए दिखाया कि ether खत्म होने पर भी Fresnel के समीकरण Maxwell में बच गए, जबकि Wray (2013) कहते हैं कि यह ऐतिहासिक सफलता सत्य की गारंटी नहीं बल्कि सीमित दायरे की कामचलाऊ सटीकता (adequacy) भर है। बाकी तीनों विकल्प जानबूझकर उलटे लिखे गए हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Structural Realism Inversion',
            whyTempting: 'Cites Worrall (1982) and Fresnel’s ether.',
            refutation: 'Worrall claims the *exact opposite*: **mathematical structure** is preserved, while **entity/substance nature** (`ether`) is discarded!',
          },
          1: {
            trapName: 'Author–Position Swap',
            whyTempting: 'Connects Musgrave to IBE.',
            refutation: 'Alan Musgrave (2012, *“The Ultimate Argument for Scientific Realism”*) is a staunch **scientific realist** defending NMA, not a constructive empiricist!',
          },
          2: {
            trapName: 'Surrealism Polarity Flip',
            whyTempting: 'References Park (2020) on surrealism.',
            refutation: 'Seungbae Park (2020) *critiques* surrealism (`“Critiques of axiological realism and surrealism”`) in defense of scientific realism, rather than endorsing surrealism.',
          },
        },
      },
    ],

    // =========================================================================
    // MATCHING COLUMNS (4 sets, 4-5 pairs per unit)
    // =========================================================================
    matchingColumns: [
      {
        id: 'u1_match',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1: Method, Demarcation & Paradigm Dynamics',
        instruction: 'Match each thinker or concept in Column A with its precise philosophical characterization in Column B.',
        instructionHi:
          'Column A के हर विचारक या सिद्धांत को Column B के उसके सटीक दार्शनिक विवरण से मिलाएँ।',
        columnAHeader: 'Thinker / Concept',
        columnBHeader: 'Core Thesis / Mechanism',
        pairs: [
          {
            id: 'u1_p1',
            left: 'Karl Popper — Corroboration',
            right: 'Backward-looking survival report after severe falsification tests (`non-inductive`)',
            rationale: 'Godfrey-Smith (2016) stresses that Popperian corroboration assigns zero inductive probability of future truth.',
            rationaleHi:
              'Popper के लिए Corroboration कड़े falsification tests में टिकने का पिछला रिकॉर्ड है; Godfrey-Smith (2016) जोर देते हैं कि इसमें कोई inductive probability नहीं जुड़ती।',
          },
          {
            id: 'u1_p2',
            left: 'Duhem–Quine Holism (`Godfrey-Smith 2016`)',
            right: 'Experiments test theory-plus-auxiliary bundles, blocking isolated refutation',
            rationale: 'By De Morgan’s Law, `¬(H ∧ A)` only tells us at least one premise failed, never guaranteeing `H` itself is false.',
            rationaleHi:
              'Duhem–Quine Holism (Godfrey-Smith 2016) दिखाता है कि प्रयोग हमेशा theory + auxiliaries के पूरे समूह को परखते हैं, इसलिए De Morgan’s Law से अकेला H झूठा साबित नहीं होता।',
          },
          {
            id: 'u1_p3',
            left: 'Thomas Kuhn — Exemplar (`Bird 2004`)',
            right: 'Concrete canonical problem-solutions training scientific perception and puzzle-solving',
            rationale: 'Bird (2004) highlights exemplars as Kuhn’s most original cognitive insight inside normal science.',
            rationaleHi:
              'Kuhn का Exemplar (Bird 2004) उन ठोस नमूना problem-solutions को कहते हैं जो normal science में वैज्ञानिक की नजर और कौशल गढ़ते हैं।',
          },
          {
            id: 'u1_p4',
            left: 'Kuhnian Incommensurability',
            right: 'Absence of a neutral common measure across rival paradigms (`semantic, perceptual, methodological`)',
            rationale: 'Means no algorithmic translation, yet permits rational comparison via shared epistemic values.',
            rationaleHi:
              'Kuhnian Incommensurability का मतलब विरोधी paradigms के बीच किसी neutral पैमाने का न होना है, हालांकि साझा epistemic values से तर्कसंगत तुलना संभव रहती है।',
          },
        ],
      },
      {
        id: 'u2_match',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Models & Critiques of Scientific Explanation',
        instruction: 'Match each theorist or objection in Column A with its signature thesis in Column B.',
        instructionHi:
          'Column A के हर सिद्धांतकार या objection को Column B के उसके मुख्य सिद्धांत से मिलाएँ।',
        columnAHeader: 'Theorist / Concept',
        columnBHeader: 'Explanatory Thesis / Diagnostic Role',
        pairs: [
          {
            id: 'u2_p1',
            left: 'Carl G. Hempel (1998) — D-N Model',
            right: 'Explanation as deductive subsumption under essential true universal laws + conditions',
            rationale: 'Requires deductive validity, essential law, empirical content, and literal truth of the explanans.',
            rationaleHi:
              'Carl G. Hempel (1998) का D-N Model explanation को सच्चे और अनिवार्य universal laws + initial conditions के तहत deductive subsumption मानता है।',
          },
          {
            id: 'u2_p2',
            left: 'Flagpole Shadow & Birth-Control Male (`Salmon`)',
            right: 'Counterexamples proving D-N sufficiency fails on asymmetry and causal irrelevance',
            rationale: 'Valid deductions from true laws fail to explain when causal direction or relevance is absent.',
            rationaleHi:
              'Flagpole shadow और birth-control लेने वाले पुरुष के उदाहरण (Salmon) दिखाते हैं कि D-N की सारी शर्तें पूरी होने पर भी asymmetry और causal irrelevance के कारण वह explanation नहीं बनता।',
          },
          {
            id: 'u2_p3',
            left: 'Wesley Salmon — Causal-Mechanical (`C-M`) Model',
            right: 'Causal processes transmitting marks/conserved quantities (`distinct from pseudo-processes`)',
            rationale: 'Separates real physical mark-carriers from moving shadows or spotlights.',
            rationaleHi:
              'Wesley Salmon का Causal-Mechanical (C-M) Model असली causal processes को mark या conserved quantity आगे ले जाने की ताकत से चलती परछाई (pseudo-process) से अलग करता है।',
          },
          {
            id: 'u2_p4',
            left: 'Alexander Reutlinger (2017) — Counterfactual Theory',
            right: 'Unifies causal interventionism and non-causal mathematical explanations (`e.g., Königsberg bridges`)',
            rationale: 'Extends *what-if-things-had-been-different* dependence beyond strictly physical mark-transfer.',
            rationaleHi:
              'Alexander Reutlinger (2017) की Counterfactual Theory causal interventionism और Königsberg bridges जैसे non-causal गणितीय explanations दोनों को एक ढाँचे में जोड़ती है।',
          },
          {
            id: 'u2_p5',
            left: 'Nancy Cartwright (1980) — Fundamental Laws',
            right: 'Possess wide explanatory power precisely because they are literally false (`ceteris paribus`)',
            rationale: 'Contrasts truthful narrow *phenomenological laws* with idealizing *fundamental laws*.',
            rationaleHi:
              'Nancy Cartwright (1980) दिखाती हैं कि fundamental laws में बड़ी explanatory ताकत इसलिए होती है क्योंकि वे ceteris paribus आदर्श पर टिके होने से literally false होते हैं।',
          },
        ],
      },
      {
        id: 'u3_match',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3: Metaphysics of Laws of Nature',
        instruction: 'Match each metaphysical position or puzzle in Column A with its defining feature in Column B.',
        instructionHi:
          'Column A की हर metaphysical स्थिति या पहेली को Column B के उसके मूल लक्षण से मिलाएँ।',
        columnAHeader: 'Position / Problem',
        columnBHeader: 'Metaphysical Claim',
        pairs: [
          {
            id: 'u3_p1',
            left: 'Humean Regularity Account',
            right: 'Reduces laws to extensional universal patterns `∀x(Fx → Gx)` (`or Best-System axioms`)',
            rationale: 'Treats laws as summaries of the mosaic rather than governing modal relations.',
            rationaleHi:
              'Humean Regularity Account प्राकृतिक नियमों को बाहरी शासन करने वाली ताकत नहीं, बल्कि extensional universal patterns ∀x(Fx → Gx) या Best-System axioms का सारांश मानता है।',
          },
          {
            id: 'u3_p2',
            left: 'Fred I. Dretske (1977) — Universals View',
            right: 'Laws are contingent singular relations between universal properties (`F-ness → G-ness`)',
            rationale: 'Explains opacity, counterfactuals, and confirmation where `∀x(Fx → Gx)` fails.',
            rationaleHi:
              'Fred I. Dretske (1977) laws को universal properties के बीच contingent singular relations (F-ness → G-ness) मानते हैं, जिससे opacity और counterfactuals समझ आते हैं।',
          },
          {
            id: 'u3_p3',
            left: 'Bas van Fraassen — Inference Problem',
            right: 'Challenges Dretske/Armstrong to explain why abstract `N(F, G)` entails `∀x(Fx → Gx)`',
            rationale: 'Exposes the logical gap between contingent second-order `N` and earthly regularities.',
            rationaleHi:
              'Bas van Fraassen की Inference Problem Dretske/Armstrong से पूछती है कि अमूर्त और contingent रिश्ता N(F, G) जमीन पर ∀x(Fx → Gx) को कैसे बाध्य करता है।',
          },
          {
            id: 'u3_p4',
            left: 'Alexander Bird (2005) — Dispositional Essentialism',
            right: 'Laws supervene with metaphysical necessity on essentially active potencies (`S → M`)',
            rationale: 'Eliminates external `N(F, G)` glue and rejects categorical quidditism.',
            rationaleHi:
              'Alexander Bird (2005) का Dispositional Essentialism मानता है कि laws सक्रिय potencies (S → M) से metaphysically necessarily निकलते हैं, जिससे बाहरी N(F, G) की जरूरत खत्म होती है।',
          },
        ],
      },
      {
        id: 'u4_match',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Contemporary Scientific Realism & Antirealism',
        instruction: 'Match each philosopher or argument in Column A with its core claim in Column B.',
        instructionHi:
          'Column A के हर दार्शनिक या तर्क को Column B के उसके मुख्य दावे से मिलाएँ।',
        columnAHeader: 'Philosopher / Argument',
        columnBHeader: 'Position in the Realism Debate',
        pairs: [
          {
            id: 'u4_p1',
            left: 'Bas van Fraassen (1998) — Constructive Empiricism',
            right: 'Science aims at empirical adequacy (`unaided observables`); stay agnostic on unobservables',
            rationale: 'Pairs literal semantics with Darwinian selection against the No-Miracles Argument.',
            rationaleHi:
              'Bas van Fraassen (1998) का Constructive Empiricism विज्ञान का लक्ष्य empirical adequacy (unaided observables) मानता है और unobservables पर agnostic रहते हुए Darwinian selection का सहारा लेता है।',
          },
          {
            id: 'u4_p2',
            left: 'Boyd (1983) / Musgrave (2012) — No-Miracles (`NMA`)',
            right: 'Only approximate truth (`via IBE`) non-miraculously explains science’s predictive success',
            rationale: 'Critiques van Fraassen’s Darwinian reply for failing to explain *individual* theory success.',
            rationaleHi:
              'Boyd (1983) और Musgrave (2012) का No-Miracles Argument (NMA) कहता है कि केवल approximate truth (IBE के जरिए) ही किसी एक सिद्धांत की लगातार सफलता को बिना चमत्कार समझा सकता है।',
          },
          {
            id: 'u4_p3',
            left: 'P. Kyle Stanford (2000) — Predictive Similarity',
            right: 'False theories succeed whenever their observable outputs mirror the true theory’s domain predictions',
            rationale: 'Gives antirealists an individual-level explanation of success without unobservable truth.',
            rationaleHi:
              'P. Kyle Stanford (2000) की Predictive Similarity बताती है कि गलत सिद्धांत भी तब सफल होते हैं जब tested दायरों में उनके observable नतीजे असली सिद्धांत से मेल खाएँ।',
          },
          {
            id: 'u4_p4',
            left: 'K. Brad Wray (2013) — Critique of Selective Realism',
            right: 'Historical novel predictions relied on non-referring posits; success tracks adequacy, not truth',
            rationale: 'Targets selective realists’ retrospective hindsight split of working vs. idle posits.',
            rationaleHi:
              'K. Brad Wray (2013) selective realism की आलोचना करते हैं कि इतिहास में non-referring posits ने भी novel predictions दीं, इसलिए सफलता truth नहीं बल्कि adequacy दर्शाती है।',
          },
          {
            id: 'u4_p5',
            left: 'John Worrall (1982) — Structural Realism',
            right: 'Mathematical structure (`e.g., Fresnel’s equations`) survives revolutions even when entities vanish',
            rationale: 'Middle path preserving structural continuity without full entity realism.',
            rationaleHi:
              'John Worrall (1982) का Structural Realism बीच का रास्ता लेता है कि entities बदलने पर भी गणितीय structure (जैसे Fresnel के समीकरण) क्रांतियों के पार बचा रहता है।',
          },
        ],
      },
    ],

    // =========================================================================
    // WRITTEN Q&As (8 items: 4 Short, 2 Medium, 2 Long)
    // =========================================================================
    writtenQAs: [
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain Karl Popper’s **demarcation criterion** and **corroboration**, and briefly note two challenges raised in **Peter Godfrey-Smith’s (2016)** assessment of Popper’s legacy.',
        questionHi:
          'Karl Popper के demarcation criterion और corroboration को समझाएँ, और Peter Godfrey-Smith (2016) के आकलन में Popper के सामने उठाई गई दो चुनौतियों का संक्षिप्त उल्लेख करें।',
        keyTermsToInclude: [
          'Falsifiability & Deductive Asymmetry (Modus Tollens)',
          'Corroboration ≠ Inductive Confirmation',
          'Duhem–Quine Holism (Auxiliary Hypotheses)',
          'Probabilistic Claims & Practical Reliance Gap',
        ],
        answerOutline: [
          'Define **falsifiability**: scientific claims expose themselves to deductive refutation (`∃x(Fx ∧ ¬Gx) ⊢ ¬∀x(Fx → Gx)`), bypassing Hume’s problem of induction.',
          'Clarify **corroboration**: backward-looking survival of severe tests without raising inductive probability.',
          'Summarize **Godfrey-Smith’s (2016)** two main critiques: *(a)* **Duhem–Quine holism** (`tests target hypothesis + auxiliaries together`) and *(b)* **anti-inductivism’s practical gap** (`unable to justify relying on corroborated science for future action or probabilistic laws`).',
        ],
        modelAnswer:
          'Karl Popper solves Hume’s problem of induction and the demarcation problem (`science vs. pseudoscience`) through **logical asymmetry**. No finite stack of positive observations can verify `∀x(Fx → Gx)`, yet a single accepted counter-instance `Fa ∧ ¬Ga` deductively refutes it via *modus tollens*. A theory is scientific only if it generates risky **potential falsifiers**. Theories surviving severe tests gain **corroboration**—strictly a backward-looking historical record of test endurance, conferring zero inductive probability (`unlike Bayesian confirmation`).\n\nIn *“Popper’s philosophy of science: Looking ahead”* (`2016, pp. 104–124`), **Peter Godfrey-Smith** honors Popper’s fallibilist ethos while identifying major structural vulnerabilities. First, **Duhem–Quine holism** shows that experiments test bundles of core theory plus auxiliary assumptions (`instruments, boundary conditions`), so negative data never pinpoint the core hypothesis alone—allowing *ad hoc* rescues that Popper’s anti-dogmatic rules struggle to police cleanly. Second, **probabilistic laws** cannot be strictly falsified by finite samples, and Popper’s total rejection of induction leaves him unable to explain why engineers and doctors rationally trust well-corroborated theories as reliable guides to the future.',
        simpleAnswerHi:
          'Popper Hume की induction समस्या और science बनाम pseudoscience की सीमा (demarcation) को logical asymmetry से हल करते हैं: कितने भी उदाहरण ∀x(Fx → Gx) को verify नहीं कर सकते, लेकिन एक ही counter-instance (Fa ∧ ¬Ga) उसे modus tollens से falsify कर सकता है। इसलिए वही सिद्धांत वैज्ञानिक है जो जोखिम भरी potential falsifiers रखे। कड़े टेस्ट झेल लेने पर सिद्धांत verify नहीं बल्कि corroborated होता है—यानी अतीत में टिकने का non-inductive रिकॉर्ड, जिससे भविष्य में सच होने की probability नहीं बढ़ती। Examiner खास देखेगा कि आप Godfrey-Smith (2016) की दोनों आलोचनाएँ साफ लिखें: (1) Duhem–Quine holism के कारण अकेला दावा नहीं बल्कि auxiliary assumptions का पूरा बंडल टेस्ट होता है, और (2) induction को पूरी तरह नकारने से Popper यह नहीं समझा पाते कि व्यावहारिक जीवन में हम corroborated सिद्धांत पर ही क्यों भरोसा करें।',
        examinerNote:
          'Award full marks for explicitly keeping **corroboration** non-inductive and citing both **holism** and **practical/probabilistic reliance** from Godfrey-Smith (2016).',
        sourceAnchor: 'Godfrey-Smith, P. (2016), “Popper’s philosophy of science: Looking ahead,” pp. 104–124',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Contrast **Popper’s falsificationist image of permanent revolution** with **Thomas Kuhn’s account of normal science and scientific revolutions**, drawing on **Alexander Bird (2004)** to evaluate whether Kuhnian incommensurability entails irrationalism.',
        questionHi:
          'Popper की लगातार क्रांति (permanent revolution) वाली falsificationist छवि की तुलना Thomas Kuhn के normal science और scientific revolutions के मॉडल से करें, और Alexander Bird (2004) की मदद से जाँचें कि क्या Kuhnian incommensurability से irrationalism पैदा होता है।',
        keyTermsToInclude: [
          'Disciplinary Matrix & Exemplars (Bird 2004)',
          'Normal Science as Puzzle-Solving vs. Popperian Refutation',
          'Anomalies, Crisis & Paradigm Shift',
          'Semantic, Perceptual & Methodological Incommensurability',
          'Shared Epistemic Values vs. Mob Psychology Charge',
        ],
        answerOutline: [
          'Contrast Popper’s normative model (*bold conjectures + immediate refutation*) with Kuhn’s historical model (*paradigm-governed normal science as puzzle-solving*).',
          'Unpack **Bird (2004)** on Kuhn’s two paradigm senses (*disciplinary matrix* vs. cognitive *exemplars*) and explain why normal-science “dogmatism” is epistemically productive for detecting deep **anomalies**.',
          'Analyze **scientific revolutions** and **incommensurability** (`semantic, perceptual/theory-laden, methodological`), distinguishing evolutionary problem-solving progress from teleological Truth.',
          'Rebut the **Lakatosian “mob psychology” / irrationalism charge** via Bird’s (2004) emphasis on **shared epistemic values** (`accuracy, consistency, scope, simplicity, fruitfulness`).',
        ],
        modelAnswer:
          'The clash between Karl Popper and Thomas Kuhn defines twentieth-century philosophy of science. For Popper (`Godfrey-Smith 2016`), science demands **permanent critical revolution**: scientists propose high-risk conjectures and discard them once decisive refutations strike. For Kuhn (`1962`), as analyzed in **Alexander Bird’s (2004)** *“Kuhn and philosophy of science in the twentieth century”* (`pp. 61–74`), mature science instead spends most of its history inside **normal science**—disciplined **puzzle-solving** anchored by an authoritative **paradigm**.\n\n**1. Paradigms, Exemplars & Productive Commitment:** Bird (2004) clarifies that a Kuhnian paradigm encompasses both a **disciplinary matrix** (`shared laws, metaphysical models, values`) and **exemplars**—concrete textbook and laboratory problem-solutions that train scientists’ perceptual pattern-recognition. Crucially, normal scientists do *not* treat every mismatch between theory and data as a falsification of the paradigm; they treat it as a challenge to their own analytical skill (`blame apparatus or approximations first`). Far from anti-scientific laziness, Kuhn shows this dogmatic patience is **epistemically indispensable**: only decades of high-precision normal science uncover the stubborn, irreducible **anomalies** (`like Mercury’s perihelion`) that eventually provoke **crisis** and **scientific revolution**.\n\n**2. Incommensurability & Reconfigured Progress:** When a crisis resolves through a revolutionary paradigm shift (`e.g., phlogiston to oxygen; Newton to Einstein`), rival frameworks exhibit **incommensurability** across three dimensions: *(a)* **methodological** disagreements over admissible problems and explanation standards, *(b)* **perceptual** shifts (`theory-ladenness of observation`), and *(c)* **semantic** shifts in foundational terms like *mass* or *element*. Consequently, Kuhn rejects cumulative linear convergence toward one absolute metaphysical Truth, reconfiguring progress in Darwinian terms: evolutionary growth in **puzzle-solving specialization** (*progress from*, not *toward*).\n\n**3. Rationality Beyond Algorithms (`Bird 2004`):** Critics like Imre Lakatos charged that if paradigms lack a neutral common language, revolutions collapse into “mob psychology.” Bird (2004) demonstrates why this is a caricature. **Incommensurability means the absence of a mechanical neutral translation algorithm, NOT total incomparability.** Scientists across rival paradigms share concrete empirical problems and five enduring **epistemic values** (`accuracy, internal/external consistency, breadth of scope, simplicity, and fruitfulness`). While different scientists weigh simplicity against scope differently during a crisis, paradigm choice remains rationally constrained—explaining how Kuhn’s historicism paradoxically paved the way for naturalized cognitive philosophy of science rather than radical relativism.',
        simpleAnswerHi:
          'Popper विज्ञान को bold conjectures और तुरंत refutation की लगातार क्रांति के रूप में देखते हैं, जबकि Kuhn इतिहास से दिखाते हैं कि विज्ञान ज्यादातर समय एक स्थिर paradigm के भीतर normal science (puzzle-solving) करता है और केवल गहरे crisis में क्रांति होती है। Alexander Bird (2004) के आधार पर Kuhn के paradigm के दोनों अर्थ समझाएँ—disciplinary matrix और सबसे खास cognitive exemplars—और दिखाएँ कि हर anomaly पर paradigm न छोड़ना अंधभक्ति नहीं बल्कि गहरी खामियाँ खोजने के लिए instrumentally rational है। क्रांतियों के समय अर्थ, अवलोकन (theory-ladenness) और मानदंड बदलने से incommensurability आती है, पर इसका मतलब ’तुलना असंभव’ (incomparability) या Lakatos वाला ’mob psychology’ नहीं है। Bird के हवाले से निष्कर्ष दें कि accuracy, consistency, scope, simplicity और fruitfulness जैसे साझा epistemic values के कारण paradigm चुनाव पूरी तरह तर्कसंगत और विवेकपूर्ण बना रहता है।',
        examinerNote:
          'Strong answers avoid caricaturing Kuhn as a relativist: emphasize **exemplars (`Bird 2004`)**, why normal-science commitment is **instrumentally rational**, and **epistemic values** preserving comparative rationality.',
        sourceAnchor: 'Bird, A. (2004), pp. 61–74; Godfrey-Smith, P. (2016), pp. 104–124',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'State the four adequacy conditions of **Carl Hempel’s (1998) Deductive–Nomological (`D-N`) model** and show how **Wesley Salmon’s** asymmetry and irrelevance counterexamples undermine it.',
        questionHi:
          'Carl Hempel (1998) के Deductive–Nomological (D-N) model की चार adequacy conditions बताएँ और दिखाएँ कि Wesley Salmon के asymmetry और irrelevance counterexamples इसे कैसे कमजोर करते हैं।',
        keyTermsToInclude: [
          'Explanans (Universal Laws + Initial Conditions) ⊢ Explanandum',
          'Four Adequacy Rules (Validity, Essential Law, Empirical Content, Truth)',
          'Explanatory Asymmetry (Flagpole / Barometer)',
          'Explanatory Irrelevance (Birth-Control Male / Hexed Salt)',
        ],
        answerOutline: [
          'Present the D-N schema (`L₁…Lᵣ, C₁…Cₖ ⊢ E`) and Hempel’s four conditions (`deductive validity, essential universal law, empirical content, true explanans`).',
          'Show the **Asymmetry counterexample** (`shadow length deduces flagpole height via light laws yet fails to explain it`, refuting Hempel’s explanation–prediction symmetry).',
          'Show the **Irrelevance counterexample** (`biological male taking birth-control pills or hexed dissolving salt`), proving D-N rules are **insufficient** without **causal relevance** (`Salmon`).',
        ],
        modelAnswer:
          'In *“The deductive–nomological model of scientific explanation”* (`1998, pp. 337–346`), **Carl Hempel** analyzes explanation as a sound deductive argument (`Explanans ⊢ Explanandum`) satisfying four adequacy conditions: **(1)** the *explanandum* `E` follows deductively from the *explanans*; **(2)** the *explanans* contains at least one **universal law** *essentially* needed for the derivation; **(3)** the *explanans* has **empirical content**; and **(4)** every sentence in the *explanans* is **true**. On this view, explanation and prediction share identical logical symmetry.\n\n**Wesley Salmon** (*“Scientific Explanation,” pp. 7–41*) demolishes the sufficiency of Hempel’s D-N conditions through two decisive counterexample families:\n1. **Explanatory Asymmetry:** Given solar elevation and optical laws of rectilinear propagation, a flagpole’s height deductively yields its shadow’s length—and *equally* the shadow’s length deductively yields the flagpole’s height! Both pass all four D-N rules, yet only the pole explains the shadow, breaking Hempel’s symmetry thesis.\n2. **Explanatory Irrelevance:** From the true universal law “No biological male taking birth-control pills becomes pregnant” and “John is male and took pills,” John’s non-pregnancy follows with 100% D-N validity—yet the pills are causally irrelevant! Genuine explanation requires tracking **causal/mechanistic relevance**, not mere deductive subsumption.',
        simpleAnswerHi:
          'Hempel (1998) के D-N model (L₁…Lᵣ, C₁…Cₖ ⊢ E) में किसी अच्छे explanation की चार शर्तें हैं: (1) explanandum E, explanans से deductively निकले, (2) explanans में कम से कम एक universal law का अनिवार्य (essential) उपयोग हो, (3) explanans में empirical content हो, और (4) explanans के वाक्य वास्तव में सच हों। Wesley Salmon दो मशहूर उदाहरणों से दिखाते हैं कि ये चारों शर्तें पर्याप्त (sufficient) नहीं हैं। पहला, asymmetry: प्रकाश के नियम और परछाई से खंभे की ऊँचाई deduct तो हो जाती है, पर परछाई ऊँचाई को explain नहीं करती (ऊँचाई परछाई को करती है)। दूसरा, irrelevance: ’birth control pills लेने वाला पुरुष गर्भवती नहीं होता’ नियम और John के गोली लेने से उसका गर्भवती न होना validly deduct होता है, पर गोली का इससे कोई causal रिश्ता नहीं है।',
        examinerNote:
          'Ensure all **four** Hempelian conditions are listed accurately and both **asymmetry** and **irrelevance** are explicitly linked to **insufficiency** of D-N.',
        sourceAnchor: 'Hempel, C. G. (1998), pp. 337–346; Salmon, W., pp. 7–41',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate the trajectory of **scientific explanation** across Unit 2—from **Hempel’s (1998) D-N covering-law model** through **Salmon’s causal-mechanical critique**, **Reutlinger’s (2017) survey of causal and non-causal explanations**, to **Nancy Cartwright’s (1980) thesis that “The truth can’t explain much.”** Can any unified theory survive Cartwright’s critique?',
        questionHi:
          'Unit 2 में scientific explanation की पूरी यात्रा का आलोचनात्मक मूल्यांकन करें—Hempel (1998) के D-N covering-law model से Salmon की causal-mechanical आलोचना, Reutlinger (2017) के causal व non-causal explanations के सर्वे, और Nancy Cartwright (1980) के “The truth can’t explain much” तक। क्या कोई unified theory Cartwright की आलोचना से बच सकती है?',
        keyTermsToInclude: [
          'D-N & I-S Covering-Law Models (Symmetry & High Probability)',
          'Asymmetry, Irrelevance & Paresis Counterexamples (Salmon)',
          'Causal Processes (Mark Transmission) vs. Pseudo-Processes',
          'Interventionism, Absences & Non-Causal Explanations (Reutlinger 2017 CTE)',
          'Phenomenological vs. Fundamental Laws & Ceteris Paribus Lies (Cartwright 1980)',
          'Causal Capacities & Counterfactual Dependence Synthesis',
        ],
        answerOutline: [
          '**Introduction**: Outline Unit 2’s dialectical arc—how logical empiricism’s law-subsumption ideal fractured under causal asymmetry, non-causal mathematical structure, and Cartwright’s facticity dilemma.',
          '**Part 1 — Hempel (1998) & Salmon’s Causal Turn**: Reconstruct D-N (`4 rules`) and I-S (`maximal specificity`), then trace Salmon’s knockouts (`flagpole asymmetry, birth-control/hexed-salt irrelevance, low-probability paresis`) driving his transition from Statistical Relevance (`S-R`) to the ontic **Causal-Mechanical (`C-M`)** model (`mark-transmitting processes vs. pseudo-processes`).',
          '**Part 2 — Reutlinger (2017): Beyond Causation?**: Diagnose C-M’s limits (`omissions/absences, macro-laws`) alongside modern **interventionism**, then unpack Reutlinger’s defense of **non-causal explanations** (`Euler’s Königsberg bridges, equilibrium/renormalization`) unified under a **Counterfactual Theory of Explanation (`CTE`)**.',
          '**Part 3 — Cartwright (1980): The Truth Can’t Explain Much**: Present Cartwright’s deeper attack on *all* law-based models (`facticity vs. explanatory power`: true narrow phenomenological laws vs. literally false *ceteris paribus* fundamental laws), and evaluate the **vector-addition** defense vs. Cartwright’s **causal capacities** rejoinder.',
          '**Conclusion**: Synthesize a pluralist yet coherent verdict—explanation tracks **modal/counterfactual dependence** (`Reutlinger`) grounded in **real interacting causal capacities and structural constraints** (`Salmon/Cartwright`) rather than Hempelian true universal regularities.',
        ],
        modelAnswer:
          '**1. Introduction: The Rise and Crisis of Law-Based Explanation:** Unit 2 of DSE 61 charts one of philosophy of science’s richest transformations: the collapse of **Carl Hempel’s Deductive–Nomological (`D-N`) covering-law ideal** under the dual pressures of **causal directionality (`Salmon, Reutlinger`)** and **idealized scientific modeling (`Cartwright`)**. Rather than a single linear replacement, the debate reveals that explanatory success requires distinguishing bare logical deduction from physical causation, structural-mathematical dependence, and idealized causal capacities.\n\n**2. Hempel’s Covering-Law Model (1998) and Salmon’s Demolition:** Hempel (`1998, pp. 337–346`) sought an objective, non-psychological logic of science: explaining event `E` means deducing `E` from true antecedent conditions `C₁…Cₖ` plus at least one *essentially used* universal law `L₁…Lᵣ` (`D-N`), or conferring high inductive probability under statistical laws (`Inductive–Statistical, I-S`). Crucially, D-N entailed **explanation–prediction symmetry** and demanded strict **factual truth** in the *explanans*.\n\n**Wesley Salmon** (*“Scientific Explanation,” pp. 7–41*) dismantled both D-N and I-S across three fronts:\n- *Asymmetry:* Deductive subsumption runs symmetrically (`flagpole height ↔ shadow length` via light laws), whereas explanation runs strictly asymmetrically (`pole → shadow`).\n- *Irrelevance:* Deductively valid arguments (`male taking birth-control pills → non-pregnancy`; `hexed salt dissolving in water`) pass all D-N checks with causally idle premises.\n- *Low-Probability Explanations (`I-S` failure):* Untreated syphilis causes paresis in only ~25% of cases; we genuinely *explain* paresis by prior syphilis despite its low statistical probability (`refuting Hempel’s high-probability rule`).\n\nMoving beyond pure Statistical Relevance (`S-R`), Salmon developed the **Causal-Mechanical (`C-M`) model**: explaining an event means locating it within physical **causal processes** (`continuous trajectories capable of transmitting marks or conserved quantities like momentum`) and **causal interactions**, cleanly disqualifying **pseudo-processes** like moving shadows.\n\n**3. Reutlinger (2017): Causal Interventionism & Explanation Beyond Causation:** While Salmon’s C-M model restored physical asymmetry, **Alexander Reutlinger (`2017`)** exposes its limits: C-M struggles with **absences/omissions** (`“The plant died because nobody watered it”` transmits zero conserved physical energy!) and macro-level special sciences. Contemporary **interventionist theories (`Woodward`)** repair this by defining causal explanation via ideal interventions (`changing flagpole height alters shadow length, not vice versa`).\n\nYet Reutlinger’s decisive contribution asks whether *every* explanation is causal. Genuine scientific cases—such as **Euler’s graph-theoretic proof** explaining why no path crosses Königsberg’s seven bridges once (`due to odd-degree vertex topology, regardless of stone forces`), **Hardy–Weinberg equilibrium**, or **renormalization-group proofs**—explain *non-causally* via mathematical or structural necessity. Rather than retreating to Hempel or splitting explanation hopelessly, Reutlinger defends a **monistic Counterfactual Theory of Explanation (`CTE`)**: *both* causal and non-causal explanations work by showing how the *explanandum* counterfactually depends on initial/structural conditions (`answering what-if-things-had-been-different questions`).\n\n**4. Cartwright’s Deeper Assault (`1980`): “The Truth Can’t Explain Much”:** Even if Salmon and Reutlinger fix Hempel’s asymmetry trap, **Nancy Cartwright (`1980, pp. 159–163`)** strikes at the very heart of law-based explanation—Hempel’s **truth condition**. Cartwright reveals an inverse trade-off between **descriptive truth** and **explanatory power**:\n- **Phenomenological laws** (`messy, local empirical generalizations`) accurately describe real laboratory behavior yet explain very little across domains.\n- **Fundamental theoretical laws** (`Newton’s gravitation, Coulomb’s law`) possess sweeping explanatory power *precisely because they are literally false*! Because real physical bodies virtually always experience overlapping causes (`gravity + air drag + electromagnetic fields`), Newton’s isolated `F = Gm₁m₂/r²` describes what happens only *ceteris paribus* in an uninstantiated vacuum.\n\nWhen realists object that component force laws stay true under **vector addition (`F_net = F_g + F_e`)**, Cartwright replies sharply: invisible separate component forces aren’t Humean observable regularities at all—either vector decomposition is a mathematical tool or it presupposes **real causal capacities** (`powers tending to act even when masked`), still destroying the covering-law view of laws as literally true universal regularities.\n\n**5. Verdict:** No unreconstructed Hempelian model survives Unit 2. Yet Reutlinger’s **counterfactual framework (`CTE`)** and Cartwright’s **causal capacities** actually harmonize remarkably well: fundamental equations do not state literally true *universal event regularities* (`Hempel’s fatal premise`), they encode **isolated causal capacities and structural counterfactual dependencies** (`Cartwright + Reutlinger`) that combine inside concrete models to generate asymmetric physical (`Salmon`) and structural explanations.',
        simpleAnswerHi:
          'इस 20-mark जवाब में Unit 2 की चारों अनिवार्य readings को एक तार्किक विकास-क्रम में जोड़ें। शुरुआत Hempel (1998) के D-N (चार शर्तें) और I-S model से करें, फिर दिखाएँ कि कैसे Salmon के asymmetry/irrelevance उदाहरणों ने इसे तोड़ा और mark-transmission वाले Causal-Mechanical (C-M) model की राह खोली। इसके बाद Reutlinger (2017) को लाएँ: वे C-M model की सीमाएँ (जैसे omissions/absences) और Königsberg bridges जैसे गणितीय non-causal explanations दिखाते हैं, और सबको counterfactual dependence (CTE) के एक छत के नीचे जोड़ते हैं। फिर Nancy Cartwright (1980) का गहरा वार रखें: phenomenological laws सच होते हैं पर कम समझाते हैं, जबकि fundamental laws बड़ा क्षेत्र समझाते हैं पर ceteris paribus आदर्श के कारण literally false होते हैं। अंत में संतुलित निष्कर्ष दें कि literal true covering laws वाला Hempel का सपना तो टूट गया, पर Reutlinger की counterfactual dependence और Cartwright की capacities/models को मिलाकर एक समझदार ढाँचा बचाया जा सकता है।',
        examinerNote:
          '20-mark excellence requires integrating **all four Essential Readings** seamlessly (`Hempel 1998`, `Salmon`, `Reutlinger 2017`, `Cartwright 1980`) and explicitly resolving whether Cartwright’s critique destroys *all* unified theories or specifically *covering-law regularity* theories.',
        sourceAnchor: 'Full Unit 2 Synthesis: Hempel (1998), Salmon, Reutlinger (2017), Cartwright (1980)',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'How does **Fred I. Dretske (1977)** distinguish a **law of nature** from a mere **universal regularity** `∀x(Fx → Gx)` using **opacity (`intensionality`)**, **counterfactuals**, and **confirmation**?',
        questionHi:
          'Fred I. Dretske (1977) opacity (intensionality), counterfactuals और confirmation का उपयोग करके किसी law of nature को साधारण universal regularity ∀x(Fx → Gx) से कैसे अलग करते हैं?',
        keyTermsToInclude: [
          'Accidental vs. Nomic (Gold vs. Uranium Spheres)',
          'Referential Opacity / Predicate Substitution Failure',
          'Counterfactual Support & Inductive Projection',
          'Second-Order Relation Between Universals (F-ness → G-ness)',
        ],
        answerOutline: [
          'Introduce the regularity equation `law = ∀x(Fx → Gx)` and Dretske’s gold-sphere vs. uranium-sphere diagnostic.',
          'Explain **three failures of `∀x(Fx → Gx)`**: *(1)* lacks **counterfactual** support; *(2)* single observations **confirm** laws (`unlike accidental uniformities`); *(3)* **extensional opacity** (`swapping co-extensive predicates preserves ∀x truth yet breaks lawhood`).',
          'State Dretske’s solution: laws are singular relations between **universal properties (`F-ness → G-ness`)**.',
        ],
        modelAnswer:
          'In *“Laws of nature”* (`1977, pp. 248–268`), **Fred I. Dretske** refutes the Humean regularity thesis that laws are simply true universal generalizations `∀x(Fx → Gx)`. Both “All solid gold spheres are under a mile wide” and “All solid uranium-235 spheres are under a mile wide” may be universally true, yet only the uranium claim is a genuine law.\n\nDretske isolates three decisive marks proving laws cannot equal `∀x(Fx → Gx)`:\n1. **Counterfactuals:** Laws sustain counterfactuals (“If this copper wire were heated, it would expand”), whereas accidental patterns (“All coins in my pocket are silver”) fail (“If this penny were in my pocket, it would be silver”).\n2. **Confirmation & Projection:** Observing positive instances (`Fa ∧ Ga`) confirms a nomic hypothesis and licenses projecting `G` onto unobserved `F`s, whereas finding five silver coins in a pocket gives zero inductive grounds for the sixth.\n3. **Extensional Opacity (`Intensionality`):** In extensional logic, replacing `F` with a co-extensive predicate `H` (`∀x(Fx ↔ Hx)`) always preserves the truth of `∀x(Fx → Gx)`. Yet replacing `F` with `H` inside a *law* statement can turn a true law into an accidental falsehood!\n\nDretske concludes that laws operate one ontological level higher: not `∀x(Fx → Gx)` over particulars, but a singular nomic relation directly connecting **universal properties (`F-ness → G-ness`)**.',
        simpleAnswerHi:
          'Dretske (1977) Humean regularity विचार (कि law बस ∀x(Fx → Gx) है) को सोने बनाम uranium-235 के एक मील वाले गोले के उदाहरण से चुनौती देते हैं—दोनों सच हो सकते हैं, पर सिर्फ uranium वाला कथन असली law है। वे ∀x(Fx → Gx) की तीन निर्णायक कमजोरियाँ दिखाते हैं: (1) असली laws counterfactuals (’अगर यह टुकड़ा uranium होता तो...’) को सहारा देते हैं जबकि संयोग नहीं, (2) law के मामले में कुछ उदाहरण बाकी उदाहरणों की पुष्टि (confirmation) करते हैं, और (3) सबसे तीखा तर्क है extensional opacity—∀x(Fx → Gx) में co-extensive predicate बदलने से सच नहीं बदलता, पर law के वाक्य में बदल सकता है। इसलिए Dretske निष्कर्ष निकालते हैं कि laws वस्तुओं के बजाय universal properties के बीच का एक singular रिश्ता (F-ness → G-ness) हैं।',
        examinerNote:
          'Make sure **extensional opacity (`predicate substitution`)** is clearly contrasted with the extensionality of `∀x(Fx → Gx)`.',
        sourceAnchor: 'Dretske, F. I. (1977), “Laws of nature,” Philosophy of Science 44(2), pp. 248–268',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Compare **Dretske’s (1977) universals account** of laws with **Alexander Bird’s (2005) dispositionalist conception**, showing how Bird claims to solve **van Fraassen’s Inference Problem** and how Bird responds to **finks/antidotes** and **contingency** objections.',
        questionHi:
          'Laws पर Dretske (1977) के universals account की तुलना Alexander Bird (2005) के dispositionalist विचार से करें, और दिखाएँ कि Bird van Fraassen की Inference Problem को कैसे सुलझाने का दावा करते हैं तथा finks/antidotes और contingency आपत्तियों का क्या जवाब देते हैं।',
        keyTermsToInclude: [
          'Categoricalism (Quiddities) & Contingent N(F, G)',
          'Van Fraassen’s Inference & Identification Problems',
          'Dispositional Essentialism (Potencies: S → M)',
          'Metaphysical Necessity of Laws (Kripkean Defense)',
          'Finks, Antidotes & Fundamental-Level Refinement',
        ],
        answerOutline: [
          'Contrast **Dretske/Armstrong’s categoricalist model** (`passive properties linked contingently by F-ness → G-ness / N(F, G)`) with **Bird’s (2005) dispositional essentialism** (`properties are essentially active potencies`).',
          'Show how Bird dissolves van Fraassen’s **Inference & Identification Problems**: because `P` essentially yields `M` upon stimulus `S`, `∀x((Px ∧ Sx) → Mx)` follows with **metaphysical necessity** without external glue `N`.',
          'Evaluate Bird’s replies to **(a) finks and antidotes** (`fundamental micro-properties lack masks / ceteris paribus qualification`) and **(b) contingency intuition** (`Kripkean distinction between epistemic conceivability and metaphysical necessity`).',
        ],
        modelAnswer:
          'Both Fred Dretske (`1977`) and Alexander Bird (`2005`) reject Humean regularity accounts, yet they divide sharply over the metaphysical ground of natural laws. Under **Dretske (1977)**—parallel to David Armstrong (`1983`)—properties (`F-ness, G-ness`) are **categorical quiddities** lacking intrinsic causal powers; a law is an external, **contingent** second-order relation (`F-ness → G-ness` or `N(F, G)`) binding them together. Consequently, Dretske and Armstrong face **Bas van Fraassen’s twin challenges**: the *Identification Problem* (`what is this mysterious relation N?`) and the **Inference Problem** (`by what logical necessity does an abstract relation N(F, G) between universals force particular objects to obey ∀x(Fx → Gx)?`).\n\nIn *“The dispositionalist conception of laws”* (`2005, pp. 353–370`), **Alexander Bird** dissolves both problems by inverting property ontology. Rejecting categoricalism, Bird defends **Dispositional Essentialism**: fundamental natural properties (`charge, mass, spin`) are essentially **potencies** whose very identity consists in a modal stimulus–manifestation profile (`□(Px ∧ Sx → Mx)`). Laws of nature are no longer external decrees glued onto passive qualities; **laws supervene upon and flow necessarily from property essences**.\n\n**1. Solving the Inference Problem:** Because negative charge *just is* the power to repel like charges under appropriate electromagnetic conditions, once an object instantiates `P` and stimulus `S` occurs, manifestation `M` follows straight from modal logic and property identity (`□φ ⊢ φ`), yielding `∀x((Px ∧ Sx) → Mx)` with zero need for an extra `N(F, G)` link.\n\n**2. Bird’s Replies to Key Objections:**\n- *Finks and Antidotes:* Critics note that external interferers (`poison antidotes or electro-finks`) can stop a disposition from manifesting even when stimulated, breaking `□(Px ∧ Sx → Mx)`. Bird replies that finks/antidotes operate primarily at complex macro-levels; at the **fundamental physical level** (`or formulated ceteris paribus absent interferers`), potencies express direct essential laws.\n- *Apparent Contingency of Laws:* Critics object that we can conceive worlds where inverse-square gravitation fails. Following Kripke’s *a posteriori* necessity (`water = H₂O`), Bird argues we merely *epistemically* imagine a counterfeit `schm-mass` obeying a different equation—any world containing *genuine* mass or charge **metaphysically must** obey our fundamental laws.',
        simpleAnswerHi:
          'Dretske (1977) और Armstrong (1983) के अनुसार प्राकृतिक गुण निष्क्रिय categorical quiddities हैं और law उनके बीच बाहर से जुड़ा एक contingent रिश्ता N(F, G) है। यहाँ van Fraassen की Inference और Identification Problems फँसती हैं: यह रिश्ता N क्या है और वह जमीन पर ∀x(Fx → Gx) को logically कैसे लागू करता है? Alexander Bird (2005) इस बाहरी गोंद (N) को हटाकर मूल गुणों को ही सक्रिय dispositional potencies मानते हैं: गुण P की पहचान ही stimulus S पर manifestation M देना है, इसलिए □(Px ∧ Sx → Mx) सीधे बिना किसी गैप के ∀x((Px ∧ Sx) → Mx) पैदा करता है और laws metaphysically necessary बन जाते हैं। अंत में Bird के दोनों बचाव लिखें: finks और antidotes के लिए वे इसे मूल micro-properties (या ceteris paribus शर्तों) तक सीमित करते हैं, और contingency की आपत्ति (’हम अलग नियम सोच सकते हैं’) को Kripke की a posteriori necessity से काटते हैं कि कल्पना करना metaphysical possibility नहीं है।',
        examinerNote:
          'Highlight the pivotal modal divide: **Dretske/Armstrong = Contingent `N(F, G)`** vs. **Bird = Metaphysically Necessary Dispositional Laws**.',
        sourceAnchor: 'Bird, A. (2005), pp. 353–370; Dretske, F. I. (1977), pp. 248–268; Armstrong (1983)',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish **Bas van Fraassen’s (1998) Constructive Empiricism** from both **Scientific Realism** and **Logical Positivism**, clarifying the role of **empirical adequacy** and **unaided observability**.',
        questionHi:
          'Bas van Fraassen (1998) के Constructive Empiricism को Scientific Realism और Logical Positivism दोनों से अलग करके समझाएँ, और empirical adequacy तथा unaided observability की भूमिका स्पष्ट करें।',
        keyTermsToInclude: [
          'Literal Truth vs. Empirical Adequacy',
          'Literal Semantics (Contra Positivism)',
          'Unaided Human Senses (Observable/Unobservable Boundary)',
          'Belief vs. Pragmatic Acceptance',
        ],
        answerOutline: [
          'Contrast Scientific Realism (`aim = literal truth about unobservables + belief in truth`) with Constructive Empiricism (`aim = empirical adequacy + belief only in truth about observables`).',
          'Contrast Constructive Empiricism with Logical Positivism (`van Fraassen endorses literal truth-apt semantics for theoretical claims rather than reducing them to observation language`).',
          'Clarify **observability** as an epistemic boundary tied to **unaided human senses** (`modal capability, not merely actually observed`), justifying agnosticism about unobservables.',
        ],
        modelAnswer:
          'In *“Arguments concerning scientific realism”* (`1998, pp. 1064–1087`), **Bas van Fraassen** defines **Scientific Realism** as claiming that science aims to give a *literally true* story of what the world is like, and accepting a theory involves **believing it is true** (`including its unobservable posits like quarks`). **Constructive Empiricism** replaces literal truth with **empirical adequacy**: science aims to give theories that are empirically adequate (`true regarding all observable things and events`), and accepting a theory involves believing *only* that it is empirically adequate while committing pragmatically to its conceptual research program.\n\nCrucially, van Fraassen separates Constructive Empiricism sharply from **Logical Positivism**. Positivists split *observational* from *theoretical vocabulary* and denied literal meaning to unobservable assertions. Van Fraassen grants that *all* language is theory-laden and construes statements about electrons **literally** (`they are genuinely true or false`). His distinction is **epistemic/ontological**, based on **unaided human observation**: an entity is observable iff a human being could perceive it with unaided senses under suitable circumstances (`so astronauts viewing Jupiter’s moons count, whereas cloud-chamber tracks do not`). Hence Constructive Empiricism is **epistemically agnostic**, not semantically reductionist.',
        simpleAnswerHi:
          'Bas van Fraassen (1998) के अनुसार Scientific Realism मानता है कि विज्ञान का लक्ष्य unobservables सहित दुनिया की literally true तस्वीर देना है और सिद्धांत स्वीकारने का मतलब उसे सच मानना है। Constructive Empiricism इसकी जगह विज्ञान का लक्ष्य केवल empirical adequacy (दिखने वाली घटनाओं के बारे में सच) मानता है और unobservables के वजूद पर agnostic रहता है। दूसरी तरफ, यह Logical Positivism से भी अलग है क्योंकि van Fraassen literal semantics को मानते हैं—यानी quarks या electrons के बारे में बयान कोई बेमतलब shorthand नहीं बल्कि पूरी तरह सच-या-झूठ हो सकने वाले अर्थपूर्ण वाक्य हैं। यहाँ observability की सीमा हमारी unaided human senses (बिना मशीन की आँखों/इंद्रियों से देख पाने की क्षमता, जैसे बृहस्पति के चाँद अगर हम वहाँ जाएँ) से तय होती है।',
        examinerNote:
          'Ensure crystal separation of **literal semantics** (`shared with realists, contra positivists`) from **epistemic agnosticism** (`belief restricted to empirical adequacy`).',
        sourceAnchor: 'van Fraassen, B. (1998), “Arguments concerning scientific realism,” pp. 1064–1087',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically assess the contemporary **Scientific Realism vs. Antirealism** debate across **van Fraassen (1998)**, **P. Kyle Stanford (2000)**, and **K. Brad Wray (2013)**—evaluating whether the **No-Miracles Argument (`NMA`)** and **Selective / Structural Realism** (`Musgrave, Worrall`) successfully link explanatory and predictive success to **truth**.',
        questionHi:
          'van Fraassen (1998), P. Kyle Stanford (2000), और K. Brad Wray (2013) के जरिए समकालीन Scientific Realism बनाम Antirealism की बहस का आलोचनात्मक आकलन करें—और जाँचें कि क्या No-Miracles Argument (NMA) और Selective / Structural Realism (Musgrave, Worrall) predictive सफलता को सच (truth) से जोड़ने में कामयाब होते हैं।',
        keyTermsToInclude: [
          'No-Miracles Argument (NMA) & IBE (Boyd, Musgrave)',
          'Constructive Empiricism & Darwinian Selection Reply (van Fraassen 1998)',
          'Predictive Similarity & Unconceived Alternatives (Stanford 2000)',
          'Pessimistic Meta-Induction (PMI) & Novel Predictions (Wray 2013)',
          'Structural Realism (Worrall 1982), Selective Realism & Anti-Surrealism (Park 2020)',
        ],
        answerOutline: [
          '**Introduction**: Frame the core Unit 4 dilemma (`Truth vs. Empirical Adequacy`)—why realists invoke science’s dramatic predictive and explanatory success via `NMA`/`IBE`, and why antirealists dispute that inference.',
          '**Part 1 — Van Fraassen (1998) & The Darwinian Counter**: Present Constructive Empiricism (`empirical adequacy`) and van Fraassen’s Darwinian selection reply to `NMA`, then evaluate **Musgrave’s (2012) / Boyd’s (1983)** crucial counter (`selection explains why surviving theories succeed as a set, NOT why individual theory T succeeds tomorrow`).',
          '**Part 2 — Stanford (2000): Predictive Similarity**: Show how **Stanford** fills van Fraassen’s explanatory gap on the individual level—false theories (`caloric, Ptolemy, ether`) succeed whenever **predictively similar** to `T*` across tested domains, reinforced by the **Problem of Unconceived Alternatives**.',
          '**Part 3 — Wray (2013): Novel Predictions, PMI & Selective/Structural Retreats**: Trace realist surgical retreats (**Worrall 1982 Structural Realism**; **Selective Realism**) and **Wray’s (2013)** decisive historical audit showing *even novel predictions* emerged from false non-referring posits (`exposing retrospective hindsight bias`), alongside **Park’s (2020)** anti-surrealism pushback.',
          '**Synthesis & Verdict**: Conclude whether success tracks truth or bounded adequacy—weighing Structural Realism’s retention of mathematical relations against Stanford and Wray’s epistemic humility.',
        ],
        modelAnswer:
          '**1. Introduction: Does Scientific Success Prove Truth?** At the heart of contemporary philosophy of science stands a deceptively simple question: given the breathtaking accuracy of modern physics, chemistry, and medicine, must our best scientific theories be **approximately true** even about invisible entities (`Scientific Realism`), or merely **empirically adequate** (`Antirealism`)? Unit 4 of DSE 61 stages this confrontation through **Bas van Fraassen (`1998`)**, **P. Kyle Stanford (`2000`)**, and **K. Brad Wray (`2013`)**.\n\n**2. The No-Miracles Argument (`NMA`) & Van Fraassen’s Darwinian Reply (`1998`):** Realists (`Putnam, Boyd 1983, Musgrave 2012`) champion the **No-Miracles Argument (`NMA`)**: deploying **Inference to the Best Explanation (`IBE`)**, realists argue that if mature theories did not refer approximately truthfully to electrons, fields, and DNA, their sustained predictive triumphs would constitute an inexplicable cosmic miracle.\n\n**Bas van Fraassen (`1998, pp. 1064–1087`)** rejects IBE as an unwarranted metaphysical leap beyond **unaided observation**. Under **Constructive Empiricism**, science aims strictly at **empirical adequacy** (`truth about observables`), while remaining agnostic about unobservables (`despite reading theoretical sentences literally`). To neutralize NMA, van Fraassen proposes a **Darwinian selection analogy**: scientific theories inhabit a fierce competitive arena where empirically failing hypotheses are ruthlessly discarded. Just as mice survive cats without grasping metaphysics, surviving theories are successful simply because unsuccessful ones perished!\n\nYet realists like **Alan Musgrave (`2012`)** spot a sharp limitation: Darwinian selection explains a *group-level* statistical fact (`why our textbooks hold successful theories`), **not** the *individual* puzzle (`why THIS particular theory T keeps making accurate novel predictions tomorrow`)!\n\n**3. Stanford’s Antirealist Breakthrough (`2000`): Predictive Similarity:** **P. Kyle Stanford (`2000, pp. 266–284`)** repairs exactly this vulnerability in antirealism. A realist claims *only* approximate truth explains an individual theory `T`’s success. Stanford counters with **Predictive Similarity**: a false theory `T` achieves impressive predictive and experimental success whenever `T`’s observable implications match those of the true theory `T*` across tested domains—even when `T` and `T*` possess completely incompatible unobservable ontologies (`Ptolemaic epicycles vs. Keplerian ellipses; caloric fluid vs. kinetic heat; Newtonian force vs. curved spacetime`). Because history empirically confirms that non-referring theories matched successor predictions within bounded regimes—and because scientists repeatedly overlook radically distinct **unconceived alternatives**—predictive similarity offers a concrete, non-miraculous explanation of individual theory success without truth.\n\n**4. Wray’s Audit (`2013`): Novel Predictions, Structural & Selective Realism:** Realists (`Psillos, Kitcher`) retreat to **Selective Realism (`divide-et-impera`)**, conceding that *total* theories often failed (**Pessimistic Meta-Induction, `PMI`**) while insisting that at least the **essential working posits** driving **novel predictions** must be true. Meanwhile, **John Worrall (`1982`)** pioneers **Structural Realism**: what survives revolutions (`e.g., Fresnel’s optics into Maxwell’s electromagnetism`) is **mathematical structure**, not entity nature (`ether`).\n\nIn *“Success and truth in the realism/anti-realism debate”* (`2013, pp. 1719–1729`), **K. Brad Wray** subjects these realist rescues to historical scrutiny. First, Wray demonstrates that even realism’s gold standard—**genuine novel predictions**—was repeatedly generated by posits now discarded as non-referring (`e.g., Sadi Carnot’s foundational thermodynamics deriving directly from false caloric conservation`). Second, Wray exposes a **retrospective hindsight trap**: selective realists decide which parts of yesterday’s theory were “genuinely working” *only after* today’s physics tells them which terms survived—begging the question against future revolutions! Even **Seungbae Park’s (`2020`)** critique charging antirealism with “surrealism” (`acting *as if* unobservables existed while denying belief`) fails to defeat **epistemic modesty**, since antirealists treat empirical success as a pragmatic marker of **domain adequacy**, not as an *as-if* miracle.\n\n**5. Conclusion:** Across Unit 4, the naive No-Miracles inference from general success to literal unobservable truth collapses under van Fraassen’s agnosticism, Stanford’s predictive similarity, and Wray’s historical audit of novel predictions. While **Worrall’s Structural Realism** remains the strongest surviving realist contender—capturing genuine mathematical continuity across revolutions—Stanford and Wray establish that **explanatory and predictive success reliably warrant only empirical accuracy within tested regimes**, keeping full ontological truth an open philosophical frontier rather than an automatic deduction.',
        simpleAnswerHi:
          'इस 20-mark निबंध में बहस की हर अगली कड़ी (dialectical escalation) को साफ क्रम से जोड़ें। पहले Scientific Realism का No-Miracles Argument (IBE के जरिए कि बिना approximate truth के सफलता चमत्कार होगी) और van Fraassen (1998) का Constructive Empiricism व Darwinian selection वाला जवाब रखें। फिर Musgrave (2012) की आलोचना दिखाएँ कि Darwinian selection केवल बचे हुए समूह की बात करता है, किसी एक सिद्धांत की कामयाबी की नहीं—और यही गैप P. Kyle Stanford (2000) predictive similarity के विचार से भरते हैं कि गलत सिद्धांत भी tested दायरे में असली जैसे नतीजे दे सकते हैं। इसके बाद PMI के दबाव में realists के बचाव (Worrall 1982 का Structural Realism और selective realism) लाएँ, और K. Brad Wray (2013) की ऐतिहासिक जाँच दिखाएँ कि caloric जैसे गैर-मौजूद posits ने भी novel predictions दी थीं। निष्कर्ष में संतुलित फैसला दें कि wholesale realism तो कमजोर पड़ गया है, जबकि Structural Realism और antirealist empirical adequacy के बीच असली मुकाबला अब भी जिंदा है।',
        examinerNote:
          '20-mark distinction requires tracking the **dialectical escalation**: NMA → van Fraassen (`group selection`) → Musgrave’s gap → Stanford (`individual predictive similarity`) → Selective/Structural Realism → Wray (`novel-prediction counterexamples & hindsight trap`).',
        sourceAnchor: 'Full Unit 4 Synthesis: van Fraassen (1998), Stanford (2000), Wray (2013), Worrall (1982), Musgrave (2012), Park (2020)',
      },
    ],
  },
};

export default suite;
