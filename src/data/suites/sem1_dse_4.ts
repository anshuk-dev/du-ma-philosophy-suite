import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_dse_4',
  code: 'DSE 4',
  semester: 1,
  title: 'Topics in Indian Philosophy: Contemporary Reflections',
  guideWords: 'SPHOṬA — APOHA — COGNITION',
  orientation: {
    simpleOverview:
      'Could a 2,500-year-old Sanskrit grammar rulebook have something urgent to teach modern computer scientists, cognitive psychologists, and AI researchers? Topics in Indian Philosophy: Contemporary Reflections proves it does! This course pairs four giants of classical Indian thought with cutting-edge debates in linguistics, perception, aesthetics, and brain science. First, Pāṇini’s computational grammar and Bhartṛhari’s holistic theory of sentence meaning meet modern linguistics. Next, Buddhist thinker Dignāga’s startling idea—that words define things by ruling out what they are not—illuminates visual illusions. Then Ānandavardhana explores how poetry evokes unspoken emotion (dhvani). Finally, modern research on a geometric ’language of thought’ brings ancient and contemporary minds together.',
    simpleOverviewHi:
      'क्या कोई 2,500 साल पुरानी संस्कृत grammar की किताब आज के computer scientists, cognitive psychologists और AI researchers को कुछ ज़रूरी बात सिखा सकती है? ’Topics in Indian Philosophy: Contemporary Reflections’ साबित करता है कि हाँ, बिल्कुल सिखा सकती है! इस course में हम प्राचीन भारतीय दर्शन के चार बड़े नामों को आज की linguistics, perception, aesthetics और brain science की बहसों के साथ जोड़कर देखते हैं। पहले Pāṇini की computational grammar और Bhartṛhari की sentence-meaning theory आधुनिक linguistics से जुड़ती है, फिर Buddhist thinker Dignāga का apoha विचार (कि शब्द चीज़ों को दूसरों से अलग करके बताते हैं) visual illusions को समझने में मदद करता है। इसके बाद Ānandavardhana दिखाते हैं कि कविता अनकही भावना (dhvani और rasa) कैसे जगाती है, और आखिर में ’language of thought’ पर आज की geometric research प्राचीन और आधुनिक दिमाग को एक साथ लाती है।',
    whatIsIt:
      'Topics in Indian Philosophy: Contemporary Reflections—DU M.A. Elective DSE 4 (`CBCS PHIL 324`)—puts **classical Indian philosophy of language, logic, and aesthetics** (*Pāṇini, Bhartṛhari, Dignāga, and Ānandavardhana*) into direct conversation with **modern cognitive science, formal computation, linguistics, visual modularity, and Dehaene’s symbolic "Language of Thought."** Rather than treating ancient Sanskrit treatises as dusty museum relics, DSE 4 shows how Indian theories of **generative rules, sentence-holism (*sphoṭa*), exclusion-semantics (*apoha*), and aesthetic suggestion (*dhvani*)** directly illuminate twenty-first-century puzzles of mental representation.',
    whyItMatters:
      'Modern cognitive scientists ask three explosive questions: *(1)* Is human language or geometric intuition governed by **formal recursive computational rules** (`Pāṇini, Chomsky, Sablé-Meyer et al. 2022`)? *(2)* How do abstract words connect to rich un-conceptualized sensory particulars (`Dignāga’s Svalakṣaṇa vs. Sāmānya-lakṣaṇa` & *Anyāpoha*), and is early human vision cognitively encapsulated (`Amir & Firestone 2025` on Müller-Lyer)? *(3)* How can finite literal words trigger boundless emotional/aesthetic resonance (`Ānandavardhana’s Dhvani` & *Pratyabhijñā*)? DSE 4 answers all three from cross-tradition foundations.',
    unitArc:
      '**Unit 1** investigates **Language, Mind, and Generative Grammar**: **Pāṇini’s *Aṣṭādhyāyī*** (`5.2.93` on *indriya* as cognitive mark of *Indra/Prāṇa/Self*, bridged via **John Kadvany 2016** to Chomsky/Post formal computation) and **Bhartṛhari’s *Vākyapadīya* (Vol. I)** (*śabda-tattva*, **sphoṭa** vs. acoustic *dhvani* via **John Brough 1953**, and sentence-meaning holism). **Unit 2** turns to **Perception, Concepts & Modularity**: **Dignāga’s *Pramāṇasamuccaya* Ch. V (*Anyāpoha-pariccheda*, Hayes/Pind)** splitting bare perceptual *svalakṣaṇa* cleanly from conceptual *sāmānya-lakṣaṇa* where words mean **strictly via double exclusion (`non-non-cow`)**, paired with **Dorsa Amir & Chaz Firestone’s (2025)** examination of the **Müller-Lyer visual illusion** (*cognitive impenetrability vs. WEIRD cultural byproduct*). **Unit 3** moves to **Language, Art, and Thought** via **Ānandavardhana’s *Dhvanyāloka*** (**Dhvani** suggestion surpassing literal *abhidhā* and figurative *lakṣaṇā*, generating *Rasa-dhvani* linked to Kaśmīra **Pratyabhijñā** recognition). **Unit 4** leaps to contemporary neurobiology via **Mathias Sablé-Meyer, Kevin Ellis, Joshua Tenenbaum & Stanislas Dehaene (2022)** (*Cognitive Psychology* 139: proving human geometric perception uses an explicit discrete symbolic **Language of Thought (`LoT`)**, outperforming pure vision neural networks!).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Sanskrit & Cognitive Science Frameworks',
        competency:
          'Define Pāṇini’s etymology of *indriya* (`5.2.93`), Bhartṛhari’s *Sphoṭa vs. Dhvani*, Dignāga’s *Svalakṣaṇa vs. Sāmānya-lakṣaṇa*, Ānandavardhana’s *Dhvani*, and Dehaene/Sablé-Meyer’s geometric *Language of Thought*.',
        diagnosticCheck:
          'Can you explain in plain words why Bhartṛhari separates fleeting spoken *dhvani* from timeless meaningful *sphoṭa*, and what *apoha* (`"exclusion"`) means?',
      },
      {
        tier: 'Intermediate',
        focus: 'Mechanisms & Contemporary Analytical Bridges',
        competency:
          'Reconstruct Kadvany’s comparison between Pāṇinian meta-rules (`paribhāṣā`) and modern Turing/Post computation, Brough’s defense of *Sphoṭa* as linguistic phoneme/gesture unity, Dignāga’s rejection of realist *jāti* universals, and why the Müller-Lyer illusion tests Fodorian **Visual Modularity**.',
        diagnosticCheck:
          'Can you trace why Amir & Firestone (2025) criticize simplistic claims that "non-WEIRD carpenterless cultures lack Müller-Lyer illusions completely"?',
      },
      {
        tier: 'Advanced',
        focus: 'Cross-System Polemics (*Kumārila vs. Dignāga*, *Mīmāṃsā vs. Dhvani*, *CNN vs. LoT*)',
        competency:
          'Evaluate Kumārila’s critique of *Anyāpoha* (`double negation circularity`), how *Vyañjanā/Dhvani* escapes reduction to *Lakṣaṇā* (secondary metaphor) or *Anumāna* (Mahimabhaṭṭa), and how **Minimum Description Length (`MDL`)** in Sablé-Meyer et al. (2022) predicts human visual working-memory error rates across cultures better than convolutional neural nets (`CNNs`).',
        diagnosticCheck:
          'Can you show *both* why Mīmāṃsā tries to reduce poetic *Dhvani* into inference/metaphor *and* how Ānandavardhana’s *Dhvanyāloka* defeats that reduction?',
      },
      {
        tier: 'Expert',
        focus: 'Fine-Grained Nuances & Primary-Text Exam Traps',
        competency:
          'Keep straight subtle pitfalls: **Bhartṛhari’s *Dhvani* (`acoustic articulation`) ≠ Ānandavardhana’s *Dhvani* (`poetic suggestion`!)**, Pāṇini `5.2.93` (*Indra* = *Prāṇa/Ātman* via *Śatapatha 6.1.1.2*, NOT myth-worship), and why Dignāga’s *apoha* places words inside **Anumāna (Inference)** rather than **Pratyakṣa**.',
        diagnosticCheck:
          'Can you immediately catch an exam trap confusing **Bhartṛhari’s acoustic *dhvani*** (`mere noise revealing sphoṭa`) with **Ānandavardhana’s aesthetic *dhvani*** (`highest poetic suggestion`)?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: INTRODUCTION: TOPICS IN LANGUAGE, MIND, AND COGNITION
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Introduction: Topics in Language, Mind, and Cognition',
      whatThisUnitCovers:
        'This unit explores the classical Indian roots of formal linguistics and cognitive architecture via **Pāṇini’s *Aṣṭādhyāyī*** (focusing on `5.2.93` *indriya*, *jñāna*, *saṃjñāna*, contextualized with *Śatapatha Brāhmaṇa 6.1.1.2* & **John Kadvany 2016** on formal computation) and **Bhartṛhari’s *Vākyapadīya* Vol. I** (trans. K. A. S. Iyer; **John Brough 1953**) introducing **Śabda-tattva**, **Sphoṭa**, and **unconscious grammatical cognition**.',
      simpleIntro:
        'When you hear a friend say, ’Watch out, there’s a step!’ you don’t pause to add up word one plus word two like beads on a string—the whole meaning hits you in a single flash. Centuries ago, Indian thinkers asked two remarkably modern questions about that everyday miracle: how do grammar rules work like an exact computer program, and how does meaning leap from sounds to your mind? Here we see Pāṇini build an ultra-compact rule system for language and senses, and watch Bhartṛhari argue that a whole sentence carries an indivisible flash of insight (sphoṭa) rather than disconnected word-chunks.',
      simpleIntroHi:
        'जब कोई दोस्त आपसे कहता है, ’संभल कर, आगे सीढ़ी है!’, तो आप एक-एक शब्द को माला के दानों की तरह जोड़कर मतलब नहीं निकालते — पूरी बात एक झटके में समझ आ जाती है। सदियों पहले भारतीय दार्शनिकों ने इस रोज़मर्रा के करिश्मे पर दो बेहद आधुनिक सवाल पूछे: भाषा के rules एक सटीक computer program की तरह कैसे काम करते हैं, और आवाज़ से निकलकर अर्थ दिमाग तक कैसे पहुँचता है? यहाँ हम देखते हैं कि Pāṇini भाषा और indriya के लिए कितना compact rule system बनाते हैं, और Bhartṛhari तर्क देते हैं कि पूरा वाक्य टुकड़ों के बजाय एक indivisible flash of insight (sphoṭa) देता है।',
      readingGuides: [
        {
          citation: 'Pāṇini (Aṣṭādhyāyī 5.2.93), Kadvany (2016), Bhartṛhari (Vākyapadīya I, Iyer 1965) & Brough (1953)',
          simpleTakeaway:
            'Pāṇini wrote grammar rules so tight and systematic that John Kadvany compares them to modern computer algorithms—even examining how words for ’sense organs’ (indriya) tie into knowing. Meanwhile, Bhartṛhari (explained clearly by John Brough) argues meaning isn’t built one isolated word at a time: just like a melody makes sense as a whole tune, a sentence triggers one unified flash of understanding (sphoṭa).',
          deepInsight:
            'This cluster links Pāṇini’s rule-ordered generative formalism (meta-rules, recursion, and sūtra 5.2.93 on indriya as sign of Indra/mind) via Kadvany with Bhartṛhari’s Vākyapadīya I (Brahmakāṇḍa). Brough’s 1953 rehabilitation translates sphoṭa out of mystified ’sound-substance’ readings into structuralist linguistics, defending sentence-holism (akhaṇḍa-pakṣa) and pre-reflective verbal cognition (śabdabhāvanā) against atomistic word-meaning theories.',
          simpleTakeawayHi:
            'Pāṇini ने grammar के नियम इतने सटीक और व्यवस्थित लिखे कि John Kadvany उनकी तुलना आज के computer algorithms से करते हैं — यहाँ तक कि वे यह भी जांचते हैं कि ’sense organs’ (indriya) वाले शब्द जानने की प्रक्रिया से कैसे जुड़ते हैं। वहीं Bhartṛhari (जिन्हें John Brough साफ भाषा में समझाते हैं) कहते हैं कि मतलब एक-एक शब्द जोड़कर नहीं बनता: जैसे पूरी धुन मिलकर गाना बनती है, वैसे ही पूरा वाक्य एक साथ समझ की एक चमक (sphoṭa) पैदा करता है।',
          deepInsightHi:
            'यह reading cluster Pāṇini के rule-ordered generative formalism (meta-rules, recursion, और indriya को Indra/mind के संकेत के रूप में समझाने वाला sūtra 5.2.93) को Kadvany के ज़रिए Bhartṛhari के Vākyapadīya I (Brahmakāṇḍa) से जोड़ता है। John Brough का 1953 वाला लेख sphoṭa को किसी रहस्यमयी ’sound-substance’ की गलतफहमी से निकालकर structuralist linguistics में लाता है, और शब्द-दर-शब्द (atomistic) अर्थ-सिद्धांत के खिलाफ sentence-holism (akhaṇḍa-pakṣa) तथा pre-reflective verbal cognition (śabdabhāvanā) को मज़बूती से खड़ा करता है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Pāṇini’s Aṣṭādhyāyī (5.2.93): Indriya, Cognition & Formal Computation (Kadvany 2016)',
          tier: 'Basic',
          simpleBasicsHi:
            'Pāṇini की Aṣṭādhyāyī (~5th–4th century BCE) सिर्फ संस्कृत सीखने की किताब नहीं है, बल्कि दुनिया का सबसे पुराना generative formal system है जिसमें लगभग 4,000 algebraic sūtras हैं। मान लीजिए जैसे आज के computer compilers कुछ छोटे-छोटे rules और variables के ज़रिए पूरा code पढ़ लेते हैं, वैसे ही Pāṇini ने पूरी बोली जाने वाली संस्कृत को एक algorithmic grammar में समेट दिया, और sūtra 5.2.93 में indriya शब्द की जड़ें भी खोजकर mind (Indra / Prāṇa / Ātman) से जोड़ीं।',
          simpleDeepHi:
            'Kadvany (2016) दिखाते हैं कि Pāṇini ने modern computation (Post और Chomsky) जैसे meta-tags (it), zero-deletion (lopa), और recursive algorithms का इस्तेमाल हज़ारों साल पहले कर लिया था। साथ ही Aṣṭādhyāyī 5.2.93 (Śatapatha, Mahābhārata और Amarakośa के हवालों के साथ) indriyam को पाँच तरह से Indra यानी भीतरी Prāṇa या Ātman का संकेत (indraliṅgam, indradṛṣṭam आदि) बताकर grammar को सीधे cognitive philosophy की नींव से जोड़ता है।',
          layer1_whatIsIt:
            'Pāṇini’s monumental **Aṣṭādhyāyī** (~5th–4th century BCE) isn’t merely a Sanskrit rule-book—it is the world’s earliest **generative formal system** (`~4,000 algebraic sūtras`). Right inside `Aṣṭādhyāyī 5.2.93` (*"indriyam indraliṅgam indradṛṣṭam indrasṛṣṭam indrajuṣṭam indradattam iti vā"*), Pāṇini anchors cognitive philosophy in grammar (`citing Śatapatha 6.1.1.2 where Indra = Prāṇa/Ātman`), while **John Kadvany (2016)** demonstrates how Pāṇini invented **metalanguage markers (*it / anubandha*), recursion, and rewrite rules** mathematically equivalent to modern **Emil Post / Chomsky / Turing computation**!',
          layer2_whyItMattersAndAnalogy:
            'Think of how **modern computer compilers** parse source code using context-sensitive rewrite rules, pointers, and variables—2,400 years before computers existed, Pāṇini compressed an entire natural spoken language (`Sanskrit`) into a rock-solid algorithmic grammar! And look at `5.2.93`: instead of guessing etymologies fancifully, Pāṇini reveals why senses are called **indriyas**—they are **epistemic marks (*liṅga*), instruments seen/created/favored by *Indra* (`not thunder-god folklore, but inner Prāṇa/Witness-Self`, Śatapatha 6.1.1.2!)**, binding language cleanly to cognition (`jñāna`) and naming/awareness (`saṃjñāna`).',
          layer3_deepMechanism:
            'Examine **both prescribed anchors** of Unit 1’s Pāṇini module:\n**(1) Cognitive Etymology in *Aṣṭādhyāyī 5.2.93* (`& Śatapatha 6.1.1.2`, `Mahābhārata`, `Amarakośa 1.5.8–10`):**\n  - `Indriyam` carries five analytic senses pointing toward **Indra (*inner Prāṇa / Ātman*)**: *indraliṅgam* (`inferential mark proving internal conscious Self exists!`), *indradṛṣṭam* (`illumined/perceived by Self`), *indrasṛṣṭam* (`generated via Self`), *indrajuṣṭam* (`delighting Self`), *indradattam* (`gifted/assigned`). Thus grammar itself bridges outer senses into inner cognitive agency (`jñāna` vs. `saṃjñāna`).\n**(2) Kadvany (2016) — Pāṇini & Modern Computation:** Pāṇini pioneers **recursive rule-application (*utsarga–apavāda* general vs. exception conflict rules)**, **zero-morphemes (*lopa*)** (*"an empty element acting causally inside derivation"*!), **meta-variables (*pratyāhāra* abbreviations like `aC` for all vowels)**, and **formal syntactic levels** mirroring Chomsky’s *unconscious innate grammatical competence* (`Suggested Reading #22`).',
          layer4_dialecticalObjections:
            'Later formal logicians and skeptics ask: if Sanskrit is finite at any century, can Pāṇini’s algebraic calculus really generate *novel historical metaphors* cleanly without freezing language—and didn’t Pāṇini optimize **conciseness for human oral memory (`lāghava`)** rather than literally writing Silicon-Valley Turing theory? **Kadvany (2016)** answers carefully: although Pāṇini never intended a physical Turing tape, **mathematically his *anubandha* metalinguistic tags and *sūtra*-order recursion formalize generative decidability identically to modern Post production systems**!',
          layer5_expertFrontierAndTrap:
            'Textual Precision Guard (`5.2.93`): **NEVER translate `"Indra"` inside Pāṇini `5.2.93` purely as sky-god Indra throwing lightning!** Pairing `5.2.93` expressly with **Śatapatha Brāhmaṇa `6.1.1.2`** reveals that `"Indra"` in cognitive etymology stands specifically for **vital conscious *Prāṇa / Ātman*** (`indha` = the radiant inner self seen within), making senses (*indriya*) literally **epistemic marks (*liṅga*) inferring the inner conscious Self**!',
          primarySource: 'Pāṇini, Aṣṭādhyāyī 5.2.93 (& Śatapatha 6.1.1.2); John Kadvany (2016), History and Philosophy of Logic',
          recallAnchor: '**Aṣṭādhyāyī 5.2.93**: *Indriya* = 5 ways senses trace back to **Indra (*Prāṇa/Ātman*)**. **Kadvany (2016)**: Pāṇini invented *meta-tags (`it`)*, *zero-lopa*, & *recursive algorithms* matching **Post/Chomsky computation**.',
        },
        {
          id: 'u1_c2',
          name: 'Bhartṛhari’s Vākyapadīya (Vol. I): Sphoṭa Theory & Unconscious Verbal Cognition',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Bhartṛhari अपने ग्रंथ Vākyapadīya Vol. I (Brahmakāṇḍa) में Sphoṭa-vāda का बड़ा सिद्धांत देते हैं: दुनिया में कोई भी सोच या समझ भाषा और शब्द से पूरी तरह अलग नहीं होती (na so ’sti pratyayo loke yaḥ śabdānugamād ṛte)। उदाहरण के लिए, जब कोई ’COW’ बोलता है, तो /k/ की आवाज़ हवा में गायब होने के बाद ही /aʊ/ की आवाज़ आती है — फिर भी आपके दिमाग में पूरा शब्द एक साथ चमकता है, इसी एकीकृत समझ की चमक को Sphoṭa (या Pratibhā) कहते हैं।',
          simpleDeepHi:
            'Bhartṛhari के अनुसार Śabda-Brahman (Śabda-Tattva) ही वह चेतन आधार है जिससे सोच और जगत दोनों आकार लेते हैं, और वाणी तीन स्तरों से गुजरकर बाहर आती है: Paśyantī (भीतरी अविभाज्य दृष्टि), Madhyamā (मानसिक रूप), और Vaikharī (बोलने पर सुनाई देने वाली ध्वनि)। क्रम से आने वाली और मिटने वाली ध्वनियाँ अलग-अलग होते हुए भी अंदर मौजूद एक indivisible Sphoṭa को प्रकट करती हैं, और जन्मजात word–thought fusion की यह बात आधुनिक Chomsky की cognitive linguistics से जुड़ती है।',
          layer1_whatIsIt:
            'In **Vākyapadīya Volume I (*Brahmakāṇḍa*)** (K. A. S. Iyer trans. 1965), fifth-century philosopher-grammarian **Bhartṛhari** advances one of linguistics’ boldest cognitive hypotheses (**Sphoṭa-vāda**): **thought and language are completely inseparable** (*"no cognition occurs in the world without being intertwined with word-meaning"* — *na so ’sti pratyayo loke yaḥ śabdānugamād ṛte*), and meaning flashes instantaneously as an **indivisible holistic unit (*Sphoṭa*)** rather than a loose chain of dead separate letter-sounds!',
          layer2_whyItMattersAndAnalogy:
            'Pause and test an everyday perceptual paradox: when someone speaks the word **`"COW"`** (`/k/` → `/aʊ/`), `/k/` completely vanishes in acoustic air before `/aʊ/` is even pronounced! At zero single physical millisecond are `/k/` and `/aʊ/` physically together in your ear! **So how on earth can dead fleeting sounds combine to flash the unified meaning `"cow"` inside your mind?!** Bhartṛhari solves this puzzle cleanly: fleeting physical breaths/syllables (`dhvani` / *nāda*) merely **manifest/awaken** a single, indivisible, latent **Sphoṭa** (`"bursting-forth"` of holistic verbal meaning) sitting timelessly inside consciousness—just as glancing successively at hazy brushstrokes suddenly bursts a coherent **painted portrait** into one clear holistic flash (`Vākyapadīya 1.82–89`)!',
          layer3_deepMechanism:
            'Unpack Bhartṛhari’s **fourfold cognitive architecture of Language (*Vākyapadīya* Vol. I)**:\n**(1) *Śabda-Brahman / Śabda-Tattva* (`1.1–2`):** Word-Principle itself is ultimate conscious reality, out of which cosmos and cognition differentiate.\n**(2) Three Tiers of Speech Manifestation (*1.142–144*):** Language descends smoothly from silent un-differentiated **Paśyantī** (*intuitive holistic flash*), through inner conceptual **Madhyamā** (*silent mental syntax devoid of audible air*), down into audible physical syllables **Vaikharī** (*spoken out loud sequentially in time*).\n**(3) Sequential Sounds (*Prākṛta-Dhvani*) vs. Timeless Meaning-Unit (*Sphoṭa*):** Individual phonemes don’t contain isolated drops of meaning (`like building bricks`)! Instead, **every successive phoneme deposits a cumulative mental trace (*saṃskāra*)**, gradually clarifying the mind until the indivisible **Sentence-Sphoṭa (`Akhaṇḍa-pakṣa`)** flashes whole in one intuitive **Pratibhā** (*holistic grasp of meaning*)!\n**(4) Pre-Conceptual Innate Linguistic Cognition (*Chomsky Connection*):** Babies and birds display innate purposeful intuition (*pratibhā*) intertwined with deep pre-verbal linguistic potency—bridging cleanly to **Chomsky’s tacit/unconscious universal linguistic knowledge** (*Suggested Readings #22–23*)!',
          layer4_dialecticalObjections:
            '**Mīmāṃsakas (`Kumārila`)** and **Naiyāyikas (`Unit 1`!)** vehemently attack *Sphoṭa* as an unnecessary mythical entity: why invent a shadowy timeless *Sphoṭa* sitting behind sounds when **cumulative memory-traces (*saṃskāras*) left by the earlier letters `/c/`, `/o/` uniting cleanly inside awareness when `/w/` sounds (`saṃskāra-sahita-antya-varṇa`) explain sentence understanding effortlessly?!** Bhartṛhari and Maṇḍana Miśra counter-strike: *Memory traces (`saṃskāras`) of `/c/` and `/o/` only recall individual dead noises—never explaining **how order changes meaning** (`"dog bites man"` ≠ `"man bites dog"`!) without a unitary holistic Sentence-Sphoṭa!*',
          layer5_expertFrontierAndTrap:
            'Critical Terminology Clash Guard: **Watch the word *DHVANI* carefully between Unit 1 (`Bhartṛhari`) and Unit 3 (`Ānandavardhana`)!** In **Bhartṛhari’s *Vākyapadīya*** (Unit 1), **`Dhvani`** means strictly **merely the *physical outer sound-waves/utterances*** (`inferior fleeting vehicle manifesting invisible *Sphoṭa*`); whereas in **Ānandavardhana’s *Dhvanyāloka*** (Unit 3), **`Dhvani`** is honored as the **supreme *poetic suggestion*** transcending literal language! (*Wait—Ānandavardhana deliberately borrowed the grammarians’ term because *suggester words* manifest *poetic flavor* the exact way physical *dhvani* manifests *sphoṭa*!*).',
          primarySource: 'Bhartṛhari, Vākyapadīya Vol. I (K. A. S. Iyer trans., 1965)',
          recallAnchor: 'Successive vanishing sounds (`/c/-/o/-/w/`) manifest indivisible **Sphoṭa** (*holistic flash / Pratibhā*) across **Paśyantī → Madhyamā → Vaikharī**; innate **word–thought fusion** bridges to **Chomsky**.',
        },
        {
          id: 'u1_c3',
          name: 'John Brough (1953): Rehabilitating Sphoṭa in Modern Linguistics & Sentence Holism',
          tier: 'Advanced',
          simpleBasicsHi:
            '1953 के अपने मशहूर paper ’Some Indian Theories of Meaning’ में John Brough ने Bhartṛhari के Sphoṭa सिद्धांत को ’कोई रहस्यमयी संस्कृत जादू’ कहे जाने से बचाया और दिखाया कि यह आज की structural linguistics (Saussure और phoneme theory) के बहुत करीब है। आसान मिसाल लें: दिल्ली के तेज़ लहजे वाला कोई व्यक्ति और धीमे बोलने वाला कोई दूसरा व्यक्ति जब ’CAT’ बोलते हैं, तो आवाज़ की waves (Vaikṛta-dhvani: pitch, speed, loudness) बिल्कुल अलग होती हैं, फिर भी दिमाग एक ही स्थिर शब्द-रूप पहचान लेता है।',
          simpleDeepHi:
            'Brough (1953) साफ अंतर करते हैं कि पहले के व्याकरणकार Patañjali के लिए sphoṭa एक invariant sound-type या phoneme था (जबकि dhvani वास्तविक उच्चारण की आवाज़ थी), लेकिन Bhartṛhari इसे आगे बढ़ाकर indivisible Sentence-Sphoṭa तक ले जाते हैं। Brough यह भी समझाते हैं कि Prākṛta-dhvani (मूल ध्वनि-पैटर्न) और Vaikṛta-dhvani (बोलने वाले की रफ्तार या accent के बदलाव) को अलग रखने से पता चलता है कि वाक्य-समग्रता (sentence holism) शब्द-टुकड़ों के जोड़ पर नहीं बल्कि एक पूरे communicative flash पर टिकी है।',
          layer1_whatIsIt:
            'In his landmark paper *"Some Indian Theories of Meaning"* (*Transactions of the Philological Society* 52, 1953, pp. 161–176), Sanskritist-linguist **John Brough** rescues Bhartṛhari’s **Sphoṭa** doctrine from century-old Western dismissal (`"mystical Sanskrit magic"`), demonstrating that **Sphoṭa anticipates twentieth-century structural linguistics (*Saussurean sign*, *phonemes vs. allophones*, and *sentence-semantics holism*)** with extraordinary precision!',
          layer2_whyItMattersAndAnalogy:
            'Imagine two speakers—one with a raspy Delhi accent speaking fast, one with a calm slow drawl—pronouncing the word **"CAT"**. Physically on an audio oscilloscope, the sound-waves (`Vaikṛta-dhvani`: pitch, duration, loudness) look *completely different*! Yet inside human minds, both utterances trigger **one identical linguistic sign (`Sphoṭa`)**! John Brough proves Bhartṛhari wasn’t hallucinating spooky ghosts—he was drawing modern linguistics’ exact split between **variable physical acoustics (*phonetics/dhvani*)** and **invariant abstract linguistic signs (*phonology/semantics — sphoṭa*)**!',
          layer3_deepMechanism:
            'Follow **John Brough’s (1953)** three sharp comparative reconciliations (`pp. 161–176`):\n**(1) Patañjali vs. Bhartṛhari on *Sphoṭa*:** Brough carefully separates early grammarian Patañjali (`for whom *sphoṭa* is the invariant *sound-type / phoneme* contrasted with *dhvani* = speech duration/tone`) from **Bhartṛhari**, who elevates *sphoṭa* into the **indivisible meaning-bearing semantic unit** (`culminating in Vākya-sphoṭa — the Sentence!`), while splitting physical utterance into **Prākṛta-dhvani** (*essential acoustic pattern*) and **Vaikṛta-dhvani** (*speaker accent, speed, pitch*).\n**(2) Refuting Atomistic Word-Chaining (*Abhihitānvayavāda*):** Why does Bhartṛhari prioritize **Sentence (*Vākya-sphoṭa*)** over isolated dictionary words (**Pada**)? As Brough notes, isolated words abstracted by grammarians (`"bring"`, `"cow"`) are **artificial analytical fictions**: just as real meaning lives only inside a whole coherent utterance (*prefiguring Frege’s Context Principle & Wittgenstein!*), chopping a sentence into isolated beads ruins its dynamic holistic unity (**Pratibhā**).\n**(3) Bridge to *Prākṛta / Vaikṛta* & Saussurean Sign (`DSC 9` link!):** Brough shows *sphoṭa* operates remarkably close to **Saussure’s *langue*-sign**, grounding meaningful speech stably beneath acoustic variability without sacrificing holistic cognition.',
          layer4_dialecticalObjections:
            'Analytic semanticists (**Fregeans / compositionalists**, *Suggested Reading #16*) fire back smoothly against extreme *Vākya-sphoṭa* holism: *if sentences were genuinely indivisible wholes with zero independent real sub-word meanings, **how could humans understand completely brand-new grammatical sentences on first hearing** ("The purple giraffe balanced a teacup on Pāṇini’s grammar")?!* Modern **compositionality** requires building fresh sentence meanings systematically from stable constituent parts (`lexical semantics + syntax`)—a challenge forcing Bhartṛharians (`Prakriyā`) to accept *pragmatic* word-extraction alongside psychological sentence-flash (*Pratibhā*).',
          layer5_expertFrontierAndTrap:
            'Surgical Reading Trap (`Brough 1953`): **NEVER claim Brough equates *Sphoṭa* purely with Patañjali’s physical sound-loudness OR with "mystical silence"**! Brough painstakingly proves **(a)** Patañjali’s *sphoṭa* is the **invariant phonological type** vs. variable duration (*dhvani*), **(b)** Bhartṛhari expands it into **indivisible *Sentence-Sphoṭa* (`Vākya-sphoṭa`)**, and **(c)** *Vaikṛta-dhvani* covers purely speaker-specific speed/pitch after *Prākṛta-dhvani* conveys the core form!',
          primarySource: 'John Brough, "Some Indian Theories of Meaning" (TPS 52, 1953, pp. 161–176)',
          recallAnchor: '**Brough (1953)** rescues *Sphoṭa* from "mysticism": **Patañjali** (`phonological type`) → **Bhartṛhari** (`indivisible Sentence-Sphoṭa`), splitting *Prākṛta-dhvani* (`core pattern`) from *Vaikṛta-dhvani* (`speaker speed/accent`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Bhartṛhari’s Anti-Atomistic Proof for Indivisible Sphoṭa Over Fleeting Sounds',
          proponent: 'Bhartṛhari (interpreted by John Brough 1953)',
          sourceWork: 'Vākyapadīya Vol. I (Iyer trans. 1965); Brough, TPS 52 (1953)',
          premises: [
            'P1: Spoken words and sentences unfold sequentially through ephemeral acoustic vibrations (*dhvani*): earlier syllables vanish physically before subsequent syllables sound.',
            'P2: Non-existent perished sounds cannot physically assemble together in mid-air like bricks, nor does knowing isolated word-lists account for ordered grammatical unity (**Pratibhā**).',
            'P3: Yet competent listeners apprehend unified holistic meaning cleanly regardless of individual accent/speed variation (*vaikṛta-dhvani*).',
          ],
          bridgeRule: 'Holistic Manifestation Criterion (*Abhivyakti*): Sequential auditory sounds do not *build* meaning bit by bit—they deposit progressive clarifying cues until consciousness manifests one timeless indivisible **Sphoṭa** (`analogous to glancing brushstrokes revealing a single portrait`).',
          conclusion: 'C: Primary meaning-bearing language is an indivisible cognitive **Sentence-Sphoṭa** rooted in inner speech consciousness (`Paśyantī → Madhyamā → Vaikharī`), anticipating structuralist signs and holistic semantics.',
          classicObjection: 'Kumārila Bhaṭṭa (`Mīmāṃsā`) and Nyāya reply that cumulative auditory *memory-imprints (`saṃskāras`)* stored cleanly alongside the final syllable suffice without inventing any extra timeless *Sphoṭa*!',
          counterReply: 'Brough/Bhartṛhari counter that unorganized phonetic traces fail to preserve **syntactic hierarchy and whole-sentence flash (`pratibhā`)** (`"cat saw rat" ≠ "rat saw cat"`) without positing unified structural *Sphoṭa*.',
          simpleSummaryHi:
            'Bhartṛhari (*Vākyapadīya* I) कहते हैं कि बोले जाने वाले अक्षर (*dhvani*) एक-एक करके हवा में तुरंत गायब हो जाते हैं, इसलिए वे कभी ईंटों की तरह एक साथ इकट्ठे होकर अर्थ नहीं बना सकते; फिर भी श्रोता पूरा वाक्य-अर्थ एक पल में समझ जाता है। इसलिए भाषा की असली इकाई एक अखंड **Sentence-Sphoṭa** है जो `Paśyantī → Madhyamā → Vaikharī` के क्रम में प्रकट होती है। Kumārila और Nyāya कहते हैं कि आखिरी अक्षर के साथ पिछले अक्षरों के स्मृति-संस्कार (*saṃskāras*) जुड़ने से काम चल जाता है, पर Bhartṛhari और Brough जवाब देते हैं कि बिना क्रम वाले ध्वनि-निशानों से वाक्य का ढाँचा और अचानक चमकने वाली **pratibhā** नहीं समझाई जा सकती।',
        },
        {
          id: 'u1_a2',
          title: 'Kadvany’s Equivalence Proof Linking Pāṇinian Grammar to Modern Computation',
          proponent: 'John Kadvany (2016) on Pāṇini’s Aṣṭādhyāyī',
          sourceWork: '"Pāṇini’s Grammar and Modern Computation" (History and Philosophy of Logic, 2016)',
          premises: [
            'P1: Pāṇini’s *Aṣṭādhyāyī* employs formal meta-markers (*it / anubandha*), zero-operators (*lopa*), recursive rule-ordering (*utsarga–apavāda*), and symbolic abbreviations (*pratyāhāra*) to generate infinite grammatical Sanskrit derivations cleanly.',
            'P2: Simultaneously, sūtras like `5.2.93` (*indriya*) classify mind–sense markers systematically inside formalized cognitive vocabulary.',
            'P3: Structural properties of context-sensitive algebraic rewrite rules and metalanguage tags correspond mathematically to **Emil Post’s formal systems** and **Chomskyan generative grammar** (`unconscious syntactic rule competence`).',
          ],
          bridgeRule: 'Formal Generative Equivalence: Any explicit rule system encoding meta-syntactic variables, precedence conflict resolution, and zero-deletion over discrete symbol strings implements formal computation independently of electronic silicon.',
          conclusion: 'C: Classical Indian grammar (`Pāṇini`) stands not as unsystematic ancient philology, but as the historic discovery of **formal generative computation** illuminating innate human cognitive structure.',
          classicObjection: 'Skeptical philologists protest that Pāṇini relied on living human semantic intuitions (*vivakṣā* / speaker intention) externally, preventing the *Aṣṭādhyāyī* from functioning as a purely blind mechanical algorithm.',
          counterReply: 'Kadvany clarifies semantic intent (`vivakṣā`) feeds *inputs* clean into the formal derivation engine—just as modern programming code compiles user intentions via strictly formal computational rules!',
          simpleSummaryHi:
            'John Kadvany (2016) दिखाते हैं कि Pāṇini की *Aṣṭādhyāyī* सिर्फ प्राचीन शब्दों की सूची नहीं है, बल्कि उसमें meta-markers (*it / anubandha*), zero-operators (*lopa*), और recursive rule-ordering (*utsarga–apavāda*) बिल्कुल आधुनिक **Emil Post / Turing computation** और **Chomskyan** व्याकरण की तरह काम करते हैं—साथ ही `5.2.93` (*indriya*) जैसे सूत्र मन-इंद्रिय के संज्ञानात्मक रिश्ते जोड़ते हैं। भाषाविद आपत्ति करते हैं कि Pāṇini को बोलने वाले के आशय (*vivakṣā*) की ज़रूरत पड़ती है; Kadvany जवाब देते हैं कि जैसे प्रोग्राम में यूज़र का इनपुट बाहर से आता है पर अंदर का कोड पूरी तरह औपचारिक चलता है, वैसे ही *vivakṣā* इनपुट देता है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Indriya in Aṣṭādhyāyī 5.2.93 (*Śatapatha* link)',
          tradition: 'Pāṇinian Cognitive Grammar',
          literalMeaning: 'Inferential mark/instrument belonging to Indra (*Prāṇa/Self*)',
          technicalMeaning: 'Etymology deriving `indriya` (`sense-faculty`) as five ways sensory faculties signal, serve, and get created/illumined by inner **Indra (*Prāṇa/Ātman*)** (`Śatapatha 6.1.1.2`), bridging grammar into philosophy of mind.',
          simpleMeaningHi:
            '*Aṣṭādhyāyī* `5.2.93` और *Śatapatha Brāhmaṇa* `6.1.1.2` में **Indriya** शब्द की व्याख्या अंदरूनी **Indra (*Prāṇa / Ātman*)** के चिह्न (*liṅga*) और उपकरण के रूप में हुई है, जो व्याकरण को सीधे मन-दर्शन से जोड़ती है।',
          contrastTerm: 'Passive Unconscious Biological Flesh',
          sourceAnchor: 'Pāṇini, Aṣṭādhyāyī 5.2.93; Śatapatha Brāhmaṇa 6.1.1.2',
        },
        {
          term: 'Sphoṭa & Vākya-Sphoṭa',
          tradition: 'Grammatical Philosophy (Bhartṛhari / Brough 1953)',
          literalMeaning: 'Timeless indivisible bursting-forth of verbal meaning',
          technicalMeaning: 'Holistic semantic/linguistic sign manifested through sequential vanishing syllables (`dhvani`), culminating in **Sentence-Sphoṭa** (`the whole sentence flashing as one non-atomic Pratibhā`).',
          simpleMeaningHi:
            '**Sphoṭa** (खासकर **Vākya-Sphoṭa**) वह अखंड अर्थ-इकाई है जो पल भर में मिटने वाली ध्वनियों (*dhvani*) के सहारे एक पूरे वाक्य की चमक (**Pratibhā**) के रूप में मन में प्रकट होती है।',
          contrastTerm: 'Abhihitānvaya / Kumārila’s Varṇa-Memory Atomism',
          sourceAnchor: 'Bhartṛhari, Vākyapadīya Vol. I; John Brough (1953)',
        },
        {
          term: 'Prākṛta-Dhvani vs. Vaikṛta-Dhvani',
          tradition: 'Bhartṛhari’s Acoustic Stratification (Brough 1953)',
          literalMeaning: 'Primary invariant sound-form vs. secondary accidental variation',
          technicalMeaning: '**Prākṛta-dhvani** conveys core distinguishing phonological patterns manifesting *sphoṭa*; **Vaikṛta-dhvani** adds speaker-relative tempo, pitch, loudness, or raspy accent.',
          simpleMeaningHi:
            '**Prākṛta-dhvani** वह बुनियादी ध्वनि-ढाँचा है जो *sphoṭa* को प्रकट करता है (phoneme की तरह), जबकि **Vaikṛta-dhvani** बोलने वाले की तेज़ी, ऊँचाई या लहजे का बाहरी अंतर है।',
          contrastTerm: 'Ānandavardhana’s Aesthetic *Dhvani* (Suggestion)',
          sourceAnchor: 'Vākyapadīya Vol. I (Iyer); John Brough (1953)',
        },
        {
          term: 'Anubandha / Lopa / Pratyāhāra',
          tradition: 'Pāṇinian Formal Computation (Kadvany 2016)',
          literalMeaning: 'Meta-tags, zero-deletion, and symbol-set abbreviations',
          technicalMeaning: 'Algebraic computational devices enabling *Aṣṭādhyāyī*’s compact context-sensitive derivations, placing Indian grammar seamlessly alongside Post production systems and Chomskyan competence.',
          simpleMeaningHi:
            'Pāṇini के **Anubandha** (meta-tags), **Lopa** (zero-deletion), और **Pratyāhāra** (संक्षिप्त समूह) ऐसे बीजगणितीय औज़ार हैं जो *Aṣṭādhyāyī* को Post/Chomsky जैसे आधुनिक औपचारिक संगणन (*computation*) के समकक्ष खड़ा करते हैं।',
          contrastTerm: 'Ad Hoc Listing Dictionaries',
          sourceAnchor: 'John Kadvany (2016), History and Philosophy of Logic',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: PERCEPTION AND COGNITION
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Perception and Cognition',
      whatThisUnitCovers:
        'This unit examines the sharp boundary between **non-conceptual perception and conceptualized language/inference** via **Dignāga’s *Pramāṇasamuccaya* Chapter V (*Anyāpoha-pariccheda*, Hayes 1988 & Pind 2015)**—unveiling Buddhism’s radical negative semantics (`apoha`: words refer solely by **excluding the non-X**)—alongside **Dorsa Amir & Chaz Firestone’s (2025)** empirical cognitive-science test of **Visual Modularity & the Müller-Lyer Illusion** (*against simplistic WEIRD cultural claims!*).',
      simpleIntro:
        'Point to a cow and say ’cow’—how does one word cover millions of totally different spotted, brown, and white cows? Instead of claiming an invisible ’Cowness’ floats in the sky, Buddhist thinker Dignāga offers a brilliant twist called apoha (’exclusion’): the word ’cow’ simply marks off what is not a non-cow—like drawing a chalk circle by pushing everything else outside! This unit pairs Dignāga’s fierce nominalism (only unique momentary details are real; general labels are mental shortcuts) with Amir and Firestone’s 2025 psychology paper testing whether classic optical illusions are hardwired in our eyes or shaped by culture.',
      simpleIntroHi:
        'एक गाय की तरफ इशारा करके ’गाय’ कहिए — सोचिए, एक ही शब्द लाखों अलग-अलग चित्तीदार, भूरी और सफेद गायों को कैसे समेट लेता है? आसमान में तैरती किसी अदृश्य ’Cowness’ को मानने के बजाय Buddhist दार्शनिक Dignāga एक शानदार तरकीब बताते हैं जिसे apoha (’exclusion’) कहते हैं: ’गाय’ शब्द बस हर उस चीज़ को बाहर निकाल देता है जो non-cow है — जैसे बाकी सब कुछ बाहर धकेलकर चॉक से एक गोला खींच देना! यह unit Dignāga के तीखे nominalism (कि सिर्फ अनूठे क्षणिक ब्योरे असली हैं, और आम लेबल दिमाग के शॉर्टकट हैं) को Amir और Firestone के 2025 psychology paper से जोड़ता है, जो जांचता है कि optical illusions हमारी आंखों में जन्मजात हैं या संस्कृति से बनते हैं।',
      readingGuides: [
        {
          citation: 'Dignāga (Pramāṇasamuccaya Ch. V: Hayes 1988 & Pind 2015) & Amir & Firestone (2025)',
          simpleTakeaway:
            'Dignāga draws a sharp line between raw, one-of-a-kind reality you directly touch or see and the tidy labels your mind slaps onto it—arguing words work negatively by excluding what things aren’t. Jumping to modern psychology, Amir and Firestone examine the famous Müller-Lyer arrow illusion to ask: does growing up in carpentry-filled cities literally change how our eyes judge line length?',
          deepInsight:
            'Dignāga’s Pramāṇasamuccaya V (Anyāpoha-pariccheda, via Hayes and Pind) anchors Buddhist nominalism: only bare particulars (svalakṣaṇa) are causally efficacious reals, while universals (sāmānya-lakṣaṇa) are conceptual constructs (kalpanā) generated via double negation (anyāpoha). Pairing this with Amir & Firestone (2025) probes cognitive impenetrability and modularity—testing whether cultural experience penetrates early perception or operates post-perceptually.',
          simpleTakeawayHi:
            'Dignāga सीधे अनुभव होने वाली अनूठी असलियत और उस पर हमारे दिमाग द्वारा लगाए गए साफ-सुथरे लेबल्स के बीच तीखी लकीर खींचते हैं — उनका कहना है कि शब्द नकारात्मक तरीके से काम करते हैं, यानी वे जो नहीं हैं उसे बाहर करके मतलब बनाते हैं। फिर आज की psychology में आते हुए, Amir और Firestone मशहूर Müller-Lyer तीर वाले illusion को जांचते हैं ताकि पता चले कि क्या चौकोर इमारतों वाले शहरों में पलने-बढ़ने से सचमुच हमारी आंखों की लंबाई नापने का तरीका बदल जाता है।',
          deepInsightHi:
            'Dignāga का Pramāṇasamuccaya V (Anyāpoha-pariccheda, Hayes और Pind के ज़रिए) Buddhist nominalism की नींव रखता है: सिर्फ bare particulars (svalakṣaṇa) ही कार्य करने में सक्षम वास्तविक सत्ता (arthakriyā-samartha) हैं, जबकि universals (sāmānya-lakṣaṇa) दोहरे नकार (anyāpoha) से गढ़ी गई मानसिक रचनाएँ (kalpanā) हैं। इसे Amir & Firestone (2025) के साथ रखने से cognitive impenetrability और modularity की बहस खुलती है — यानी क्या सांस्कृतिक अनुभव शुरुआती perception के अंदर घुसता है या बाद की सोच के स्तर पर काम करता है।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Dignāga: Svalakṣaṇa vs. Sāmānya-lakṣaṇa & Nominalism',
          tier: 'Basic',
          simpleBasicsHi:
            'Pramāṇasamuccaya में Dignāga जानने के तरीके और असलियत को दो हिस्सों में बाँटते हैं: Direct Perception (Pratyakṣa) सिर्फ Svalakṣaṇa को पकड़ता है — यानी एकदम अनूठा, दोहराया न जा सकने वाला असली पल, जिसमें कोई शब्द या लेबल (kalpanāpoḍha) नहीं जुड़ा होता। मान लीजिए अभी आपकी चाय के प्याले पर पड़ती डूबते सूरज की एक चमकती बूंद: आंखें उस पल को बिना ’कप’ या ’नारंगी’ कहे सीधे पकड़ती हैं, लेकिन जैसे ही आप ’यह कप है’ बोलते हैं, दिमाग अपने बनाए आम खांचे (Sāmānya-lakṣaṇa) में चला जाता है।',
          simpleDeepHi:
            'Dignāga की इस Radical Epistemic Bifurcation (Pramāṇa-vyavasthā) में दोनों स्तर एक-दूसरे में नहीं घुलते: Pratyakṣa हमेशा क्षणिक, स्थान-समय में अनूठे और वास्तविक असर डालने वाले Svalakṣaṇa (जैसे असली आग जो जलाती है) को जानता है। इसके उलट भाषा और Anumāna (Inference) सिर्फ मानसिक कल्पनाओं (kalpanā) से बने Sāmānya-lakṣaṇa से काम चलाते हैं — यानी प्रत्यक्ष अनुभव और भाषा बिल्कुल अलग दो प्रमाण क्षेत्र हैं।',
          layer1_whatIsIt:
            'In *Pramāṇasamuccaya* (Ch. I & **Ch. V *Anyāpoha-pariccheda***, Hayes 1988 & **Ole Holten Pind 2015**), Buddhist master **Dignāga** splits reality and human cognition cleanly in two: **(1) Direct Perception (*Pratyakṣa*)** grasps strictly **Svalakṣaṇa**—the **unique, unrepeatable, ineffable real particular** free of all conceptual labels (`kalpanāpoḍha`)! **(2) Words and Inference (*Anumāna*)**, by contrast, NEVER touch unique real particulars directly; language operates solely over **Sāmānya-lakṣaṇa** (*mentally constructed general features*), making **verbal testimony a disguised species of inference (`śabda = anumāna`)**!',
          layer2_whyItMattersAndAnalogy:
            'Look closely at **one flaming drop of sunset orange lighting your teacup right now**: your direct visual sense (*pratyakṣa*) captures that unrepeatable flash instantaneously without saying `"cup"` or `"orange"`. The millisecond you open your mouth and say **"This is orange,"** notice what happened! Your voice just lumped that utterly unique one-off shimmer into a **generic mental bucket (`"orange"`)** shared with a million plastic cones and ripe tangerines across centuries! Dignāga proves **language CANNOT directly name unique reality (`Svalakṣaṇa`)**—every word operates like an abstract map classification inside **conceptual inference (`Sāmānya-lakṣaṇa`)**!',
          layer3_deepMechanism:
            'Contrast Dignāga’s **Radical Epistemic Bifurcation (*Pramāṇa-vyavasthā*)**:\n- **Perceptual Pole (*Pratyakṣa* → *Svalakṣaṇa*):** Grasps momentary, spatially/temporally unique efficient particulars (*arthakriyā-samartha* — e.g., real fire burning skin!). Zero concepts, zero names, zero universals (*kalpanāpoḍha*).\n- **Conceptual/Linguistic Pole (*Anumāna* → *Sāmānya-lakṣaṇa*):** Concepts and words (`"cow"`, `"blue"`) operate completely inside **thought-constructions (*vikalpa*)**. Why does Dignāga place **Śabda (*Verbal Testimony*) inside *Anumāna* (`Ch. V, verse 1`)**? Because hearing `"cow"` functions identically to seeing smoke: the word-mark **infers** the speaker’s communicative exclusion (`"excluding non-cows"`) via established linguistic convention (*saṃketa*), rather than perceiving any positive Platonic Universal (`gotva`) sitting in grass!',
          layer4_dialecticalObjections:
            '**Nyāya Realists (`Uddyotakara`)** and **Mīmāṃsakas (`Kumārila`)** attack this stark split fiercely: **(1)** *"Look outside!* Saying `Bring the cow!` isn’t inferring invisible abstractions—we perceive real **cow-ness (`gotva`) directly in the animal** (**Savikalpaka Pratyakṣa**)!"* **(2)** If words never touch real particulars (`svalakṣaṇas`), **how does listening to `"Don’t step in that fire!"` successfully save real flesh-and-blood walkers from getting burned?!** Dignāga (and later Dharmakīrti) replies via **indirect causal pragmatic efficiency**: although `"fire"` directly triggers an abstract mental rule (`excluding non-fire`), that conceptual sign guides practical bodily action cleanly toward real `svalakṣaṇa` embers (**pramāṇa-phala via indirect pragmatic coordination**)!',
          layer5_expertFrontierAndTrap:
            'Crucial Unit 2 Framing Guard: **Observe *Pramāṇa-vyavasthā* vs. *Pramāṇa-samplava* (`from DSC 4`!)**: Nyāya holds *perception, inference, and word* can all grasp the *very same pot* (**pramāṇa-samplava**); **Dignāga insists *Pratyakṣa* (`only svalakṣaṇa`) and *Anumāna/Language* (`only sāmānya-lakṣaṇa`) occupy mutually exclusive domains (`pramāṇa-vyavasthā`)**—AND Dignāga reduces **Words (*Śabda*) completely into Inference (*Anumāna*)** inside Ch. V (`Anyāpoha`)!',
          primarySource: 'Dignāga, Pramāṇasamuccaya Ch. V (Hayes 1988, pp. 252–308; Ole Holten Pind 2015)',
          recallAnchor: '**Pratyakṣa** → ineffable **Svalakṣaṇa** (`real efficient particular`); **Language/Inference** → conceptual **Sāmānya-lakṣaṇa** (`Pratyakṣa ≠ Language` = **Pramāṇa-vyavasthā**).',
        },
        {
          id: 'u2_c2',
          name: 'Dignāga’s Anyāpoha Theory: How Words Mean by Excluding the Other (Ch. V)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Pramāṇasamuccaya के Chapter V (Anyāpoha-pariccheda) में Dignāga के सामने बड़ा सवाल आता है: अगर Buddhists किसी असली ’Cowness’ (jāti/universal) को नहीं मानते, तो ’गाय’ शब्द दुनिया की लाखों भूरी-काली गायों के लिए एक साथ कैसे काम करता है? Dignāga कहते हैं कि शब्द एक digital search filter की तरह काम करता है — ’आम’ कहने के लिए किसी ’Mango-hood’ नाम के भूत की ज़रूरत नहीं, बस वह हर चीज़ को बाहर कर देता है जो ’non-mango’ है।',
          simpleDeepHi:
            'Pind (2015) और Hayes (1988) के मुताबिक Dignāga (PS V.1) शब्द को एक inferential mark मानते हैं जो केवल Anyāpoha (अन्य के अपोह यानी excluding non-X) से अर्थ देता है। अगर असली jāti हर गाय के अंदर पूरी बैठी होती, तो एक गाय के मरने या सींग कटने पर अजीब उलझनें पैदा होतीं; इसके बिना भी Anyāpoha ’Tree बनाम Śiṃśapā’ और ’blue lotus’ जैसे संबंधों को संभाल लेता है — हालांकि बाद में Kumārila इस पर ’non-cow circularity’ का बड़ा पलटवार करते हैं।',
          layer1_whatIsIt:
            'In **Chapter V (*Anyāpoha-pariccheda*)** of *Pramāṇasamuccaya* (Hayes 1988; Pind 2015), Dignāga faces a tough puzzle: *"Since you Buddhists fiercely deny real Platonic Universals (`sāmānya / jāti` like `cowness`), how does the word `"cow"` refer coherently to millions of brown, black, and spotted cows without collapsing into endless ambiguity?"* Dignāga’s genius answer is **Anyāpoha** (**"Exclusion of the Other / Non-X"**): the word `"cow"` never denotes a positive metaphysical universal `Cow-ness`; it functions purely by **differentiating/excluding everything that is NOT a cow (*apoha* of *a-go* / non-cow)**!',
          layer2_whyItMattersAndAnalogy:
            'Think of how **modern digital search filters or border customs work**: imagine you need to pull up only ripe mangoes out of an infinite messy cosmic orchard without ever creating an eternal spooky ghost called `"Mango-hood."` Every word draws a **negative fence (`excluding non-X`)**: calling something `"tree"` doesn’t reveal some mysterious inner Platonic Tree-Spirit; it simply **walls off rocks, dogs, clouds, and houses (`"non-trees"`)**—just like **Saussure’s negative differential value (`Unit 1 DSC 9`)** centuries before structuralism! Even better, it explains **why calling an individual *"blue lotus"* smoothly adds two compatible exclusions** (`not-non-blue` ∩ `not-non-lotus` → **sāmānādhikaraṇya / coreference**)!',
          layer3_deepMechanism:
            'Master **Dignāga’s three-part *Anyāpoha* semantics** (`Pind 2015` / `Hayes 1988` Ch. VII):\n**(1) Positive Refutation of Realist *Jāti* (`Universals`):** If real `cowness` were a single whole sitting inside Cow-1 and Cow-2 simultaneously, cutting Cow-1’s horn or Cow-1 dying would shatter `cowness` everywhere—and `"being present inside infinite distinct bodies without moving"` produces absurd spatial paradoxes (`Pind 2015`!). Nor can a speaker learn all infinite individual cows (`ānantya`) or avoid erratic drift (`vyabhicāra`).\n**(2) Negative Signification (*Anyāpoha* as Inferential Fence):** Therefore, just as a **smoke-mark** establishes fire purely by excluding **non-fire places (`lake`)** without seeing *everything* about fire, the word **`"cow"` expresses its own meaning *solely via exclusion of other things* (*svārtha-anyāpoha*, PS V.1)**!\n**(3) Solving Tree-Nesting Hierarchy (`Śiṃśapā / Tree` Inclusion via Negative Rules):** Notice how `"Śiṃśapā"` (a specific tree species) entails `"Tree"`, yet `"Tree"` does not entail `"Śiṃśapā"`: Dignāga proves **excluding *non-tree* includes excluding *non-śiṃśapā*** (`negative subset logic`—operating purely via semantic exclusion without touching real Platonic tree-essences!).',
          layer4_dialecticalObjections:
            '**Kumārila Bhaṭṭa (`Ślokavārttika Apohavāda`)** and **Uddyotakara** throw a devastating **Circularity Charge** at *Anyāpoha*: *"Hold on, Dignāga! How do you even recognize **\`non-cow\` (`a-go`)** in order to exclude it—unless you ALREADY positively recognize **\`cow\` (`go`)** first?!"* Worse: when you hear **`"This is a cow"`**, you don’t mentally sit there screaming `"No horses, no pots, no mountains!"`—you experience an immediate **positive image**! Later Buddhists (**Śāntarakṣita & Ratnakīrti**, refined in `Hayes/Pind`) rescue Dignāga subtly: psychologically a word triggers a **positive mental appearance (*pratibhāsa*)**, while **logically/ontologically** its reference still remains strictly **exclusionary (`apoha`)**—defeating Platonic realism cleanly!',
          layer5_expertFrontierAndTrap:
            'Essential Historical Nuance (`Pind 2015`): **NEVER misread Dignāga’s *Anyāpoha* as claiming human speakers consciously think of `"not-a-horse"` every time they whisper `"cow"`!** Dignāga explicitly borrows **Vyāḍi’s grammatical semantic semantics** (`excluding incompatible classes`) to prove **logical co-reference (*sāmānādhikaraṇya*: `"blue lotus"`)** and **inferential reliability** (`PS V.1`) without ever requiring a spooky realist Universal (`gotva`) in external ontology!',
          primarySource: 'Dignāga, Pramāṇasamuccaya V (Hayes 1988; Ole Holten Pind 2015)',
          recallAnchor: '`PS V.1`: Words = Inferential marks signifying solely via **Anyāpoha** (`excluding non-X`). Handles `Tree ⊃ Śiṃśapā` & `"blue lotus"` without **Platonic *Jāti*** (Kumārila counters with *non-cow circularity*!).',
        },
        {
          id: 'u2_c3',
          name: 'Visual Illusion & Modularity: Amir & Firestone (2025) on Müller-Lyer',
          tier: 'Advanced',
          simpleBasicsHi:
            'अपने 2025 के paper ’Is Visual Perception WEIRD?’ में Dorsa Amir और Chaz Firestone cognitive science की मशहूर बहस (Fodor की Modularity of Mind और Cognitive Impenetrability) की जांच करते हैं: क्या हमारा शुरुआती देखना संस्कृति से बदल जाता है? क्लासिक Müller-Lyer illusion देखिए — बराबर लंबाई की दो लाइनों पर अगर एक पर बाहर की ओर तीर (>—<) और दूसरी पर अंदर की ओर (<—>) हों, तो स्केल से नापकर जानने के बाद भी आंखें एक को लंबा देखती ही रहती हैं।',
          simpleDeepHi:
            'Amir और Firestone (2025) इस पुराने दावे (’Carpentered World’ और Segall et al. 1966 वाली थ्योरी कि non-WEIRD समाजों के लोगों को यह illusion नहीं होता) का बारीकी से ऑडिट करके उसे खारिज कर देते हैं। उनकी जांच बताती है कि उच्च-स्तरीय सोच या स्केल की जानकारी शुरुआती visual modules (Encapsulation) को नहीं मोड़ पाती — यह ठीक Dignāga के उस फर्क से मेल खाता है जहाँ raw perception (pratyakṣa) हमारी सीखी हुई conceptual सोच (kalpanā) से अलग और स्वतंत्र काम करता है।',
          layer1_whatIsIt:
            'In their landmark cognitive-science critique *"Is Visual Perception WEIRD? The Müller-Lyer Illusion and the Cultural Byproduct Hypothesis"* (*Psychological Review*, 2025), **Dorsa Amir and Chaz Firestone** test one of cognitive science’s boldest debates (**Fodor’s Modularity of Mind & Cognitive Impenetrability**): *Is early human visual perception strictly an automatic, encapsulated biological module (`like eye reflexes`), OR do cultural experiences—like living inside boxy Western right-angled rooms—literally rewire even basic illusions like the **Müller-Lyer arrow-line illusion** (`"WEIRD" populations`)*?',
          layer2_whyItMattersAndAnalogy:
            'Look at the classic **Müller-Lyer illusion**: two lines of strictly **identical length** where Line A wears outward arrows (`>—<`) and Line B wears inward arrows (`<—>`). Even after **measuring both lines with a ruler right in front of your own eyes**—and knowing intellectually they are 100% equal!—Line A **still looks stubbier and shorter than Line B**! Jerry Fodor (*Suggested Reading #27: Modularity of Mind*) hailed that stubborn illusion as smoking-gun proof that **early Vision is "cognitively impenetrable / modular"**: beliefs (`"I know they’re equal!"`) cannot talk down to reshape early visual machinery! Yet in 2010, famous behavioral researchers (`Henrich, Heine & Norenzayan`) used Segall’s 1966 cross-cultural data to argue **Non-WEIRD hunter-gatherers (*San foragers*) barely saw the illusion (`Carpentered World Hypothesis`)**—sparking a huge battle over whether **culture penetrates core human vision**!',
          layer3_deepMechanism:
            'Trace **Amir & Firestone’s (2025)** forensic debunking of simplistic "WEIRD Visual Exceptionalism" and what it shows for Unit 2 (`Perception vs. Cognition`):\n**(1) The "Carpentered World" & Cultural Byproduct Thesis:** Earlier theorists (`Segall et al. 1966`, popularized via `Henrich 2010` WEIRD paper) claimed Westerners grow up staring at 90° rooms, doorways, and rectangular skyscrapers, training brains to read arrow-wings (`<—>`) as three-dimensional receding corners—so **non-carpentered rural populations allegedly experience little or no Müller-Lyer illusion**, allegedly overturning universal visual modularity!\n**(2) Amir & Firestone’s (2025) Methodological Demolition:** Re-auditing decades of fieldwork and modern replications carefully, Amir & Firestone uncover massive **methodological flaws, tiny noisy sample measurements, task-comprehension confusions, and cherry-picking** behind the claim that non-WEIRD populations lack the illusion! Across clean modernized visual tests (**and non-human animals raised in natural environments!**), diverse global populations consistently experience **strong universal Müller-Lyer bias**, demonstrating deep evolutionary constancy rather than purely Western rectangular learning.\n**(3) Philosophical Payoff (`Linking Dignāga to Fodorian Modularity`):** Notice the dazzling philosophical echo across **Unit 2**! Both **Dignāga** (`pratyakṣa` pre-conceptual sensory intake separated sharply from cultural/linguistic *vikalpa* inferences!) AND **Fodor/Firestone** (`encapsulated early visual modules resisting higher conceptual knowledge and loose cultural determinism!`) argue for an **autonomous pre-linguistic layer of perception** stubbornly distinct from higher conceptual judgment!',
          layer4_dialecticalObjections:
            'Proponents of **Predictive Processing & Cognitive Penetrability** (**Andy Clark**, **Gary Lupyan**) push back against strict Fodorian/Firestone visual encapsulation: even if the *Müller-Lyer* illusion shows shared evolutionary geometry cues (`perspective depth`), language labels and top-down expectations demonstrably speed up color boundary detection (`Russian blue goluboy vs. siniy`) and alter ambiguous figure resolution—meaning perception and cognition trade information along hierarchical feedback loops rather than living behind unbreakable brick walls!',
          layer5_expertFrontierAndTrap:
            'Surgical Reading Trap (`Amir & Firestone 2025`): **Do NOT say Amir & Firestone deny ALL cross-cultural differences in human aesthetics or judgment!** Their surgical claim targets specifically the viral thesis that **basic low-level geometric *visual perception* (`Müller-Lyer`) is a purely Western "carpentered" cultural artifact (`WEIRD`)**—proving instead that flaws in classic cross-cultural experiments inflated fake variation over **robust species-wide visual architecture**!',
          primarySource: 'Dorsa Amir & Chaz Firestone, "Is Visual Perception WEIRD?" (Psychological Review, 2025); cf. Fodor (1983)',
          recallAnchor: 'Müller-Lyer stubbornly defies ruler knowledge (**Fodor Modularity / Encapsulation**); **Amir & Firestone (2025)** audit and dismantle the *"Non-WEIRD populations lack Müller-Lyer"* myth, defending universal perceptual architecture.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Dignāga’s Anyāpoha Proof Eliminating Realist Universals From Semantics',
          proponent: 'Dignāga',
          sourceWork: 'Pramāṇasamuccaya, Ch. V (Anyāpoha-pariccheda; Hayes 1988 & Pind 2015)',
          premises: [
            'P1: Realist theories claiming a word (`"cow"`) names all individuals separately suffer **infinity/incoherence (*ānantya & vyabhicāra*)**, while claiming it names one eternal shared Universal (*gotva*) creates absurd contradictions (`how does one undivided essence inhabit dying and unborn cows identically?`).',
            'P2: Reality contains strictly unique momentary particulars (*svalakṣaṇas*) grasped silently by non-conceptual *pratyakṣa*; words never directly touch unique particulars (`PS V.1`: *"verbal knowledge is not distinct from inference"*).',
            'P3: Just as smoke guarantees fire purely by excluding non-fire locations (*vyatireka*), every linguistic sign operates cleanly via **exclusion of what it is not (*anyāpoha*)**—explaining inclusion (`Tree ⊃ Śiṃśapā`) and coreference (`blue lotus`) via intersection of negative fences.',
          ],
          bridgeRule: 'Inferential Exclusion Equivalence (`PS V.1`): Because communication requires only bounded negative differentiation rather than metaphysical positive essences, *anyāpoha* suffices completely for linguistic truth and practical guidance.',
          conclusion: 'C: Words have **no direct positive universal referents**—every general term signifies via **exclusion of its complement (*anyāpoha*)**, unifying verbal semantics under **inference (*anumāna*)**.',
          classicObjection: 'Kumārila Bhaṭṭa (`Ślokavārttika`) charges blatant circularity: excluding `"non-cow"` (`a-go`) is utterly impossible unless we *already* understand positive `"cow"` (`go`)—plus `"blue lotus"` feels positive, not negative!',
          counterReply: 'Later Dignāgans (`Śāntarakṣita / Ratnakīrti`) answer: psychologically/conceptually the mind forms a vivid **positive mental image (*ākāra / pratibhāsa*)** directly while *ontologically* its truth-ground remains strictly differential exclusion (`apoha`).',
          simpleSummaryHi:
            'Dignāga (*Pramāṇasamuccaya* V) कहते हैं कि शब्द अगर हर एक गाय का नाम ले तो अनंत दोष (*ānantya*) आएगा, और कोई शाश्वत Platonic universal (*gotva*) भी नहीं है क्योंकि असल दुनिया में सिर्फ क्षणिक **svalakṣaṇas** हैं। इसलिए हर सामान्य शब्द अपने से उल्टी सभी चीज़ों को बाहर निकालकर—यानी **Anyāpoha (’non-cow’ का बहिष्कार)**—अर्थ देता है, जिससे भाषा भी एक तरह का अनुमान (**anumāna**) बन जाती है। Kumārila इसे **circular** बताते हैं कि बिना ’गाय’ को जाने ’गैर-गाय’ कैसे अलग करेंगे; बाद के बौद्ध (Śāntarakṣita / Ratnakīrti) जवाब देते हैं कि मन में एक सकारात्मक छवि (*ākāra / pratibhāsa*) दिखती है जबकि संदर्भ नकारात्मक बहिष्कार से बनता है।',
        },
        {
          id: 'u2_a2',
          title: 'Amir & Firestone’s Defense of Visual Architecture Against the WEIRD Cultural Byproduct Claim',
          proponent: 'Dorsa Amir & Chaz Firestone',
          sourceWork: '"Is Visual Perception WEIRD? The Müller-Lyer Illusion..." (Psychological Review 2025)',
          premises: [
            'P1: The **"Cultural Byproduct / WEIRD Hypothesis"** (`citing Segall 1966 / Henrich 2010`) claims Western exposure to rectangular rooms (*Carpentered World*) creates the Müller-Lyer illusion, making low-level visual perception culturally malleable rather than modular.',
            'P2: Rigorous audit of historic non-WEIRD field data reveals severe experimental artifacts (*unmatched stimuli scales, misunderstood instructions, fragile tiny samples*) alongside strong contemporary demonstrations of the illusion across diverse human groups and non-carpentered animal models.',
            'P3: Because conscious explicit knowledge (`"measuring lines with a ruler"`) and diverse environments both fail to erase the illusion, early visual geometry resists high-level beliefs (*cognitive impenetrability*).',
          ],
          bridgeRule: 'Cross-Species & Replicable Architecture Criterion: When an empirical perceptual bias persists consistently across varied cultures, animal species, and explicit counter-beliefs once methodological noise is stripped away, its engine reflects evolved **modular visual processing** rather than arbitrary Western learning.',
          conclusion: 'C: Visual perception (`Müller-Lyer`) is **not** a "WEIRD cultural byproduct"; it supports **deep evolutionary perceptual–cognitive boundaries** echoing Fodorian modularity.',
          classicObjection: 'Cultural psychologists and predictive-coding theorists protest that small measurable sensitivity differences *do* vary subtly with ecological angles (`urban horizons vs. open plains`), showing soft top-down calibration even atop universal biology.',
          counterReply: 'Amir & Firestone welcome subtle ecological calibration tuning *degree*, while decisively dismantling the sensational claim that human vision’s foundational illusions are manufactured ex nihilo by European carpentry.',
          simpleSummaryHi:
            'Amir और Firestone (2025) उस चर्चित **’WEIRD Cultural Byproduct Hypothesis’** को चुनौती देते हैं जो दावा करती थी कि **Müller-Lyer illusion** सिर्फ चौकोर कमरों में रहने वाले पश्चिमी लोगों को होता है। पुरानी फील्ड स्टडीज़ की जाँच में भारी प्रयोगात्मक गड़बड़ियाँ मिलीं, और जब उन्हें सुधारा गया तो अलग-अलग संस्कृतियों व जानवरों में भी यह भ्रम दिखा—साथ ही स्केल से नापकर जान लेने के बाद भी आँख को यह भ्रम दिखता रहता है। सांस्कृतिक मनोवैज्ञानिक कहते हैं कि कोणों के हिसाब से थोड़ा फर्क तो पड़ता है; Amir & Firestone इसे स्वीकार करते हुए साबित करते हैं कि इस भ्रम की बुनियादी बनावट संस्कृति से नहीं बल्कि विकसित **visual modularity** से आती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Svalakṣaṇa vs. Sāmānya-lakṣaṇa',
          tradition: 'Dignāga’s Epistemology (Pramāṇasamuccaya)',
          literalMeaning: 'Self-characterized unique particular vs. universally shared construct',
          technicalMeaning: '**Svalakṣaṇa** is momentary, ineffable causal reality grasped exclusively by non-conceptual *pratyakṣa*; **Sāmānya-lakṣaṇa** is the mentally constructed general concept shared across language and *anumāna* (**Pramāṇa-vyavasthā**).',
          simpleMeaningHi:
            'Dignāga के अनुसार **Svalakṣaṇa** क्षणिक और अद्वितीय असली वस्तु है जिसे सिर्फ निर्विकल्प *pratyakṣa* छूता है, जबकि **Sāmānya-lakṣaṇa** मन द्वारा गढ़ी गई सामान्य धारणा है जिस पर भाषा और *anumāna* चलते हैं।',
          contrastTerm: 'Nyāya *Pramāṇa-samplava* & Realist *Jāti*',
          sourceAnchor: 'Dignāga, Pramāṇasamuccaya V (Hayes 1988; Pind 2015)',
        },
        {
          term: 'Anyāpoha ("Exclusion of the Other")',
          tradition: 'Buddhist Nominalist Semantics (Dignāga PS V)',
          literalMeaning: 'Signification strictly by excluding everything other than X',
          technicalMeaning: 'Theory holding `"cow"` does *not* denote an external universal *cowness*; it excludes **non-cows (`a-go`)**—linking language directly to inferential negative rules (*PS V.1*).',
          simpleMeaningHi:
            '**Anyāpoha** का अर्थ है कि ’गाय’ जैसा शब्द किसी बाहरी जाति (*gotva*) को नहीं बताता, बल्कि वह उन सभी चीज़ों को बाहर कर देता है जो **गैर-गाय (`a-go`)** हैं—इस तरह भाषा सीधे अनुमान से जुड़ती है।',
          contrastTerm: 'Mīmāṃsā/Nyāya Realist *Jāti* Semantics',
          sourceAnchor: 'Dignāga, PS V; Pind (2015)',
        },
        {
          term: 'Cognitive Impenetrability & Visual Modularity',
          tradition: 'Cognitive Science (Fodor 1983; Amir & Firestone 2025)',
          literalMeaning: 'Early visual modules isolated from conscious beliefs/culture',
          technicalMeaning: 'Property whereby explicit beliefs (*"I measured the Müller-Lyer lines equal!"*) cannot turn off the visual illusion, supporting encapsulated **bottom-up perceptual architecture** over pure cultural fabrication.',
          simpleMeaningHi:
            '**Cognitive Impenetrability** और **Visual Modularity** दिखाती हैं कि स्केल से नापकर सच जान लेने पर भी *Müller-Lyer* जैसा दृश्य भ्रम बंद नहीं होता, यानी शुरुआती दृष्टि-तंत्र ऊँची सोच से स्वतंत्र काम करता है।',
          contrastTerm: 'WEIRD Cultural Byproduct Hypothesis / Strong Cognitive Penetrability',
          sourceAnchor: 'Amir & Firestone (2025), Psychological Review; Fodor (1983)',
        },
        {
          term: 'Carpentered World Hypothesis (Critiqued)',
          tradition: 'Cross-Cultural Vision Debate (Segall / Henrich vs. Amir & Firestone)',
          literalMeaning: '90-degree urban architecture purportedly training perspective illusions',
          technicalMeaning: 'Hypothesis claiming linear-perspective illusions (`Müller-Lyer`) arise only from Western boxy rooms (`"WEIRD"` cultures)—methodologically challenged in **Amir & Firestone (2025)**.',
          simpleMeaningHi:
            '**Carpentered World Hypothesis** यह दावा करती थी कि समकोण वाले शहरी कमरों की वजह से सिर्फ WEIRD संस्कृतियों को ही दृश्य भ्रम होते हैं—जिसे **Amir & Firestone (2025)** ने प्रयोगात्मक गड़बड़ियाँ दिखाकर खारिज किया।',
          contrastTerm: 'Universal Evolutionary Perceptual Mechanism',
          sourceAnchor: 'Amir & Firestone (2025)',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: LANGUAGE, ART, AND THOUGHT
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Language, Art, and Thought',
      whatThisUnitCovers:
        'This unit moves into Indian philosophy of **poetic language, non-literal thought, and aesthetic consciousness** through **Ānandavardhana’s *Dhvanyāloka*** (*paired with Suggested Reading Ingalls, Masson & Patwardhan’s *Locana* of Abhinavagupta*): mapping **Dhvani (suggestive power / *vyañjanā*)** over literal *abhidhā* and metaphorical *lakṣaṇā*, culminating in **Rasa-dhvani** and its deep philosophical synthesis with Kaśmīra Śaiva **Pratyabhijñā** (aesthetic *recognition* and ego-free contemplation).',
      simpleIntro:
        'Suppose someone says at midnight, ’Your village sits right on the Ganges river.’ Taken literally, their houses would be underwater! Taken figuratively, it means ’right on the riverbank.’ Yet why did the speaker say ’on the river’ instead of ’on the bank’? To make you feel the coolness, purity, and closeness of the water—without ever spelling those words out! That third, atmospheric layer of meaning is dhvani (resonance or suggestion), discovered by Kashmiri aesthetician Ānandavardhana. Here we explore how great poetry wakes up deep shared feelings (rasa) that flat literal language can never name directly.',
      simpleIntroHi:
        'मान लीजिए कोई रात में कहता है, ’तुम्हारा गांव गंगा नदी के ऊपर बसा है।’ शब्दशः लें तो घर पानी के अंदर डूबे होने चाहिए! थोड़ा घुमाकर लें तो मतलब है ’गंगा के किनारे’। पर बोलने वाले ने ’किनारे’ की जगह ’नदी पर’ क्यों कहा? ताकि बिना एक भी शब्द बोले आपको पानी की ठंडक, पवित्रता और नज़दीकी महसूस हो जाए! अर्थ की यही तीसरी, माहौल रचने वाली परत dhvani (resonance या suggestion) है, जिसे कश्मीरी सौंदर्यशास्त्री Ānandavardhana ने खोजा। यहाँ हम समझते हैं कि महान कविता उन गहरे साझा भावों (rasa) को कैसे जगाती है जिन्हें सपाट सीधी भाषा कभी नाम लेकर पैदा नहीं कर सकती।',
      readingGuides: [
        {
          citation: 'Ānandavardhana — Dhvanyāloka',
          simpleTakeaway:
            'Ānandavardhana shows language works on three levels: dictionary meaning (abhidhā), stretched metaphor (lakṣaṇā), and subtle suggestion (vyañjanā or dhvani). Just as you cannot make someone laugh by solemnly announcing ’this is funny,’ a poem cannot stir grief, love, or wonder merely by naming those emotions—it lets them resonate quietly between the lines so the reader tastes rasa firsthand.',
          deepInsight:
            'The Dhvanyāloka establishes vyañjanā (suggestion) as an irreducible semantic power distinct from abhidhā (denotation) and lakṣaṇā (secondary indication), crowning rasa-dhvani as the ’soul of poetry’ (kāvyasyātmā). Crucially, emotional rasa cannot be vācya (literally stated) without collapsing into flat reportage; later Kashmiri thinkers like Abhinavagupta link this resonant aesthetic recognition to non-dual Pratyabhijñā consciousness.',
          simpleTakeawayHi:
            'Ānandavardhana दिखाते हैं कि भाषा तीन स्तरों पर काम करती है: डिक्शनरी वाला सीधा अर्थ (abhidhā), ज़रूरत पड़ने पर घुमाया हुआ अर्थ (lakṣaṇā), और बारीक इशारा या गूंज (vyañjanā या dhvani)। जैसे किसी से गंभीर मुँह बनाकर ’यह बात मज़ाकिया है’ कहने से हँसी नहीं आती, वैसे ही कोई कविता दुख, प्रेम या अचरज के नाम लिखकर उन्हें महसूस नहीं करा सकती — वह शब्दों के बीच ऐसा स्पेस रचती है कि पाठक खुद rasa का स्वाद ले सके।',
          deepInsightHi:
            'Dhvanyāloka स्थापना करता है कि vyañjanā (suggestion) एक स्वतंत्र semantic शक्ति है जिसे abhidhā (denotation) या lakṣaṇā (secondary indication) में घटाया नहीं जा सकता, और यही rasa-dhvani ’काव्य की आत्मा’ (kāvyasyātmā) है। सबसे अहम बात यह है कि भावनात्मक rasa कभी svaśabda-vācya (सीधे नाम लेकर कहा गया) नहीं हो सकता वरना वह सूखी रिपोर्ट बन जाता है; आगे चलकर Abhinavagupta जैसे कश्मीरी चिंतक इस गूंजते aesthetic अनुभव को non-dual Pratyabhijñā चेतना से जोड़ते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Ānandavardhana’s Dhvanyāloka: Three Semantic Powers (Abhidhā, Lakṣaṇā, Vyañjanā/Dhvani)',
          tier: 'Basic',
          simpleBasicsHi:
            'नौवीं सदी के अपने क्रांतिकारी ग्रंथ Dhvanyāloka में Ānandavardhana साबित करते हैं कि भाषा सिर्फ डिक्शनरी के सीधे मतलब या तर्कशास्त्र तक सीमित नहीं है — सच्ची कविता की आत्मा Dhvani (व्यंजना/गूंज) है (kāvyasyātmā dhvaniḥ)। जैसे अगर शाम को कोई शांत स्वर में कहे ’सूरज डूब गया है’, तो डिक्शनरी का सीधा अर्थ (Abhidhā) सिर्फ शाम 6:30 बजे का वक्त बताता है, पर सुनने वाले के हिसाब से उसका असली इशारा (Vyañjanā) ’अब घर लौट चलो’, ’दुकान बंद करो’ या ’मिलने का वक्त हो गया’ बन जाता है।',
          simpleDeepHi:
            'Ānandavardhana (Uddyota I–II) शब्दों की तीन शक्तियों को साफ बांटते हैं: (1) Abhidhā (Vācyārtha), जो सामुदायिक संकेत (saṃketa) से सीधा डिक्शनरी अर्थ देती है; (2) Lakṣaṇā (Lakṣyārtha), जो तब आती है जब सीधा अर्थ अटक जाए (जैसे ’गाँव गंगा पर है’ से मतलब ’किनारे पर है’ लेना); और (3) Vyañjanā / Dhvani, जो सीधा अर्थ सही रहते हुए भी एक नई परत जगाती है — जैसे ’गंगा पर’ कहने से शीतलता और पावनता की गूंज पैदा होना।',
          layer1_whatIsIt:
            'In his revolutionary 9th-century Sanskrit masterpiece **Dhvanyāloka** (*"Light on Suggestion"*), Kashmiri philosopher **Ānandavardhana** proves human language cannot be reduced purely to dictionary literalism or dry logical deductions (`as Nyāya/Mīmāṃsā tried!`): **"The soul of true poetry is *Dhvani* (suggestive resonance)"** (*kāvyasyātmā dhvaniḥ*, *Dhvanyāloka* 1.1)—naming a distinctive **third semantic power (*Vyañjanā*)** operating above both **Literal Denotation (*Abhidhā*)** and **Secondary Metaphor (*Lakṣaṇā*)**!',
          layer2_whyItMattersAndAnalogy:
            'Think about telling someone calmly on a quiet evening: ***"The Sun has set."*** Physically, the dictionary **Literal Meaning (*Abhidhā*)** states purely an astronomical timestamp (`6:30 PM solar horizon`)! Now notice what happens inside living human communication: to a **thief**, those identical syllables whisper *"Time to grab the crowbar!"*; to a **devout monk**, *"Time for evening prayer!"*; to a **waiting lover**, *"Finally, safe secrecy arrives!"* Notice there was **ZERO contradiction or blocked grammar** (`unlike "village on the river Ganga"`, where *"on the river"* breaks physics and forces metaphorical shift to `"riverbank"` = **Lakṣaṇā**!). **Suggestion (*Vyañjanā / Dhvani*)** uses **both** literal and metaphorical words simply as launching pads to **awaken unspoken affective and contextual worlds**!',
          layer3_deepMechanism:
            'Trace **Ānandavardhana’s systematic triad of verbal powers** (*Dhvanyāloka*, Uddyota I–II):\n**(1) *Abhidhā* (*Vācyārtha* — Literal Meaning):** Direct conventional dictionary bond uniting word and object (`requires *saṃketa* convention`).\n**(2) *Lakṣaṇā* (*Lakṣyārtha* — Secondary / Figurative Indication):** Kicks in **strictly when literal sense crashes into impossibility (*mukhyārtha-bādha*)**! Example: *"A village on the Ganges (`Gaṅgāyāṃ ghoṣaḥ`)"*—you cannot build mud huts *inside flowing water*, so *lakṣaṇā* transfers `"Ganges"` to **`"bank of the Ganges"`**.\n**(3) *Vyañjanā / Dhvani* (*Vyaṅgyārtha* — Poetic Suggestion):** Starts *after* *Abhidhā* or *Lakṣaṇā* completes! Even in *"Village on the Ganges,"* **why** say `"on the Ganges"` instead of literally saying `"on the riverbank"`?! To **suggest (*vyañjanā*)** overflowing **sacred purity and cool breeze (`śaitya–pāvanatva`)**—something *Abhidhā* leaves lifeless and *Lakṣaṇā* cannot carry (`since *lakṣaṇā* already exhausted itself swapping water for bank`!). **Criterion for Supreme *Dhvani* Poetry (`1.13`):** Where *literal words subordinate their own primary beauty* like a modest servant solely to **manifest suggested resonance (`vyaṅgya`)**, true **Dhvani** shines!',
          layer4_dialecticalObjections:
            '**Logicians & Mīmāṃsakas (`Mahimabhaṭṭa` in *Vyaktiviveka*, plus Nyāya/Prābhākaras)** launch two aggressive reductions against *Vyañjanā*: **(1)** **Reduction to *Anumāna* (Inference):** When `"Village on the Ganges"` makes us notice *sacred coolness*, isn’t that simply a rapid **logical inference** (*"Close to cold sacred river → therefore cool and pure!"*)—needing zero mysterious extra semantic power?! **(2)** **Reduction to *Lakṣaṇā* (`Dīrgha-vyāpāra`):** Why not widen secondary metaphor itself to grab coolness too? Ānandavardhana & Abhinavagupta (*Locana*) refute both crisply: *Inference requires invariant universal concomitance (**vyāpti**)*, yet poetic suggestion works beautifully *even over unique probabilities, ambiguous ironies, and fleeting moods where zero strict logical invariances exist* (``"My mother-in-law lives on poison ivy; walk carefully guest!"` suggests romantic invitation vs. danger purely contextually—never by syllogism!`)!',
          layer5_expertFrontierAndTrap:
            'Double Exam Trap in *Dhvanyāloka*: **(1) *Dhvani* Meaning-Shift (`Unit 1 Bhartṛhari` vs. `Unit 3 Ānandavardhana`):** Remember Bhartṛhari used *dhvani* for **raw physical noise revealing *sphoṭa***; Ānandavardhana turns the metaphor proudly upside down—**poetry’s printed words act like *dhvani* sounding *suggested resonance (`Vyaṅgya`)*, crowning the entire poem `Dhvani` (`Suggested Meaning`)**! **(2) Do NOT collapse *Dhvani* into *Lakṣaṇā*!** *Lakṣaṇā* activates *only* when literal grammar fails (`"on the water"`), whereas *Dhvani* operates flawlessly even when literal meaning stays **100% intact** (`"The Sun has set"`)!',
          primarySource: 'Ānandavardhana, Dhvanyāloka (Uddyota I; Ingalls, Masson & Patwardhan trans. 1990 / Krishnamoorthy 1974)',
          recallAnchor: '**Abhidhā** (`dictionary literal`) → **Lakṣaṇā** (`shift when literal fails: *village on Ganges*`) → **Vyañjanā / Dhvani** (`coolness/sanctity resonance even when literal holds!`).',
        },
        {
          id: 'u3_c2',
          name: 'Rasa-Dhvani: Why Aesthetic Emotions Cannot Be Literally Named',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Dhvanyāloka की सबसे गहरी बात यह है कि सच्चा कलात्मक आनंद यानी Rasa हमेशा Asaṃlakṣyakrama-vyaṅgya Dhvani से आता है — यानी ऐसा इशारा जिसका असर बिना क्रम के सीधे दिल पर उतरता है। अगर कोई खराब उपन्यास लिखे: ’रोहन कमरे में खड़ा भारी दुख महसूस कर रहा था, बहुत ही दुखद!’, तो यह मौसम की रिपोर्ट जैसा सूखा लगता है; लेकिन माहौल, हरकतों और बिंबों से रचा गया दुख पाठक के भीतर खुद Karuṇa या Śṛṅgāra जगा देता है।',
          simpleDeepHi:
            'Ānandavardhana बताते हैं कि सुझाव तीन तरह का हो सकता है — Vastu-dhvani (कोई अनकहा तथ्य), Alaṅkāra-dhvani (कोई अनकहा अलंकार), और सबसे ऊँचा Rasa-dhvani। कोई भी भाव सीधे अपने नाम से कहे जाने (svaśabda-vācya) पर रस नहीं बनता; बल्कि क्रौंच पक्षी के वियोग से उभरा व्यक्तिगत शोक (śoka) जब श्लोक (śloka) में ढलता है, तो वह निजी दर्द से ऊपर उठकर सार्वभौम, अहं-मुक्त Rasa बन जाता है।',
          layer1_whatIsIt:
            'Within *Dhvanyāloka*, Ānandavardhana’s deepest insight into **thought, emotion, and art** is that genuine aesthetic experience (**Rasa**) belongs exclusively to **Asaṃlakṣyakrama-vyaṅgya Dhvani** (*suggestion whose cognitive transition goes unnoticed*): **no poet can make a reader feel tragic grief (*Karuṇa*), awe (*Adbhuta*), or romantic longing (*Śṛṅgāra*) merely by writing the dictionary word `"Grief!"` or `"Love!"`** (*svaśabda-vācyatva failure*)—aesthetic **Rasa** can ONLY be **suggested (*dhvanita*)** indirectly via vivid scenes, gestures, and situations!',
          layer2_whyItMattersAndAnalogy:
            'Suppose a clumsy novelist writes: *"Rohan stood in his bedroom feeling immense, tragic, heartbreaking grief! Very sad!"* Notice how flat and boring that paragraph feels—**dictionary labels describe emotions from outside like cold weather reports, leaving readers untouched!** Now read Vālmīki watching the grieving mate of a shot *krauñca* bird (*the foundational Adi-kāvya image in Dhvanyāloka 1.5!*): the poem simply depicts **the crimson blood on feathers, helpless weeping partner circling empty reeds, and sudden stillness**—never lecturing `"this is sadness!"` Yet suddenly, Vālmīki’s sorrow (**śoka**) transforms cleanly into metered song (**śloka**), sparking non-egoistic universalized aesthetic **Rasa** (*alaukika camatkāra*) inside every listener!',
          layer3_deepMechanism:
            'Trace how **Rasa-Dhvani** elevates **emotion into universal aesthetic cognition**:\n**(1) Three Sub-Types of Suggested Content (`Dhvanyāloka`):** Words can suggest **(i) *Vastu-dhvani*** (*an unspoken fact/invitation*), **(ii) *Alaṅkāra-dhvani*** (*an unspoken simile/figure*), OR supremely **(iii) *Rasa-dhvani*** (**manifesting latent emotional impressions / *sthāyibhāvas***).\n**(2) Why *Rasa* Cannot Be Literal (*Abhidhā*) or Inferential (*Anumāna*):** Dictionary names (`"love"`, `"terror"`) merely *name* emotion concepts objectively (`like reading "sugar" without tasting candy!`); *Inferring* `"Actor X feels sad"` remains cold third-person psychology (`we feel pity or embarrassment watching real street fights—NOT joyful Rasa!`). **Rasa arises ONLY when aesthetic cues (`vibhāvas, anubhāvas, vyabhicāribhāvas`) detonate latent human memory-traces (*vāsanās*), lifting the spectator out of narrow practical ego-threat (`"Run! Save myself!"`) into universalized aesthetic savoring (*sādhāraṇīkaraṇa*)!**\n**(3) Hierarchy Over Ornament (`Alaṅkāra`):** Ornaments (*alliteration, metaphor*) sit subordinate to *Rasa-Dhvani* like gold jewelry serving a living body—glittering bracelets draped over a dead corpse without **Rasa-soul** ruin art (`Dhvanyāloka` II)!',
          layer4_dialecticalObjections:
            'Strict moralists (`Plato / Tolstoy` or austere Vedāntins) ask: doesn’t aesthetic immersion in dramatic grief, rage, or erotic romance (*Śṛṅgāra / Raudra Rasas*) inflame base sensual passions (**kleśas**) rather than liberating cognition? **Ānandavardhana & Abhinavagupta (*Locana*)** answer brilliantly: everyday egoistic fear hurts because *"I might lose my money/life"*, whereas art-induced **Rasa** strips away personal spatial–temporal threat (**vighnāpasāraṇa**), converting even tragic horror (*Karuṇa / Bhayānaka*) into **disinterested luminous bliss (*alaukika-camatkāra*)** akin to contemplative *Brahmāsvāda*!',
          layer5_expertFrontierAndTrap:
            'Precision Distinction (`Krauñca` / *Sthāyibhāva* vs. *Rasa*): **NEVER equate Vālmīki’s personal painful grief (`śoka` — real-world *sthāyibhāva*) literally with aesthetic *Karuṇa Rasa*!** *Dhvanyāloka 1.5* explains carefully that *Karuñā-rasa* arises precisely *when* raw personal grief (`śoka`) becomes detached from narrow egoistic pain through artistic **suggestion (`dhvani`)** into **universal shared savoring (*śloka*)**!',
          primarySource: 'Ānandavardhana, Dhvanyāloka (Uddyota I–II, esp. 1.5 Krauñca episode); Abhinavagupta’s Locana (Ingalls 1990)',
          recallAnchor: '**Rasa-Dhvani**: Emotions cannot be *named* (`svaśabda-vācya fails`); poetic **suggestion** lifts personal *śoka* into **universalized ego-free *Rasa*** (*Krauñca śoka → śloka*).',
        },
        {
          id: 'u3_c3',
          name: 'Dhvani & Pratyabhijñā: Aesthetic Recognition & Non-Dual Consciousness',
          tier: 'Expert',
          simpleBasicsHi:
            'Unit 3 की थीम ’Dhvani and Pratyabhijñā, Art’ में Abhinavagupta की प्रसिद्ध टीका Locana कश्मीरी साहित्य-सिद्धांत और Kaśmīra Śaiva Pratyabhijñā (’प्रत्यभिज्ञा’ यानी खुद को पहचानना) दर्शन को एक साथ लाती है। सोचिए, जब आप कोई बेहतरीन नाटक देखते या शानदार राग सुनते हैं, तो कुछ घंटों के लिए रोज़ की छोटी चिंताएं, बिल और अहंकार (ahaṅkāra) गायब हो जाते हैं — आप खुद को बेहद खुला, जीवंत और शांत महसूस करते हैं।',
          simpleDeepHi:
            'Abhinavagupta इस बदलाव को Sādhāraṇīkaraṇa (अहं की सीमाओं से परे सार्वभौमीकरण) कहते हैं: आम जीवन में कोई घटना ’मेरे’ या ’दुश्मन के’ खांचे में बंधी होती है, पर Dhvani से जन्मा Rasa सहृदय (Sahṛdaya) की संकीर्ण दीवारें तोड़ देता है। इससे चेतना का गहरा चमत्कार (Camatkāra / Vimarśa) जागता है, और इसी वजह से Rasa (खासकर Śānta Rasa) को ब्रह्म के आनंद का सगा भाई (Brahmāsvāda-sahodara) कहा गया है।',
          layer1_whatIsIt:
            'Following Unit 3’s prescribed theme **"Dhvani and Pratyabhijñā, Art"** (*anchored explicitly through **Abhinavagupta’s *Locana*** commentary on *Dhvanyāloka*, Suggested Reading #2!), Kashmiri philosophy unites **Ānandavardhana’s literary *Dhvani*** with **Kaśmīra Śaiva *Pratyabhijñā* ("Recognition")**: aesthetic appreciation is not an accidental emotional trick, but a **vivid worldly mirror of *Self-Recognition***—dissolving the tight boundary between spectator, artwork, and dynamic luminous **Consciousness (*Cit / Śiva–Śakti*)**!',
          layer2_whyItMattersAndAnalogy:
            'Think of how **seeing a master drama or hearing a breathtaking rāga** suddenly dissolves your grumpy daytime anxieties: for two luminous hours you aren’t worrying about groceries, status, or mortality (`narrow egoic *ahaṅkāra*`); you feel **expansively alive inside shared beauty** (*camatkāra* — aesthetic wonder!). Why? Because just as **Utpaladeva and Abhinavagupta’s *Pratyabhijñā*** teaches liberation happens by **recognizing our forgotten boundless nature right inside vibrant world-experience**, **Rasa-dhvani** temporarily unhooks selfish practical calculation (`"Can I eat/buy/fear this scene?"`), letting awareness relish its **own luminous freedom (`svātantrya / prakāśa–vimarśa`)**!',
          layer3_deepMechanism:
            'Trace **Abhinavagupta’s philosophical bridge uniting *Dhvani* and *Pratyabhijñā***:\n**(1) *Sādhāraṇīkaraṇa* (Universalization Beyond Ego Boundaries):** In ordinary life, a dramatic event is locked to *"Mine vs. Enemy’s vs. Neutral stranger’s"*. In **Dhvani-born *Rasa***, the aesthetic *Pratyabhijñā* clears away practical egoistic obstacles (*vighnas*), allowing every attuned sensitive spectator (**Sahṛdaya** — `"of identical glowing heart"`) to participate effortlessly in universalized consciousness.\n**(2) Structural Kinship of *Abhivyakti* (Manifestation) and *Vimarśa* (Reflective Wonder / *Camatkāra*):** Unlike Nyāya’s cold causal deduction or static inert *Brahman*, Pratyabhijñā defines ultimate *Cit* as dynamic self-luminosity (**Prakāśa**) pulsating with active creative self-awareness (**Vimarśa**). **Rasa-dhvani** exemplifies *Vimarśa* at its peak: an uncoerced inward flash of recognition (*camatkāra*) uniting **thought, linguistic openness, and bodily emotion**.\n**(3) Art as Pedagogical Gateway to Contemplative Non-Duality (*Śānta-Rasa*):** Naming **Śānta-rasa** (*tranquil peaceful liberation*) as the overarching root/harmony of all rasas (`Dhvanyāloka Uddyota IV`), Ānandavardhana and Abhinavagupta turn **aesthetic art cognition** into direct testimony against rigid physicalism and dry formalism alike!',
          layer4_dialecticalObjections:
            'Strict Advaitins (*Śaṃkara’s monastic heirs*) resist equating **aesthetic *Brahmāsvāda-sahodara* ("twin brother of Brahman-bliss")** too closely with permanent liberation (*mokṣa*): when the theater curtain closes, the spectator walks back out into traffic irritation (`Rasa is *temporary* aesthetic absorption fueled by sensory drama, whereas liberating *Ātmavidyā* permanently uproots *Avidyā*!`). Abhinavagupta embraces that exact nuance warmly (`"Brahmāsvāda-*sahodara*" = *twin-brother*, NOT permanent identical *Mokṣa* itself`!), proving art gives ordinary people a crucial **direct taste of boundless ego-free awareness**!',
          layer5_expertFrontierAndTrap:
            'Essential *Locana* Nuance (`Dhvani + Pratyabhijñā`): **Always honor Abhinavagupta’s exact qualifier: *Rasa* is *Brahmāsvāda-sahodara* ("sibling/kin to Brahman-realization"), NOT identical to irreversible *Mokṣa*!** And emphasize why **Śānta-Rasa** crowns *Dhvanyāloka* (*Mahābhārata* analysis in Uddyota IV): true non-dual *Pratyabhijñā* harmonizes every human sentiment inside serene equanimity rather than rejecting emotion outright!',
          primarySource: 'Ānandavardhana, Dhvanyāloka (Uddyota IV); Abhinavagupta’s Locana (Ingalls, Masson & Patwardhan trans. 1990)',
          recallAnchor: '**Dhvani + Pratyabhijñā**: *Sādhāraṇīkaraṇa* breaks narrow ego-walls inside the **Sahṛdaya**, sparking **Camatkāra (*Vimarśa*)**—making **Rasa** the *Brahmāsvāda-sahodara* (`twin-brother`) of **Śānta** Self-recognition.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Ānandavardhana’s Proof That Vyañjanā / Dhvani Cannot Collapse Into Abhidhā or Lakṣaṇā',
          proponent: 'Ānandavardhana (assisted by Abhinavagupta’s Locana)',
          sourceWork: 'Dhvanyāloka (Uddyota I; Ingalls 1990)',
          premises: [
            'P1: **Literal Denotation (*Abhidhā*)** conveys strictly socially fixed conventional dictionary meanings (`"The Sun has set"` → evening solar horizon), utterly indifferent to opposing contextual intents of thief, devotee, or lover.',
            'P2: **Secondary Metaphor (*Lakṣaṇā*)** operates *exclusively* when literal primary sense faces concrete blockage (*mukhyārtha-bādha*, e.g. `"village on the water"` shifting cleanly to `"bank"`), and terminates the instant the concrete referent (`bank`) stabilizes.',
            'P3: Yet sentences with **unblocked literal sense** (`"The Sun has set"`) and metaphorical sentences (`"village on the Ganges"`) convey rich additional resonance (*romantic secrecy, sacred coolness & purity*) impossible for literal dictionaries or referent-transfers to supply alone.',
          ],
          bridgeRule: 'Functional Differentiation Criterion: Where an undeniable experiential meaning-effect (`rasa, vastu, alaṅkāra resonance`) survives untouched even after *Abhidhā* and *Lakṣaṇā* have fully spent their semantic conditions, an irreducible **third linguistic potency (*Vyañjanā*)** must operate.',
          conclusion: 'C: **Dhvani / Vyañjanā** is an autonomous, supreme semantic–cognitive faculty foundational to poetry and non-literal human thought.',
          classicObjection: 'Mahimabhaṭṭa (`Vyaktiviveka`) asserts that *"coolness on the riverbank"* is simply rapid causal **inference (*anumāna*)** (*"Everything beside the Ganges is cold/sacred; the village is beside the Ganges ∴ cool"*), needing no *Vyañjanā*!',
          counterReply: 'Abhinavagupta replies that **inference fails without fixed universal concomitance (`vyāpti`)**, whereas `"The Sun has set"` suggests opposite contextual truths across speaker–hearer moods, and **aesthetic *Rasa*** must be *savored directly* rather than reasoned third-personally.',
          simpleSummaryHi:
            'Ānandavardhana (*Dhvanyāloka*) दिखाते हैं कि **Abhidhā** सिर्फ सीधा कोषगत अर्थ बताती है और **Lakṣaṇā** तभी काम करती है जब सीधा अर्थ असंभव हो जाए (*mukhyārtha-bādha*, जैसे ’गंगा में गाँव’ का मतलब ’तट’)। लेकिन ’सूरज डूब गया’ जैसे वाक्यों में कोई बाधा न होने पर भी अलग-अलग सुनने वालों को अलग संकेत मिलते हैं, और ’गंगा में गाँव’ में पवित्रता/शीतलता का भाव भी झलकता है—इसलिए **Dhvani / Vyañjanā** एक स्वतंत्र शक्ति है। Mahimabhaṭṭa इसे **anumāna** (तर्क) में घटाने की कोशिश करते हैं, पर Abhinavagupta दिखाते हैं कि अनुमान के लिए पक्की **vyāpti** चाहिए जबकि काव्य का व्यंग्यार्थ संदर्भ के हिसाब से अनंत रूप बदलता है।',
        },
        {
          id: 'u3_a2',
          title: 'Rasa-Dhvani Argument Against Naming Emotions Directly & Pratyabhijñā Bridge',
          proponent: 'Ānandavardhana & Abhinavagupta',
          sourceWork: 'Dhvanyāloka (Uddyota I–II, IV); Locana Commentary (Ingalls 1990)',
          premises: [
            'P1: Explicitly reciting abstract emotion nouns (*svaśabda-vācyatva*: `"She felt intense pity"` or `"Heroism happened"`) supplies only dry conceptual definitions, failing completely to evoke living **Rasa**.',
            'P2: Only evocative presentation of situational **vibhāvas, anubhāvas**, and fleeting moods awakens dormant empathetic traces (**vāsanās**) inside a sensitive reader (*sahṛdaya*) through **universalization (*sādhāraṇīkaraṇa*)**.',
            'P3: Crucially, dissolving narrow personal fear/greed lets even painful worldly grief (`śoka` at the shot *krauñca* bird) transform cleanly into non-egoistic **camatkāra** (*twin-brother to Pratyabhijñā self-recognition*).',
          ],
          bridgeRule: 'Phenomenological Tasting Criterion: Unlike factual beliefs verified externally, **Rasa** exists solely *in the act of unburdened experiential relishing (`carvaṇā`)* freed of selfish egoistic obstacles (*vighnas*).',
          conclusion: 'C: **Rasa-dhvani** unites artistic language with dynamic non-dual self-recognition (**Pratyabhijñā / Śānta**), revealing emotions as resonant vehicles of conscious wonder.',
          classicObjection: 'Monastic Advaitins warn aesthetic absorption still leans on imaginary fictional appearances (`vāsanā` projections) and vanishes as soon as dramatic illusion ends—never equating to permanent *Mokṣa*.',
          counterReply: 'Abhinavagupta grants art offers a **temporary tasting (`Brahmāsvāda-sahodara`)** rather than permanent *Mokṣa*, yet proves invaluable precisely for demonstrating *inside sensory life* how non-egoistic joy feels.',
          simpleSummaryHi:
            'Ānandavardhana कहते हैं कि ’उसे बहुत दुख हुआ’ जैसे सीधे भावना-वाचक शब्द (**svaśabda-vācyatva**) लिख देने से पाठक का मन नहीं भीगता, बल्कि परिस्थिति और भावों (**vibhāvas, anubhāvas**) के चित्रण से सोई हुई **vāsanās** जागती हैं। जब व्यक्तिगत भय और स्वार्थ छँट जाते हैं (**sādhāraṇīkaraṇa**), तो Vālmīki के क्रौंच वध का निजी **śoka** भी अद्भुत अद्वैत **Rasa-dhvani** और **Pratyabhijñā** की **camatkāra** अवस्था में बदल जाता है। संन्यासी Advaitins इसे कल्पना पर टिका अस्थायी अनुभव कहते हैं; Abhinavagupta मानते हैं कि कला स्थायी *Mokṣa* नहीं है, पर यह *Brahmāsvāda-sahodara* बनकर अद्वैत शांति का सजीव स्वाद देती है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Abhidhā, Lakṣaṇā & Vyañjanā (*Dhvani*)',
          tradition: 'Indian Poetics & Semantics (Dhvanyāloka)',
          literalMeaning: 'Literal denotation, secondary metaphor, & suggestive resonance',
          technicalMeaning: 'Tripartite verbal powers: *Abhidhā* gives fixed literal meaning; *Lakṣaṇā* repairs literal blocks (`"village on Ganges"` → bank); **Vyañjanā / Dhvani** suggests *unstated facts, figures, or aesthetic Rasa*.',
          simpleMeaningHi:
            '**Abhidhā** सीधा शब्दार्थ है, **Lakṣaṇā** अर्थ अटकने पर लक्ष्य बदलने वाली शक्ति है (’गंगा पर गाँव’ → किनारा), और **Vyañjanā / Dhvani** बिना किसी बाधा के भी गहरे अनकहे अर्थ व **Rasa** को जगाती है।',
          contrastTerm: 'Mahimabhaṭṭa’s *Anumiti* (Reduction of Dhvani to Inference)',
          sourceAnchor: 'Ānandavardhana, Dhvanyāloka, Uddyota I',
        },
        {
          term: 'Rasa-Dhvani & Sādhāraṇīkaraṇa',
          tradition: 'Dhvani Aesthetics & Pratyabhijñā (Abhinavagupta)',
          literalMeaning: 'Suggested aesthetic savoring & universalization beyond ego',
          technicalMeaning: 'Emotional **Rasa** cannot be literally named; aesthetic cues evoke universalized emotion (*sādhāraṇīkaraṇa*) inside a **Sahṛdaya**, turning personal *śoka* (`Krauñca`) into timeless **Karuṇa** bliss.',
          simpleMeaningHi:
            '**Rasa-Dhvani** सीधे शब्द लिखने से नहीं बल्कि स्थितियों के चित्रण से **Sādhāraṇīkaraṇa** (निजी स्वार्थ मिटने) के ज़रिए पैदा होता है, जिससे व्यक्तिगत शोक भी अद्भुत **Karuṇa** आनंद बन जाता है।',
          contrastTerm: 'Svaśabda-vācyatva (Clumsy Literal Emotion-Naming)',
          sourceAnchor: 'Dhvanyāloka 1.5; Abhinavagupta’s Locana (Ingalls 1990)',
        },
        {
          term: 'Camatkāra & Brahmāsvāda-Sahodara',
          tradition: 'Kaśmīra Śaiva Pratyabhijñā Aesthetics',
          literalMeaning: 'Rapturous reflective wonder; sibling to Brahman-bliss',
          technicalMeaning: 'Links aesthetic savoring directly to dynamic **Vimarśa** (`creative self-recognition`), characterizing deep art-experience (`crowned by Śānta-rasa`) as the **twin-brother** of spiritual Self-realization.',
          simpleMeaningHi:
            '**Camatkāra** और **Brahmāsvāda-sahodara** का मतलब है कि कला का रस-अनुभव **Vimarśa** की अद्भुत आत्म-चमक देता है और अस्थायी रूप से आध्यात्मिक ब्रह्मानंद के सगे भाई जैसा अनुभव कराता है।',
          contrastTerm: 'Egoistic Practical Anxiety (*Vighnas*)',
          sourceAnchor: 'Abhinavagupta’s Locana on Dhvanyāloka',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: COGNITION, LANGUAGE OF THOUGHT, NEUROBIOLOGY OF COGNITION
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Cognition, Language of Thought, Neurobiology of Cognition.',
      whatThisUnitCovers:
        'This concluding unit puts classical Indian formal-symbolic insight (**Unit 1 Pāṇini**, **Unit 2 Dignāga**) into vivid empirical dialogue with cutting-edge **cognitive psychology and computational neurobiology** via **Mathias Sablé-Meyer, Kevin Ellis, Joshua Tenenbaum & Stanislas Dehaene (2022)** (*"A Language of Thought for the Mental Representation of Geometric Shapes"*, *Cognitive Psychology* 139:101527)—testing **human symbolic geometric programs** (`Language of Thought`, *Minimum Description Length*) against pure neural-network pattern recognition (`CNNs`) and non-human primates!',
      simpleIntro:
        'Look at a square, a star, or a crooked doodle: how does your mind remember shapes and spot patterns across cultures? Could human brains actually run on an inner ’language of thought’ built out of simple building blocks like symmetry, straight lines, and loops—almost like a mental geometry toolkit? In this final unit, we bring our whole journey into modern neuroscience and cognitive psychology! Reading a landmark 2022 study by Sablé-Meyer, Ellis, Tenenbaum, and Dehaene, we compare modern neuro-symbolic models of mental rules with Pāṇini’s formal rules and Dignāga’s mental categories to see how ancient insight and brain science illuminate each other.',
      simpleIntroHi:
        'एक वर्ग (square), एक तारे या किसी टेढ़ी-मेढ़ी लकीर को देखिए: अलग-अलग संस्कृतियों के लोग आकृतियों को कैसे याद रखते हैं और एक झटके में पैटर्न कैसे पकड़ लेते हैं? क्या इंसान का दिमाग सचमुच symmetry, सीधी रेखा और loops जैसे सरल building blocks से बने एक भीतरी ’language of thought’ पर चलता है — लगभग एक मानसिक geometry toolkit की तरह? इस आखिरी unit में हम पूरे सफर को आधुनिक neuroscience और cognitive psychology तक लाते हैं! Sablé-Meyer, Ellis, Tenenbaum और Dehaene की 2022 की मशहूर स्टडी पढ़कर हम आधुनिक neuro-symbolic models की तुलना Pāṇini के नियमों और Dignāga की मानसिक श्रेणियों से करते हैं।',
      readingGuides: [
        {
          citation: 'Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022) — ’A Language of Thought for the Mental Representation of Geometric Shapes’',
          simpleTakeaway:
            'Why can young children and remote communities instantly spot when one shape among six breaks a clean rule—like being the only crooked rectangle? These scientists test human minds alongside computer programs and find we don’t just store fuzzy pictures; we mentally build shapes out of basic geometric rules (’repeat,’ ’parallel,’ ’equal sides’), much like combining simple words into new sentences.',
          deepInsight:
            'Sablé-Meyer et al. (2022) provide empirical evidence for a compositional, symbolic ’geometric language of thought’ (GLoT) predicting human and non-human primate shape perception better than pure convolutional neural networks. Synthesizing this with Pāṇinian generative recursion, Dignāgian conceptual construction (kalpanā), and Fodorian modularity illuminates cutting-edge neuro-symbolic AI debates over structured representations versus sub-symbolic connectionism.',
          simpleTakeawayHi:
            'छोटे बच्चे और दूर-दराज के समुदायों के लोग भी छह आकृतियों में से उस एक आकृति को तुरंत क्यों पकड़ लेते हैं जो साफ नियम तोड़ती है — जैसे सिर्फ एक टेढ़ा आयत (rectangle)? ये वैज्ञानिक इंसानी दिमाग और computer programs की जांच करके पाते हैं कि हम दिमाग में सिर्फ धुंधली तस्वीरें जमा नहीं करते, बल्कि ’दोहराव’, ’समानांतर’ और ’बराबर भुजाओं’ जैसे बुनियादी नियमों से आकृतियाँ बनाते हैं — ठीक वैसे ही जैसे सरल शब्दों को जोड़कर नए वाक्य बनते हैं।',
          deepInsightHi:
            'Sablé-Meyer et al. (2022) एक compositional, symbolic ’geometric language of thought’ (GLoT) के पक्ष में ठोस सबूत देते हैं, जो इंसान और non-human primates के shape perception को सिर्फ convolutional neural networks (CNNs) के मुकाबले कहीं बेहतर समझाता है। इसे Pāṇini के generative recursion, Dignāga की मानसिक संरचना (kalpanā) और Fodor की modularity के साथ जोड़कर पढ़ने से neuro-symbolic AI की आज की सबसे बड़ी बहस (structured representations बनाम sub-symbolic connectionism) साफ हो जाती है।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022): Geometric Language of Thought',
          tier: 'Basic',
          simpleBasicsHi:
            '2022 के अपने मशहूर paper ’A Language of Thought for the Mental Representation of Geometric Shapes’ में Sablé-Meyer, Ellis, Tenenbaum और Dehaene दिखाते हैं कि जब हम किसी square या triangle को देखते हैं, तो दिमाग सिर्फ pixel-by-pixel फोटो नहीं खींचता। मान लीजिए आपसे छह एक जैसे वर्गों (squares) के बीच एक गलत आकृति ढूंढने को कहें तो वह तुरंत मिल जाएगी, लेकिन छह टेढ़े-मेढ़े चतुर्भुजों में अंतर पकड़ना बहुत कठिन होता है — क्योंकि दिमाग नियमित आकृतियों को छोटे-छोटे mental rules से compress कर लेता है।',
          simpleDeepHi:
            'Sablé-Meyer et al. (2022) इसे एक Domain-Specific Language (DSL) या Geometric Language of Thought (GLoT) के रूप में मॉडल करते हैं, जो Minimum Description Length (MDL), loops और symmetries से बनता है। उनके प्रयोगों में फ्रांसीसी प्रतिभागियों और बिना औपचारिक ज्यामिति शिक्षा वाले Himba समुदाय के लोगों दोनों ने एक जैसा प्रदर्शन किया, जबकि Baboons और मानक CNNs इंसानों की इस symbolic regularity पकड़ने की क्षमता से काफी पीछे रह गए।',
          layer1_whatIsIt:
            'In their pathbreaking *Cognitive Psychology* paper (**"A Language of Thought for the Mental Representation of Geometric Shapes"**, 2022), neuroscientists and AI researchers **Mathias Sablé-Meyer, Kevin Ellis, Joshua Tenenbaum, and Stanislas Dehaene** prove that when human beings look at simple 2D polygons (`squares, triangles, diamonds, zigzags`), our brains do **NOT** process shapes merely like fuzzy photographic pixel grids! Instead, humans intuitively **compress visual shapes into discrete, algebraic, program-like symbolic codes** built from nested **symmetries, angles, parallelisms, and loops** (**a formal Geometric Language of Thought / `LoT`**)!',
          layer2_whyItMattersAndAnalogy:
            'Look at two completely different drawing tasks: suppose I ask you to memorize and detect the odd-one-out among **six perfect squares** (`easy!`) versus **six messy crooked jagged quadrilaterals** (`ultra-hard!`). Why is a **Square** vastly easier for every kindergarten child and Kalahari forager to spot and remember than an irregular four-sided blob? Think of **writing computer code**: a **Square** shrinks down cleanly into one tiny loop program (`Repeat 4 times: [Draw segment; Turn 90°]`—ultra-short **Minimum Description Length, `MDL`**!), whereas an irregular blotch requires listing clunky independent random coordinates line after line! **Sablé-Meyer et al. (2022)** show our visual brain literally **runs discrete recursive geometric syntax**—echoing **Pāṇini’s formal compression (`lāghava`)** right inside neurobiology!',
          layer3_deepMechanism:
            'Walk rigorously through the **four scientific pillars** of Sablé-Meyer et al. (2022):\n**(1) The Discrete Formal Primitives & Program Synthesis:** Authors define a compact **Domain-Specific Language (`DSL`)** / symbolic **Language of Thought (`LoT`)** constructed out of elementary primitives (`equal side lengths, right angles, parallelism, axial symmetry, rotational repetition/loops`). Given any polygon, its mental complexity is measured objectively by **Minimum Description Length (`MDL`)** (`how few symbols/loops are needed to draw that shape cleanly!`).\n**(2) The Behavioral "Intruder Task" Paradigm:** Participants view six polygons (five variations of one shape + one perturbed "intruder" shifting one vertex!) across 11 quadrilateral types (`from ultra-regular square → trapezoid → wholly irregular quadrilateral`). **Stunning Discovery:** Human accuracy and reaction times track **MDL / Symbolic Geometric Complexity cleanly (`Square easiest, irregular blobs hardest!`)**—showing a **Geometric Regularity Effect**!\n**(3) Human Universality vs. Macaque Baboons & Deep Neural Networks (`CNNs`):** Crucially, **both** Western French adults **and** rural Himba adults (plus preschool children!) exhibit the exact same symbolic complexity profile—whereas **Baboons** AND standard visual **Convolutional Neural Networks (`CNNs` like ResNet)** fail dramatically to replicate this steep symbolic regularity sensitivity!\n**(4) Uniting Neurobiology & Symbolic Mentalese:** Bridging Jerry Fodor’s `Language of Thought` (*mentalese*, Unit 1 Suggested Reading) with experimental neuroimaging (**Dehaene**), geometric perception proves humans possess a uniquely **compositional, recursive symbolic code (`LoT`)** embedded directly over parietal/ventral visual cortex!',
          layer4_dialecticalObjections:
            '**Connectionist & Deep-Learning advocates** (echoing `Churchland’s neural vectors`, `DSE 2`) ask: *what if specialized vision transformers or generative neural nets trained with massive architectural inductive biases for symmetry can eventually mimic human square-vs.-blob intrusion curves purely via continuous latent vectors (`without literally executing discrete LISP/DSL programs inside neurons`)?* **Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022)** carefully test top standard CNN baselines (`CorNet / VGG / ResNet` capturing macaque IT cortex nicely!) and show pure bottom-up feedforward filters consistently miss symbolic `MDL` hierarchies unless augmented explicitly with **neuro-symbolic program induction**!',
          layer5_expertFrontierAndTrap:
            'Crucial Research Nuance (`2022`): **Do NOT claim Sablé-Meyer et al. prove non-human baboons or CNNs see "nothing"!** On the contrary, **baboons and standard CNNs solve *non-symbolic* continuous visual changes cleanly** (`like fuzzy raw pixel similarity`)—what sets **human cognition dramatically apart** is specifically the sharp **symbolic geometric jump** prioritizing discrete **parallelism, symmetry, and recursive repetition (`MDL`)**!',
          primarySource: 'Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022), Cognitive Psychology 139:101527',
          recallAnchor: '**Sablé-Meyer et al. (2022)**: Humans compress shapes via recursive symbolic **Geometric LoT (`MDL` loops/symmetries)**—verified cross-culturally (`French + Himba`) and sharply outperforming **Baboons & standard CNNs**.',
        },
        {
          id: 'u4_c2',
          name: 'Mental Representation & Thought: Classical Indian Philosophy Meets Neurobiology',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Unit 4 पूरे DSE 4 को जोड़ते हुए दिखाता है कि 2,500 साल के फासले पर बैठे चिंतक असल में दिमाग की एक ही इंजीनियरिंग समस्या हल कर रहे थे: सीमित दिमाग इस अनंत दुनिया को कैसे समझे? Pāṇini ने संस्कृत में lāghava (कम से कम शब्दों में अधिकतम नियम) खोजा, Dignāga ने अलग-अलग अनुभवों को मानसिक श्रेणियों (kalpanā) में समेटा, और आज के Dehaene व Tenenbaum इसे दिमाग की Minimum Description Length (MDL) और Geometric LoT कहते हैं।',
          simpleDeepHi:
            'इस तुलना में तीन स्तर उभरते हैं: (1) Raw Pixel / Svalakṣaṇa स्तर (जहाँ CNNs या Baboon vision बिना recursive नियमों के सिर्फ लगातार दृश्य पकड़ते हैं), (2) Unconscious Geometric LoT (जो बिना किताबी geometry शब्दों के भी हर संस्कृति में पूर्व-भाषिक रूप से काम करता है), और (3) Lāghava से MDL तक का वैज्ञानिक सिद्धांत जो इंसान के अमूर्त चिंतन को शुद्ध pixel-CNNs से अलग खड़ा करता है।',
          layer1_whatIsIt:
            'Connecting Unit 4 back across the whole architecture of **DSE 4**, **Mental Representation and Thought** reveals a striking convergence between **classical Indian cognitive frameworks (`Pāṇini, Bhartṛhari, Dignāga`)** and **contemporary neuro-symbolic cognitive science (`Chomsky, Fodor, Dehaene/Tenenbaum 2022`)**: human intelligence stands out across nature neither via raw unstructured pixels nor mysterious unanalyzed essences, but through **rule-governed recursive composition, abstraction, and minimal-description compression**!',
          layer2_whyItMattersAndAnalogy:
            'Look at three thinkers separated by 2,500 years solving the *exact same engineering problem* of finite brains navigating an infinite world: **(1) Pāṇini (`Aṣṭādhyāyī`)** discovered **lāghava (economy/compression)**—deriving infinite Sanskrit forms from compact recursive rules (`just like Dehaene’s Minimum Description Length `MDL`!`); **(2) Bhartṛhari (`Vākyapadīya`)** revealed how **nested structural wholes (`Sphoṭa / Madhyamā`)** underlie conscious thought (`anticipating Fodorian structural syntax and Chomsky’s unconscious rules`); and **(3) Dignāga (`Anyāpoha / Sāmānya-lakṣaṇa`)** mapped how abstract **concepts** break clean past raw sensory pixels (`Svalakṣaṇa`)—matching `2022`’s neurobiological split between **pixel-based baboon/CNN vision** and **abstract human symbolic shape-code (`LoT`)**!',
          layer3_deepMechanism:
            'Map the **cross-tradition theoretical bridge** across three cognitive levels:\n**(1) Pixel / Non-Conceptual Baseline (`Svalakṣaṇa` / CNN / Baboon Vision):** Raw visual arrays capture concrete spatial geometry continuously without recursive conceptual predicates (`like Dignāga’s pre-conceptual sensory intake`).\n**(2) Symbolic Recursive Grammar (`Pāṇini` / `Chomsky` / `Sablé-Meyer LoT`):** Human dorsal/parietal-prefrontal networks organize visual invariants into **discrete generative primitives (`angles, parallel lines, symmetry loops`)**, operating unconsciously beneath deliberate verbal speech (**Chomsky 1976**, *Suggested Reading #22*!).\n**(3) Aesthetic & Multi-Modal Enrichment (`Dhvani` / *Pratyabhijñā*):** Crucially, human mental representation does **not** terminate inside dry geometric loops! As Unit 3’s *Dhvanyāloka* proves, human language/thought builds *atop* literal syntactic codes to evoke **resonant non-propositional emotional wholes (*Rasa-dhvani*)** unavailable to blind symbol-crunchers.',
          layer4_dialecticalObjections:
            'Radical **Anti-Representationalist Enactivists (`Evan Thompson, Varela`, explored in Sem 3 DSE 33!)** and **Eliminativists (`Churchland`)** push back sharply against *both* classical Indian *mental-sign* models and Dehaene/Fodor’s **`Language of Thought` (`LoT`)**: *"Are human minds really storing discrete algebraic computer programs (`Repeat 4 times...`) inside wet biological brains—or is `MDL` simply a convenient mathematical map researchers project externally onto fluid sensorimotor dynamics?"* Sablé-Meyer et al. (2022) answer cleanly via **differential behavioral error predictions**: discrete symbolic `LoT` predicts exact fine-grained *mistake-patterns* across distorted quadrilaterals that smooth continuous sensorimotor or CNN curves fail to predict!',
          layer5_expertFrontierAndTrap:
            'Conceptual Distinction (`Chomsky vs. Sablé-Meyer 2022`): **Don’t assume Sablé-Meyer’s *Geometric Language of Thought* means people silently mutter English words like `"square"` to recognize shapes!** Because *rural non-literate participants* lacking Euclidean geometry terminology exhibit the *identical* `MDL` regularity effect (`Square > Rectangle > Trapezoid > Irregular`), the **Geometric `LoT` runs purely as a *pre-verbal, non-linguistic symbolic brain syntax*** rather than natural English/Sanskrit dictionary vocabulary!',
          primarySource: 'Sablé-Meyer et al. (2022); Pāṇini/Bhartṛhari/Dignāga synthesis (Course Objectives & Outcomes)',
          recallAnchor: '**Lāghava (`Pāṇini`) ↔ MDL (`Dehaene 2022`)**; **Unconscious Geometric `LoT`** operates **pre-verbally across cultures** (`without needing geometry vocabulary!`), separating human thought from pure pixel-CNNs.',
        },
        {
          id: 'u4_c3',
          name: 'Comparing Cognitive Models: Pāṇini, Dignāga, Modularity & Neuro-Symbolic AI',
          tier: 'Expert',
          simpleBasicsHi:
            'पूरे DSE 4 का निचोड़ यह है कि आज का cognitive philosophy हमारे मन-मस्तिष्क में काम करने वाले तीन इंजनों को जोड़कर देखता है: नीचे के स्तर पर आंखों के स्वचालित reflexes (Amir & Firestone 2025 का Müller-Lyer उदाहरण), बीच में Pāṇini और Sablé-Meyer जैसा नियम-आधारित अमूर्त चिंतन (Neuro-Symbolic LoT), और ऊपर शब्दों व कला से अर्थ बुनने की क्षमता। जैसे कोई मंदिर की नक्काशी देखते वक्त आंखें पहले किनारे देखती हैं, फिर दिमाग symmetry पकड़ता है और मन में सौंदर्य जगता है।',
          simpleDeepHi:
            'भारतीय दर्शन की स्पष्टता आज की neurobiology और AI बहसों को धार देती है: Pāṇini का Lāghava और Bayesian/MDL compression एक ही मितव्ययिता का नियम हैं, Dignāga का Anyāpoha दिखाता है कि कैसे सीमित श्रेणियां बिना भारी Platonic बोझ के काम करती हैं, और Bhartṛhari–Ānandavardhana याद दिलाते हैं कि Sphoṭa और Dhvani जैसी holistic अर्थ-परतें किसी भी सच्चे cognitive model में छूट नहीं सकतीं।',
          layer1_whatIsIt:
            'Synthesizing the entire intellectual arc of **DSE 4**, contemporary cognitive philosophy balances **three complementary engines** inside human mind–brain study: **(1) Modular Perceptual Reflexes (`Amir & Firestone 2025`, *Müller-Lyer*)**, **(2) Recursive Neuro-Symbolic Abstraction (`Pāṇini / Kadvany 2016` + `Sablé-Meyer et al. 2022` Geometric `LoT`)**, and **(3) Holistic Semantic & Aesthetic Resonance (`Bhartṛhari’s Sphoṭa` + `Ānandavardhana’s Dhvani`)**—forming a cohesive blueprint for modern **Neuro-Symbolic AI and Philosophy of Mind**.',
          layer2_whyItMattersAndAnalogy:
            'Compare an ordinary deep-learning AI camera (`pure CNN` seeing photos pixel-by-pixel) with a living human mind looking at a traditional mandala or temple carving: **(1)** First, bottom-up evolved edge/perspective reflexes (**Visual Modularity**, *Amir & Firestone*) process spatial geometry reliably worldwide; **(2)** Instantly, symbolic **Geometric `LoT` & Rule Recursion** (*Sablé-Meyer et al.* + *Pāṇini’s `lāghava`*) compresses shapes into nested symmetries (`4-fold rotation + reflection`); **(3)** Conceptual exclusion (**Dignāga’s *Anyāpoha***) categorizes shapes against contrasting forms; and **(4)** Holistic intuition (**Bhartṛhari’s *Pratibhā* & Ānandavardhana’s *Rasa-Dhvani***) floods consciousness with unified wonder! Only combining **all four** captures human cognition!',
          layer3_deepMechanism:
            'Trace how **classical Indian conceptual clarity sharpens contemporary neurobiology debates**:\n**(1) *Lāghava* (`Simplicity/Compression`) as Scientific Principle:** Both Indian grammar (*Pāṇini’s shortest-rule elegance*) and Bayesian cognitive science (*Tenenbaum & Dehaene’s `MDL` trade-off balancing compact code vs. data accuracy*) formalize cognition as **optimal informational compression**.\n**(2) Overcoming Deep-Learning Blind Spots:** Pure neural networks (*Connectionism*) excel at fuzzy *Svalakṣaṇa*-style statistical correlation yet crash at **zero-shot structural rule generalization** (`distinguishing subtle broken symmetry on unfamiliar geometric shapes`). **Sablé-Meyer et al. (2022)** empirically demonstrate why **neuro-symbolic architectures**—fusing perceptual features with explicit discrete compositional primitives—replicate real human intelligence!\n**(3) Re-reading Dualism vs. Materialism Through Information:** Rather than reducing language/geometry to flat dead pixels *or* mystical ghosts, contemporary cognitive science treats **abstract symbolic programs (`LoT / Sphoṭa / Pāṇini`)** as **physically implemented computational structures** spanning cerebral cortical networks.',
          layer4_dialecticalObjections:
            'Critics from **Aesthetic & Continental traditions (`DSC 8/9`)** caution against reducing human creativity entirely to `MDL` compression programs: while geometric polygons compress cleanly via algebraic `loops`, poetic **`Dhvani` (`Unit 3`)** flourishes precisely by **breaking predictable computational probability** (`unprecedented suggestion exceeding formal dictionaries!`)—warning modern AI never to confuse syntactic puzzle-solving (`squares`) with conscious felt wisdom (`camatkāra / pratibhā`)!',
          layer5_expertFrontierAndTrap:
            'Final DSE 4 Synthesis Guard: **Notice the sharp productive contrast between *Unit 2 (Amir & Firestone 2025)* and *Unit 4 (Sablé-Meyer et al. 2022)*:** *Amir & Firestone* emphasize **sub-symbolic, evolved perceptual universality resistant to conceptual culture (`Müller-Lyer`)**; *Sablé-Meyer et al.* highlight **higher-level geometric *symbolic* cognition (`LoT / MDL`) unique to humans over macaques and raw pixel CNNs**—showing *both* perceptual modularity *and* symbolic recursion operate side by side inside human minds!',
          primarySource: 'Sablé-Meyer et al. (2022); Amir & Firestone (2025); Kadvany (2016); Dhvanyāloka / Vākyapadīya',
          recallAnchor: '**Human Mind Blueprint across DSE 4**: `Modular Vision` (**Amir/Firestone**) + `Geometric LoT / Lāghava` (**Dehaene/Pāṇini**) + `Anyāpoha` (**Dignāga**) + `Sphoṭa/Dhvani` (**Bhartṛhari/Ānandavardhana**).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Sablé-Meyer et al. (2022) Argument for a Symbolic Geometric Language of Thought',
          proponent: 'Sablé-Meyer, Ellis, Tenenbaum & Dehaene',
          sourceWork: '"A Language of Thought for the Mental Representation of Geometric Shapes" (Cognitive Psychology 2022)',
          premises: [
            'P1: In visual oddball/intruder detection across 11 geometric shapes (`from square to irregular polygon`), human accuracy and reaction speed obey a steep monotonic **Geometric Regularity Effect**.',
            'P2: Standard pixel-based visual models and deep **Convolutional Neural Networks (`CNNs`)** (`plus non-human primates / baboons`) fail dramatically to reproduce this human complexity ranking, performing poorly even on squares vs. simple perturbed polygons.',
            'P3: A symbolic **Domain-Specific Language (`LoT`)** encoding shapes via discrete **symmetries, parallelisms, right angles, and loops**, ranked by **Minimum Description Length (`MDL`)**, accurately predicts human behavioral patterns across *both* educated French adults and non-Western Himba communities.',
          ],
          bridgeRule: 'Cross-Model Comparative Inference: Where a discrete compositional program-complexity metric (`MDL`) accounts for universal cross-cultural human accuracy while continuous neural pixel models fail, geometric perception relies on an abstract symbolic **Language of Thought**.',
          conclusion: 'C: Human mental representation of visual shape integrates **compositional, recursive symbolic codes (`LoT`)** uniquely distinguishing human cognition beyond pure pixel/baboon perception.',
          classicObjection: 'Deep-learning connectionists claim larger self-supervised Vision Transformers trained on geometric symmetry curves could approximate `MDL` behavior purely inside continuous distributed vectors without discrete symbols.',
          counterReply: 'Even if continuous weights eventually mimic discrete rules superficially, **Sablé-Meyer et al.** demonstrate that **explicit symbolic primitives (`right angle, loop, symmetry`)** provide vastly stronger explanatory simplicity (`lāghava`) and zero-shot cross-cultural prediction.',
          simpleSummaryHi:
            'Sablé-Meyer et al. (2022) ने 11 तरह की ज्यामितीय आकृतियों पर oddball पहचान टेस्ट किया और पाया कि इंसानों (फ्रेंच वयस्क, बच्चे और गैर-साक्षर Himba लोगों) की सटीकता **Minimum Description Length (MDL)** के नियमों से चलती है—जहाँ square सबसे आसान और अनियमित आकृति सबसे कठिन होती है। इसके उलट बंदरों (baboons) और pixel-आधारित **CNNs** में यह नियम नहीं दिखता। इससे साबित होता है कि इंसान का दिमाग़ आकृतियों को कोरे pixels में नहीं बल्कि symmetry, parallelism और loops वाली एक **Geometric Language of Thought (LoT)** में समझता है। Connectionists कहते हैं कि बड़े Vision Transformers इसकी नकल कर लेंगे, पर यह प्रयोग दिखाता है कि इंसान के दिमाग़ में प्रतीकात्मक नियम सहज रूप से काम करते हैं।',
        },
        {
          id: 'u4_a2',
          title: 'Neuro-Symbolic Convergence Between Pāṇinian Lāghava and Contemporary Cognitive Compression',
          proponent: 'Cross-Traditional Cognitive Synthesis (DSE 4 Synthesis)',
          sourceWork: 'Kadvany (2016) on Pāṇini; Bhartṛhari (Iyer 1965); Sablé-Meyer et al. (2022)',
          premises: [
            'P1: Both Pāṇinian linguistic recursion (`*anubandha* metalanguage & *lāghava* compression`) and Dehaene’s Geometric `LoT` (`MDL` loops/symmetries) model human mastery of infinite domains via minimal discrete recursive primitives.',
            'P2: Meanwhile, Dignāga’s *svalakṣaṇa/sāmānya-lakṣaṇa* split and Amir & Firestone’s modular vision audit reveal that raw sensory buffers operate distinctly from higher conceptual rules.',
            'P3: Conversely, Ānandavardhana’s *Dhvani* shows human aesthetic consciousness (`Rasa`) transcends rigid dictionary/program limits via experiential resonance (*camatkāra*).',
          ],
          bridgeRule: 'Integrated Mind-Science Architecture: Explaining real human thought requires uniting *bottom-up modular perception*, *recursive symbolic compression (`LoT / Pāṇini`)*, and *holistic aesthetic suggestion (`Sphoṭa / Dhvani`)*.',
          conclusion: 'C: Putting classical Indian philosophy in dialogue with cognitive neurobiology yields a unified **neuro-symbolic plus experiential** theory of human cognition superior to isolated physicalism or pure pixel-connectionism.',
          classicObjection: 'Strict historical philologists warn comparing 5th-century BCE Sanskrit grammar directly with 21st-century fMRI or Python *DSL* risks anachronistic projection.',
          counterReply: 'While respecting ancient Pāṇinian oral context (`never claiming Pāṇini knew silicon circuits!`), **structural mathematical isomorphism** (*recursion, compression, discrete combinatorics*) illuminates timeless truths about human cognitive architecture cleanly.',
          simpleSummaryHi:
            'Unit 4 पूरे DSE 4 को जोड़ते हुए दिखाता है कि **Pāṇini** का संक्षिप्त व्याकरण (**lāghava**) और Dehaene की **Geometric LoT (MDL)** दोनों एक ही सिद्धांत पर चलते हैं—अनंत विविधता को छोटे recursive प्रतीकात्मक नियमों में समेटना। इसी तरह **Dignāga** का *svalakṣaṇa / sāmānya-lakṣaṇa* अंतर और **Amir & Firestone** की visual modularity कच्चे संवेदी अनुभव को ऊँचे विचारों से अलग रखते हैं, जबकि **Ānandavardhana का Dhvani** दिखाता है कि कला और **Rasa** यांत्रिक नियमों से भी आगे जाते हैं। कुछ philologists इसे आधुनिक विज्ञान थोपने का खतरा बताते हैं, पर यह सिर्फ समय से परे ढाँचागत गणितीय समानता (*isomorphism*) दिखाने का संवाद है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Geometric Language of Thought (LoT)',
          tradition: 'Computational Cognitive Neuroscience (Sablé-Meyer et al. 2022)',
          literalMeaning: 'Recursive program-like mental syntax for shapes',
          technicalMeaning: 'Hypothesis proving humans represent 2D geometric objects via discrete **compositional primitives** (`symmetry, right-angle, parallelism, repetition loops`) rather than raw pixel patches alone.',
          simpleMeaningHi:
            '**Geometric Language of Thought (LoT)** यह सिद्धांत है कि इंसान 2D आकृतियों को कोरे pixels की तरह नहीं, बल्कि symmetry, समकोण, समांतर रेखाओं और loops के एक मानसिक प्रोग्राम की तरह समझता है।',
          contrastTerm: 'Pure Pixel / Feedforward CNN Feature Maps',
          sourceAnchor: 'Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022)',
        },
        {
          term: 'Minimum Description Length (MDL) & Regularity Effect',
          tradition: 'Bayesian Cognitive Science (Sablé-Meyer et al. 2022)',
          literalMeaning: 'Shortest symbolic program length generating a shape',
          technicalMeaning: 'Empirical measure predicting human oddball detection accuracy across 11 quadrilaterals (`Squares = ultra-short MDL loop -> ultra-easy`; `Irregular polygons = long uncompressible code -> hard`) cleanly across cultures.',
          simpleMeaningHi:
            '**Minimum Description Length (MDL)** आकृति बनाने वाले सबसे छोटे मानसिक कोड की लंबाई है, जो बखूबी बताती है कि square जैसे छोटे कोड वाली आकृतियाँ पहचानना आसान और टेढ़ी-मेढ़ी आकृतियाँ कठिन क्यों होती हैं।',
          contrastTerm: 'Equal-Difficulty Pixel Perturbation Models',
          sourceAnchor: 'Sablé-Meyer et al. (2022), Cognitive Psychology 139',
        },
        {
          term: 'Convolutional Neural Networks (CNNs) vs. Human Vision',
          tradition: 'Neuro-Symbolic AI Critique',
          literalMeaning: 'Deep hierarchical visual filter networks lacking symbolic recursion',
          technicalMeaning: 'Standard deep vision networks tested in `2022` that track monkey/baboon perceptual patterns adequately while **failing** the steep human **symbolic geometric regularity effect**.',
          simpleMeaningHi:
            'आधुनिक **CNNs** (deep vision networks) बंदरों (baboons) के दृश्य पैटर्न से तो मेल खाते हैं, पर वे इंसानों वाले **symbolic geometric regularity effect** को पकड़ने में फेल हो जाते हैं।',
          contrastTerm: 'Program-Induction / Neuro-Symbolic LoT Models',
          sourceAnchor: 'Sablé-Meyer et al. (2022)',
        },
        {
          term: 'Pre-Verbal Symbolic Competence (Himba / Children Evidence)',
          tradition: 'Developmental & Cross-Cultural Cognition',
          literalMeaning: 'Innately structured geometric abstraction before formal math class',
          technicalMeaning: 'Empirical finding (`2022`) that non-literate rural Himba participants and young children exhibit identical `MDL` complexity gradients—proving geometric `LoT` operates **independently of English Euclidean school words**.',
          simpleMeaningHi:
            '**Pre-Verbal Symbolic Competence** का सबूत है कि बिना स्कूल की ज्यामिति पढ़े ग्रामीण **Himba** लोग और छोटे बच्चे भी बिल्कुल वही `MDL` पैटर्न दिखाते हैं, यानी यह भाषा से पहले का सार्वभौम मानसिक कोड है।',
          contrastTerm: 'School-Taught Verbal Geometry Only',
          sourceAnchor: 'Sablé-Meyer et al. (2022)',
        },
      ],
    },
  ],

  assessments: {
    // =========================================================================
    // 20 BALANCED MCQs (5 PER UNIT · KEY DISTRIBUTION A:5, B:5, C:5, D:5)
    // =========================================================================
    mcqs: [
      // --- UNIT 1 MCQs ---
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Pāṇini Aṣṭādhyāyī 5.2.93 & Śatapatha 6.1.1.2',
        sourceAnchor: 'Pāṇini, Aṣṭādhyāyī 5.2.93; Śatapatha Brāhmaṇa 6.1.1.2',
        stem: 'In Pāṇini’s **Aṣṭādhyāyī `5.2.93`** (*"indriyam indraliṅgam..."*), read alongside **Śatapatha Brāhmaṇa `6.1.1.2`**, how does classical Indian grammatical thought connect sensory faculties (**indriyas**) to cognition and consciousness?',
        stemHi: 'Pāṇini की **Aṣṭādhyāyī `5.2.93`** (*’indriyam indraliṅgam...’*) को जब **Śatapatha Brāhmaṇa `6.1.1.2`** के साथ पढ़ा जाता है, तो शास्त्रीय भारतीय व्याकरण इंद्रियों (**indriyas**) को संज्ञान और चेतना से कैसे जोड़ता है?',
        options: [
          'It interprets *"Indra"* philosophically as the **inner vital Self / Conscious Principle (*Prāṇa / Ātman*)** (`Śatapatha 6.1.1.2`), treating *indriyas* etymologically as **inferential marks (*liṅga*), creations, and instruments revealing that inner conscious Self**.',
          'It restricts *indriyas* strictly to weather lightning storms in ancient mythology without cognitive relevance.',
          'It proves Pāṇini denied any distinction between physical eyes and external matter.',
          'It reduces human speech completely to random biological reflexes devoid of rule syntax.',
        ],
        optionsHi: [
          'यह *’Indra’* का दार्शनिक अर्थ **अंदरूनी प्राण / चेतन आत्मन् (*Prāṇa / Ātman*)** (`Śatapatha 6.1.1.2`) करता है, और *indriyas* को ऐसे **अनुमान के चिह्नों (*liṅga*), रचनाओं और साधनों** के रूप में देखता है जो उस अंदरूनी चेतन आत्मन् को प्रकट करते हैं।',
          'यह *indriyas* को बिना किसी संज्ञानात्मक महत्व के केवल प्राचीन मौसम व बिजली के तूफ़ानों तक सीमित रखता है।',
          'यह साबित करता है कि Pāṇini ने भौतिक आँखों और बाहरी जड़ पदार्थ के बीच कोई भी फर्क नहीं माना।',
          'यह इंसान की भाषा को पूरी तरह से बिना किसी नियम वाले बेतरतीब जैविक reflexes में घटा देता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Read together as prescribed in Unit 1, *Aṣṭādhyāyī* `5.2.93` + *Śatapatha* `6.1.1.2` provide one of Sanskrit’s richest mind-science links: senses are *indriyas* precisely because they function as **`indraliṅgam`** (`epistemic signs inferring inner Indra = radiant Prāṇa/Ātman`), **`indradṛṣṭam`**, **`indrasṛṣṭam`**, **`indrajuṣṭam`**, and **`indradattam`**!',
        teachingTakeaway:
          '*Indriya* (`5.2.93` + *Śatapatha `6.1.1.2`*) → senses serve as epistemic marks (`liṅga`) of **Indra = inner *Prāṇa / Self***!',
        explanationHi:
          '*Aṣṭādhyāyī* `5.2.93` और *Śatapatha* `6.1.1.2` को साथ रखने से साफ होता है कि यहाँ ’Indra’ कोई आसमानी देवता नहीं बल्कि अंदर का **Prāṇa / Ātman** है। इंद्रियाँ उसी चेतन तत्व के होने का सबूत (**indraliṅgam**) और सेवा करने वाले साधन हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Superficial Mythologizing',
            whyTempting:
              'Mistakes Vedic `"Indra"` here strictly for physical thunder-god.',
            refutation:
              '*Śatapatha 6.1.1.2* explicitly defines inner *Indha/Indra* as the **radiant vital conscious Self** within!',
          },
          2: {
            trapName: 'Naive Materialist Error',
            whyTempting:
              'Distractor.',
            refutation:
              'Saying senses are `liṅga` (*marks inferring an inner owner*) asserts the exact distinction between sensory instrument and conscious Self!',
          },
          3: {
            trapName: 'Anti-Generative Nonsense',
            whyTempting:
              'Absurd against *Aṣṭādhyāyī*.',
            refutation:
              'Pāṇini authored the world’s earliest rigorous **generative grammatical rule system**.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'John Kadvany (2016): Pāṇini & Modern Computation',
        sourceAnchor: 'John Kadvany (2016), History and Philosophy of Logic',
        stem: 'According to **John Kadvany (2016)**, what specific technical features of Pāṇini’s **Aṣṭādhyāyī** establish deep mathematical equivalence with modern formal computational systems (*Emil Post / Turing / Chomsky*)?',
        stemHi: '**John Kadvany (2016)** के अनुसार, Pāṇini की **Aṣṭādhyāyī** की कौन-सी खास तकनीकी विशेषताएँ उसे आधुनिक औपचारिक संगणन प्रणालियों (*Emil Post / Turing / Chomsky*) के बिल्कुल समकक्ष साबित करती हैं?',
        options: [
          'Only religious hymns memorized orally without any algebraic variables or deletion rules.',
          'Formal **metalanguage markers (*it / anubandha*)**, **zero-deletion elements (*lopa*)**, **abbreviation sets (*pratyāhāra*)**, and **recursive rule-conflict precedence (*utsarga–apavāda*)** functioning like algebraic rewrite programs.',
          'Mechanical water-clocks physically wired inside classical Indian monasteries.',
          'Arbitrary dictionary definitions avoiding all syntactic rule abstraction.',
        ],
        optionsHi: [
          'बिना किसी बीजगणितीय चर या लोप नियम के केवल मौखिक रूप से याद किए गए धार्मिक भजन।',
          'औपचारिक **metalanguage markers (*it / anubandha*)**, **zero-deletion elements (*lopa*)**, **संक्षिप्त समूह (*pratyāhāra*)**, और **नियमों की प्राथमिकता व पुनरावृत्ति (*utsarga–apavāda*)**, जो बिल्कुल algebraic rewrite programs की तरह काम करते हैं।',
          'प्राचीन भारतीय मठों के अंदर भौतिक रूप से तारों से जुड़ी हुई यांत्रिक जल-घड़ियाँ।',
          'सभी वाक्य-नियमों के अमूर्त ढाँचे से बचते हुए मनमाने ढंग से बनाई गई शब्दकोश की परिभाषाएँ।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Kadvany (2016) documents how Pāṇini didn’t merely compile word-lists: his explicit meta-tags (`anubandha`), zero-morphemes (`lopa` — `"darśanam lopaḥ"`), context-sensitive transformations, and conflict-resolution precedence match twentieth-century formal **Post production systems** and recursive generative computation!',
        teachingTakeaway:
          '**Pāṇini = Father of Formal Computation**: `anubandha` tags + `lopa` zero-operators + `pratyāhāra` + recursive derivation rules!',
        explanationHi:
          'Kadvany (2016) दिखाते हैं कि Pāṇini ने केवल शब्द नहीं गिने, बल्कि `anubandha` टैग, `lopa` (शून्य-तत्व), `pratyāhāra` और नियम टकराने पर प्राथमिकता तय करने वाले औपचारिक एल्गोरिदम बनाए जो आधुनिक कंप्यूटर विज्ञान की नींव से मेल खाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Romantic Anti-Formal Bias',
            whyTempting:
              'Assumes ancient Sanskrit had no formal symbols.',
            refutation:
              'Pāṇini’s *Aṣṭādhyāyī* is universally honored by computer scientists (`Backus–Naur Form`!) for razor-sharp formalism.',
          },
          2: {
            trapName: 'Hardware Literalism Confusion',
            whyTempting:
              'Confuses mathematical algorithms with physical machines.',
            refutation:
              'Formal computation (**Turing/Post systems**) is purely *abstract symbolic rule-rewriting*, predating silicon hardware!',
          },
          3: {
            trapName: 'Lexical Reduction',
            whyTempting:
              'Confuses *Amarakośa* (thesaurus) with *Aṣṭādhyāyī* (generative grammar)!',
            refutation:
              'Unlike dictionaries (`Amarakośa`), Pāṇini derives infinite valid forms **generatively** via algebraic sūtras.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Bhartṛhari: Sphoṭa & Why Vanishing Sounds Fail Alone',
        sourceAnchor: 'Bhartṛhari, Vākyapadīya Vol. I (K. A. S. Iyer 1965)',
        stem: 'In **Vākyapadīya Vol. I**, why does **Bhartṛhari** reject the view that isolated physical speech sounds (`/c/`, `/o/`, `/w/`) literally assemble together to convey meaning without positing **Sphoṭa**?',
        stemHi: '**Vākyapadīya Vol. I** में **Bhartṛhari** उस मत को क्यों खारिज करते हैं कि अलग-अलग बोली जाने वाली ध्वनियाँ (`/c/`, `/o/`, `/w/`) बिना **Sphoṭa** को माने ही आपस में जुड़कर अर्थ दे देती हैं?',
        options: [
          'Because Sanskrit grammar forbids uttering consonants before vowels.',
          'Because Bhartṛhari claims physical air carries zero sound vibrations whatsoever.',
          'Because sequential physical utterances (**dhvani**) perish instantaneously in time (`never co-existing physically together`); instead, each vanishing sound leaves clarifying impressions manifesting **one timeless, indivisible semantic whole (*Sphoṭa*)** inside consciousness.',
          'Because Bhartṛhari denies spoken language has any link to inner cognition (*śabda-bhāvanā*).',
        ],
        optionsHi: [
          'क्योंकि संस्कृत व्याकरण में स्वरों से पहले व्यंजनों का उच्चारण करने पर रोक है।',
          'क्योंकि Bhartṛhari दावा करते हैं कि भौतिक हवा में किसी भी प्रकार के ध्वनि कंपन नहीं चलते।',
          'क्योंकि क्रम से बोली जाने वाली ध्वनियाँ (**dhvani**) समय में तुरंत नष्ट हो जाती हैं (*कभी एक ही पल में एक साथ मौजूद नहीं रहतीं*); बल्कि हर मिटती हुई ध्वनि मन में ऐसे संस्कार छोड़ती है जो चेतना में **एक अखंड, काल-रहित अर्थ इकाई (*Sphoṭa*)** को प्रकट करते हैं।',
          'क्योंकि Bhartṛhari इस बात से इनकार करते हैं कि बोली गई भाषा का अंदरूनी चेतना (*śabda-bhāvanā*) से कोई संबंध है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Bhartṛhari’s classic anti-atomist argument (*Vākyapadīya* I.75–92): sequential syllables never physically overlap in time—yet meaning flashes cleanly as one unified whole (**Sphoṭa / Pratibhā**) across **Vaikharī → Madhyamā → Paśyantī**, manifested step-by-step like a clear portrait emerging from quick glances!',
        teachingTakeaway:
          '**Vanishing sounds cannot pile like physical bricks** → they merely **manifest indivisible *Sphoṭa*** inside holistic awareness!',
        explanationHi:
          'Bhartṛhari (*Vākyapadīya* I.75–92) का मुख्य तर्क यही है कि पहले बोला गया अक्षर दूसरे अक्षर के आने से पहले ही मिट जाता है, इसलिए वे ईंटों की तरह जुड़ नहीं सकते। वे बस चेतना में पहले से मौजूद अखंड **Sphoṭa** को स्पष्ट करने का काम करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Phonetic Fabrication',
            whyTempting:
              'Random nonsense rule.',
            refutation:
              'Purely fabricated—no relation to Sanskrit phonetics.',
          },
          1: {
            trapName: 'Anti-Acoustic Caricature',
            whyTempting:
              'Confuses calling *dhvani* transient with denying sound!',
            refutation:
              'Bhartṛhari explicitly analyzes **prākṛta-dhvani** and **vaikṛta-dhvani** acoustic ripples carefully!',
          },
          3: {
            trapName: 'Total Reversal of *Śabdādvaita*',
            whyTempting:
              'Exact opposite of Bhartṛhari’s opening stanza!',
            refutation:
              'Bhartṛhari insists **ALL human cognition is fundamentally linguistic (*śabdānugama*)**!',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'John Brough (1953): Patañjali vs. Bhartṛhari & Two Types of Dhvani',
        sourceAnchor: 'John Brough, "Some Indian Theories of Meaning" (TPS 1953, pp. 161–176)',
        stem: 'How does **John Brough (1953)** distinguish **Prākṛta-dhvani** from **Vaikṛta-dhvani** while rehabilitating Bhartṛhari’s *Sphoṭa* theory in modern linguistics?',
        stemHi: 'आधुनिक भाषाविज्ञान में Bhartṛhari के *Sphoṭa* सिद्धांत को पुनर्जीवित करते हुए **John Brough (1953)** **Prākṛta-dhvani** और **Vaikṛta-dhvani** में क्या फर्क करते हैं?',
        options: [
          'Prākṛta-dhvani refers strictly to silent non-verbal meditation; Vaikṛta-dhvani means Sanskrit poetry.',
          'Brough concludes *Sphoṭa* was an incoherent religious superstition impossible to compare with Saussure.',
          'Brough equates *Vaikṛta-dhvani* directly with timeless Platonic universals sitting outside minds.',
          '**Prākṛta-dhvani** is the **invariant core acoustic pattern** manifesting the *sphoṭa* sign (`parallel to phoneme structure`), whereas **Vaikṛta-dhvani** consists of **speaker-specific variations** (*speech rate, pitch, raspy accent*) leaving the manifested *Sphoṭa* untouched!',
        ],
        optionsHi: [
          'Prākṛta-dhvani का मतलब केवल मौन ध्यान है; Vaikṛta-dhvani का मतलब संस्कृत कविता है।',
          'Brough निष्कर्ष निकालते हैं कि *Sphoṭa* एक असंगत अंधविश्वास था जिसकी तुलना Saussure से नहीं हो सकती।',
          'Brough *Vaikṛta-dhvani* को सीधे दिमाग़ से बाहर मौजूद शाश्वत Platonic universals के बराबर मान लेते हैं।',
          '**Prākṛta-dhvani** वह **अपरिवर्तनीय बुनियादी ध्वनि-ढाँचा** है जो *sphoṭa* को प्रकट करता है (*phoneme structure जैसा*), जबकि **Vaikṛta-dhvani** बोलने वाले का **निजी बदलाव** (*बोलने की गति, पिच, भारी आवाज़*) है जो प्रकट हुए *Sphoṭa* को प्रभावित नहीं करता!',
        ],
        correctIndex: 3,
        correctExplanation:
          'Brough (1953) cleans up centuries of misreading by separating Patañjali’s phonological *sphoṭa* from Bhartṛhari’s **Sentence-Sphoṭa**, and highlighting Bhartṛhari’s acoustic split: **Prākṛta-dhvani** (`essential linguistic shape revealing sphoṭa`) vs. **Vaikṛta-dhvani** (`incidental personal fast/slow/loud/soft delivery variations`)!',
        teachingTakeaway:
          '**Prākṛta-dhvani** = core distinctive sound form; **Vaikṛta-dhvani** = accent/pitch/speed noise after *Sphoṭa* flashes cleanly!',
        explanationHi:
          'Brough (1953) दिखाते हैं कि Bhartṛhari ने ध्वनि के दो स्तर अलग किए थे: **Prākṛta-dhvani** भाषा का ज़रूरी ध्वनि-आकार है जिससे *Sphoṭa* खुलता है, और **Vaikṛta-dhvani** बोलने की रफ्तार या लहजे का ऊपरी अंतर है।',
        distractorAnalysis: {
          0: {
            trapName: 'Yogic/Poetic Mashup',
            whyTempting:
              'Confuses Unit 3 *Dhvani* with Unit 1!',
            refutation:
              'In Unit 1 Bhartṛhari/Brough, *both* *prākṛta* and *vaikṛta dhvani* are physical sound properties!',
          },
          1: {
            trapName: 'Hostile Dismissal Flip',
            whyTempting:
              'Pre-1953 Orientalists *did* mock *Sphoṭa* as mystical!',
            refutation:
              'Brough (1953) explicitly **refuted** those Western dismissals, aligning *Sphoṭa* cleanly with modern phonology and semantics!',
          },
          2: {
            trapName: 'Realist Inversion',
            whyTempting:
              'Swapped *Sphoṭa* and *Vaikṛta*.',
            refutation:
              '*Vaikṛta-dhvani* is literally the **variable contingent physical pitch/tempo**, the exact opposite of invariant types!',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Bhartṛhari vs. Chomsky on Innate Pre-Verbal Knowledge',
        sourceAnchor: 'Bhartṛhari (Iyer 1965); Chomsky Suggested Readings #22–23',
        stem: '**Assertion (A):** Unit 1 pairs **Bhartṛhari’s *Vākyapadīya*** alongside **Noam Chomsky’s** theory of *"unconscious knowledge of language"* because both challenge naive empiricist "blank-slate dictionary" pictures of speech.\n**Reason (R):** For Bhartṛhari, innate *śabda-bhāvanā* and holistic *pratibhā* precede conscious deliberation in newborns and animals—just as Chomsky shows speakers follow deep **tacit generative rules** never explicitly memorized from dictionaries.',
        stemHi: '**Assertion (A):** Unit 1 में **Bhartṛhari के *Vākyapadīya*** को **Noam Chomsky** के *’unconscious knowledge of language’* के साथ रखा गया है क्योंकि दोनों ही कोरे ’खाली स्लेट शब्दकोश’ जैसे अनुभववादी भाषा-मॉडल को चुनौती देते हैं।\n**Reason (R):** Bhartṛhari के अनुसार जन्मजात *śabda-bhāvanā* और समग्र *pratibhā* नवजात शिशुओं व पशुओं में भी सचेत विचार से पहले ही मौजूद होती हैं—ठीक वैसे ही जैसे Chomsky दिखाते हैं कि बोलने वाले गहरे **अवचेतन नियम** अपनाते हैं जिन्हें कभी शब्दकोश से रटा नहीं गया।',
        options: [
          '(A) is false, because Bhartṛhari holds babies acquire language purely via blank-slate sensory conditioning without innate dispositions.',
          '(A) is true, but (R) is false because Chomsky asserts speakers consciously recite every syntactic rule aloud before speaking.',
          'Both (A) and (R) are true, and (R) accurately explains the thematic bridge in (A).',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि Bhartṛhari मानते हैं कि बच्चे बिना किसी जन्मजात संस्कार के खाली स्लेट की तरह भाषा सीखते हैं।',
          '(A) सही है, पर (R) गलत है क्योंकि Chomsky कहते हैं कि बोलने से पहले हर व्यक्ति सभी व्याकरण नियम ज़ोर से दोहराता है।',
          '(A) और (R) दोनों सही हैं, और (R) बिल्कुल ठीक से (A) के जुड़ाव को समझाता है।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Bhartṛhari (`I.123–129`) famously points out how human newborns move lips/vocal tracts spontaneously via innate residual linguistic potency (**śabda-bhāvanā / pratibhā**) rooted deeper than conscious reflection—a profound precursor to **Chomsky’s tacit/unconscious linguistic competence** (*Rules and Representations*, Suggested Reading #22)!',
        teachingTakeaway:
          '**Bhartṛhari’s innate *Śabda-bhāvanā / Pratibhā*** anticipates **Chomsky’s *unconscious innate grammatical knowledge*** cleanly!',
        explanationHi:
          'Bhartṛhari (*I.123–129*) बताते हैं कि नवजात शिशु भी जन्म से अपने भीतर **śabda-bhāvanā** (भाषा की आंतरिक शक्ति) लेकर आता है। यही जन्मजात भाषिक क्षमता आधुनिक काल में **Chomsky** की जन्मजात और अवचेतन व्याकरण-समझ से गहरी समानता रखती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Lockean Empiricist Inversion',
            whyTempting:
              'Standard Lockean tabula-rasa picture.',
            refutation:
              'Bhartṛhari explicitly defends innate linguistic instinct (*pratibhā*) in newborns against pure blank-slate association!',
          },
          1: {
            trapName: 'Conscious-Rule Confusion',
            whyTempting:
              'Mistakes school grammar memorization for Chomskyan competence.',
            refutation:
              'Chomsky’s 1976 lecture explicitly defends **"unconscious knowledge"** (`tacit competence` beyond reflective awareness)!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) align directly with Unit 1 topics & Suggested Readings.',
          },
        },
      },

      // --- UNIT 2 MCQs ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Dignāga: Svalakṣaṇa vs. Sāmānya-lakṣaṇa & Epistemic Divide',
        sourceAnchor: 'Dignāga, Pramāṇasamuccaya Ch. V (Hayes 1988; Pind 2015)',
        stem: 'According to **Dignāga’s *Pramāṇasamuccaya***, why does **Perception (*Pratyakṣa*)** remain strictly separate from **Words and Concepts (*Śabda / Anumāna*)**?',
        stemHi: '**Dignāga के *Pramāṇasamuccaya*** के अनुसार, **प्रत्यक्ष (*Pratyakṣa*)** को **शब्द और कल्पना/अनुमान (*Śabda / Anumāna*)** से बिल्कुल अलग क्यों रखा गया है?',
        options: [
          'Because Dignāga insists only external sense-organs fail to exist while conceptual names are ultimately real.',
          'Because **Perception** apprehends strictly the **unique, momentary, unutterable particular (*svalakṣaṇa*)** devoid of concepts (`kalpanāpoḍha`), whereas **Words & Inference** operate solely upon **constructed general characteristics (*sāmānya-lakṣaṇa*)** (**Pramāṇa-vyavasthā**).',
          'Because Dignāga adopts Nyāya’s *pramāṇa-samplava* allowing direct sensory perception of eternal Platonic universals (`gotva`).',
          'Because words directly attach physically onto individual unique objects without exclusion rules.',
        ],
        optionsHi: [
          'क्योंकि Dignāga कहते हैं कि केवल बाहरी इंद्रियाँ नहीं होतीं जबकि वैचारिक नाम परम सत्य होते हैं।',
          'क्योंकि **प्रत्यक्ष** केवल कल्पना से रहित (`kalpanāpoḍha`) **अद्वितीय, क्षणिक, अनिर्वचनीय विशेष (*svalakṣaṇa*)** को पकड़ता है, जबकि **शब्द और अनुमान** केवल **मानसिक सामान्य लक्षणों (*sāmānya-lakṣaṇa*)** पर काम करते हैं (**Pramāṇa-vyavasthā**)।',
          'क्योंकि Dignāga Nyāya के *pramāṇa-samplava* को अपनाकर शाश्वत Platonic जाति (`gotva`) के सीधे इंद्रिय-प्रत्यक्ष को मानते हैं।',
          'क्योंकि शब्द बिना किसी बहिष्कार नियम के सीधे भौतिक रूप से हर अनूठी वस्तु पर चिपक जाते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Dignāga’s revolutionary **epistemic bifurcation (*Pramāṇa-vyavasthā*)** locks **Pratyakṣa** exclusively onto **unique bare particulars (`svalakṣaṇa`)** while collapsing **all language (`Śabda`) into *Anumāna*** operating on conceptual **generalities (`sāmānya-lakṣaṇa`)**—eliminating Platonic universals altogether!',
        teachingTakeaway:
          '**Pratyakṣa = non-conceptual *Svalakṣaṇa***; **Language = inferential *Sāmānya-lakṣaṇa*** (**Pramāṇa-vyavasthā**)!',
        explanationHi:
          'Dignāga का **Pramāṇa-vyavasthā** नियम ज्ञान के दो क्षेत्रों को साफ बाँटता है: इंद्रिय प्रत्यक्ष सिर्फ अनूठे क्षणिक सत्य (**svalakṣaṇa**) को बिना शब्दों के छूता है, जबकि भाषा (**Śabda**) सामान्य कल्पनाओं (**sāmānya-lakṣaṇa**) पर चलने वाला **Anumāna** है।',
        distractorAnalysis: {
          0: {
            trapName: 'Realist Inversion',
            whyTempting:
              'Flip of Dignāga’s ontology!',
            refutation:
              'Only momentary *svalakṣaṇas* are ultimately real (**paramārtha-sat**); words/universals are mental constructs!',
          },
          2: {
            trapName: 'Nyāya Hybrid Error',
            whyTempting:
              'Nyāya *does* affirm direct perception of universals (`gotva`)!',
            refutation:
              'Dignāga spent Chapter V **explicitly dismantling** Nyāya/Mīmāṃsā realist universals!',
          },
          3: {
            trapName: 'Direct-Naming Myth',
            whyTempting:
              'Common-sense view of proper/common names.',
            refutation:
              'PS V.1 rejects direct positive contact between words and particulars—meaning operates via **apoha**!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Dignāga PS V: Anyāpoha Semantics & Kumārila’s Objection',
        sourceAnchor: 'Dignāga PS V (Hayes 1988, pp. 252–308; Pind 2015)',
        stem: 'In **Pramāṇasamuccaya Chapter V (*Anyāpoha-pariccheda*)**, how does Dignāga account for general words like **"cow"** without admitting Platonic universals, and what sharp objection does **Kumārila** press against him?',
        stemHi: '**Pramāṇasamuccaya Chapter V (*Anyāpoha-pariccheda*)** में Dignāga बिना Platonic जाति (*universals*) माने **’गाय’** जैसे सामान्य शब्दों का अर्थ कैसे समझाते हैं, और **Kumārila** उन पर कौन-सी तीखी आपत्ति उठाते हैं?',
        options: [
          'Dignāga accepts real Platonic *cowness* (`gotva`), while Kumārila insists only unique atoms exist.',
          'Dignāga claims `"cow"` is purely an meaningless emotional sigh unrelated to logic.',
          'Dignāga defines `"cow"` solely as an **inferential fence excluding non-cows**; Kumārila replies words actually name only *one* arbitrary physical bull.',
          'Dignāga defines `"cow"` as signaling **exclusion of everything that is not-a-cow (*anyāpoha*)** (`turning language into inferential elimination`), whereas **Kumārila** charges **circularity** (*"You cannot exclude `non-cow` unless you already positively know `cow` first!"*).',
        ],
        optionsHi: [
          'Dignāga वास्तविक Platonic *cowness* (`gotva`) को मान लेते हैं, जबकि Kumārila केवल अनूठे परमाणुओं का अस्तित्व स्वीकार करते हैं।',
          'Dignāga दावा करते हैं कि `’गाय’` शब्द केवल एक अर्थहीन भावनात्मक आह है जिसका तर्क से कोई नाता नहीं।',
          'Dignāga `’गाय’` को गैर-गायों को रोकने वाली बाड़ बताते हैं; Kumārila जवाब देते हैं कि शब्द असल में सिर्फ *एक* मनमाने साँड का नाम लेते हैं।',
          'Dignāga `’गाय’` को **हर उस चीज़ के बहिष्कार (*anyāpoha*: गैर-गाय से अलगाव)** के रूप में समझाते हैं (*भाषा को अनुमान में बदलते हुए*), जबकि **Kumārila** **चक्रक दोष (circularity)** का आरोप लगाते हैं (*’जब तक तुम्हें पहले से `गाय` का सकारात्मक ज्ञान न हो, तुम `गैर-गाय` को बाहर कैसे करोगे!’*)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Chapter V (`PS V.1–36`) shows Dignāga escaping realist `jāti` via **negation of complements (*anyāpoha*)**—handling nested inclusion (`Śiṃśapā ⊂ Tree`) and coreference (`"blue lotus"`) cleanly, while inviting Kumārila’s sharp **circularity objection** (`you need positive "cow" to define "non-cow"!`) that later Buddhists (`Śāntarakṣita / Ratnakīrti`) answer by distinguishing positive *mental appearance (`pratibhāsa`)* from negative *ontological reference*!',
        teachingTakeaway:
          '**Anyāpoha** (`excluding non-X`) ↔ **Kumārila’s Circularity (`a-go` requires `go`!)** → Later Buddhist **Pratibhāsa + Apoha** resolution.',
        explanationHi:
          'PS V में Dignāga ने वास्तविक *jāti* हटाकर **Anyāpoha** (’गैर-X का बहिष्कार’) से अर्थ और सह-अस्तित्व (’नीलकमल’) समझाया। इस पर Kumārila ने मशहूर **circularity** का सवाल उठाया कि ’गैर-गाय’ को पहचानने के लिए भी पहले ’गाय’ जानना ज़रूरी है।',
        distractorAnalysis: {
          0: {
            trapName: 'School Flip',
            whyTempting:
              'Swapped Kumārila (`Mīmāṃsā realist`) and Dignāga (`Buddhist nominalist`)!',
            refutation:
              'Exact opposite positions!',
          },
          1: {
            trapName: 'Semantic Nihilism',
            whyTempting:
              'Confuses conceptual construction with meaningless babble.',
            refutation:
              '*Apoha* explains communicative truth-reliability (`vyavahāra`) rigorously through **inference (`anumāna`)**!',
          },
          2: {
            trapName: 'Swapped Opponent Critique',
            whyTempting:
              'Gets Dignāga half right then distorts Kumārila!',
            refutation:
              'Kumārila is a **Realist about Universals (*jāti*)** attacking negative circularity—never insisting only one physical bull exists!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Amir & Firestone (2025): Rebutting the WEIRD Müller-Lyer Thesis',
        sourceAnchor: 'Dorsa Amir & Chaz Firestone, "Is Visual Perception WEIRD?" (Psychological Review 2025)',
        stem: 'What central empirical–theoretical thesis do **Dorsa Amir and Chaz Firestone (2025)** defend regarding the **Müller-Lyer illusion** (*two identical lines with inward/outward arrows*)?',
        stemHi: '**Dorsa Amir और Chaz Firestone (2025)** **Müller-Lyer illusion** (*अंदर/बाहर मुड़े तीरों वाली दो बराबर रेखाएँ*) के बारे में कौन-सा मुख्य प्रयोगात्मक-सैद्धांतिक निष्कर्ष रखते हैं?',
        options: [
          'By uncovering severe experimental flaws in classic field studies and reviewing clean global/animal data, they refute claims that the Müller-Lyer illusion is a **"WEIRD carpentered-world cultural byproduct,"** supporting **universal evolved visual architecture (`cognitive impenetrability / modularity`)**.',
          'They prove rural non-Western humans are literally blind to straight lines and never notice inward vs. outward arrowheads.',
          'They demonstrate explicit measurement with a physical ruler instantaneously cancels the illusion visually inside brains.',
          'They confirm human vision contains zero modular mechanisms and learns everything purely from English picture-books.',
        ],
        optionsHi: [
          'पुरानी फील्ड स्टडीज़ में भारी प्रयोगात्मक खामियाँ उजागर करके और साफ वैश्विक व पशु डेटा की समीक्षा करके, वे इस दावे को खारिज करते हैं कि यह भ्रम **’WEIRD चौकोर-दुनिया की सांस्कृतिक उपज’** है—और **सार्वभौम विकसित दृष्टि-तंत्र (`cognitive impenetrability / modularity`)** का समर्थन करते हैं।',
          'वे साबित करते हैं कि गैर-पश्चिमी ग्रामीण लोग सीधी रेखाओं के प्रति सचमुच अंधे होते हैं और तीरों का फर्क कभी नहीं देखते।',
          'वे दिखाते हैं कि असली स्केल से नाप लेने पर दिमाग़ के अंदर यह दृश्य भ्रम तुरंत और पूरी तरह गायब हो जाता है।',
          'वे पुष्टि करते हैं कि इंसान की दृष्टि में कोई modular व्यवस्था नहीं होती और वह सब कुछ केवल अंग्रेज़ी किताबों से सीखती है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Amir & Firestone (2025) surgically challenge the famous `Henrich (2010) / Segall (1966)` claim that non-WEIRD populations escape the Müller-Lyer illusion due to lacking rectangular `"carpentered"` architecture: once methodological errors and noisy small-N biases are fixed, **universal visual susceptibility** stands firm—reinforcing **Fodorian perceptual encapsulation (`knowledge doesn’t dissolve the illusion`)**!',
        teachingTakeaway:
          '**Amir & Firestone (2025)**: Fix historic measurement flaws → **Müller-Lyer is NOT purely WEIRD**; evolved modular vision resists explicit knowledge!',
        explanationHi:
          'Amir & Firestone (2025) ने *Henrich / Segall* के इस दावे को तोड़ा कि गैर-पश्चिमी लोगों को चौकोर कमरे न होने से यह भ्रम नहीं होता। पुरानी जाँच की गलतियाँ सुधारने पर पता चला कि दृष्टि के शुरुआती नियम सार्वभौम और **cognitively impenetrable** हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Crude Field-Stereotype',
            whyTempting:
              'Sounds like extreme cultural differences.',
            refutation:
              'Non-WEIRD participants perceive geometric figures normally; classic disparities traced to messy testing artifacts!',
          },
          2: {
            trapName: 'Penetrability Error',
            whyTempting:
              'Wishes knowing truth erased the illusion.',
            refutation:
              'Even knowing both lines are identical (`ruler check`) **never stops the visual illusion**—that stubborn persistence IS Fodorian cognitive impenetrability!',
          },
          3: {
            trapName: 'Cultural Blank-Slate Flip',
            whyTempting:
              'Exact opposite thesis.',
            refutation:
              'Directly contradicts Amir & Firestone’s 2025 critique of the cultural-byproduct hypothesis.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Cross-Unit 2: Dignāga’s Sāmānādhikaraṇya & Visual Encapsulation',
        sourceAnchor: 'Hayes (1988); Pind (2015); Amir & Firestone (2025)',
        stem: 'Consider these three precise claims from DU DSE 4 Unit 2:\n(I) Using *Anyāpoha*, Dignāga accounts for **coreference (*sāmānādhikaraṇya*)** in `"blue lotus"` cleanly: `"blue"` excludes non-blue items while `"lotus"` excludes non-lotus items, leaving both exclusions overlapping cleanly on one object.\n(II) Just as Dignāga insulates raw perceptual intake (`svalakṣaṇa`) from higher linguistic concepts (`vikalpa`), **Jerry Fodor’s Visual Modularity (`Suggested Reading #27`)** insulates early perceptual modules from top-down conceptual beliefs (*cognitive impenetrability*).\n(III) In *Pramāṇasamuccaya* Ch. V, Dignāga classifies verbal testimony (`śabda`) directly under **sensory direct perception (`pratyakṣa`)**.\nWhich statements are accurate?',
        stemHi: 'DU DSE 4 Unit 2 से जुड़े इन तीन सटीक दावों पर विचार कीजिए:\n(I) *Anyāpoha* का उपयोग करके Dignāga `’नीला कमल’` में **समान आधार (*sāmānādhikaraṇya*)** को ऐसे समझाते हैं कि `’नीला’` गैर-नीली चीज़ों को बाहर करता है और `’कमल’` गैर-कमल को, जिससे दोनों का मेल एक ही वस्तु पर बैठ जाता है।\n(II) जैसे Dignāga कच्चे संवेदी अनुभव (`svalakṣaṇa`) को ऊँचे भाषिक विचारों (`vikalpa`) से अलग रखते हैं, वैसे ही **Jerry Fodor की Visual Modularity** शुरुआती दृष्टि मॉड्यूल को ऊपरी वैचारिक विश्वासों से स्वतंत्र (*cognitive impenetrability*) रखती है।\n(III) *Pramāṇasamuccaya* Ch. V में Dignāga शब्द-प्रमाण (`śabda`) को सीधे **इंद्रिय प्रत्यक्ष (`pratyakṣa`)** के अंतर्गत रखते हैं।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) and (III) only',
          '(I) and (II) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II) और (III)',
          'केवल (I) और (II)',
          '(I), (II), और (III)',
        ],
        correctIndex: 2,
        correctExplanation:
          '(I) and (II) state exact formal achievements of `PS V` (`sāmānādhikaraṇya` via exclusion intersection) and cognitive modularity (`Fodor / Amir–Firestone`). (III) is **completely false**: **`PS V.1`** explicitly reduces **Śabda directly into *Anumāna* (Inference)**—never *Pratyakṣa*!',
        teachingTakeaway:
          '**PS V.1 Rule**: Verbal meaning (`Śabda`) = **Anumāna (Inference via Apoha)**, NEVER *Pratyakṣa*!',
        explanationHi:
          '(I) और (II) PS V में *anyāpoha* की खूबियों और Fodor/Amir–Firestone की modularity को सटीक बताते हैं। (III) पूरी तरह गलत है क्योंकि **PS V.1** साफ शब्दों में भाषा (**Śabda**) को प्रत्यक्ष नहीं बल्कि **Anumāna (अनुमान)** मानता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Partial Omission',
            whyTempting:
              'Ignored cognitive modularity bridge.',
            refutation:
              '(II) draws the exact Unit 2 theme linking Indian perception–concept split to Fodorian modularity!',
          },
          1: {
            trapName: 'Pratyakṣa/Anumāna Inversion',
            whyTempting:
              'Mistakes Advaita’s *"Tenth Man"* immediate *śabda* for Dignāga!',
            refutation:
              'Dignāga **categorically bars words from *pratyakṣa*** in *Pramāṇasamuccaya* V.1!',
          },
          3: {
            trapName: 'Unfiltered Distractor',
            whyTempting:
              'Missed (III)’s false classification of *śabda*.',
            refutation:
              '(III) gets *PS V.1* strictly backwards.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Dignāga: Exclusion Tree Hierarchy (Śiṃśapā vs. Tree)',
        sourceAnchor: 'Dignāga, Pramāṇasamuccaya V (Hayes 1988; Pind 2015)',
        stem: '**Assertion (A):** Under Dignāga’s *Anyāpoha* semantics, saying `"This is a Śiṃśapā (rosewood tree)"` automatically justifies saying `"This is a Tree"` without invoking Platonic overlapping Real Universals (`Śiṃśapātva` inside `Vṛkṣatva`).\n**Reason (R):** Because the semantic exclusion of **non-Śiṃśapās** strictly contains everything excluded by **non-Trees** (`Wait`: check direction! The complement **Non-Tree ⊆ Non-Śiṃśapā**!), **excluding non-Śiṃśapās automatically succeeds in excluding all non-Trees (`whereas "Tree" fails to entail "Śiṃśapā"`!)**.',
        stemHi: '**Assertion (A):** Dignāga के *Anyāpoha* अर्थशास्त्र में, `’यह शीशम (Śiṃśapā) है’` कहने से बिना किसी Platonic जाति (`Śiṃśapātva` व `Vṛkṣatva`) को माने ही अपने-आप `’यह पेड़ (Tree) है’` सिद्ध हो जाता है।\n**Reason (R):** क्योंकि **गैर-पेड़ (Non-Tree)** का समूह **गैर-शीशम (Non-Śiṃśapā)** के भीतर आता है (`Non-Tree ⊆ Non-Śiṃśapā`), इसलिए **गैर-शीशम को बाहर कर देने पर सारे गैर-पेड़ भी अपने-आप बाहर हो जाते हैं** (`जबकि ’पेड़’ कहने से ’शीशम’ सिद्ध नहीं होता`)।',
        options: [
          'Both (A) and (R) are true, and (R) captures Dignāga’s exact negative set-inclusion logic.',
          '(A) is false, because Dignāga denies rosewood (`Śiṃśapā`) has any semantic connection to `"Tree."`',
          '(A) is true, but (R) is false because `"Tree"` strictly entails `"Śiṃśapā"` (every tree must be rosewood!).',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, और (R) Dignāga के सटीक नकारात्मक समुच्चय तर्क को पकड़ता है।',
          '(A) गलत है, क्योंकि Dignāga मानते हैं कि शीशम (`Śiṃśapā`) का `’पेड़’` से कोई अर्थ-संबंध नहीं है।',
          '(A) सही है, पर (R) गलत है क्योंकि `’पेड़’` से अनिवार्यतः `’शीशम’` निकलता है (हर पेड़ शीशम ही होना चाहिए!)।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Check the crisp Boolean beauty of Dignāga’s `PS V` complement logic! Since `Śiṃśapā ⊂ Tree`, flipping complements reverses inclusion: **`Non-Tree ⊂ Non-Śiṃśapā`**! Thus anything excluding every *non-Śiṃśapā* automatically rules out every *non-tree* too (*accounting cleanly for asymmetric class inclusion purely by exclusion without Platonic universals!*).',
        teachingTakeaway:
          '`Śiṃśapā ⊂ Tree` ↔ `Non-Tree ⊂ Non-Śiṃśapā` → Excluding `Non-Śiṃśapā` automatically excludes `Non-Tree` (*without Platonic `Jāti`!*).',
        explanationHi:
          'Dignāga के *PS V* का यह सेट-तर्क बहुत साफ है: चूँकि हर शीशम एक पेड़ है (`Śiṃśapā ⊂ Tree`), तो उनका उल्टा पूरक (`Non-Tree ⊂ Non-Śiṃśapā`) हो जाता है। इसलिए जो चीज़ गैर-शीशम नहीं है, वह गैर-पेड़ भी नहीं हो सकती।',
        distractorAnalysis: {
          1: {
            trapName: 'Semantic Nihilism Myth',
            whyTempting:
              'Thinks nominalists deny hierarchical entailments.',
            refutation:
              'Dignāga uses `Śiṃśapā / Tree` as his **crown example** of orderly negative logic in *PS V*!',
          },
          2: {
            trapName: 'Subset Reversal',
            whyTempting:
              'Flipped `Śiṃśapā` and `Tree`.',
            refutation:
              'Oak and Banyan are trees too—so `Tree` never entails `Śiṃśapā`!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) reproduce `PS V`’s famous negative deduction cleanly.',
          },
        },
      },

      // --- UNIT 3 MCQs ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Ānandavardhana: Abhidhā, Lakṣaṇā & Vyañjanā (Dhvani)',
        sourceAnchor: 'Ānandavardhana, Dhvanyāloka, Uddyota I',
        stem: 'In **Ānandavardhana’s *Dhvanyāloka***, how does **Dhvani / Vyañjanā (Suggestion)** differ cleanly from **Lakṣaṇā (Secondary Metaphor)** in *"A village on the Ganges (`Gaṅgāyāṃ ghoṣaḥ`)"* or *"The Sun has set"*?',
        stemHi: '**Ānandavardhana के *Dhvanyāloka*** में *’गंगा में गाँव (`Gaṅgāyāṃ ghoṣaḥ`)’* या *’सूरज डूब गया’* जैसे उदाहरणों में **Dhvani / Vyañjanā (व्यंजना)** **Lakṣaṇā (लक्षणा)** से कैसे अलग है?',
        options: [
          'Lakṣaṇā works strictly inside music concerts, whereas Dhvani operates exclusively inside legal contracts.',
          'Both Dhvani and Lakṣaṇā reduce completely to literal dictionary **Abhidhā** without poetic nuance.',
          '**Lakṣaṇā** activates solely when literal primary sense fails (`"on Ganges water"` → `"riverbank"`), exhausting itself once the bank is indicated; **Vyañjanā / Dhvani** begins *after* literal or figurative senses settle—awakening **unspoken purity/coolness** (or contextual intent in *"The Sun has set"* where zero literal error occurred!).',
          'Dhvani operates strictly when poets misspell Sanskrit words intentionally.',
        ],
        optionsHi: [
          'Lakṣaṇā केवल संगीत कार्यक्रमों में काम करती है, जबकि Dhvani केवल कानूनी अनुबंधों में चलती है।',
          'Dhvani और Lakṣaṇā दोनों ही बिना किसी काव्यात्मक बारीकी के सीधे शब्दकोशीय **Abhidhā** में सिमट जाते हैं।',
          '**Lakṣaṇā** केवल तब सक्रिय होती है जब सीधा अर्थ अटक जाए (`’गंगा के पानी पर’` → `’तट पर’`), और किनारा बताकर उसका काम खत्म हो जाता है; जबकि **Vyañjanā / Dhvani** उसके *बाद* शुरू होकर **अनकही पवित्रता व शीतलता** जगाती है (*या ’सूरज डूब गया’ जैसे वाक्यों में जहाँ सीधा अर्थ बिल्कुल सही होने पर भी गहरा संकेत निकलता है*)।',
          'Dhvani केवल तब काम करती है जब कवि जानबूझकर संस्कृत शब्दों की वर्तनी गलत लिखते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Ānandavardhana proves **Vyañjanā (`Dhvani`)** cannot reduce to *Lakṣaṇā*: first, *Lakṣaṇā* requires **literal blockage (`mukhyārtha-bādha`)**, yet `"The Sun has set"` (`inspiring thief, monk, and lover differently!`) has zero literal blockage; second, even in `"Village on the Ganges"`, *Lakṣaṇā* stops at `"bank"`, leaving **Vyañjanā** to radiate sacred coolness (`śaitya-pāvanatva`)!',
        teachingTakeaway:
          '**Lakṣaṇā** fixes literal impossibility (`river → riverbank`); **Vyañjanā/Dhvani** radiates *resonance (`purity/mood`)* even when literal syntax stays intact!',
        explanationHi:
          'Ānandavardhana दिखाते हैं कि **Lakṣaṇā** सिर्फ शाब्दिक बाधा (`mukhyārtha-bādha`) को ठीक करके ’तट’ तक ले जाती है। लेकिन उस तट पर जो पवित्रता और शीतलता महसूस होती है—या बिना किसी बाधा वाले वाक्यों में जो अलग संकेत निकलते हैं—वह **Vyañjanā / Dhvani** का क्षेत्र है।',
        distractorAnalysis: {
          0: {
            trapName: 'Category Nonsense',
            whyTempting:
              'Distractor.',
            refutation:
              'Both are universal semantic potencies analyzed across Sanskrit poetics and philosophy of language.',
          },
          1: {
            trapName: 'Hard Literalism Error',
            whyTempting:
              'Old pre-Dhvani orthodox grammar view.',
            refutation:
              '*Dhvanyāloka I* proves *Abhidhā* only reaches fixed dictionary signs (`leaving contextual suggestion inexplicable!`).',
          },
          3: {
            trapName: 'Typographical Distortion',
            whyTempting:
              'Random.',
            refutation:
              'Poetic *Dhvani* exploits sublime precision of grammatical resonance, never misspellings.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Rasa-Dhvani & Why Direct Emotion-Naming Fails',
        sourceAnchor: 'Ānandavardhana, Dhvanyāloka (Uddyota I–II, esp. 1.5 Krauñca episode)',
        stem: 'Why does **Ānandavardhana** insist **Rasa** (*aesthetic savoring*) belongs strictly to **Dhvani (Suggestion)** and **CANNOT** be evoked by explicitly writing words like *"Love!"* or *"Grief!"* (*svaśabda-vācyatva*)?',
        stemHi: '**Ānandavardhana** क्यों ज़ोर देते हैं कि **Rasa** (*काव्यात्मक रसास्वादन*) केवल **Dhvani (व्यंजना)** से आता है और सीधे *’प्रेम!’* या *’शोक!’* जैसे शब्द (**svaśabda-vācyatva**) लिखकर **नहीं** जगाया जा सकता?',
        options: [
          'Because writing `"grief"` merely denotes an abstract concept intellectually (`Abhidhā`) without awakening lived imaginative sympathy—whereas **Rasa-dhvani** portrays concrete scenes (`like Vālmīki’s weeping Krauñca mate`) turning personal sorrow (**śoka**) into universalized ego-free savoring (**śloka / Karuṇa Rasa**)!',
          'Because dictionary nouns like *"love"* and *"fear"* do not exist in the Sanskrit language.',
          'Because poets should focus purely on mathematical equations rather than human situations or characters.',
          'Because reading real tragic drama causes literal clinical depression identically to real-world bereavement.',
        ],
        optionsHi: [
          'क्योंकि `’शोक’` लिख देना केवल बुद्धि को एक सूखी जानकारी (`Abhidhā`) देता है, संवेदना नहीं जगाता—जबकि **Rasa-dhvani** सजीव परिस्थितियाँ (*जैसे Vālmīki का रोता हुआ क्रौंच पक्षी*) रचकर निजी दुख (**śoka**) को सार्वभौम और अहंकार-मुक्त **Karuṇa Rasa** के आनंद में बदल देता है!',
          'क्योंकि संस्कृत भाषा में `’प्रेम’` और `’भय’` जैसे कोई शब्दकोशीय नाम ही मौजूद नहीं हैं।',
          'क्योंकि कवियों को इंसानी परिस्थितियों या पात्रों के बजाय केवल गणितीय समीकरणों पर ध्यान देना चाहिए।',
          'क्योंकि दुखांत नाटक पढ़ने से असल ज़िंदगी की मौत जैसा ही असली मानसिक अवसाद (depression) हो जाता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          '*Dhvanyāloka* distinguishes raw personal **Sthāyibhāva (`śoka`: painful grief)** from universalized **Rasa (`Karuṇa`)**: reciting emotion-words (`svaśabda-vācyatva`) leaves listeners cold like reading `"mango"` without tasting sweetness—only **evocative suggestion (`vibhāvas, anubhāvas`)** sparks **sādhāraṇīkaraṇa** (`shared non-egoistic delight`)!',
        teachingTakeaway:
          '**Naming emotion ≠ Evoking *Rasa***! `Svaśabda-vācya` describes from outside; **Dhvani** transforms *śoka* (`Krauñca`) into liberating *śloka* (**Rasa**)!',
        explanationHi:
          '*Dhvanyāloka* दिखाता है कि कोरे भाव का नाम (*svaśabda-vācyatva*) बोलना बिना आम चखे ’आम’ शब्द पढ़ने जैसा है। जब कवि विभाव-अनुभाव से सजीव दृश्य रचता है, तब निजी **śoka** भी **śloka** बनकर **Rasa** में बदलता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Lexical Myth',
            whyTempting:
              'Takes *"cannot be conveyed by words"* too literally!',
            refutation:
              '`Śoka`, `rati`, `bhaya` are common Sanskrit nouns (`literally named in textbooks`)—they simply lack expressive *Rasa-power* when merely stated baldly!',
          },
          2: {
            trapName: 'Unit 4 Misplacement',
            whyTempting:
              'Math shapes appear in Unit 4!',
            refutation:
              'Unit 3 celebrates concrete emotional/poetic depiction (`vibhāvas & anubhāvas`)!',
          },
          3: {
            trapName: 'Emotional Conflation Trap',
            whyTempting:
              'Asks *"Why watch sad tragedies if they make us miserable?"*',
            refutation:
              'Abhinavagupta’s **aesthetic delight paradox**: *Karuṇa Rasa* brings *alaukika-camatkāra* (blissful universalized insight), NOT toxic personal misery!',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Mahimabhaṭṭa’s Inference Challenge vs. Abhinavagupta’s Reply',
        sourceAnchor: 'Dhvanyāloka & Abhinavagupta’s Locana (Ingalls 1990)',
        stem: 'When **Mahimabhaṭṭa** (`Vyaktiviveka`) attempts to abolish *Vyañjanā / Dhvani* by reducing every implied poetic insight (`"cold purity on the Ganges"`) into **logical Inference (*Anumāna*)**, how do **Ānandavardhana & Abhinavagupta** refute him?',
        stemHi: 'जब **Mahimabhaṭṭa** (`Vyaktiviveka`) हर काव्यात्मक संकेत (*’गंगा तट की शीतलता’*) को **अनुमान (*Anumāna*)** में घटाकर *Vyañjanā / Dhvani* को खत्म करना चाहते हैं, तो **Ānandavardhana और Abhinavagupta** उनका खंडन कैसे करते हैं?',
        options: [
          'They agree completely that *Dhvani* is strictly identical to Nyāya’s 5-step syllogism.',
          'They claim inference can only verify mathematical shapes inside geometry.',
          'They concede no human listener can ever understand implied metaphors rationally.',
          'They demonstrate **Inference requires invariant universal concomitance (*vyāpti*)** (`smoke → fire`), whereas poetic **suggestion** thrives across ambiguous, speaker-relative contexts lacking fixed invariances (*"The Sun has set"*), and **Rasa** must be **directly relished subjectively** rather than coldly deduced!',
        ],
        optionsHi: [
          'वे पूरी तरह मान लेते हैं कि *Dhvani* बिल्कुल Nyāya के 5-चरणीय न्यायवाक्य (*syllogism*) के बराबर है।',
          'वे दावा करते हैं कि अनुमान केवल ज्यामिति के अंदर गणितीय आकारों की ही जाँच कर सकता है।',
          'वे स्वीकार करते हैं कि कोई भी इंसान कभी निहित रूपकों को तार्किक रूप से नहीं समझ सकता।',
          'वे दिखाते हैं कि **अनुमान के लिए पक्की सार्वभौम व्याप्ति (*vyāpti*) ज़रूरी है** (*धुआँ → आग*), जबकि काव्य की **व्यंजना** संदर्भ और श्रोता के हिसाब से बिना किसी बंधे नियम के बदलती है (*’सूरज डूब गया’*), और **Rasa** तार्किक निष्कर्ष नहीं बल्कि **सीधे चखने की चीज़** है!',
        ],
        correctIndex: 3,
        correctExplanation:
          'This classic debate (`Ānandavardhana vs. Mahimabhaṭṭa`, unpacked in *Locana*) sharpens philosophy of language cleanly: **`Anumāna` demands invariant *vyāpti*** (*"wherever there’s smoke, fire necessarily follows"*). In `"The Sun has set"`, sunset has **zero** necessary invariant link to *"stealing"* vs *"prayer"* vs *"lovers’ tryst"*; and inferring `"Hero Rāma feels grief"` stays cold third-person logic, utterly unlike feeling **Rasa** directly!',
        teachingTakeaway:
          '**Anumāna needs fixed *Vyāpti*** (`smoke → fire`); **Dhvani / Vyañjanā** radiates plural contextual worlds & **first-person *Rasa***!',
        explanationHi:
          'तर्कशास्त्र में **Anumāna** हमेशा अटल **vyāpti** (’जहाँ धुआँ वहाँ आग’) मांगता है। पर ’सूरज डूब गया’ सुनकर चोर, साधु और प्रेमी तीन बिल्कुल अलग अर्थ निकालते हैं—यहाँ कोई एक पक्का नियम नहीं चलता, और **Rasa** तर्क से नहीं बल्कि **Vyañjanā** से महसूस होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Adversary Capitulation Error',
            whyTempting:
              'Mahimabhaṭṭa wrote *Vyaktiviveka* explicitly against *Dhvani*!',
            refutation:
              '*Dhvanyāloka & Locana* vigorously distinguish **Vyañjanā** from **Anumāna**.',
          },
          1: {
            trapName: 'Scope Under-Estimation',
            whyTempting:
              'Random distractor.',
            refutation:
              'Indian *anumāna* applies widely across nature (`fire, causality, self`)—it simply fails *poetic suggestion & Rasa*!',
          },
          2: {
            trapName: 'Irrationalist Caricature',
            whyTempting:
              'Mistakes non-syllogistic aesthetic cognition for irrational chaos.',
            refutation:
              '*Dhvani* operates with extraordinary refined intelligence inside the **Sahṛdaya**, not unintelligible randomness.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Dhvani & Pratyabhijñā Bridge (Abhinavagupta’s Locana)',
        sourceAnchor: 'Ānandavardhana (Dhvanyāloka); Abhinavagupta’s Locana (Ingalls 1990)',
        stem: '**Assertion (A):** In Abhinavagupta’s *Locana* commentary bridging **Dhvani** with Kaśmīra Śaiva **Pratyabhijñā**, aesthetic *Rasa* experience is described carefully as **Brahmāsvāda-sahodara ("the twin-brother of realizing Brahman")**, rather than literally permanent *Mokṣa*.\n**Reason (R):** Because artistic **sādhāraṇīkaraṇa** temporarily dissolves egoistic practical greed and fear into luminous **camatkāra (*Vimarśa* wonder)**—offering a vivid worldly taste of boundless non-dual Awareness—yet fades back into ordinary duality once the play or poem ends.',
        stemHi: '**Assertion (A):** Abhinavagupta की *Locana* टीका में—जो **Dhvani** को काश्मीर शैव **Pratyabhijñā** से जोड़ती है—काव्य के *Rasa* अनुभव को स्थायी *Mokṣa* के बजाय सावधानीपूर्वक **Brahmāsvāda-sahodara (’ब्रह्मानंद का सगा भाई’)** कहा गया है।\n**Reason (R):** क्योंकि कला का **sādhāraṇīkaraṇa** अस्थायी रूप से निजी लालच और भय को गलाकर उज्ज्वल **camatkāra (*Vimarśa* विस्मय)** देता है—जो अद्वैत चेतना का जीवंत स्वाद है—पर नाटक या कविता खत्म होते ही दर्शक फिर सामान्य द्वैत संसार में लौट आता है।',
        options: [
          '(A) is false, because Abhinavagupta insists merely watching a theater drama once grants permanent irreversible *Mokṣa* forever.',
          'Both (A) and (R) are true, and (R) accurately explains (A).',
          '(A) is true, but (R) is false because *Pratyabhijñā* completely forbids emotional art inside liberation.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि Abhinavagupta मानते हैं कि केवल एक बार नाटक देखने से ही हमेशा के लिए स्थायी *Mokṣa* मिल जाता है।',
          '(A) और (R) दोनों सही हैं, और (R) बिल्कुल ठीक से (A) को समझाता है।',
          '(A) सही है, पर (R) गलत है क्योंकि *Pratyabhijñā* मुक्ति के भीतर कला और भावनाओं को पूरी तरह वर्जित मानती है।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Abhinavagupta’s precision shines in **both** sentences: art-relishing (*Brahmāsvāda-sahodara*) dissolves practical ego-walls temporarily (`vighnāpasāraṇa` yielding *camatkāra*, mirroring *Pratyabhijñā*’s dynamic *Prakāśa–Vimarśa* recognition!), while staying honestly distinct from permanent spiritual realization (`unlike a spectator returning home after curtain fall`)!',
        teachingTakeaway:
          '**Rasa = *Brahmāsvāda-sahodara*** (`dissolves ego barriers temporarily into Vimarśa wonder`), grounding **Dhvani + Pratyabhijñā** without erasing *Mokṣa*’s permanence!',
        explanationHi:
          'Abhinavagupta का यह संतुलन बहुत स्पष्ट है: नाटक या काव्य देखते समय निजी बाधाएँ (*vighnas*) हट जाने से अद्वैत जैसा **camatkāra** मिलता है, पर यह स्थायी *Mokṣa* न होकर कुछ समय का स्वाद—यानी **Brahmāsvāda-sahodara**—होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Exaggerated Equivalence',
            whyTempting:
              'Easy to overstate `"Art = Liberation!"`',
            refutation:
              'Abhinavagupta deliberately picked **`sahodara`** (*twin-brother/akin*) rather than total identity (`because theatre ends at 9 PM!`).',
          },
          2: {
            trapName: 'Ascetic Inversion',
            whyTempting:
              'Confuses strict Advaita world-negation with *Kaśmīra Śaiva Pratyabhijñā*!',
            refutation:
              'Kaśmīra Śaiva *Pratyabhijñā* affirms aesthetic wonder (*camatkāra*) directly as radiant **Śakti / Vimarśa**!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) nail *Locana*’s exact thesis cleanly.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Dhvani Subtypes & Comparison With Bhartṛhari’s Dhvani',
        sourceAnchor: 'Dhvanyāloka I–IV; Vākyapadīya I',
        stem: 'Verify these technical distinctions in Unit 3 (*Language, Art, and Thought*):\n(I) **Ānandavardhana** differentiates three suggested fruits under **Dhvani**: **Vastu** (*suggested fact*), **Alaṅkāra** (*suggested figure*), and supreme **Rasa-dhvani** (*suggested aesthetic mood*).\n(II) Unlike **Bhartṛhari** (Unit 1), who used *dhvani* for outward fleeting physical sounds manifesting *sphoṭa*, **Ānandavardhana** honors *Dhvani* as **suggested meaning & poetry’s very soul**.\n(III) **Dhvanyāloka** crowns **Śaṅkara’s *Vairāgya*** as meaning **literal dictionaries eliminate all poetic ambiguity cleanly**.\nWhich statements are accurate?',
        stemHi: 'Unit 3 (*Language, Art, and Thought*) के इन तकनीकी अंतरों को जाँचिए:\n(I) **Ānandavardhana** **Dhvani** के तीन संभावित फल बताते हैं: **Vastu** (*व्यंग्य तथ्य*), **Alaṅkāra** (*व्यंग्य अलंकार*), और सर्वोच्च **Rasa-dhvani** (*व्यंग्य रसास्वादन*)।\n(II) **Bhartṛhari** (Unit 1) से अलग—जिन्होंने *dhvani* का प्रयोग *sphoṭa* को प्रकट करने वाली बाहरी आवाज़ों के लिए किया था—**Ānandavardhana** *Dhvani* को **व्यंग्यार्थ और काव्य की आत्मा** मानते हैं।\n(III) **Dhvanyāloka** के अनुसार केवल सीधा शब्दकोशीय अर्थ ही कविता की सारी अस्पष्टता को पूरी तरह मिटाकर श्रेष्ठ बनता है।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(I) and (II) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (I) और (II)',
          'केवल (II) और (III)',
          '(I), (II), और (III)',
        ],
        correctIndex: 1,
        correctExplanation:
          '(I) and (II) capture exact *Dhvanyāloka* taxonomy and prevent the fatal Unit 1/Unit 3 terminology mixup over *dhvani*. (III) is pure fabricated nonsense (*Dhvanyāloka* elevates open suggestive **Śānta-rasa**, never narrowing poetry to literal dictionaries!).',
        teachingTakeaway:
          '**Three Dhvani fruits (`Vastu / Alaṅkāra / Rasa`)** + **Unit 1 Sound-*dhvani* vs. Unit 3 Aesthetic-*Dhvani* (`kāvyasyātmā dhvaniḥ`)**!',
        explanationHi:
          '(I) और (II) *Dhvanyāloka* के वर्गीकरण और Unit 1 व Unit 3 के *dhvani* शब्दों के फर्क को बिल्कुल सही रखते हैं। (III) बिल्कुल गलत है क्योंकि *Dhvanyāloka* सीधे शब्दार्थ से ऊपर **Dhvani** (`kāvyasyātmā dhvaniḥ`) और **Śānta-rasa** को काव्य की आत्मा मानता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Terminology Guard',
            whyTempting:
              'Checked only Uddyota I division.',
            refutation:
              '(II) gives the single most important technical cross-unit guard in DSE 4!',
          },
          2: {
            trapName: 'Literalist Distortion',
            whyTempting:
              'Mentions *"literal dictionaries"* superficially.',
            refutation:
              'Saying dictionaries eliminate poetic ambiguity contradicts Ānandavardhana’s whole book!',
          },
          3: {
            trapName: 'All-True Trap',
            whyTempting:
              'Missed the absurdity in (III).',
            refutation:
              '(III) is completely false.',
          },
        },
      },

      // --- UNIT 4 MCQs ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Sablé-Meyer et al. (2022): Geometric Language of Thought & MDL',
        sourceAnchor: 'Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022), Cognitive Psychology 139',
        stem: 'In **Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022)**, what **central empirical finding** emerges when testing geometric oddball detection across 11 quadrilateral types (*square → irregular quadrilateral*)?',
        stemHi: '**Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022)** के 11 प्रकार के चतुर्भुजों (*square → irregular quadrilateral*) वाले oddball परीक्षण में कौन-सा **मुख्य प्रयोगात्मक निष्कर्ष** सामने आया?',
        options: [
          'Humans and deep Convolutional Neural Networks (`CNNs`) struggle hardest on regular squares while acing random jagged quadrilaterals effortlessly.',
          'Baboons show vastly stronger symbolic geometric complexity sensitivity than human preschoolers and French adults.',
          'Geometric shape representation exists strictly in formal university mathematics textbooks (`non-literate cultures show zero regularity advantage`).',
          'Human accuracy follows **Minimum Description Length (`MDL`)** inside a compositional symbolic **Language of Thought (`LoT`)** (*squares shrink into tiny loop-programs `Repeat 4 [line, 90°]`, making them effortless across both French and rural Himba humans*!)—dramatically **outperforming both Baboons and standard pixel-based CNNs**!',
        ],
        optionsHi: [
          'इंसानों और deep Convolutional Neural Networks (`CNNs`) को सामान्य square पहचानने में सबसे ज़्यादा कठिनाई हुई, जबकि टेढ़ी-मेढ़ी आकृतियाँ तुरंत पहचान ली गईं।',
          'बंदरों (baboons) ने इंसान के छोटे बच्चों और फ्रेंच वयस्कों से कहीं ज़्यादा मजबूत प्रतीकात्मक ज्यामिति समझ दिखाई।',
          'ज्यामितीय आकारों की समझ केवल कॉलेज की गणित की किताबों में मिलती है (`गैर-साक्षर संस्कृतियों में कोई नियमितता लाभ नहीं दिखता`)।',
          'इंसानों की सटीकता प्रतीकात्मक **Language of Thought (`LoT`)** के **Minimum Description Length (`MDL`)** के अनुसार चलती है (*square का कोड सबसे छोटा होने से वह फ्रेंच और ग्रामीण Himba दोनों लोगों के लिए सबसे आसान रहा!*)—जो **Baboons और pixel-आधारित CNNs दोनों से कहीं बेहतर** साबित हुआ!',
        ],
        correctIndex: 3,
        correctExplanation:
          'Sablé-Meyer et al. (2022) provide an empirical slam-dunk for **neuro-symbolic `LoT` representations**: human errors follow **discrete program length (`MDL`)** built on right angles, parallel sides, equality, and symmetry across diverse cultures (*including non-literate Himba participants!*), whereas **macaques/baboons** and **standard pixel CNNs** track raw pixel displacement blindly!',
        teachingTakeaway:
          '**Geometric `LoT` (`2022`)**: Brain builds tiny **symbolic draw-programs (`MDL`)** (`Square = ultra-short loop → super easy`), unmatched by Baboons or raw pixel CNNs!',
        explanationHi:
          'Sablé-Meyer et al. (2022) साबित करते हैं कि इंसान आकृतियों को **MDL** वाले संक्षिप्त मानसिक प्रोग्राम (समकोण, समांतर, सममिति) से पकड़ता है। यही कारण है कि बिना स्कूल गए Himba वयस्क भी फ्रेंच वयस्कों जैसा ही पैटर्न दिखाते हैं, जबकि बंदर और CNNs इसमें पिछड़ जाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Empirical Inversion',
            whyTempting:
              'Exact upside-down reversal!',
            refutation:
              'Human performance is highest by far on **regular symmetric shapes (`Square`)**, dropping linearly as **`MDL` grows complex**!',
          },
          1: {
            trapName: 'Human–Primate Inversion',
            whyTempting:
              'Swapped species!',
            refutation:
              'Baboons failed completely to match the human symbolic regularity profile (**showing `LoT` geometric recursion as uniquely human**)!',
          },
          2: {
            trapName: 'School-Learning Myth',
            whyTempting:
              'Tested explicitly via Himba control group!',
            refutation:
              'The authors’ **Himba field test** proved the *exact opposite*: rural non-schooled adults exhibit the identical **pre-verbal `LoT` complexity curve**!',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Minimum Description Length (`MDL`) vs. Pure Connectionist CNNs',
        sourceAnchor: 'Sablé-Meyer et al. (2022)',
        stem: 'Why do **standard Convolutional Neural Networks (`CNNs`)** fail to capture human visual performance on Sablé-Meyer et al.’s (2022) quadrilateral intrusion task?',
        stemHi: 'Sablé-Meyer et al. (2022) के चतुर्भुज पहचान वाले कार्य में **सामान्य Convolutional Neural Networks (`CNNs`)** इंसानी प्रदर्शन की बराबरी क्यों नहीं कर पाते?',
        options: [
          'Because CNNs cannot render JPEG pixels on modern hardware screens.',
          'Because CNNs process shapes via purely continuous bottom-up spatial/pixel statistics without decomposing inputs into **discrete, nested symbolic geometric primitives (`parallelism, symmetry, right angles, repetition loops`)**.',
          'Because CNNs strictly follow Bhartṛhari’s non-dual *Śabda-Brahman* too closely.',
          'Because human eyes contain actual digital Python compilers built out of quartz.',
        ],
        optionsHi: [
          'क्योंकि CNNs आधुनिक कंप्यूटर स्क्रीन पर JPEG pixels रेंडर नहीं कर सकते।',
          'क्योंकि CNNs आकृतियों को केवल लगातार चलने वाले bottom-up pixel आँकड़ों से प्रोसेस करते हैं, बिना उन्हें **अलग-अलग, पुनरावर्ती प्रतीकात्मक ज्यामितीय नियमों (`parallelism, symmetry, right angles, loops`)** में तोड़े।',
          'क्योंकि CNNs Bhartṛhari के अद्वैत *Śabda-Brahman* का बहुत सख्ती से पालन करते हैं।',
          'क्योंकि इंसानों की आँखों के अंदर क्वार्ट्ज़ से बने असली डिजिटल Python compilers लगे होते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Whereas standard visual CNNs capture **macaque/baboon ventral-stream pixel sensitivity** cleanly, `2022` proves they miss the **discrete compositional algebra (`parallelism + right angles + loops`)** capturing real human error rates—sparking contemporary **neuro-symbolic AI** synthesizing neural perception with discrete `LoT` programs!',
        teachingTakeaway:
          '**Pure CNNs (`continuous pixel filters`)** track **baboon perception** cleanly; **Human brains** layer **discrete recursive geometric `LoT` syntax** atop visual perception!',
        explanationHi:
          'Standard CNNs बंदरों (macaque/baboon) की शुरुआती दृश्य परत की तरह pixel आँकड़ों पर चलते हैं, इसलिए वे इंसानी दिमाग़ के अंदर काम करने वाले **compositional symbolic rules** (जैसे 4 बार 90° मुड़ना) को पकड़ नहीं पाते।',
        distractorAnalysis: {
          0: {
            trapName: 'Hardware Nonsense',
            whyTempting:
              'Distractor.',
            refutation:
              'CNNs excel at raw JPEG classification—yet fail *geometric symbolic invariance*!',
          },
          2: {
            trapName: 'Category Mashup',
            whyTempting:
              'Humorous cross-unit mismatch.',
            refutation:
              'Completely unrelated.',
          },
          3: {
            trapName: 'Material Literalism',
            whyTempting:
              'Distractor.',
            refutation:
              '`DSL / LoT` models cortical neuro-symbolic computation mathematically—not literal quartz wires!',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Bridging Classical Indian Compression (Lāghava) & Geometric LoT',
        sourceAnchor: 'Sablé-Meyer et al. (2022); Kadvany (2016) on Pāṇini',
        stem: 'Which **deep structural kinship** unites **Unit 1’s Pāṇinian grammar (`Kadvany 2016`)** with **Unit 4’s Geometric Language of Thought (`Sablé-Meyer et al. 2022`)**?',
        stemHi: '**Unit 1 के Pāṇinian व्याकरण (`Kadvany 2016`)** और **Unit 4 के Geometric Language of Thought (`Sablé-Meyer et al. 2022`)** को कौन-सी **गहरी संरचनात्मक समानता** जोड़ती है?',
        options: [
          'Both abolish abstraction entirely in favor of infinite unorganized empirical lists.',
          'Both assert conscious verbal English schools must precede all animal or child pattern cognition.',
          'Both formalize cognition via **generative economy/compression (`Lāghava` ↔ `Minimum Description Length MDL`)**: packing infinite visual or linguistic variety into compact **recursive symbolic rules and nested loops**.',
          'Both deny formal rules can ever explain mental representation in human brains.',
        ],
        optionsHi: [
          'दोनों अनंत बेतरतीब सूचियों के पक्ष में अमूर्त नियमों को पूरी तरह समाप्त कर देते हैं।',
          'दोनों दावा करते हैं कि पशु या बच्चों के पैटर्न समझने से पहले सचेत अंग्रेज़ी स्कूली शिक्षा ज़रूरी है।',
          'दोनों संज्ञान को **generative मितव्ययिता/संक्षेपण (`Lāghava` ↔ `Minimum Description Length MDL`)** से समझाते हैं: यानी अनंत भाषिक या दृश्य विविधता को छोटे **recursive symbolic नियमों और loops** में समेटना।',
          'दोनों इस बात से इनकार करते हैं कि औपचारिक नियम कभी इंसान के दिमाग़ की कार्यप्रणाली समझा सकते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Looking across DSE 4 (`Unit 1 Pāṇini → Unit 4 Dehaene/Tenenbaum`), **Pāṇinian *lāghava*** (`compact recursive rule-economy`) and **Geometric `MDL`** (`shortest generative draw-program compressing polygon symmetry`) share the exact same computational principle: human minds crack complex worlds via **compact discrete generative abstraction**, NOT infinite unstructured memorization!',
        teachingTakeaway:
          '**Pāṇini (*Lāghava*)** + **Sablé-Meyer/Dehaene (*MDL / Geometric LoT*)** = Human minds use **compact recursive programs** across language and shape!',
        explanationHi:
          'Pāṇini की **Lāghava** (कम से कम सूत्रों में पूरी भाषा बाँधना) और Dehaene/Sablé-Meyer का **MDL** (सबसे छोटे मानसिक कोड से आकृति बनाना) दोनों दिखाते हैं कि इंसान का दिमाग़ **संक्षिप्त और पुनरावर्ती प्रतीकात्मक नियमों** से जटिल दुनिया को समेटता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Abstraction Opposite',
            whyTempting:
              'Inverted.',
            refutation:
              '*Both* models celebrate supreme rule economy (`lāghava` / `MDL`) over unstructured lists!',
          },
          1: {
            trapName: 'School-Dependency Error',
            whyTempting:
              'Contradicts the Himba control test.',
            refutation:
              'Notice *both* Chomskyan grammar (`Bhartṛhari`) and `2022`’s Himba geometric `LoT` prove rules run **pre-literately/tacitly**!',
          },
          3: {
            trapName: 'Skeptical Inversion',
            whyTempting:
              'Exact opposite.',
            refutation:
              'Formal symbolic rules sit at the heart of *both* theories.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Pre-Verbal Symbolic LoT vs. Spoken Dictionary Vocabulary',
        sourceAnchor: 'Sablé-Meyer et al. (2022), Cognitive Psychology 139',
        stem: '**Assertion (A):** Even though Sablé-Meyer et al. (2022) call their mental geometry code a **"Language of Thought (`LoT`),"** human brains do *not* require knowing spoken Euclid geometry vocabulary (`"trapezoid"`, `"parallel"`) to display its symbolic structure.\n**Reason (R):** Because non-literate **Himba** adults and young preschoolers lacking formal geometry education exhibit the exact same **`MDL` regularity hierarchy** (`Square >> Trapezoid >> Irregular`) over pixel distractors, the geometric `LoT` operates as an **unconscious pre-verbal symbolic brain code** rather than ordinary natural English speech.',
        stemHi: '**Assertion (A):** भले ही Sablé-Meyer et al. (2022) अपने मानसिक ज्यामिति कोड को **’Language of Thought (`LoT`)’** कहते हैं, पर इसकी संरचना दिखाने के लिए दिमाग़ को बोली जाने वाली यूक्लिड ज्यामिति के शब्द (`’trapezoid’`, `’parallel’`) जानने की ज़रूरत नहीं होती।\n**Reason (R):** क्योंकि बिना औपचारिक गणित पढ़े गैर-साक्षर **Himba** वयस्क और छोटे बच्चे भी बिल्कुल वही **`MDL` नियमितता क्रम** (`Square >> Trapezoid >> Irregular`) दिखाते हैं, जिससे साबित होता है कि geometric `LoT` आम अंग्रेज़ी बोली नहीं बल्कि एक **अवचेतन, भाषा-पूर्व प्रतीकात्मक दिमागी कोड** है।',
        options: [
          'Both (A) and (R) are true, and (R) accurately explains (A).',
          '(A) is false, because only mathematics graduates possessing Greek geometry labels can distinguish squares from crooked blobs!',
          '(A) is true, but (R) is false because Himba participants performed identically to macaque baboons rather than French adults.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, और (R) बिल्कुल ठीक से (A) को समझाता है।',
          '(A) गलत है, क्योंकि केवल ग्रीक ज्यामिति के नाम जानने वाले गणित स्नातक ही square और टेढ़ी-मेढ़ी आकृति में फर्क कर सकते हैं!',
          '(A) सही है, पर (R) गलत है क्योंकि Himba प्रतिभागियों का प्रदर्शन फ्रेंच वयस्कों के बजाय बंदरों (baboons) जैसा रहा।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'This marks a pivotal anti-Whorfian finding in `2022`: **`Language of Thought` (`mentalese` syntax)** is *internal formal combinatorial syntax* inside parietal–prefrontal circuits—**pre-verbal and universal** across French neuro-labs and rural Namibian pastoralists alike (`separating human symbolic thought cleanly from macaque visual cortex`)!',
        teachingTakeaway:
          '**Geometric `LoT` ≠ Spoken English school words** (`verified via Himba & preschoolers`)—it is a universal **pre-verbal symbolic brain syntax**!',
        explanationHi:
          '2022 के इस अध्ययन का सबसे बड़ा संदेश यही है कि `Language of Thought` कोई सीखी हुई स्कूली शब्दावली नहीं, बल्कि इंसान के दिमाग़ में जन्मजात रूप से काम करने वाला एक **pre-verbal और सार्वभौम प्रतीकात्मक व्याकरण** है।',
        distractorAnalysis: {
          1: {
            trapName: 'Extreme Linguistic Determinism',
            whyTempting:
              'Confuses formal geometry vocabulary with mental syntax.',
            refutation:
              'Empirically refuted directly by the Himba and child data in `2022`!',
          },
          2: {
            trapName: 'Himba Result Distortion',
            whyTempting:
              'Misremembered who matched whom.',
            refutation:
              '**Himba adults matched French adults cleanly** (`both showed human symbolic LoT`), diverging sharply from **baboons & CNNs**!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) report the central empirical thesis of *Cognitive Psychology* 139 cleanly.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Holistic Course Synthesis Across Units 1–4',
        sourceAnchor: 'Pāṇini, Bhartṛhari, Dignāga, Ānandavardhana, Amir/Firestone (2025), Sablé-Meyer et al. (2022)',
        stem: 'Assess these three overarching conclusions unifying **DU DSE 4**:\n(I) **Unit 2 (`Amir & Firestone 2025`)** defends universal **bottom-up evolved visual architecture** (`Müller-Lyer`), while **Unit 4 (`Sablé-Meyer et al. 2022`)** demonstrates humans *also* layer **symbolic recursive geometric `LoT`** atop basic vision.\n(II) Classical Indian philosophy contributes **generative recursion (`Pāṇini`), sentence holism (`Bhartṛhari`), exclusion semantics (`Dignāga`), and affective non-literal suggestion (`Ānandavardhana`)** directly to modern mind-science.\n(III) **Dignāga’s *Anyāpoha*** and **Ānandavardhana’s *Dhvani*** both conclude human cognition is nothing more than blind pixel-by-pixel CNN filtering.\nWhich statements are accurate?',
        stemHi: '**DU DSE 4** को एक साथ जोड़ने वाले इन तीन व्यापक निष्कर्षों को परखिए:\n(I) **Unit 2 (`Amir & Firestone 2025`)** सार्वभौम **bottom-up विकसित दृष्टि-तंत्र** (`Müller-Lyer`) का बचाव करता है, जबकि **Unit 4 (`Sablé-Meyer et al. 2022`)** दिखाता है कि इंसान इस बुनियादी दृष्टि के ऊपर **प्रतीकात्मक पुनरावर्ती ज्यामितीय `LoT`** भी जोड़ता है।\n(II) शास्त्रीय भारतीय दर्शन आधुनिक मन-विज्ञान को **generative recursion (`Pāṇini`), वाक्य-समग्रता (`Bhartṛhari`), निषेध-आधारित अर्थ (`Dignāga`), और गैर-शाब्दिक व्यंजना (`Ānandavardhana`)** जैसे गहरे सिद्धांत देता है।\n(III) **Dignāga का *Anyāpoha*** और **Ānandavardhana का *Dhvani*** दोनों निष्कर्ष निकालते हैं कि इंसान की सोच महज़ अंधे pixel-by-pixel CNN filtering से ज़्यादा कुछ नहीं है।\nकौन-से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
          '(I) and (II) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II) और (III)',
          '(I), (II), और (III)',
          'केवल (I) और (II)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) and (II) summarize DSE 4’s remarkable cross-millennial dialogue accurately. (III) is pure fabricated contradiction: Dignāga’s differential *apoha* and Ānandavardhana’s expressive *Rasa-dhvani* transcend bare sensory pixels completely!',
        teachingTakeaway:
          'DSE 4 fuses **bottom-up perception (`Unit 2`)**, **symbolic recursive grammar (`Units 1 & 4`)**, and **aesthetic resonance (`Unit 3`)**!',
        explanationHi:
          '(I) और (II) इस पूरे कोर्स के प्राचीन भारतीय और आधुनिक संज्ञानात्मक विज्ञान के संवाद को सटीक समेटते हैं। (III) बिल्कुल बनावटी और गलत है क्योंकि Dignāga का *apoha* और Ānandavardhana का *Rasa-dhvani* कोरे pixel filtering से बहुत आगे जाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Partial Selection',
            whyTempting:
              'Missed the classical Indian contribution summary.',
            refutation:
              '(II) recaps Units 1–3’s Indian pillars cleanly.',
          },
          1: {
            trapName: 'Pixel-Reduction Distortion',
            whyTempting:
              'Random.',
            refutation:
              'Neither *Apoha* nor *Dhvani* reduces cognition to blind pixels.',
          },
          2: {
            trapName: 'All-True Distractor',
            whyTempting:
              'Missed the clear error in (III).',
            refutation:
              '(III) is completely false.',
          },
        },
      },
    ],

    // =========================================================================
    // 4 MATCHING COLUMN SETS (1 PER UNIT · 5 PLAIN-TEXT PAIRS EACH)
    // =========================================================================
    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1 Match: Pāṇini, Bhartṛhari & John Brough',
        instruction:
          'Match each classical Sanskrit linguistic/cognitive concept from Unit 1 in List I with its modern analytical explanation in List II.',
        instructionHi:
          'List I में दिए गए Unit 1 के शास्त्रीय संस्कृत भाषिक/संज्ञानात्मक विचारों को List II में उनकी आधुनिक व्याख्या से मिलाइए।',
        columnAHeader: 'Sanskrit Term / Paper',
        columnBHeader: 'Cognitive or Formal Characterization',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: 'Aṣṭādhyāyī 5.2.93 & Śatapatha 6.1.1.2',
            right: 'Etymologizes sense-organs as marks created and illumined by inner vital Self',
            rationale:
              'Treats *Indra* inside *indriya* as inner radiant *Prāṇa/Ātman* rather than weather mythology.',
            rationaleHi:
              'Aṣṭādhyāyī 5.2.93 व Śatapatha 6.1.1.2 इंद्रियों को मौसम-देवता के बजाय अंदरूनी प्राण/आत्मन् (*Indra*) के चिह्न और साधन बताते हैं।',
          },
          {
            id: 'u1_m1_p2',
            left: 'John Kadvany (2016) on Pāṇini',
            right: 'Links metalanguage tags, zero-lopa, and recursion to Post/Turing computation',
            rationale:
              'Demonstrates Sanskrit grammar invented algorithmic rule systems 2,400 years before computers.',
            rationaleHi:
              'John Kadvany (2016) दिखाते हैं कि Pāṇini के `anubandha`, `lopa` और नियम-क्रम आधुनिक Post/Turing computation से मेल खाते हैं।',
          },
          {
            id: 'u1_m1_p3',
            left: 'Vaikharī → Madhyamā → Paśyantī',
            right: 'Descending stages from intuitive flash through silent syntax to audible speech',
            rationale:
              'Maps how un-differentiated *Śabda-tattva* articulates into time-bound sounds.',
            rationaleHi:
              'Vaikharī → Madhyamā → Paśyantī क्रम दिखाता है कि सूक्ष्म *Śabda-tattva* कैसे विचार से निकलकर सुनी जाने वाली वाणी बनता है।',
          },
          {
            id: 'u1_m1_p4',
            left: 'Bhartṛhari’s Vākya-Sphoṭa',
            right: 'Indivisible whole-sentence semantic unit manifested by vanishing sounds',
            rationale:
              'Overcomes the problem that sequential physical syllables never physically overlap in air.',
            rationaleHi:
              'Bhartṛhari का Vākya-Sphoṭa इस समस्या को हल करता है कि पल भर में गायब होने वाले अक्षर मिलकर भी एक पूरा वाक्य-अर्थ कैसे देते हैं।',
          },
          {
            id: 'u1_m1_p5',
            left: 'Prākṛta- vs. Vaikṛta-Dhvani (Brough)',
            right: 'Invariant core phonological structure versus variable speaker pitch and tempo',
            rationale:
              'Rescues Bhartṛhari’s *sphoṭa* in 1953 by aligning it cleanly with modern phonemics.',
            rationaleHi:
              'Brough (1953) Prākṛta (मूल ध्वनि ढाँचा) और Vaikṛta-dhvani (लहजा व गति) को अलग करके *Sphoṭa* को आधुनिक phonemics से जोड़ते हैं।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2 Match: Dignāga’s Anyāpoha & Amir–Firestone (2025)',
        instruction:
          'Match each concept from *Pramāṇasamuccaya* V (`Hayes/Pind`) and *Amir & Firestone (2025)* in List I with its precise argument in List II.',
        instructionHi:
          'List I में दिए गए *Pramāṇasamuccaya* V और *Amir & Firestone (2025)* के विचारों को List II में उनके सटीक तर्क से मिलाइए।',
        columnAHeader: 'Concept / Empirical Case',
        columnBHeader: 'Theoretical Function',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Svalakṣaṇa vs. Sāmānya-lakṣaṇa',
            right: 'Ineffable momentary real particular versus mentally constructed general feature',
            rationale:
              'Establishes Dignāga’s *Pramāṇa-vyavasthā*: perception touches reality directly; words are inferential.',
            rationaleHi:
              'Dignāga के *Pramāṇa-vyavasthā* में प्रत्यक्ष अद्वितीय *svalakṣaṇa* को छूता है, जबकि शब्द कल्पनात्मक *sāmānya-lakṣaṇa* पर चलते हैं।',
          },
          {
            id: 'u2_m1_p2',
            left: 'Anyāpoha (PS V.1)',
            right: 'Inferential semantic naming strictly via exclusion of everything not-X',
            rationale:
              'Eliminates Platonic real universals (*jāti*) while handling `"blue lotus"` coreference.',
            rationaleHi:
              'Anyāpoha (*PS V.1*) बिना Platonic जाति माने हर गैर-X के बहिष्कार से नामकरण और ’नीला कमल’ जैसे मेल को समझाता है।',
          },
          {
            id: 'u2_m1_p3',
            left: 'Kumārila’s Apoha Circularity Objection',
            right: 'Asks how non-cow can be excluded before positively knowing cow first',
            rationale:
              'Prompted later Buddhists to separate positive mental image (*pratibhāsa*) from negative reference.',
            rationaleHi:
              'Kumārila पूछते हैं कि बिना पहले गाय जाने गैर-गाय कैसे छँटेगी, जिसके जवाब में बाद के बौद्धों ने मानसिक छवि (*pratibhāsa*) जोड़ी।',
          },
          {
            id: 'u2_m1_p4',
            left: 'Müller-Lyer Ruler Persistence',
            right: 'Illusion survives conscious measurement supporting Fodorian visual modularity',
            rationale:
              'Demonstrates top-down conceptual knowledge fails to penetrate early spatial vision.',
            rationaleHi:
              'स्केल से नापने के बाद भी Müller-Lyer भ्रम का बने रहना साबित करता है कि शुरुआती दृष्टि ऊपरी विचारों से स्वतंत्र (**modular**) है।',
          },
          {
            id: 'u2_m1_p5',
            left: 'Amir & Firestone (2025) Critique',
            right: 'Debunks WEIRD carpentered-world exceptionalism via cross-cultural measurement audit',
            rationale:
              'Restores evolutionary perceptual universality against flawed historic field reports.',
            rationaleHi:
              'Amir & Firestone (2025) पुरानी स्टडीज़ की गलतियाँ दिखाकर साबित करते हैं कि यह भ्रम कोई केवल WEIRD सांस्कृतिक उपज नहीं है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Match: Ānandavardhana’s Dhvanyāloka & Pratyabhijñā',
        instruction:
          'Match each poetic or aesthetic category from *Dhvanyāloka* and Abhinavagupta’s *Locana* in List I with its exact semantic/cognitive role in List II.',
        instructionHi:
          'List I में दिए गए *Dhvanyāloka* और Abhinavagupta के *Locana* के सिद्धांतों को List II में उनकी सटीक भूमिका से मिलाइए।',
        columnAHeader: 'Aesthetic / Linguistic Term',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Abhidhā vs. Lakṣaṇā',
            right: 'Dictionary literal naming contrasted with referent transfer when literal sense breaks',
            rationale:
              'Needed to relocate `"village on the Ganges"` physically onto the riverbank before suggestion glows.',
            rationaleHi:
              'Abhidhā सीधा अर्थ देती है और Lakṣaṇā बाधा आने पर (’गंगा पर गाँव’) किनारे की ओर संकेत करती है, जिसके बाद व्यंजना चमकती है।',
          },
          {
            id: 'u3_m1_p2',
            left: 'Vyañjanā / Dhvani (Dhvanyāloka 1.1)',
            right: 'Suggestive verbal potency operating cleanly even when literal syntax holds intact',
            rationale:
              'Explains why `"The Sun has set"` evokes wildly different worlds for thief, monk, and lover.',
            rationaleHi:
              'Vyañjanā / Dhvani बिना किसी शाब्दिक बाधा के भी काम करती है, जैसे ’सूरज डूब गया’ अलग-अलग लोगों में अलग भाव जगाता है।',
          },
          {
            id: 'u3_m1_p3',
            left: 'Svaśabda-vācyatva Failure',
            right: 'Inability of flat dictionary emotion-labels like Grief to evoke lived Rasa',
            rationale:
              'Shows true *Rasa* (`Krauñca śoka → śloka`) requires indirect evocative *dhvani*.',
            rationaleHi:
              'सीधे ’शोक’ जैसे शब्द लिखने (*svaśabda-vācyatva*) से रस नहीं जगता, बल्कि क्रौंच वध जैसे व्यंग्य चित्रण से **Rasa** बनता है।',
          },
          {
            id: 'u3_m1_p4',
            left: 'Mahimabhaṭṭa vs. Abhinavagupta',
            right: 'Failed attempt reducing poetic suggestion to vyāpti-bound logical inference',
            rationale:
              'Poetic resonance has zero universal causal invariance and demands direct subjective relishing.',
            rationaleHi:
              'Mahimabhaṭṭa का व्यंजना को *anumāna* में घटाने का प्रयास इसलिए फेल होता है क्योंकि काव्य में तय *vyāpti* नहीं होती और रस अनुभव की चीज़ है।',
          },
          {
            id: 'u3_m1_p5',
            left: 'Sādhāraṇīkaraṇa & Brahmāsvāda-sahodara',
            right: 'Ego-free universalized aesthetic wonder echoing Pratyabhijñā non-dual awareness',
            rationale:
              'Turns ordinary emotion temporarily into non-dual *camatkāra* sibling to Brahman-bliss.',
            rationaleHi:
              'Sādhāraṇīkaraṇa निजी भय मिटाकर अस्थायी **camatkāra** देता है, जिसे Abhinavagupta *Brahmāsvāda-sahodara* कहते हैं।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4 Match: Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022)',
        instruction:
          'Match each finding or model from *Sablé-Meyer et al. (2022)* and Unit 4 synthesis in List I with its empirical meaning in List II.',
        instructionHi:
          'List I में दिए गए *Sablé-Meyer et al. (2022)* और Unit 4 के मॉडलों को List II में उनके प्रयोगात्मक अर्थ से मिलाइए।',
        columnAHeader: 'Cognitive Term / Model',
        columnBHeader: 'Empirical or Theoretical Finding',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Geometric Language of Thought (LoT)',
            right: 'Pre-verbal brain syntax encoding shapes via right angles, symmetry, and loops',
            rationale:
              'Explains why human spatial memory runs on recursive discrete rules beyond flat pixels.',
            rationaleHi:
              'Geometric LoT दिखाता है कि इंसान का दिमाग़ आकृतियों को कोरे pixels के बजाय समकोण, सममिति और loops के कोड में रखता है।',
          },
          {
            id: 'u4_m1_p2',
            left: 'Minimum Description Length (MDL)',
            right: 'Program brevity metric accurately predicting human oddball detection difficulty curve',
            rationale:
              'Squares collapse to short loops (`easy`) whereas irregular quadrilaterals require huge lists (`hard`).',
            rationaleHi:
              'MDL कोड की लंबाई बताती है कि छोटा कोड होने से square आसान और लंबा कोड होने से अनियमित चतुर्भुज कठिन क्यों लगते हैं।',
          },
          {
            id: 'u4_m1_p3',
            left: 'Standard Visual CNNs & Baboons',
            right: 'Track continuous pixel distances while missing the human symbolic regularity effect',
            rationale:
              'Reveals evolutionary divergence separating primate/CNN vision from human neuro-symbolic recursion.',
            rationaleHi:
              'सामान्य CNNs और baboons pixel दूरी तो पकड़ते हैं पर इंसानों जैसी प्रतीकात्मक नियमितता (*regularity effect*) नहीं दिखा पाते।',
          },
          {
            id: 'u4_m1_p4',
            left: 'Rural Himba Adult Performance',
            right: 'Matches French symbolic regularity curves without Western school geometry jargon',
            rationale:
              'Proves the geometric *LoT* isn’t mere memorized schoolroom Euclidean vocabulary.',
            rationaleHi:
              'स्कूली ज्यामिति के बिना भी ग्रामीण Himba लोगों का फ्रेंच जैसा प्रदर्शन साबित करता है कि geometric LoT एक भाषा-पूर्व दिमागी कोड है।',
          },
          {
            id: 'u4_m1_p5',
            left: 'Pāṇinian Lāghava ↔ Geometric MDL',
            right: 'Shared computational optimization compressing vast variety into short recursive laws',
            rationale:
              'Unifies ancient Indian formal grammar cleanly with contemporary neuro-symbolic cognition.',
            rationaleHi:
              'Pāṇini का संक्षिप्त नियम-सूत्र (*lāghava*) और geometric MDL दोनों कम से कम नियमों में अनंत विविधता समेटने के सिद्धांत पर चलते हैं।',
          },
        ],
      },
    ],

    // =========================================================================
    // 8 WRITTEN Q&As (4 SHORT · 2 MEDIUM · 2 LONG — SPANNING ALL 4 UNITS)
    // =========================================================================
      writtenQAs: [
      // --- UNIT 1 ---
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Bhartṛhari’s Sphoṭa theory** (*Vākyapadīya* Vol. I) and **John Brough’s (1953)** defense of how fleeting speech sounds manifest holistic linguistic meaning.',
        questionHi:
          '**Bhartṛhari के Sphoṭa सिद्धांत** (*Vākyapadīya* Vol. I) और **John Brough (1953)** के इस बचाव को समझाइए कि पल भर में मिटने वाली ध्वनियाँ समग्र भाषिक अर्थ कैसे प्रकट करती हैं।',
        keyTermsToInclude: [
          'Dhvani vs. Sphoṭa',
          'Vanishing-syllables problem',
          'Prākṛta- vs. Vaikṛta-dhvani',
          'Vākya-Sphoṭa / Pratibhā',
          'Paśyantī–Madhyamā–Vaikharī',
        ],
        answerOutline: [
          'State the physical acoustic puzzle: spoken syllables perish in time before the rest of a word or sentence sounds.',
          'Define **Sphoṭa** (`indivisible holistic meaning-sign`) manifested progressively by cumulative sound-traces (*dhvani*) into intuitive **Pratibhā** across **Paśyantī → Madhyamā → Vaikharī**.',
          'Summarize **John Brough’s (1953)** clarification splitting **Prākṛta-dhvani** (`core acoustic form`) from **Vaikṛta-dhvani** (`speaker accent/speed`), rescuing *Sphoṭa* as precursor to structuralist signs and sentence holism.',
        ],
        modelAnswer:
          'In *Vākyapadīya* Volume I, **Bhartṛhari** confronts a basic paradox of spoken communication: when someone says `"COW"` or a full sentence, the opening syllable `/c/` vanishes physically in air before `/o/` and `/w/` ever sound—so individual physical noises never co-exist at a single moment to form a composite meaning! Bhartṛhari’s solution (**Sphoṭa-vāda**) argues speech descends internally from holistic intuitive **Paśyantī** through mental syntax **Madhyamā** into audible **Vaikharī**, where transient vibrations (**dhvani**) deposit cumulative mental cues until one **timeless, indivisible semantic whole (*Sphoṭa*)** bursts forth inside intuitive awareness (**Pratibhā**)—just as rapid glances across brushstrokes abruptly reveal a unified portrait.\n\nDefending Bhartṛhari against Western charges of *"Sanskrit mysticism,"* **John Brough (*TPS* 1953)** shows *Sphoṭa* captures the **abstract invariant linguistic sign** underlying acoustic variability (`much like Saussure’s structural sign`). Brough underscores Bhartṛhari’s split between **Prākṛta-dhvani** (*essential acoustic patterns carrying phonological structure*) and **Vaikṛta-dhvani** (*incidental personal accent, pitch, and tempo*): two speakers with radically different accents manifest the identical **Sentence-Sphoṭa (`Vākya-sphoṭa`)** cleanly.',
        simpleAnswerHi:
          '*Vākyapadīya* Vol. I में **Bhartṛhari** यह पहेली रखते हैं कि जब हम कोई शब्द या वाक्य बोलते हैं तो पहला अक्षर दूसरे के आने से पहले ही हवा में गायब हो जाता है—इसलिए भौतिक ध्वनियाँ एक साथ जुड़कर अर्थ नहीं बना सकतीं। इसके हल में वे **Sphoṭa** (खासकर अखंड **Vākya-Sphoṭa**) का सिद्धांत देते हैं: हर मिटती हुई ध्वनि (*dhvani*) मन में पहले से स्थित अखंड अर्थ-इकाई को धीरे-धीरे स्पष्ट करती है और अंत में **Pratibhā** के रूप में पूरा अर्थ चमक उठता है। **John Brough (1953)** ने स्पष्ट किया कि Bhartṛhari की इस ध्वनि को Unit 3 के काव्यात्मक *Dhvani* से अलग समझना चाहिए, और दो स्तर बताए—**Prākṛta-dhvani** (मूल भाषिक ढाँचा जो *Sphoṭa* खोलता है) तथा **Vaikṛta-dhvani** (बोलने वाले की गति, पिच और लहजे का बाहरी अंतर)।',
        examinerNote:
          'Make sure to keep *Bhartṛhari’s acoustic `dhvani`* clearly separated from *Ānandavardhana’s Unit 3 aesthetic `Dhvani`*, and cite Brough’s *Prākṛta/Vaikṛta* contrast cleanly.',
        sourceAnchor: 'Bhartṛhari, Vākyapadīya Vol. I (Iyer 1965); John Brough, TPS 52 (1953)',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Examine how **Pāṇini’s *Aṣṭādhyāyī*** (`5.2.93` on *indriya* alongside *Śatapatha 6.1.1.2*) and **John Kadvany’s (2016)** computational analysis connect ancient Indian grammatical theory with modern **cognitive science and formal computation**.',
        questionHi:
          'जाँचिए कि **Pāṇini की *Aṣṭādhyāyī*** (`5.2.93` में *indriya* और *Śatapatha 6.1.1.2*) तथा **John Kadvany (2016)** का संगणनात्मक विश्लेषण प्राचीन भारतीय व्याकरण को आधुनिक **cognitive science और formal computation** से कैसे जोड़ते हैं।',
        keyTermsToInclude: [
          'Aṣṭādhyāyī 5.2.93',
          'Indra as Prāṇa/Self (Śatapatha 6.1.1.2)',
          'Anubandha / Lopa / Pratyāhāra',
          'Lāghava (Economy)',
          'Post systems & Chomsky’s unconscious knowledge',
        ],
        answerOutline: [
          'Unpack **Pāṇini 5.2.93**: fivefold etymological facets of *indriya* pointing to **Indra = inner conscious Self / Prāṇa** (`Śatapatha 6.1.1.2`), integrating grammar with cognitive philosophy.',
          'Present **Kadvany (2016)**: meta-markers (*it/anubandha*), zero-operators (*lopa*), set-abbreviations (*pratyāhāra*), and conflict-resolution precedence (`utsarga–apavāda`).',
          'Demonstrate strict equivalence with **Emil Post formal systems / Turing computation** and **Chomskyan unconscious rule-competence** (`lāghava` economy vs. dictionary storage).',
        ],
        modelAnswer:
          'Across DSE 4 Unit 1, **Pāṇini’s *Aṣṭādhyāyī*** (~5th–4th century BCE) emerges simultaneously as a rich source of **cognitive epistemology** and humanity’s earliest **formal computational grammar**.\n\n**1. Cognitive Anchoring in *Aṣṭādhyāyī 5.2.93*:** While casual readers mistake `indriya` (`sense-faculty`) as mythological folklore tied to thunder-god Indra, the syllabus explicitly pairs **5.2.93** (*"indriyam indraliṅgam indradṛṣṭam indrasṛṣṭam indrajuṣṭam indradattam iti vā"*) with **Śatapatha Brāhmaṇa 6.1.1.2**, clarifying that `"Indra"` signifies inner **radiant Prāṇa / Witnessing Consciousness (`Ātman`)**! Thus Pāṇini’s grammar embeds a subtle philosophical insight right inside lexical derivation: sense-organs (`jñāna / saṃjñāna` gateways) serve as **`indraliṅgam`**—observable cognitive **inferential marks proving an inner conscious Self** that perceives, directs, and uses them.\n\n**2. John Kadvany (2016) — Formal Computation & Unconscious Rules:** Why do logicians compare the 3,959 sūtras of the *Aṣṭādhyāyī* directly with modern computer science? **John Kadvany (2016)** identifies four exact structural breakthroughs matching **Emil Post’s rewrite systems** and **Alan Turing’s computation theory**:\n- **(a) Metalinguistic Markers (`it / anubandha`):** Silent dummy tags attached to roots purely to trigger or block algorithmic operations inside derivations—disappearing smoothly from final spoken output like compiler flags!\n- **(b) Zero-Morpheme Operators (`Lopa` — `"darśanam lopaḥ"`):** Explicit algorithmic empty symbols still carrying structural effects.\n- **(c) Set Compression (`Pratyāhāra` via Śivasūtras):** Symbolic variables (`e.g. aC = all vowels`) optimizing brevity (**lāghava**).\n- **(d) Exception Precedence (`Utsarga–Apavāda`):** Explicit formal conflict resolution across nested context-sensitive rules.\n\nPaired directly with Bhartṛhari’s innate **śabda-bhāvanā** and **Chomsky’s tacit linguistic competence** (*Rules and Representations*), Pāṇinian computation proves human natural-language mastery runs on abstract, recursive generative rules rather than rote behavioral mimicry.',
        simpleAnswerHi:
          'DSE 4 Unit 1 में **Pāṇini की *Aṣṭādhyāyī*** सिर्फ शब्दों की किताब नहीं बल्कि संज्ञानात्मक दर्शन और औपचारिक एल्गोरिदम का संगम है। पहले हिस्से में सूत्र **`5.2.93`** और **Śatapatha `6.1.1.2`** को साथ पढ़ने से पता चलता है कि *indriya* में *Indra* कोई पौराणिक देवता नहीं बल्कि अंदर का **Prāṇa / Ātman** है, और पाँचों इंद्रियाँ उसी चेतन आत्मन् के चिह्न (*indraliṅgam*), रचना और साधन हैं। दूसरे हिस्से में **John Kadvany (2016)** दिखाते हैं कि Pāṇini ने *it/anubandha* टैग, *lopa* (शून्य-विलोप), *pratyāhāra* और नियम टकराव सुलझाने वाले *utsarga–apavāda* क्रम से ठीक **Emil Post / Turing computation** और **Chomskyan** अवचेतन नियम-प्रणाली जैसा ढाँचा रचा था—जहाँ बोलने वाले का आशय (*vivakṣā*) केवल इनपुट के रूप में प्रवेश करता है।',
        examinerNote:
          'Reward sharp precision citing **all five `5.2.93` clauses** (`indraliṅga...`), unpacking **Śatapatha `6.1.1.2`** (`Indra = inner Prāṇa/Ātman`), and specifying **Kadvany’s exact Pāṇinian compiler mechanisms** (`it/anubandha, lopa, pratyāhāra`).',
        sourceAnchor: 'Pāṇini 5.2.93; Śatapatha 6.1.1.2; John Kadvany (2016)',
      },

      // --- UNIT 2 ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Dignāga’s Anyāpoha** theory (*Pramāṇasamuccaya* Ch. V) and **Amir & Firestone’s (2025)** audit of the **Müller-Lyer illusion**, noting how both separate **pre-conceptual perception** from **higher conceptual/cultural claims**.',
        questionHi:
          '**Dignāga के Anyāpoha** सिद्धांत (*Pramāṇasamuccaya* Ch. V) और **Müller-Lyer भ्रम** पर **Amir & Firestone (2025)** की समीक्षा को समझाइए, और बताइए कि दोनों **पूर्व-वैचारिक प्रत्यक्ष** को **ऊँचे वैचारिक/सांस्कृतिक दावों** से कैसे अलग रखते हैं।',
        keyTermsToInclude: [
          'Svalakṣaṇa vs. Sāmānya-lakṣaṇa',
          'Anyāpoha (exclusion of non-X)',
          'Śabda = Anumāna',
          'Müller-Lyer / WEIRD critique',
          'Cognitive impenetrability / Modularity',
        ],
        answerOutline: [
          'Contrast Dignāga’s **non-conceptual perception (`svalakṣaṇa`)** against **conceptual inference/language (`sāmānya-lakṣaṇa` via `Anyāpoha` excluding non-X)**.',
          'Summarize **Amir & Firestone (2025)**: debunking claims that Müller-Lyer is purely a Western WEIRD artifact (`by exposing classic field artifacts`) and confirming deep modular vision (`resisting ruler beliefs`).',
          'Draw the cross-unit bridge: both demonstrate an autonomous bottom-up perceptual reality distinct from conceptual/linguistic categories.',
        ],
        modelAnswer:
          'Unit 2 links **Buddhist exclusion-semantics (*Anyāpoha*)** directly with **cognitive visual modularity** across a shared boundary separating **raw perceptual intake** from **higher conceptualization**. In *Pramāṇasamuccaya* Ch. V (*Hayes 1988; Pind 2015*), **Dignāga** assigns momentary unique reality (**svalakṣaṇa**) strictly to silent non-conceptual perception (**pratyakṣa**), while demonstrating that **words and concepts operate inside inference (`śabda = anumāna`)** over general constructs (**sāmānya-lakṣaṇa**): the word `"cow"` works *not* by touching Platonic `"cowness"`, but via **Anyāpoha**—excluding everything that is **non-cow** (`drawing negative fences enabling coreference like "blue lotus"`).\n\nModern vision science mirrors this autonomy of early perception in **Dorsa Amir & Chaz Firestone (2025)**. Auditing cross-cultural studies that once claimed non-Western non-carpentered groups (`"non-WEIRD"`) miss the famous **Müller-Lyer line-arrow illusion**, Amir & Firestone expose severe historic sample/instruction flaws and confirm **universal cross-cultural susceptibility** (`persisting stubbornly even after measuring both equal lines with a ruler!`). Both **Dignāga** and **Fodor/Firestone** show raw perception runs natively beneath arbitrary conceptual beliefs and linguistic stereotypes.',
        simpleAnswerHi:
          '**Dignāga** (*Pramāṇasamuccaya* V) ज्ञान की दो सीमाएँ खींचते हैं: इंद्रिय प्रत्यक्ष (*pratyakṣa*) बिना किसी शब्द या कल्पना के केवल अनूठे क्षणिक सत्य (**svalakṣaṇa**) को छूता है, जबकि भाषा (**Śabda**) सामान्य मानसिक गढ़ंत (**sāmānya-lakṣaṇa**) पर चलने वाला **Anumāna** है जो किसी Platonic जाति के बजाय **गैर-X के बहिष्कार (*Anyāpoha*)** से अर्थ बताता है। दूसरी तरफ **Amir & Firestone (2025)** दिखाते हैं कि पुरानी स्टडीज़ की गलतियाँ सुधारने पर *Müller-Lyer* भ्रम कोई केवल पश्चिमी WEIRD संस्कृति की उपज नहीं निकलता, और स्केल से नापकर जान लेने के बाद भी आँख को भ्रम दिखता रहता है (**visual modularity**)। इस तरह भारतीय बौद्ध दर्शन और आधुनिक संज्ञानात्मक विज्ञान दोनों यह साबित करते हैं कि कच्चा संवेदी अनुभव ऊँचे शब्दों और संस्कृति से स्वतंत्र एक बुनियादी परत पर काम करता है।',
        examinerNote:
          'Ensure **PS V (`Śabda = Anumāna` via `Anyāpoha`)** and **Amir & Firestone’s 2025 refutation of the "WEIRD illusion myth"** appear crisply alongside their modularity link.',
        sourceAnchor: 'Dignāga PS V (Hayes 1988 / Pind 2015); Amir & Firestone (2025)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically examine **Unit 2 (*Perception and Cognition*)** by uniting **Dignāga’s *Pramāṇasamuccaya* Ch. V (*Anyāpoha* — Hayes 1988; Pind 2015)** with **Amir & Firestone’s (2025)** defense of **Müller-Lyer visual modularity (`Fodor 1983`)**—evaluating **Kumārila Bhaṭṭa’s** objection to exclusion-semantics alongside the cultural-vs.-evolved perception debate.',
        questionHi:
          '**Dignāga के *Pramāṇasamuccaya* Ch. V (*Anyāpoha* — Hayes 1988; Pind 2015)** और **Amir & Firestone (2025)** के **Müller-Lyer visual modularity (`Fodor 1983`)** के बचाव को जोड़कर **Unit 2 (*Perception and Cognition*)** की आलोचनात्मक समीक्षा कीजिए—जिसमें **Kumārila Bhaṭṭa** की आपत्ति और सांस्कृतिक-बनाम-विकसित प्रत्यक्ष बहस शामिल हो।',
        keyTermsToInclude: [
          'Pratyakṣa (Svalakṣaṇa) vs. Anumāna (Sāmānya-lakṣaṇa)',
          'Anyāpoha & Sāmānādhikaraṇya ("blue lotus")',
          'Śiṃśapā / Tree asymmetric entailment',
          'Kumārila’s double-negation circularity charge',
          'Müller-Lyer illusion & Fodorian cognitive impenetrability',
          'Amir & Firestone (2025) WEIRD methodology critique',
        ],
        answerOutline: [
          '**Introduction**: Unit 2’s core architectural boundary separating *raw bottom-up perceptual contact* from *mediated conceptual classification*.',
          '**Part 1 — Dignāga’s Nominalist Semantics (*Pramāṇasamuccaya V*)**: Unpack strict epistemology (*svalakṣaṇa* without concepts vs. *śabda* classified inside **Anumāna** via **Anyāpoha**), plus **sāmānādhikaraṇya (`blue lotus`)** and **Śiṃśapā–Tree exclusion inclusion** (`Non-Tree ⊂ Non-Śiṃśapā`).',
          '**Part 2 — Kumārila’s Critique & Buddhist Counter-Reply**: Analyze Mīmāṃsā’s vicious-circle attack (*"how can you recognize non-cow without first knowing real Cow-universal `gotva`?"*) alongside later Dharmakīrti–Śāntarakṣita pragmatic stabilization.',
          '**Part 3 — Amir & Firestone (2025) & Visual Modularity**: Audit classic cross-cultural claims (*Segall/Henrich "WEIRD carpentered world"*), showing how fixing methodological noise confirms universal **cognitive impenetrability** (`knowing lines equal with a ruler fails to break the visual arrow illusion`).',
          '**Synthesis & Critical Appraisal**: Both Indian Buddhist epistemology and modern modular vision defend an **insulated, non-conceptual sensory tier** operating reliably underneath conceptual labels.',
        ],
        modelAnswer:
          '**1. Guarding the Perception–Concept Border:** Across both classical Indian *pramāṇa*-theory and twenty-first-century cognitive science, one puzzle dominates theories of mind: **where does direct passive sensory intake end, and where do active conceptual, linguistic, and cultural categories begin?** DU DSE 4 Unit 2 bridges two monumental explorations of this exact divide: **Dignāga’s *Pramāṇasamuccaya* Chapter V (*Anyāpoha-pariccheda*, analyzed via Richard Hayes 1988 and Ole Pind 2015)** and **Dorsa Amir & Chaz Firestone’s (2025)** empirical-philosophical critique of the **Müller-Lyer visual illusion** (`anchored against Jerry Fodor’s Visual Modularity`).\n\n**2. Dignāga’s Epistemological Dualism & *Anyāpoha* Semantics:** Dignāga launches Chapter V by redrawing Indian philosophy’s epistemological map dramatically: contrary to Nyāya and Mīmāṃsā (`who grant independent pramāṇa status to Śabda`), **`PS V.1` collapses verbal meaning squarely inside Inference (*Anumāna*)**! Direct perception (**pratyakṣa**) encounters strictly fleeting, unique, un-verbalizable real particulars (**svalakṣaṇa**) devoid of all conceptual constructs (*kalpanāpoḍha*). The instant a speaker utters a general term (`"cow"`, `"blue"`, `"lotus"`), perception ends and inferential abstraction (**sāmānya-lakṣaṇa**) begins.\n\nYet how do shared general words succeed practically *if* no eternal Platonic Real Universal (`gotva` — "cowness") exists inside nature? Dignāga invents **Anyāpoha ("Exclusion of the Other")**: a word like `"cow"` signifies *solely by drawing a negative fence excluding everything non-cow*! Astonishingly, pure exclusion resolves classic grammatical puzzles effortlessly:\n- **Coreference (`Sāmānādhikaraṇya`) in *"Blue Lotus"*:** Instead of packing two incompatible concrete universals onto one stem, `"blue"` filters out `non-blue` things and `"lotus"` filters out `non-lotus` things—allowing both negative exclusions to intersect seamlessly on one singular object!\n- **Taxonomic Inclusion (`Śiṃśapā` / Tree):** Since `Śiṃśapā ⊂ Tree`, flipping complements reverses set-inclusion cleanly (`Non-Tree ⊂ Non-Śiṃśapā`): disqualifying every *non-Śiṃśapā* automatically rules out every *non-tree* without postulating nested realist *jāti* layers!\n\n**3. Kumārila Bhaṭṭa’s Dialectical Challenge:** Realist Mīmāṃsā philosopher **Kumārila Bhaṭṭa** strikes incisively at Dignāga’s negative austerity: *(i) Circularity (`Anyonyāśraya`):* To isolate `"non-cow"`, don’t minds already need an internal positive grasp of `"cow"` first? *(ii) Infinite Regress / Vacuity:* Pure double negation yields zero definite phenomenal referent unless anchored in shared causal attributes! Subsequent Buddhist thinkers (*Dharmakīrti, Śāntarakṣita, Ratnakīrti*) rescued *Apoha* decisively—distinguishing **objective causal efficacy (`arthakriyā` of similar-effect particulars)** from **conceptual projection (`adhyavasāya`)** so words coordinate pragmatic human action *without* metaphysical Platonic substances.\n\n**4. Amir & Firestone (2025): Defending Visual Modularity Against "WEIRD" Relativism:** While Dignāga isolates unconceptualized *svalakṣaṇa* analytically, contemporary vision science tests whether early visual perception truly stays insulated from higher cultural/linguistic beliefs (**Fodorian cognitive impenetrability**). For decades, textbook psychology (`Segall et al. 1966; Henrich 2010`) touted the **Müller-Lyer illusion** (`two identical shafts tipped with inward vs. outward arrowheads`) as flagship proof that human perception itself is rewritten by culture—claiming non-Western populations unexposed to **"WEIRD carpentered rectangular rooms"** experience virtually zero illusion! In 2025, **Dorsa Amir and Chaz Firestone** dismantled that textbook cliché by auditing original archival testing protocols, revealing noisy small samples, poor instructions, and translation artifacts—demonstrating across clean evidence (`paired with non-human macaque/bird susceptibilities!`) that evolved **early visual processing exhibits remarkable universal invariance** (`persisting visually even after explicit rational knowledge with a physical ruler confirms both shafts equal cleanly!`).\n\n**5. Critical Synthesis Across Traditions:** Putting Dignāga alongside Amir & Firestone exposes a subtle philosophical harmony—with one revealing tension: **both confirm an encapsulated bottom-up perceptual layer insulated cleanly from explicit propositional concepts (`vikalpa` / ruler beliefs)**. Yet where Dignāga insists raw *svalakṣaṇa* stays utterly free of *all* structural computation prior to concept-construction, modern vision science shows early perception *already performs fast, sub-personal geometric computations* (`inaccessible to conscious verbal interference`), setting the ideal stage for Unit 4’s symbolic neurobiology (`Sablé-Meyer et al. 2022`).',
        simpleAnswerHi:
          'Unit 2 इस मूल प्रश्न को परखता है कि सीधा संवेदी अनुभव कहाँ खत्म होता है और भाषा व संस्कृति की बुनाई कहाँ से शुरू होती है। पहले भाग में **Dignāga** *PS V.1* में भाषा को **Anumāna** मानकर बिना किसी वास्तविक *jāti* के **Anyāpoha** (’गैर-X का बहिष्कार’) से ’नीला कमल’ (*sāmānādhikaraṇya*) और ’शीशम ⊂ पेड़’ (`Non-Tree ⊂ Non-Śiṃśapā`) जैसे तार्किक संबंध सुलझाते हैं। इस पर **Kumārila** **circularity** का आरोप लगाते हैं कि बिना पहले गाय जाने गैर-गाय कैसे बाहर होगी—जिसका जवाब बाद के बौद्ध **pratibhāsa** (सकारात्मक मानसिक छवि) और संदर्भ-बहिष्कार को अलग करके देते हैं। दूसरे भाग में **Amir & Firestone (2025)** पुराने WEIRD दावों की प्रयोगात्मक कमियाँ उजागर करके **Fodorian visual modularity** व **cognitive impenetrability** को मजबूत करते हैं। दोनों मिलकर दिखाते हैं कि कच्चा प्रत्यक्ष अपने नियमों से सुरक्षित रहता है, भले ही ऊँचे स्तर पर भाषा और संस्कृति थोड़ी भूमिका निभाएँ।',
        examinerNote:
          'Top 20-mark essays cover **PS V.1 (`Śabda = Anumāna`)**, **blue-lotus & Śiṃśapā exclusion math**, **Kumārila’s circularity challenge**, and **Amir & Firestone’s 2025 refutation of WEIRD Müller-Lyer relativism** anchored in Fodorian encapsulation.',
        sourceAnchor: 'Dignāga PS V (Hayes 1988; Pind 2015); Kumārila critique; Amir & Firestone (2025); Fodor (1983)',
      },

      // --- UNIT 3 ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish **Abhidhā**, **Lakṣaṇā**, and **Vyañjanā (*Dhvani*)** in Ānandavardhana’s *Dhvanyāloka*, illustrating why **Rasa** can never be conveyed purely by dictionary emotion-names.',
        questionHi:
          'Ānandavardhana के *Dhvanyāloka* में **Abhidhā**, **Lakṣaṇā**, और **Vyañjanā (*Dhvani*)** का अंतर स्पष्ट कीजिए, और उदाहरण से बताइए कि **Rasa** केवल भावनाओं के शब्दकोशीय नाम लिखकर क्यों नहीं पहुँचाया जा सकता।',
        keyTermsToInclude: [
          'Abhidhā (literal)',
          'Lakṣaṇā (metaphorical transfer)',
          'Vyañjanā / Dhvani (suggestion)',
          'Gaṅgāyāṃ ghoṣaḥ / Sun has set',
          'Svaśabda-vācyatva failure / Rasa',
        ],
        answerOutline: [
          'Define **Abhidhā** (`fixed dictionary literal sense`) and **Lakṣaṇā** (`shift triggered strictly by literal impossibility: "village on the Ganges"` → riverbank).',
          'Define **Vyañjanā / Dhvani** (`suggestion radiating even without literal blockage`, e.g., *"The Sun has set"* or coolness/sanctity over the riverbank).',
          'Explain why naming `"grief"` directly (*svaśabda-vācyatva*) leaves readers unmoved—whereas **Rasa-dhvani** transforms situations (`Krauñca śoka → śloka`) into universalized aesthetic bliss.',
        ],
        modelAnswer:
          'In *Dhvanyāloka*, **Ānandavardhana** classifies semantic potency across **three irreconcilable stages**:\n1. **Abhidhā (Literal):** Direct conventional reference (*"The Sun has set"* = solar horizon at dusk).\n2. **Lakṣaṇā (Metaphor/Indication):** Operates **strictly when literal sense fails (`mukhyārtha-bādha`)**—e.g., `"A village on the Ganges"` shifts `"Ganges"` to `"riverbank"` so physical huts stand cleanly without floating inside water.\n3. **Vyañjanā / Dhvani (Poetic Suggestion):** Awakens unspoken resonance *beyond* both dictionary truth and referent-shift—radiating *"coolness & sanctity"* in the Ganges metaphor (`long after *lakṣaṇā* settled "bank"!`) or triggering diametrically opposing intents (`theft vs. prayer vs. romance`) from `"The Sun has set"` with zero literal contradiction!\n\nCrucially, **Rasa** (*aesthetic savoring*) shines exclusively via **Dhvani**: calling someone `"heartbroken"` literally (*svaśabda-vācyatva*) states dry psychology cleanly yet feels emotionally dead, whereas evoking the weeping *krauñca* bird (`Dhvanyāloka 1.5`) turns personal sorrow (**śoka**) into universalized aesthetic wonder (**Karuṇa Rasa / śloka**).',
        simpleAnswerHi:
          '*Dhvanyāloka* में **Ānandavardhana** शब्द की तीन शक्तियाँ अलग करते हैं: **Abhidhā** वह सीधा शब्दार्थ है जो हर कोई जानता है (’सूरज डूब गया’ = शाम हो गई), और **Lakṣaṇā** तभी चलती है जब सीधा अर्थ असंभव हो जाए (*mukhyārtha-bādha*, जैसे ’गंगा पर गाँव’ से मतलब ’गंगा का किनारा’)। इसके विपरीत **Vyañjanā / Dhvani** बिना किसी शाब्दिक बाधा के भी गहरे संकेत, अलंकार या रस को जगाती है (’गंगा की पवित्रता’ या शाम के समय चोर-साधु-प्रेमी के अलग भाव)। इसी कारण सिर्फ ’शोक’ या ’प्रेम’ जैसे सीधे शब्द (**svaśabda-vācyatva**) लिखने से **Rasa** नहीं उठता—बल्कि क्रौंच पक्षी के वियोग जैसे जीवंत चित्रण से व्यक्तिगत दुख भी सार्वभौम **Karuṇa Rasa** के आनंद में ढल जाता है।',
        examinerNote:
          'Must keep **Lakṣaṇā (`literal-block repair`)** sharply distinct from **Vyañjanā (`expressive resonance`)**.',
        sourceAnchor: 'Ānandavardhana, Dhvanyāloka (Uddyota I)',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze how **Ānandavardhana’s *Dhvanyāloka*** and **Abhinavagupta’s *Locana*** (*Pratyabhijñā* bridge) defeat attempts to collapse *Dhvani* into logical inference (*Anumāna*), illuminating why aesthetic **Rasa** acts as **"twin-brother to Brahman-bliss" (*Brahmāsvāda-sahodara*)**.',
        questionHi:
          'विश्लेषण कीजिए कि **Ānandavardhana का *Dhvanyāloka*** और **Abhinavagupta का *Locana*** (*Pratyabhijñā* सेतु) *Dhvani* को तर्कसंगत अनुमान (*Anumāna*) में घटाने के प्रयासों को कैसे हराते हैं, और काव्यात्मक **Rasa** **’ब्रह्मानंद का सगा भाई’ (*Brahmāsvāda-sahodara*)** कैसे बनता है।',
        keyTermsToInclude: [
          'Mahimabhaṭṭa (Anumiti challenge)',
          'Vyāpti invariance failure',
          'Vighnāpasāraṇa (ego obstacles removed)',
          'Sādhāraṇīkaraṇa (universalization)',
          'Camatkāra / Pratyabhijñā Vimarśa',
          'Brahmāsvāda-sahodara & Śānta-rasa',
        ],
        answerOutline: [
          'Present **Mahimabhaṭṭa’s *Anumāna* challenge**: asserting suggested meanings (`cool riverbanks` / poetic emotion) reduce cleanly to logical deduction.',
          'Refute via **lack of fixed *vyāpti*** (`context shifts suggestion infinitely without universal causal rules`) and **first-person relishing (`carvaṇā`)** (`deducing "Actor Rāma is sad" ≠ experiencing Karuṇa Rasa!`).',
          'Develop Abhinavagupta’s **Pratyabhijñā synthesis**: *sādhāraṇīkaraṇa* strips selfish threats (`vighnas`), evoking **camatkāra** (`dynamic Vimarśa self-recognition`) crowned by **Śānta-rasa**.',
          'Clarify exact boundary: **Brahmāsvāda-sahodara** (`temporary sibling-bliss`), NOT permanent liberating *Mokṣa*.',
        ],
        modelAnswer:
          'To defend **Dhvani** against hardline Nyāya–Mīmāṃsā logicians led by **Mahimabhaṭṭa (*Vyaktiviveka*)**, **Ānandavardhana** and his brilliant Kashmiri commentator **Abhinavagupta (*Locana*)** weave philosophy of language seamlessly into **Kaśmīra Śaiva *Pratyabhijñā*** (*Recognition Philosophy*).\n\n**1. Why Poetic *Dhvani* Defies Syllogistic Reduction (*Anumāna*):** Logicians argued implied meanings (`"sacred coolness" on the Ganges`) work simply through silent syllogisms (*Anumāna*). Abhinavagupta exposes two decisive cracks inside that reduction: **(i)** Valid *anumāna* demands an invariable causal/logical rule (**vyāpti** — *"wherever smoke sits, fire holds"*); yet poetic utterances (`"The Sun has set"`) suggest infinitely variable, opposite resonances across listener intentions without any invariant rule! **(ii)** Logical deduction produces **cold third-person belief** (*"That actor depicts pain"*), whereas art generates **direct non-inferential savoring (*Rasa-carvaṇā*)** inside the heart of the attuned reader (**Sahṛdaya**).\n\n**2. *Sādhāraṇīkaraṇa* & The *Pratyabhijñā* Bridge:** Why does watching dramatic horror or tragic loss (`Karuṇa / Bhayānaka`) yield sheer bliss instead of fleeing the theatre in panic? Through **sādhāraṇīkaraṇa (universalization)**, aesthetic suggestion suspends seven practical ego-obstacles (**vighnas**: personal fear `"Am I hurt?"`, private greed, narrow spacetime boundaries!). With personal selfishness suspended, consciousness doesn’t fall asleep into blank darkness—it vibrates cleanly in pure creative self-awareness (**Vimarśa / *Camatkāra* wonder**), mirroring **Pratyabhijñā’s** insight that finite world-experience literally shimmers as dynamic **Cit / Śakti**! Crowned in *Uddyota IV* by **Śānta-Rasa** (*peaceful equanimity*), Abhinavagupta honors aesthetic **Rasa** carefully as **Brahmāsvāda-sahodara**—the living worldly *"twin-brother"* of *Brahman*-realization (`dissolving ego temporarily into wonder, yet stepping respectfully short of claiming a two-hour poem grants permanent irreversible Mokṣa!`).',
        simpleAnswerHi:
          'जब **Mahimabhaṭṭa** (*Vyaktiviveka*) तर्क देते हैं कि कविता के सारे व्यंग्यार्थ सिर्फ **Anumāna** (अनुमान) हैं, तो **Ānandavardhana** और **Abhinavagupta (*Locana*)** दो बड़े कारणों से इसे खारिज करते हैं: पहला, अनुमान के लिए पक्की **vyāpti** (’जहाँ धुआँ वहाँ आग’) चाहिए, जबकि ’सूरज डूब गया’ जैसी पंक्तियों का अर्थ श्रोता और प्रसंग के अनुसार अनंत रूप बदलता है; दूसरा, **Rasa** कोई ठंडा तार्किक निष्कर्ष नहीं बल्कि सीधे चखे जाने वाला अनुभव (*carvaṇā*) है। Abhinavagupta इसे काश्मीर शैव **Pratyabhijñā** से जोड़कर दिखाते हैं कि कला के **sādhāraṇīkaraṇa** से निजी स्वार्थ व भय (*vighnas*) हट जाते हैं और पाठक को **camatkāra (*Vimarśa*)** मिलता है—जो स्थायी *Mokṣa* तो नहीं पर अस्थायी रूप से ब्रह्मानंद का सगा भाई (**Brahmāsvāda-sahodara**) ज़रूर है।',
        examinerNote:
          'Ensure crystal clarity on *why* **vyāpti** fails poetic contexts (`The Sun has set`) and preserve the exact nuance of **`Brahmāsvāda-sahodara` (`sibling`, NOT irreversible *Mokṣa*)**.',
        sourceAnchor: 'Ānandavardhana, Dhvanyāloka I–IV; Abhinavagupta’s Locana (Ingalls 1990)',
      },

      // --- UNIT 4 ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Summarize the experimental design and central findings of **Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022)** (*Cognitive Psychology* 139) regarding the **Geometric Language of Thought (`LoT`)**.',
        questionHi:
          '**Geometric Language of Thought (`LoT`)** पर **Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022)** (*Cognitive Psychology* 139) के प्रयोगात्मक ढाँचे और मुख्य निष्कर्षों का सारांश लिखिए।',
        keyTermsToInclude: [
          'Oddball / intruder detection',
          'Geometric Regularity Effect',
          'Minimum Description Length (MDL)',
          'Symmetry, right angles, loops (DSL)',
          'CNNs & Baboons vs. French/Himba humans',
        ],
        answerOutline: [
          'Describe the behavioral **11-quadrilateral oddball task** (`from regular squares to irregular blobs`).',
          'Explain the **symbolic Domain-Specific Language (`DSL`) + Minimum Description Length (`MDL`)** hypothesis (`shorter loop programs = stronger perceptual stability`).',
          'Contrast empirical scores: **French adults + rural non-literate Himba adults** obey crisp **symbolic `MDL` curves**, whereas **Baboons** and standard deep **CNNs** fail dramatically on geometric regularity.',
        ],
        modelAnswer:
          'In *"A Language of Thought for the Mental Representation of Geometric Shapes"* (*Cognitive Psychology*, 2022), **Sablé-Meyer, Ellis, Tenenbaum, and Dehaene** test how human minds compress geometric reality using a 6-panel visual **"odd-one-out" intruder task** spanning 11 quadrilateral types ordered smoothly from **regular Squares** down to wholly **irregular arbitrary shapes**.\n\nProposing an explicit discrete **Domain-Specific Language (`Geometric LoT`)** built from spatial primitives (`equal lengths, parallelism, 90° right angles, reflection symmetries, recursive repetition loops`), the researchers compute each shape’s **Minimum Description Length (`MDL`)**—measuring how concise the mental "draw-program" for that shape is (`a square collapses into an ultra-short loop!`).\n\nTwo remarkable empirical findings emerged: **(1) Strong Universal Regularity Effect in Humans:** Both educated French participants *and* rural non-schooled **Himba** adults (plus preschoolers) exhibited virtually identical sharp `MDL`-driven error curves—proving this symbolic syntax runs **pre-verbally**, independent of Euclidean school terms! **(2) Human Uniqueness Over Macaques & Deep CNNs:** Crucially, neither **baboons** nor standard visual **Convolutional Neural Networks (`CNNs`)** matched human performance on squares vs. rectangles, proving human visual shape representation layers **recursive compositional symbols (`LoT`)** directly over sensory pixels.',
        simpleAnswerHi:
          '**Sablé-Meyer et al. (2022)** ने फ्रेंच वयस्कों, बच्चों, ग्रामीण गैर-साक्षर **Himba** वयस्कों, बंदरों (**baboons**), और **CNNs** पर 11 तरह के चतुर्भुजों (नियमित **square** से लेकर टेढ़े-मेढ़े **irregular** आकारों तक) का 6-पैनल ’odd-one-out’ परीक्षण किया। उनकी परिकल्पना थी कि इंसान आकृतियों को समकोण, सममिति, समांतरता और loops वाले एक प्रतीकात्मक **Domain-Specific Language (`DSL`)** में रखता है, जहाँ सटीकता प्रोग्राम की लंबाई (**Minimum Description Length / MDL**) से तय होती है। नतीजों में साफ दिखा कि फ्रेंच और Himba दोनों लोगों ने बिना किसी स्कूली ज्यामिति शब्द के ठीक एक जैसा **MDL** पैटर्न दिखाया (*square सबसे आसान, irregular सबसे कठिन*), जबकि baboons और pixel-आधारित **CNNs** इस प्रतीकात्मक नियम को पकड़ने में पूरी तरह नाकाम रहे।',
        examinerNote:
          'Include *both* control comparisons (`Himba adults proving pre-verbal universality` AND `Baboons + CNNs missing symbolic MDL loops`).',
        sourceAnchor: 'Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022), Cognitive Psychology 139:101527',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Construct an overarching synthesis of **DU DSE 4**, putting **classical Indian theories of formal grammar (`Pāṇini / Kadvany`), holistic speech (`Bhartṛhari / Brough`), negative concepts (`Dignāga`), and poetic suggestion (`Ānandavardhana`)** into rigorous dialogue with **contemporary cognitive neurobiology (`Amir & Firestone 2025` & `Sablé-Meyer et al. 2022`)**.',
        questionHi:
          '**DU DSE 4** का एक समग्र संश्लेषण तैयार कीजिए, जिसमें **शास्त्रीय भारतीय व्याकरण (`Pāṇini / Kadvany`), समग्र वाणी (`Bhartṛhari / Brough`), निषेध-अर्थ (`Dignāga`), और काव्य-व्यंजना (`Ānandavardhana`)** का संवाद **आधुनिक संज्ञानात्मक तंत्रिका-विज्ञान (`Amir & Firestone 2025` व `Sablé-Meyer et al. 2022`)** के साथ किया जाए।',
        keyTermsToInclude: [
          'Lāghava ↔ Minimum Description Length (MDL)',
          'Pre-conceptual vs. Symbolic (Svalakṣaṇa ↔ LoT)',
          'Visual Modularity (Müller-Lyer 2025)',
          'Anyāpoha & Conceptual Semantics',
          'Vākya-Sphoṭa & Dhvani / Pratyabhijñā',
          'Neuro-symbolic vs. Pure Connectionism',
        ],
        answerOutline: [
          'Introduction: DSE 4’s pioneering cross-cultural project—treating Sanskrit *śāstra* as living analytical partners to cognitive neurobiology rather than archaic trivia.',
          '**Dimension 1 (*Formal Recursive Compression*)**: Comparing **Pāṇinian *lāghava*** (`it/anubandha, lopa, recursion` — Kadvany 2016) directly with **Sablé-Meyer et al.’s (2022) `Geometric LoT / MDL`** (*outperforming pure CNNs and baboons via discrete symbolic combinatorics*!).',
          '**Dimension 2 (*Architecture of Perception vs. Concepts*)**: Linking **Dignāga’s `Svalakṣaṇa` (non-conceptual intake) vs. `Sāmānya-lakṣaṇa` (`Anyāpoha` differential abstraction)** to **Amir & Firestone (2025)** (`defending evolved modular perceptual encapsulation against WEIRD cultural relativism`).',
          '**Dimension 3 (*Holistic Meaning & Expressive Frontier*)**: Where pure symbolic loops fall short of lived emotion and sentence unity (**Bhartṛhari’s `Sphoṭa / Pratibhā`** + **Ānandavardhana’s `Rasa-Dhvani` / Abhinavagupta’s `Pratyabhijñā`**)—guarding AI/neurobiology against sterile algorithmic reductionism.',
          'Critical Verdict: A balanced multi-layered blueprint uniting **modular perception, neuro-symbolic compression, and experiential resonance**.',
        ],
        modelAnswer:
          '**1. Reimagining Classical Indian Philosophy Through Cognitive Science:** For nearly a century, Eurocentric academic divisions compartmentalized Indian treatises inside purely religious or philological museums. **DU DSE 4 (*Topics in Indian Philosophy: Contemporary Reflections*)** dissolves that false wall—demonstrating that **Pāṇini, Bhartṛhari, Dignāga, and Ānandavardhana** constructed foundational analytical architectures directly relevant to **modern neuro-symbolic cognitive science, visual modularity (`Amir & Firestone 2025`), and formal Language of Thought (`Sablé-Meyer et al. 2022`)**.\n\n**2. Axis I — Recursive Formal Compression: Pāṇini (`Kadvany 2016`) Meets Dehaene’s Geometric `LoT` (`2022`):** At the core of human cognition lies **infinite productivity from finite means**. In Unit 1, **John Kadvany (2016)** proves Pāṇini’s *Aṣṭādhyāyī* achieved modern **Post/Turing computational rigor** through meta-tags (*anubandha*), zero-operators (*lopa*), set-compression (*pratyāhāra*), and rule-precedence (`utsarga–apavāda`)—all animated by extreme formal economy (**lāghava**). Astonishingly, in Unit 4, **Sablé-Meyer, Ellis, Tenenbaum & Dehaene (2022)** uncover the **exact same algorithmic principle operating inside pre-verbal human visual cortex**! Testing French adults, non-literate **Himba** pastoralists, preschoolers, baboons, and deep **CNNs** on geometric oddballs, they show human error tracks **Minimum Description Length (`MDL`)** of a recursive **Geometric Language of Thought (`LoT`)** (`looping right angles, parallelisms, symmetries`). Where baboons and pixel-driven CNNs falter blindly on squares, human brains effortlessly implement **`lāghava`-like symbolic compression**, validating a genuinely **neuro-symbolic** mind architecture beyond pure distributed pixel networks!\n\n**3. Axis II — Perception vs. Concept: Dignāga (`PS V`) & Visual Encapsulation (`Amir & Firestone 2025`):** Both traditions also converge sharply on **drawing disciplined borders between raw perception and cultural/conceptual thought**. In Unit 2, **Dignāga** guards silent non-conceptual contact with unique particulars (**svalakṣaṇa**) fiercely apart from general linguistic concepts (**sāmānya-lakṣaṇa**)—proving general words (`"cow"`, `"Śiṃśapā"`) signify **not** via mystical Platonic forms (`gotva`), but via **inferential differential boundaries (`Anyāpoha`: excluding `non-X`)**! Simultaneously, **Amir & Firestone (2025)** refute careless "cultural relativist" claims that low-level illusions like **Müller-Lyer** are merely arbitrary Western *carpentered-world ("WEIRD") byproducts*—exposing historic experimental errors to confirm **evolved modular visual mechanisms (`Fodor 1983`)** operating uniformly beneath explicit beliefs and educational labels (`even Himba & Westerners diverge cleanly from baboons via LoT while sharing modular optical illusions!`)\n\n**4. Axis III — Beyond Flat Pixels & Dead Loops: Bhartṛhari’s `Sphoṭa` and Ānandavardhana’s `Dhvani`:** Yet stopping at computational `LoT` compression alone leaves out **what makes human thought conscious, unified, and emotionally resonant!** Here Units 1 and 3 deliver crucial warnings to contemporary computationalism:\n- **Sentence Holism (`Bhartṛhari / John Brough 1953`):** Just as sequential acoustic fragments (`/c/-/o/-/w/`) never sum meaning without holistic **Sentence-Sphoṭa** grounded in innate **Pratibhā**, discrete formal rules depend on coherent unified conscious comprehension.\n- **Affective Resonance (`Ānandavardhana & Abhinavagupta’s Pratyabhijñā`):** Literal coding (*Abhidhā*) or logical inference (`Mahimabhaṭṭa’s Anumāna`) can *never* substitute for **Vyañjanā / Rasa-Dhvani**! Telling someone `"Grief occurred"` carries zero expressive truth; **Dhvani** rearranges ordinary signs to suspend ego-obstacles (`vighnas`), liberating personal pain (`śoka` at the shot *krauñca*) into universalized luminous **wonder (`camatkāra` / *Brahmāsvāda-sahodara*)**.\n\n**5. Critical Synthesis & Open Frontiers:** Critics rightly guard both traditions against over-reach: philologists warn *against* treating 5th-century *Vākyapadīya* literally as fMRI neurology, while connectionists keep pushing transformer models to learn symmetry without hand-coded symbols. Yet reading **Unit 1 through Unit 4** cleanly demonstrates why **modern cognitive science needs classical Indian philosophy—not for romantic nostalgia, but for structural blueprints uniting (i) encapsulated perception (`Amir/Firestone, Dignāga`), (ii) recursive formal economy (`Pāṇini, Dehaene MDL`), and (iii) holistic semantic–emotional freedom (`Bhartṛhari Sphoṭa, Ānandavardhana Dhvani`)** inside one non-reductive account of the human mind.',
        simpleAnswerHi:
          'DU DSE 4 प्राचीन भारतीय *śāstra* परंपरा और आधुनिक संज्ञानात्मक विज्ञान के बीच एक जीवंत सेतु बनाता है, जो तीन बड़े आयामों में दिखता है। पहला (**Formal Recursive Compression**): **Pāṇini** की *Aṣṭādhyāyī* (*anubandha, lopa, lāghava*—Kadvany 2016) और **Sablé-Meyer et al. (2022)** का **Geometric LoT (`MDL`)** दोनों दिखाते हैं कि इंसान का मस्तिष्क अनंत भाषा व आकृतियों को छोटे पुनरावर्ती नियमों में समेटता है। दूसरा (**Perception vs. Concepts**): **Dignāga** का निर्विकल्प *svalakṣaṇa* बनाम *anyāpoha* और **Amir & Firestone (2025)** की visual modularity दोनों कच्चे संवेदी अनुभव को ऊँची वैचारिक व सांस्कृतिक मिलावट से अलग रखते हैं। तीसरा (**Holistic Meaning & Affective Resonance**): जहाँ कोरे यांत्रिक नियम रुक जाते हैं, वहाँ **Bhartṛhari** का *Vākya-Sphoṭa* (*Brough 1953*) वाक्य की अखंडता और **Ānandavardhana** का *Rasa-Dhvani* मानवीय संवेदना की गहराई जोड़कर मन का एक पूर्ण neuro-symbolic और अनुभवात्मक मॉडल पूरा करते हैं।',
        examinerNote:
          'Outstanding comprehensive M.A. essays cleanly weave **every major paper across all 4 Units** (`Pāṇini/Kadvany`, `Bhartṛhari/Brough`, `Dignāga`, `Amir & Firestone 2025`, `Ānandavardhana/Abhinavagupta`, `Sablé-Meyer et al. 2022`) into **explicit conceptual parallels (`lāghava↔MDL`, `svalakṣaṇa↔modularity`, `apoha↔difference`, `dhvani↔beyond algorithmic literalism`)**!',
        sourceAnchor: 'Full DSE 4 Synthesis: Pāṇini, Bhartṛhari, Dignāga, Ānandavardhana, Amir & Firestone (2025), Sablé-Meyer et al. (2022)',
      },
    ],
  },
};

export default suite;
