import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem2_dse_11',
  code: 'DSE 11',
  semester: 2,
  title: 'Modality',
  guideWords: 'OPACITY — WORLDS — ESSENCE',
  orientation: {
    simpleOverview:
      'We constantly talk not only about what actually happens, but about what must be true, what might have happened, and what could never be otherwise. Saying I might miss the bus uses modality—the logic and metaphysics of possibility, necessity, and essence. Unit 1 starts with everyday modal words like must and can, showing how context shifts their meaning, and follows W. V. O. Quine’s famous suspicion that modal logic tangles up how we describe things with what things essentially are. Unit 2 enters the dazzling world of possible worlds, comparing Saul Kripke’s claim that names lock onto individuals across worlds with David Lewis’s bold belief that alternate worlds are physically real. Unit 3 unpacks essential versus accidental properties, and Unit 4 asks whether essence and natural powers can explain necessity without relying on possible worlds at all.',
    simpleOverviewHi:
      'हम रोज़ सिर्फ यह नहीं कहते कि अभी क्या हो रहा है, बल्कि यह भी कहते हैं कि क्या ज़रूर सच होना चाहिए (must), क्या हो सकता था (might), या क्या कभी बदल ही नहीं सकता। जब आप कहते हैं ’मेरी बस छूट सकती है’, तो आप Modality यानी Possibility, Necessity और Essence की दुनिया में कदम रखते हैं। Unit 1 रोज़मर्रा के modal words जैसे ’must’ और ’can’ से शुरू होता है कि context से इनका मतलब कैसे बदलता है, और फिर W. V. O. Quine का मशहूर शक सामने आता है कि modal logic चीज़ों के नाम और उनके असली स्वभाव को उलझा देती है। Unit 2 आपको Possible Worlds की दुनिया में ले जाती है, जहाँ Saul Kripke का दावा है कि नाम हर world में एक ही व्यक्ति से जुड़े रहते हैं, जबकि David Lewis मानते हैं कि बाकी worlds भी हमारे ही जैसे असली physical universes हैं। Unit 3 में हम Essential बनाम Accidental properties और Possible Objects की बहस समझते हैं, और Unit 4 में देखते हैं कि Kit Fine और Barbara Vetter बिना possible worlds का सहारा लिए सिर्फ Essence और real-world powers से necessity को कैसे समझाते हैं।',
    whatIsIt:
      '**Modality (`DU DSE 11 / CBCS PHIL 443 / PHIL 220`, 4 Credits)** investigates the logic, natural-language semantics, and metaphysics of **necessity (`□`), possibility (`◇`), counterfactuals, and essence**—moving from **Kai von Fintel (2005)** on linguistic modal bases and **W. V. O. Quine (1953)** on referential opacity and the three grades of modal involvement, through **Saul A. Kripke (1971)** on rigid designation and *a posteriori* necessity and **David Lewis (1971)** on counterpart theory, to **Teresa Robertson & Philip Atkins (2018)** on essential vs. accidental properties, **Takashi Yagisawa (2018)** on actualism vs. possibilism and the Barcan formulas, **Kit Fine (1994)** on putting essence ahead of modality, and **Barbara Vetter (2011)** on dispositional modality without possible worlds.',
    whyItMatters:
      'Think through four interlocking puzzles powering **DSE 11**: *(1)* Why does replacing `"9"` with `"the number of planets"` inside `"Necessarily, 9 > 7"` flip truth into falsity (**Quine 1953**), and how does **Kratzer–von Fintel (`2005`)** semantics explain why `"must"` works identically across detective guesses, legal duties, and physical laws? *(2)* Why does **Kripke (1971)** split *metaphysical necessity* sharply away from *a priori* knowledge (`proving Hesperus = Phosphorus is necessary yet discovered empirically`), whereas **David Lewis (1971)** bans literal trans-world identity in favor of **Counterpart Theory**? *(3)* How can philosophy distinguish genuine **essential properties (`origin, kind`)** from accidental traits (**Robertson & Atkins 2018**) without falling into Quine’s **mathematical cyclist paradox**, and do unactualized **possible objects (`Yagisawa 2018`)** belong in our ontology? *(4)* Why does **Kit Fine’s (1994) singleton `{Socrates}`** refute reducing essence to necessity, opening **Barbara Vetter’s (2011) dispositionalist frontier** of **modality without possible worlds**?',
    unitArc:
      '**Unit 1 (*Introduction*)** pairs **Kai von Fintel (2005)** (`epistemic, deontic, circumstantial modals; Modal Base + Ordering Source`) with **W. V. O. Quine (1953)** (`Three Grades of Modal Involvement`, *de dicto* vs. *de re*, referential opacity, and skepticism over Aristotelian essentialism). **Unit 2 (*Possible Worlds*)** contrasts **Saul A. Kripke (1971)** (`Rigid Designators`, *a posteriori* necessary identities, origin essentialism) with **David Lewis (1971)** (`Modal Realism`, non-transitive similarity **counterparts** resolving bodily vs. personal split cases). **Unit 3 (*Essential and Accidental Properties*)** maps modal vs. non-modal characterizations via **Teresa Robertson & Philip Atkins (2018)** alongside the ontology of *possibilia* and variable-domain **Barcan Formulas** via **Takashi Yagisawa (2018)**. **Unit 4 (*Essence and Modality*)** executes **Kit Fine’s (1994)** Neo-Aristotelian revolution reducing `□` to *Real Definition / Essence*, and surveys **Barbara Vetter’s (2011)** **Power/Potentiality** program grounding modality cleanly inside actual worldly dispositions.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Modal Flavors, Referential Opacity & Rigid Designation',
        competency:
          'Distinguish **Epistemic vs. Deontic vs. Circumstantial modals (`von Fintel 2005`)**, separate **Grades 1, 2, and 3 (`Quine 1953`)**, define **Rigid vs. Non-Rigid Designators (`Kripke 1971`)**, and contrast **Essential vs. Accidental properties (`Robertson & Atkins 2018`)**.',
        diagnosticCheck:
          'Why is `"the number of planets"` a **non-rigid designator** whereas `"9"` is a **rigid designator** across counterfactual worlds?',
      },
      {
        tier: 'Intermediate',
        focus: 'De Re Quantifying-In, Counterparts & Barcan Formulas',
        competency:
          'Explain why **3rd-Grade Modal Logic (`∃x □Fx`)** triggers **Quine’s referential opacity** without Essentialism, trace how **David Lewis (1971)** avoids trans-world identity paradoxes using similarity-weighted **counterpart relations**, and evaluate **Actualism vs. Possibilism (`Yagisawa 2018`)**.',
        diagnosticCheck:
          'In **David Lewis (1971)**, how can one person-body stage have **two distinct counterparts** (`personal` vs. `bodily`) inside the same counterfactual world without violating `x = x`?',
      },
      {
        tier: 'Advanced',
        focus: 'Finean Neo-Essentialism & Dispositional Modality',
        competency:
          'Reconstruct **Kit Fine’s (1994)** refutation of modal essence (`Socrates ∈ {Socrates}`, `2 + 2 = 4`, `Eiffel Tower`) and compare **Borghini–Williams, Jacobs, and Vetter (2011)** on grounding `◇P` inside real worldly **dispositions / potentialities** without possible worlds.',
        diagnosticCheck:
          'Why does **Kit Fine (1994)** insist that being a member of `{Socrates}` is *necessary* for Socrates yet **not part of Socrates’s essence**?',
      },
      {
        tier: 'Expert',
        focus: 'Metaphysical vs. Epistemic Splits & Modal Logic Traps',
        competency:
          'Avoid classic graduate traps: **Quine does NOT deny *de dicto* analytic necessity in Grades 1–2 (`he targets de re 3rd-grade quantifying-in!`)**; **Kripke rejects `"necessary = a priori"` without claiming `"all truths are necessary"` (`contingent a priori like Standard Meter Stick exists too!`)**; **Fine does NOT abandon modal logic—he reverses explanatory priority so Essence defines `□`**.',
        diagnosticCheck:
          'Can a **Kripkean** proposition be **Contingent yet A Priori**, just as `"Hesperus = Phosphorus"` is **Necessary yet A Posteriori**?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: INTRODUCTION
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Introduction',
      whatThisUnitCovers:
        'Maps natural-language modal expressions and formal modal skepticism via **Kai von Fintel (2005)** (*"Modality and language"*, *Encyclopedia of Philosophy*, pp. 20–27) and **W. V. O. Quine (1953)** (*"Three grades of modal involvement"*, *Proceedings of the 11th International Congress of Philosophy*, 14: 65–81).',
      simpleIntro:
        'Notice how the single word must changes flavor in everyday speech: It must be raining outside (judging from wet umbrellas), You must wear a helmet (safety rule), or Two plus two must equal four (logical necessity). Kai von Fintel shows how human language handles all these shades neatly using context—what we already know or what rules apply. Then W. V. O. Quine raises an alarm: logic works smoothly when talking about truths and numbers, yet the moment we plug necessity inside sentences about real objects—like asking whether the number of planets is necessarily greater than seven—we trigger referential opacity, forcing philosophers to ask whether things truly have essential traits apart from how we label them.',
      simpleIntroHi:
        'ध्यान दीजिए कि एक ही शब्द ’must’ रोज़ की बातचीत में कैसे अलग-अलग रंग बदलता है: ’बाहर बारिश हो रही होगी (It must be raining)’ गीले छाते देखकर अंदाज़ा है, ’आपको helmet पहनना ज़रूरी है’ नियम है, और ’दो और दो चार ही होने चाहिए’ logical necessity है। Kai von Fintel दिखाते हैं कि हमारी भाषा context — यानी हमारी जानकारी या लागू नियमों — के हिसाब से इन सारे मतलबों को बड़े आराम से संभाल लेती है। फिर W. V. O. Quine खतरे की घंटी बजाते हैं: जब हम necessity को असल चीज़ों पर लागू करते हैं, जैसे यह पूछना कि ’planets की संख्या necessarily 7 से बड़ी है या नहीं’, तो Referential Opacity पैदा होती है। यहीं से बड़ा सवाल उठता है कि क्या चीज़ों के पास हमारे labels से अलग कोई असली Essential गुण होते हैं।',
      readingGuides: [
        {
          citation: 'Kai von Fintel, Modality and Language (2005)',
          simpleTakeaway:
            'Words like must, might, and can appear in dozens of everyday situations—guessing the weather, stating legal rules, or checking physical limits. Von Fintel shows that beneath these varied flavors lies one tidy system: modals look at a set of relevant possibilities (the modal base) and rank the best or most normal ones (the ordering source).',
          deepInsight:
            'Von Fintel synthesizes Angelika Kratzer’s contextualist semantics for natural-language modals. Epistemic, deontic, and circumstantial flavors are not lexical ambiguities; rather, a uniform quantifier over possible worlds is restricted by two context-supplied parameters—a modal base (realistic or epistemic facts) and an ordering source (laws, ideals, or stereotypes)—resolving puzzles of conditional obligation.',
          simpleTakeawayHi:
            'रोज़मर्रा में ’must’, ’might’ और ’can’ जैसे शब्द मौसम का अंदाज़ा लगाने, कानून बताने या किसी सीमा को दिखाने में आते हैं। Von Fintel समझाते हैं कि इन अलग-अलग flavors के पीछे एक ही साफ system काम करता है: modals कुछ खास possibilities के set (Modal Base) को देखते हैं और फिर उनमें से सबसे सही या normal विकल्पों को rank करते हैं (Ordering Source)।',
          deepInsightHi:
            'Von Fintel यहाँ Angelika Kratzer के contextualist semantics को एक साथ जोड़ते हैं। Epistemic, deontic और circumstantial flavors शब्दों के अलग-अलग meanings नहीं हैं, बल्कि possible worlds पर काम करने वाला एक ही quantifier है जिसे context दो parameters से सीमित करता है — Modal Base (तथ्य या जानकारी) और Ordering Source (कानून, आदर्श या सामान्य नियम) — जिससे conditional obligation की पहेलियाँ भी सुलझ जाती हैं।',
        },
        {
          citation: 'W. V. O. Quine, Three Grades of Modal Involvement (1953)',
          simpleTakeaway:
            'Quine is deeply skeptical of mixing necessity with talk about individual things. Suppose 9 is necessarily odd, and 9 happens to be the number of planets—yet the number of planets is obviously not necessarily odd! Switching labels changes truth values, which Quine warns lures us back into discredited Aristotelian claims about hidden essences.',
          deepInsight:
            'Quine charts three escalating levels of modal commitment: necessity as a metalinguistic predicate (harmless), as a sentential operator (de dicto), and as quantifying into modal contexts (de re). The third grade breaks substitutivity of identicals due to referential opacity, confronting philosophers with a forced choice between rejecting de re modality or reviving Aristotelian essentialism.',
          simpleTakeawayHi:
            'Quine को इस बात पर गहरा शक है कि हम necessity को किसी खास चीज़ के बारे में बात करने से मिला दें। मान लीजिए 9 संख्या necessarily odd है, और 9 ग्रहों की संख्या भी है — फिर भी यह कहना अजीब लगता है कि ’ग्रहों की संख्या necessarily odd है’! लेबल बदलने से सच-झूठ बदल जाता है, जिसे Quine चेतावनी मानते हैं कि यह हमें पुराने Aristotelian essentialism की तरफ वापस ले जा रहा है।',
          deepInsightHi:
            'Quine modal involvement के तीन बढ़ते हुए स्तर दिखाते हैं: Grade 1 में necessity quoted sentences पर एक metalinguistic predicate है (जो सुरक्षित है), Grade 2 में यह वाक्य के बाहर लगने वाला sentential operator (de dicto) है, और Grade 3 में हम modal context के अंदर quantify करते हैं (de re, यानी ∃x□Fx)। यही तीसरा स्तर Referential Opacity के कारण substitution of identicals को तोड़ता है और philosophers को मजबूर करता है कि या तो वे de re modality छोड़ें या Aristotelian essentialism को अपनाएँ।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Kai von Fintel (2005): Modal Flavors, Modal Base & Ordering Source',
          tier: 'Basic',
          simpleBasicsHi:
            'Kai von Fintel (2005) समझाते हैं कि भाषा में ’must’, ’might’, ’can’ और ’ought’ जैसे modal words हर situation में एक ही बुनियादी काम करते हैं: ’must’ सभी चुनी हुई possibilities में सच दिखाता है (universal quantification □ = ∀), और ’might’ कम से कम एक possibility में सच दिखाता है (existential quantification ◇ = ∃)। फर्क सिर्फ context से आता है — जैसे ’बारिश हुई होगी’ (epistemic, यानी सबूत के आधार पर), ’लाल बत्ती पर रुकना होगा’ (deontic, यानी नियम के आधार पर) या ’पानी 100° पर उबलेगा’ (circumstantial)।',
          simpleDeepHi:
            'Kratzer के मॉडल के मुताबिक दो contextual parameters हर modal का सही flavor तय करते हैं: पहला है Modal Base f, जो दुनिया के relevant तथ्यों या agent की जानकारी से possible worlds का दायरा तय करता है। दूसरा है Ordering Source g, जो उन worlds को कानून, इच्छाओं (bouletic) या सामान्य नियमों के हिसाब से क्रम में लगाता है, ताकि conditional obligations और conflicting rules वाली पहेलियाँ बिना किसी lexical ambiguity के हल हो सकें।',
          layer1_whatIsIt:
            'In *"Modality and language"* (`2005, pp. 20–27`), semanticist **Kai von Fintel** explains how natural-language modals (`must, might, can, ought`) express **relative necessity (`universal quantification over selected possible worlds`)** and **relative possibility (`existential quantification`)** across radically different conversational flavors—unified formally by **Angelika Kratzer’s** twin contextual parameters: **Modal Base (`f`)** and **Ordering Source (`g`)**.',
          layer2_whyItMattersAndAnalogy:
            'Consider one English word **"must"** in three everyday sentences: *(1)* **"It must have rained (`epistemic`)"** (`judging from wet streets`); *(2)* **"Drivers must stop at red lights (`deontic`)"** (`according to traffic law`); *(3)* **"Water must boil at 100°C at sea level (`circumstantial/nomic`)"** (`given physics`). Traditional dictionaries looked chaotic (`claiming `"must"` has 5 unrelated meanings!`). **Kratzer & von Fintel** reveal `"must"` keeps **ONE steady logical core (`all relevant best worlds have p`)** while context swaps two sliders: *which background facts count (`Modal Base`)* and *which laws/ideals rank worlds (`Ordering Source`)*!',
          layer3_deepMechanism:
            'Master **von Fintel’s (`2005, pp. 20–27`) systematic taxonomy and Kratzerian machinery**:\n**(1) Major Linguistic Modal Flavors:**\n- **Epistemic:** Relative to an agent’s *evidence/knowledge* (`"Holmes must be in London"`).\n- **Deontic:** Relative to *moral, legal, or institutional rules* (`"You may leave now"`).\n- **Bouletic (`desire`):** Relative to *wishes/goals* (`"To reach Delhi by 6, you have to take the express"` — *teleological*).\n- **Circumstantial / Dynamic:** Relative to *actual physical facts and causal capacities* (`"Hydrangeas can grow here"`, `"I can lift 60 kg"`).\n- **Alethic (`metaphysical/logical`):** Unrestricted logical or metaphysical necessity (`"All bachelors are unmarried"`).\n**(2) Why Plain Bare Universal Quantification Fails (`Samaritan Paradox`):** If *"You ought to help the victim you injured"* simply checked **all** legally ideal worlds, there are no victims in ideal worlds! Adding an **Ordering Source (`g`)** ranks **actually accessible worlds (`given the victim is already hurt`)** by **closest compliance with ideals**, solving conditional duties and conflicting obligations cleanly.',
          layer4_dialecticalObjections:
            'Contextualists and Expressivists clash over **Epistemic Modals (`"The keys might be in the car"`)**: if **A** knows the keys are NOT in the car, was **B** speaking *falsely*, *merely differently indexed to B’s partial evidence*, or *expressing a subjective credence state*? **von Fintel** flags how **Eavesdropper / Retraction puzzles** (`"Oh, I guess I was wrong"` once informed!) push some semanticists beyond plain speaker-relative modal bases toward **Relativism (`MacFarlane`)** or **Dynamic Epistemic Semantics**.',
          layer5_expertFrontierAndTrap:
            '**#1 Semantic Trap (`Ambiguity vs. Context-Sensitivity`):** NEVER call **"must"** *lexically homonymous* (`like `"bank"` meaning riverbank vs. money bank`) in Kratzer–von Fintel semantics! Its force (`necessity = ∀` vs. `possibility = ∃`) stays **univocal**, while **conversational context** supplies the **Modal Base (`f`)** and **Ordering Source (`g`)**!',
          primarySource: 'Kai von Fintel (2005), Encyclopedia of Philosophy, pp. 20–27',
          recallAnchor: '**von Fintel (2005):** One modal quantificational force (`□ = ∀, ◇ = ∃`) + two contextual parameters (**Modal Base `f`** + **Ordering Source `g`**) unifies Epistemic, Deontic, Bouletic & Circumstantial modals!',
        },
        {
          id: 'u1_c2',
          name: 'W. V. O. Quine (1953): Three Grades of Modal Involvement & Referential Opacity',
          tier: 'Intermediate',
          simpleBasicsHi:
            'W. V. O. Quine (1953) का मशहूर उदाहरण देखिए: ’Necessarily, 9 > 7’ गणित के हिसाब से सच है, और ’9 = number of planets’ (1953 की गिनती के हिसाब से) सच था; तो अगर हम 9 की जगह ’the number of planets’ रख दें (Leibniz’s Law के मुताबिक), तो नतीजा आएगा ’Necessarily, the number of planets > 7’ — जो साफ गलत है क्योंकि ग्रहों की संख्या कुछ और भी हो सकती थी! इसी गड़बड़ी को Referential Opacity कहते हैं।',
          simpleDeepHi:
            'Quine तीन Grades का फर्क बताते हैं: Grade 1 में ’Nec’ सिर्फ quoted sentence-name पर लगने वाला एक metalinguistic predicate है, जो बिल्कुल सुरक्षित है। Grade 2 में यह statement operator (□) बनता है (de dicto), और Grade 3 में ∃x□Fx की तरह modal operator के अंदर से बाहर binding (quantifying-in / de re) होती है — यहीं substitution fail होता है और Quine कहते हैं कि Grade 3 को बचाने के लिए Aristotelian Essentialism मानना पड़ेगा, यानी चीज़ों में वर्णन से स्वतंत्र आवश्यक गुण मानने होंगे।',
          layer1_whatIsIt:
            'In *"Three grades of modal involvement"* (`1953, pp. 65–81`), empiricist logician **W. V. O. Quine** launches the century’s sharpest attack on **quantified modal logic**, distinguishing three ascending commitments to `"Necessity"`: **Grade 1** (`semantical predicate "is-necessary" applied to quoted sentence-names`), **Grade 2** (`statement operator "□" prefixing closed sentences`), and **Grade 3** (`quantifying-in: binding variables inside □ across modal boundaries, e.g. ∃x □Fx`)—arguing **Grade 3 crashes into Referential Opacity and forces "Aristotelian Essentialism."**',
          layer2_whyItMattersAndAnalogy:
            'Watch Quine’s classic substitution bomb detonate right before your eyes:\n1. **Necessarily, 9 > 7** (`True mathematically`).\n2. **9 = the number of planets** (`True astronomically—back in 1953`).\n3. Therefore, substituting equals for equals (`Leibniz’s Law`): **Necessarily, the number of planets > 7** (`FALSE! There could easily have been 5 planets!`).\nIf *"9"* and *"the number of planets"* pick out the exact same object, why did truth vanish? Because **"Necessarily..."** creates an **opaque context** (`like quotation marks`): `"Necessarily (x > 7)"` doesn’t describe the pure bare object `x` regardless of label—it secretly responds to **how `x` is worded (`"9"` vs. `"number of planets"`)**! Quantifying `∃x □(x > 7)` asks *"Does that naked object itself possess `> 7` essentially?"*—dragged right back into medieval metaphysics!',
          layer3_deepMechanism:
            'Trace **Quine’s (`1953, pp. 65–81`) three-stage escalation rigorously**:\n- **Grade 1 (`Semantical Predicate`):** `Nec(‘9 > 5’)` — `Nec` attaches strictly to a **sentence name inside quotation marks** (`extensional metalanguage, mathematically harmless like Tarski’s True(‘p’), though reliant on suspect analyticity`).\n- **Grade 2 (`Sentential Operator`):** `□(9 > 5)` — **`□`** modifies **statements (`closed formulas`)** without penetrating inside names or variables (`modal propositional logic`).\n- **Grade 3 (`Quantifying-In`):** `∃x □(x > 5)` — a quantifier outside **`□`** reaches inside **`□`** to bind a free variable `x`. Unlike standard **transparent** truth-functional operators (`¬, ∧`), **modal operators are referentially opaque**: co-referential singular terms fail **salva veritate** substitution (`9 = planets`). To make `∃x □(x > 5)` coherent (`whether it’s true of *that number* independently of naming it`), one must claim *being > 5* belongs **essentially** to the object while *counting the planets* is **accidental**—**Aristotelian Essentialism**, which Quine condemns as empirically ungrounded!\n- **Quine’s Escape Route Check:** Restricting substitution strictly to `"analytic" identities` (`Sinn/Intension`) leaves ordinary individuals (`Morning Star / Evening Star`) broken unless we banish non-essential descriptions altogether via Russellian elimination—which still leaves the **Number 9 / Planets** paradox alive unless objects wear essences!',
          layer4_dialecticalObjections:
            '**Arthur Smullyan (1948)** and later **Saul Kripke (1971)** reply brilliantly: Quine’s paradox blurs **proper names (`"9"`, *rigidly picking out 9*)** with **definite descriptions (`"the number of planets"`, *scoped ambiguously*)**! Read *de re* (`[ιx: Px] □(x > 7)`), `"The actual planet-count (9) is necessarily > 7"` IS true! Only *de dicto* (`□([ιx: Px](x > 7))`, claiming *however many planets exist must exceed 7*) is false—proving Quine exposed a **scope confusion**, not logical bankruptcy!',
          layer5_expertFrontierAndTrap:
            '**Critical Reading Nuance (`Quine 1953`):** NEVER claim **Quine** says all three grades fail for the *same* reason! **Grade 1** merely presupposes analyticity (`linguistic`); **Grade 2** runs cleanly in propositional logic (`once analyticity is swallowed`); ONLY **Grade 3 (`quantifying into modal contexts`)** traps logicians into **Aristotelian Essentialism**—turning semantic necessity into metaphysical essences!',
          primarySource: 'W. V. O. Quine (1953), Three Grades of Modal Involvement, pp. 65–81',
          recallAnchor: '**Quine (1953):** Grade 1 (`predicate on quotes`) → Grade 2 (`statement operator □`) → Grade 3 (`∃x□Fx quantifying-in`). **Opacity (`9 = planets`)** proves Grade 3 forces **Aristotelian Essentialism**!',
        },
        {
          id: 'u1_c3',
          name: 'De Dicto vs. De Re Modality & How Linguistic Opacity Prompts Metaphysics',
          tier: 'Advanced',
          simpleBasicsHi:
            'Unit 1 की दोनों readings को जोड़कर Modality का सबसे बड़ा फर्क सामने आता है: De Dicto बनाम De Re। उदाहरण के लिए, ’New Delhi का हर नागरिक Mumbai में रह सकता था’ के दो मतलब हैं: De Dicto (◇∀x...) में यह अजीब बात लगती है कि सभी दिल्लीवाले एक साथ ही मुंबई में बसें, जबकि De Re (∀x◇...) का सीधा मतलब है कि आज दिल्ली में रहने वाला हर इंसान अलग से मुंबई में बस सकता था।',
          simpleDeepHi:
            'यहाँ linguistic scope ambiguity सीधे metaphysics की बहस खड़ी करती है: De Dicto necessity पूरे proposition या description से जुड़ी होती है (□[Desc]), इसलिए वह भाषा के स्तर पर रह सकती है। लेकिन De Re modality किसी असली object के साथ सीधे जुड़ती है (∃x□Fx), जिसका मतलब है कि वही object अलग-अलग possible worlds में भी बना रह सकता है — और यही बात Unit 2 में Kripke और Lewis के बीच बड़ी बहस का रास्ता खोलती है।',
          layer1_whatIsIt:
            'Crossing **von Fintel (2005)** and **Quine (1953)** crystallizes the master distinction of **Modality**: ***De Dicto* necessity (`necessity attaching to a proposition/dictum`: `□∃xFx`)** versus ***De Re* necessity (`necessity attaching directly to a thing/res`: `∃x□Fx`)**—determining whether modality lives purely inside **human language and descriptions** (`conventionalist`) or cuts **joints inside mind-independent reality** (`essentialist`).',
          layer2_whyItMattersAndAnalogy:
            'Look at one crisp sentence: **"Every citizen of New Delhi might have lived in Mumbai."**\n- ***De Dicto* reading (`◇∀x...` / implausible):** *"It is possible that **every current Delhiite (`whoever happens to live in Delhi`)** simultaneously resides inside Mumbai (`contradiction: you’d still live in Delhi while living in Mumbai!`)".*\n- ***De Re* reading (`∀x(Dx → ◇Mx)` / obviously true!):** *"For each real person `x` who **happens** to reside in Delhi right now, **`x` himself/herself** could have packed up and lived in Mumbai instead."* Distinguishing **what a sentence says under description (*de dicto*)** from **what properties an object itself can/cannot lose (*de re*)** marks the exact threshold where formal linguistics triggers heavy metaphysics!',
          layer3_deepMechanism:
            'Connect **both Unit 1 readings tightly**:\n**(1) Linguistic Scope Ambiguity (`von Fintel 2005`):** Even everyday modal sentences (*"The president has to be 35"*) swing sharply between *deontic de dicto* (`laws require whoever wins to be ≥35`) and *deontic de re* (`this actual 45-year-old winner is legally forced to remain 35—absurd!`). Kratzer’s world-semantics handles both naturally via **LF (Logical Form) movement** of noun phrases outside or inside the modal’s world-quantifier!\n**(2) Metaphysical Price Tag (`Quine 1953`):** Linguistic world-quantifiers silently assume **cross-world identity (`the same individual x evaluated at world w₁ and world w₂`)**. Quine’s **Grade 3 challenge** forces every modal semanticist to answer: *What keeps `"this person x"` identical across worlds once you strip away contingent descriptions like `"number of planets"` or `"mayor of Delhi"`?* That exact challenge launches **Unit 2 (`Kripke` vs. `Lewis`)** and **Unit 4 (`Kit Fine`)**!',
          layer4_dialecticalObjections:
            '**Conventionalists (`early Carnap, Ayer`)** tried keeping modality strictly *de dicto* (`meaning-rules inside English dictionaries`), promising zero metaphysical baggage. **Quine** himself dismantled *analyticity* (`"Two Dogmas"`), leaving *neither* pure conventionalism *nor* untamed *de re* essentialism comfortable—creating the exact open arena reclaimed later by **Kripke** and **Fine**!',
          layer5_expertFrontierAndTrap:
            '**MA Exam Bridge (`Unit 1 → Unit 2`):** When answering any Unit 1 essay on **Quine vs. Natural Language**, show how **Scope Disambiguation (`de dicto` vs. `de re`)** rescues logic syntactically—*yet* **metaphysically**, Quine still wins his deeper point: **syntactic *de re* quantification *does* commit you to real *de re* modality (`essentialism` or `counterpart rules`)**!',
          primarySource: 'Kai von Fintel (2005), pp. 20–27; W. V. O. Quine (1953), pp. 65–81',
          recallAnchor: '**De Dicto (`□[Desc]` — word/proposition-scoped)** vs. **De Re (`[Obj] □F` — object-scoped)**: Syntax resolves ambiguity, but **De Re** obliges serious **metaphysics across worlds**!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Kratzer–von Fintel Argument Against Multiple Dictionary Entries for Modals',
          proponent: 'Kai von Fintel (via Angelika Kratzer)',
          sourceWork: 'Modality and Language (2005), pp. 20–27',
          premises: [
            '**P1 (`Cross-Flavor Uniformity`):** English `"must"` and `"may"` (`and cross-linguistic modals across unrelated languages`) systematically display *every* flavor—epistemic, deontic, bouletic, and circumstantial—using identical morphology.',
            '**P2 (`Ambiguity Unparsimonious`):** Positing accidental polysemy (`5 unrelated lexical words all accidentally spelled "must" across languages`) fails to explain why the exact same dual `necessity/possibility` contrast repeats universally.',
            '**P3 (`Contextual Factorization`):** Modeling modals as fixed quantifiers (`∀` for necessity, `∃` for possibility) fed by two conversational functions—**Modal Base (`f`)** and **Ordering Source (`g`)**—derives all flavors plus graded/conditional duties from *one* core lexical entry.',
          ],
          bridgeRule:
            'Inference to the Best Semantic Explanation (`uniform cross-linguistic pairing beats accidental homonymy`).',
          conclusion:
            'Natural-language modals are **univocal quantifiers over contextually restricted & ranked possible worlds**, not lexically ambiguous terms.',
          classicObjection:
            'Syntactic cartographers argue **epistemic modals systematically outscope tense/aspect** differently from **root/circumstantial modals (`"He must have stolen it"` vs. `"He had to be brave"`)**—suggesting structural syntax differences too.',
          counterReply:
            'Syntactic height (`above vs. below Tense/Aspect`) neatly determines *which* contextual **Modal Base (`epistemic evidence at utterance` vs. `past physical facts`)** feeds **the single shared Kratzerian quantifier**, keeping lexical semantics unified!',
          simpleSummaryHi:
            'Kai von Fintel (2005) और Angelika Kratzer बताते हैं कि `"must"` या `"may"` जैसे शब्द अलग-अलग संदर्भों (Epistemic, Deontic, Circumstantial) में एक ही जैसी जोड़ी बनाते हैं, इसलिए उनके लिए शब्दकोश में कई अलग-अलग अर्थ मानना फिजूलखर्ची है। इसके बजाय ये शब्द हमेशा एक ही quantifier (`∀` या `∃`) रहते हैं जिन्हें बातचीत का **Modal Base (`f`)** और **Ordering Source (`g`)** तय करते हैं। जब syntactic आलोचक कहते हैं कि epistemic modals वाक्य में Tense से ऊपर काम करते हैं, तो जवाब यही है कि वाक्य में उनकी ऊँची या नीची जगह बस यह चुनती है कि कौन-सा contextual `f` (बोलने के वक्त का सबूत या पुरानी परिस्थिति) लागू होगा।',
        },
        {
          id: 'u1_a2',
          title: 'Quine’s Grade-3 Substitution Argument Against Quantified Modal Logic',
          proponent: 'W. V. O. Quine',
          sourceWork: 'Three Grades of Modal Involvement (1953), pp. 65–81',
          premises: [
            '**P1 (`Mathematical Truth`):** `□(9 > 7)` (`Necessarily, 9 is greater than 7`) is true.',
            '**P2 (`Astronomical Identity`):** `9 = the number of planets` is true.',
            '**P3 (`Leibniz’s Law / Extensional Transparency`):** In genuine objectual contexts, substituting co-referential singular terms preserves truth (`salva veritate`).',
            '**P4 (`Opacity Failure`):** Replacing `"9"` with `"the number of planets"` yields the falsehood `□(the number of planets > 7)`.',
            '**P5 (`Quantifying-In Dilemma`):** Binding `x` across **`□`** in `∃x □(x > 7)` treats `"9"` as having `> 7` *in itself regardless of description*, while `"number of planets"` fluctuates contingently.',
          ],
          bridgeRule:
            'Failure of substitution proves **`□`** is **referentially opaque**; rendering `∃x □Fx` objective demands discriminating **essential** from **accidental** attributes independently of language.',
          conclusion:
            'Quantified **Grade 3** modal logic cannot stay ontologically neutral: either reject quantifying-in altogether OR embrace full-blown **Aristotelian Essentialism**.',
          classicObjection:
            '**Arthur Smullyan (1948) & Saul Kripke (1971):** `"The number of planets"` is a **definite description** (`not a pure singular name`!): read wide-scope (`[ιx: Planets(x)] □(x > 7)`), substitution holds cleanly!',
          counterReply:
            'Even after eliminating descriptions Russell-style (`leaving only rigid variables x`), `∃x □(x > 7)` *still* relies on **bare objects having non-trivial necessary features (`x > 7`) regardless of representation**—leaving Quine’s deeper metaphysical diagnosis (`quantified modal logic requires essentialism!`) intact, as **Kripke proudly accepts**!',
          simpleSummaryHi:
            'W. V. O. Quine (1953) `□(9 > 7)` सच होने और `9 = the number of planets` सच होने के बावजूद `□(the number of planets > 7)` के गलत निकलने से दिखाते हैं कि `□` एक **referentially opaque** संदर्भ बनाता है। इसलिए जब **Grade 3** में बाहर के quantifier से अंदर के variable (`∃x □(x > 7)`) को बाँधा जाता है, तो चीज़ को उसके वर्णन के बजाय अपने आप में (`essentially`) वैसा मानना पड़ता है। Smullyan और Kripke कहते हैं कि `"number of planets"` नाम नहीं बल्कि description है जिसे wide-scope पर रखने से वाक्य सच रहता है, पर Quine की मुख्य बात फिर भी कायम रहती है कि शुद्ध variables `x` पर भी `∃x □(x > 7)` के लिए **Aristotelian Essentialism** मानना ही पड़ता है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Modal Base & Ordering Source (f, g)',
          tradition: 'Natural Language Semantics (Kratzer / von Fintel 2005)',
          literalMeaning: 'Dual contextual parameters restricting & ranking worlds',
          technicalMeaning:
            'The **Modal Base (`f`)** maps a world `w` to the set of propositions establishing *relevant facts/evidence* (defining accessible worlds `∩f(w)`), while the **Ordering Source (`g`)** provides ideals/laws ranking those accessible worlds so modals quantify over only the *closest/best* worlds.',
          simpleMeaningHi:
            '**Modal Base (`f`)** बातचीत में लागू होने वाले तथ्यों या सबूतों से संभव दुनियाओं का दायरा चुनता है, जबकि **Ordering Source (`g`)** उन दुनियाओं को कानून, नैतिकता या आदर्श के हिसाब से क्रम में लगाता है—जिससे बिना हर बार नया शब्द माने हर तरह की modality समझ आ जाती है।',
          contrastTerm: 'Unrestricted Alethic Necessity',
          sourceAnchor: 'Kai von Fintel (2005), pp. 22–24',
        },
        {
          term: 'Three Grades of Modal Involvement',
          tradition: 'Analytic Logic (Quine 1953)',
          literalMeaning: 'Escalating logical commitments to necessity',
          technicalMeaning:
            '**Grade 1:** `"is necessary"` as a metalinguistic predicate on quoted sentences; **Grade 2:** `□` as an unquantified sentence operator; **Grade 3:** variables outside `□` binding into `□` (`∃x □Fx`), forcing essentialism.',
          simpleMeaningHi:
            '**Three Grades of Modal Involvement** Quine के तीन स्तर हैं: **Grade 1** उद्धरण (quotes) में वाक्य पर predicate लगाता है, **Grade 2** बंद वाक्य पर `□` लगाता है, और **Grade 3** बाहर से `□` के अंदर variable बाँधता है (`∃x □Fx`)—जिससे सीधे Essentialism आ जाता है।',
          contrastTerm: 'Extensional First-Order Logic',
          sourceAnchor: 'W. V. O. Quine (1953), pp. 65–81',
        },
        {
          term: 'Referential Opacity',
          tradition: 'Philosophy of Language / Logic (Quine 1953)',
          literalMeaning: 'Context blocking co-referential substitution',
          technicalMeaning:
            'A linguistic or logical context (`quotes, belief reports, □`) inside which swapping two expressions picking out the **same object** (`"9"` and `"number of planets"`) can flip the sentence’s truth value.',
          simpleMeaningHi:
            '**Referential Opacity** वह भाषाई या तार्किक घेरा (`quotes, belief, □`) है जिसके भीतर एक ही चीज़ के दो नाम (`"9"` और `"number of planets"`) आपस में बदलने से पूरे वाक्य का सच-झूठ पलट सकता है—जो **Referential Transparency** के उलट है।',
          contrastTerm: 'Referential Transparency',
          sourceAnchor: 'W. V. O. Quine (1953), pp. 68–76',
        },
        {
          term: 'De Dicto vs. De Re Modality',
          tradition: 'Medieval & Analytic Modal Metaphysics',
          literalMeaning: 'Concerning the saying vs. concerning the thing',
          technicalMeaning:
            '***De Dicto*** attaches modality to a **closed proposition** (`□∀x(Bx → Ux)`); ***De Re*** attaches a modal property directly to an **object independent of description** (`∃x □(x > 7)`).',
          simpleMeaningHi:
            '**De Dicto** में आवश्यकता पूरे बंद कथन पर लगती है (`□∀x(Bx → Ux)`), जबकि **De Re** में कोई आवश्यक गुण वर्णन से आजाद होकर सीधे उस ठोस चीज़ से जुड़ता है (`∃x □(x > 7)`)।',
          contrastTerm: 'Semantic Scope Ambiguity',
          sourceAnchor: 'von Fintel (2005); Quine (1953)',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: POSSIBLE WORLDS
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Possible Worlds',
      whatThisUnitCovers:
        'Revolutions in modal metaphysics and possible-worlds semantics via **Saul A. Kripke (1971)** (*"Identity and necessity"*, *Identity and Individuation*, pp. 135–164) and **David Lewis (1971)** (*"Counterparts of persons and their bodies"*, *Journal of Philosophy* 68: 203–211).',
      simpleIntro:
        'If modal claims need possible worlds to make sense, what exactly are those worlds, and how do our names reach inside them? Saul Kripke answers Quine by showing that ordinary names like Hesperus and Phosphorus act as rigid designators—tags that stick to the exact same object (Venus) in every possible scenario. Because of this, true identity statements between names turn out to be necessary even when we only discover them through science! David Lewis then takes possible worlds completely literally: other worlds are concrete universes just as real as ours, where your counterparts—not strictly you—live out alternative choices.',
      simpleIntroHi:
        'अगर modal बातों को समझने के लिए Possible Worlds की ज़रूरत है, तो ये worlds आखिर हैं क्या और हमारे नाम उन तक कैसे पहुँचते हैं? Saul Kripke ने Quine को जवाब देते हुए दिखाया कि ’Hesperus’ और ’Phosphorus’ जैसे नाम Rigid Designators होते हैं — यानी वे हर possible scenario में ठीक उसी एक चीज़ (Venus ग्रह) से चिपके रहते हैं। इसलिए दो नामों के बीच का सच्चा identity statement (जैसे Hesperus = Phosphorus) scientific खोज होने के बावजूद necessary होता है! दूसरी तरफ David Lewis ने possible worlds को पूरी तरह सच मान लिया: उनके हिसाब से बाकी worlds भी हमारे जैसे असली physical universes हैं, जहाँ खुद आप नहीं बल्कि आपके Counterparts दूसरी ज़िंदगी जीते हैं।',
      readingGuides: [
        {
          citation: 'Saul A. Kripke, Identity and Necessity (1971)',
          simpleTakeaway:
            'Kripke separates two questions philosophers used to lump together: how we learn a truth (by experience vs. pure thought) and whether it could have been otherwise. Even though astronomers needed telescopes to discover that the Morning Star and Evening Star are the same planet, Venus could never fail to be itself—making that identity necessary.',
          deepInsight:
            'Kripke dismantles the traditional conflation of apriority (epistemic) and necessity (metaphysical). Because proper names function as rigid designators—picking out the identical object across every counterfactual situation stipulated as a possible world—any true identity statement flanked by rigid designators (a = b) is metaphysically necessary, establishing the category of the necessary a posteriori.',
          simpleTakeawayHi:
            'Kripke उन दो सवालों को अलग करते हैं जिन्हें पुराने philosophers एक मान लेते थे: हम किसी सच को कैसे जानते हैं (अनुभव से या सिर्फ सोच से) और क्या वह सच कुछ और हो सकता था। भले ही खगोलशास्त्रियों को दूरबीन से पता चला कि Morning Star और Evening Star एक ही ग्रह हैं, पर Venus कभी खुद से अलग नहीं हो सकता — इसलिए यह identity हमेशा necessary है।',
          deepInsightHi:
            'Kripke apriority (epistemic श्रेणी) और necessity (metaphysical श्रेणी) के पारंपरिक घालमेल को तोड़ते हैं। चूँकि proper names Rigid Designators की तरह काम करते हैं — यानी हर उस counterfactual स्थिति या possible world में ठीक उसी एक object को चुनते हैं जहाँ वह मौजूद है — इसलिए दो rigid designators के बीच कोई भी सच्चा identity statement (a = b) metaphysically necessary होता है, और इसी से ’necessary a posteriori’ की नई श्रेणी स्थापित होती है।',
        },
        {
          citation: 'David Lewis, Counterparts of Persons and Their Bodies (1971)',
          simpleTakeaway:
            'What does it mean to say you might have been a violinist instead of a student? For David Lewis, other possible worlds are real physical universes disconnected from ours. You do not literally exist inside two universes at once; instead, someone remarkably similar to you in another world—your counterpart—plays the violin, making the claim true.',
          deepInsight:
            'Lewis combines genuine modal realism with counterpart theory to dissolve transworld identity paradoxes. Because one individual cannot possess incompatible properties across worlds without violating Leibniz’s Law, de re modal truths hold via similarity-based counterpart relations. Moreover, because similarity depends on conversational criteria (personal vs. bodily), one individual can have distinct counterparts under different contexts.',
          simpleTakeawayHi:
            'इस बात का क्या मतलब है कि आप student की जगह एक violinist हो सकते थे? David Lewis के अनुसार दूसरे possible worlds सचमुच के physical universes हैं जो हमारी दुनिया से कटे हुए हैं। आप एक साथ दो दुनियाओं में मौजूद नहीं रहते; बल्कि किसी दूसरे world में आपसे बेहद मिलता-जुलता कोई इंसान — आपका Counterpart — violin बजाता है, और इसी वजह से आपका दावा सच होता है।',
          deepInsightHi:
            'Lewis transworld identity के विरोधाभासों को खत्म करने के लिए genuine Modal Realism को Counterpart Theory के साथ जोड़ते हैं। चूँकि एक ही व्यक्ति अलग-अलग worlds में आपस में टकराने वाले गुण बिना Leibniz’s Law तोड़े नहीं रख सकता, इसलिए de re modal truths similarity पर आधारित counterpart relations से तय होते हैं — और चूँकि similarity बातचीत के संदर्भ (जैसे personal बनाम bodily गुण) पर निर्भर करती है, एक ही व्यक्ति के अलग संदर्भ में अलग counterparts हो सकते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Saul A. Kripke (1971): Rigid Designators & Necessity of Identity',
          tier: 'Basic',
          simpleBasicsHi:
            'Saul Kripke (1971) दिखाते हैं कि ’Hesperus’ या ’Nixon’ जैसे proper names Rigid Designators हैं, जो हर possible world में उसी एक चीज़ को दिखाते हैं, जबकि ’the evening star’ या ’1970 का US President’ जैसे descriptions अलग दुनिया में किसी और पर भी लागू हो सकते हैं। जब विज्ञान से पता चलता है कि Hesperus और Phosphorus दोनों Venus ग्रह ही हैं, तो वह identity बात a posteriori (अनुभव से जानी गई) होने के बाद भी हर world में सच यानी necessary होती है।',
          simpleDeepHi:
            'Barcan–Kripke proof के अनुसार हर चीज़ खुद से necessarily identical है: ∀x □(x = x)। अगर असल दुनिया में x = y है (और दोनों rigid designators हैं), तो Indiscernibility of Identicals से □(x = y) भी सच होगा; इस तरह Kripke ने epistemic जोड़े (a priori / a posteriori) को metaphysical जोड़े (necessary / contingent) से पूरी तरह अलग कर दिया।',
          layer1_whatIsIt:
            'In *"Identity and necessity"* (`1971, pp. 135–164`), **Saul Kripke** detonates two classical dogmas simultaneously: *(1)* Proper names (`"Hesperus"`, `"Nixon"`) are **Rigid Designators** (`designating the exact same individual in every possible world where that individual exists`), unlike accidental definite descriptions (`"the evening star"`, `"the 1970 US President"`); and *(2)* **Identity between rigid designators is always Necessary (`□(a = b)` if `a = b`)**—establishing **Necessary *A Posteriori*** truths!',
          layer2_whyItMattersAndAnalogy:
            'Suppose astronomers first saw a bright point in the evening (`dubbed **"Hesperus"**`) and another in the morning (`dubbed **"Phosphorus"**`), later proving empirically via orbital telescopes that both were the planet **Venus**! Earlier philosophers swore: *"Anything discovered through telescopes (`a posteriori`) MUST be contingent (`it could have turned out false`)!"* **Kripke** points out the fatal trick: yes, there is an *epistemic doppelgänger* world where sky lights look identical while two different asteroids orbit—but THAT world contains **different objects**, NOT **Hesperus turning out distinct from itself**! Because `"Hesperus"` rigidly hooks onto **that very rock (`Venus`)** and `"Phosphorus"` hooks onto **that exact same rock**, asking *"Could Hesperus have failed to be Phosphorus?"* asks *"Could Venus fail to be Venus?"*—**IMPOSSIBLE!**',
          layer3_deepMechanism:
            'Reconstruct **Kripke’s (`1971, pp. 135–164`) two historic tools**:\n**(1) Formal Proof of Necessary Identity (`Barcan–Kripke Proof`):**\n- Every object is necessarily self-identical: `∀x □(x = x)`.\n- If `x = y` actually (`Hesperus = Phosphorus`), by **Indiscernibility of Identicals (`Leibniz’s Law`)**, whatever holds of `x` holds of `y` (`substituting y into the open modal predicate □(x = _)`).\n- Therefore: `∀x∀y (x = y → □(x = y))`! Zero contingent identity exists between real objects (`contrary to Hume/Russell` — apparent `"contingent identities"` like `"Benjamin Franklin = the inventor of bifocals"` pair a **rigid name** with a **non-rigid description**!).\n**(2) Separating Two Orthogonal Axes:**\n- **Epistemology (`How known?`):** *A Priori* (`pure reason/definition`) vs. *A Posteriori* (`empirical investigation`).\n- **Metaphysics (`Could world be otherwise?`):** *Necessary* (`true in all worlds`) vs. *Contingent* (`true in some, false in others`).\n- Result: **Necessary *A Posteriori*** (`Hesperus = Phosphorus`, `This wooden lectern couldn’t originally be made of ice — Origin Essentialism`, `Gold = Au`) AND **Contingent *A Priori*** (`"Stick S is one meter long at t₀"` when S serves purely to fix reference!) cleanly exist!',
          layer4_dialecticalObjections:
            '**Descriptivist defenders (`Searle, Dummett`)** reply with **Rigidified Descriptions (`"the actual inventor of bifocals"`)**, or **2D Semanticists (`Chalmers, Jackson`)** split *primary intension (`epistemic scenario`)* from *secondary intension (`metaphysical world`)* to salvage a cognitive connection between conceivability and possibility. **Kripke** concedes *epistemic* illusions mimic contingency, while insisting *de re* metaphysics remains rigidly anchored to **actual origin and identity** (`and possible worlds are **stipulated counterfactual ways this world might have been**, never giant faraway telescopes!`).',
          layer5_expertFrontierAndTrap:
            '**#1 Kripke Trap (`Don’t Conflate Rigid with Persistent`):** Calling `"Hesperus"` a **Rigid Designator** does **NOT** mean `"Hesperus"` exists in *every* possible world (`Hesperus isn’t an immortal God!`)! Kripke specifies **weak rigidity**: it picks out the same object **in every world where that object exists** (`and never shifts to picking out a *different* object elsewhere`).',
          primarySource: 'Saul A. Kripke (1971), Identity and Necessity, pp. 135–164',
          recallAnchor: '**Kripke (1971):** **Rigid Designators** yield **Necessary Identity `∀x∀y(x=y → □x=y)`** + crack apart **Epistemic (`a priori/a posteriori`)** from **Metaphysical (`necessary/contingent`)**!',
        },
        {
          id: 'u2_c2',
          name: 'David Lewis (1971): Modal Realism & Counterpart Theory for Persons and Bodies',
          tier: 'Intermediate',
          simpleBasicsHi:
            'David Lewis (1971) की Modal Realism मानती है कि दूसरे possible worlds सचमुच के spacetime universes हैं, लेकिन कोई एक व्यक्ति दो दुनियाओं में एक साथ नहीं रहता (no trans-world numerical identity)। जब हम कहते हैं कि आप अपने शरीर से अलग हो सकते थे या शरीर बदल सकते थे, तो दूसरे world में आपके जैसा एक Counterpart मौजूद होता है जो आपके mind या body के हिसाब से आपसे सबसे ज़्यादा मेल खाता है।',
          simpleDeepHi:
            'Counterpart relation strict identity (=) की तरह transitive नहीं होती और संदर्भ के हिसाब से बदलती है। इसलिए असल दुनिया में Person = Body होने पर भी, जब हम ’personal traits’ पर ध्यान देते हैं तो किसी दूसरी दुनिया में आपका personal counterpart अलग शरीर में हो सकता है, जबकि ’bodily traits’ देखने पर bodily counterpart कुछ और हो सकता है — इस तरह Lewis बिना किसी विरोधाभास के Descartes की mind-body पहेली सुलझाते हैं।',
          layer1_whatIsIt:
            'In *"Counterparts of persons and their bodies"* (`1971, pp. 203–211`), **David Lewis** defends **Modal Realism** (`other possible worlds exist literally as concrete spacetime realms just as real as ours, disconnected causally`) paired with **Counterpart Theory**: NO ordinary individual literally lives across two worlds (**banning trans-world numerical identity**); instead, *"Kripke could have been a carpenter"* means a **distinct individual inside another world (`Kripke’s closest relevant counterpart`)** IS a carpenter!',
          layer2_whyItMattersAndAnalogy:
            'Imagine **Descartes’s classic mind–body puzzle**: *"Could I (`a person`) swap bodies with you tonight, leaving my old body empty or housing someone else?"* Under strict **trans-world identity (`=`)**, identity obeys **Symmetry, Reflexivity, and Transitivity** (`if A = B and A = C, then B = C — impossible if one person splits into two worlds or separates from their body!`). **David Lewis (1971)** bursts out laughing at strict trans-world `=`: **Counterpart Relations (`based on overall qualitative similarity`) are NOT symmetric, NOT transitive, and CONTEXT-SENSITIVE!** Looking at one other world, **Subject X** might be **my *personal* counterpart** (`sharing my memories/personality`) while **Subject Y** inside *that exact same world* is **my *bodily* counterpart** (`sharing my DNA/scars`)—neatly honoring *both* bodily intuition AND mind-swap conceivability without self-contradiction!',
          layer3_deepMechanism:
            'Trace **Lewis’s (`1971, pp. 203–211`) formal Counterpart machinery cleanly**:\n**(1) Four Core Postulates Rejecting Trans-World Identity:** Nothing inhabits more than one world (`world-bound individuals`). Truth of *de re* `◇Fx` means `∃w∃y (InWorld(y,w) ∧ Counterpart(y,x) ∧ Fy)`.\n**(2) Why Trans-World Identity Collapses Inside Modal Realism (`Humphrey Objection Reversed`):** If Lewis literally put **one single object** inside two concrete worlds (`having 5 fingers in w₁ and 6 fingers in w₂`), **Leibniz’s Law (`Indiscernibility of Identicals`)** explodes instantly—one entity cannot simultaneously possess 5 and 6 fingers! World-indexing or **Counterparts** saves Leibniz’s Law cleanly.\n**(3) Multiple Counterpart Relations (`Personal` vs. `Bodily`):** Even when an actual **Person (`P`)** and **Human Body (`B`)** occupy the exact same actual region (`P = B` here in the actual world!), calling `"P"` evokes the **personal-counterpart relation (`memory/character similarity`)** whereas calling `"B"` evokes the **bodily-counterpart relation (`physical history similarity`)**! Thus `P = B` (`actual constitution/identity`) *can* hold while `◇(P exists without B)` ALSO holds—**reconciling Kripkean materialism with Cartesian swap intuition!**',
          layer4_dialecticalObjections:
            '**Saul Kripke’s famous "Humphrey Objection" (`Naming and Necessity`)** charges: *"When Hubert Humphrey loses the 1968 election and sighs `I could have won`, Humphrey couldn’t care less whether **some distinct stranger named Humphrey₂ inside another universe** won—he cares about **himself**!"* **Lewis** answers sharply: caring about your counterfactual fate just *is* caring *via your counterpart representation* (`Humphrey wins vicariously through Humphrey₂`, just as wearing a raincoat protects your *future temporal stage* even though future-you isn’t numerically identical to *this exact temporal stage* under four-dimensionalism!).',
          layer5_expertFrontierAndTrap:
            '**#1 Lewis Trap (Actual Identity `P = B` vs. Modal Inconstancy):** In **Lewis (1971)**, `Person = Body` (or `Lump of Clay = Statue`) is **actually true** while modal truth diverges **NOT because `=` fails**, but because different **sortal descriptions (`"Person"` vs. `"Body"`)** trigger different **context-relative counterpart rules** (`Modal Inconstancy`)!',
          primarySource: 'David Lewis (1971), Counterparts of Persons and their Bodies, JP 68: 203–211',
          recallAnchor: '**David Lewis (1971):** No trans-world `=` (`each individual stays world-bound`); **Counterparts** aren’t transitive—enabling **Person = Body** actually while letting **personal vs. bodily counterparts diverge across worlds**!',
        },
        {
          id: 'u2_c3',
          name: 'Possible Worlds: Modal Realism (Lewis) vs. Abstractionism / Stipulation (Kripke)',
          tier: 'Advanced',
          simpleBasicsHi:
            'Unit 2 में Possible Worlds की हकीकत पर दो बिल्कुल उलटे विचार टकराते हैं: David Lewis के लिए दूसरे worlds दूर किसी सचमुच के concrete universes हैं, जो हमारी तरह ही असली हैं। वहीं Saul Kripke मज़ाक में कहते हैं कि हम किसी दूरबीन से दूसरी दुनिया में ’Nixon’ के नाम का टैग लगा आदमी नहीं खोजते — बल्कि possible worlds तो बस इसी दुनिया के संभावित हालात हैं जिन्हें हम खुद भाषा से तय (stipulate) करते हैं।',
          simpleDeepHi:
            'दोनों के बीच explanatory priority का बड़ा फर्क है: Lewis का मॉडल reductive है, जहाँ concrete possible worlds बुनियादी (primitive) हैं और उन्हीं से □ तथा ◇ को बिना circularity के explain किया जाता है (counterparts के ज़रिए)। इसके उलट Kripke का मॉडल abstractionist/primitivist है, जो modality और trans-world identity को पहले से मानकर चलता है और possible worlds को बस counterfactual स्थितियाँ मानता है।',
          layer1_whatIsIt:
            'Unit 2 splits cleanly over the **ontological status of Possible Worlds**: **David Lewis’s Extreme Concretism (`Modal Realism`: concrete causally-isolated universes just as real as Earth, reducing `□` and `◇` non-circularly to plain quantification)** versus **Saul Kripke’s Stipulation / Actualist Abstractionism (`possible worlds are NOT distant planets seen through Jules Verne telescopes—they are counterfactual ways *this* actual world might have been`)**.',
          layer2_whyItMattersAndAnalogy:
            'Look at **Kripke’s stinging joke (`1971` / `1980`)**: Philosophers talking about *"identifying Nixon in another world"* stare at possible worlds like astronomers squinting through giant telescopes hunting for a guy wearing a `"Nixon"` nametag! Kripke insists: **Possible worlds are stipulated, NOT discovered!** When I say *"Suppose Nixon had lost in 1968"*, I take **the real Richard Nixon right here** and imagine his counterfactual history—zero trans-world identification detector needed! **Lewis**, by contrast, argues stipulative *"abstractionist"* worlds secretly rely on unexplained *primitive modality* (`"consistent propositions"`), whereas his concrete pluriverse reduces `"possibly"` **eliminatively** into pure non-modal existence claims!',
          layer3_deepMechanism:
            'Compare **both architectures head-to-head**:\n**(1) Explanatory Priority (`Reductive vs. Primitivist`):**\n- **Lewis (`Reductive`):** `Possible Worlds` are ontological primitives (`concrete maximally connected spacetimes`); modal operators (`□, ◇`) get **eliminated completely** into standard `∀w / ∃w`.\n- **Kripke / Stalnaker (`Modal Primitivist / Actualist`):** `Actual world + modal truth` comes first; `"worlds"` are merely heuristic **sets of maximal propositions / counterfactual states of THIS world**.\n**(2) The Epistemological & Incredulous Stare Tradeoff:** Everyone throws the **"Incredulous Stare"** at **Lewis** (*"Wait—talking donkeys really exist concretely out there?!"*) and asks how causally isolated realms yield mathematical knowledge. Lewis answers via **"Paradise for Philosophers"**: concrete worlds cleanly buy **modality, counterfactuals (`closest world`), propositions (`sets of worlds`), and properties (`sets of individuals`)** all with ONE cheap ontological price tag!',
          layer4_dialecticalObjections:
            '**Peter van Inwagen & Plantinga** argue Lewis’s **"non-circular reduction"** still cheats subtly: how does Lewis guarantee *every* consistent possibility appears inside his multiverse without smuggling modal *consistency* (`"cannot contain square circles"`) in through the back door (`"Principle of Recombination"`)?',
          layer5_expertFrontierAndTrap:
            '**Exam Precision (`Unit 2 Core Contrast`):** Always tie **Kripke’s "Stipulated, not Discovered"** rule directly to **why Kripke accepts Trans-World Identity easily**, whereas **Lewis’s "Concrete Real Worlds"** forces **Counterpart Theory** to block Leibniz’s Law explosions!',
          primarySource: 'Saul A. Kripke (1971), pp. 146–164; David Lewis (1971), pp. 203–211',
          recallAnchor: '**Kripke:** Worlds are **stipulated counterfactual ways THIS world could be** (`accepts Rigid Trans-World Identity`). **Lewis:** Worlds are **concrete universes** (`requires Counterparts instead of Trans-World Identity`)!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Kripke’s Proof of the Necessity of Identity & A Posteriori Necessity',
          proponent: 'Saul A. Kripke',
          sourceWork: 'Identity and Necessity (1971), pp. 135–145',
          premises: [
            '**P1 (`Self-Identity Necessity`):** Every object `x` is necessarily self-identical: `∀x □(x = x)`.',
            '**P2 (`Indiscernibility of Identicals`):** If `x = y`, every property true of `x` (`including the modal property λz.□(x = z)`) holds true of `y`.',
            '**P3 (`Rigid Designation of Proper Names`):** True names like `"Hesperus"` and `"Phosphorus"` designate the exact same planet (`Venus`) across all worlds where it exists (`rigidly`).',
            '**P4 (`Empirical Discovery`):** Science established empirically (`a posteriori`) that `Hesperus = Phosphorus`.',
          ],
          bridgeRule:
            'Apply **P2** to **P1** (`yielding ∀x∀y (x = y → □(x = y))`), then instantiate with rigid terms (`P3 + P4`).',
          conclusion:
            '`□(Hesperus = Phosphorus)` is **Metaphysically Necessary** yet known strictly **A Posteriori**—shattering the traditional equation `Necessary = A Priori`.',
          classicObjection:
            '*"Surely I can conceive waking up tomorrow finding Hesperus and Phosphorus are two separate moons!"*',
          counterReply:
            'You conceive an **epistemic counterpart situation** where *some* distinct planet-pair looks like evening/morning stars (`qualitatively indistinguishable to observers`)—you do **NOT** conceive **that very planet Venus failing to equal itself**!',
          simpleSummaryHi:
            'Saul Kripke (1971) हर चीज़ के खुद से आवश्यक रूप से एक होने (`∀x □(x = x)`) और **Leibniz’s Law** को मिलाकर साबित करते हैं कि अगर `x = y` तो `□(x = y)` भी सच होगा। चूँकि `"Hesperus"` और `"Phosphorus"` दोनों **Rigid Designators** हैं जो हर संभव दुनिया में शुक्र ग्रह (Venus) को ही चुनते हैं और अनुभव से दोनों एक साबित हुए हैं, इसलिए `□(Hesperus = Phosphorus)` **Metaphysically Necessary** होते हुए भी **A Posteriori** है। अगर कोई कहे कि वह दोनों के अलग होने की कल्पना कर सकता है, तो Kripke जवाब देते हैं कि आप बस एक **epistemic counterpart** स्थिति की कल्पना कर रहे हैं जहाँ दो दूसरे दिखने में एक जैसे तारे अलग हों, न कि खुद Venus के अपने से अलग होने की।',
        },
        {
          id: 'u2_a2',
          title: 'Lewis’s Counterpart Solution to the Person–Body Modality Paradox',
          proponent: 'David Lewis',
          sourceWork: 'Counterparts of Persons and their Bodies (1971), pp. 203–211',
          premises: [
            '**P1 (`Actual Physicalism`):** In the actual world, Person `P` is identical to Human Body `B` (`P = B`).',
            '**P2 (`Swap Intuition`):** It seems intuitively possible that `P` could exist inside another body (`teletransportation / mind-swap`), or `B` survive stripped of `P`’s memories (`◇(P ≠ B)`).',
            '**P3 (`Trans-World Identity Threat`):** Under rigid trans-world identity + Leibniz’s Law, `P = B` entails `□(P = B)`, forcing materialism either to deny swap conceivability OR embrace Cartesian dualism (`P ≠ B` actually).',
            '**P4 (`Sortal-Relative Counterparts`):** Replace trans-world `=` with similarity relations: **Personal-Counterpart (`PC`)** weights psychology/memory, while **Bodily-Counterpart (`BC`)** weights physical continuity.',
          ],
          bridgeRule:
            'Let `"P"` invoke `PC` (`picking out y₁ across world w`) and `"B"` invoke `BC` (`picking out distinct body y₂ in w`) inside `w`, even though `P = B` actually!',
          conclusion:
            'Materialism preserves **`P = B` (`actual identity`)** *without* blocking intuitive modal truths like *"I (`via PC`) could inhabit a different body (`not via BC`)"*!',
          classicObjection:
            'If `P = B`, how can `□(P = B)` fail without violating Kripke’s **Necessity of Identity**?',
          counterReply:
            'Lewis keeps **strict `=`** valid (`∀x∀y(x=y → □_unimodal(x=y))` relative to ONE fixed counterpart relation!), explaining apparent divergence as **linguistic shift between two distinct counterpart filters (`PC` vs. `BC`)** triggered by different nouns (`"person"` vs. `"body"`)!',
          simpleSummaryHi:
            'David Lewis (1971) इस उलझन को सुलझाते हैं कि अगर हमारी दुनिया में व्यक्ति `P` अपने शरीर `B` के बराबर (`P = B`) है, तो ऐसा कैसे लगता है कि `P` किसी दूसरे शरीर में जा सकता है (`◇(P ≠ B)`), जबकि Kripke के हिसाब से `P = B` से `□(P = B)` निकलना चाहिए। Lewis अलग-अलग दुनियाओं में एक ही चीज़ के मौजूद होने (`trans-world identity`) के बजाय **Counterpart Relations** लाते हैं: `"Person"` बोलने पर दिमाग-याददाश्त वाला **Personal-Counterpart (`PC`)** चुना जाता है और `"Body"` बोलने पर **Bodily-Counterpart (`BC`)**। जब कोई पूछता है कि `P = B` होने पर भी `□(P = B)` कैसे टूटता है, तो Lewis साफ करते हैं कि एक तय counterpart संबंध में तो `=` अब भी अटल है, बस अलग-अलग संज्ञाएँ एक ही वाक्य में अलग similarity पैमाने चालू कर देती हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Rigid Designator',
          tradition: 'Modal Semantics (Kripke 1971)',
          literalMeaning: 'Term locked rigidly onto one referent',
          technicalMeaning:
            'An expression (`proper name, natural-kind term`) that designates the **exact same object in every possible world in which that object exists**, contrasting with non-rigid definite descriptions (`"the US President in 1970"`).',
          simpleMeaningHi:
            '**Rigid Designator** वह नाम या शब्द (`जैसे "Nixon", "Hesperus"`) है जो हर उस संभव दुनिया में ठीक उसी एक चीज़ को चुनता है जहाँ वह चीज़ मौजूद है, जबकि गैर-rigid वर्णन (`"the US President"`) अलग दुनियाओं में बदलते रहते हैं।',
          contrastTerm: 'Non-Rigid / Accidental Designator',
          sourceAnchor: 'Saul A. Kripke (1971), pp. 144–150',
        },
        {
          term: 'A Posteriori Necessity',
          tradition: 'Modal Epistemology & Metaphysics (Kripke 1971)',
          literalMeaning: 'Necessary truth discovered through empirical experience',
          technicalMeaning:
            'Propositions like `"Hesperus = Phosphorus"` or `"Water is H₂O"` that hold **necessarily in all possible worlds** yet can only be verified empirically (`not a priori from pure armchair meaning`).',
          simpleMeaningHi:
            '**A Posteriori Necessity** वे सच हैं (`जैसे "Hesperus = Phosphorus"` या `"Water = H₂O"`) जो हर संभव दुनिया में अनिवार्य रूप से सच हैं, पर जिन्हें सिर्फ बैठकर सोचने के बजाय अनुभव और विज्ञान से ही जाना जा सकता है।',
          contrastTerm: 'Contingent A Priori',
          sourceAnchor: 'Saul A. Kripke (1971), pp. 150–155',
        },
        {
          term: 'Counterpart Relation',
          tradition: 'Modal Realism (David Lewis 1971)',
          literalMeaning: 'Similarity proxy replacing trans-world identity',
          technicalMeaning:
            'A context-sensitive **similarity relation** linking an individual `x` in our world to another concrete individual `y` in world `w`; **not transitive** and **not guaranteed unique**, allowing multiple counterparts (`personal` vs. `bodily`).',
          simpleMeaningHi:
            '**Counterpart Relation** Lewis का वह लचीला समानता (similarity) संबंध है जो अलग दुनियाओं में किसी एक व्यक्ति की एक ही पहचान (`trans-world identity`) मानने की जगह काम करता है; यह transitive नहीं है और एक से अधिक भी हो सकता है।',
          contrastTerm: 'Trans-World Numerical Identity',
          sourceAnchor: 'David Lewis (1971), pp. 204–210',
        },
        {
          term: 'Origin Essentialism',
          tradition: 'Essentialist Metaphysics (Kripke 1971)',
          literalMeaning: 'Material/biological origin is necessary to an object',
          technicalMeaning:
            'Kripke’s modal thesis (`p. 155–160`) that a material artifact (`wooden table`) or organism could **not** have originated from utterly different initial matter or parents (`could not originally be made of ice`).',
          simpleMeaningHi:
            '**Origin Essentialism** Kripke का वह सिद्धांत है कि कोई भी भौतिक चीज़ (`लकड़ी की मेज़`) या जीव बिल्कुल अलग शुरुआती सामग्री (`जैसे बर्फ`) या बिल्कुल अलग माता-पिता से पैदा नहीं हो सकता था।',
          contrastTerm: 'Haecceitism / Anti-Essentialism',
          sourceAnchor: 'Saul A. Kripke (1971), pp. 155–160',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: ESSENTIAL AND ACCIDENTAL PROPERTIES
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Essential and Accidental Properties',
      whatThisUnitCovers:
        'Analyzes criteria of essence and the ontology of unactualized possibilia via **Teresa Robertson & Philip Atkins (2018)** (*"Essential vs. accidental properties"*, *Stanford Encyclopedia of Philosophy*) and **Takashi Yagisawa (2018)** (*"Possible objects"*, *Stanford Encyclopedia of Philosophy*).',
      simpleIntro:
        'You could dye your hair blue or move to another city and still remain you—those are accidental features. Yet could you have been born a teacup or a triangle? Features you cannot lose without ceasing to exist are your essential properties. Robertson and Atkins walk through the main ways philosophers define essence, contrasting the standard test (what holds in every possible world where a thing exists) with deeper non-modal definitions. Takashi Yagisawa then raises a mind-bending puzzle about nonexistent possibilities: when we say Sherlock Holmes or my unbuilt sister could have existed, are there genuinely merely possible objects waiting in the wings (possibilism), or does only what actually exists have being (actualism)?',
      simpleIntroHi:
        'आप अपने बाल नीले रंगवा सकते हैं या दूसरे शहर में बस सकते हैं, फिर भी आप ’आप’ ही रहेंगे — ये आपके Accidental गुण हैं। लेकिन क्या आप एक चाय के कप या त्रिभुज के रूप में पैदा हो सकते थे? वे गुण जिन्हें खोने पर कोई चीज़ खुद ही खत्म हो जाए, उसके Essential properties कहलाते हैं। Robertson और Atkins समझाते हैं कि philosophers इन गुणों को कैसे परिभाषित करते हैं — और क्या ’हर world में होना’ काफी है या कुछ और गहरा चाहिए। फिर Takashi Yagisawa एक अजीब पहेली उठाते हैं: जब हम कहते हैं कि मेरी अनजन्मी जुड़वाँ बहन या Sherlock Holmes हो सकते थे, तो क्या ऐसे ’merely possible objects’ कहीं सचमुच मौजूद हैं (Possibilism), या सिर्फ वही मौजूद है जो असल में है (Actualism)?',
      readingGuides: [
        {
          citation: 'Teresa Robertson and Philip Atkins, Essential vs. Accidental Properties (SEP 2018)',
          simpleTakeaway:
            'This guide unpacks how philosophers draw the boundary between traits you just happen to have—like wearing a red shirt—and traits that make you what you are. The classic test checks whether you have a trait in every possible scenario where you exist, though newer philosophers question whether mere necessity captures what essence really means.',
          deepInsight:
            'Robertson and Atkins survey modal versus non-modal characterizations of essence—tracing the shift from standard existence-entailing modal accounts (Socrates is essentially human iff he is human in every world where he exists) toward Finean definitional approaches—while reviewing debates over origin essentialism, sortal essentialism, and whether essential truths require modal reduction.',
          simpleTakeawayHi:
            'यह guide बताती है कि philosophers किसी चीज़ के मामूली गुण (जैसे लाल शर्ट पहनना) और उसके असली, जरूरी गुण (जैसे इंसान होना) के बीच लाइन कैसे खींचते हैं। पुराना तरीका यह देखता है कि क्या वह गुण हर उस possible scenario में मौजूद है जहाँ वह चीज़ है, हालांकि नए दार्शनिक सवाल उठाते हैं कि क्या सिर्फ necessity से असली essence पकड़ा जा सकता है।',
          deepInsightHi:
            'Robertson और Atkins essence के modal बनाम non-modal तरीकों की तुलना करते हैं — यानी standard existence-entailing modal परिभाषा (Socrates हर उस world में human है जहाँ वह मौजूद है) से लेकर Kit Fine के definitional दृष्टिकोण तक। इसके साथ वे origin essentialism, sortal essentialism और इस बहस की भी जांच करते हैं कि क्या essential truths को modality में reduce किया जा सकता है।',
        },
        {
          citation: 'Robertson and Atkins, Essential vs. Accidental Properties (SEP Archive URL Resource)',
          simpleTakeaway:
            'This direct encyclopedia reference accompanies the unit’s core study of essential properties, laying out clear examples of how modal logic handles quantified statements about what exists across worlds—including tricky cases where objects exist in one possible world yet never appear in another.',
          deepInsight:
            'Within the formal semantics covered in the archived Stanford Encyclopedia text, the Barcan Formula (∀x□Fx → □∀xFx) and Converse Barcan Formula (□∀xFx → ∀x□Fx) hinge on whether possible worlds share a constant domain of objects or permit variable domains, directly shaping the metaphysical debate between necessitism and contingentism.',
          simpleTakeawayHi:
            'यह encyclopedia reference इस बात के साफ उदाहरण देता है कि modal logic उन वाक्यों को कैसे संभालती है जो अलग-अलग worlds में मौजूद चीज़ों के बारे में बात करते हैं — खासकर तब जब कोई चीज़ एक world में तो हो, पर दूसरे world में कभी पैदा ही न हुई हो।',
          deepInsightHi:
            'इस Stanford Encyclopedia पाठ की formal semantics में Barcan Formula (∀x□Fx → □∀xFx) और Converse Barcan Formula (□∀xFx → ∀x□Fx) इस बात पर निर्भर करते हैं कि सभी possible worlds में objects का domain एक जैसा (constant) है या बदलता रहता है (variable) — और यही बात सीधे necessitism और contingentism की metaphysical बहस तय करती है।',
        },
        {
          citation: 'Takashi Yagisawa, Possible Objects (SEP 2018)',
          simpleTakeaway:
            'Suppose I could have had a twin sister, even though in reality I am an only child. When I talk about that unbuilt sister, am I referring to some shadowy possible person out there, or just describing how our actual world could have gone differently? Yagisawa contrasts thinkers who welcome possible objects with actualists who refuse.',
          deepInsight:
            'Yagisawa analyzes the clash between actualism—everything that exists is actual—and possibilism—there are non-actual possible objects. Assessing Meinongian non-existent objects, Williamson’s necessitism, and modal-dimensional realism, he demonstrates how variable-domain quantified modal logic forces actualists to paraphrase away apparent reference to merely possible individuals.',
          simpleTakeawayHi:
            'मान लीजिए मैं इकलौता बच्चा हूँ, पर मेरी एक जुड़वाँ बहन हो सकती थी। जब मैं उस अनजन्मी बहन की बात करता हूँ, तो क्या मैं किसी धुंधली possible दुनिया की असली लड़की की तरफ इशारा कर रहा हूँ, या बस यह बता रहा हूँ कि हमारी असल दुनिया अलग ढंग से जा सकती थी? Yagisawa उन लोगों की बहस दिखाते हैं जो possible objects को मानते हैं बनाम वे Actualists जो उन्हें नकारते हैं।',
          deepInsightHi:
            'Yagisawa Actualism (जो कुछ भी मौजूद है वह actual है) और Possibilism (कुछ non-actual possible objects भी हैं) के बीच के टकराव का विश्लेषण करते हैं। Meinongian non-existent objects, Williamson के necessitism और modal-dimensional realism का आकलन करते हुए वे दिखाते हैं कि variable-domain quantified modal logic कैसे actualists को मजबूर करती है कि वे केवल संभावित वस्तुओं के संदर्भों को paraphrase करके समझाएँ।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Robertson & Atkins (2018): Modal vs. Non-Modal Characterizations of Essence',
          tier: 'Basic',
          simpleBasicsHi:
            'Robertson & Atkins (2018) के मुताबिक Essential property वह गुण है जिसके बिना कोई चीज़ रह ही नहीं सकती (जैसे Socrates का human होना), जबकि Accidental property वह है जिसे वह खो या बदल सकता है (जैसे कुर्ता पहनना)। अगर हम नादानी से मान लें कि ’F हर world में सच हो (□Fx)’, तो कोई भी इंसान कभी किसी चीज़ को essential नहीं रख पाएगा क्योंकि हम सभी कई worlds में पैदा ही नहीं हुए; इसलिए बेहतर modal test कहता है ’हर उस world में F हो जहाँ x मौजूद है’ — □(∃y(y=x) → Fx)।',
          simpleDeepHi:
            'लेकिन इस conditional modal test में भी एक बड़ी कमज़ोरी है: ’2 + 2 = 4 होना’ या ’पत्थर न होना’ जैसे trivial necessary गुण भी हर किसी के essential बन जाते हैं! इससे बचने के लिए Sortal Essentialism (किसी चीज़ का बुनियादी प्रकार) और Origin Essentialism (किस माता-पिता या सामग्री से बनी) जैसे असली object-level मानदंड सामने आते हैं, जो Quine के ’Mathematical Cyclist’ जैसी पहेलियों को भी हल करते हैं।',
          layer1_whatIsIt:
            'In *"Essential vs. accidental properties"* (`SEP, 2018`), **Teresa Robertson & Philip Atkins** map the classic divide between **Essential properties (`traits an object cannot exist without, e.g. Socrates being human`)** and **Accidental properties (`traits an object could gain or lose while remaining itself, e.g. Socrates wearing a tunic`)**, comparing **Existential Modal** definitions (`□(Ex → Fx)`) against **Categorical Modal (`□Fx`)** and **Deflationary / Non-Modal (`Finean`)** accounts.',
          layer2_whyItMattersAndAnalogy:
            'Think carefully! Is **"existing"** an essential property of **Socrates**? Watch what happens if we naively define *"`F` is essential to `x` iff `□Fx` (`Socrates has F in ALL worlds`)"*: since Socrates dies or never gets conceived in plenty of worlds, Socrates would have **ZERO essential properties** except trivial logical tricks! Tweaking the formula to **Existential Necessity (`□(Exists(x) → Fx)`**: *"In every world where Socrates exists, he has `F`"*), saves `"human"` and `"not a fried egg"`—yet instantly backfires by making **universal mathematical/trivial properties (`"being such that 2+2=4"`, `"not being Eiffel Tower"`, `"existing!"`)** falsely count as Socrates’s `"essence"`!',
          layer3_deepMechanism:
            'Master **Robertson & Atkins’s (`2018`) core typology of Essentialisms**:\n**(1) Modal Formula Tests & Counterexamples:**\n- *Categorical (`□Fx`):* Fails for contingent beings (`nobody exists in every world`).\n- *Conditional / Existential (`□(∃y(y=x) → Fx)`):* Admits **Trivial Necessities (`2+2=4`)** and **Haecceitistic (`being identical to Socrates`)** fluff—setting up **Kit Fine’s (1994)** demolition in Unit 4!\n**(2) Substantive Varieties of Essentialism:**\n- **Sortal Essentialism (`Wiggins, Brody`):** Every individual belongs essentially to its fundamental kind (`"cat"`, `"human"` — losing it destroys the thing).\n- **Origin Essentialism (`Kripke, McGinn`):** Material origin (`particular sperm/egg or hunk of wood`) is necessary (`though **Sufficiency of Origin** triggers Chisholm/Chandler Paradoxy chains: if oak-table `T` could differ by 1% wood, step-by-step `S4` transitivity wrongly turns `T` into totally unrelated wood unless accessibility isn’t transitive!`).\n- **Individuative Essence vs. Kind Essence:** *What makes Socrates a human (`kind`)* vs. *what uniquely separates Socrates from Plato (`Haecceity` or `thisness`)*.',
          layer4_dialecticalObjections:
            '**Quine’s "Mathematical Cyclist Paradox" (`Word & Object`)**: If **Mathematicians** are necessarily rational (`not two-legged`) and **Cyclists** are necessarily two-legged (`not rational`), then **being both** leaves *x* conflicting unless essences attach directly to **things, NOT descriptions**! **Robertson & Atkins** explain Quine’s trap cleanly exposes **Conventionalist linguistic essentialism**—forcing realists to specify *object-level* sortal/origin anchors rather than职业/role labels (`"cyclist"` is plainly accidental!).',
          layer5_expertFrontierAndTrap:
            '**#1 Essentialism Trap (`Notice Sortal ≠ Haecceity`):** Being **human (`kind essence`)** is essential to Socrates yet *shared with Plato*; a **Haecceity (`being identical to Socrates`)** individuates Socrates alone—and debate rages whether **pure non-qualitative haecceities** count as genuine `"essences"` or cheap logical tautologies!',
          primarySource: 'Teresa Robertson & Philip Atkins (2018), Stanford Encyclopedia of Philosophy',
          recallAnchor: '**Robertson & Atkins (2018):** Existential modal essence (`□(Ex → Fx)`) beats categorical `□Fx` yet admits trivial `2+2=4`; **Sortal & Origin Essentialisms** defeat Quine’s *Cyclist* via real object-level kinds!',
        },
        {
          id: 'u3_c2',
          name: 'Takashi Yagisawa (2018): Actualism, Possibilism & Possible Objects',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Takashi Yagisawa (2018) पूछते हैं कि जब आप कहते हैं ’मेरी एक बेटी हो सकती थी जो असल में कभी हुई ही नहीं’, तो ’वह’ किसकी तरफ इशारा करता है? Possibilists कहते हैं कि हमारे quantifier (∃) में unactualized possible objects भी आते हैं और ’actual’ शब्द बस ’यहाँ’ या ’अभी’ जैसा एक indexical है; इसके उलट Actualists मानते हैं कि असल दुनिया के बाहर कोई भी चीज़ सचमुच मौजूद नहीं है।',
          simpleDeepHi:
            'Yagisawa तीन मुख्य पक्ष दिखाते हैं: (1) Actualists (जैसे Plantinga/Adams) ’केवल संभावित चीजों’ को असल दुनिया के abstract propositions या uninstantiated haecceities से paraphrase करते हैं; (2) Possibilists या Meinongians non-actual objects को स्वीकार करते हैं; और (3) Timothy Williamson का Necessitism मानता है कि हर चीज़ necessarily मौजूद है, बस कुछ चीज़ें contingently non-concrete होती हैं।',
          layer1_whatIsIt:
            'In *"Possible objects"* (`SEP, 2018`), **Takashi Yagisawa** examines the fierce ontological dispute over **Merely Possible Objects (`possibilia`: Sherlock Holmes, my unborn twin sister, a golden mountain)**: **Actualists (`Plantinga, Adams, Williamson`)** maintain **everything that exists is actual (`there are NO non-actual merely possible things`)**, whereas **Possibilists (`Lewis, Meinongian/noneist variations, Yagisawa`)** hold **possibilia genuinely belong in our widest domain of quantification (`∃x`)** even though they fail to inhabit our actual world!',
          layer2_whyItMattersAndAnalogy:
            'Try translating one utterly ordinary English sentence into clean logic: **"There could have been a daughter I never actually had—and she might have been a violinist."** If **Actualism (`"only actual things exist"`)** reads the quantifier strictly over actual people here on Earth, *who* is `"she"`? Not me, not my cat, not the Eiffel Tower! **Possibilists (`Lewis 1986; Yagisawa 2018`)** reply cleanly: quantify freely over **all possible worlds’ denizens** (`∃x ◇(x is my violin-playing daughter)`), and distinguish **Existence (`broad logical domain`)** from **Actuality (`indexical trait of standing in OUR world`)**! **Actualists**, terrified of ghosts cluttering reality, try replacing unactualized babies with **abstract uninstantiated haecceities/properties (`"properties that *could* have been exemplified"`)** instead!',
          layer3_deepMechanism:
            'Trace **Yagisawa’s (`2018`) three pivotal distinctions**:\n**(1) Three Camps on `Possibilia`:**\n- **Actualism (`Realist Ersatz`):** Only actual entities exist (`strict ∃ = Actual`); *"mere possibilities"* get modeled via actual **abstract propositions / uninstantiated haecceities (`Plantinga`)**.\n- **Modal Realism / Concrete Possibilism (`Lewis`):** Concrete other worlds & their residents exist unconditionally (`"actual"` merely means *here*, like `"now"`!).\n- **Modal Meinongianism / Noneism (`Priest, Routley`):** Quantification ranges beyond existence (`some objects, like golden mountains, have properties without existing anywhere!`).\n**(2) The Problem of Fictional & Empty Possibilities (`"Could Sherlock exist?"`):** Fictional names lack unique biological/origin anchors (`Kripke` calls `"Holmes"` **non-referring** even in counterfactual worlds because dozens of incompatible detectives could match Doyle’s story!).\n**(3) Necessitism (`Timothy Williamson`):** A radical twist on Actualism claiming **necessarily everything necessarily exists (`□∀x□∃y(y=x)`)**—things like *"my unborn twin"* actually **exist right now** as **non-concrete actual objects** (`merely lacking spatial mass`), saving constant-domain **S5**!',
          layer4_dialecticalObjections:
            'Both **Actualists** (`attacking Possibilism for bloating ontology with invisible Pegasus/twin-armies`) and **Possibilists** (`attacking Plantinga’s Ersatzism for inventing shadowy "uninstantiated individual essences" almost indistinguishable from ghostly possibilia!`) accuse each other of smuggling *possibilia* under new paint (`e.g. **"haecceities of non-existents"**` look curiously non-actual without real referents!).',
          layer5_expertFrontierAndTrap:
            '**Key Conceptual Trap (`Existence vs. Actuality`):** For **Possibilists (`Lewis`)**, `"actually exists"` is **narrower** than `"exists (`broad sense across worlds`)"`; for **Actualists**, `"exists"` and `"actually exists"` coincide—so Actualists must rewrite `"could have been something new"` WITHOUT quantifying `∃x ¬Actual(x)` (`unless taking Williamson’s Necessitism!`)!',
          primarySource: 'Takashi Yagisawa (2018), Possible Objects, Stanford Encyclopedia of Philosophy',
          recallAnchor: '**Yagisawa (2018):** **Actualism** (`only actual objects exist`) vs. **Possibilism** (`∃ includes unactualized possible objects`; **"actual"** is merely indexical) vs. **Necessitism (`Williamson`)** (`contingently non-concrete actual objects`)!',
        },
        {
          id: 'u3_c3',
          name: 'Barcan Formula (BF), Converse Barcan (CBF) & Variable-Domain Semantics',
          tier: 'Advanced',
          simpleBasicsHi:
            'Quantified modal logic में Actualism बनाम Possibilism की लड़ाई दो मशहूर सूत्रों में सिमट जाती है: Barcan Formula (BF: ◇∃x Fx → ∃x ◇Fx) और Converse Barcan Formula (CBF: ∃x ◇Fx → ◇∃x Fx)। सोचिए: अगर यह संभव है कि कोई पंखों वाला घोड़ा (winged horse) मौजूद हो (◇∃x Fx), तो BF कहेगा कि अभी असल में ही कोई ऐसी चीज़ मौजूद है जो पंखों वाला घोड़ा बन सकती थी (∃x ◇Fx) — जो आम समझ के खिलाफ लगता है!',
          simpleDeepHi:
            'Kripke (1963) की model theory इसका साफ कारण दिखाती है: अगर हर possible world में objects का Domain बिल्कुल एक जैसा रहे (constant domain), तो BF और CBF दोनों हमेशा सच होते हैं। लेकिन Variable-Domain semantics में अगर दूसरे accessible worlds में नए objects जुड़ सकते हैं (D(w′) ⊈ D(w)) तो BF fail हो जाता है, और अगर कोई असल object किसी दूसरे world में पैदा ही न हो (D(w) ⊈ D(w′)) तो CBF fail हो जाता है।',
          layer1_whatIsIt:
            'Quantified modal logic crystallizes the Actualism–Possibilism war inside two legendary axioms: the **Barcan Formula (`BF: ∀x □Fx → □∀x Fx`, equivalently `◇∃x Fx → ∃x ◇Fx`)** and the **Converse Barcan Formula (`CBF: □∀x Fx → ∀x □Fx`, equivalently `∃x ◇Fx → ◇∃x Fx`)**—which **Ruth Barcan Marcus (`1946`)** proved in constant-domain S5, yet **Saul Kripke (`1963`)** famously blocked using **Variable-Domain World Semantics**!',
          layer2_whyItMattersAndAnalogy:
            'Test **BF (`◇∃x Fx → ∃x ◇Fx`)** against plain common sense! Let `Fx` = *"x is my unborn sister"* (`or "x is a flying winged horse"`):\n- **Antecedent (`◇∃x Fx`):** *"It is **possible** that there exists a winged horse (`or another child my parents didn’t have`)."* — **TRUE!**\n- **Consequent (`∃x ◇Fx`):** *"There **actually exists RIGHT NOW** some specific object `x` (`check your kitchen!`) which could have been a winged horse!"* — **ABSURD to Actualists!** (Unless **Necessitism** says non-concrete shadows exist right here, or **Possibilism** treats `∃` over all worlds!) Conversely, **CBF (`□∀x Fx → ∀x □Fx`)** fails if an object `a` in our world **fails to exist in some accessible world `w`** (`where `a` isn’t even in `w`’s domain to satisfy `Fa`!`).',
          layer3_deepMechanism:
            'Lock down the **exact model-theoretic correspondence (`Kripke 1963; Yagisawa 2018`)**:\n**(1) Constant Domain (`Domain(w₁) = Domain(w₂)` everywhere):** **Both BF and CBF hold automatically!** Why? If everything exists in *every* world (`like Williamson’s Necessitism` or `Lewis’s cross-world actualized quantifier`), shifting `∃` outside `◇` never changes who counts!\n**(2) Variable-Domain Kripke Semantics (`each world w has its own domain D(w)`):**\n- **`CBF` validates *Anti-Monotonicity* (`D(w) ⊆ D(w′)` — "Increasing Domains"):** Everything here exists in every accessible counterfactual world (`no object ever fails to exist!`); if worlds can *shrink* (`someone in w doesn’t exist in w′`), `CBF` fails.\n- **`BF` validates *Anti-Expansion* (`D(w′) ⊆ D(w)` — "Decreasing Domains"):** Accessible worlds cannot spawn *new* unactualized residents (`so ◇∃x Fx forces x inside actual D(w)!`).\n- Therefore, genuine **Contingent Actualism** (`things *could* fail to exist AND *new* things could have existed!`) requires rejecting **BOTH `BF` and `CBF`** (`via Kripke’s variable domains + Serious Actualism`)!',
          layer4_dialecticalObjections:
            '**Timothy Williamson (`2013`, *Modal Logic as Metaphysics*)** counters boldly: abandoning **BF** and **CBF** cripples higher-order modal logic (`turning constant-domain S5 into messy patchwork free-logic`)! Hence Williamson bites the bullet—embracing **Constant Domains + Necessitism**: every possible person **exists necessarily**, merely contingently *non-concrete* when un-conceived!',
          layer5_expertFrontierAndTrap:
            '**#1 Formal Logic Trap (`Swapping BF & CBF Domain Conditions!`):** Memorize carefully:\n- **`BF` (`∀x□Fx → □∀xFx` / `◇∃ → ∃◇`)** = **NO NEW THINGS (`D(w′) ⊆ D(w)`)** (`accessible worlds can’t grow bigger than actual world!`).\n- **`CBF` (`□∀xFx → ∀x□Fx` / `∃◇ → ◇∃`)** = **NO LOST THINGS (`D(w) ⊆ D(w′)`)** (`actual objects can’t vanish from accessible worlds!`). Reversing these two containment arrows (`⊆`) is the #1 exam blunder!',
          primarySource: 'Takashi Yagisawa (2018), SEP; Robertson & Atkins (2018), SEP',
          recallAnchor: '**Barcan (`◇∃ → ∃◇`)**: Accessible worlds add **NO new objects (`D(w′) ⊆ D(w)`)**! **Converse Barcan (`□∀ → ∀□`)**: Actual objects **never disappear (`D(w) ⊆ D(w′)`)**! **Kripke Variable Domains** reject both!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Robertson & Atkins’s Counterexample Against Pure Modal Definitions of Essence',
          proponent: 'Teresa Robertson & Philip Atkins (synthesizing Fine & Dunn)',
          sourceWork: 'Essential vs. Accidental Properties (2018), SEP',
          premises: [
            '**P1 (`Existential Modal Criterion`):** A property `F` is essential to `x` iff `□(Exists(x) → Fx)` (`x` cannot exist without `F`).',
            '**P2 (`Trivial Necessary Co-Occurrence`):** In every possible world where Socrates exists, `2 + 2 = 4`, Socrates is `self-identical`, and Socrates is `not the Taj Mahal`.',
            '**P3 (`Explanatory Intransparency`):** Intuitively, arithmetic truth `2+2=4` and not-being-a-marble-mausoleum tell us *zero* about **what Socrates fundamentally is** (`his nature`).',
          ],
          bridgeRule:
            'An acceptable definition of **Essence** cannot treat utterly irrelevant universal truths as defining an individual’s core nature (`hyperintensional failure`).',
          conclusion:
            'Even the upgraded **Existential Modal** formula (`□(Ex → Fx)`) is **too coarse-grained (`intensional`)** to capture **Essence** (`motivating Kit Fine’s Unit 4 hyperintensional turn`).',
          classicObjection:
            'Add a **"sparse / intrinsic property" filter** to `□(Ex → Fx)` so trivial extrinsic facts (`2+2=4`, `not Taj Mahal`) get disqualified cleanly!',
          counterReply:
            'Even **intrinsic or seemingly sparse properties** still smuggle non-essential necessary consequences (`e.g. "Socrates’s brain exists" OR "Socrates ∈ {Socrates}"` — which involves *just* Socrates and his singleton set! — proved fatal in **Kit Fine 1994**)!',
          simpleSummaryHi:
            'Robertson और Atkins (2018) दिखाते हैं कि **Existential Modal Essence** (`□(Exists(x) → Fx)`) भी **Essence** को ठीक से नहीं पकड़ पाती, क्योंकि हर उस दुनिया में जहाँ Socrates मौजूद हैं, `2 + 2 = 4` सच है और Socrates `ताजमहल नहीं` हैं। लेकिन गणित का नियम या किसी इमारत से अलग होना Socrates के बुनियादी स्वभाव (**essence**) के बारे में कुछ भी नहीं बताता। अगर कोई इस फार्मूले में केवल "intrinsic या sparse" गुणों की शर्त जोड़कर बचाव करना चाहे, तो भी वह फेल होता है क्योंकि `"Socrates ∈ {Socrates}"` या ऐसे ही अनचाहे जरूरी संबंध फिर भी अंदर घुस आते हैं—जो Unit 4 में **Kit Fine** के बदलाव की जमीन तैयार करता है।',
        },
        {
          id: 'u3_a2',
          title: 'The Actualist Refutation of the Barcan Formula (`BF`) via Alien Possibilities',
          proponent: 'Saul Kripke / Actualist Variable-Domain Theorists (surveyed by Yagisawa 2018)',
          sourceWork: 'Possible Objects (2018), SEP',
          premises: [
            '**P1 (`Barcan Formula Equiv.`):** `◇∃x Fx → ∃x ◇Fx` (`If it’s possible that something is F, there actually is something which might be F`).',
            '**P2 (`Contingent Non-Existent Possibility`):** Ludwig Wittgenstein died childless (`let Fx = "x is a biological child of Wittgenstein"`). Plainly, Wittgenstein *could* have fathered a child (`◇∃x Fx` is TRUE).',
            '**P3 (`Actualist Quantifier Commitment`):** Actualists hold `∃x` ranges strictly over **actually existing objects (`D(w₀)`)**. No existing entity right here in the universe (`not me, not Einstein, not any atom`) *could* have been Wittgenstein’s biological child (`unless taking controversial non-concrete ghosts!`).',
          ],
          bridgeRule:
            'True Antecedent (`P2`) + False Consequent (`P3`) under Actualist variable-domain semantics falsifies the conditional (`P1`).',
          conclusion:
            '**Contingent Actualism** must **reject the Barcan Formula (`BF`)** and allow counterfactual world domains to **expand beyond actual objects (`D(w′) ⊈ D(w₀)`)**.',
          classicObjection:
            '**Timothy Williamson (`Necessitism`):** Wrong! One actual **non-concrete individual** *presently exists right now* (`merely lacking spatial flesh`) who *could* have become Wittgenstein’s child (`saving BF and constant-domain S5`)!',
          counterReply:
            'Invoking millions of silent **non-concrete yet actual people** (`including non-concrete unicorns and golden mountains!`) stretches **"actual existence"** until Actualism becomes virtually indistinguishable from **Possibilism**!',
          simpleSummaryHi:
            'Contingent **Actualism** के अनुसार हमारा `∃x` सिर्फ **असली (actual)** दुनिया की चीज़ों पर चलता है; चूँकि Wittgenstein के कोई संतान नहीं हुई, इसलिए `◇∃x Fx` (`संभव था कि उनकी कोई संतान होती`) सच है पर हमारी दुनिया में कोई ऐसा व्यक्ति नहीं जो उनका बच्चा हो सकता था (`¬∃x ◇Fx`), जिससे **Barcan Formula (`BF`)** गलत साबित होता है। इसके जवाब में **Timothy Williamson (`Necessitism`)** कहते हैं कि संभावित लोग अभी भी हमारे बीच **non-concrete** रूप से *actually* मौजूद हैं, जिस पर Actualists का कहना है कि हजारों बिना शरीर वाले वास्तविक इंसानों और यूनिकॉर्न को मानना "actual existence" के सीधे अर्थ को जरूरत से ज़्यादा खींच देता है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Existential Modal Essence',
          tradition: 'Analytic Modal Metaphysics (Robertson & Atkins 2018)',
          literalMeaning: 'Necessary conditional on the object’s existence',
          technicalMeaning:
            'The classical modal formula defining `F` as essential to `x` iff **`□(Exists(x) → Fx)`** (`"necessarily, whenever x exists, x has F"`), upgrading `□Fx` for contingent things yet failing hyperintensional tests.',
          simpleMeaningHi:
            '**Existential Modal Essence** (`□(Exists(x) → Fx)`) बताता है कि `F` तब `x` का अनिवार्य गुण है जब `x` के होने पर `F` हमेशा साथ हो—जो `□Fx` की तुलना में नश्वर चीज़ों को बचाता तो है, पर `Finean` सूक्ष्मताओं में फेल हो जाता है।',
          contrastTerm: 'Finean Real-Definition Essence',
          sourceAnchor: 'Robertson & Atkins (2018), SEP',
        },
        {
          term: 'Sortal vs. Origin Essentialism',
          tradition: 'Aristotelian & Kripkean Metaphysics',
          literalMeaning: 'Essential kind vs. essential starting origin',
          technicalMeaning:
            '**Sortal Essentialism** (`substance-kind`) holds an object belongs essentially to its fundamental kind (`"human"`, `"oak"`), while **Origin Essentialism** holds an object essentially derives from its original matter/gametes.',
          simpleMeaningHi:
            '**Sortal Essentialism** चीज़ को उसकी बुनियादी किस्म (`"human", "oak"`) से जोड़ता है, जबकि **Origin Essentialism** उसकी शुरुआती उत्पत्ति (माता-पिता या मूल सामग्री) से—दोनों ही आकस्मिक गुणों से अलग हैं।',
          contrastTerm: 'Accidental Property / Haecceitism',
          sourceAnchor: 'Robertson & Atkins (2018), SEP',
        },
        {
          term: 'Actualism vs. Possibilism',
          tradition: 'Modal Ontology (Yagisawa 2018)',
          literalMeaning: 'Only the actual exists vs. mere possibilities also exist',
          technicalMeaning:
            '**Actualism** maintains everything in our widest existential domain is **actual (`¬∃x ¬Actual(x)`)**; **Possibilism** (`e.g. Lewis`) holds non-actual **possibilia** also genuinely belong in our ontological domain.',
          simpleMeaningHi:
            '**Actualism** कहता है कि अस्तित्व में मौजूद हर चीज़ वास्तविक (actual) है (`¬∃x ¬Actual(x)`), जबकि **Possibilism (`Lewis`)** केवल संभावित चीज़ों (`possibilia`) को भी सबसे बड़े `∃x` के दायरे में गिनता है।',
          contrastTerm: 'Necessitism (Williamson) / Meinongianism',
          sourceAnchor: 'Takashi Yagisawa (2018), SEP',
        },
        {
          term: 'Barcan Formula (BF) & Converse (CBF)',
          tradition: 'Quantified Modal Logic (Barcan / Kripke / Yagisawa)',
          literalMeaning: 'Commuting universal/existential quantifiers across □ and ◇',
          technicalMeaning:
            '**BF:** `∀x□Fx → □∀xFx` (`equivalent to ◇∃xFx → ∃x◇Fx`, enforcing **no increasing domains**); **CBF:** `□∀xFx → ∀x□Fx` (`enforcing **no shrinking domains**`).',
          simpleMeaningHi:
            '**Barcan Formula (`BF`: `∀x□Fx → □∀xFx`)** नई बाहरी चीज़ों के बढ़ने पर रोक लगाता है (`no increasing domains`), जबकि **Converse Barcan Formula (`CBF`)** मौजूदा चीज़ों के गायब होने पर (`no shrinking domains`)—और दोनों बदलते दायरे वाले **Variable-Domain Semantics** से टकराते हैं।',
          contrastTerm: 'Variable-Domain Semantics (Kripke 1963)',
          sourceAnchor: 'Takashi Yagisawa (2018), SEP',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: ESSENCE AND MODALITY
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Essence and Modality',
      whatThisUnitCovers:
        'Completes the course’s post-modal turn from **possible-worlds reductionism** to **Neo-Aristotelian Essentialism and Powers** via **Kit Fine (1994)** (*"Essence and modality"*, *Philosophical Perspectives* 8: 1–16) and **Barbara Vetter (2011)** (*"Recent work: Modality without possible worlds"*, *Analysis* 71(4): 742–754).',
      simpleIntro:
        'For decades, philosophers treated possible worlds as the ultimate toolbox for explaining essence: something is essential to Socrates just in case he has it in every possible world where he lives. In Unit 4, two influential thinkers flip that picture upside down. First, Kit Fine presents an unforgettable puzzle: Socrates necessarily belongs to the mathematical set containing only Socrates, yet being inside a set clearly has nothing to do with what Socrates essentially is! Essence comes first, and necessity flows from it. Then Barbara Vetter takes the revolution further: instead of relying on mysterious alternate worlds at all, why not explain possibility and necessity directly through the real-world powers and dispositions of everyday things?',
      simpleIntroHi:
        'दशकों तक philosophers ने possible worlds को essence समझाने का सबसे बड़ा औज़ार माना: Socrates के लिए कोई चीज़ essential तब होती है जब वह हर उस world में हो जहाँ Socrates है। Unit 4 में दो असरदार thinkers इस पूरी तस्वीर को उलट देते हैं। पहले Kit Fine एक न भूलने वाली पहेली रखते हैं: Socrates हर उस दुनिया में mathematical set {Socrates} का हिस्सा ज़रूर है जहाँ वह रहता है, पर किसी set का member होना भला Socrates की असली पहचान कैसे हो सकता है! पहले Essence आती है, और उसी से necessity निकलती है। फिर Barbara Vetter इस क्रांति को आगे बढ़ाती हैं: दूर की नकली दुनियाओं की बजाय, हम रोज़ की चीज़ों की असली powers और dispositions (जैसे कांच का टूटने का गुण) से ही possibility और necessity क्यों न समझाएँ?',
      readingGuides: [
        {
          citation: 'Kit Fine, Essence and Modality (1994)',
          simpleTakeaway:
            'Fine offers a clean knock-out against defining essence purely through necessity. Necessarily, whenever Socrates exists, the set containing Socrates also exists—yet belonging to a math set obviously does not define who Socrates is! Instead of reducing essence to possible worlds, Fine treats essence like a thing’s real definition, from which necessity follows.',
          deepInsight:
            'Fine’s asymmetry argument using Socrates and the singleton {Socrates} refutes modal reductionism: although □(Socrates exists → Socrates ∈ {Socrates}) holds, being a member of {Socrates} is no part of Socrates’s essence, whereas containing Socrates is essential to {Socrates}. Fine proposes a neo-Aristotelian reversal, grounding metaphysical necessity in constitutive real definitions.',
          simpleTakeawayHi:
            'Fine इस विचार को साफ तौर पर खारिज करते हैं कि essence को सिर्फ necessity से समझाया जा सकता है। यह सच है कि जहाँ भी Socrates होगा, वहाँ {Socrates} नाम का set भी ज़रूर होगा — लेकिन एक mathematical set में होना Socrates के असली स्वरूप का हिस्सा बिल्कुल नहीं है! Fine essence को किसी चीज़ की ’real definition’ मानते हैं, जिससे necessity बाद में निकलती है।',
          deepInsightHi:
            'Socrates और उसके singleton set {Socrates} के बीच की asymmetry से Fine modal reductionism को गलत साबित करते हैं: यद्यपि □(Socrates exists → Socrates ∈ {Socrates}) सच है, फिर भी {Socrates} का सदस्य होना Socrates के essence में नहीं आता, जबकि Socrates को अपने अंदर रखना {Socrates} के essence में आता है। इसलिए Fine एक neo-Aristotelian मोड़ देते हुए metaphysical necessity की नींव constitutive real definitions पर रखते हैं।',
        },
        {
          citation: 'Barbara Vetter, Recent Work: Modality without Possible Worlds (2011)',
          simpleTakeaway:
            'Why invent invisible alternate universes just to explain that a glass vase can break? Vetter reviews a growing movement that explains possibility using real capacities right here in the actual world: the vase can break simply because fragility is already built into its glass structure. Reality’s own powers do the work.',
          deepInsight:
            'Vetter surveys new actualist dispositional accounts of modality that eliminate possible-worlds machinery in favor of localized potentialities, powers, and causal dispositions. By anchoring metaphysical possibility in what actual objects have the capacity to do or undergo, powers dispositionalism offers a naturalistic alternative alongside Finean essentialism, though it faces challenges accounting for global or non-causal necessities.',
          simpleTakeawayHi:
            'यह समझाने के लिए कि एक कांच का फूलदान टूट सकता है, अदृश्य दूसरे ब्रह्मांड क्यों गढ़े जाएँ? Vetter एक नए आंदोलन की समीक्षा करती हैं जो possibility को हमारी इसी असल दुनिया की क्षमताओं से समझाता है: फूलदान इसलिए टूट सकता है क्योंकि उसके कांच में टूटने की ताकत (fragility) पहले से मौजूद है। असल दुनिया की powers ही काफी हैं।',
          deepInsightHi:
            'Vetter modality के नए actualist dispositional सिद्धांतों का सर्वेक्षण करती हैं, जो possible worlds की मशीनरी छोड़कर localized potentialities, powers और causal dispositions को आधार बनाते हैं। वास्तविक वस्तुओं की क्षमताओं में metaphysical possibility की जड़ें जमाकर powers dispositionalism, Fine के essentialism के साथ एक naturalistic विकल्प देता है, हालांकि global या non-causal necessities को समझाने में इसके सामने चुनौतियाँ आती हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Kit Fine (1994): Refuting Modal Reductionism via Socrates & {Socrates}',
          tier: 'Basic',
          simpleBasicsHi:
            'Kit Fine (1994) ने 20वीं सदी की इस पुरानी सोच को तोड़ दिया कि ’Essence को Necessity से परिभाषित किया जा सकता है’। उनका मशहूर उदाहरण है Socrates और सेट {Socrates}: हर possible world में जहाँ Socrates होता है, वहां सेट {Socrates} में Socrates ज़रूर होता है — पर क्या आप कहेंगे कि ’एक mathematical set का member होना’ Socrates के इंसान होने की बुनियादी परिभाषा है? बिल्कुल नहीं!',
          simpleDeepHi:
            'Fine चार बड़े counterexamples देते हैं — जैसे {Socrates}, ’Eiffel Tower से अलग होना’, और ’2+2=4 का सच होना’ — जो दिखाते हैं कि modal परिभाषा □(Ex → Fx) ज़रूरत से ज़्यादा मोटी (coarse-grained) है क्योंकि वह एक-तरफा निर्भरता नहीं पकड़ पाती। इसलिए Fine Aristotle के रास्ते पर लौटकर कहते हैं कि Essence (’Real Definition’ — कोई चीज़ असल में क्या है) पहले आती है, और Metaphysical Necessity (□) उन्हीं चीज़ों के स्वभाव से निकलती है।',
          layer1_whatIsIt:
            'In his landmark paper *"Essence and modality"* (`1994, pp. 1–16`), **Kit Fine** overthrows 20th-century modal orthodoxy cleanly: philosophers assumed **Essence** could be defined away via **Metaphysical Necessity (`□`)** (`"F is essential to x iff necessarily if x exists, x has F"`). Fine proves by devastating **asymmetry counterexamples**—chiefly **Socrates and his singleton set `{Socrates}`**—that **Necessity is MUCH wider than Essence**, forcing us to define **Modality in terms of Essence**, NEVER Essence in terms of Modality!',
          layer2_whyItMattersAndAnalogy:
            'Look closely at **Socrates** (`a bearded Athenian philosopher`) and **`{Socrates}`** (`the abstract set whose lone member is Socrates`). By standard set-theory necessity:\n1. In every world where **Socrates** exists, **`{Socrates}` automatically contains Socrates** (`□(Exists(Socrates) → Socrates ∈ {Socrates})`)!\n2. Conversely, in every world where **`{Socrates}`** exists, it **contains Socrates** (`□(Exists({Socrates}) → Socrates ∈ {Socrates})`).\nWait a second! Look at the asymmetry inside **what they *ARE***:\n- It belongs completely to **what `{Socrates}` IS (`its real definition/essence`)** to have Socrates as its member (`you cannot define `{Socrates}` without mentioning Socrates!`).\n- Yet it has **ZERO place inside what Socrates IS (`human, mortal philosopher`)** to mention mathematical set-brackets `{ }`!! Socrates isn’t *essentially a set-member*—set-membership merely shadows him necessarily! Plain modal `□` (`seeing identical true-in-all-worlds profiles`) is **stone blind** to this razor-sharp directional **essence asymmetry**!',
          layer3_deepMechanism:
            'Audit **all four Finean counterexamples (`1994, pp. 4–10`)** and his positive **Neo-Aristotelian definition**:\n**(1) Four Knockdown Counterexamples Against `Essence = □(Ex → Fx)`:**\n- *Socrates & Singleton `{Socrates}`:* Symmetrical necessity, strictly one-way essence (`{Socrates}` essentially contains Socrates; Socrates does NOT essentially belong to `{Socrates}`!).\n- *Socrates & Distinctness from the Eiffel Tower (`Socrates ≠ Tower`):* Necessarily, whenever Socrates exists he differs from the Eiffel Tower (`if both exist`), yet **Eiffel Tower** forms zero part of Socrates’s nature!\n- *Socrates & Pure Mathematical/Logical Truth (`2 + 2 = 4`):* `□(Ex → 2+2=4)` holds trivially without saying anything *about* Socrates.\n- *Socrates & Universal Disjunctions (`human ∨ Eiffel Tower`):* Necessity stays blind to relevance.\n**(2) Fine’s Positive Copernican Revolution (`pp. 9–14`):** Treat **Essence (`□_x p` — *"it is true in virtue of the identity/nature of `x` that `p`"*)** as our irreducible **Real-Definition** primitive (`à la Aristotle`!). Then **Metaphysical Necessity** falls out cleanly as **just a special case of Essence**: **`p` is Metaphysically Necessary (`□p`) iff `p` is true in virtue of the natures/essences of *ALL* objects collectively!** (`Logic/Mathematics` stems from *logical/number natures*; `"Hesperus = Phosphorus"` stems from *Venus’s identity*!)',
          layer4_dialecticalObjections:
            '**Modal Defenders (`Cowling, Della Rocca, Wildman`)** try patching modalism (`requiring "sparse intrinsic predicates"` or `"necessity relative to `x`"`), OR complain that **"true in virtue of the identity of `x`"** itself smuggles vague intuition (`"who decides which truths belong to Socrates’s Real Definition?"`). **Fine** replies that **philosophical definitions (`e.g. defining a triangle as a three-sided polygon, NOT as satisfying Fermat’s theorem`)** already deploy hyperintensional *nature-talk* reliably across logic, math, and science!',
          layer5_expertFrontierAndTrap:
            '**#1 Finean Trap (`Don’t Say Fine Rejects Modal Truth!`):** **Kit Fine** does **NOT** deny `□(Socrates ∈ {Socrates})` is **necessarily true**! He embraces its necessity fully (`calling it **Consequential / Derivative Necessity** grounded in `{Socrates}`’s nature, NOT Socrates’s`)—proving **Necessity is *grounded in Essence*** (`Essence → □`), flipping post-Kripkean modal reduction (`□ → Essence`) upside down!',
          primarySource: 'Kit Fine (1994), Essence and Modality, Philosophical Perspectives 8: 1–16',
          recallAnchor: '**Kit Fine (1994):** **`{Socrates}`**, **`≠ Eiffel Tower`**, and **`2+2=4`** refute `Essence = □` (`too coarse-grained!`); **Essence (`Real Definition`)** comes **FIRST**, and **Metaphysical Necessity (`□`)** is derivative (`true in virtue of all things’ natures`)!',
        },
        {
          id: 'u4_c2',
          name: 'Barbara Vetter (2011): Modality Without Possible Worlds via Dispositions',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Barbara Vetter (2011) दिखाती हैं कि कैसे कई आधुनिक दार्शनिक (जैसे Borghini, Williams, Jacobs और खुद Vetter) बिना किसी possible worlds के भी ’क्या संभव है (◇)’ समझाते हैं। अगर एक नाज़ुक कांच का फूलदान सुरक्षित अलमारी में रखा है, तो ’यह टूट सकता है’ इसलिए सच नहीं है कि किसी और ब्रह्मांड में इसका जुड़वाँ टूट रहा है — बल्कि इसलिए सच है क्योंकि अभी इसी असल कांच में टूटने की real disposition या potentiality मौजूद है!',
          simpleDeepHi:
            'Vetter तीन dispositionalist मॉडलों की तुलना करती हैं और बताती हैं कि ’potentiality’ को सीधा ’if-then conditional’ मान लेने पर ’masking’ (जैसे बबल-रैप में लपेटा कांच न टूटे तो क्या वह fragile नहीं?) की दिक्कत आती है। इसलिए वे potentiality को ज़्यादा बुनियादी (primitive) गुण मानती हैं, हालांकि बिना किसी कारण या वस्तु से जुड़ी global logical necessities को इससे समझाना अभी भी एक चुनौती बना हुआ है।',
          layer1_whatIsIt:
            'In *"Recent work: Modality without possible worlds"* (`2011, pp. 742–754`), **Barbara Vetter** maps the radical **Dispositionalist (`Powers / Potentiality`)** campaign (`Andrea Borghini & Neil Williams`, `Jonathan Jacobs`, `Barbara Vetter`) to explain **metaphysical possibility (`◇`) and necessity (`□`)** purely from **localized causal powers and potentialities actually possessed by worldly objects**—dispensing cleanly with BOTH **David Lewis’s parallel concrete universes** AND **ghostly abstract propositions**!',
          layer2_whyItMattersAndAnalogy:
            'When a fragile crystal vase sits safely on your shelf (`never dropped!`), why is **"The vase can break"** true right now? **Possible-Worlds Metaphysics** forces you to tour imaginary other worlds hunting for a shattered duplicate vase! **Vetter (2011) & Dispositionalists** shout: *"Stop flying to imaginary planets! The truthmaker sits **right inside the crystal molecular lattice on your shelf (`its fragility / potentiality to break`)**!"* Just as **Kit Fine (`1994`)** anchors modality in **what things *ARE* (`essences`)**, **Dispositionalists** anchor modality in **what actual things *CAN DO* (`powers/dispositions`)**!',
          layer3_deepMechanism:
            'Compare **the three Dispositionalist models surveyed cleanly in Vetter (2011, pp. 742–754)**:\n**(1) Borghini & Williams (`2008` — Dispositional Properties):** `"Possibly P"` (`◇P`) holds iff **at least one actual existing object possesses a disposition whose manifestation would bring about `P`** (`building possibility outward from actual dispositions; defining □P via ¬◇¬P`).\n**(2) Jonathan Jacobs (`2010` — Powerful Qualities / Truthmakers):** Rejects mere formal semantics in favor of **Truthmaker Theory**: an object’s concrete **powers (`directed toward counterfactual conditionals`)** *directly make* counterfactuals and `◇P` true without quantifying over alternate realms.\n**(3) Barbara Vetter (`2011 / 2015` — Potentiality Instead of Conditional `Stimulus → Manifestation`):** Standard *"If struck, it breaks"* disposition analyses crash against **finks, masks (`bubble-wrapped vase!`), and spontaneous nuclear decay (`no stimulus!`)**! Vetter replaces `Stimulus–Manifestation` with **graded single-track Potentiality (`"x has the potential to φ"` — e.g. `"vase has potential to break"`, `"radium has potential to decay"`)**—yielding an **actualist, localized, quantitative modal operator!**',
          layer4_dialecticalObjections:
            'Three sharp critiques challenge Dispositionalists (**Vetter 2011, pp. 748–753**):\n- **"Too Few Dispositions / Unconnected Possibilities" Objection:** *What actual object on Earth holds a "disposition" for **"There could have been twice as many stars (`alien laws of physics`)"**?* (`No existing quark has a built-in power to abolish itself or spawn completely alien physics!`).\n- **"Global Dispositions / Iterated Modality (`◇◇P`)":** Even if a lump isn’t fragile *now*, maybe it **could have been fragile (`2nd-order potentiality`)**—so Dispositionalists invoke **the Universe itself** or **iterated joint potentialities** (`creating tension with strictly local common-sense powers!`).',
          layer5_expertFrontierAndTrap:
            '**#1 Vetter Nuance (`Why Potentiality > Conditional Dispositions`):** Remember why **Barbara Vetter** critiques earlier *conditional disposition* models (`Borghini & Williams`): **Masks** (`packing foam stops a fragile glass from breaking even when dropped!`) and **untriggered capacities (`spontaneous radioactive decay`)** prove **naked Potentiality (`capacity to M`)** captures `◇` cleanly without needing brittle `"if struck"` triggers!',
          primarySource: 'Barbara Vetter (2011), Analysis 71(4): 742–754',
          recallAnchor: '**Vetter (2011):** **Modality without Possible Worlds** (`Borghini–Williams, Jacobs, Vetter`) anchors **`◇P` inside actual powers/potentialities**, fighting **Masks (`Potentiality > Conditional`)** & **"Too Few Dispositions"**!',
        },
        {
          id: 'u4_c3',
          name: 'Finean Essentialism vs. Powers Dispositionalism: Two Non-World Foundations of Modality',
          tier: 'Expert',
          simpleBasicsHi:
            'Kit Fine (1994) और Barbara Vetter (2011) आज की actualist metaphysics के दो मजबूत खंभे हैं, जो ’पहले possible worlds, फिर सब कुछ’ वाले नज़िए को पलट देते हैं। पानी (H₂O) का उदाहरण लीजिए: Fine पूछते हैं ’पानी का H₂O होना क्यों ज़रूरी (□) है?’ और जवाब पानी की अंदरूनी परिभाषा (Real Definition / Essence) में पाते हैं; वहीं Vetter पूछती हैं ’नमक पानी में क्यों घुल सकता (◇) है?’ और जवाब उनकी असल causal powers में पाती हैं।',
          simpleDeepHi:
            'दोनों एक दूसरे की कमियों को पूरा करते दिखते हैं: Fine का essentialism logical, mathematical और identity वाली necessities (□) को बड़े सलीके से समझाता है, लेकिन दुनिया की कच्ची संभावनाओं (contingent ◇) पर कम बोलता है। इसके उलट Vetter का powers dispositionalism causal laws और बदलाव की संभावनाओं (◇) को असल दुनिया की शक्तियों से जोड़ता है, जिससे Aristotle की परंपरा आधुनिक रूप में लौट आती है।',
          layer1_whatIsIt:
            'Synthesizing **Kit Fine (1994)** and **Barbara Vetter (2011)** reveals the twin wings of **21st-century Actualist Metaphysics**: both overthrow **"Possible Worlds First"** reductionism, replacing external multiverse talk with **immanent, actual-world anchors**—either **Static/Constitutive Real Definitions (`Fine`: what an object *IS*, grounding necessity `□`)** or **Dynamic/Causal Potentialities (`Vetter`: what an object *CAN DO*, grounding possibility `◇`)**.',
          layer2_whyItMattersAndAnalogy:
            'Consider **Water (`H₂O`)**:\n- Ask **Kit Fine (`1994`)**: *"Why is `Water = H₂O` necessary?"* He looks inside **Water’s real definition (`Essence`)**—being composed of Hydrogen and Oxygen constitutes **what water IS**, making `□(Water = H₂O)` flow out effortlessly (`yet refusing `{H₂O}` membership into water’s essence!`).\n- Ask **Barbara Vetter (`2011`)**: *"Why can Water dissolve salt (`◇Dissolves`), or why couldn’t Water suddenly freeze at 1000°C at 1 atm?"* She looks inside **H₂O’s chemical potentialities (`Powers`)**—polarity and hydrogen-bonding capacities inside real water molecules ground **possibility (`◇`)** and its dual **necessity (`□ = ¬◇¬`)** right here on Earth!',
          layer3_deepMechanism:
            'Evaluate **how Fine and Vetter divide and complement modal explanation**:\n**(1) Asymmetric Strengths (`Necessity vs. Possibility`):**\n- **Fine’s Essentialism (`□`-first):** Shines at **logical, mathematical, identity, and set-theoretic necessities** (`2+2=4`, `Socrates ∈ {Socrates}`, `Hesperus = Phosphorus`), where physical `"dispositions"` look strained (*does the number `2` literally have a causal power to add up to `4`?!*).\n- **Vetter’s Potentiality (`◇`-first):** Shines at **nomological, causal, and everyday contingent possibilities** (*breakable glasses, free human choices, natural kinds’ causal laws*), avoiding Fine’s occasional risk of treating pure logic as enough to fix material contingencies (`where `Essence` mostly explains `what MUST hold`, rarely `all contingent alternatives`!`).\n**(2) Joint Victory Over Lewis (`Explanatory Intimacy`):** Both charge **David Lewis’s Modal Realism** with **alienation** (`akin to Kripke’s Humphrey complaint`): whether `◇(I speak Hindi)` holds depends on **my own vocal/cognitive potentiality (`Vetter`)** or **human essence (`Fine`)**, NEVER on some isolated doppelgänger living trillions of dimensions away!',
          layer4_dialecticalObjections:
            'Critics push **Fine–Vetter Hybrids (`e.g. Tahko, Lowe`)**: if we combine **Essence (`fixing identity/logic`)** + **Powers (`fixing physical possibility`)**, doesn’t Modal Metaphysics sacrifice **Lewis’s single unified ontological parameter (`one multiverse buys □, ◇, laws, properties`)** for two separate Aristotelian primitives (`Forms/Essences` + `Potencies/Powers`)?',
          layer5_expertFrontierAndTrap:
            '**Final Synthesis Trap (`Modality ≠ Possible Worlds!`):** Across Units 1–4, notice the majestic historical arc: **Quine (1953)** worried modality trapped logic inside dark *"Aristotelian Essentialism"* → **Kripke (1971) & Lewis (1971)** tamed modality using **Possible Worlds** → **Fine (1994) & Vetter (2011)** turned back to **Aristotle (`Essence & Potentiality`)**—proving Quine was *right* that modality rests on essence/powers, yet *wrong* to fear it!',
          primarySource: 'Kit Fine (1994), pp. 1–16; Barbara Vetter (2011), pp. 742–754',
          recallAnchor: '**Fine (`Essence → □`) + Vetter (`Potentiality → ◇`)**: Together reclaim Aristotle against possible-worlds reductionism—uniting **what things ARE (`logic/identity`)** with **what things CAN DO (`causal laws/possibilities`)**!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Kit Fine’s `{Socrates}` Argument Refuting Modal Accounts of Essence',
          proponent: 'Kit Fine',
          sourceWork: 'Essence and Modality (1994), pp. 4–10',
          premises: [
            '**P1 (`Modal Definition of Essence`):** Suppose `F` is essential to `x` iff `□(Exists(x) → Fx)` (`Modalism`).',
            '**P2 (`Set-Theoretic Necessity`):** By standard set theory, necessarily if Socrates exists then `{Socrates}` exists and contains Socrates (`□(Exists(Socrates) → Socrates ∈ {Socrates})`).',
            '**P3 (`Modal Prediction`):** By **P1 & P2**, Modalism predicts `being a member of {Socrates}` is **essential to Socrates** (`symmetrical with `{Socrates}` essentially containing Socrates`).',
            '**P4 (`Asymmetry Intuition`):** Intuitively, having Socrates as sole member belongs to the **real definition / essence of `{Socrates}`**, yet having `{ }` set-brackets formed around him has **zero place inside Socrates’s own essence**!',
          ],
          bridgeRule:
            'Counterexample falsifies `□(Ex → Fx)` as sufficient for essence (`reinforced by `Socrates ≠ Eiffel Tower` and `2+2=4``).',
          conclusion:
            '**Essence cannot be reduced to Metaphysical Necessity (`□`)**; conversely, `□` reduces cleanly to **truth in virtue of the essences of all things**.',
          classicObjection:
            'Refine Modalism by excluding *impure/extrinsic* properties (`such as mentioning `{Socrates}` or `Eiffel Tower``) so only **intrinsic necessary properties** count as essential!',
          counterReply:
            'Even **purely intrinsic or logically closed traits** fail: `being human or not-being-human` is intrinsic yet non-explanatory, and **Socrates being a member of `{Socrates}`** isn’t excluded cleanly without already begging what belongs to *Socrates’s* intrinsic nature (`Fine 1994, p. 7–8`)!',
          simpleSummaryHi:
            'Kit Fine (1994) Modalism (`□(Exists(x) → Fx)`) को एक मशहूर **hyperintensional** उदाहरण से तोड़ते हैं: `Socrates` और उनका singleton set `{Socrates}` हर संभव दुनिया में साथ ही मौजूद रहते हैं, इसलिए Modalism के हिसाब से दोनों की essence में एक-दूसरे का होना बराबर आना चाहिए। लेकिन हमारी सीधी समझ बताती है कि Socrates का होना `{Socrates}` की **real definition / essence** में आता है, जबकि `{Socrates}` का सदस्य होना Socrates के इंसान होने या उनके स्वभाव में बिल्कुल नहीं आता। बाहरी या अशुद्ध गुण हटाने की कोशिश करने पर भी `Socrates ताजमहल नहीं हैं` या तार्किक रूप से बंद गुण फँसाते रहते हैं, इसलिए **Essence** पहले आता है और `□` उसी से निकलता है।',
        },
        {
          id: 'u4_a2',
          title: 'The Dispositionalist Argument for Actualist Modality Without Worlds',
          proponent: 'Barbara Vetter (synthesizing Borghini–Williams & Jacobs)',
          sourceWork: 'Recent Work: Modality without Possible Worlds (2011), Analysis 71(4): 742–754',
          premises: [
            '**P1 (`Actualism Principle`):** Truths about what is physically/metaphysically possible **here (`"this glass can break"`)** should be grounded in **actual concrete reality**, not disconnected Lewisian universes or abstract propositions.',
            '**P2 (`Irreducible Dispositions / Potentialities`):** Objects genuinely possess **localized potentialities (`"fragility"`, `"solubility"`, `"radium decay potential"`)** even when never manifested.',
            '**P3 (`Reduction of ◇ to Potentiality`):** `◇P` holds because actual objects jointly possess **potentialities (`or iterated potentialities`)** whose realization produces `P`; **`□P`** follows as `¬◇¬P`.',
          ],
          bridgeRule:
            'Parsimony + Truthmaker Actualism favors grounding modal operators inside already-needed physical **powers/potentialities** rather than multiplying entire parallel worlds.',
          conclusion:
            '**Potentiality (`Vetter`)** anchors **metaphysical possibility (`◇`) and necessity (`□`)** strictly inside actual worldly objects **without possible worlds**.',
          classicObjection:
            '**"Too Few Dispositions" & "Alien Worlds" Objection:** How can actual particles hold a disposition for *"totally alien laws of physics (`or double the initial mass of the universe`)"*?',
          counterReply:
            'Either deny that metaphysically disconnected *"alien laws"* count as genuine *de re* possibilities (`revising `S5` intuitions along scientific essentialism!`) OR attribute maximally general **universal potentialities** to the total cosmos (`Vetter 2011, pp. 750–752`).',
          simpleSummaryHi:
            'Barbara Vetter (2011) और उनके साथी बिना समानांतर दुनियाओं (possible worlds) के ही `◇` और `□` को हमारे अपने संसार की ठोस चीज़ों में मौजूद **Dispositions / Potentialities** (`जैसे काँच का टूटने की क्षमता`) पर टिकाते हैं। चूँकि जो शक्तियाँ हमें भौतिक विज्ञान में पहले से माननी हैं उन्हीं से `◇P` समझ आ जाता है, यह तरीका काफी किफायती और Actualist है। इसके सामने सबसे बड़ा हमला **"Too Few Dispositions / Alien Worlds"** का है कि हमारे यहाँ के कण उन बिल्कुल अनजान भौतिक नियमों की संभावना कैसे पैदा करेंगे जो यहाँ मौजूद ही नहीं हैं—जिसका जवाब Vetter या तो यह कहकर देती हैं कि ऐसी बिल्कुल कटी हुई "alien" बातें असली *de re* संभावना ही नहीं हैं, या फिर संयुक्त/क्रमिक क्षमताओं (iterated potentialities) को बढ़ाकर देती हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Finean Real Definition (Essence)',
          tradition: 'Neo-Aristotelian Metaphysics (Kit Fine 1994)',
          literalMeaning: 'What a thing is by its own nature',
          technicalMeaning:
            'The primitive **hyperintensional** account of what an object fundamentally *is* (`□_x p`: `"p holds in virtue of x’s identity"`), strictly finer-grained than `□` and serving as the explanatory ground of metaphysical necessity.',
          simpleMeaningHi:
            '**Finean Real Definition (Essence)** वह मूल **hyperintensional** समझ है कि कोई चीज़ अपनी पहचान से असल में *क्या है* (`□_x p`), जो `□` से कहीं ज़्यादा बारीक है और खुद आवश्यकता को जन्म देती है।',
          contrastTerm: 'Modal Reductionism of Essence',
          sourceAnchor: 'Kit Fine (1994), pp. 9–15',
        },
        {
          term: 'The `{Socrates}` Asymmetry Counterexample',
          tradition: 'Post-Modal Metaphysics (Kit Fine 1994)',
          literalMeaning: 'One-way essence despite two-way modal necessity',
          technicalMeaning:
            'Socrates and his singleton set `{Socrates}` necessarily co-exist (`□`), yet **having Socrates** belongs strictly to `{Socrates}`’s essence while **being a member of `{Socrates}`** does NOT belong to Socrates’s essence.',
          simpleMeaningHi:
            '**The `{Socrates}` Asymmetry Counterexample** दिखाता है कि `Socrates` और `{Socrates}` हमेशा साथ रहते हुए भी (दोतरफा `□`) केवल एकतरफा essence रखते हैं: Socrates होना `{Socrates}` का सार है, पर `{Socrates}` में होना Socrates का नहीं।',
          contrastTerm: 'Symmetrical Co-Necessity',
          sourceAnchor: 'Kit Fine (1994), pp. 4–5',
        },
        {
          term: 'Potentiality (vs. Conditional Disposition)',
          tradition: 'Dispositionalist Modality (Barbara Vetter 2011)',
          literalMeaning: 'Localized, non-conditional capacity to be or do',
          technicalMeaning:
            'A graded **one-place modal property** (`"potential to M"`, e.g. `"to break"`) immune to Stimulus-Masking (`unlike brittle "if struck, breaks"` conditionals) used by Vetter to define `◇` without possible worlds.',
          simpleMeaningHi:
            '**Potentiality** Vetter का एक-पक्षीय गुण (`"टूटने की क्षमता"`) है जो `"अगर चोट लगी तो टूटेगा"` जैसी शर्तों के बिना सीधे काम करता है, जिससे **Masking** और अपने आप होने वाले radioactive क्षय की दिक्कतें बच जाती हैं।',
          contrastTerm: 'Simple Conditional Analysis (Lewis)',
          sourceAnchor: 'Barbara Vetter (2011), pp. 746–753',
        },
        {
          term: 'Alien Possibility / "Too Few Dispositions"',
          tradition: 'Anti-Actualist Objections (Vetter 2011)',
          literalMeaning: 'Possibilities with zero actual disposition-bearers',
          technicalMeaning:
            'Counterfactual scenarios involving entirely alien particles, different physical constants, or larger cosmic totalities whose possibility seems ungrounded by any **actual worldly object’s** causal power.',
          simpleMeaningHi:
            '**Alien Possibility / "Too Few Dispositions"** वे काल्पनिक दुनियाएँ हैं जहाँ हमारे यहाँ से बिल्कुल अलग कण या भौतिक नियम हों—जिनकी संभावना को आज की दुनिया की वास्तविक शक्तियों से समझाना Dispositionalism की सबसे कड़ी परीक्षा है।',
          contrastTerm: 'Iterated Joint Potentiality',
          sourceAnchor: 'Barbara Vetter (2011), pp. 749–752',
        },
      ],
    },
  ],

  assessments: {
    mcqs: [
      // UNIT 1 (Indices: 0, 1, 2, 3, 0 -> A:2, B:1, C:1, D:1)
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'von Fintel (2005): Modal Base vs. Ordering Source',
        sourceAnchor: 'Kai von Fintel (2005), pp. 21–25',
        stem: 'In **Kai von Fintel’s (2005)** Kratzerian semantics for natural-language modals (`must, might, ought`), how are diverse **modal flavors (`Epistemic, Deontic, Circumstantial`)** unified without treating `"must"` as multiple unrelated words?',
        stemHi: '**Kai von Fintel (2005)** के Kratzerian अर्थशास्त्र में, `"must"` को कई अलग-अलग शब्द माने बिना उसके अलग **modal flavors (`Epistemic, Deontic, Circumstantial`)** को एक साथ कैसे जोड़ा जाता है?',
        options: [
          'The modal keeps one quantificational force (`necessity = ∀, possibility = ∃`) while conversational context supplies two parameters: a **Modal Base (`f`)** and an **Ordering Source (`g`)**.',
          'Each flavor (`deontic`, `epistemic`, `physical`) requires its own separate dictionary entry sharing accidental spelling.',
          'All English modals express strictly **alethic logical necessity (`□`)** once spoken aloud outside legal courts.',
          'Natural-language modals lack quantificational truth conditions entirely and function merely as emotional imperatives.',
        ],
        optionsHi: [
          'Modal शब्द हमेशा एक ही मात्रा (`necessity = ∀, possibility = ∃`) रखता है, जबकि बातचीत का संदर्भ दो चीजें देता है: **Modal Base (`f`)** और **Ordering Source (`g`)**।',
          'हर flavor (`deontic`, `epistemic`, `physical`) के लिए शब्दकोश में अलग-अलग संयोगी शब्द रखने पड़ते हैं।',
          'अदालत के बाहर बोलते ही सभी अंग्रेजी modals केवल तार्किक आवश्यकता (`□`) बताने लगते हैं।',
          'प्राकृतिक भाषा के modals में कोई सच-झूठ की शर्त नहीं होती और वे केवल भावनात्मक आदेश होते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**von Fintel (2005, pp. 21–25)** explains Angelika Kratzer’s landmark analysis: `"must"` stays univocally **universal (`∀`)**, while context fills **`f` (`Modal Base`: relevant background facts/evidence)** and **`g` (`Ordering Source`: laws/ideals ranking accessible worlds)**.',
        teachingTakeaway: 'One quantificational engine (`∀`/`∃`) + two contextual parameters (`f`, `g`).',
        explanationHi:
          '**von Fintel (`2005, pp. 21–25`)** दिखाते हैं कि Angelika Kratzer के मॉडल में `"must"` हमेशा universal (`∀`) रहता है, और संदर्भ से मिलने वाले **`f` (तथ्य/सबूत)** तथा **`g` (कानून/आदर्श)** मिलकर अलग-अलग अर्थ निकालते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Accidental Polysemy Error',
            whyTempting: 'Confuses diverse contextual uses with distinct dictionary meanings.',
            refutation: 'Rejecting accidental polysemy across modal flavors is Kratzer–von Fintel’s core thesis.',
          },
          2: {
            trapName: 'Alethic Uniformity Fallacy',
            whyTempting: 'Treats textbook logic necessity as universal speech.',
            refutation: 'Real conversation heavily uses restricted Epistemic, Deontic, and Bouletic modals, rarely unrestricted alethic `□`.',
          },
          3: {
            trapName: 'Pure Non-Cognitivist Distortion',
            whyTempting: 'Assumes deontic modals eliminate truth conditions.',
            refutation: 'Descriptive epistemic modals like `"It must have rained"` carry genuine contextual truth conditions.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Quine (1953): Three Grades of Modal Involvement',
        sourceAnchor: 'W. V. O. Quine (1953), pp. 65–81',
        stem: 'In **W. V. O. Quine’s *"Three grades of modal involvement"* (`1953`)**, which exact logical leap forces modal logic into **Aristotelian Essentialism** via **Referential Opacity**?',
        stemHi: '**W. V. O. Quine के *"Three grades of modal involvement"* (`1953`)** में कौन-सी सटीक तार्किक छलांग **Referential Opacity** के जरिए modal logic को **Aristotelian Essentialism** की ओर धकेलती है?',
        options: [
          '**Grade 1:** Attaching the metalinguistic predicate `"is-necessary"` directly to quoted closed sentences.',
          '**Grade 3:** Quantifying into modal contexts (`e.g. ∃x □(x > 7)`) across opaque boundaries.',
          '**Grade 2:** Applying `"□"` purely to unquantified closed propositional formulas.',
          'Defining **Epistemic Possibility** via speaker evidence in everyday English conversation.',
        ],
        optionsHi: [
          '**Grade 1:** उद्धरण चिह्नों (quotes) में रखे बंद वाक्यों पर `"is-necessary"` नाम का predicate लगाना।',
          '**Grade 3:** अपारदर्शी (opaque) modal सीमाओं के पार `□` के अंदर तक variables को बाँधना (`e.g. ∃x □(x > 7)`)।',
          '**Grade 2:** बिना quantifier वाले बंद वाक्यों के आगे केवल `"□"` लगाना।',
          'आम अंग्रेजी बातचीत में वक्ता के सबूत के आधार पर **Epistemic Possibility** तय करना।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Quine (`1953, pp. 65–81`)** traces **Grade 1** (`predicate on sentence quotes`), **Grade 2** (`statement operator on closed propositions`), and **Grade 3** (`quantifying-in: binding variables from outside □ to inside □`). Only **Grade 3** demands treating properties as **essentially belonging to bare objects regardless of description**!',
        teachingTakeaway: '**Grade 1 (`Quotes`) → Grade 2 (`Operator`) → Grade 3 (`Quantifying-In = Essentialism`)**.',
        explanationHi:
          '**Quine (`1953, pp. 65–81`)** दिखाते हैं कि Grade 1 और Grade 2 से तो काम चल सकता है, लेकिन **Grade 3** (`quantifying-in`, यानी बाहर के `∃x` से `□` के अंदर `x` को बाँधना) में वर्णन से हटकर खुद चीज़ के अनिवार्य गुण मानने पड़ते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Grade 1 Safe-Zone Mistake',
            whyTempting: 'Notices Quine’s skepticism toward analyticity.',
            refutation: 'Grade 1 stays harmlessly extensional inside metalinguistic quotation without singular quantifying-in.',
          },
          2: {
            trapName: 'Unquantified Grade 2 Confusion',
            whyTempting: 'Assumes all uses of symbol `□` trigger essentialism.',
            refutation: 'Grade 2 modifies closed propositions and avoids singular variable binding across `□` (`though relying on analyticity`).',
          },
          3: {
            trapName: 'Author/Unit Misattribution',
            whyTempting: 'Links speaker evidence with formal modal grades.',
            refutation: 'Conversational epistemic modals belong to **von Fintel (2005)**, not Quine’s 1953 formal paper.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Referential Opacity: 9 vs. The Number of Planets',
        sourceAnchor: 'W. V. O. Quine (1953), pp. 68–76',
        stem: 'Consider Quine’s famous substitution failure:\n`1. □(9 > 7)` (`True`)\n`2. 9 = the number of planets` (`True`)\n`3. □(the number of planets > 7)` (`False`)\nWhat does the breakdown of step `(3)` demonstrate?',
        stemHi: 'Quine की इस मशहूर गड़बड़ी पर गौर करें:\n`1. □(9 > 7)` (`True`)\n`2. 9 = the number of planets` (`True`)\n`3. □(the number of planets > 7)` (`False`)\nतीसरे कदम `(3)` के गलत निकलने से क्या साबित होता है?',
        options: [
          'Astronomers miscounted Jupiter’s moons in 1953, rendering empirical identity `9 = planets` strictly illogical.',
          'First-order arithmetic (`>`) is itself an inconsistent formal language.',
          'Modal operator **`□`** creates a **referentially opaque context** where co-referential terms fail **salva veritate** substitution.',
          'Number `9` possesses different numeric magnitudes depending upon which galaxy an observer inhabits.',
        ],
        optionsHi: [
          '1953 में खगोलशास्त्रियों ने बृहस्पति के चंद्रमा गलत गिने थे, जिससे `9 = planets` अतार्किक हो गया।',
          'सामान्य अंकगणित (`>`) खुद में एक विरोधाभासी भाषा है।',
          'Modal operator **`□`** एक **referentially opaque context** बनाता है जहाँ एक ही चीज़ को बताने वाले दो शब्दों को आपस में बदलने से सच सुरक्षित नहीं रहता (`salva veritate` फेल होता है)।',
          'अलग-अलग आकाशगंगाओं में जाने पर संख्या `9` का मान बदल जाता है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'When replacing `"9"` with `"the number of planets"` (`referring identically to 9`!) flips `□(9 > 7)` from **True** to **False**, **`□`** proves **referentially opaque** (`violating extensional substitutivity salvo veritate`).',
        teachingTakeaway: '**Opacity** = identical reference fails to guarantee preserved truth inside `□`.',
        explanationHi:
          'जब `"9"` की जगह उसी को बताने वाला शब्द `"the number of planets"` रखने से `□(9 > 7)` सच से झूठ हो जाता है, तो साफ हो जाता है कि **`□`** एक **referentially opaque** घेरा है जहाँ साधारण प्रतिस्थापन नियम काम नहीं करते।',
        distractorAnalysis: {
          0: {
            trapName: 'Empirical Planet-Count Distraction',
            whyTempting: 'Recalls astronomy updates from 9 to 8 planets.',
            refutation: 'Even with 8 planets (`post-Pluto`), `"8 = number of planets"` reproduces the exact same opacity (`8 > 7`!).',
          },
          1: {
            trapName: 'Arithmetic Collapse Error',
            whyTempting: 'Blames the comparison relation `>` rather than modal scope.',
            refutation: 'Pure non-modal arithmetic (`9 > 7`) stays completely extensional and consistent.',
          },
          3: {
            trapName: 'Physical Relativization Error',
            whyTempting: 'Treats numeric magnitude as location-relative.',
            refutation: '`9 > 7` never changes across galaxies; the **contingency of planetary astronomy** causes the *de dicto* falsehood.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'De Dicto vs. De Re Modal Distinction',
        sourceAnchor: 'Kai von Fintel (2005); W. V. O. Quine (1953)',
        stem: 'Evaluate the following statements about ***De Dicto*** and ***De Re*** modality:\n1. *De Dicto* necessity (`□∃x Fx`) evaluates the truth of a **closed proposition** inside modal scope.\n2. *De Re* necessity (`∃x □Fx`) attributes a **necessary property directly to an object**, regardless of how it is described.\n3. Resolving `"The number of planets > 7"` via wide-scope ***De Re*** (`[ιx: Px] □(x > 7)`) preserves truth, yet still commits the logician metaphysically to **essential properties of objects**.\n\nWhich are **CORRECT**?',
        stemHi: '***De Dicto*** और ***De Re*** modality के बारे में इन कथनों को जाँचिए:\n1. *De Dicto* necessity (`□∃x Fx`) modal दायरे के भीतर एक पूरे **बंद कथन** के सच को परखती है।\n2. *De Re* necessity (`∃x □Fx`) किसी चीज़ के वर्णन की परवाह किए बिना **सीधे उस वस्तु पर** एक आवश्यक गुण लगाती है।\n3. wide-scope ***De Re*** (`[ιx: Px] □(x > 7)`) से `"number of planets > 7"` की सच्चाई व्याकरण में तो बच जाती है, पर तर्कशास्त्री पर फिर भी **वस्तुओं के essential गुण** मानने की जिम्मेदारी आ जाती है।\nइनमें से कौन-से सही हैं?',
        options: [
          'Only 1',
          'Only 1 and 2',
          'Only 2 and 3',
          '1, 2, and 3',
        ],
        optionsHi: [
          'केवल 1',
          'केवल 1 और 2',
          'केवल 2 और 3',
          '1, 2, और 3',
        ],
        correctIndex: 3,
        correctExplanation:
          'All three capture Unit 1 accurately: **1** defines *de dicto*, **2** defines *de re*, and **3** summarizes **Smullyan/Kripke’s syntactic scope defense (`wide-scope de re`)** *plus* **Quine’s lasting insight** that *de re* objectual modality assumes essentialism (`later embraced by Kripke & Fine`).',
        teachingTakeaway: 'Scope logic salvages syntax cleanly (`3`), leaving real *de re* metaphysics center-stage.',
        explanationHi:
          'तीनों कथन Unit 1 के निचोड़ को सही दिखाते हैं: पहले दो *de dicto* व *de re* की परिभाषा हैं, और तीसरा बताता है कि Smullyan/Kripke के scope सुधार के बावजूद *de re* के लिए असली **essential properties** की जरूरत खत्म नहीं होती।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted De Re & Scope Synthesis',
            whyTempting: 'Recognizes textbook definition `(1)` safely.',
            refutation: 'Omits *de re* definition `(2)` and Quine/Smullyan synthesis `(3)`.',
          },
          1: {
            trapName: 'Missed Syntactic-Metaphysical Split',
            whyTempting: 'Hesitates over whether scope rescues metaphysics too.',
            refutation: 'Statement `(3)` is equally true (`exact takeaway bridging Quine to Kripke`).',
          },
          2: {
            trapName: 'Skipped Propositional De Dicto',
            whyTempting: 'Over-focuses purely on objectual variables.',
            refutation: 'Statement `(1)` states the exact definition of *de dicto* modality.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Kratzer–von Fintel Ordering Sources',
        sourceAnchor: 'Kai von Fintel (2005), pp. 23–25',
        stem: '**Assertion (`A`):** In Kratzerian semantics (**von Fintel 2005**), deontic obligations (`"ought"`) cannot be modeled accurately using only a **Modal Base (`f`)** without an **Ordering Source (`g`)**.\n**Reason (`R`):** Unsorted universal quantification over purely ideal worlds (`where zero crimes ever happen`) breaks conditional duties like ***"If you injured someone, you ought to help them"*** (*Good Samaritan / Contrary-to-Duty paradoxes*).',
        stemHi: '**Assertion (`A`):** Kratzerian अर्थशास्त्र (**von Fintel 2005**) में, कर्तव्यों (`"ought"`) को बिना **Ordering Source (`g`)** के सिर्फ **Modal Base (`f`)** से ठीक तरह नहीं समझाया जा सकता।\n**Reason (`R`):** सिर्फ उन आदर्श दुनियाओं पर सार्वभौमिक नियम (`∀`) लगाने से जहाँ कभी कोई जुर्म नहीं होता, शर्त वाले कर्तव्य टूट जाते हैं—जैसे ***"अगर तुमने किसी को चोट पहुँचाई है, तो तुम्हें उसकी मदद करनी चाहिए"*** (*Good Samaritan / Contrary-to-Duty paradoxes*)।',
        options: [
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
          'Both `A` and `R` are true, but `R` is NOT the correct explanation of `A`.',
          '`A` is true, but `R` is false.',
          '`A` is false, but `R` is true.',
        ],
        optionsHi: [
          '`A` और `R` दोनों सही हैं, और `R`, `A` की सही व्याख्या है।',
          '`A` और `R` दोनों सही हैं, पर `R`, `A` की सही व्याख्या नहीं है।',
          '`A` सही है, पर `R` गलत है।',
          '`A` गलत है, पर `R` सही है।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Both `A` and `R` hold (`von Fintel 2005, pp. 23–25`)**: fixing **fact `f` (`you DID injure someone`)** while ranking those remaining injured-worlds by **legal ideal `g` (`Ordering Source`)** solves conditional and contrary-to-duty obligations cleanly!',
        teachingTakeaway: '**Ordering Source (`g`)** ranks real constrained alternatives by closeness to ideals.',
        explanationHi:
          '**von Fintel (`2005, pp. 23–25`)** समझाते हैं कि अगर पहले तथ्य `f` से वह दुनिया चुनी जाए जहाँ चोट लग चुकी है, और फिर आदर्श `g` (**Ordering Source**) से उन बची हुई दुनियाओं में सबसे बेहतर (मदद करने वाली) दुनिया ऊपर रखी जाए, तभी ऐसे कर्तव्य सही बैठते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Unlinked Explanation Error',
            whyTempting: 'Knows both claims yet misses causal deduction.',
            refutation: 'Conditional/Contrary-to-Duty paradoxes directly explain *why* `g` is mathematically required.',
          },
          2: {
            trapName: 'Denied Contrary-to-Duty Puzzle',
            whyTempting: 'Assumes bare legal ideals cover broken laws automatically.',
            refutation: 'Statement `R` accurately states the exact contrary-to-duty obstacle.',
          },
          3: {
            trapName: 'Rejected Dual-Parameter Model',
            whyTempting: 'Thinks Modal Base `f` suffices alone.',
            refutation: 'Statement `A` is explicitly defended in Kratzer–von Fintel dual-parameter semantics.',
          },
        },
      },

      // UNIT 2 (Indices: 1, 2, 3, 0, 1 -> A:1, B:2, C:1, D:1)
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Kripke (1971): Rigid Designators',
        sourceAnchor: 'Saul A. Kripke (1971), pp. 144–150',
        stem: 'According to **Saul A. Kripke (1971)** in *"Identity and necessity"*, what defines a **Rigid Designator** (`e.g. "Nixon"`, `"Hesperus"`)?',
        stemHi: '*"Identity and necessity"* में **Saul A. Kripke (1971)** के अनुसार **Rigid Designator** (`जैसे "Nixon", "Hesperus"`) की सही परिभाषा क्या है?',
        options: [
          'A descriptive phrase summarizing all famous biographical traits of an individual.',
          'An expression that **designates the exact same object in every possible world in which that object exists**.',
          'A logical constant proving the designated entity exists **necessarily as an immortal being across all worlds**.',
          'A linguistic label whose referent shifts freely across counterfactual scenarios based on who wins an election.',
        ],
        optionsHi: [
          'किसी व्यक्ति के जीवन की सभी मशहूर बातों को समेटने वाला एक वर्णनात्मक वाक्यांश।',
          'एक ऐसा शब्द जो **हर उस संभव दुनिया में ठीक उसी एक वस्तु को चुनता है जिसमें वह वस्तु मौजूद है**।',
          'एक ऐसा तार्किक चिह्न जो साबित करता है कि वह वस्तु **सभी दुनियाओं में अमर और अनिवार्य रूप से मौजूद** है।',
          'एक ऐसा नाम जिसका संदर्भ चुनाव जीतने वाले के हिसाब से हर काल्पनिक स्थिति में बदल जाता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Kripke (`1971, p. 145`)** defines a rigid designator strictly **world-relative to existence (`weak rigidity`)**: it refers to the **very same object** across all worlds containing it (`never turning `"Nixon"` into eternal necessary existence!`).',
        teachingTakeaway: '**Rigid ≠ Necessarily Existent**! Nixon is rigid (`same person across worlds`), NOT immortal.',
        explanationHi:
          '**Kripke (`1971, p. 145`)** की परिभाषा में rigid होना नश्वर वस्तुओं को अमर नहीं बनाता; इसका मतलब सिर्फ इतना है कि जिन दुनियाओं में Nixon मौजूद हैं, उनमें `"Nixon"` हमेशा उन्हीं की ओर इशारा करेगा।',
        distractorAnalysis: {
          0: {
            trapName: 'Descriptivist Equivocation',
            whyTempting: 'Treats proper names as convenient shorthand biographies.',
            refutation: 'Descriptive cluster summaries characterize Searle/Frege **Descriptivism**, which Kripke overturns.',
          },
          2: {
            trapName: 'Immortality / Necessary-Existence Slip',
            whyTempting: 'Confuses `"every world"` with `"exists forever in all worlds"`.',
            refutation: 'Confusing **rigid designation** (`linguistic relation`) with **necessary existence** (`metaphysical immortality`) is the classic exam error.',
          },
          3: {
            trapName: 'Non-Rigid Description Reversal',
            whyTempting: 'Confuses rigidity with accidental office-holders.',
            refutation: 'Shifting referents across counterfactual worlds defines **non-rigid / accidental designators** (`"the 1970 US President"`).',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Kripke (1971): Epistemic vs. Metaphysical Distinctions',
        sourceAnchor: 'Saul A. Kripke (1971), pp. 149–156',
        stem: 'In **Kripke (1971)**, what does the astronomical discovery **`"Hesperus = Phosphorus"`** famously prove about philosophical categories?',
        stemHi: '**Kripke (1971)** में, खगोलशास्त्र की खोज **`"Hesperus = Phosphorus"`** दर्शन की श्रेणियों के बारे में क्या मशहूर बात साबित करती है?',
        options: [
          'Everything empirically discovered (`a posteriori`) is automatically metaphysically **contingent**.',
          'Only mathematical tautologies qualify as genuinely **necessary** truths.',
          'A statement can be **Metaphysically Necessary (`true in all worlds`)** yet known strictly **A Posteriori (`empirically`)**.',
          'Because `"Hesperus"` and `"Phosphorus"` carry distinct meanings, `Hesperus = Phosphorus` holds **contingently**.',
        ],
        optionsHi: [
          'कि अनुभव से जानी जाने वाली हर बात (`a posteriori`) अपने आप **contingent** होती है।',
          'कि केवल गणित के खाली नियम ही सचमुच **necessary** होते हैं।',
          'कि कोई कथन **Metaphysically Necessary (`हर दुनिया में सच`)** होते हुए भी पूरी तरह **A Posteriori (`अनुभव से जाना गया`)** हो सकता है।',
          'क्योंकि `"Hesperus"` और `"Phosphorus"` के अर्थ अलग हैं, इसलिए उनका एक होना **contingent** है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Because both names **rigidly designate Venus** and `Hesperus = Phosphorus` actually, **Necessity of Identity** delivers `□(Hesperus = Phosphorus)`—proving **Necessary *A Posteriori*** truths exist and splitting **epistemology** from **metaphysics**!',
        teachingTakeaway: '**`A Posteriori` (`how known`) ≠ `Contingent` (`how reality could be`)**!',
        explanationHi:
          'चूँकि दोनों नाम **rigidly** शुक्र ग्रह को चुनते हैं और असल में वे एक ही हैं, इसलिए **Necessity of Identity** से उनका एक होना हर दुनिया में अनिवार्य (`□`) है—भले ही इंसान ने इसे दूरबीन और अनुभव (**a posteriori**) से जाना हो।',
        distractorAnalysis: {
          0: {
            trapName: 'Humean-Positivist Dogma',
            whyTempting: 'Matches pre-Kripkean 20th-century empiricist orthodoxy.',
            refutation: 'Equating *a posteriori* with *contingent* is the exact classical confusion Kripke refutes.',
          },
          1: {
            trapName: 'Analytic-Only Restriction',
            whyTempting: 'Limits necessity to logical axioms alone.',
            refutation: 'Kripke explicitly extends necessity beyond pure logic/math into identities and material **Origin Essentialism** (`wooden table`).',
          },
          3: {
            trapName: 'Fregean Sense Contingency',
            whyTempting: 'Infers contingent truth from different epistemic guises.',
            refutation: 'Distinct epistemic appearances do NOT render rigid identities contingent (`different epistemic routes, same necessary planet`).',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'David Lewis (1971): Counterparts of Persons and Bodies',
        sourceAnchor: 'David Lewis (1971), pp. 203–211',
        stem: 'How does **David Lewis (1971)** resolve the tension between **materialist identity (`Person P = Body B` in our world)** and the intuition that **`P` could exist without `B` (`or occupy a distinct body`)**?',
        stemHi: '**David Lewis (1971)** इस तनाव को कैसे सुलझाते हैं कि एक तरफ हमारी दुनिया में **`Person P = Body B`** सच है और दूसरी तरफ लगता है कि **`P` बिना `B` के (`या दूसरे शरीर में`) रह सकता था**?',
        options: [
          'By asserting Cartesian dualism (`non-physical souls inhabit bodies here`).',
          'By claiming a **concrete human body literally stretches continuously across multiple parallel worlds** via **trans-world identity**.',
          'By banning *de re* modal statements about persons altogether as meaningless nonsense.',
          'By keeping **`P = B` strictly true here**, while letting `"person"` and `"body"` invoke **distinct similarity-based Counterpart Relations (`PC` vs. `BC`)** across other worlds.',
        ],
        optionsHi: [
          'Cartesian द्वैतवाद मानकर कि यहाँ शरीर के अंदर गैर-भौतिक आत्मा रहती है।',
          'यह दावा करके कि एक ही **ठोस इंसानी शरीर** कई समानांतर दुनियाओं में **trans-world identity** से फैला रहता है।',
          'व्यक्तियों के बारे में *de re* modal वाक्यों को पूरी तरह अर्थहीन घोषित करके।',
          'यहाँ **`P = B` को पूरी तरह सच रखते हुए**, और अन्य दुनियाओं के लिए `"person"` तथा `"body"` के जरिए **अलग-अलग समानता वाले Counterpart Relations (`PC` बनाम `BC`)** चुनवाकर।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**David Lewis (`1971, pp. 203–211`)** honors *both* actual physicalism (`P = B`) AND body-swap conceivability (`◇(P ≠ B)`) cleanly because calling `"P"` selects **personal counterparts (`memory/character`)** while `"B"` selects **bodily counterparts (`physical continuity`)**—which can point to *two different people* inside another world!',
        teachingTakeaway: '**Actual `P = B` + Context-Shifted Counterpart Relations (`PC` vs. `BC`)** dissolves the puzzle cleanly.',
        explanationHi:
          '**David Lewis (`1971, pp. 203–211`)** वास्तविक दुनिया में `P = B` मानते हैं, पर दूसरी दुनियाओं में `"व्यक्ति"` कहने से याददाश्त-चरित्र (`PC`) और `"शरीर"` कहने से जैविक शरीर (`BC`) की समानता खोजकर इस उलझन को बिना द्वैतवाद के सुलझाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Cartesian Dualist Rescue',
            whyTempting: 'Solves mind-body swaps via immaterial souls.',
            refutation: 'Lewis aims precisely to **save physicalism** against Cartesian dualism (`avoiding ghostly souls`).',
          },
          1: {
            trapName: 'Trans-World Overlap Error',
            whyTempting: 'Applies Kripkean overlap to Lewis’s concrete realms.',
            refutation: 'Lewis **explicitly forbids trans-world identity**—individuals stay strictly **world-bound**.',
          },
          2: {
            trapName: 'Modal Eliminativist Mistake',
            whyTempting: 'Confuses Lewis’s anti-identity rule with anti-modalism.',
            refutation: 'Lewis champions full *de re* modal truth via **Counterpart Theory**, never rejecting modal discourse.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Lewis vs. Kripke on Trans-World Identity',
        sourceAnchor: 'David Lewis (1971), pp. 204–208; Saul A. Kripke (1971), pp. 146–148',
        stem: '**Assertion (`A`):** Unlike strict numerical identity (`=`), **David Lewis’s (1971) Counterpart Relation** is **neither transitive nor strictly one-to-one** across possible worlds.\n**Reason (`R`):** Under **Modal Realism**, worlds are **concrete spatio-temporally isolated realms** whose individuals remain strictly **world-bound**, so cross-world correspondence rests on **graded qualitative similarity** (`allowing splits or two distinct counterparts in one world`).',
        stemHi: '**Assertion (`A`):** सख्त गणितीय बराबर (`=`) के उलट, **David Lewis (1971) का Counterpart Relation** अलग-अलग दुनियाओं के पार **न तो transitive है और न ही पक्का एक-से-एक (`one-to-one`)**।\n**Reason (`R`):** **Modal Realism** में दुनियाएँ **ठोस और एक-दूसरे से अलग-थलग जगत** हैं जिनकी चीज़ें अपनी दुनिया में ही बँधी (`world-bound`) रहती हैं, इसलिए दुनियाओं के पार संबंध **ग्रेड वाली गुण-समानता** पर चलता है (`जिससे एक ही दुनिया में दो अलग counterparts भी मिल सकते हैं`)।',
        options: [
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
          'Both `A` and `R` are true, but `R` is NOT the correct explanation of `A`.',
          '`A` is true, but `R` is false.',
          '`A` is false, but `R` is true.',
        ],
        optionsHi: [
          '`A` और `R` दोनों सही हैं, और `R`, `A` की सही व्याख्या है।',
          '`A` और `R` दोनों सही हैं, पर `R`, `A` की सही व्याख्या नहीं है।',
          '`A` सही है, पर `R` गलत है।',
          '`A` गलत है, पर `R` सही है।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Both `A` and `R` hold (`Lewis 1971`)**: because concrete universes share zero inhabitants (**`R`**, avoiding Leibniz’s Law contradiction when traits change!), cross-world talk relies on **graded similarity (`Counterparts`)**, which naturally need NOT be transitive or 1-to-1 (**`A`**).',
        teachingTakeaway: '**Concrete Worlds (`R`) → World-Bound Objects → Non-Transitive Similarity Counterparts (`A`)**.',
        explanationHi:
          'Lewis के **Modal Realism** में एक ही व्यक्ति दो अलग ठोस दुनियाओं में नहीं रह सकता (वरना गुण बदलने पर Leibniz’s Law टूटेगा)। इसलिए संबंध केवल समानता (**similarity**) से जुड़ता है—जो न transitive होती है और न हमेशा इकलौती।',
        distractorAnalysis: {
          1: {
            trapName: 'Disconnected Modal Ontology',
            whyTempting: 'Accepts similarity while ignoring world-boundedness.',
            refutation: 'World-boundedness + similarity grounding directly explains why transitivity/uniqueness drop.',
          },
          2: {
            trapName: 'Misunderstood Modal Realism',
            whyTempting: 'Treats Lewisian worlds as abstract stories rather than concrete realms.',
            refutation: '`R` summarizes Modal Realism’s core reason for counterpart semantics faithfully.',
          },
          3: {
            trapName: 'Transitive Identity Projection',
            whyTempting: 'Forces numerical `=` axioms onto counterparts.',
            refutation: '`A` accurately captures Lewis’s formal counterpart postulates (`similarity ≠ transitive identity`).',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Kripke’s Stipulation vs. Telescopes & Origin Essentialism',
        sourceAnchor: 'Saul A. Kripke (1971), pp. 146–164',
        stem: 'Consider **Saul Kripke’s (1971)** metaphysics of **Possible Worlds and Origin**:\n1. Kripke insists possible worlds are **stipulated counterfactual ways *this* world could have been**, NOT concrete foreign planets peered at through telescopes.\n2. Using **Origin Essentialism**, Kripke argues a wooden lectern could **not** originally have been sculpted out of pure frozen water (`ice`) from the start.\n3. Kripke derives **Contingent *A Priori*** impossibility by asserting *every* empirical truth is metaphysically necessary (`Spinozistic determinism`).\n\nWhich statement(s) accurately reflect **Kripke (1971)**?',
        stemHi: '**Possible Worlds और Origin** पर **Saul Kripke (1971)** के विचारों को जाँचिए:\n1. Kripke जोर देते हैं कि possible worlds दूरबीन से देखे जाने वाले दूसरे ग्रह नहीं, बल्कि **इसी दुनिया के हो सकने वाले stipulated (कल्पित) तरीके** हैं।\n2. **Origin Essentialism** के जरिए Kripke कहते हैं कि लकड़ी का बना पोडियम शुरू से **शुद्ध जमी हुई बर्फ** से नहीं बना हो सकता था।\n3. Kripke हर अनुभवजन्य सच को अनिवार्य मानकर Spinoza जैसा **नियतिवाद (determinism)** अपनाते हैं।\nइनमें से कौन-सा **Kripke (1971)** को सही बताता है?',
        options: [
          'Only 1',
          'Only 1 and 2',
          'Only 2 and 3',
          '1, 2, and 3',
        ],
        optionsHi: [
          'केवल 1',
          'केवल 1 और 2',
          'केवल 2 और 3',
          '1, 2, और 3',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements **1** (`possible worlds are stipulated`) and **2** (`wooden lectern origin essentialism`, `pp. 155–160`) are flagship Kripkean theses! Statement **3** is false: Kripke rejects determinism, distinguishing contingent empirical facts (`Nixon losing in 1968`) from necessary identities/origins (`plus giving **Contingent *A Priori*** examples like `"Stick S is 1 meter"`!`).',
        teachingTakeaway: '**Stipulation + Origin Essentialism (`1, 2`)** without Spinozistic determinism (`NOT 3`).',
        explanationHi:
          'कथन 1 (`possible worlds` कल्पना/stipulation से बनते हैं) और 2 (`wooden lectern` का मूल बर्फ नहीं हो सकता, `pp. 155–160`) Kripke के मुख्य सिद्धांत हैं। कथन 3 गलत है क्योंकि Kripke आम संयोगी तथ्यों को आवश्यक नहीं मानते।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Origin Essentialism',
            whyTempting: 'Accepts stipulation cleanly while ignoring artifacts.',
            refutation: 'Statement `(2)` is literally Kripke’s celebrated wooden-lectern-vs-ice proof (`pp. 155–160`).',
          },
          2: {
            trapName: 'Necessitarian Distortion',
            whyTempting: 'Overreads `"necessary identities"` as Spinozistic determinism.',
            refutation: 'Statement `(3)` completely misreads Kripke (`who defends Contingent A Priori and everyday contingency!`).',
          },
          3: {
            trapName: 'Over-Inclusive Determinism',
            whyTempting: 'Assumes Kripke rejects all contingent empirical facts.',
            refutation: 'Statement `(3)` falsely turns Kripke into a strict necessitarian.',
          },
        },
      },

      // UNIT 3 (Indices: 2, 3, 0, 1, 2 -> A:1, B:1, C:2, D:1)
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Robertson & Atkins (2018): Categorical vs. Existential Modal Essence',
        sourceAnchor: 'Robertson & Atkins (2018), SEP',
        stem: 'Why do metaphysicians surveyed by **Robertson & Atkins (2018)** reject **Categorical Modal Essentialism (`□Fx`)** (`"F is essential to Socrates iff Socrates has F in EVERY possible world"`) in favor of **Existential Modal Essentialism (`□(Exists(x) → Fx)`)**?',
        stemHi: '**Robertson & Atkins (2018)** के सर्वेक्षण में तत्वमीमांसक **Categorical Modal Essentialism (`□Fx`: हर संभव दुनिया में F)** को छोड़कर **Existential Modal Essentialism (`□(Exists(x) → Fx)`)** क्यों अपनाते हैं?',
        options: [
          'Because `□Fx` makes *"being a fried egg"* falsely count as essential to Socrates.',
          'Because categorical `□Fx` automatically forces Modal Realism to affirm talking donkeys.',
          'Because **contingent beings (`like Socrates`) fail to exist in every possible world**, so requiring `Fx` even where Socrates does not exist strips him of nearly all essential properties (`like humanity`).',
          'Because **Quine (1953)** already endorsed `□Fx` inside Grade 1 semantic predicates.',
        ],
        optionsHi: [
          'क्योंकि `□Fx` से *"तला हुआ अंडा होना"* गलत तरीके से Socrates का आवश्यक गुण बन जाता है।',
          'क्योंकि `□Fx` अपने आप Modal Realism को बोलने वाले गधों को मानने पर मजबूर करता है।',
          'क्योंकि **Socrates जैसे नश्वर प्राणी हर संभव दुनिया में मौजूद ही नहीं होते**, इसलिए हर दुनिया में `Fx` माँगने पर उनके पास इंसान होने जैसा कोई भी आवश्यक गुण नहीं बचेगा।',
          'क्योंकि **Quine (1953)** ने पहले ही Grade 1 में `□Fx` को मान लिया था।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Contingent things (`Socrates, oaks, tables`) lack `F` in worlds where they **never exist at all**! Upgrading to **Existential Necessity (`□(Exists(x) → Fx)`)** evaluates `F` strictly across worlds **where `x` actually exists** (`Robertson & Atkins 2018`).',
        teachingTakeaway: '**`□(Exists(x) → Fx)`** rescues essential properties for **contingent beings**.',
        explanationHi:
          'चूँकि नश्वर चीज़ें उन दुनियाओं में होती ही नहीं जहाँ वे पैदा नहीं हुईं, इसलिए `□Fx` हमेशा फेल होता है। **Existential Necessity (`□(Exists(x) → Fx)`)** गुण को केवल उन्हीं दुनियाओं में जाँचती है जहाँ `x` वास्तव में मौजूद है।',
        distractorAnalysis: {
          0: {
            trapName: 'Trivialization Direction Swap',
            whyTempting: 'Confuses the flaw of `□Fx` with the flaw of `□(Ex → Fx)`.',
            refutation: '`□Fx` turns out *too narrow/empty* (`giving contingent humans almost zero essences`), not granting `"fried egg"`.',
          },
          1: {
            trapName: 'Lewisian Talking-Donkey Conflation',
            whyTempting: 'Blends modal criteria with Modal Realism debates.',
            refutation: 'Categorical `□Fx` is simply a property criterion, completely independent of Lewisian talking donkeys.',
          },
          3: {
            trapName: 'Quinean Misattribution',
            whyTempting: 'Links formal modal symbols directly to Quine.',
            refutation: 'Quine rejected Grade 3 quantified essentialism altogether.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Quine’s Mathematical Cyclist Puzzle',
        sourceAnchor: 'Robertson & Atkins (2018), SEP',
        stem: 'How does **Essentialism (`Robertson & Atkins 2018`)** neutralize **Quine’s `"Rational-Yet-Two-Legged Cyclist"` paradox**?',
        stemHi: '**Essentialism (`Robertson & Atkins 2018`)** Quine के **"बुद्धिमान पर दो-पैर वाले साइकिल चालक" (`Rational-Yet-Two-Legged Cyclist`)** वाले विरोधाभास को कैसे खत्म करता है?',
        options: [
          'By granting that cyclists really cease being humans whenever they ride bicycles.',
          'By abolishing mathematical objects from modal predicate logic.',
          'By embracing **Conventionalist Meaning-Rules** tying essence purely to how someone happens to be labeled.',
          'By grounding essence in **the concrete individual (`this human being`) rather than contingent job/activity descriptions (`"cyclist"`, `"mathematician"`)**, showing `"cyclist"` was never an essential predicate.',
        ],
        optionsHi: [
          'यह मानकर कि साइकिल चलाते ही साइकिल चालक सचमुच इंसान नहीं रहते।',
          'Modal predicate logic से गणितीय वस्तुओं को हटाकर।',
          'केवल नामकरण के मनमाने नियमों को मानकर जो लेबल के हिसाब से essence बदलें।',
          'Essence को **"साइकिल चालक" या "गणितज्ञ" जैसे अस्थायी काम के वर्णनों के बजाय सीधे उस ठोस व्यक्ति (`इस इंसान`) से जोड़कर**—जिससे साफ होता है कि "साइकिल चालक" कभी आवश्यक गुण था ही नहीं।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Quine’s cyclist contradiction only strikes if essences attach to **linguistic descriptions** (`"qua cyclist"` vs. `"qua mathematician"`). Realist **Sortal/Object Essentialism** attaches **rational humanity directly to the living person** while treating both `"cyclist"` and `"mathematician"` as accidental traits!',
        teachingTakeaway: '**Essences attach to objects (`human`), NOT shifting social labels (`cyclist`/`mathematician`)**.',
        explanationHi:
          'Quine का विरोधाभास सिर्फ तब बनता है जब आप "साइकिल चालक के रूप में" या "गणितज्ञ के रूप में" शब्दों से essence जोड़ें। वास्तविक **Sortal/Object Essentialism** इंसान की समझदारी को सीधे उस जीवित व्यक्ति से जोड़ता है, न कि उसके पेशे के लेबल से।',
        distractorAnalysis: {
          0: {
            trapName: 'Sortal Collapse Mistake',
            whyTempting: 'Treats social activity predicates as substance-kinds.',
            refutation: 'Riding a bicycle is plainly accidental, never destroying one’s sortal humanity.',
          },
          1: {
            trapName: 'Mathematical Exclusion Error',
            whyTempting: 'Targets numbers when reading `"mathematician"`.',
            refutation: 'The paradox doesn’t target numbers; it targets **description-relative essences (`de dicto` smuggling)**.',
          },
          2: {
            trapName: 'Conventionalist Self-Trap',
            whyTempting: 'Relies on analytic definitions to organize essences.',
            refutation: 'Meaning-conventionalism is *precisely what creates* Quine’s paradox in the first place!',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Yagisawa (2018): Actualism vs. Possibilism',
        sourceAnchor: 'Takashi Yagisawa (2018), SEP',
        stem: 'How does **Possibilism (`e.g. Lewis`, surveyed by Yagisawa 2018)** fundamentally diverge from **Actualism** regarding the quantifier **`∃x`** (`"there exists"` / `"there is"`)?',
        stemHi: '`∃x` (`"there exists"`) के मामले में **Possibilism (`जैसे Lewis`, Yagisawa 2018 द्वारा विश्लेषित)** **Actualism** से बुनियादी तौर पर कैसे अलग है?',
        options: [
          '**Possibilism** lets widest quantification range over **unactualized possible objects (`possibilia`)** while treating **"actual"** indexically (`here in our world`), whereas **Actualism** restricts everything in existence strictly to **what is actual**.',
          '**Possibilism** affirms only abstract mathematical sets exist, whereas **Actualism** affirms concrete parallel worlds.',
          '**Actualism** quantifies freely over ghosts and Sherlock Holmes inside real spatial coordinates.',
          'Both positions agree completely on ontology and differ purely on whether `S4` or `S5` holds.',
        ],
        optionsHi: [
          '**Possibilism** सबसे बड़े quantifier को **गैर-वास्तविक संभावित चीज़ों (`possibilia`)** पर भी चलाता है और `"actual"` को सिर्फ हमारे जगत का सूचक (`indexical`) मानता है, जबकि **Actualism** अस्तित्व में आने वाली हर चीज़ को **जो वास्तविक (actual) है** उसी तक सीमित रखता है।',
          '**Possibilism** मानता है कि सिर्फ गणितीय sets मौजूद हैं, जबकि **Actualism** ठोस समानांतर दुनियाएँ मानता है।',
          '**Actualism** भूतों और Sherlock Holmes को असली भौतिक जगहों में गिनता है।',
          'दोनों में सत्ता को लेकर कोई मतभेद नहीं है, फर्क सिर्फ `S4` या `S5` नियम का है।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Yagisawa (2018, SEP)** defines **Actualism** as `everything that exists is actual` (`"there are NO merely possible things"`), whereas **Possibilism** includes unactualized **possibilia** inside our broadest domain of `∃x` (`treating "actual" purely indexically like "here"`).',
        teachingTakeaway: '**Actualism:** `∃ = Actual`. **Possibilism:** `∃ ⊃ Actual` (`"actual"` is indexical)!',
        explanationHi:
          '**Yagisawa (2018, SEP)** के मुताबिक **Actualism** का सीधा सिद्धांत है कि जो कुछ है वह actual है, जबकि **Possibilism** केवल संभावित पर अनजन्मी चीज़ों (`possibilia`) को भी `∃x` के दायरे में गिनकर `"actual"` को सिर्फ `"यहाँ हमारी दुनिया में"` जैसा indexical बताता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Inverted Ontology Labels',
            whyTempting: 'Swaps Ersatz abstract actualism with concrete possibilism.',
            refutation: 'Reverses concrete Possibilism (`Lewis`) with abstract Ersatz Actualism (`Plantinga`).',
          },
          2: {
            trapName: 'Meinongian Actualism Confusion',
            whyTempting: 'Assumes Actualists admit non-existent golden mountains.',
            refutation: 'Mainstream Actualism rejects floating possibilia ghosts (`though Williamson posits non-concrete actuals`).',
          },
          3: {
            trapName: 'Syntactic Axiom Reduction',
            whyTempting: 'Downgrades ontological disputes to pure modal `S4`/`S5` logic.',
            refutation: 'They clash deeply over ontology (`whether non-actual possible things exist at all`), not merely `S4`/`S5`.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Barcan Formula (`BF`) vs. Converse Barcan (`CBF`) Domain Conditions',
        sourceAnchor: 'Takashi Yagisawa (2018), SEP',
        stem: 'In **Kripke’s Variable-Domain modal semantics (`each world w has domain D(w)`)**, which exact domain condition validates the **Barcan Formula (`BF: ∀x□Fx → □∀xFx`, equivalently `◇∃xFx → ∃x◇Fx`)**?',
        stemHi: '**Kripke के Variable-Domain modal semantics (`हर दुनिया w का अपना दायरा D(w)`)** में कौन-सी शर्त **Barcan Formula (`BF: ∀x□Fx → □∀xFx`, या `◇∃xFx → ∃x◇Fx`)** को वैध बनाती है?',
        options: [
          '**Increasing Domains (`D(w) ⊆ D(w′)`)** — actual objects can never cease to exist in accessible counterfactual worlds.',
          '**Anti-Expansion / Decreasing Domains (`D(w′) ⊆ D(w)`)** — accessible counterfactual worlds cannot contain any *new* objects absent from the home world `w`.',
          'Empty worlds containing zero individuals (`D(w) = ∅`) at every node.',
          'Intransitive accessibility relations forbidding `S4` iteration.',
        ],
        optionsHi: [
          '**बढ़ते दायरे (`D(w) ⊆ D(w′)`)** — यानी असली दुनिया की चीज़ें दूसरी दुनियाओं में गायब नहीं हो सकतीं।',
          '**न बढ़ने वाले / घटते दायरे (`D(w′) ⊆ D(w)`)** — यानी पहुंच में आने वाली काल्पनिक दुनियाओं में कोई ऐसी *नई* चीज़ नहीं हो सकती जो मूल दुनिया `w` में न हो।',
          'ऐसी खाली दुनियाएँ जिनमें किसी भी बिंदु पर कोई व्यक्ति न हो (`D(w) = ∅`)।',
          'ऐसे संबंध जो `S4` को दोहराने से रोकें।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**`BF` (`◇∃xFx → ∃x◇Fx`)** requires **Anti-Expansion (`D(w′) ⊆ D(w)`)**: if `w′` contained a brand-new alien object (`not in D(w)`), `◇∃xFx` would hold while `∃x◇Fx` failed! (`D(w) ⊆ D(w′)` validates the **Converse Barcan Formula, `CBF`** instead.)',
        teachingTakeaway: '**`BF` = No New Objects (`D(w′) ⊆ D(w)`)**; **`CBF` = No Vanishing Objects (`D(w) ⊆ D(w′)`)**!',
        explanationHi:
          '**`BF`** का अर्थ है कि अगर किसी दुनिया में `F` होना संभव है, तो अभी यहाँ कोई ऐसी चीज़ होनी चाहिए जो `F` हो सके—जो तभी चलेगा जब दूसरी दुनिया में कोई नई अनजानी चीज़ (`D(w′) ⊈ D(w)`) न जोड़ी जाए। (`D(w) ⊆ D(w′)` से **CBF** वैध होता है)।',
        distractorAnalysis: {
          0: {
            trapName: 'BF vs. CBF Domain Reversal',
            whyTempting: 'Rightly remembers subset inclusions yet swaps direction.',
            refutation: '`D(w) ⊆ D(w′)` (`no shrinking`) validates **CBF**, NOT **BF** (`the #1 formal logic reversal!`).',
          },
          2: {
            trapName: 'Empty-Domain Confound',
            whyTempting: 'Connects quantifiers with degenerate null domains.',
            refutation: 'Empty domains trigger free-logic modifications rather than validating `BF` alone.',
          },
          3: {
            trapName: 'Frame Accessibility Confusion',
            whyTempting: 'Confuses `S4` transitivity with individual domains.',
            refutation: 'Frame transitivity governs `S4` (`□p → □□p`), NOT `BF`/`CBF` domain growth.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Williamson’s Necessitism vs. Contingent Actualism',
        sourceAnchor: 'Takashi Yagisawa (2018), SEP',
        stem: '**Assertion (`A`):** **Timothy Williamson’s *Necessitism*** preserves constant-domain quantified **S5** (`making both BF and CBF valid!`) while formally classifying himself inside **Actualism**.\n**Reason (`R`):** Necessitism posits that *"merely possible people"* (`like Wittgenstein’s unborn child`) **actually exist right now**—merely as **contingently non-concrete** entities (`lacking spatial physical presence unless conceived`).',
        stemHi: '**Assertion (`A`):** **Timothy Williamson का *Necessitism*** खुद को औपचारिक रूप से **Actualism** के भीतर रखते हुए भी एकसमान दायरे वाले **S5** को बचाता है (`जिससे BF और CBF दोनों वैध रहते हैं`)।\n**Reason (`R`):** Necessitism मानता है कि *"केवल संभावित लोग"* (`जैसे Wittgenstein की अनजन्मी संतान`) **अभी इसी वक्त सचमुच *actually* मौजूद हैं**—बस वे **संयोग से बिना शरीर (`contingently non-concrete`)** के हैं।',
        options: [
          'Both `A` and `R` are true, but `R` is NOT the correct explanation of `A`.',
          '`A` is true, but `R` is false.',
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
          '`A` is false, but `R` is true.',
        ],
        optionsHi: [
          '`A` और `R` दोनों सही हैं, पर `R`, `A` की सही व्याख्या नहीं है।',
          '`A` सही है, पर `R` गलत है।',
          '`A` और `R` दोनों सही हैं, और `R`, `A` की सही व्याख्या है।',
          '`A` गलत है, पर `R` सही है।',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Both `A` and `R` hold (`Yagisawa 2018`)**: by treating *"unactualized"* candidates as **actual, necessarily existing, contingently non-concrete objects (`R`)**, **Williamson** freezes world domains constant—validating **BF, CBF, and constant-domain S5 (`A`)**!',
        teachingTakeaway: '**Necessitism:** `□∀x□∃y(y=x)` (`actual non-concrete objects stabilize domains for BF + CBF`).',
        explanationHi:
          '**Williamson (`Yagisawa 2018`)** संभावित लोगों को भी वास्तविक पर अ-भौतिक (`non-concrete`) मानकर सभी दुनियाओं के दायरे को बराबर (constant) कर देते हैं, जिससे बिना *Actualism* छोड़े **BF, CBF और S5** सब बच जाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Causal Stabilization',
            whyTempting: 'Accepts both claims without linking domains to ontology.',
            refutation: 'Contingent non-concreteness (`R`) IS literally how Necessitism keeps every domain constant (`A`).',
          },
          1: {
            trapName: 'Denied Non-Concrete Distinction',
            whyTempting: 'Assumes existence automatically implies spatial concreteness.',
            refutation: '`R` accurately explains Williamson’s concrete/non-concrete distinction.',
          },
          3: {
            trapName: 'Wrong Actualist Classification',
            whyTempting: 'Treats Williamson as a Lewisian Possibilist.',
            refutation: '`A` accurately represents Necessitism’s dual commitment to constant-domain S5 and formal actualism.',
          },
        },
      },

      // UNIT 4 (Indices: 3, 0, 1, 2, 3 -> A:1, B:1, C:1, D:2 -> Total across 20: A=5, B=5, C=5, D=5!)
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Kit Fine (1994): The `{Socrates}` Counterexample',
        sourceAnchor: 'Kit Fine (1994), pp. 4–5',
        stem: 'What exact thesis does **Kit Fine’s (1994)** famous comparison of **Socrates** and his singleton set **`{Socrates}`** refute?',
        stemHi: '**Kit Fine (1994)** की **Socrates** और उनके singleton set **`{Socrates}`** की मशहूर तुलना किस सटीक सिद्धांत को गलत साबित करती है?',
        options: [
          'The mathematical axiom that every individual corresponds to a unique singleton set.',
          'Saul Kripke’s claim that Socrates could not have been born to entirely different parents.',
          'W. V. O. Quine’s distinction between Grade 1 semantic predicates and Grade 2 operators.',
          'The **Modal Reductionist analysis of Essence (`□(Exists(x) → Fx)`)**, because `Socrates ∈ {Socrates}` holds with identical necessity for both yet belongs solely to `{Socrates}`’s **essence**.',
        ],
        optionsHi: [
          'गणित का यह नियम कि हर व्यक्ति के लिए एक अनोखा singleton set होता है।',
          'Saul Kripke का यह दावा कि Socrates बिल्कुल अलग माता-पिता से पैदा नहीं हो सकते थे।',
          'W. V. O. Quine का Grade 1 और Grade 2 के बीच का फर्क।',
          '**Essence के Modal Reductionist विश्लेषण (`□(Exists(x) → Fx)`)** को, क्योंकि `Socrates ∈ {Socrates}` दोनों के लिए बराबर जरूरी है फिर भी वह केवल `{Socrates}` के **essence** में आता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'In *"Essence and modality"* (**1994, pp. 4–5**), **Fine** shows `□(Ex → Socrates ∈ {Socrates})` holds with **symmetrical modal necessity**, yet **asymmetrically** belongs ONLY to **`{Socrates}`’s essence** (`not Socrates’s`!)—proving **Essence is finer-grained (`hyperintensional`) than Necessity `□`**!',
        teachingTakeaway: '**`{Socrates}` proves Necessity `□` is blind to explanatory asymmetry inside Essence!**',
        explanationHi:
          '**Fine (`1994, pp. 4–5`)** दिखाते हैं कि जरूरत (`□`) दोनों तरफ से बराबर है (जब भी Socrates हैं, `{Socrates}` है और उसमें वे हैं), लेकिन `{Socrates}` का होना Socrates की परिभाषा में नहीं आता—यानी **Essence** आवश्यकता से ज़्यादा सूक्ष्म है।',
        distractorAnalysis: {
          0: {
            trapName: 'Set-Theory Denial Error',
            whyTempting: 'Tries escaping `{Socrates}` by deleting singletons.',
            refutation: 'Fine explicitly accepts ZFC set theory (`p. 4–5`); that premise creates the counterexample!',
          },
          1: {
            trapName: 'Essentialism Reversal Mistake',
            whyTempting: 'Assumes Fine undermines Kripkean essentialism too.',
            refutation: 'Fine embraces real essentialism (`even deeper than Kripke’s origin intuition`), rejecting *modal reduction*, not origin.',
          },
          2: {
            trapName: 'Unit 1 Cross-Link Error',
            whyTempting: 'Mixes Fine’s post-modal critique with Quine’s grades.',
            refutation: 'Quine’s Grades belong to Unit 1 semantic/quantificational syntax, not `{Socrates}`.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Kit Fine (1994): Explanatory Priority (Essence → Necessity)',
        sourceAnchor: 'Kit Fine (1994), pp. 9–15',
        stem: 'After demolishing modal accounts of essence, how does **Kit Fine (1994)** positively define **Metaphysical Necessity (`□p`)**?',
        stemHi: 'Essence की modal परिभाषाओं को तोड़ने के बाद **Kit Fine (1994)** **Metaphysical Necessity (`□p`)** को सकारात्मक रूप से कैसे परिभाषित करते हैं?',
        options: [
          '`p` is **Metaphysically Necessary (`□p`)** iff `p` is **true in virtue of the natures/essences of all objects** (`so Essence grounds Necessity, reversing 20th-century modal orthodoxy`).',
          '`p` is **Metaphysically Necessary** iff `p` holds across concrete Lewisian worlds regardless of objects’ natures.',
          '`p` is **Metaphysically Necessary** iff `p` is stipulated as an arbitrary dictionary rule inside English.',
          '**Metaphysical Necessity** does not exist at all and should be eliminated from human logic.',
        ],
        optionsHi: [
          '`p` तभी **Metaphysically Necessary (`□p`)** है जब `p` **सभी वस्तुओं की प्रकृति/essences के कारण सच हो** (`यानी 20वीं सदी की सोच को पलटते हुए Essence से Necessity निकलती है`)।',
          '`p` तभी आवश्यक है जब वह वस्तुओं के स्वभाव से अलग Lewis की ठोस दुनियाओं में सच हो।',
          '`p` तभी आवश्यक है जब उसे अंग्रेजी शब्दकोश के एक मनमाने नियम के रूप में तय किया गया हो।',
          '**Metaphysical Necessity** नाम की कोई चीज़ होती ही नहीं और इसे तर्क से हटा देना चाहिए।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Fine (`1994, pp. 9–14`)** flips modal metaphysics inside out: **Real Definition / Essence (`□_x p`)** is primitive, and **Metaphysical Necessity (`□p`)** becomes derivative—just the total set of truths flowing from **the identities/natures of all things**!',
        teachingTakeaway: '**Copernican Shift:** `Essence` comes **first** (`hyperintensional`); `Metaphysical □` flows **from Essence**!',
        explanationHi:
          '**Fine (`1994, pp. 9–14`)** पूरी दिशा पलट देते हैं: **Real Definition / Essence (`□_x p`)** बुनियादी है, और जो कुछ सभी चीज़ों की प्रकृति से निकलता है वही **Metaphysical Necessity (`□p`)** बन जाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Lewisian Reduction Confusion',
            whyTempting: 'Reverts to default possible-worlds textbooks.',
            refutation: 'Concrete possible worlds represent **David Lewis’s** possible-worlds reduction (`Fine’s exact target!`).',
          },
          2: {
            trapName: 'Linguistic Conventionalism Slip',
            whyTempting: 'Reads `"real definition"` as merely English dictionary rules.',
            refutation: 'Linguistic conventionalism belongs to pre-Quinean positivism (`Ayer/Carnap`), rejected by Fine.',
          },
          3: {
            trapName: 'Modal Nihilist Misread',
            whyTempting: 'Thinks rejecting modal reduction discards `□` altogether.',
            refutation: 'Fine **keeps and grounds** metaphysical necessity (`□`), rather than eliminating modal truth.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Barbara Vetter (2011): Potentiality vs. Conditional Dispositions',
        sourceAnchor: 'Barbara Vetter (2011), pp. 746–753',
        stem: 'Why does **Barbara Vetter (`2011`)** urge Dispositionalists grounding **modality without possible worlds** to adopt **Potentiality (`"capacity to φ"`)** rather than rigid **Stimulus → Manifestation conditionals (`"if struck, breaks"`)**?',
        stemHi: '**Barbara Vetter (`2011`)** बिना समानांतर दुनियाओं के modality को आधार देने वाले Dispositionalists से यह क्यों कहती हैं कि वे **`"अगर चोट लगे, तो टूटेगा"` (`Stimulus → Manifestation`)** जैसी शर्तों के बजाय **Potentiality (`"φ करने की क्षमता"`)** अपनाएँ?',
        options: [
          'Because conditional statements never occur inside physics textbooks.',
          'Because **masks (`packing foam blocking breakage`), finks, and un-triggered phenomena (`spontaneous radioactive decay`)** falsify stimulus conditionals, whereas **graded potentiality** matches **`◇`** cleanly.',
          'Because only **Potentiality** requires invoking **David Lewis’s parallel concrete universes** as truthmakers.',
          'Because conditional dispositions strictly contradict Aristotle’s *Categories*.',
        ],
        optionsHi: [
          'क्योंकि भौतिकी की किताबों में कभी शर्त वाले वाक्य नहीं आते।',
          'क्योंकि **masks (`फोम पैकिंग जो टूटने से रोक दे`), finks और बिना किसी ट्रिगर की घटनाएँ (`अपने आप होने वाला radioactive क्षय`)** शर्त वाले वाक्यों को गलत साबित कर देती हैं, जबकि **graded potentiality** सीधे **`◇`** से मेल खाती है।',
          'क्योंकि केवल **Potentiality** में ही **David Lewis की समानांतर दुनियाओं** को सच साबित करने के लिए लाना पड़ता है।',
          'क्योंकि शर्त वाले गुण Aristotle की *Categories* के खिलाफ जाते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'In **Vetter (2011, pp. 746–753)**, standard `if stimulus S, then manifestation M` analyses fail against **masks** (`styrofoam prevents fragile glass shattering even when dropped`) and **stimulus-less decay** (`radium`!). Grounding **`◇`** in **one-place Potentiality (`"to break"`)** bypasses stimulus traps completely!',
        teachingTakeaway: '**Potentiality (`"capacity to M"`)** beats fragile `If S → M` against **Masks & Spontaneous Decay**!',
        explanationHi:
          '**Vetter (`2011, pp. 746–753`)** दिखाती हैं कि फोम में लिपटा काँच गिरने पर न टूटने (`mask`) के बावजूद नाजुक है, और रेडियम बिना किसी बाहरी टक्कर के खुद टूटता है—इसलिए शर्तों (`If S → M`) की जगह सीधे **Potentiality** (`कर सकने की ताकत`) लेना कहीं बेहतर है।',
        distractorAnalysis: {
          0: {
            trapName: 'Empirical Usage Misdiagnosis',
            whyTempting: 'Focuses on surface scientific prose.',
            refutation: 'Physics uses conditionals freely; the issue is **metaphysical vulnerability to masks/finks**.',
          },
          2: {
            trapName: 'Lewisian Re-Injection Error',
            whyTempting: 'Assumes all modal theories need parallel universes.',
            refutation: 'Vetter champions **modality *without* possible worlds**—explicitly rejecting Lewisian universes!',
          },
          3: {
            trapName: 'Historical Source Mistake',
            whyTempting: 'Links modern powers directly to *Categories* trivia.',
            refutation: 'The argument comes directly from modern causal-powers debates (`Martin, Bird, Vetter`), not Aristotle’s *Categories*.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Evaluating Dispositionalist Modality (`Vetter 2011`)',
        sourceAnchor: 'Barbara Vetter (2011), pp. 742–754',
        stem: 'Assess the following claims about **Dispositionalist Modality (`Borghini–Williams, Jacobs, Vetter 2011`)**:\n1. All surveyed Dispositionalists share an **Actualist commitment**, locating modal truthmakers strictly inside **actual worldly objects (`not parallel worlds`)**.\n2. The **"`Too Few Dispositions` / Alien Possibilities"** objection asks how actual Earthly quarks can ground the possibility of entirely alien physical laws or doubled cosmic matter.\n3. Both **Jacobs (`2010`)** and **Vetter (`2011`)** affirm **David Lewis’s Modal Realism** as the ultimate foundation of powers.\n\nWhich are **CORRECT**?',
        stemHi: '**Dispositionalist Modality (`Borghini–Williams, Jacobs, Vetter 2011`)** के बारे में इन दावों को जाँचिए:\n1. सर्वेक्षण किए गए सभी Dispositionalists **Actualist** हैं और संभावनाओं की जड़ समानांतर दुनियाओं के बजाय **वास्तविक दुनिया की वस्तुओं** में रखते हैं।\n2. **"`Too Few Dispositions` / Alien Possibilities"** वाली आपत्ति पूछती है कि पृथ्वी के कण बिल्कुल अनजान भौतिक नियमों या दोगुने ब्रह्मांड की संभावना कैसे पैदा करेंगे।\n3. **Jacobs (`2010`)** और **Vetter (`2011`)** दोनों शक्तियों की आखिरी नींव के रूप में **David Lewis का Modal Realism** स्वीकार करते हैं।\nइनमें से कौन-से सही हैं?',
        options: [
          'Only 1',
          'Only 2',
          'Only 1 and 2',
          '1, 2, and 3',
        ],
        optionsHi: [
          'केवल 1',
          'केवल 2',
          'केवल 1 और 2',
          '1, 2, और 3',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements **1** (`Actualist rejection of parallel worlds`) and **2** (`the "Too Few Dispositions / Alien Laws" challenge`, `pp. 749–752`) accurately summarize **Vetter (2011)**! Statement **3** is completely false: the *entire project* builds **Modality *Without* Possible Worlds** against Lewis!',
        teachingTakeaway: '**Actualist Powers + Alien-Laws Objection (`1, 2`)** vs. **Anti-Lewisian stance (`NOT 3`)**.',
        explanationHi:
          'कथन 1 (`Actualism`) और 2 (`Too Few Dispositions` की समस्या, `pp. 749–752`) **Vetter (2011)** का सटीक सारांश हैं। कथन 3 बिल्कुल गलत है क्योंकि यह पूरा आंदोलन ही Lewis की समानांतर दुनियाओं से बचने के लिए बना है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Alien-Laws Objection',
            whyTempting: 'Identifies actualism cleanly yet skips Vetter’s hardest critique.',
            refutation: 'Omits `(2)`, the central metaphysical objection reviewed carefully by Vetter (`pp. 749–752`).',
          },
          1: {
            trapName: 'Missed Actualist Premise',
            whyTempting: 'Focuses solely on the objection while forgetting the thesis.',
            refutation: 'Omits `(1)`, the defining actualist thesis shared across Borghini–Williams, Jacobs, and Vetter.',
          },
          3: {
            trapName: 'Contradictory World-Reversal',
            whyTempting: 'Fails to spot Lewisian insertion inside `(3)`.',
            refutation: 'Statement `(3)` directly contradicts the title (*Modality **without** Possible Worlds*)!',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Fine (1994) vs. Quine (1953): Closing the DSE 11 Circle',
        sourceAnchor: 'W. V. O. Quine (1953); Kit Fine (1994); Barbara Vetter (2011)',
        stem: '**Assertion (`A`):** **Kit Fine’s (1994)** essentialist program answers **W. V. O. Quine’s (1953)** diagnosis of modal logic in a strikingly **anti-reductionist** spirit.\n**Reason (`R`):** Rather than hiding essence inside *de dicto* rules or external possible worlds, **Fine** agrees with Quine that **modality presupposes Essence (`real nature`)**—and bravely accepts **Essentialism as our foundational primitive** from which `□` derives.',
        stemHi: '**Assertion (`A`):** **Kit Fine (1994)** का essentialist कार्यक्रम **W. V. O. Quine (1953)** के modal logic वाले निदान का एक **anti-reductionist** (बिना किसी और चीज़ में घटाए) जवाब देता है।\n**Reason (`R`):** *De dicto* नियमों या बाहरी दुनियाओं के पीछे छिपने के बजाय **Fine** Quine की यह बात मान लेते हैं कि **modality के मूल में Essence (`असली प्रकृति`) है**—और वे निडर होकर **Essentialism को ही बुनियादी आधार** स्वीकार कर लेते हैं जिससे `□` निकलता है।',
        options: [
          'Both `A` and `R` are true, but `R` is NOT the correct explanation of `A`.',
          '`A` is true, but `R` is false.',
          '`A` is false, but `R` is true.',
          'Both `A` and `R` are true, and `R` is the correct explanation of `A`.',
        ],
        optionsHi: [
          '`A` और `R` दोनों सही हैं, पर `R`, `A` की सही व्याख्या नहीं है।',
          '`A` सही है, पर `R` गलत है।',
          '`A` गलत है, पर `R` सही है।',
          '`A` और `R` दोनों सही हैं, और `R`, `A` की सही व्याख्या है।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Both `A` and `R` capture the grand arc of DSE 11**: Quine (`1953`) warned `"quantified modality leads straight to Aristotelian Essentialism"` (`trying to scare logicians off!`); **Fine (`1994`)** accepts Quine’s premise cleanly (`R`), boldly putting **Essence before `□`** (`A`)!',
        teachingTakeaway: '**Quine (`Modality → Essentialism`, scare!)** inverted by **Fine (`Essence → Modality`, triumph!)**.',
        explanationHi:
          'Quine (`1953`) ने चेतावनी दी थी कि quantified modality सीधे **Aristotelian Essentialism** तक ले जाएगी (ताकि लोग इससे दूर रहें), लेकिन **Fine (`1994`)** उसी बात को पलटकर गर्व से **Essence** को ही `□` से पहले का बुनियादी सच मान लेते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Arc Synthesis',
            whyTempting: 'Recognizes both figures without seeing how `(R)` explains `(A)`.',
            refutation: 'Accepting Quine’s link and reversing explanatory order (`R`) is literally why Fine’s stance answers Quine (`A`).',
          },
          1: {
            trapName: 'Misunderstood Finean Inversion',
            whyTempting: 'Thinks Fine sneaks possible worlds back ahead of essence.',
            refutation: '`R` faithfully captures Fine’s foundational inversion (`Essence first, □ derivative`).',
          },
          2: {
            trapName: 'Anti-Essentialist Slip',
            whyTempting: 'Assumes Fine agrees with Quine in banning essentialism.',
            refutation: '`A` accurately links Unit 1 (`Quine`) cleanly to Unit 4 (`Fine`).',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Linguistic Modals & Quine’s Three Grades',
        instruction: 'Match each **Unit 1 concept or puzzle** (`Column A`) to its exact **theoretical definition or source** (`Column B`).',
        instructionHi:
          'Unit 1 की हर अवधारणा या पहेली को उसके सटीक सिद्धांत या स्रोत से मिलाइए।',
        columnAHeader: 'Unit 1 Concept / Puzzle',
        columnBHeader: 'Exact Theoretical Account',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: 'Modal Base (f) + Ordering Source (g)',
            right: 'Dual conversational parameters in Kratzer–von Fintel semantics unifying epistemic, deontic, and circumstantial modals',
            rationale: '**von Fintel (2005, pp. 22–25)** keeps modal force univocal while swapping `f` and `g`.',
            rationaleHi:
              '**Modal Base (`f`) + Ordering Source (`g`)** Kratzer–von Fintel मॉडल में वे दो संदर्भ कारक हैं जो एक ही `must` से epistemic और deontic दोनों अर्थ निकालते हैं।',
          },
          {
            id: 'u1_m1_p2',
            left: 'Grade 1 Modal Involvement',
            right: 'Attaching the semantical predicate is-necessary strictly to quoted sentence-names inside an extensional metalanguage',
            rationale: '**Quine (1953)** treats Grade 1 as quoting closed sentences without modal operators.',
            rationaleHi:
              '**Grade 1 Modal Involvement** में `is-necessary` को केवल उद्धरण (quotes) में रखे बंद वाक्य-नामों पर predicate की तरह लगाया जाता है।',
          },
          {
            id: 'u1_m1_p3',
            left: 'Grade 3 Modal Involvement',
            right: 'Quantifying across opaque modal operators into open formulas, committing logicians to Aristotelian Essentialism',
            rationale: 'Binding `∃x □Fx` across `□` breaks extensional transparency unless objects possess essence.',
            rationaleHi:
              '**Grade 3 Modal Involvement** `□` के अंदर तक variables को बाँधता है (`∃x □Fx`), जिससे **Aristotelian Essentialism** मानना अनिवार्य हो जाता है।',
          },
          {
            id: 'u1_m1_p4',
            left: '9 = The Number of Planets',
            right: 'Quinean substitution failure proving necessity-contexts are referentially opaque rather than purely extensional',
            rationale: 'Swapping co-referential terms flips `□(9 > 7)` from True into `□(planets > 7)` False.',
            rationaleHi:
              '**`9 = The Number of Planets`** Quine का वह उदाहरण है जो दिखाता है कि `□` के भीतर एक ही चीज़ के नाम बदलने से सच-झूठ पलट जाता है (`referential opacity`)।',
          },
          {
            id: 'u1_m1_p5',
            left: 'Epistemic vs. Deontic Modality',
            right: 'Necessity or possibility gauged against speaker evidence versus moral, legal, or institutional norms',
            rationale: '**von Fintel (2005)** distinguishes evidential reasoning (`"must have rained"`) from obligations (`"must obey"`).',
            rationaleHi:
              '**Epistemic vs. Deontic Modality** वक्ता के सबूतों (`बारिश हुई होगी`) और नैतिक/कानूनी नियमों (`मानना चाहिए`) पर टिकी संभावना या आवश्यकता को अलग करती है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Kripke (1971) vs. David Lewis (1971)',
        instruction: 'Match each **Unit 2 theory or example** (`Column A`) to its exact **philosophical thesis** (`Column B`).',
        instructionHi:
          'Unit 2 के हर सिद्धांत या उदाहरण को उसके सही दार्शनिक दावे से मिलाइए।',
        columnAHeader: 'Unit 2 Tool / Example',
        columnBHeader: 'Metaphysical Role',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Rigid Designator (Kripke 1971)',
            right: 'Name picking out the exact same individual in every possible world where that individual exists',
            rationale: '**Kripke (1971, p. 145)** separates rigid names (`"Nixon"`) from non-rigid descriptions.',
            rationaleHi:
              '**Rigid Designator (`Kripke 1971`)** हर उस दुनिया में ठीक उसी व्यक्ति को चुनता है जहाँ वह मौजूद है, न कि वर्णनों की तरह बदलता है।',
          },
          {
            id: 'u2_m1_p2',
            left: 'Hesperus = Phosphorus',
            right: 'Metaphysically necessary identity known strictly a posteriori through empirical astronomical observation',
            rationale: 'Pairs **Necessity of Identity** with rigid designators to break `Necessary = A Priori`.',
            rationaleHi:
              '**`Hesperus = Phosphorus`** अनुभव से जाना गया (**a posteriori**) पर फिर भी हर दुनिया में सच (**necessary**) रहने वाला पहचान-कथन है।',
          },
          {
            id: 'u2_m1_p3',
            left: 'Wooden Lectern vs. Ice',
            right: 'Kripkean Origin Essentialism proving a material artifact could not originally come from wholly alien matter',
            rationale: '**Kripke (1971, pp. 155–160)** anchors material identity inside actual material origin.',
            rationaleHi:
              '**Wooden Lectern vs. Ice** Kripke का **Origin Essentialism** दिखाता है कि लकड़ी की मेज़ शुरू से बर्फ से नहीं बनी हो सकती थी।',
          },
          {
            id: 'u2_m1_p4',
            left: 'Counterpart Relation (Lewis 1971)',
            right: 'Context-sensitive non-transitive qualitative similarity replacing literal trans-world identity across concrete realms',
            rationale: 'Saves Leibniz’s Law inside **Modal Realism** while keeping objects world-bound.',
            rationaleHi:
              '**Counterpart Relation (`Lewis 1971`)** ठोस अलग दुनियाओं में एक ही पहचान के बजाय गैर-transitive समानता से दुनियाओं को जोड़ता है।',
          },
          {
            id: 'u2_m1_p5',
            left: 'Personal vs. Bodily Counterparts',
            right: 'Twin similarity filters allowing actual physicalism P = B to coexist cleanly with body-swap modal intuitions',
            rationale: '**David Lewis (1971, pp. 203–211)** shows noun shifts switch counterpart criteria without dualism.',
            rationaleHi:
              '**Personal vs. Bodily Counterparts** Lewis को वास्तविक दुनिया में `P = B` मानते हुए भी शरीर बदलने की कल्पना को सच दिखाने देते हैं।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Essentialism, Possibilia & Barcan Formulas',
        instruction: 'Match each **Unit 3 technical construct** (`Column A`) to its **exact logical or ontological meaning** (`Column B`).',
        instructionHi:
          'Unit 3 की हर तकनीकी अवधारणा को उसके सटीक तार्किक या सत्तात्मक अर्थ से मिलाइए।',
        columnAHeader: 'Unit 3 Construct',
        columnBHeader: 'Exact Logical / Ontological Definition',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Existential Modal Essence',
            right: 'Defining F as essential to x whenever x cannot exist in any world without possessing F',
            rationale: '`□(Exists(x) → Fx)` rescues humanity for contingent mortals (`Robertson & Atkins 2018`).',
            rationaleHi:
              '**Existential Modal Essence (`□(Exists(x) → Fx)`)** नश्वर वस्तुओं के लिए उनकी मौजूदगी की दुनियाओं तक ही अनिवार्य गुण जाँचकर उन्हें बचाती है।',
          },
          {
            id: 'u3_m1_p2',
            left: 'Quine’s Cyclist Paradox',
            right: 'Contradiction triggered only when essence attaches wrongly to shifting social labels rather than the object',
            rationale: '`"Rational"` and `"two-legged"` are accidental to roles, resolving the paradox (`Robertson & Atkins`).',
            rationaleHi:
              '**Quine’s Cyclist Paradox** तब खत्म होता है जब essence अस्थायी काम (`"साइकिल चालक"`) के बजाय खुद उस इंसान से जोड़ा जाए।',
          },
          {
            id: 'u3_m1_p3',
            left: 'Actualism vs. Possibilism',
            right: 'Dispute over whether everything inside our widest existential quantifier is actual or includes mere possibilia',
            rationale: '**Takashi Yagisawa (2018)** contrasts Actualists (`∃ = Actual`) vs. Possibilists (`Lewis`).',
            rationaleHi:
              '**Actualism vs. Possibilism** इस बात की लड़ाई है कि सबसे बड़े `∃x` में केवल वास्तविक चीज़ें आती हैं या केवल संभावित `possibilia` भी।',
          },
          {
            id: 'u3_m1_p4',
            left: 'Barcan Formula (BF)',
            right: 'Principle forbidding accessible counterfactual worlds from adding new objects absent from our actual world',
            rationale: '`◇∃xFx → ∃x◇Fx` validates only under anti-expansion domains (`D(w′) ⊆ D(w)`).',
            rationaleHi:
              '**Barcan Formula (`BF`)** तभी चलता है जब दूसरी दुनियाओं में कोई नई चीज़ न जोड़ी जाए (`D(w′) ⊆ D(w)`)।',
          },
          {
            id: 'u3_m1_p5',
            left: 'Converse Barcan Formula (CBF)',
            right: 'Principle forbidding existing actual objects from failing to exist inside any accessible counterfactual world',
            rationale: '`□∀xFx → ∀x□Fx` validates only under increasing domains (`D(w) ⊆ D(w′)`).',
            rationaleHi:
              '**Converse Barcan Formula (`CBF`)** तभी चलता है जब हमारी दुनिया की कोई मौजूदा चीज़ दूसरी दुनिया में गायब न हो (`D(w) ⊆ D(w′)`)।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Kit Fine (1994) & Barbara Vetter (2011)',
        instruction: 'Match each **Unit 4 post-modal breakthrough** (`Column A`) to its **exact philosophical function** (`Column B`).',
        instructionHi:
          'Unit 4 की हर post-modal उपलब्धि को उसके सटीक दार्शनिक काम से मिलाइए।',
        columnAHeader: 'Unit 4 Breakthrough',
        columnBHeader: 'Philosophical Function',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Socrates and Singleton {Socrates}',
            right: 'Finean hyperintensional counterexample proving two-way necessity masks one-way directional essence',
            rationale: '`□` holds symmetrically, while **Essence** goes solely from `{Socrates}` to Socrates (`Fine 1994`).',
            rationaleHi:
              '**Socrates और `{Socrates}`** Fine का वह उदाहरण है जहाँ दोतरफा आवश्यकता होने के बावजूद essence सिर्फ एकतरफा (`{Socrates} → Socrates`) चलता है।',
          },
          {
            id: 'u4_m1_p2',
            left: 'Finean Priority Inversion',
            right: 'Treating Real Definition as primitive and explaining metaphysical necessity as truth grounded in all things’ natures',
            rationale: '**Kit Fine (1994, pp. 9–15)** puts **Essence first** and derives **`□` second**.',
            rationaleHi:
              '**Finean Priority Inversion** Real Definition (**Essence**) को पहले रखकर **Metaphysical Necessity (`□`)** को उसी से उत्पन्न मानती है।',
          },
          {
            id: 'u4_m1_p3',
            left: 'Socrates Not Equal to Eiffel Tower',
            right: 'Necessary truth about Socrates excluded from his essence because foreign landmarks do not define human nature',
            rationale: 'Exposes the irrelevance flaw inside `□(Exists(x) → Fx)`.',
            rationaleHi:
              '**Socrates ≠ Eiffel Tower** दिखाता है कि हर जरूरी सच (`□(Ex → Fx)`) किसी चीज़ के मूल स्वभाव का हिस्सा नहीं हो सकता।',
          },
          {
            id: 'u4_m1_p4',
            left: 'Vetter’s Graded Potentiality',
            right: 'One-place localized power operator anchoring possibility directly inside actual objects without stimulus conditionals',
            rationale: '**Barbara Vetter (2011)** evades **masks, finks, and spontaneous decay** cleanly.',
            rationaleHi:
              '**Vetter’s Graded Potentiality** शर्तों (`If S → M`) को छोड़कर सीधे चीज़ों की शक्तियों पर संभावना टिकाती है जिससे masks की दिक्कत खत्म होती है।',
          },
          {
            id: 'u4_m1_p5',
            left: 'Too Few Dispositions Objection',
            right: 'Challenge asking how actual Earthly entities can ground utterly alien physical laws or doubled cosmic matter',
            rationale: '**Vetter (2011, pp. 749–752)** highlights alien possibilities as Dispositionalism’s sharpest test.',
            rationaleHi:
              '**Too Few Dispositions Objection** पूछता है कि आज के भौतिक कण बिल्कुल नए और अनजान भौतिक नियमों की संभावना कैसे दे सकते हैं।',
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
          'Briefly explain **W. V. O. Quine’s (1953)** **Three Grades of Modal Involvement**, clarifying why ONLY **Grade 3** drags modal logic into **Aristotelian Essentialism**.',
        questionHi:
          '**W. V. O. Quine (1953)** के **Three Grades of Modal Involvement** को संक्षेप में समझाइए, और साफ कीजिए कि केवल **Grade 3** ही modal logic को **Aristotelian Essentialism** में क्यों घसीटता है।',
        keyTermsToInclude: [
          'Grade 1 (semantical predicate on quotes)',
          'Grade 2 (statement operator □)',
          'Grade 3 (quantifying-in ∃x□Fx)',
          'Referential Opacity (9 = planets)',
          'Aristotelian Essentialism',
        ],
        answerOutline: [
          'Define **Grade 1** (`"Nec"` as a predicate on quoted sentence names), **Grade 2** (`□` modifying closed formulas), and **Grade 3** (`variables outside □ binding inside □`: `∃x □Fx`).',
          'Demonstrate **Referential Opacity** via `□(9 > 7)` vs. `9 = number of planets` vs. `□(number of planets > 7)` (`false`!).',
          'Explain why **Grade 3** requires attributing properties to **bare objects independently of labels** (`Aristotelian Essentialism`).',
        ],
        modelAnswer:
          'In *"Three grades of modal involvement"* (1953, pp. 65–81), **W. V. O. Quine** classifies modal logic across three ascending tiers of commitment:\n\n1. **Grade 1 (`Semantical Predicate`):** `"Is-necessary"` applies strictly to **quoted closed sentence-names** (`e.g. Nec(‘9 > 7’)`). Though dependent on dubious analyticity, it stays inside safe extensional metalanguage.\n2. **Grade 2 (`Statement Operator`):** **`□`** (`Necessarily`) becomes an object-language prefix attaching to **unquantified closed propositions** (`□(9 > 7)`), avoiding bound cross-boundary variables.\n3. **Grade 3 (`Quantifying-In`):** External quantifiers reach inside modal scope (`∃x □(x > 7)`).\n\nOnly **Grade 3** crashes into **Aristotelian Essentialism**. Why? Modal operators are **referentially opaque**: substituting co-referential expressions inside `□(9 > 7)` (`using true astronomical identity 9 = the number of planets`) turns truth into falsity (`□(the number of planets > 7)` is false!). To make `∃x □(x > 7)` objectively true or false *of the bare object itself*, regardless of whether we name it `"9"` or `"planet-count"`, logicians must claim some traits (`> 7`) belong **essentially** to the object while others (`counting planets`) are **accidental**—reviving Quine’s dreaded Aristotelian metaphysics.',
        simpleAnswerHi:
          '**Quine (1953)** modal तर्क के तीन बढ़ते स्तर बताते हैं: **Grade 1** में `"is-necessary"` उद्धरण (`quotes`) में रखे बंद वाक्यों पर लगने वाला शब्द है, और **Grade 2** में `□` किसी बंद वाक्य के बाहर लगने वाला चिह्न है—जहाँ तक वर्णन के बदलाव से कोई बड़ा संकट नहीं आता। लेकिन **Grade 3** में बाहर के quantifier से `□` के अंदर मौजूद variable को बाँधा (`∃x □(x > 7)`) जाता है। यहीं **Referential Opacity** (`□(9 > 7)` सच पर `□(number of planets > 7)` झूठ) फूटती है: चूँकि `x` पर कोई वर्णन नहीं है, इसलिए हमें मानना पड़ता है कि वह वस्तु खुद अपने आप में (`essentially`) कुछ गुण रखती है और कुछ संयोग से—यही **Aristotelian Essentialism** है।',
        examinerNote:
          'Verify sharp demarcation across **all 3 Grades** and exact derivation linking **Opacity (`9 = planets`) → Grade 3 Essentialism**.',
        sourceAnchor: 'W. V. O. Quine (1953), pp. 65–81',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Show how **Kai von Fintel (2005)** unifies **Epistemic, Deontic, and Circumstantial modals** via **Kratzer’s Modal Base and Ordering Source**, and explain how Unit 1’s linguistic **`de dicto` / `de re`** split prepares **Unit 2’s possible-worlds debates**.',
        questionHi:
          'दिखाइए कि कैसे **Kai von Fintel (2005)** Kratzer के **Modal Base और Ordering Source** से **Epistemic, Deontic और Circumstantial modals** को एक करते हैं, और समझाइए कि Unit 1 का भाषाई **`de dicto` / `de re`** फर्क **Unit 2 के possible-worlds विवादों** की तैयारी कैसे करता है।',
        keyTermsToInclude: [
          'Univocal quantifiers (∀ necessity / ∃ possibility)',
          'Epistemic, Deontic, Circumstantial, Bouletic',
          'Modal Base (f) & Ordering Source (g)',
          'Contrary-to-Duty / Samaritan solution',
          'De Dicto vs. De Re scope ambiguity',
        ],
        answerOutline: [
          'Present **von Fintel’s (`2005`) core thesis**: instead of treating `"must"`/`"may"` as ambiguous dictionary twins, assign constant quantificational force (`□ = ∀, ◇ = ∃`) controlled contextually.',
          'Define **Modal Base (`f`: relevant background facts/evidence)** vs. **Ordering Source (`g`: moral, legal, or normal ideals ranking worlds)**, showing how **`g`** fixes Samaritan/conditional-duty paradoxes.',
          'Bridge **von Fintel (`2005`) ↔ Quine (`1953`)**: contrast ***de dicto*** scope (`□[Desc]`) with ***de re*** scope (`[Obj] □F`), showing why natural-language worlds semantics requires clear cross-world identity rules (`Kripke` vs. `Lewis`).',
        ],
        modelAnswer:
          'Natural language uses remarkably compact verbs like *"must"*, *"might"*, and *"ought"* across wildly unrelated arenas—detective guesses (**Epistemic**), legal mandates (**Deontic**), personal wishes (**Bouletic**), and physical laws (**Circumstantial**). In *"Modality and language"* (2005, pp. 20–27), **Kai von Fintel** showcases **Angelika Kratzer’s** elegant solution: modals are **univocal quantifiers over possible worlds** (`necessity = ∀`, `possibility = ∃`) whose interpretation relies strictly on two contextual sliders.\n\nFirst, the **Modal Base (`f`)** maps the utterance world `w` to a body of factual assumptions (`evidence available to a detective` for epistemic `"must"`, or `current physical biology` for circumstantial `"hydrangeas can grow here"`), isolating **accessible worlds (`∩f(w)`)**. Second, an **Ordering Source (`g`)** ranks those accessible worlds according to **laws, duties, or stereotypical normality**. Crucially, **`g`** rescues **contrary-to-duty obligations** (*"If you injured someone, you must help them"*): strictly ideal law-abiding worlds contain zero accidents, breaking bare modal logic—whereas ordering *accessible injury worlds (`f`)* by *closest compliance with duty (`g`)* yields exact conditional verdicts.\n\nCrucially, this semantic machinery connects Unit 1 straight to Quine’s **Grade 3 challenge**. Everyday syntax systematically exhibits ***de dicto* vs. *de re* scope ambiguity**: *"The champion must train daily"* means either *de dicto* (`rules require whoever wins to train`) or *de re* (`this concrete athlete is bound to train`). Resolving **`9 = planets`** syntactically via *de re* scope frees natural-language semantics—yet leaves **Unit 2’s** central question open: *what anchors an individual `x` across worlds in `∃x □Fx`?*',
        simpleAnswerHi:
          '**von Fintel (2005)** Angelika Kratzer के मॉडल से दिखाते हैं कि `"must"` और `"may"` को हर अर्थ के लिए अलग शब्द मानने के बजाय उन्हें हमेशा `∀` और `∃` रखा जाता है, जबकि संदर्भ से दो पैरामीटर जुड़ते हैं: **Modal Base (`f`)** जो प्रासंगिक तथ्य या सबूत देता है, और **Ordering Source (`g`)** जो कानून, नैतिकता या सामान्य नियम के हिसाब से दुनियाओं को क्रम देता है (जिससे *Good Samaritan* जैसे शर्तिया कर्तव्य भी सुलझते हैं)। यही संभव दुनियाओं वाला ढाँचा जब **Quine (`1953`)** के *de dicto* (`□` पूरे कथन पर) बनाम *de re* (`□` सीधे वस्तु पर) वाले सवाल से टकराता है, तो Unit 2 का मुख्य सवाल खड़ा होता है कि अलग-अलग दुनियाओं में किसी एक ही वस्तु (`x`) को पहचानने के नियम (**Kripke के Rigid Designators** बनाम **Lewis की Counterpart Theory**) क्या होंगे।',
        examinerNote:
          'Check exact functional contrast between **Modal Base (`f`)** and **Ordering Source (`g`)** plus clean bridge to *de re* scope.',
        sourceAnchor: 'Kai von Fintel (2005), pp. 20–27; W. V. O. Quine (1953), pp. 65–81',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Reconstruct **Saul Kripke’s (1971)** proof that **`Hesperus = Phosphorus`** is **Metaphysically Necessary yet A Posteriori**, clearing away the common misreading that Kripke treats empirical illusions as illusory worlds.',
        questionHi:
          '**Saul Kripke (1971)** के इस सबूत को फिर से लिखिए कि **`Hesperus = Phosphorus`** **Metaphysically Necessary होते हुए भी A Posteriori** है, और उस आम गलतफहमी को दूर कीजिए कि Kripke अनुभव के भ्रमों को अलग दुनिया मान लेते हैं।',
        keyTermsToInclude: [
          'Rigid Designator',
          'Self-Identity Necessity ∀x□(x=x)',
          'Leibniz’s Law (Indiscernibility of Identicals)',
          'Necessary A Posteriori',
          'Epistemic Counterpart vs. Genuine World',
        ],
        answerOutline: [
          'State **Necessity of Identity** proof (`∀x□(x=x)` + `Leibniz’s Law` → `∀x∀y(x=y → □(x=y))`).',
          'Apply **Rigid Designation** (`"Hesperus"` & `"Phosphorus"` pick out Venus across worlds) + empirical observation (`Hesperus = Phosphorus`) → `□(Hesperus = Phosphorus)` (*Necessary A Posteriori*).',
          'Explain why imagining `"Hesperus ≠ Phosphorus"` describes an **epistemic qualitative counterpart** (`two different celestial bodies mimicking evening/morning lights`), NOT Venus failing self-identity.',
        ],
        modelAnswer:
          'In *"Identity and necessity"* (1971, pp. 135–164), **Saul Kripke** rigorously decouples **epistemology (`a priori / a posteriori`)** from **metaphysics (`necessary / contingent`)** through two crisp steps.\n\nFirst, **Formal Proof of Necessary Identity:** Every entity is necessarily self-identical (`∀x □(x = x)`). By **Leibniz’s Law (`Indiscernibility of Identicals`)**, if `x = y`, anything true of `x`—including the modal property *being necessarily identical to `x`*—must also hold of `y`, yielding `∀x∀y (x = y → □(x = y))`.\n\nSecond, **Applying Rigid Designation:** Unlike accidental descriptions (`"the morning bright spot"`), proper names like **`"Hesperus"`** and **`"Phosphorus"`** act as **Rigid Designators**, hooking onto the **exact same planet (`Venus`)** across every counterfactual world where Venus exists. Once telescopes establish **empirically (`a posteriori`)** that `Hesperus = Phosphorus`, necessity follows automatically: `□(Hesperus = Phosphorus)`!\n\nWhy does `"Wait—couldn’t astronauts have found two distinct planets?"` fool us? Kripke clarifies we merely imagine an **epistemic doppelgänger world** where observers witness identical sky sightings generated by **two different planets**—never **Venus failing to equal Venus**!',
        simpleAnswerHi:
          '**Kripke (1971)** ज्ञान के तरीके (`a priori / a posteriori`) को सत्ता की स्थिति (`necessary / contingent`) से दो कदमों में अलग करते हैं: पहले, हर चीज़ खुद के समान जरूरी होती है (`∀x □(x = x)`), जिससे **Leibniz’s Law** लगाकर `∀x∀y(x = y → □(x = y))` निकलता है। दूसरे, `"Hesperus"` और `"Phosphorus"` दोनों **Rigid Designators** हैं जो हर उस दुनिया में जहाँ वह ग्रह मौजूद है सिर्फ **Venus** को ही चुनते हैं; और चूँकि खगोलशास्त्र ने अनुभव (**a posteriori**) से दोनों को एक पाया है, इसलिए उनका एक होना **Metaphysically Necessary (`□`)** है। रही बात इसकी कि हम दोनों को अलग होने की कल्पना कैसे कर लेते हैं—तो Kripke साफ करते हैं कि तब हम खुद Venus के अलग होने की नहीं, बल्कि एक **epistemic counterpart** स्थिति की कल्पना कर रहे होते हैं जहाँ कोई दो दूसरे तारे शाम और सुबह ठीक वैसे ही दिखते हों।',
        examinerNote:
          'Ensure **Weak Rigidity (`where x exists`)** and **exact epistemic counterpart explanation** appear clearly.',
        sourceAnchor: 'Saul A. Kripke (1971), pp. 135–164',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically contrast **Saul Kripke’s (1971)** **Possible-Worlds Stipulation & Essentialism** against **David Lewis’s (1971)** **Modal Realism & Counterpart Theory**, evaluating how each addresses **Trans-World Identity, Humphrey’s Objection, and the Person–Body Problem**.',
        questionHi:
          '**Saul Kripke (1971)** के **Possible-Worlds Stipulation & Essentialism** की तुलना **David Lewis (1971)** के **Modal Realism & Counterpart Theory** से कीजिए—मूल्यांकन करते हुए कि दोनों **Trans-World Identity, Humphrey’s Objection और Person–Body Problem** को कैसे संभालते हैं।',
        keyTermsToInclude: [
          'Stipulated vs. Discovered Worlds (Kripke)',
          'Rigid Designation & Origin Essentialism',
          'Modal Realism & World-Bound Objects (Lewis)',
          'Non-transitive Counterparts (PC vs. BC)',
          'Humphrey Objection & Leibniz’s Law',
        ],
        answerOutline: [
          '**Introduction**: Frame **Unit 2’s** fundamental clash (`responding to Quine’s Grade 3 challenge`): how do *de re* modal claims work across possible worlds?',
          '**Part 1 — Kripke (1971)**: Possible worlds are **stipulated counterfactual histories** of our actual world (`zero telescope-hunting needed!`); **Rigid Designators**, **Necessity of Identity**, and **Origin Essentialism (`wooden lectern`)** keep **trans-world numerical identity** rock-solid.',
          '**Part 2 — Lewis (1971)**: Rejects trans-world identity entirely inside **concrete Modal Realism** (`avoiding Leibniz’s Law contradictions for changing world-properties`); introduces similarity-based **Counterparts**.',
          '**Part 3 — Resolving Person = Body (`Lewis 1971`)**: Show how noun shifts (`"Person"` → **Personal Counterpart `PC`** vs. `"Body"` → **Bodily Counterpart `BC`**) explain mind–body swap intuitions *without* sacrificing physicalism (`P = B`).',
          '**Part 4 — Critical Clash (`Humphrey` vs. `Primitive Modality`)**: Weigh Kripke’s **Humphrey Objection** against Lewis’s charge that Kripkean/Actualist abstractionists rely on **unexplained primitive modality** (`plus evaluate four-dimensionalist stage analogies`).',
        ],
        modelAnswer:
          '**1. The Metaphysical Stakes of Unit 2:** Answering **W. V. O. Quine’s (1953)** demand to clarify quantifying across possible worlds (`∃x □Fx`) splits contemporary analytic metaphysics down a historic fault line represented cleanly by **Saul A. Kripke (1971)** and **David Lewis (1971)**.\n\n**2. Saul Kripke: Worlds as Stipulated Counterfactual Ways & Origin Essentialism (`1971, pp. 135–164`):** Kripke dismantles the `"Possible Worlds as Distant Planets"` picture through two linked arguments. First, **Rigid Designation & Necessary Identity** lock proper names directly onto actual individuals (`yielding Necessary A Posteriori identities like Hesperus = Phosphorus`). Second, Kripke confronts the false riddle of **"Trans-World Identification"**: critics asked how logicians identify `"Nixon"` inside a foreign universe if his appearance, career, or weight change! Kripke counters sharply that **possible worlds are NOT uncovered through Jules Verne telescopes—they are STIPULATED!** When I ask *"What if Nixon had lost?"*, I stipulate by definition that the counterfactual world concerns **our very own Richard Nixon** (`fixing identity directly by fiat`)—and what remains invariant across stipulations isn’t superficial descriptions (`"wearing glasses"`), but **Original Material & Biological Origin (`Origin Essentialism`: this wooden lectern couldn’t originally be ice)**.\n\n**3. David Lewis: Concrete Modal Realism & Counterpart Theory (`1971, pp. 203–211`):** **David Lewis** rejects Kripke’s `"stipulative"` stance at its root: **other possible worlds exist literally as concrete, spatio-temporally isolated universes** just as solid as Earth! Crucially, inside concrete worlds, **strict trans-world numerical identity explodes Leibniz’s Law**: if one numerical person sat literally inside *two* concrete worlds (`having 5 fingers in w₁ and 6 fingers in w₂`), one object would both have and lack a sixth finger! Lewis therefore seals every object strictly inside **one concrete world (`world-bound`)**, decoding *de re* `"Kripke could have had 6 fingers"` as: **another distinct concrete individual in another world—selected via qualitative similarity (`Counterpart Relation`)—has 6 fingers**.\n\n**4. Solving the Person–Body Paradox via Multiple Counterpart Filters (`Lewis 1971`):** Look at how brilliantly Lewis deploys **Counterparts** inside *"Counterparts of persons and their bodies"*. Materialists hold **Person `P` = Living Body `B`** inside our actual world; yet Cartesian intuition insists `P` might swap bodies (`while B gets left behind or killed`), threatening `P = B` under Kripke’s `∀x∀y(x=y → □(x=y))`! Unlike trans-world `=`, Lewis’s **Counterpart Relation** is **neither transitive nor unique, and depends upon which sortal filter context picks**. Saying `"Person P"` activates the **Personal-Counterpart relation (`PC`, weighting psychological/memory similarity)**, while `"Body B"` activates the **Bodily-Counterpart relation (`BC`, weighting cellular continuity)**! Inside one counterfactual brain-swap world, **`PC` tracks the memory-recipient** while **`BC` tracks the abandoned torso**—letting `P = B` stand strictly true in reality while validating `"I could inhabit another body"` cleanly without Cartesian souls!\n\n**5. Mutual Reckoning (`Humphrey` vs. `Reductive Parsimony`):** Kripke’s stinging **"Humphrey Objection"** strikes straight at Lewis’s heart: when Hubert Humphrey sighs *"I could have won in 1968"*, he cares about **himself winning**, NOT some disconnected stranger resembling him across another universe! Lewis fires back deftly: *First*, under **four-dimensionalist persistence** (`treating persons as chains of time-slices`), worrying about `"my pain tomorrow"` already works via **similarity/causal representation across distinct stages** (`just like Counterparts across worlds!`); *second*, Kripke’s stipulative abstractionism leaves **primitive modal notions (`consistent counterfactuals`) unexplained**, whereas Lewis’s multiverse purchases a non-circular **reductive analysis** of modality, counterfactuals, and properties.\n\n**6. Critical Verdict:** Whether one prefers **Kripke’s commonsense Actualist stipulation** (`preserving personal directness at the cost of primitive modality and Mind-Body origin puzzles`) or **Lewis’s towering systematic economy** (`saving Leibniz’s Law and physicalist P = B at the cost of concrete talking donkeys`), **Kripke (1971)** and **Lewis (1971)** permanently transformed modal metaphysics from dry syntax into rich ontology.',
        simpleAnswerHi:
          'Quine के **Grade 3 (`∃x □Fx`)** सवाल का जवाब Unit 2 में दो बड़े ध्रुवों में बँटता है। **Kripke (1971)** possible worlds को दूरबीन से देखे जाने वाले अलग ग्रह नहीं बल्कि हमारी इसी दुनिया के **stipulated** (कल्पित) विकल्प मानते हैं, जहाँ **Rigid Designators** और **Origin Essentialism** (`लकड़ी की मेज़ बनाम बर्फ`) से एक ही व्यक्ति अलग स्थितियों में पहचाना जाता है; इसी आधार पर वे Lewis पर **Humphrey’s Objection** उठाते हैं कि Humphrey को तो खुद इस बात की चिंता होती है कि *वह* जीत सकता था, न कि किसी और दुनिया में उसका कोई *दूसरा* हमशक्ल! इसके उलट **Lewis (1971)** हर दुनिया को ठोस व अलग-थलग मानकर **Leibniz’s Law** बचाने के लिए व्यक्ति को अपनी दुनिया में बाँध देते हैं और **Counterpart Theory** लाते हैं, जिससे **Person = Body** सच रहते हुए भी `PC` (मानसिक समानता) और `BC` (शारीरिक समानता) से शरीर-अदला-बदली की सहज समझ बच जाती है। दोनों की तुलना बताती है कि Kripke में हमारी सहज पहचान सुरक्षित रहती है पर modality मूल मानी जाती है, जबकि Lewis modality को घटा तो देते हैं पर ठोस बहु-जगतों की भारी कीमत चुकाते हैं।',
        examinerNote:
          'Top-band answer must trace **Kripkean Stipulation (`anti-telescope`) + Origin Essentialism**, **Lewis’s Leibniz-Law defense of world-bounding**, **exact `PC` vs. `BC` distinction**, and **Humphrey vs. Primitive Modality trade-off**.',
        sourceAnchor: 'Saul A. Kripke (1971), pp. 135–164; David Lewis (1971), pp. 203–211',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish **Categorical (`□Fx`)** and **Existential (`□(Exists(x) → Fx)`)** modal characterizations of **Essence (`Robertson & Atkins 2018`)**, explaining one decisive objection each faces.',
        questionHi:
          '**Essence (`Robertson & Atkins 2018`)** की **Categorical (`□Fx`)** और **Existential (`□(Exists(x) → Fx)`)** modal परिभाषाओं में फर्क कीजिए, और दोनों के सामने आने वाली एक-एक निर्णायक आपत्ति बताइए।',
        keyTermsToInclude: [
          'Categorical Modal Essence (□Fx)',
          'Existential Modal Essence □(Ex → Fx)',
          'Contingent existence flaw',
          'Trivial necessary properties (2+2=4, ≠ Eiffel Tower)',
          'Sortal / Origin Essentialism',
        ],
        answerOutline: [
          'Define **Categorical `□Fx`** (`F holds in every world`) and refute it via **contingent individuals** (`Socrates doesn’t exist in worlds where he isn’t born, wiping out humanity`).',
          'Define **Existential `□(Exists(x) → Fx)`** (`F holds in every world where x exists`), noting it saves Sortal/Origin traits cleanly.',
          'Present the decisive **Hyperintensional/Relevance objection**: `□(Exists(Socrates) → 2+2=4)` and `Socrates ≠ Taj Mahal` become falsely classified as Socrates’s `"essence"`.',
        ],
        modelAnswer:
          'In *"Essential vs. accidental properties"* (`2018, SEP`), **Teresa Robertson and Philip Atkins** trace two standard modal attempts to formalize **Essence**:\n\n1. **Categorical Modal Essence (`□Fx`):** Declares `F` essential to `x` iff `x` has `F` across **all possible worlds**. This collapses instantly for contingent individuals: because Socrates might never have been conceived, he lacks *every* empirical property (`even being human!`) in Socrates-free worlds—leaving only absurd logical truths.\n2. **Existential Modal Essence (`□(Exists(x) → Fx)`):** Repairs that failure by conditionalizing upon existence: `F` is essential iff `x` possesses `F` across **every world where `x` actually exists**. That cleanly preserves **Sortal (`human`)** and **Origin** traits.\n\n**Decisive Flaw of `□(Exists(x) → Fx)`:** Pure modal necessity remains **too coarse-grained (`hyperintensionally blind`)**! In every world where Socrates exists, `2 + 2 = 4`, `Socrates ≠ Taj Mahal`, and `Socrates ∈ {Socrates}` also hold automatically—falsely smearing utterly trivial truths and external mathematical landmarks into Socrates’s intimate **essence**, setting up **Kit Fine’s (1994)** revolution.',
        simpleAnswerHi:
          '**Robertson और Atkins (2018)** Essence को modal तर्क में उतारने के दो तरीके दिखाते हैं: पहली **Categorical (`□Fx`)** कहती है कि `F` किसी चीज़ `x` का अनिवार्य गुण तभी है जब `x` के पास `F` *हर* संभव दुनिया में हो—पर यह Socrates जैसे नश्वर जीवों पर तुरंत टूट जाती है क्योंकि जिन दुनियाओं में Socrates पैदा ही नहीं हुए, वहाँ वे इंसान या कुछ भी नहीं हैं। इसे बचाने के लिए दूसरी परिभाषा **Existential (`□(Exists(x) → Fx)`)** केवल उन्हीं दुनियाओं को देखती है जहाँ `x` *मौजूद* है, जिससे Sortal और Origin वाले गुण बच जाते हैं। लेकिन इसके खिलाफ भी निर्णायक **Hyperintensional/Relevance आपत्ति** खड़ी होती है: हर उस दुनिया में जहाँ Socrates हैं, `2 + 2 = 4` भी सच है और `Socrates ≠ ताजमहल` भी—पर ये बातें Socrates के असली स्वभाव (**essence**) के बारे में कुछ नहीं बतातीं।',
        examinerNote:
          'Check exact symbolic formulas (`□Fx` vs. `□(Ex → Fx)`) and clear statement of **why `□(Ex → Fx)` fails**.',
        sourceAnchor: 'Teresa Robertson & Philip Atkins (2018), SEP',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Examine the clash between **Actualism, Possibilism, and Williamson’s Necessitism (`Yagisawa 2018`)** through the lens of the **Barcan Formula (`BF`)** and **Converse Barcan Formula (`CBF`)** inside **Kripke’s Variable-Domain Semantics**.',
        questionHi:
          '**Kripke के Variable-Domain Semantics** में **Barcan Formula (`BF`)** और **Converse Barcan Formula (`CBF`)** के नजरिए से **Actualism, Possibilism और Williamson के Necessitism (`Yagisawa 2018`)** के टकराव की जाँच कीजिए।',
        keyTermsToInclude: [
          'Actualism vs. Possibilism',
          'Possibilia',
          'Barcan Formula BF (◇∃ → ∃◇ / D(w′) ⊆ D(w))',
          'Converse Barcan CBF (□∀ → ∀□ / D(w) ⊆ D(w′))',
          'Williamson’s Necessitism (contingently non-concrete)',
        ],
        answerOutline: [
          'Frame **Yagisawa (2018)**: **Actualism** denies non-actual objects (`∃ = Actual`), whereas **Possibilism** admits *possibilia* into widest `∃x`.',
          'Analyze **Kripke Variable Domains**: match **`BF` (`D(w′) ⊆ D(w)` — no new alien objects)** and **`CBF` (`D(w) ⊆ D(w′)` — no vanishing objects)** with sharp everyday counterexamples (`Wittgenstein’s possible child` falsifies `BF`; `I might never have been born` falsifies `CBF`).',
          'Evaluate **Timothy Williamson’s Necessitism**: rescuing constant domains (`both BF & CBF valid`) by proposing every possible entity **actually exists right now**, merely **contingently non-concrete** (`compare Ersatz Plantinga & Lewisian Concretism`).',
        ],
        modelAnswer:
          'As **Takashi Yagisawa (2018)** maps in *"Possible objects"* (`SEP`), whether reality contains **unactualized *possibilia*** (`unborn twins, flying horses`) turns directly on quantified modal logic’s two Barcan principles. **Actualists** insist our widest existential quantifier (`∃x`) ranges strictly over **actual objects**, whereas **Possibilists (`e.g. Lewis`)** admit **non-actual possible entities** while treating `"actual"` purely as an indexical pointing to *this* world.\n\n**Saul Kripke’s (1963) Variable-Domain Semantics** explains why **Contingent Actualism** must reject **both** classic axioms connecting `∀/∃` with `□/◇`:\n- **The Barcan Formula (`BF: ∀x□Fx → □∀xFx` / `◇∃xFx → ∃x◇Fx`):** Holds solely when accessible counterfactual worlds add **NO new entities (`D(w′) ⊆ D(w)`)**. Yet childless Ludwig Wittgenstein clearly *could* have fathered a biological child (`◇∃x Cx`), while no **actually existing entity (`∃x`)** right now *could* have been Wittgenstein’s offspring—refuting **`BF`**!\n- **The Converse Barcan Formula (`CBF: □∀xFx → ∀x□Fx` / `∃x◇Fx → ◇∃xFx`):** Holds solely when actual entities **never fail to exist (`D(w) ⊆ D(w′)`)**. Yet every contingent mortal (`Socrates`) fails to exist inside worlds where their parents never met—refuting **`CBF`**!\n\nTo escape patched variable-domain free logic without adopting Lewis’s concrete universes, **Timothy Williamson (`Necessitism`)** reclaims **Constant Domains (`saving BF, CBF, and pure S5`)** by claiming *every* merely possible person **actually exists right now**—not spatially, but as **contingently non-concrete objects (`lacking mass/extension`)**! Critics (`Yagisawa`) object wryly that stuffing actual reality with millions of silent non-concrete unicorns and unborn cousins merely disguises **Possibilism** inside Actualist clothing.',
        simpleAnswerHi:
          '**Yagisawa (2018)** के मुताबिक **Actualism** केवल वास्तविक चीज़ों को मानता है (`∃ = Actual`), जबकि **Possibilism (`Lewis`)** केवल संभावित (`possibilia`) को भी गिनता है। Kripke के Variable-Domain मॉडल में **`BF` (`◇∃xFx → ∃x◇Fx`)** तभी वैध होता है जब काल्पनिक दुनियाओं में कोई नई चीज़ न बढ़ सके (`D(w′) ⊆ D(w)`), जो Wittgenstein की अनजन्मी संतान के उदाहरण से Actualism में टूट जाता है; वहीं **`CBF` (`□∀xFx → ∀x□Fx`)** तभी वैध होता है जब कोई वास्तविक चीज़ किसी दुनिया से गायब न हो सके (`D(w) ⊆ D(w′)`), जो हमारी नश्वरता से टकराता है। इस बीच **Timothy Williamson** **Necessitism** लाकर दावा करते हैं कि हर संभावित वस्तु अभी *actually* मौजूद है, बस वह **contingently non-concrete** (बिना शरीर) है—जिससे सभी दुनियाओं के दायरे बराबर रहकर `BF`, `CBF` और स्थिर `S5` सब बच जाते हैं, हालांकि Actualists इसे वास्तविकता के अर्थ को बहुत खींचना मानते हैं।',
        examinerNote:
          'Reward crystal-clear alignment of **`BF` ↔ `D(w′) ⊆ D(w)`** (`alien child example`) and **`CBF` ↔ `D(w) ⊆ D(w′)`** (`contingent mortality`).',
        sourceAnchor: 'Takashi Yagisawa (2018), Possible Objects, SEP',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Barbara Vetter’s (2011)** motivation for developing **Modality Without Possible Worlds** (`via Dispositions/Potentialities`) and identify the sharpest objection (`"Too Few Dispositions"`) confronting her project.',
        questionHi:
          '**Barbara Vetter (2011)** की **Modality Without Possible Worlds** (`Dispositions/Potentialities` के जरिए) बनाने की वजह समझाइए, और उनके मॉडल के सामने आने वाली सबसे तीखी आपत्ति (`"Too Few Dispositions"`) स्पष्ट कीजिए।',
        keyTermsToInclude: [
          'Actualist Truthmakers (against parallel worlds)',
          'Borghini–Williams & Jacobs vs. Vetter Potentiality',
          'Masks, Finks & Spontaneous Decay',
          '◇P from localized Potentialities',
          'Too Few Dispositions / Alien Laws objection',
        ],
        answerOutline: [
          'State **Dispositionalism’s core intuition (`Vetter 2011`)**: modal claims like *"this glass can break"* get grounded directly in **actual worldly powers/potentialities**, avoiding concrete Lewisian realms or ghostly worlds.',
          'Explain why **Vetter’s single-place Potentiality** improves upon conditional dispositions (`If S → M`): it escapes **masks** (`styrofoam protection`) and **stimulus-free decay** (`radium`).',
          'Summarize **"Too Few Dispositions / Alien Possibilities"**: how can actual physical particles ground entirely **alien laws of physics** or larger universes?',
        ],
        modelAnswer:
          'In *"Recent work: Modality without possible worlds"* (2011, pp. 742–754), **Barbara Vetter** surveys an exciting **Actualist** revolution pioneered alongside **Andrea Borghini, Neil Williams, and Jonathan Jacobs**: **explain `◇P` (`possibility`) and `□P` (`necessity = ¬◇¬P`) purely through actual causal powers inside our own world**, deleting parallel possible worlds completely! Why travel to an alternate universe to confirm *"this crystal glass could break"* when its fragile molecular lattice (`its real power`) sits right on the table?\n\nCrucially, **Vetter** advances this program by shifting from brittle **Stimulus–Manifestation conditionals (`"if dropped, it shatters"`)** to **one-place Potentiality (`"it has the potential to break"`)**: **masks** (`wrapping fragile glass in dense foam`) stop conditional breaking without erasing fragility, and spontaneous nuclear decay occurs with zero trigger (`meaning Potentiality tracks ◇P directly!`).\n\nHowever, Vetter confronts the program’s sharpest test—**"Too Few Dispositions / Alien Possibilities"**: actual Earthly quarks hold powers only for *our* physics, leaving it deeply puzzling what real worldly object grounds possibilities involving **doubled cosmic mass or completely alien laws of nature**, forcing either **universal global potentialities** or principled limits on `S5` conceivability.',
        simpleAnswerHi:
          '**Vetter (`2011, pp. 742–754`)** Borghini–Williams और Jacobs के काम को आगे बढ़ाते हुए कहती हैं कि `"यह काँच टूट सकता है"` जैसे दावों को समझाने के लिए हमें समानांतर दुनियाओं के बजाय सीधे हमारी इसी **Actual** दुनिया की वस्तुओं में मौजूद वास्तविक शक्तियों से `◇` और `□` को निकालना चाहिए। वे पुराने `"अगर चोट लगे तो टूटेगा"` वाले conditional विश्लेषण की जगह सीधे एक-पक्षीय **Potentiality (`"टूटने की क्षमता"`)** चुनती हैं, क्योंकि यह **masks** (`पैकिंग फोम`) और बिना किसी बाहरी ट्रिगर के होने वाले **radioactive क्षय** से बच जाती है। हालांकि उनके सामने सबसे तीखी चुनौती **"Too Few Dispositions / Alien Possibilities"** की है कि आज की धरती पर मौजूद कण उन बिल्कुल अलग भौतिक नियमों या बड़े ब्रह्मांड की संभावना को कैसे आधार दे सकते हैं जिनकी शक्ति यहाँ किसी वस्तु के पास है ही नहीं।',
        examinerNote:
          'Look for accurate distinction between **Conditional Dispositions vs. Vetter’s Potentiality** (`masks/decay`) plus **Alien Laws** objection.',
        sourceAnchor: 'Barbara Vetter (2011), Analysis 71(4): 742–754',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Synthesize **DSE 11 (*Modality*)** around **Kit Fine’s (1994)** **Copernican Turn from Modality to Essence** and **Barbara Vetter’s (2011)** **Dispositional Potentiality**, tracing how they answer **W. V. O. Quine’s (1953) Skepticism** and supersede **Kripke–Lewis Possible Worlds (`1971`)**.',
        questionHi:
          '**Kit Fine (1994)** के **Modality से Essence की तरफ Copernican Turn** और **Barbara Vetter (2011)** की **Dispositional Potentiality** के इर्द-गिर्द **DSE 11 (*Modality*)** का निचोड़ लिखिए—दिखाते हुए कि ये **W. V. O. Quine (1953)** के संदेहवाद का जवाब कैसे देते हैं और **Kripke–Lewis Possible Worlds (`1971`)** से आगे कैसे बढ़ते हैं।',
        keyTermsToInclude: [
          'Quine’s Opacity & Aristotelian Essentialism warning (1953)',
          'Kripke’s Rigid Designators & Lewis’s Counterparts (1971)',
          'Hyperintensional `{Socrates}`, `≠ Eiffel Tower`, `2+2=4` (Fine 1994)',
          'Real Definition grounding Metaphysical □ (Fine)',
          'Vetter’s Potentiality grounding ◇ without Worlds (2011)',
          'Fine (Essence → □) + Vetter (Potentiality → ◇) complementarity',
        ],
        answerOutline: [
          '**Introduction**: Map **DSE 11’s** majestic circular arc—from **Quine’s 1953 anti-essentialist alarm**, through **Kripke & Lewis’s 1971 possible-worlds hegemony**, to **Fine (`1994`) & Vetter’s (`2011`) post-modal Aristotelian reclamation**.',
          '**Part 1 — The Rise & Limits of Possible Worlds (`Units 1–3`)**: Summarize **von Fintel’s Kratzerian worlds**, **Quine’s Grade-3 essentialist warning**, **Kripke (`Stipulation + Origin`)** vs. **Lewis (`Concrete Real Worlds + Counterparts`)**, and **Robertson & Atkins / Yagisawa’s Barcan–Modal impasse** (`showing `□(Ex → Fx)` fails to screen out trivialities and `Possibilia` bloats ontology`).',
          '**Part 2 — Kit Fine’s Hyperintensional Revolution (`1994`)**: Reconstruct **`{Socrates}`**, **`≠ Eiffel Tower`**, and **`2+2=4`**, proving **Essence (`Real Definition`)** cannot reduce to `□`; showcase Fine’s inversion defining **Metaphysical Necessity (`□`)** strictly **in virtue of all objects’ essences**.',
          '**Part 3 — Barbara Vetter’s Actualist Powers (`2011`)**: Explain how **Borghini–Williams, Jacobs, and Vetter** ground **`◇`** in **actual localized Potentialities (`defeating Masks & Humphrey-style alienation`)**, while assessing **"Too Few Dispositions" (`Alien Laws`)**.',
          '**Conclusion**: Weigh how **Fine (`Essence → □` for logic, math, set-identities)** and **Vetter (`Potentiality → ◇` for physical contingency)** jointly resolve Quine’s paradox—turning `"Aristotelian Essentialism"` from a logical stigma into analytic metaphysics’ cleanest foundation.',
        ],
        modelAnswer:
          '**1. The Historical Arc of *DSE 11 (`Modality`)*:** Few graduate courses trace as tightly unified a philosophical revolution as **DSE 11**. Across four units, students watch **possible-worlds semantics** rise to rescue logic from empiricist skepticism, reign supreme for three decades (`Kripke` and `Lewis`), crack under hyperintensional paradoxes (`Robertson & Atkins; Yagisawa`), and finally surrender explanatory primacy back to **Aristotle’s twin concepts of Essence (`Kit Fine 1994`) and Potentiality (`Barbara Vetter 2011`)**.\n\n**2. From Language & Skepticism to Possible-Worlds Hegemony (`Units 1–3`):** In **Unit 1**, **Kai von Fintel (2005)** displays possible worlds triumphantly inside natural-language semantics (`unifying epistemic, deontic, and circumstantial modals via Kratzer’s Modal Base `f` + Ordering Source `g``). Simultaneously, **W. V. O. Quine (1953)** blows the whistle on **Grade 3 quantified modal logic (`∃x □Fx`)**: because **`□`** is **referentially opaque** (`□(9 > 7)` true while `□(number of planets > 7)` false), quantifying across modal operators forces logicians to embrace **"Aristotelian Essentialism"**—treating objects as carrying intrinsic natures apart from wording!\n\n**Unit 2** saw **Saul Kripke (1971)** and **David Lewis (1971)** boldly answer Quine by building industrial-strength **Possible-Worlds Metaphysics**. Kripke’s **Rigid Designators**, **Necessity of Identity**, and **Origin Essentialism** broke `Necessary = A Priori` (`Hesperus = Phosphorus`), grounding trans-world identity inside **actual counterfactual stipulation** rather than telescope-peering. **David Lewis** responded with uncompromising **Modal Realism** and **Counterpart Theory** (`saving Leibniz’s Law inside concrete universes and reconciling physicalist `Person = Body` via `PC` vs. `BC` counterpart filters`). Yet **Unit 3** exposed deep fractures inside the possible-worlds paradigm: **Takashi Yagisawa (2018)** charted how rejecting **Barcan (`BF`)** and **Converse Barcan (`CBF`)** entangles Actualists and Possibilists in shadowy *possibilia*, while **Teresa Robertson & Philip Atkins (2018)** proved even **Existential Modal Essence (`□(Exists(x) → Fx)`)** stays **too coarse-grained** (`accepting `2+2=4` and `not the Taj Mahal` as Socrates’s `"essence"`!`).\n\n**3. Kit Fine’s Copernican Inversion (`1994, pp. 1–16`):** **Kit Fine** turns Unit 3’s irritation into an irreversible demolition. Comparing **Socrates** and his singleton set **`{Socrates}`**, Fine proves modal necessity runs **symmetrically (`□(Exists(Socrates) ↔ Socrates ∈ {Socrates})`)** whereas explanatory **Essence (`what a thing fundamentally IS`)** flows strictly **one-way**: containing Socrates defines **`{Socrates}`**, while belonging inside set-brackets contributes *zero* to what **Socrates** is! Backed by **`Socrates ≠ Eiffel Tower`** and **`2+2=4`**, Fine proves **Essence is hyperintensional**—refuting modal reductionism once and for all. Boldly, Fine flips explanatory direction (`p. 9–15`): treat **Real Definition (`□_x p`: true in virtue of `x`’s identity)** as primitive, and define **Metaphysical Necessity (`□p`)** derivatively as truths flowing from the **essences of ALL objects** (`mathematics from numbers’ natures; Hesperus = Phosphorus from Venus’s identity`). Notice how gracefully Fine answers **Quine (1953)**: yes, Quine was right that modality commits us to **Aristotelian Essentialism**—not as an embarrassing side-effect, but as the rightful source of `□`!\n\n**4. Barbara Vetter’s Potentiality Program (`2011, pp. 742–754`):** While Fine anchors **Necessity (`□`)** inside static identities (`Essence`), **Barbara Vetter** surveys the parallel **Dispositionalist (`Borghini–Williams, Jacobs, Vetter`)** assault anchoring **Possibility (`◇`)** directly inside actual worldly **Causal Powers / Potentialities**—**Modality *without* Possible Worlds**! Rather than consulting disconnected Lewisian doppelgängers (`whose failures triggered Kripke’s Humphrey complaint`), `"this crystal vase can break"` is made true *right here* by the **vase’s molecular potentiality (`robust against stimulus-masking foams and spontaneous decay unlike brittle conditionals`)**! Crucially, Vetter honestly registers the program’s hardest frontier: **"`Too Few Dispositions` / Alien Laws"**—whether actual physical particles possess sufficiently sweeping *iterated potentialities* to ground entirely alien physical constants.\n\n**5. Unified Verdict (`Essence + Potentiality`):** Together, **Fine (`Essence → □`, excelling at logic, math, and identity)** and **Vetter (`Potentiality → ◇`, excelling at physical contingency and causal capacity)** forge a coherent post-modal **Actualist Metaphysics**: modality ceases to float inside ghostly realms or parallel universes, settling cleanly back inside **what real things *ARE* (`Fine`)** and **what real things *CAN DO* (`Vetter`)**.',
        simpleAnswerHi:
          'DSE 11 का पूरा सफर एक खूबसूरत गोल चक्कर पूरा करता है: **Unit 1** में `von Fintel` जहाँ भाषा में possible worlds के इस्तेमाल को सँवारते हैं, वहीं `Quine (1953)` **Grade 3** और **Referential Opacity** से डराते हैं कि यह सीधे **Essentialism** की ओर ले जाएगा। **Unit 2** में `Kripke` और `Lewis` (`1971`) possible worlds (`stipulation + rigid designators` बनाम `Modal Realism + counterparts`) से *de re* modality को बचाते हैं, लेकिन **Unit 3** में `Robertson & Atkins` (`□(Ex → Fx)` का कचरा घुसना) और `Yagisawa` (`BF/CBF` बनाम `Necessitism`) दिखाते हैं कि केवल possible worlds से न तो Essence की सूक्ष्मता पकड़ में आती है और न ही अनजन्मी संभावनाओं की समस्या। आखिरकार **Unit 4** में **Kit Fine (`1994`)** `{Socrates}` और `≠ Eiffel Tower` से साबित करते हैं कि **Essence** पहले है और `□` उसी से निकलती है (Quine के डर को ही जीत बनाते हुए); जबकि **Barbara Vetter (`2011`)** **Potentiality** से बिना किसी समानांतर दुनिया के भौतिक संभावनाओं को वास्तविक दुनिया में उतार देती हैं—इस तरह `Fine` तार्किक/सत्तात्मक आवश्यकताओं को और `Vetter` प्राकृतिक शक्तियों को संभालकर possible worlds से आगे का रास्ता दिखाती हैं।',
        examinerNote:
          'Comprehensive 20-mark synthesis requires tracing **all 4 Units cleanly (`von Fintel & Quine → Kripke & Lewis → Robertson/Atkins & Barcan → Fine & Vetter`)**, highlighting **Quine-to-Fine inversion** and **Fine (`□`) + Vetter (`◇`) complementarity**.',
        sourceAnchor: 'Full DSE 11 Synthesis: von Fintel, Quine, Kripke, Lewis, Robertson & Atkins, Yagisawa, Fine, Vetter',
      },
    ],
  },
};

export default suite;
