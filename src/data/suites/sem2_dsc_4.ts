import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem2_dsc_4',
  code: 'DSC 4',
  semester: 2,
  title: 'Classical Indian Philosophy: Pramāṇa Śāstra',
  guideWords: 'PRAMĀṆA — VYĀPTI — ŚABDA',
  orientation: {
    simpleOverview:
      'Suppose you mistake a coiled rope in dim twilight for a snake, or trust a friend who warns you a bridge is closed. How do we tell genuine knowledge apart from lucky guesses, illusions, and rumors? Classical Indian philosophy built a rigorous science of knowledge called Pramāṇa Śāstra—the study of reliable means of knowing. This course guides you through three towering Indian schools. First, we study Nyāya, India’s realist school of logic, starting from Gautama’s opening aphorisms on why clear knowing frees us from avoidable suffering, and continuing through Annaṃbhaṭṭa’s handbook on perception, inference, and testimony. Next, we turn to Buddhist thinker Dignāga, who argues pure perception grasps only raw, wordless flashes of reality before language steps in. Finally, we read Advaita Vedānta to see how words convey subtle non-dual truth.',
    simpleOverviewHi:
      'मान लीजिए शाम के धुंधलके में आप रस्सी को साँप समझ बैठते हैं, या किसी दोस्त की बात पर भरोसा करके पुल पार करने से रुक जाते हैं। हम सच और धोखे, यानी genuine knowledge और महज़ तुक्के या भ्रम में फर्क कैसे करें? Classical Indian Philosophy ने इसी सवाल का जवाब देने के लिए **Pramāṇa Śāstra** (सही जानने के तरीकों का विज्ञान) बनाया। इस course में हम तीन बड़े भारतीय schools को समझेंगे: पहले **Nyāya** (Gautama के *Nyāyasūtra* से लेकर Annaṃbhaṭṭa के *Tarkasaṃgraha* तक), जो Perception, Inference और Testimony को ब्यौरे से समझाता है; फिर Buddhist दार्शनिक **Dignāga**, जो मानते हैं कि शुद्ध Perception शब्दों से पहले के raw, क्षणिक अनुभव को ही पकड़ता है; और आखिर में **Advaita Vedānta**, जहाँ शब्द और *Lakṣaṇā* (indirect implication) मिलकर गैर-द्वैत सत्य (*Tat Tvam Asi*) तक पहुँचाते हैं।',
    whatIsIt:
      '*Pramāṇa Śāstra* is classical Indian epistemology—the disciplined inquiry into what distinguishes genuine knowledge (*pramā*) from mere belief, doubt (*saṃśaya*), or error (*viparyaya*), and into the reliable cognitive instruments (*pramāṇas*) that produce valid awareness. Unlike traditions that treat knowing as an isolated mental representation disconnected from action or ontology, classical Indian thinkers test knowledge through *pravṛtti-sāmarthya* (successful practical engagement) and ask a razor-sharp question: *What kinds of objects can perception, inference, and language actually reach, and where do the limits of one instrument give way to another?*',
    whyItMatters:
      'Every metaphysical claim in Indian philosophy stands or falls by its *pramāṇa* theory. If perception directly contacts enduring substances, qualities, and universals (*Nyāya*), then common-sense realism and inferential ascent to unseen realities rest on solid sensory foundations. If perception grasps only fleeting, ineffable particulars (*svalakṣaṇa*) completely devoid of conceptual construction (*Dignāga*), then universals, substance-wholes, and verbal categories collapse into mental fabrications (*kalpanā*). And if ultimate non-dual reality (*Brahman*) transcends sensory contact and inferential signs alike, then *Advaita Vedānta* must show how *śabda-pramāṇa*—through *tātparya*, *lakṣaṇā*, and authorless Vedic transmission (*apauruṣeyatva*)—communicates an undivided truth without reducing language to subjective invention.',
    unitArc:
      '**Unit 1** lays the realist foundation in Gautama’s *Nyāyasūtra* (1.1.1–4) and Vātsyāyana’s *Bhāṣya*, mapping the 16 *padārthas*, the fourfold epistemic nexus (*pramātṛ–pramāṇa–prameya–pramiti*), the liberation chain (*apavarga*), *pramāṇa-samplava*, and the four-part definition of *pratyakṣa*. **Unit 2** systematizes this realist epistemology through Annaṃbhaṭa’s *Tarkasaṃgraha* and *Tarkasaṃgraha-dīpikā*, charting *yathārtha-anubhava*, *nirvikalpaka* vs. *savikalpaka* perception via the sixfold *sannikarṣa*, inferential *vyāpti*, *parāmarśa*, the five-membered *pañcāvayava* syllogism, the five *hetvābhāsas*, and *śabda*. **Unit 3** mounts Dignāga’s Buddhist revolution (*Pramāṇasamuccaya* Ch. 1): restricting *pramāṇas* to two (*pramāṇa-vyavasthā*), defining perception as *kalpanāpoḍham*, defending reflexive *svasaṃvedana*, and attacking Nyāya’s *sannikarṣa* and real universals. **Unit 4** turns to Dharmarāja Adhvarīndra’s *Vedānta Paribhāṣā* (Ch. 4) to vindicate *śabda-pramāṇa* independently of *anumāna* and divine authorship, analyzing *ākāṅkṣā*, *yogyatā*, *āsatti*, objective *tātparya*, *jahad-ajahal-lakṣaṇā* in *Tat Tvam Asi*, and *apauruṣeyatva*.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Epistemic Architecture & Primary Terms',
        competency:
          'Distinguish *pramā* from *apramā* (*smṛti*, *saṃśaya*, *bhrama*), name the four Nyāya *pramāṇas* vs. Dignāga’s two, and master baseline terms (*sannikarṣa*, *vyāpti*, *kalpanā*, *śābdabodha*).',
        diagnosticCheck:
          'Can you distinguish *smṛti* from *anubhava*, state the four parts of *pratyakṣa* in NS 1.1.4, and contrast *svalakṣaṇa* with *sāmānyalakṣaṇa*?',
      },
      {
        tier: 'Intermediate',
        focus: 'School-by-School Definitions & Operational Mechanics',
        competency:
          'Trace exact textual structures: the 6 *laukika sannikarṣas*, *pañcāvayava* inference, *śakti* vs. *lakṣaṇā* (*jahat*, *ajahat*, *jahad-ajahat*), fivefold *kalpanā*, and the 4 conditions of *śābdabodha*.',
        diagnosticCheck:
          'Can you identify which *sannikarṣa* perceives *ghaṭatva* vs. *śabdatva* vs. *abhāva*, and why *savikalpaka* presupposes *nirvikalpaka*?',
      },
      {
        tier: 'Advanced',
        focus: 'Dialectical Clashes (Nyāya vs. Dignāga vs. Advaita)',
        competency:
          'Reconstruct cross-school polemics: *pramāṇa-samplava* vs. *pramāṇa-vyavasthā*, Dignāga’s critique of *indriyārtha-sannikarṣa* and universals, *vyāpyatvāsiddha* via *upādhi*, and Advaita’s *tātparyānupapatti* rule for *lakṣaṇā*.',
        diagnosticCheck:
          'Can you explain how Dignāga proves *svasaṃvedana* from memory and infinite regress, and why *"Kākebhyo dadhi rakṣyatām"* refutes *anvayānupapatti*?',
      },
      {
        tier: 'Expert',
        focus: 'Commentarial Refinements & Primary-Text Exam Traps',
        competency:
          'Master fine commentarial distinctions: Vātsyāyana’s vs. Vācaspati’s reading of *avyapadeśya*, Dignāga’s *kalpanāpoḍham* vs. Dharmakīrti’s *abhrāntam*, Annaṃbhaṭa’s *Dīpikā* revision for *Īśvara-pratyakṣa*, and Dharmarāja’s unique *apauruṣeyatva* vs. both Nyāya and Mīmāṃsā.',
        diagnosticCheck:
          'Can you state why Dharmarāja redefines *tātparya* as *tat-pratīti-janana-yogyatva* and why *Tat Tvam Asi* need not strictly require *lakṣaṇā* on *viśeṣya*-denotation?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: NYĀYA: SETTING THE FOUNDATION
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Nyāya: Setting the Foundation',
      whatThisUnitCovers:
        'This unit studies the birth of systematic Indian epistemology in Gautama’s *Nyāyasūtra* (1.1.1–1.1.4) read through Vātsyāyana’s foundational *Nyāyabhāṣya* (trans. Ganganatha Jha 1939; Chattopadhyay & Gangopadhyaya 1967). It establishes why *pramāṇa* inquiry arises from practical efficacy (*pravṛtti-sāmarthya*), connects the 16 *padārthas* and the fourfold cognitive structure (*pramātṛ, pramāṇa, prameya, pramiti*) to liberation (*apavarga*, NS 1.1.2), defends the four *pramāṇas* and *pramāṇa-samplava* (NS 1.1.3), and dissects Gautama’s four-part realist definition of *pratyakṣa* (NS 1.1.4).',
      simpleIntro:
        'Why would a philosophy book about logic and evidence begin by promising ultimate freedom from suffering? For Gautama, founder of the Nyāya school, clear thinking is not dry wordplay—confusion about what is real traps us in mistakes, greed, and misery, whereas accurate knowledge guides wise action and peace. In this opening unit, we read the first four founding aphorisms of the Nyāyasūtra alongside Vātsyāyana’s classic commentary: mapping the sixteen tools of rational inquiry, tracing how ignorance leads to suffering, listing the four trusted ways of knowing, and defining direct sensory perception.',
      simpleIntroHi:
        'सोचिए कि logic और evidence पर लिखी कोई किताब शुरुआत में ही दुखों से आज़ादी (*Apavarga* / *Niḥśreyasa*) का वादा क्यों करेगी? Gautama के लिए **Nyāya** सिर्फ सूखी बहसबाज़ी नहीं है—उनका मानना है कि सच्चाई को गलत समझना (*Mithyājñāna*) ही हमारे लालच, गुस्से और दुख की जड़ है, जबकि सही जानकारी (*Tattvajñāna*) सही काम और शांति की राह खोलती है। इस पहले unit में हम *Nyāyasūtra* के शुरुआती चार sūtras और Vātsyāyana के *Bhāṣya* को पढ़ते हैं, जहाँ 16 तर्क-उपकरण (*Padārthas*), दुख का 5-कड़ियों वाला चक्र, चार **Pramāṇas** और **Pratyakṣa** (direct perception) की परिभाषा दी गई है।',
      readingGuides: [
        {
          citation: 'Jha, G. (tr.) (1939). Nyāyasūtra with Bhāṣya of Vātsyāyana (Sūtras 1–4).',
          simpleTakeaway:
            'Jha’s translation walks us through Nyāya’s grand opening plan: truth matters because knowing things accurately helps our actions succeed—just as recognizing real water quenches thirst while chasing a mirage leaves you dry. Sūtras 1 to 4 link clear debate tools to freedom from suffering and introduce perception, inference, comparison, and reliable testimony.',
          deepInsight:
            'Vātsyāyana’s Bhāṣya establishes Nyāya’s foundational pramāṇa-realist epistemology: truth is verified pragmatically via successful volitional action (pravṛtti-sāmarthya), while Sūtra 1.1.2 links cognitive error (mithyā-jñāna) causally to defect, rebirth, and suffering—grounding logical method soteriologically in apavarga (liberation).',
          simpleTakeawayHi:
            'Ganganatha Jha का यह अनुवाद दिखाता है कि Nyāya की पूरी योजना असल ज़िंदगी से जुड़ी है: सच इसलिए ज़रूरी है क्योंकि सही जानकारी होने पर ही हमारा काम सफल होता है—जैसे असली पानी प्यास बुझाता है, जबकि मृगतृष्णा (mirage) के पीछे भागने से निराशा मिलती है। Sūtras 1 से 4 तक साफ बहस के 16 उपकरणों को दुखों से मुक्ति से जोड़ा गया है और Perception, Inference, Comparison तथा Testimony का परिचय दिया गया है।',
          deepInsightHi:
            'Vātsyāyana का *Bhāṣya* Nyāya की **pramāṇa-realist epistemology** की नींव रखता है: किसी ज्ञान की सच्चाई **pravṛtti-sāmarthya** (सफल व्यावहारिक प्रयास) से परखी जाती है। वहीं Sūtra 1.1.2 **mithyā-jñāna** (भ्रम या गलत ज्ञान) को दोष (*doṣa*), कर्म (*pravṛtti*), पुनर्जन्म (*janma*) और दुख (*duḥkha*) से जोड़कर logic को सीधे **apavarga** (मुक्ति) से जोड़ देता है।',
        },
        {
          citation: 'Chattopadhyay, D., & Gangopadhyaya, M. K. (1967). Nyāya Philosophy (Vol. 1, Sūtras 1–4).',
          simpleTakeaway:
            'This literal translation and commentary unpacks every word of those same four opening aphorisms with crystal precision—explaining why Nyāya uses a weighing scale as its image for a pramāṇa (a tool that measures truth) and how sense organs connect with objects to produce reliable perception.',
          deepInsight:
            'Chattopadhyay and Gangopadhyaya highlight the materialist-realist pulse of early Nyāya: examining the doctrine of pramāṇa-samplava (multiple means converging on one object) and Vātsyāyana’s causal analysis of indriyārtha-sannikarṣa (sense–object contact) alongside soul–mind conjunction in Sūtra 1.1.4.',
          simpleTakeawayHi:
            'Chattopadhyay और Gangopadhyaya की यह शब्द-दर-शब्द व्याख्या उन्हीं चार शुरुआती sūtras को बहुत बारीकी से खोलती है। यहाँ हम समझते हैं कि Nyāya एक **pramāṇa** (सत्य मापने का साधन) के लिए तराज़ू (*Tulā*) का उदाहरण क्यों देता है, और हमारी इंद्रियाँ (*indriyas*) बाहर की चीज़ों से जुड़कर भरोसेमंद Perception कैसे बनाती हैं।',
          deepInsightHi:
            'इस commentary में शुरुआती Nyāya के realist और material-causal पक्ष पर खास ज़ोर है। यह **pramāṇa-samplava** (एक ही वस्तु को कई pramāṇas से जान पाना) और Sūtra 1.1.4 में **indriyārtha-sannikarṣa** (इंद्रिय-वस्तु संपर्क) के साथ-साथ आत्मा-मन (*ātman-manas*) के संयोग की causal व्याख्या को विस्तार से समझाती है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'The 16 Padārthas, Pravṛtti-Sāmarthya, and the Fourfold Epistemic Nexus (NS 1.1.1)',
          tier: 'Basic',
          simpleBasicsHi:
            '**Nyāyasūtra 1.1.1** कहता है कि अगर आप 16 दार्शनिक और बहस से जुड़े विषयों (**16 Padārthas**—जैसे *Pramāṇa*, *Prameya*, *Saṃśaya* यानी संदेह, *Vāda-Jalpa-Vitaṇḍā* यानी बहस के तरीके, और *Hetvābhāsa* यानी गलत तर्क) को सही ढंग से समझ लें, तो परम कल्याण (*Niḥśreyasa*) मिलता है। सीधे शब्दों में, जैसे एक डॉक्टर सही टेस्ट किट के बिना मरीज़ का इलाज नहीं कर सकता, वैसे ही जीवन में सही फैसले के लिए हमारे जानने के तरीके भरोसेमंद होने चाहिए।',
          simpleDeepHi:
            'Vātsyāyana इस पर चार साफ कदमों में ज़ोर देते हैं: **(1) Pravṛtti-sāmarthya:** जब किसी ज्ञान के आधार पर किया गया काम सफल हो (जैसे पानी देखकर प्यास बुझा पाना), तो वह *Pramāṇa* सार्थक है। **(2) Fourfold Epistemic Nexus:** हर ज्ञान में चार हिस्से होते हैं—जानने वाला (*Pramātṛ*), साधन (*Pramāṇa*), विषय (*Prameya*) और प्राप्त ज्ञान (*Pramiti*)। यही तर्क-पद्धति **Ānvīkṣikī** (Nyāya विद्या) की पहचान है।',
          layer1_whatIsIt:
            '*Nyāyasūtra* 1.1.1 opens the system by declaring that true knowledge (*tattvajñāna*) of sixteen philosophical and dialectical categories (*padārthas*)—beginning with *pramāṇa* (means of valid knowledge) and *prameya* (object of knowledge), and continuing through doubt (*saṃśaya*), debate forms (*vāda, jalpa, vitaṇḍā*), fallacies (*hetvābhāsa*), and defeat-situations (*nigrahasthāna*)—leads to the highest good (*niḥśreyasa*). Vātsyāyana frames this inquiry with a fourfold epistemic model: knower (*pramātṛ*), instrument (*pramāṇa*), object (*prameya*), and valid cognition (*pramiti*).',
          layer2_whyItMattersAndAnalogy:
            'Why does an epistemological treatise begin by talking about practical success, debate rules, and liberation? Imagine a physician diagnosing an illness: if her test kit consistently misidentifies poison as medicine, patients die; conversely, if a person doubts everything endlessly, no action can succeed. Vātsyāyana observes that whenever a knower apprehends an object through a valid *pramāṇa* and acts upon it, the action succeeds (*pravṛtti-sāmarthya*). Knowledge is not an idle mirror; it is the compass of successful living and philosophical clarity.',
          layer3_deepMechanism:
            'Vātsyāyana’s opening *Bhāṣya* on **NS 1.1.1** unfolds in four precise steps: **(1) Teleological justification (*arthavat pramāṇam*):** *Pramāṇato ’rtha-pratipattau pravṛtti-sāmarthyād arthavat pramāṇam*—because valid cognition leads to successful volitional effort (obtaining the beneficial or avoiding the harmful), *pramāṇa* is purposeful, whereas without *pramāṇa* there is neither object-apprehension (*artha-pratipatti*) nor fruitful action (*pravṛtti*). **(2) The four epistemic factors:** Every cognitive success involves (a) *pramātā* (the conscious subject moved by desire to acquire or avoid, *īpsā-jihāsā-prayuktaḥ*), (b) *pramāṇa* (the instrument by which the object is grasped), (c) *prameya* (the real entity known), and (d) *pramiti* (the resulting true apprehension). Without these four, reality (*tattva*) cannot be settled. **(3) Why 16 *padārthas* instead of just 2?** Though *pramāṇa* and *prameya* already encompass every existent thing, Gautama lists the remaining fourteen—*saṃśaya* (doubt), *prayojana* (purpose), *dṛṣṭānta* (example), *siddhānta* (tenet), *avayava* (syllogism members), *tarka* (reductio reasoning), *nirṇaya* (ascertainment), *vāda* (truth-seeking debate), *jalpa* (victory-seeking disputation), *vitaṇḍā* (cavil), *hetvābhāsa* (pseudo-reasons), *chala* (quibbling), *jāti* (futile rejoinders), and *nigrahasthāna* (grounds of defeat)—because these are the distinctive logical tools of *Ānvīkṣikī* (critical philosophy), separating Nyāya from bare spiritual treatises (*adhyātmavidyā*). **(4) Mode of *tattvajñāna*:** Knowing reality correctly means distinguishing *heya* (what is to be abandoned, i.e., suffering and its causes), *hāna* (abandonment), *upāya* (the means, true knowledge), and *adhigantavya* (the goal, *niḥśreyasa*).',
          layer4_dialecticalObjections:
            'A *pūrvapakṣin* objects that listing *saṃśaya* through *nigrahasthāna* separately from *prameya* is redundant, since every knowable topic falls under *prameya*, and questions how knowing fallacies or quibbles (*chala*) can possibly yield spiritual liberation (*niḥśreyasa*). Vātsyāyana replies that *Ānvīkṣikī* has a dual duty: discovering truth through structured investigation (*saṃśaya → prayojana → dṛṣṭānta → avayava → tarka → nirṇaya*) and defending truth in public debate against sophistry (*vāda, jalpa, vitaṇḍā, chala, jāti, nigrahasthāna*). Just as studying poisons enables a physician to cure rather than ingest them, mastering fallacies and quibbles enables a philosopher to expose error and guard true insight (*tattvajñāna*).',
          layer5_expertFrontierAndTrap:
            'Watch two frequent DU exam traps on **NS 1.1.1**: **(a)** The 16 *padārthas* of Gautama’s *Nyāyasūtra* are **epistemic-dialectical topics** (*pramāṇa, prameya, saṃśaya...*), NOT the 7 Vaiśeṣika ontological categories (*dravya, guṇa, karma, sāmānya, viśeṣa, samavāya, abhāva*) taught later in syncretic *Tarkasaṃgraha* (Unit 2). **(b)** *Niḥśreyasa* in NS 1.1.1 is NOT attained instantaneously merely by memorizing a list of 16 names; Vātsyāyana stresses that NS 1.1.1 states the *overall fruit*, while **NS 1.1.2** specifies the *causal sequence* whereby *tattvajñāna* dismantles false cognition step by step.',
          primarySource: 'Nyāyasūtra 1.1.1 & Vātsyāyana-bhāṣya (Jha 1939; Chattopadhyay & Gangopadhyaya 1967, Vol. 1)',
          recallAnchor: 'Pravṛtti-sāmarthya proves pramāṇa → 4-fold nexus (pramātṛ, pramāṇa, prameya, pramiti) → 16 padārthas define Ānvīkṣikī.',
        },
        {
          id: 'u1_c2',
          name: 'The Causal Chain of Bondage and Liberation (Apavarga) in NS 1.1.2',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**NS 1.1.2** बताता है कि सही ज्ञान (*Tattvajñāna*) हमें बंधन से आज़ाद (**Apavarga**) कैसे करता है। इसे पाँच गिरते हुए dominoes की तरह समझिए: गलत समझ (**Mithyājñāna**) से मन के दोष (**Doṣa**—राग, द्वेष, मोह) पैदा होते हैं; उनसे कर्म (**Pravṛtti**), फिर जन्म (**Janma**) और अंत में दुख (**Duḥkha**) आता है। जब *Tattvajñāna* पहली कड़ी यानी *Mithyājñāna* को मिटा देता है, तो पूरा सिलसिला उल्टे क्रम में ढह जाता है।',
          simpleDeepHi:
            'Gautama का सूत्र *uttarottarāpāye tadanantarāpāyād apavargaḥ* साफ दिखाता है कि आप ऊपर से पानी निकालकर ज़हरीली नदी साफ नहीं कर सकते—जड़ यानी *Mithyājñāna* को काटना पड़ता है। Vātsyāyana यह भी स्पष्ट करते हैं कि **Apavarga** का मतलब किसी स्वर्गीय मज़े या sensory bliss को पाना नहीं है, बल्कि सभी दुखों और पुनर्जन्म की कड़ी का हमेशा के लिए खत्म हो जाना है।',
          layer1_whatIsIt:
            '*Nyāyasūtra* 1.1.2 explains exactly *how* true knowledge produces liberation (*apavarga* / *niḥśreyasa*): by breaking a five-link causal chain in reverse order. False cognition (*mithyājñāna*) generates mental defects (*doṣa*), which drive action (*pravṛtti*), causing rebirth (*janma*) and suffering (*duḥkha*); when *tattvajñāna* removes *mithyājñāna*, each succeeding link collapses in turn, culminating in *apavarga*—the absolute cessation of all pain.',
          layer2_whyItMattersAndAnalogy:
            'Why does logic matter to liberation? Nyāya refuses to separate dry epistemology from existential freedom. Think of a row of five falling dominoes—or better, a poisoned river fed by an upstream spring: you cannot cure downstream misery merely by dipping cups out of the river (*duḥkha*), nor even by suppressing outward deeds (*pravṛtti*) while cravings remain. Only shutting off the upstream delusion (*mithyājñāna*) dries up every downstream link automatically.',
          layer3_deepMechanism:
            'Gautama states in **NS 1.1.2**: *duḥkha-janma-pravṛtti-doṣa-mithyājñānānām uttarottarāpāye tadanantarāpāyād apavargaḥ*. Vātsyāyana unpacks the chain both forward (bondage) and backward (liberation): **(1) Forward bondage:** *Mithyājñāna* (false cognition—specifically mistaking the non-self such as body, senses, mind, or pleasures for the eternal *ātman*, or treating the impermanent and painful as permanent and pleasant) breeds *Doṣa* (motivational defects: *rāga* [attachment], *dveṣa* [aversion], and *moha* [delusion]). Driven by these defects, the agent engages in bodily, vocal, and mental *Pravṛtti* (volitional acts producing merit *dharma* and demerit *adharma*). Accumulated *dharmādharma* necessitates *Janma* (re-embodiment with body, senses, and intellect), and embodiment inevitably entails *Duḥkha* (suffering). **(2) Reverse cessation (*uttarottarāpāya*):** Notice the reverse order of the compound! When *tattvajñāna* (valid knowledge of the *prameyas*, especially *ātman* as distinct from body and mind) destroys *mithyājñāna*, the immediately following *doṣa* loses its root and disappears; without *doṣa*, *pravṛtti* ceases to generate binding *dharmādharma*; without binding *pravṛtti*, *janma* ceases; and without birth, *duḥkha* ceases forever—producing *apavarga* (absolute release).',
          layer4_dialecticalObjections:
            'A *pūrvapakṣin* (representing certain Vedāntic or hedonistic interpreters) argues that *apavarga* must be a state of eternal manifest bliss (*nitya-sukha*), otherwise liberation would hold no attraction for sentient beings. Vātsyāyana rejects this sharply in his *Bhāṣya* on NS 1.1.2 (and elaborates later under 1.1.22): every empirical pleasure is inextricably tainted by pain (like honey mixed with poison), and eternal unproduced pleasure lacks any cognitive instrument in *ātman* once the body and *manas*-sense contact cease. True *apavarga* is *ātyantika-duḥkha-vimokṣa*—the fearless, unshakable freedom from all suffering—analogous to curing a chronic disease rather than chasing a new sensory high.',
          layer5_expertFrontierAndTrap:
            'Pay close attention to two critical textual points in **NS 1.1.2**: **(1)** The sūtra lists the five factors from *result backward to root* (*duḥkha ← janma ← pravṛtti ← doṣa ← mithyājñāna*), so *"uttarottarāpāye"* ("on the removal of each later member in the compound") literally tracks moving from right to left (*mithyājñāna* → *doṣa* → *pravṛtti* → *janma* → *duḥkha*)! **(2)** Trap: Do not claim Vātsyāyana says *all* activity vanishes instantly at the moment of *tattvajñāna*, or that Nyāya defines liberation as Advaitic *ānanda* (bliss); Nyāya explicitly characterizes *apavarga* negatively as absolute absence of *duḥkha*, and Vātsyāyana notes that *mithyājñāna* is removed gradually through *śravaṇa*, *manana*, and meditative practice (*samādhi*).',
          primarySource: 'Nyāyasūtra 1.1.2 & Vātsyāyana-bhāṣya (Jha 1939; Chattopadhyay & Gangopadhyaya 1967, Vol. 1)',
          recallAnchor: 'Mithyājñāna → Doṣa → Pravṛtti → Janma → Duḥkha; destroy mithyājñāna by tattvajñāna → reverse collapse → Apavarga (zero duḥkha, no sensory bliss).',
        },
        {
          id: 'u1_c3',
          name: 'The Four Pramāṇas, the Tulā Analogy, and Pramāṇa-Samplava (NS 1.1.3)',
          tier: 'Advanced',
          simpleBasicsHi:
            '**NS 1.1.3** जानने के ठीक चार स्वतंत्र साधन (**Four Pramāṇas**) गिनता है: **Pratyakṣa** (प्रत्यक्ष/Perception), **Anumāna** (अनुमान/Inference), **Upamāna** (उपमान/Comparison) और **Śabda** (शब्द/Verbal Testimony)। मान लीजिए कोई भरोसेमंद व्यक्ति आपसे कहे कि पहाड़ की गुफा में आग है (*Śabda*), फिर आप दूर से धुआँ देखकर आग का अंदाज़ा लगाएँ (*Anumāna*), और पास जाकर खुद आग देख लें (*Pratyakṣa*)—तीनों साधन एक ही सच पर मिलते हैं।',
          simpleDeepHi:
            'Vātsyāyana यहाँ **Pramāṇa-samplava** का सिद्धांत देते हैं: अलग-अलग *Pramāṇas* एक ही वस्तु (जैसे आग या *Ātman*) की पुष्टि कर सकते हैं, हालांकि कुछ खास मामलों में नियम के हिसाब से अलग साधन लागू होते हैं (*vyavasthā*)। इसके अलावा **Tulā (तराज़ू)** के उदाहरण से वे समझाते हैं कि एक ही चीज़ स्थिति के हिसाब से कभी *Pramāṇa* (जो तौले, जैसे तराज़ू) और कभी *Prameya* (जिसे तौला जाए, जैसे सोना या खुद तराज़ू की जांच) बन सकती है।',
          layer1_whatIsIt:
            '*Nyāyasūtra* 1.1.3 enumerates exactly four independent means of valid knowledge (*pramāṇas*): *pratyakṣa* (perception), *anumāna* (inference), *upamāna* (comparison/analogical identification), and *śabda* (verbal testimony). In his commentary, Vātsyāyana introduces **pramāṇa-samplava**—the thesis that multiple *pramāṇas* can converge upon and validate the *same* object—alongside the famous *tulā* (weighing balance) analogy showing that *pramāṇa* and *prameya* are context-relative epistemic roles.',
          layer2_whyItMattersAndAnalogy:
            'Do different ways of knowing lock us into watertight compartments, or can they corroborate each other on a single reality? Suppose a reliable geologist tells you (*śabda*) there is fire inside a volcanic crater; from miles away you see smoke rising and infer fire (*anumāna*); finally you climb to the rim and see the glowing magma directly (*pratyakṣa*). All three avenues converge on the same fire! Vātsyāyana’s *pramāṇa-samplava* explains how testimony, reasoning, and observation mutually reinforce one shared realist world.',
          layer3_deepMechanism:
            'Vātsyāyana’s *Bhāṣya* on **NS 1.1.3** develops four key doctrines: **(1) Preliminary taxonomy of the four *pramāṇas*:** *Pratyakṣa* is the operation of each sense organ on its appropriate object (*akṣasyākṣasya prativiṣayaṃ vṛttiḥ*); *anumāna* is cognition following upon prior perception (*mānāt paścāt mānam*—inferring the unseen *liṅgin* from a perceived *liṅga*); *upamāna* is cognition through similarity (*sādṛśya-jñāna*) linking an unfamiliar word to its referent (e.g., recognizing a *gavaya* via resemblance to a cow); and *śabda* is cognition arising from the utterance of a trustworthy person (*āptopadeśa*). **(2) *Pramāṇa-samplava* (Convergence) vs. *Pramāṇa-vyavasthā* (Restriction):** Vātsyāyana illustrates *samplava* using both *ātman* and *fire* (*agni*): *ātman* is first learned from Vedic or teacher testimony (*śabda*), established logically by inference (*anumāna*, e.g., from desire and cognition), and directly realized through yogic/internal concentration (*pratyakṣa*). Yet he prudently concedes *vyavasthā* in restricted cases: supersensible entities like *agnihotra* leading to heaven are known *exclusively* by *śabda*; hidden fire via smoke only by *anumāna*; and fire held in the hand directly by *pratyakṣa*. **(3) Functional relativity (*Tulā* analogy):** Asked how a *pramāṇa* itself can be known without an infinite regress, Vātsyāyana answers that being a *pramāṇa* or a *prameya* is relational, not fixed like two separate substances: a weighing balance (*tulā*) is a *pramāṇa* when measuring gold, yet becomes a *prameya* when calibrated against a standard weight!',
          layer4_dialecticalObjections:
            'Dignāga’s Buddhist school (Unit 3) mounts a frontal attack on *pramāṇa-samplava*, championing strict **pramāṇa-vyavasthā**: if perception and inference grasped the *very same* object, one of them would be redundant, and since perception contacts unique momentary particulars (*svalakṣaṇa*) while inference traffics exclusively in constructed universals (*sāmānyalakṣaṇa*), their objects cannot overlap. Vātsyāyana’s Nyāya school replies that real objects are *thick, enduring wholes* possessing both particularity and universal/qualitative properties (*dravya, guṇa, sāmānya*): *śabda* grasps the object conceptually via name, *anumāna* grasps it via an inferential mark, and *pratyakṣa* grasps it immediately in its full concrete richness—so convergence is epistemic confirmation, not ontological duplication.',
          layer5_expertFrontierAndTrap:
            'Three crucial exam traps lurk in **NS 1.1.3**: **(1)** Nyāya accepts **four** *pramāṇas*—do NOT confuse it with Vaiśeṣika (2: *pratyakṣa, anumāna*), Sāṃkhya (3), Prabhākara Mīmāṃsā (5, adding *arthāpatti*), or Bhāṭṭa Mīmāṃsā / Advaita (6, adding *anupalabdhi*). **(2)** *Pramāṇa-samplava* in Vātsyāyana does *not* claim that *every* object is open to all four *pramāṇas* (he explicitly lists heaven/unseen dharma as *śabda*-exclusive *vyavasthā*); rather, *samplava* holds for objects capable of multi-modal access, directly opposing Dignāga’s rigid *pramāṇa-vyavasthā*. **(3)** Note that Gautama places *śabda* under *pramāṇas* in 1.1.3 and defines it in 1.1.7 as *āptopadeśaḥ*—so Nyāya accepts *pauruṣeya* (speaker-grounded) validity, unlike Mīmāṃsā and Advaita.',
          primarySource: 'Nyāyasūtra 1.1.3 & Vātsyāyana-bhāṣya (Jha 1939; Chattopadhyay & Gangopadhyaya 1967, Vol. 1)',
          recallAnchor: '4 Pramāṇas (Pratyakṣa, Anumāna, Upamāna, Śabda) → Pramāṇa-samplava (fire/ātman) + situational vyavasthā → Tulā balance relativity.',
        },
        {
          id: 'u1_c4',
          name: 'Gautama’s Definition of Pratyakṣa and Vātsyāyana’s Exegesis (NS 1.1.4)',
          tier: 'Expert',
          simpleBasicsHi:
            '**NS 1.1.4** में Gautama **Pratyakṣa** (valid perception) की सटीक परिभाषा देते हैं: वह ज्ञान जो इंद्रियों और वस्तु के संपर्क (**Indriyārtha-sannikarṣa**) से पैदा हो, जो शब्दों पर निर्भर न हो (**Avyapadeśya**), भ्रम से रहित हो (**Avyabhicāri**), और पक्का व निश्चयात्मक हो (**Vyavasāyātmaka**)। यानी शाम के धुंधलके में ’यह खंभा है या आदमी?’ जैसा संदेह (*Saṃśaya*) या रेगिस्तान में पानी दिखने का भ्रम (*Bhrama*) सच्चा Perception नहीं है।',
          simpleDeepHi:
            'Vātsyāyana हर शब्द के खिलाफ उठने वाले सवालों का जवाब देते हैं: भले ही हर ज्ञान में *Ātman–Manas* और *Manas–Indriya* का संपर्क शामिल होता है, पर सूत्र में सिर्फ **Indriyārtha-sannikarṣa** इसलिए लिखा गया क्योंकि यही बाहरी वस्तु के साथ विशिष्ट (*asādhāraṇa*) कारण है (और *Manas* भी अंदरूनी इंद्रिय है)। **Avyapadeśya** का काम Perception को *Śabda-pramāṇa* (शब्द के सहारे हुए ज्ञान) से अलग रखना है।',
          layer1_whatIsIt:
            '*Nyāyasūtra* 1.1.4 defines valid perception (*pratyakṣa*) as cognition produced by sense–object contact (*indriyārtha-sannikarṣotpannam jñānam*), which is non-verbalizable (*avyapadeśyam*), non-erroneous (*avyabhicāri*), and determinate/certain (*vyavasāyātmakam*). Each qualifier serves a precise logical boundary: anchoring perception in direct sensory contact while excluding verbal testimony, perceptual illusions, and perceptual doubt.',
          layer2_whyItMattersAndAnalogy:
            'Suppose someone walks through dusk, sees a tall vertical silhouette, and asks, "Is that a tree trunk or a human?" Or sees desert heat-waves and yells, "Look, water!" Or hears a teacher say, "That fruit is a mango," and remembers the word rather than tasting the fruit. All three involve the eyes or ears, yet none is clean perceptual knowledge. NS 1.1.4 builds a four-lock gate: genuine perception must be **caused by sense-object contact**, **not generated by words**, **free from illusion**, and **free from hesitation**.',
          layer3_deepMechanism:
            'Vātsyāyana’s *Bhāṣya* on **NS 1.1.4** defends every word against sharp objections: **(1) *Indriyārtha-sannikarṣotpannam* & the fourfold-contact puzzle:** An objector asks: since cognition requires *ātman* contacting *manas*, *manas* contacting *indriya*, and *indriya* contacting *artha*, why does Gautama name *only* *indriyārtha-sannikarṣa*? Vātsyāyana replies that *ātma–manas* and *manas–indriya* contacts are *common* (*sādhāraṇa*) to all cognitions (inference, memory, etc.), whereas *indriyārtha-sannikarṣa* is the *distinctive/uncommon cause* (*asādhāraṇa-kāraṇa*) that differentiates external perception! Moreover, asked how internal perception of pleasure, pain, desire, or *ātman* fits NS 1.1.4 without the five external senses, Vātsyāyana explains that *manas* itself is an internal *indriya* (*indriyāntaratvān manasaḥ*, accepted via *tantrāntara-samācāra* even though NS 1.1.12 enumerates only the five elemental senses). **(2) *Avyapadeśyam* (non-verbal):** When a perceiver knows an object’s name ("this color is *rūpa*") from prior instruction, the cognition might appear mediated by the word. *Avyapadeśyam* clarifies that perceptual cognition does *not* arise from verbal designation (*śabda*) and excludes *śābda-jñāna* (or linguistic association masking raw sense-contact). **(3) *Avyabhicāri* (non-erroneous):** Excludes perceptual error (*viparyaya/bhrama*) where sense-contact generates a false presentation—e.g., sun-rays (*marīci*) shimmering in summer perceived as *water* (*udaka*). **(4) *Vyavasāyātmakam* (determinate/ascertained):** Excludes *saṃśaya* (doubt), such as seeing a distant tall object and wavering between *post* (*sthāṇu*) and *person* (*puruṣa*), which arises from sense-contact yet lacks definite ascertainment (*avadhāraṇa*).',
          layer4_dialecticalObjections:
            'Later Buddhists (especially Dignāga in *Pramāṇasamuccaya* Ch. 1, Unit 3) charge NS 1.1.4 with fatal internal tension: if *avyapadeśyam* truly excludes linguistic/conceptual construction (*kalpanā*), then it clashes with *vyavasāyātmakam* (determinate predicative judgment of universals/names); conversely, if perception is strictly free of *kalpanā*, then *bhrama* (error) and *saṃśaya* (doubt)—which are mental constructions—cannot occur in pure sensation anyway, rendering *avyabhicāri* and *vyavasāyātmaka* redundant! Later Nyāya defenders (Uddyotakara and Vācaspati Miśra) counter by reinterpreting *avyapadeśyam* as *nirvikalpaka* (non-verbalized, pre-predicative perception) and *vyavasāyātmakam* as *savikalpaka* (determinate perceptual judgment)—treating them as *two legitimate stages* of valid perception rather than contradictory qualifiers.',
          layer5_expertFrontierAndTrap:
            'Know the crucial commentarial divide on **NS 1.1.4** between **Vātsyāyana** and **Vācaspati Miśra**! In Vātsyāyana’s *Bhāṣya* (prescribed in Unit 1), *avyapadeśyam* is NOT yet the technical Navya-Nyāya term *nirvikalpaka*; Vātsyāyana explains it as excluding verbal-association cognition (*nāmadheya-śabda* intrusion) so that sensory apprehension is not confused with *śabda*—whereas Vācaspati Miśra (*Nyāyavārttikatātparyaṭīkā*) later maps *avyapadeśya* → *nirvikalpaka* and *vyavasāyātmaka* → *savikalpaka*. Also beware the *manas* trap: NS 1.1.12 omits *manas* from the five material (*bhautika*) senses, yet Vātsyāyana explicitly treats *manas* as an *indriya* in *Bhāṣya* on 1.1.4 to bring internal perception of *sukha/duḥkha* under *indriyārtha-sannikarṣa*!',
          primarySource: 'Nyāyasūtra 1.1.4 & Vātsyāyana-bhāṣya (Jha 1939; Chattopadhyay & Gangopadhyaya 1967, Vol. 1)',
          recallAnchor: 'Indriyārtha-sannikarṣa (asādhāraṇa cause; manas=internal indriya) + Avyapadeśya (≠ śabda) + Avyabhicāri (≠ marīci-water bhrama) + Vyavasāyātmaka (≠ sthāṇu-puruṣa saṃśaya).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_arg1',
          title: 'Vātsyāyana’s Pravṛtti-Sāmarthya Justification of Pramāṇa',
          proponent: 'Vātsyāyana (Pakṣilasvāmin)',
          sourceWork: 'Nyāyabhāṣya on Nyāyasūtra 1.1.1 (Introduction)',
          premises: [
            'P1 (Epistemic precondition of action): Without first apprehending an object (*anapratipanne ’rthe*), a conscious agent (*pramātṛ*) cannot initiate purposeful action (*pravṛtti*) to obtain the desirable or avoid the undesirable.',
            'P2 (Empirical efficacy link): When an agent apprehends an object via a *pramāṇa* (*pramāṇato ’rtha-pratipattau*), subsequent volitional activity consistently succeeds (*pravṛtti-sāmarthya*) in securing real results (e.g., drinking perceived water quenches thirst).',
            'P3 (Criterion of purposefulness): Any cognitive instrument whose deliverances regularly ground successful real-world action cannot be dismissed as illusory or purposeless (*anarthaka*).',
          ],
          bridgeRule:
            'Abductive / Pragmatic Criterion of Epistemic Validity: Consistent practical success (*pravṛtti-sāmarthya*) requires correspondence between cognition (*pramiti*) and object (*prameya*) mediated by *pramāṇa*.',
          conclusion:
            'Therefore, *pramāṇa* is purposeful/valid (*arthavat pramāṇam*), and the fourfold nexus (*pramātṛ, pramāṇa, prameya, pramiti*) genuinely tracks objective reality (*tattva*).',
          classicObjection:
            'A radical skeptic or Mādhyamika objects that even illusory cognitions sometimes lead to accidental success (*saṃvāda*), such as mistaking a jewel’s luster for the jewel itself and still finding the jewel upon reaching out (*prāpakatva* by coincidence).',
          counterReply:
            'Nyāya replies that occasional accidental success in *bhrama* (*samvādi-bhrama*) does not instantiate genuine *yathārtha* correspondence: the luster-cognition succeeded only because a real jewel actually lay nearby, whereas *pravṛtti-sāmarthya* as a general criterion tests whether the object possesses the *very nature* cognized—and distinguishes systematic reliability from skeptical paralysis.',
          simpleSummaryHi:
            'Vātsyāyana बताते हैं कि बिना किसी object को जाने (*anapratipanne ’rthe*) कोई भी व्यक्ति (*pramātṛ*) purposeful action शुरू नहीं कर सकता, और जब *pramāṇa* के ज़रिए सही जानकारी मिलती है तो उससे जुड़ी activity सफल होती है (*pravṛtti-sāmarthya*)। Skeptics कहते हैं कि कभी-कभी भ्रम (*bhrama*) से भी तुक्के में सफलता (*saṃvāda*) मिल जाती है, लेकिन Nyāya का जवाब है कि ऐसा accidental success असली *yathārtha* correspondence नहीं होता—consistent सफलता तभी आती है जब *pramāṇa* सच में reality (*tattva*) को दिखाए।',
        },
        {
          id: 'u1_arg2',
          title: 'Elimination Argument for the Four Qualifiers of Pratyakṣa',
          proponent: 'Gautama & Vātsyāyana',
          sourceWork: 'Nyāyasūtra 1.1.4 & Nyāyabhāṣya',
          premises: [
            'P1 (Causal specificity): External perception requires the distinctive causal contact between sense organ and object (*indriyārtha-sannikarṣa*), distinguishing it from memory or inference whose common cause (*ātma–manas* contact) suffices without external sensory contact.',
            'P2 (Exclusion of verbal cognition): A sense-mediated apprehension accompanied by remembered word-associations is not produced by words; thus *avyapadeśyam* is needed to exclude *śābda-jñāna* (or linguistic dependence).',
            'P3 (Exclusion of error): Because *indriyārtha-sannikarṣa* can also produce illusory cognitions (e.g., desert sun-rays seen as water), *avyabhicāri* is needed to exclude *bhrama* / *viparyaya*.',
            'P4 (Exclusion of doubt): Because *indriyārtha-sannikarṣa* can also produce indeterminate wavering (e.g., "post or man?"), *vyavasāyātmakam* is needed to exclude *saṃśaya*.',
          ],
          bridgeRule:
            'Method of Definitional Qualification (*Lakṣaṇa-vyāvartakatva*): Each predicate in a realist *lakṣaṇa* removes a specific over-extension (*ativyāpti*) into non-perceptual or invalid cognitions.',
          conclusion:
            'Therefore, all four qualifiers (*indriyārtha-sannikarṣotpannam, avyapadeśyam, avyabhicāri, vyavasāyātmakam*) are jointly necessary and sufficient to define valid *pratyakṣa*.',
          classicObjection:
            'Dignāga objects that if perception is *avyapadeśya* (non-verbal/non-conceptual), it already cannot contain conceptual errors (*bhrama*) or conceptual doubts (*saṃśaya*), rendering *avyabhicāri* and *vyavasāyātmakam* superfluous; moreover, internal pleasure/pain lacks external *indriya* contact.',
          counterReply:
            'Vātsyāyana counters that (a) *manas* functions as an internal *indriya* covering pleasure/pain, and (b) because perceptual illusions (sun-rays as water) and perceptual doubts (post vs. man) occur directly during active sense-object contact, *avyabhicāri* and *vyavasāyātmakam* are indispensable to restrict the definition to *valid* (*pramā*) perception rather than all sensory states.',
          simpleSummaryHi:
            'Gautama के *pratyakṣa* की definition में चार qualifiers हैं: *indriyārtha-sannikarṣa* (sense-object contact), *avyapadeśya* (शब्दों पर निर्भर न होना), *avyabhicāri* (भ्रम न होना), और *vyavasāyātmaka* (पक्का निश्चय, न कि शक)। Dignāga पूछते हैं कि अगर *pratyakṣa* बिना concept के (*avyapadeśya*) है तो उसमें error या doubt कैसे होगा, और *manas* को छूट क्यों दी गई? Vātsyāyana जवाब देते हैं कि *manas* एक internal *indriya* है और sensory contact के बावजूद mirage जैसी ग़लती या ’खंभा या इंसान’ जैसा शक हो सकता है, इसलिए चारों शर्तें ज़रूरी हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Pramāṇa',
          transliteration: 'प्रमाण',
          tradition: 'Nyāya (NS 1.1.1, 1.1.3)',
          literalMeaning: 'Measure / instrument of true knowing (*pra-mā* + *-ana*)',
          technicalMeaning:
            'The distinctive instrumental cause (*upalabdhi-sādhana* / *karaṇa*) by which a knower (*pramātṛ*) obtains valid, non-erroneous cognition (*pramiti*) of an object (*prameya*).',
          simpleMeaningHi:
            'वह खास साधन (*karaṇa*) जिसके ज़रिए जानने वाला (*pramātṛ*) किसी चीज़ (*prameya*) का सही और बिना ग़लती वाला ज्ञान (*pramiti*) पाता है। इसका उल्टा *apramāṇa* या *pramāṇābhāsa* है जो भ्रम या शक पैदा करता है।',
          contrastTerm: 'Apramāṇa / Pramāṇābhāsa (pseudo-instrument yielding error or doubt)',
          sourceAnchor: 'Nyāyasūtra 1.1.1, 1.1.3 & Vātsyāyana-bhāṣya',
        },
        {
          term: 'Pravṛtti-sāmarthya',
          transliteration: 'प्रवृत्तिसामर्थ्य',
          tradition: 'Nyāya (Vātsyāyana-bhāṣya)',
          literalMeaning: 'Efficacy or fruitfulness of volitional activity',
          technicalMeaning:
            'The practical success of effort prompted by a cognition (obtaining what is desired or avoiding what is harmful), cited by Vātsyāyana to establish that *pramāṇa* is purposeful (*arthavat*).',
          simpleMeaningHi:
            'ज्ञान से प्रेरित काम की असली सफलता—यानी जो अच्छा है उसे पा लेना और जो नुकसानदेह है उससे बच जाना। Vātsyāyana इसी से साबित करते हैं कि *pramāṇa* बेकार नहीं बल्कि *arthavat* है, न कि *vipralambha* (धोखा)।',
          contrastTerm: 'Vipralambha / Visamvāda (frustration of effort in erroneous cognition)',
          sourceAnchor: 'Vātsyāyana-bhāṣya on Nyāyasūtra 1.1.1',
        },
        {
          term: 'Apavarga',
          transliteration: 'अपवर्ग',
          tradition: 'Nyāya (NS 1.1.2)',
          literalMeaning: 'Final release / completion / casting off',
          technicalMeaning:
            'The highest good (*niḥśreyasa*) consisting in absolute, irreversible cessation of *duḥkha* attained when *tattvajñāna* removes *mithyājñāna*, successively ending *doṣa, pravṛtti,* and *janma*.',
          simpleMeaningHi:
            'सबसे बड़ा लक्ष्य (*niḥśreyasa*), जिसमें *tattvajñāna* से *mithyājñāna* हटता है और क्रम से *doṣa, pravṛtti, janma* और *duḥkha* हमेशा के लिए खत्म हो जाते हैं। यह *saṃsāra* के बार-बार जन्म और दुख के चक्र का बिल्कुल उल्टा है।',
          contrastTerm: 'Saṃsāra / Duḥkha-santati (cyclic rebirth and suffering)',
          sourceAnchor: 'Nyāyasūtra 1.1.2 & Vātsyāyana-bhāṣya',
        },
        {
          term: 'Pramāṇa-samplava',
          transliteration: 'प्रमाणसंप्लव',
          tradition: 'Nyāya (Vātsyāyana-bhāṣya on NS 1.1.3)',
          literalMeaning: 'Confluence or convergence of means of knowledge',
          technicalMeaning:
            'The Nyāya thesis that different *pramāṇas* (e.g., *śabda, anumāna, pratyakṣa*) can successively apprehend and corroborate the very same object (such as fire or *ātman*).',
          simpleMeaningHi:
            'Nyāya का यह सिद्धांत कि अलग-अलग *pramāṇas* (जैसे *śabda, anumāna, pratyakṣa*) एक ही चीज़ (जैसे आग या *ātman*) को जानकर एक-दूसरे को confirm कर सकते हैं। यह बौद्धों के *pramāṇa-vyavasthā* (अलग-अलग बंटवारे) से अलग है।',
          contrastTerm: 'Pramāṇa-vyavasthā (strict division of objects among pramāṇas)',
          sourceAnchor: 'Vātsyāyana-bhāṣya on Nyāyasūtra 1.1.3',
        },
        {
          term: 'Vyavasāyātmaka',
          transliteration: 'व्यवसायात्मक',
          tradition: 'Nyāya (NS 1.1.4)',
          literalMeaning: 'Having the nature of definite ascertainment',
          technicalMeaning:
            'The fourth qualifier in Gautama’s definition of perception (*pratyakṣa*), specifying certitude/determinateness in order to exclude perceptual doubt (*saṃśaya*, e.g., "post or person?").',
          simpleMeaningHi:
            'Gautama के *pratyakṣa* की चौथी शर्त, जिसका मतलब है पक्का और साफ निश्चय। इसे *saṃśaya* (जैसे ’यह खंभा है या आदमी?’) वाले अनिश्चित शक को बाहर रखने के लिए जोड़ा गया है।',
          contrastTerm: 'Saṃśaya (indecisive wavering cognition) / Anadhyavasāya',
          sourceAnchor: 'Nyāyasūtra 1.1.4 & Vātsyāyana-bhāṣya',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: NYĀYA: DISCUSSION ON PRAMĀṆA-S
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Nyāya: Discussion on Pramāṇa-s',
      whatThisUnitCovers:
        'This unit examines the mature, systematic Nyāya-Vaiśeṣika account of knowledge in Annaṃbhaṭa’s *Tarkasaṃgraha* and auto-commentary *Tarkasaṃgraha-dīpikā* (trans. Athalye & Bodas 1974; Gopinath Bhattacharya 1994). It traces *buddhi* (*smṛti* vs. *anubhava*, *pramā* vs. *apramā*), the causal theory (*karaṇa*, three *kāraṇas*), *pratyakṣa* (*nirvikalpaka* vs. *savikalpaka* and the sixfold *laukika sannikarṣa*), *anumāna* (*vyāpti*, *upādhi*, *parāmarśa*, *pañcāvayava*, three *liṅgas*, and five *hetvābhāsas*), and *śabda* (*āptavākya*, *śakti*, *ākāṅkṣā*, *yogyatā*, *sannidhi*, and *tātparya*).',
      simpleIntro:
        'Once Nyāya has set out its big vision, how do you actually use its toolkit day to day? Annaṃbhaṭṭa’s Tarkasaṃgraha became India’s favorite handbook for training sharp minds. In this unit, we trace how ordinary awareness turns into true knowledge, explore the six subtle ways your senses can meet an object—whether seeing a jar directly or noticing the color inside it—and study Indian logic’s crown jewel: inference (anumāna), like deducing hidden fire on a distant hill from rising smoke, along with classic mistakes in reasoning and how sentences communicate meaning.',
      simpleIntroHi:
        'बड़े दार्शनिक सिद्धांत समझने के बाद सवाल उठता है कि तर्क की इस टूलकिट को रोज़मर्रा के सवालों पर कैसे इस्तेमाल करें? Annaṃbhaṭṭa की किताब **Tarkasaṃgraha** इसी वजह से भारतीय तर्कशास्त्र की सबसे मशहूर हैंडबुक बनी। इस unit में हम देखते हैं कि आम जागरूकता (*Buddhi*) कब सच्चा ज्ञान (*Pramā*) बनती है, हमारी आँखें किसी घड़े, उसके नीले रंग और उसके अभाव (*Abhāva*) तक छह अलग-अलग रास्तों (**Sixfold Sannikarṣa**) से कैसे पहुँचती हैं, और **Anumāna** (जैसे धुएँ से आग का अनुमान), तर्क की पाँच गलतियाँ (**Hetvābhāsas**) और वाक्य समझने के नियम (**Śābdabodha**) कैसे काम करते हैं।',
      readingGuides: [
        {
          citation: 'Athalye, Y. V., & Bodas, M. R. (1974). Tarkasaṃgraha (pp. 211–292, 327–359, 364–368).',
          simpleTakeaway:
            'Athalye and Bodas guide us through Annaṃbhaṭṭa’s clear manual of Indian logic. You learn why seeing a rope as a snake is error while seeing a jar as a jar is valid knowing, how inference spots universal connections like smoke-wherever-there-is-fire, how to catch five classic flaws in bad reasons, and what four rules make a spoken sentence make sense.',
          deepInsight:
            'The selected sections systematize Navya-Nyāya’s mature pramāṇa theory: the sixfold sensory contact (ṣaḍ-vidha-sannikarṣa) grounding determinate perception (savikalpaka); the invariable concomitance (vyāpti) and cognitive synthesis (parāmarśa) structuring the five-membered syllogism; five hetvābhāsas; and the four conditions of verbal comprehension (śābdabodha).',
          simpleTakeawayHi:
            'Athalye और Bodas हमें Annaṃbhaṭṭa के *Tarkasaṃgraha* की आसान और व्यवस्थित दुनिया में ले जाते हैं। यहाँ आप सीखते हैं कि रस्सी में साँप दिखना *Apramā* और घड़े को घड़ा समझना *Pramā* क्यों है, *Anumāna* कैसे ’जहाँ-जहाँ धुआँ, वहाँ-वहाँ आग’ जैसे पक्के रिश्ते (*Vyāpti*) पकड़ता है, खराब तर्कों की पाँच गलतियाँ कैसे पकड़ें, और किसी वाक्य को समझने के चार नियम क्या हैं।',
          deepInsightHi:
            'चुने गए हिस्से **Navya-Nyāya** की परिपक्व epistemology को व्यवस्थित करते हैं: **ṣaḍ-vidha-sannikarṣa** (छह तरह का संपर्क) जो *savikalpaka pratyakṣa* का आधार बनता है; **vyāpti** और **parāmarśa** पर टिका पाँच-अंगों वाला (*pañcāvayava*) अनुमान; पाँच **hetvābhāsas**; और **śābdabodha** की चार अनिवार्य शर्तें।',
        },
        {
          citation: 'Bhattacharya, G. (1994). Tarkasaṃgraha-dīpikā (pp. 168–243, 269–354, 374–403).',
          simpleTakeaway:
            'Annaṃbhaṭṭa wrote his own deeper follow-up commentary—the Dīpikā—to answer sharp objections, and Bhattacharya translates it with rich philosophical notes. Here we see why a mere stray remark cannot prove an argument, how subtle definitions of invariable connection guard against exceptions, and why Speaker’s Intention matters alongside grammar when interpreting words.',
          deepInsight:
            'The Dīpikā sharpens Annaṃbhaṭṭa’s primer to Navya-Nyāya rigor—defining pramā as tat-prakāraka-anubhava, defending the causal definition of karaṇa as vyāpāravat-asādhāraṇa-kāraṇa, refining vyāpti via absence of upādhi (vitiating conditions), and debating Nyāya’s inclusion of tātparya (speaker’s intention) in śabda-pramāṇa.',
          simpleTakeawayHi:
            'Annaṃbhaṭṭa ने अपने ही छोटे मैनुअल पर एक गहरी commentary—**Dīpikā**—लिखी, जिसे Bhattacharya ने उपयोगी नोट्स के साथ अनुवाद किया है। इसमें हम देखते हैं कि किसी बहस में अचानक याद आई बात *Karaṇa* क्यों नहीं बनती, *Vyāpti* की बारीक परिभाषा अपवादों से कैसे बचाती है, और शब्दों का अर्थ तय करने में बोलने वाले के इरादे (*Tātparya*) की क्या भूमिका है।',
          deepInsightHi:
            '*Dīpikā* शुरुआती परिभाषाओं को Navya-Nyāya की सख्ती तक ले जाती है: **pramā** को *tat-prakāraka-anubhava* के रूप में कसती है, **karaṇa** को *vyāpāravat-asādhāraṇa-kāraṇa* बताती है, **upādhi** (छिपी शर्त) के अभाव से *vyāpti* को परिष्कृत करती है, और **śabda-pramāṇa** में *tātparya* की ज़रूरत पर बहस करती है।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Buddhi, Yathārthānubhava (Pramā), and the Causal Theory of Karaṇa',
          tier: 'Basic',
          simpleBasicsHi:
            'Annaṃbhaṭṭa ज्ञान या **Buddhi** को आत्मा का वह गुण मानते हैं जो हमारे हर व्यवहार और बातचीत की जड़ है। वे *Buddhi* को दो हिस्सों में बाँटते हैं: याददाश्त (**Smṛti**) और ताज़ा अनुभव (**Anubhava**)। इनमें से सच्चा ज्ञान (**Pramā / Yathārthānubhava**) वही है जहाँ चीज़ को ठीक वैसे ही जाना जाए जैसी वह असल में है—जैसे घड़े को ’घड़ा’ जानना, न कि सीप को ’चाँदी’ समझना (*Apramā*)।',
          simpleDeepHi:
            'Annaṃbhaṭṭa सच निकली हुई *Smṛti* (याद) को भी *Pramā* से बाहर रखते हैं—क्योंकि जैसे फोटोकॉपी की सच्चाई असली फोटो पर निर्भर होती है, वैसे ही याद की सच्चाई पुराने *Anubhava* पर टिकी होती है। इसके अलावा वे हर **Pramāṇa** को **Karaṇa** (असाधारण और सबसे असरदार कारण, जिसमें मध्यवर्ती प्रक्रिया यानी *vyāpāra* हो) मानते हैं, और **Tarka** (विरोधी के तर्क को बेतुका साबित करने वाली कल्पना) को *Apramā* होने के बावजूद *Pramā* की मदद करने वाला बताते हैं।',
          layer1_whatIsIt:
            'Annaṃbhaṭa defines cognition (*buddhi / jñāna*) as a quality (*guṇa*) of the self that serves as the basis of all linguistic usage (*sarva-vyavahāra-hetu*). He divides *buddhi* into memory (*smṛti*) and presentative apprehension (*anubhava*), and defines valid knowledge (**pramā** = *yathārtha-anubhava*) as *"an apprehension of a property as belonging to an object that actually possesses it"* (*tadvati tat-prakārako ’nubhavaḥ*), produced by a special instrumental cause (*karaṇa*).',
          layer2_whyItMattersAndAnalogy:
            'Why does Annaṃbhaṭa exclude memory (*smṛti*) from *pramā* even when a memory is true? Think of a photocopy vs. an original photograph: if you correctly remember yesterday’s sunset, your memory’s truth depends entirely on yesterday’s original perception (*anubhava*), not on a fresh direct grasp of reality today. Similarly, *tadvati tat-prakāraka* captures truth cleanly: seeing *silver-ness* (*rajatatva*) in actual *silver* is *yathārtha*, whereas projecting *silver-ness* onto mother-of-pearl (*śukti*, which lacks silver) is invalid (*ayathārtha*).',
          layer3_deepMechanism:
            'Annaṃbhaṭa builds the epistemic foundation across three definitions in *Tarkasaṃgraha* & *Dīpikā*: **(1) *Smṛti* vs. *Anubhava*:** *Smṛti* is cognition produced solely by latent mental impressions (*saṃskāra-mātra-janyam*); *anubhava* is every cognition other than memory (*tad-bhinnam*). **(2) *Yathārtha* vs. *Ayathārtha*:** *Yathārtha-anubhava* (*pramā*) is *tadvati tat-prakārako ’nubhavaḥ*—an apprehension having *F* as its qualifier (*prakāra*) regarding a subject (*viśeṣya*) that actually possesses *F* (e.g., *"idam rajatam"* regarding real silver). *Ayathārtha-anubhava* (*apramā*) is *tad-abhāvavati tat-prakārakaḥ*—attributing *F* where *F* is absent (e.g., *"idam rajatam"* in mother-of-pearl), subdivided into doubt (*saṃśaya*), error (*viparyaya*), and counterfactual hypothetical reasoning (*tarka*). **(3) *Karaṇa* and *Kāraṇa*:** The special instrument of *pramā* is *pramāṇa*, defined as *asādhāraṇaṃ kāraṇaṃ karaṇam* (the uncommon/extraordinary cause—reconciled in *Dīpikā* as *vyāpāravad kāraṇa*, the cause operating through an intermediate function *vyāpāra*, like an axe operating via striking). A general *kāraṇa* is *kārya-niyata-pūrvavṛtti* (invariable antecedent, excluding *anyathāsiddha* irrelevancies like the potter’s father or donkey), classified into *samavāyi* (inherent, e.g., threads), *asamavāyi* (non-inherent, e.g., thread-conjunction), and *nimitta* (efficient, e.g., weaver/loom).',
          layer4_dialecticalObjections:
            'Advaita Vedānta and Mīmāṃsā object to excluding *smṛti* from *pramā*: if a true memory yields successful action (*pravṛtti-sāmarthya*), why deny it *pramā* status? And why define *pramā* without requiring novelty (*anadhigatatva*, as Bhāṭṭa Mīmāṃsā insists)? Annaṃbhaṭa’s *Dīpikā* defends excluding *smṛti* on two grounds: (a) common usage (*laukika-vyavahāra*) separates remembering from knowing via a *pramāṇa*, and (b) memory’s epistemic warrant is strictly derivative from prior *anubhava*. Meanwhile, Nyāya deliberately *omits* novelty (*anadhigatatva*) so that continuous perception (*dhārāvāhika-jñāna*—gazing steadily at a pot for five seconds) remains valid *pramā* in every moment!',
          layer5_expertFrontierAndTrap:
            'Look closely at the *Dīpikā*’s treatment of **continuous perception (*dhārāvāhika-jñāna*)** and **tarka**: **(a)** Why does Annaṃbhaṭa include *tarka* (reductio ad absurdum, e.g., *"If there were no fire, there would be no smoke"*) under *ayathārtha-anubhava*? Because *tarka* deliberately posits a false counterfactual (*āropya*) even while knowing it is false—thus it is non-valid *apramā* itself, yet serves as an indispensable *auxiliary helper* (*sahakārin*) to *pramāṇas* like *anumāna*! **(b)** Trap: Notice the three *kāraṇas* are NOT three *pramāṇas*—*pramāṇas* are **four** (*pratyakṣa, anumāna, upamāna, śabda*), and each is a *karaṇa* of its corresponding *pramā*.',
          primarySource: 'Tarkasaṃgraha & Tarkasaṃgraha-dīpikā (Athalye & Bodas 1974, pp. 211–240; Bhattacharya 1994, pp. 168–195)',
          recallAnchor: 'Buddhi → Smṛti vs. Anubhava → Yathārtha (tadvati tat-prakāraka) = Pramā → 4 Karaṇas (pramāṇas); Tarka = useful apramā.',
        },
        {
          id: 'u2_c2',
          name: 'Pratyakṣa: Nirvikalpaka, Savikalpaka, and the Sixfold Sannikarṣa',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Annaṃbhaṭṭa **Pratyakṣa** को दो स्तरों में देखते हैं: पहला **Nirvikalpaka** (शुरुआती धुंधला, नाम-जाति से रहित सीधा संपर्क) और दूसरा **Savikalpaka** (साफ ज्ञान, जहाँ हम नाम, गुण और जाति के साथ कहते हैं—’यह सफेद गाय है’)। पर सवाल यह है कि आँख ठोस घड़े से तो टकरा सकती है, लेकिन घड़े के ’रंग’, ’घड़ापन (*jāti*)’ या मेज़ पर घड़े की ’गैर-मौजूदगी (*Abhāva*)’ से कैसे संपर्क करेगी?',
          simpleDeepHi:
            'इसी गुत्थी को सुलझाने के लिए Nyāya **Sixfold Sannikarṣa** देता है: (1) घड़े से **Saṃyoga**, (2) घड़े के रंग से **Saṃyukta-samavāya**, (3) रंग के ’रंगत्व’ से **Saṃyukta-samaveta-samavāya**, (4) कान से शब्द के लिए **Samavāya**, (5) शब्द के ’शब्दत्व’ के लिए **Samaveta-samavāya**, और (6) खाली मेज़ पर घड़े के *Abhāva* को देखने के लिए **Viśeṣaṇa-viśeṣya-bhāva**। *Dīpikā* ईश्वर के नित्य ज्ञान को शामिल करने के लिए प्रत्यक्ष की परिभाषा को *jñānākaraṇakaṃ jñānam* (बिना किसी पूर्व-ज्ञान के होने वाला ज्ञान) तक बढ़ाती है।',
          layer1_whatIsIt:
            'Annaṃbhaṭa defines perceptual cognition (*pratyakṣa-jñāna*) as cognition generated by sense–object contact (*indriyārtha-sannikarṣa-janya*), and divides it into **nirvikalpaka** (indeterminate, *niṣprakāraka*—devoid of qualifier–qualificand structure) and **savikalpaka** (determinate, *saprakāraka*—grasping name, universal, quality, etc.). To explain how a physical sense organ perceives substances, qualities, universals, sounds, and absences, Nyāya posits **six distinct modes of ordinary contact (*laukika sannikarṣa*)**.',
          layer2_whyItMattersAndAnalogy:
            'How can an eye touch not only a blue jar (*dravya*), but also its blue color (*guṇa*), the universal "blueness" (*jāti*), and even the *absence* of a jar on an empty table (*abhāva*)? Obviously "blueness" and "absence" aren’t solid lumps colliding with your eyeball! Annaṃbhaṭa’s sixfold *sannikarṣa* works like a chain of electrical adapters: the eye directly touches the jar (*saṃyoga*), and through that bridge reaches whatever *inheres* in the jar (*samavāya*), whatever inheres in *that* quality (*samaveta-samavāya*), or whatever qualifies the empty table (*viśeṣaṇa-viśeṣya-bhāva*).',
          layer3_deepMechanism:
            'In *Tarkasaṃgraha* and *Dīpikā*: **(1) Definition refinement for *Īśvara*:** While *TS* defines *pratyakṣa* as *indriyārtha-sannikarṣajanyaṃ jñānam*, the *Dīpikā* notes this excludes *Īśvara*’s eternal non-sensory perception, proposing *jñānākaraṇakaṃ jñānam* ("cognition not mediated by another cognition as *karaṇa*") as the universal definition covering both human and divine perception. **(2) *Nirvikalpaka* vs. *Savikalpaka*:** *Nirvikalpaka* is *niṣprakāraka* (free of *viśeṣaṇa-viśeṣya-bhāva*, e.g., raw *"idam kiṃcit"* before classifying *"cow"*); *savikalpaka* is *saprakāraka* (predicative cognition, e.g., *"ḍittho ’yam, brāhmaṇo ’yam, śyāmo ’yam"*). Crucially, *Dīpikā* teaches that *nirvikalpaka* is **not introspectively perceptible (*atīndriya*)**—it is *inferred* because any qualified cognition ("This is a cow") presupposes an independent prior grasp of the qualifier (*gotva*). **(3) The Sixfold *Laukika Sannikarṣa*:** (i) **Saṃyoga** (Conjunction): eye perceiving a substance (*ghaṭa*) or *manas* perceiving *ātman*. (ii) **Saṃyukta-samavāya** (Inherence in the conjoined): eye perceiving *ghaṭa-rūpa* (color) or *ghaṭatva* (potness) inhering in the conjoined pot. (iii) **Saṃyukta-samaveta-samavāya** (Inherence in what inheres in the conjoined): eye perceiving *rūpatva* (colorness) inhering in *rūpa* which inheres in the pot. (iv) **Samavāya** (Inherence): ear (*śrotra*, which is bounded *ākāśa*) perceiving *śabda* (sound) directly inhering in *ākāśa*. (v) **Samaveta-samavāya** (Inherence in the inherent): ear perceiving *śabdatva* (soundness) inhering in sound. (vi) **Viśeṣaṇa-viśeṣya-bhāva** (Qualifier–qualificand relation): perceiving *abhāva* (e.g., *"bhūtale ghaṭābhāvaḥ"*—absence of pot qualifying the conjoined floor) and, in *Dīpikā*, perceiving *samavāya* itself!',
          layer4_dialecticalObjections:
            'Two rival schools attack Annaṃbhaṭa’s scheme from opposite directions: **(a) Grammarians & Viśiṣṭādvaita** deny *nirvikalpaka* altogether, arguing that every cognition is already linguistic or structured (*saprakāraka*). Annaṃbhaṭa’s *Dīpikā* replies via a strict causal rule: cognition of a qualified entity (*viśiṣṭa-jñāna*) requires prior knowledge of the qualifier (*viśeṣaṇa-jñāna*); to avoid infinite regress (*anavasthā*), the very first grasp of the qualifier must be unqualified (*nirvikalpaka*). **(b) Advaita Vedānta & Bhāṭṭa Mīmāṃsā** deny that *abhāva* (absence) can be perceived via sense-contact, positing a separate *pramāṇa*, *anupalabdhi* (non-apprehension). Nyāya counters that because our eyes perceive the empty floor *qualified* by absence (*viśeṣaṇa-viśeṣya-bhāva*) only when the floor is well-lit and eyes are open, *abhāva* perception depends causally on the sense organ (*indriya-anvaya-vyatireka*).',
          layer5_expertFrontierAndTrap:
            'Memorize these three **high-frequency exam traps** in *Tarkasaṃgraha*’s 6 *sannikarṣas*: **(1)** Perceiving **ghaṭatva** (potness, universal of a substance) is **Saṃyukta-samavāya** (2nd), NOT the 3rd, because *ghaṭatva* inheres directly in the pot; the 3rd (*Saṃyukta-samaveta-samavāya*) applies to *rūpatva* (universal of a quality/action inhering in the pot)! **(2)** Why is perceiving **śabda** (sound) **Samavāya** (4th) rather than *Saṃyoga*? Because the auditory organ (*śrotra*) IS *ākāśa* enclosed in the ear-cavity, and sound is a quality (*guṇa*) inhering directly in *ākāśa* (two substances can conjoin by *saṃyoga*, whereas a quality *inheres* via *samavāya*). **(3)** Remember that in *Dīpikā*, *nirvikalpaka* cannot be objectified by *anuvyavasāya* (introspective apperception), so it is *atīndriya* and known strictly by inference.',
          primarySource: 'Tarkasaṃgraha & Tarkasaṃgraha-dīpikā (Athalye & Bodas 1974, pp. 240–292; Bhattacharya 1994, pp. 195–243)',
          recallAnchor: '6 Sannikarṣas: (1) Saṃyoga→Pot, (2) Saṃyukta-samavāya→Color/Potness, (3) Saṃyukta-samaveta-samavāya→Colorness, (4) Samavāya→Sound, (5) Samaveta-samavāya→Soundness, (6) Viśeṣaṇa-viśeṣya→Abhāva/Samavāya.',
        },
        {
          id: 'u2_c3',
          name: 'Anumāna: Vyāpti, Parāmarśa, Three Liṅgas, and the Pañcāvayava Syllogism',
          tier: 'Advanced',
          simpleBasicsHi:
            '**Anumāna** (inference) में हम जानी हुई चीज़ (**Hetu**—जैसे धुआँ) के ज़रिए अनदेखी चीज़ (**Sādhya**—जैसे पहाड़ पर आग) का पक्का ज्ञान (**Anumiti**) पाते हैं। इसके लिए दो बातें जुड़नी चाहिए: एक पक्का नियम कि ’जहाँ-जहाँ धुआँ है, वहाँ-वहाँ आग होती है’ (**Vyāpti**), और यह देखना कि पहाड़ पर अभी धुआँ मौजूद है (**Pakṣadharmatā**)। जब दिमाग इन दोनों को जोड़कर सोचता है—’इस पहाड़ पर आग से जुड़ा हुआ धुआँ है’—तो इसी मानसिक जोड़ को **Parāmarśa** कहते हैं।',
          simpleDeepHi:
            '*Dīpikā* में *Vyāpti* को किसी **Upādhi** (छिपी हुई शर्त—जैसे आग से धुआँ निकलने के लिए ’गीले ईंधन’ की शर्त होना, पर धुएँ से आग के लिए कोई अतिरिक्त शर्त न होना) से मुक्त होना ज़रूरी बताया गया है। दूसरों को समझाने के लिए Nyāya पाँच कदमों वाला **Pañcāvayava Syllogism** (*Pratijñā, Hetu, Udāharaṇa, Upanaya, Nigamana*) और तीन तरह के *Liṅga* (**Anvayavyatireki, Kevalānvayi, Kevalavyatireki**) इस्तेमाल करता है।',
          layer1_whatIsIt:
            'In *Tarkasaṃgraha*, *anumāna* (inference) is the instrumental cause (*karaṇa*) of *anumiti* (inferential knowledge), where *anumiti* is cognition produced directly by **parāmarśa** ("subsumptive reflection"). *Parāmarśa* unites two logical pillars—**vyāpti** (invariable concomitance between reason *hetu* and probandum *sādhya*) and **pakṣadharmatā** (presence of *hetu* in the subject *pakṣa*)—into one decisive judgment: *"This hill possesses smoke invariably pervaded by fire."* Inference is split into *svārtha* (for oneself) and *parārtha* (demonstrated to others via the five-membered *pañcāvayava* syllogism).',
          layer2_whyItMattersAndAnalogy:
            'Why isn’t merely knowing "wherever there is smoke there is fire" plus seeing "there is smoke on the hill" enough without *parāmarśa*? Suppose you know the rule *vyāpti* from a textbook yesterday, and today you look at a hill and notice smoke—until your mind actively *connects* the rule to this very smoke (*"this smoke here on the hill is fire-pervaded"*), the conclusion doesn’t fire! Think of *vyāpti* as the loaded bullet, *pakṣadharmatā* as aiming at the target, and *parāmarśa* as pulling the trigger that discharges *anumiti*.',
          layer3_deepMechanism:
            'Annaṃbhaṭa’s inferential machinery operates across five layers: **(1) *Vyāpti* & *Upādhi*-freedom:** *TS* defines *vyāpti* simply as invariable co-existence (*yatra yatra dhūmas tatra tatrāgnir iti sāhacarya-niyamaḥ*). *Dīpikā* sharpens it to defeat counterexamples: *hetu-samānādhikaraṇātyantābhāvāpratiyogi-sādhya-sāmānādhikaraṇyam*—co-presence of *hetu* with a *sādhya* that is never the counterpositive of an absolute absence residing in the *hetu*’s locus (i.e., free of any vitiating condition *upādhi*). **(2) *Parāmarśa* & *Pakṣatā*:** *Parāmarśa* (*vyāpti-viśiṣṭa-pakṣadharmatā-jñāna*) synthesizes *vyāpti* and *pakṣadharmatā* as the immediate trigger (*vyāpāra*) of *anumiti*, provided *pakṣatā* holds (in *Dīpikā*: *siṣādhayiṣā-viraha-viśiṣṭa-siddhy-abhāvaḥ*—absence of prior certainty, unless accompanied by a fresh desire to prove). **(3) *Svārtha* vs. *Parārtha* (*Pañcāvayava*):** *Svārthānumāna* moves informally from repeated observation (*bhūyodarśana*) in a kitchen → perceiving smoke on the hill → *parāmarśa* → *anumiti*. *Parārthānumāna* persuades another using five members: (i) **Pratijñā** (*parvato vahnimān* — proposition), (ii) **Hetu** (*dhūmatvāt* — reason), (iii) **Udāharaṇa** (*yo yo dhūmavān sa sa vahnimān, yathā mahānasaḥ* — universal rule + corroborative instance), (iv) **Upanaya** (*tathā cāyam* — application of *vyāpti*-qualified reason to *pakṣa*, expressing *parāmarśa*!), and (v) **Nigamana** (*tasmāt tathā* — conclusion). **(4) Three kinds of *Liṅga* (*Hetu*):** (a) **Anvayavyatireki** (both positive *sapakṣa* kitchen and negative *vipakṣa* lake exist, e.g., smoke/fire); (b) **Kevalānvayi** (exclusively positive, zero *vipakṣa*, e.g., *"The pot is nameable because it is knowable, like cloth"*—everything is knowable/nameable!); (c) **Kevalavyatireki** (exclusively negative, zero *sapakṣa* outside *pakṣa*, e.g., *"Earth differs from the other elements because it has smell"*—whatever does not differ from them lacks smell, like water).',
          layer4_dialecticalObjections:
            'Two historic critiques confront Annaṃbhaṭa: **(1) Mīmāṃsā & Vedānta on *Parāmarśa*:** Advaita Vedānta (*Vedānta Paribhāṣā* Ch. 2) denies that *parāmarśa* is required as a third-step psychological synthesis; recalling *vyāpti* upon perceiving the *hetu* suffices directly for *anumiti*. Nyāya replies that without *parāmarśa* integrating the universal rule into the specific *pakṣa*-locus, *vyāpti-jñāna* and *pakṣadharmatā* remain two unlinked cognitions incapable of producing a unified conclusion. **(2) Buddhists (Dignāga/Dharmakīrti) on *Pañcāvayava* & *Kevalavyatireki*:** Buddhists compress the five-membered syllogism to just two or three members (dropping *pratijñā* and *nigamana* as repetitive) and reject *kevalānvayi* / *kevalavyatireki* when lacking genuine *sapakṣa–vipakṣa* duality. Nyāya retains all five *avayavas* because *parārthānumāna* is a pedagogical dialogue (*vāda*) stating the thesis (*pratijñā*), proof (*hetu-udāharaṇa-upanaya*), and confirmed result (*nigamana*), and defends *kevalānvayi/kevalavyatireki* as indispensable for global metaphysical predicates like *prameyatva* or definitions (*lakṣaṇa*).',
          layer5_expertFrontierAndTrap:
            'Beware three classic **Navya-Nyāya traps** in *Tarkasaṃgraha-dīpikā*: **(1)** Which item is the actual *karaṇa* of *anumiti* in *TS* vs. Navya-Nyāya? In *TS*, *parāmarśa* itself is defined as generating *anumiti*, while *liṅga-jñāna* is the *karaṇa* operating via *parāmarśa* as *vyāpāra* (or *parāmarśa* itself as immediate *karaṇa* in Navya-Nyāya—*Dīpikā* clarifies how *vyāpāravad* reconciles both!). **(2)** Distinguish **Pakṣa** (subject where *sādhya* is doubtful, e.g., hill), **Sapakṣa** (locus where *sādhya* is certainly present, e.g., kitchen), and **Vipakṣa** (locus where absence of *sādhya* is certain, e.g., lake). **(3)** Look closely at the *Kevalavyatireki* example (*"pṛthivī itarebhyo bhidyate gandhavattvāt"*): *only* earth has smell, so there is NO *sapakṣa* outside *pakṣa* (*earth* itself)—students routinely misclassify this as *asādhāraṇa savyabhicāra*, forgetting that *Kevalavyatireki* works validly via *vyatireka-vyāpti* (*yatra itara-bhedābhāvas tatra gandhābhāvaḥ*) whereas *asādhāraṇa* fails because it tries to prove a property that also belongs (or whose absence lacks *vyāpti*) unsuccessfully!',
          primarySource: 'Tarkasaṃgraha & Tarkasaṃgraha-dīpikā (Athalye & Bodas 1974, pp. 269–327, 327–345; Bhattacharya 1994, pp. 269–330)',
          recallAnchor: 'Vyāpti + Pakṣadharmatā → Parāmarśa → Anumiti | Pañcāvayava: Pratijñā, Hetu, Udāharaṇa, Upanaya (=Parāmarśa), Nigamana | 3 Liṅgas: Anvayavyatireki, Kevalānvayi, Kevalavyatireki.',
        },
        {
          id: 'u2_c4',
          name: 'The Five Hetvābhāsas and Nyāya Śabda-Pramāṇa (*Ākāṅkṣā, Yogyatā, Sannidhi, Tātparya*)',
          tier: 'Expert',
          simpleBasicsHi:
            'गलत या खोटे कारण (**Hetvābhāsas**) पाँच तरह के होते हैं जो *Anumiti* को रोक देते हैं: **Savyabhicāra** (ऐसा कारण जो बिना *Sādhya* के भी मिल जाए), **Viruddha** (जो उल्टा विपरीत बात साबित करे), **Satpratipakṣa** (जिसके सामने उतना ही मज़बूत उल्टा तर्क खड़ा हो), **Asiddha** (जिसका आधार ही झूठा हो), और **Bādhita** (जिसे प्रत्यक्ष जैसे ज़्यादा पक्के प्रमाण ने काट दिया हो)। वहीं **Śabda-pramāṇa** भरोसेमंद व्यक्ति की बात (**Āptavākya**) है।',
          simpleDeepHi:
            '*Dīpikā* में *Hetvābhāsa* की तकनीकी परिभाषा यह है कि उसकी सही पहचान सीधे *Anumiti* को रोकने की ताकत रखती है। दूसरी तरफ, किसी वाक्य से अर्थ निकलने (**Śābdabodha**) के लिए चार शर्तें ज़रूरी हैं: **Ākāṅkṣā** (शब्दों की आपसी अधूरेपन की माँग), **Yogyatā** (तार्किक मेल, जैसे ’आग से सींचना’ बेमेल है), **Sannidhi** (शब्दों का सही समय पर पास-पास बोला जाना), और *Dīpikā* के अनुसार **Tātparya** (बोलने वाले का इरादा—जैसे भोजन के समय ’सैंधव लाओ’ का मतलब नमक होगा, घोड़ा नहीं)।',
          layer1_whatIsIt:
            'Annaṃbhaṭa concludes his epistemology by cataloging the five **hetvābhāsas** (pseudo-reasons or logical fallacies that block inference: *savyabhicāra, viruddha, satpratipakṣa, asiddha, bādhita*) and analyzing **śabda-pramāṇa** as *āptavākya* (the statement of a trustworthy speaker), whose sentence-meaning comprehension (*śābdabodha*) requires syntactic expectancy (*ākāṅkṣā*), semantic compatibility (*yogyatā*), contiguity (*sannidhi*), and speaker’s purport (*tātparya*).',
          layer2_whyItMattersAndAnalogy:
            'Inferential errors don’t just fail randomly—they fail for five distinct structural reasons, just as a bridge fails if its pillars are missing (*asiddha*), built in the wrong direction (*viruddha*), matched by a stronger opposing load (*satpratipakṣa*), wobbling unpredictably (*savyabhicāra*), or already washed away by a visible flood (*bādhita*). Likewise, words strung together don’t automatically make a sentence: "cow, horse, man" lacks grammatical hunger (*ākāṅkṣā*); "sprinkles with fire" violates physical sense (*yogyatā*); speaking one word every two hours breaks mental glue (*sannidhi*); and "bring *saindhava*" (salt or horse!) stays ambiguous without knowing the speaker’s context (*tātparya*).',
          layer3_deepMechanism:
            '**(A) The Five *Hetvābhāsas* (each obstructing *anumiti* via *Dīpikā*’s principle *anumiti-pratibandhaka-yathārtha-jñāna-viṣayatva*):** **(1) *Savyabhicāra* (Irregular / *Anaikāntika*):** Three subtypes—*Sādhāraṇa* (too wide: present in *vipakṣa*, e.g., *"hill has fire because it is knowable"*), *Asādhāraṇa* (too narrow: absent from *both sapakṣa and vipakṣa*, present *only* in *pakṣa*, e.g., *"sound is eternal because of soundness"*), *Anupasaṃhārin* (non-exclusive: *pakṣa* encompasses everything, leaving neither *sapakṣa* nor *vipakṣa*, e.g., *"all things are non-eternal because knowable"*). **(2) *Viruddha* (Contradictory):** *Hetu* is pervaded by *sādhyābhāva* (proves the opposite! e.g., *"sound is eternal because it is produced"*—producedness entails non-eternity). **(3) *Satpratipakṣa* (Counterbalanced):** Another valid *hetu* proves *sādhyābhāva* (e.g., *"sound is eternal because audible"* vs. *"sound is non-eternal because produced"*). **(4) *Asiddha* (Unproved):** Three subtypes—*Āśrayāsiddha* (subject lacks locus: *"sky-lotus is fragrant"*), *Svarūpāsiddha* (reason absent from subject: *"sound is a quality because visible"*), *Vyāpyatvāsiddha* (reason has an *upādhi*, i.e., *sādhyavyāpaka* but *sādhanāvyāpaka*: *"hill has smoke because it has fire"* fails because *ārdrendhana-saṃyoga* [wet fuel] pervades smoke without pervading fire!). **(5) *Bādhita* (Sublated):** *Sādhyābhāva* in *pakṣa* is already established by another *pramāṇa* (*pramāṇāntara*), e.g., *"fire is cold because it is a substance"* (refuted by tactile perception).\n**(B) *Śabda* in *TS* & *Dīpikā*:** *Āptavākyaṃ śabdaḥ*, where *āpta* is *yathārtha-vaktā* (truthful knower). A *pada* possesses *śakti* (*Īśvarecchā*: God’s convention *"From this word let this meaning be understood"*). Sentence comprehension requires *ākāṅkṣā* (mutual syntactic expectancy, missing in *"gaur aśvaḥ puruṣo hastī"*), *yogyatā* (*arthābādha*, missing in *"vahninā siñcati"*), *sannidhi* (uninterrupted utterance), and—emphasized in *Dīpikā*—**tātparya** (*tat-pratītīcchayoccāritatvam*, speaker’s intended purport, disambiguating homonyms like *"saindhavam ānaya"* at a meal vs. before battle). Sentences are *Vaidika* (wholly authoritative because uttered by *Īśvara*) or *Laukika* (valid only when spoken by an *āpta*).',
          layer4_dialecticalObjections:
            'Advaita Vedānta (*Vedānta Paribhāṣā* Ch. 4, Unit 4) challenges Nyāya’s *śabda* theory at two critical joints: **(1)** Nyāya makes *śakti* dependent on *Īśvarecchā* and Vedic validity dependent on *Īśvara* as *āpta* author (*pauruṣeya*), which Advaita rejects to preserve Vedic *apauruṣeyatva*. **(2)** Defining *tātparya* as speaker’s desire (*vaktur icchā*) leaves *apauruṣeya* sentences or parrot-spoken truths inexplicable. Meanwhile, Vaiśeṣika attempts to collapse *śabda* into *anumāna* (inferring the speaker’s trustworthy intention from spoken words). Annaṃbhaṭa’s *Dīpikā* defends *śabda*’s irreducibility: verbal comprehension grasps word-meanings directly via *śakti* plus *ākāṅkṣā-yogyatā-sannidhi*, without needing a formal inferential *liṅga-parāmarśa* of the speaker’s psychology.',
          layer5_expertFrontierAndTrap:
            'Note two high-yield **exam traps**: **(1)** Distinguish **Bādhita** from **Viruddha** and **Satpratipakṣa**: in *Viruddha*, the *hetu itself* (*kṛtakatva*) establishes *sādhyābhāva*; in *Satpratipakṣa*, a *rival hetu* counterbalances it; in *Bādhita* (*"fire is cold because it is a substance"*), the *hetu* (*dravyatva*) is harmlessly present in cold things like water, yet the *sādhya* (*coldness*) is directly overturned by *another pramāṇa* (tactile perception of heat)! **(2)** Look at *Tarkasaṃgraha* vs. *Dīpikā* on *Tātparya*: *Tarkasaṃgraha*’s root text lists **three** causes of *vākyārtha-jñāna* (*ākāṅkṣā, yogyatā, sannidhi*), whereas Annaṃbhaṭa adds **tātparya-jñāna** explicitly in the *Dīpikā* (using *"saindhavam ānaya"*), explaining why both "three" (root text) and "four" (with *Dīpikā*) appear in DU questions!',
          primarySource: 'Tarkasaṃgraha & Tarkasaṃgraha-dīpikā (Athalye & Bodas 1974, pp. 345–368; Bhattacharya 1994, pp. 330–354, 374–403)',
          recallAnchor: '5 Hetvābhāsas: Savyabhicāra (3), Viruddha, Satpratipakṣa, Asiddha (3: Āśraya/Svarūpa/Vyāpyatva=upādhi), Bādhita | Śabda: Āptavākya + Ākāṅkṣā, Yogyatā, Sannidhi (+ Dīpikā Tātparya: saindhava).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_arg1',
          title: 'Annaṃbhaṭa’s Regress-Avoidance Proof for Nirvikalpaka Pratyakṣa',
          proponent: 'Annaṃbhaṭa',
          sourceWork: 'Tarkasaṃgraha-dīpikā on Pratyakṣa (Bhattacharya 1994, pp. 210–218)',
          premises: [
            'P1 (Law of Qualified Cognition): Every determinate, qualified perceptual judgment (*viśiṣṭa-jñāna*, e.g., "This is a cow" = *gauḥ*, qualified by *gotva*) requires a prior cognition of its qualifier (*viśeṣaṇa-jñāna*, namely *gotva*).',
            'P2 (Dilemma on the prior grasp of *gotva*): If that prior cognition of the qualifier (*gotva*) were itself qualified (*savikalpaka*, e.g., *gotva* qualified by *gotvatva* or inherence), it would require yet another prior qualifier cognition.',
            'P3 (Prohibition of Infinite Regress): A sequence of infinite prior qualifier cognitions (*anavasthā*) would make any first determinate perception impossible.',
          ],
          bridgeRule:
            'Causal Priority Rule for *Viśiṣṭa-buddhi* + Exclusion of *Anavasthā* (Infinite Regress).',
          conclusion:
            'Therefore, there must exist a non-introspectable (*atīndriya*), unqualified first perceptual cognition (*nirvikalpaka* = *niṣprakāraka*) grasping bare elements prior to *savikalpaka* synthesis.',
          classicObjection:
            'Grammarians and Viśiṣṭādvaitins object that we never experience a completely bare, qualifier-free cognition (*niṣprakāraka*); every awareness we ever introspect already carries some distinguishing feature (*idam ittham*).',
          counterReply:
            'Annaṃbhaṭa agrees in his *Dīpikā* that *nirvikalpaka* is never grasped by introspective apperception (*anuvyavasāya*)—that is precisely why it is *atīndriya* (imperceptible) and known strictly by inference from the causal requirement of *viśiṣṭa-jñāna*!',
          simpleSummaryHi:
            'Annaṃbhaṭa तर्क देते हैं कि हर qualified perception (*viśiṣṭa-jñāna*, जैसे ’यह गाय है’) के लिए पहले qualifier (*gotva*) का ज्ञान होना ज़रूरी है; अगर वह पहला ज्ञान भी qualified हो, तो एक अंतहीन कड़ी (*anavasthā* / infinite regress) बन जाएगी। Grammarians और Viśiṣṭādvaitins कहते हैं कि हमें कभी कोई qualifier-free ज्ञान महसूस नहीं होता, पर Annaṃbhaṭa *Dīpikā* में मानते हैं कि *nirvikalpaka* (*niṣprakāraka*) *atīndriya* होता है—यह सीधे *anuvyavasāya* में नहीं दिखता, बल्कि regress रोकने के लिए इसे मानना ज़रूरी है।',
        },
        {
          id: 'u2_arg2',
          title: 'Exclusion of Upādhi and the Vyāpyatvāsiddha Fallacy',
          proponent: 'Annaṃbhaṭa',
          sourceWork: 'Tarkasaṃgraha-dīpikā on Anumāna & Hetvābhāsa',
          premises: [
            'P1 (Definition of *Upādhi*): An *upādhi* (vitiating adventitious condition) is a property *U* that invariably accompanies the probandum (*sādhya-vyāpaka*) while failing to invariably accompany the proposed reason (*sādhana-avyāpaka*).',
            'P2 (Application to the flawed fire-to-smoke inference): In *"The hill has smoke because it has fire,"* wet-fuel contact (*ārdrendhana-saṃyoga*) invariably accompanies smoke (no smoke exists without wet fuel), yet fails to accompany fire (red-hot iron balls have fire without wet fuel).',
            'P3 (Vitiation of *Vyāpti*): Whenever an *upādhi* exists, the *sādhya* follows the *upādhi* rather than the bare *hetu*, meaning fire exists alongside absolute absence of smoke (*hetu-samānādhikaraṇa-atyantābhāva*).',
          ],
          bridgeRule:
            'Presence of an *Upādhi* falsifies *Anupādhikatva* (unconditional concomitance) required by *Dīpikā*’s refined definition of *vyāpti*.',
          conclusion:
            'Therefore, *"The hill has smoke because it has fire"* commits **vyāpyatvāsiddha** (a subtype of *asiddha hetvābhāsa*), whereas the converse (*"fire because of smoke"*) has no *upādhi* and validly supports *parāmarśa*.',
          classicObjection:
            'Why not simply demand an exhaustive enumeration of every future fire–smoke pair by perception instead of invoking an *upādhi* test?',
          counterReply:
            'Because exhaustively perceiving all past, present, and future particulars is impossible without *sāmānyalakṣaṇa* contact; checking for *upādhis* via *tarka* (counterfactual testing where fire appears without smoke, as in a red-hot iron ball) provides a rigorous logical filter that eliminates spurious generalizations.',
          simpleSummaryHi:
            '*Upādhi* एक ऐसी extra condition है जो *sādhya* के साथ तो हमेशा रहती है पर *hetu* के साथ हमेशा नहीं रहती—जैसे ’पहाड़ पर धुआँ है क्योंकि वहाँ आग है’ में ’गीली लकड़ी का संपर्क’ (*ārdrendhana-saṃyoga*) धुएँ के साथ हमेशा रहता है पर हर आग में नहीं। इसलिए यहाँ *vyāpti* टूट जाती है और यह **vyāpyatvāsiddha** fallacy बनती है। अगर कोई पूछे कि हम हर past-future आग-धुआँ को गिनकर क्यों न चेक कर लें, तो जवाब है कि सारे cases सीधे देखना संभव नहीं, इसलिए *upādhi* test ही *vyāpti* की असली परीक्षा है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Yathārthānubhava (Pramā)',
          transliteration: 'यथार्थानुभव (प्रमा)',
          tradition: 'Nyāya-Vaiśeṣika (*Tarkasaṃgraha*)',
          literalMeaning: 'Apprehension conforming to the object as it is',
          technicalMeaning:
            'Valid presentative knowledge (*tadvati tat-prakārako ’nubhavaḥ*)—cognizing a property (*prakāra*) as residing in a locus (*viśeṣya*) that actually possesses it, excluding *smṛti* and *apramā*.',
          simpleMeaningHi:
            'जैसी चीज़ असल में है वैसा ही सीधा अनुभव (*tadvati tat-prakārako ’nubhavaḥ*), जैसे असली चाँदी में चाँदीपन जानना। इसमें *smṛti* (याददाश्त) और *apramā* (शक, भ्रम, तर्क) शामिल नहीं होते।',
          contrastTerm: 'Ayathārthānubhava (Apramā: saṃśaya, viparyaya, tarka) / Smṛti',
          sourceAnchor: 'Tarkasaṃgraha & Dīpikā (Buddhi section)',
        },
        {
          term: 'Sannikarṣa',
          transliteration: 'सन्निकर्ष',
          tradition: 'Nyāya-Vaiśeṣika (*Tarkasaṃgraha*)',
          literalMeaning: 'Close contact / operational connection',
          technicalMeaning:
            'The sixfold ordinary relation (*saṃyoga, saṃyukta-samavāya, saṃyukta-samaveta-samavāya, samavāya, samaveta-samavāya, viśeṣaṇa-viśeṣya-bhāva*) linking a sense organ to substances, qualities, universals, sounds, or absences.',
          simpleMeaningHi:
            'इंद्रिय और विषय के बीच छह तरह के सामान्य संपर्क (*saṃyoga, saṃyukta-samavāya, saṃyukta-samaveta-samavāya, samavāya, samaveta-samavāya, viśeṣaṇa-viśeṣya-bhāva*)। इनके ज़रिए हम चीज़ें, गुण, जाति, शब्द और अभाव (*abhāva*) देखते-सुनते हैं, जो *alaukika-sannikarṣa* से अलग हैं।',
          contrastTerm: 'Alaukika-sannikarṣa (extraordinary contact) / Aprāpyakāritva',
          sourceAnchor: 'Tarkasaṃgraha & Dīpikā (Pratyakṣa section)',
        },
        {
          term: 'Parāmarśa',
          transliteration: 'परामर्श',
          tradition: 'Nyāya (*Tarkasaṃgraha*)',
          literalMeaning: 'Subsumptive reflection / third-order consideration',
          technicalMeaning:
            'The synthesized judgment *vyāpti-viśiṣṭa-pakṣadharmatā-jñāna* ("This hill has smoke invariably pervaded by fire") that acts as the immediate cause (*vyāpāra*) generating *anumiti*.',
          simpleMeaningHi:
            'वह जुड़वाँ ज्ञान (*vyāpti-viśiṣṭa-pakṣadharmatā-jñāna*)—जैसे ’इस पहाड़ पर ऐसा धुआँ है जो हमेशा आग के साथ रहता है’—जो सीधे *anumiti* पैदा करता है। यह सिर्फ अलग से *vyāpti* याद करने (*kevala-vyāpti-smaraṇa*) से आगे की स्टेज है।',
          contrastTerm: 'Kevala-vyāpti-smaraṇa (bare recollection of concomitance without pakṣa-synthesis)',
          sourceAnchor: 'Tarkasaṃgraha & Dīpikā (Anumāna section)',
        },
        {
          term: 'Hetvābhāsa',
          transliteration: 'हेत्वाभास',
          tradition: 'Nyāya (*Tarkasaṃgraha*)',
          literalMeaning: 'That which appears like a valid reason (*hetu*) but is not',
          technicalMeaning:
            'A logical fallacy of the inferential mark—in *Dīpikā*, an object of true cognition that obstructs *anumiti* (*anumiti-pratibandhaka*)—comprising five classes: *savyabhicāra, viruddha, satpratipakṣa, asiddha, bādhita*.',
          simpleMeaningHi:
            'दिखने में सही *hetu* जैसा पर असल में दोषपूर्ण तर्क, जिसे *Dīpikā* में *anumiti* को रोकने वाला कारण कहा गया है। इसके पाँच प्रकार हैं (*savyabhicāra, viruddha, satpratipakṣa, asiddha, bādhita*), जो सही *sad-hetu* से अलग हैं।',
          contrastTerm: 'Sad-hetu (sound inferential mark fulfilling the five conditions)',
          sourceAnchor: 'Tarkasaṃgraha & Dīpikā (Hetvābhāsa section)',
        },
        {
          term: 'Ākāṅkṣā',
          transliteration: 'आकाङ्क्षा',
          tradition: 'Nyāya (*Tarkasaṃgraha*)',
          literalMeaning: 'Desire / syntactic expectancy',
          technicalMeaning:
            'The structural inability of a word to produce a complete relational sentence-meaning without another completing word (*padasya padāntara-vyatireka-prayuktānvayānanubhāvakatvam*), first condition of *śābdabodha*.',
          simpleMeaningHi:
            'एक शब्द की दूसरे पूरक शब्द के बिना पूरा वाक्य-अर्थ न बना पाने की ज़रूरत, जो *śābdabodha* की पहली शर्त है। यह *yogyatā* (अर्थ की संगति) और *sannidhi* (शब्दों की नज़दीकी) के साथ काम करती है।',
          contrastTerm: 'Yogyatā (semantic fitness) / Sannidhi (contiguity)',
          sourceAnchor: 'Tarkasaṃgraha & Dīpikā (Śabda section)',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: BUDDHISM: ON PERCEPTION
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Buddhism: On Perception',
      whatThisUnitCovers:
        'This unit studies Dignāga’s revolutionary Buddhist epistemology in Chapter 1 (*Pratyakṣa-pariccheda*) of the *Pramāṇasamuccaya* with his *Svavṛtti* (trans. & annotated by Masaaki Hattori 1969, pp. 25–41). It traces the radical reduction of *pramāṇas* to perception and inference matching the dualism of *svalakṣaṇa* and *sāmānyalakṣaṇa* (*pramāṇa-vyavasthā*), Dignāga’s definition *pratyakṣaṃ kalpanāpoḍham*, the fivefold *kalpanā*, the four types of perception including *svasaṃvedana* and *pramāṇa = pramāṇa-phala*, and his incisive refutation of Nyāya’s *indriyārtha-sannikarṣa* and real universals.',
      simpleIntro:
        'Imagine hearing a sharp click before your mind even names it as a door latch, or feeling a flash of warmth before thinking, ah, sunlight. The Buddhist philosopher Dignāga insists that only that raw, wordless first instant counts as pure perception! The moment you attach names, categories, or memories—calling it a brown wooden door—you have already left direct reality and entered mental construction. In this unit, we watch Dignāga overturn Nyāya realism: cutting the reliable ways of knowing down to just two (pure perception and inference) and launching a dazzling critique of words, universals, and sense-contact.',
      simpleIntroHi:
        'कल्पना कीजिए कि दरवाज़े की कुंडी खुलने की तेज़ ’क्लिक’ आवाज़ आपके कान में पड़ी, इससे पहले कि आपका दिमाग सोच पाए—’अरे, दरवाज़ा खुला।’ Buddhist दार्शनिक **Dignāga** कहते हैं कि बस वही पहला, शब्दों और लेबल्स से खाली शुद्ध पल ही असली **Perception** (*Pratyakṣa*) है! जैसे ही आप किसी अनुभव को ’गाय’, ’सफेद’ या ’भूरा दरवाज़ा’ नाम देते हैं, आप असली यथार्थ से हटकर दिमाग की बनाई दुनिया में चले जाते हैं। इस unit में हम देखते हैं कि Dignāga कैसे Nyāya के चार *Pramāṇas* को काटकर सिर्फ दो कर देते हैं और शब्दों, जातियों (*Universals*) और *Sannikarṣa* की तीखी आलोचना करते हैं।',
      readingGuides: [
        {
          citation: 'Hattori, M. (1969). Dignāga on Perception (pp. 25–41).',
          simpleTakeaway:
            'Hattori translates Dignāga’s revolutionary opening chapter, which defines perception simply as knowing completely free of mental labeling (kalpanāpoḍha). You directly sense unique, momentary particulars—this exact warm flash here and now—whereas naming things like cow or fire belongs to inference and concepts. Dignāga even argues that awareness directly knows itself as it happens.',
          deepInsight:
            'Dignāga’s Pramāṇasamuccaya (Ch. 1) establishes pramāṇa-vyavasthā (strict epistemic division of labor): perception grasps unique momentary particulars (svalakṣaṇa), while inference grasps constructed universals (sāmānyalakṣaṇa). Rejecting Nyāya’s external real universals and sixfold sannikarṣa, Dignāga posits non-dual self-cognition (svasaṃvedana) and the identity of cognitive instrument (pramāṇa) with its result (phala).',
          simpleTakeawayHi:
            'Masaaki Hattori का यह अनुवाद Dignāga के क्रांतिकारी पहले अध्याय को सामने लाता है, जहाँ Perception की सीधी परिभाषा है: **Kalpanāpoḍha**—यानी मानसिक लेबल और कल्पना से पूरी तरह आज़ाद ज्ञान। आप सीधे एक अनोखे, पल भर के वास्तविक अनुभव को महसूस करते हैं, जबकि ’गाय’ या ’आग’ जैसे नाम और श्रेणियाँ Inference के हिस्से हैं। Dignāga यह भी बताते हैं कि हर ज्ञान अपने आप को खुद उसी पल जान लेता है।',
          deepInsightHi:
            'Dignāga का *Pramāṇasamuccaya* (Ch. 1) **pramāṇa-vyavasthā** (ज्ञान के साधनों का सख्त बंटवारा) स्थापित करता है: *pratyakṣa* केवल अनोखे क्षणिक विशेष (**svalakṣaṇa**) को पकड़ता है, जबकि *anumāna* मन-गढ़ंत सामान्यों (**sāmānyalakṣaṇa**) पर काम करता है। Nyāya की बाहरी *jāti* और *sannikarṣa* को खारिज करते हुए वे **svasaṃvedana** (स्व-संवेदन) और *pramāṇa* तथा *phala* की एकता सिद्ध करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Pramāṇa-Dvaividhya, Svalakṣaṇa vs. Sāmānyalakṣaṇa, and Pramāṇa-Vyavasthā',
          tier: 'Basic',
          simpleBasicsHi:
            '*Pramāṇasamuccaya* में Dignāga चार या छह *Pramāṇas* को घटाकर सिर्फ **दो** कर देते हैं: **Pratyakṣa** और **Anumāna**। क्यों? क्योंकि दुनिया में जानने लायक चीज़ें (*Prameya*) भी सिर्फ दो ही तरह की हैं: एक, अनोखा और पल-भर का ठोस सच जिसे नाम नहीं दिया जा सकता (**Svalakṣaṇa**—जैसे अभी जलती चिंगारी की वास्तविक तपन); और दूसरा, दिमाग द्वारा बनाए गए सामान्य वर्ग (**Sāmānyalakṣaṇa**—जैसे आम ’आग’ शब्द)।',
          simpleDeepHi:
            'Nyāya जहाँ *Pramāṇa-samplava* (कई साधनों का एक ही चीज़ पर मिलना) मानता है, वहीं Dignāga सख्त **Pramāṇa-vyavasthā** लागू करते हैं: *Pratyakṣa* कभी सामान्य शब्दों को नहीं छू सकता, और *Anumāna* कभी अनोखे *Svalakṣaṇa* को सीधे नहीं पकड़ सकता। उनके अनुसार *Śabda* और *Upamāna* कोई अलग साधन नहीं हैं, बल्कि वे *Anumāna* के भीतर ही सिमट जाते हैं।',
          layer1_whatIsIt:
            'In *Pramāṇasamuccaya* 1.2–1.3, Dignāga cuts the traditional Indian list of four or six *pramāṇas* down to **exactly two**: perception (*pratyakṣa*) and inference (*anumāna*). Why two? Because reality offers **exactly two mutually exclusive kinds of knowable objects (*prameya-dvaividhya*)**: the unique, unrepeatable, momentary particular (**svalakṣaṇa**) and the generalized conceptual universal (**sāmānyalakṣaṇa**)—each accessible by one and only one instrument (**pramāṇa-vyavasthā**).',
          layer2_whyItMattersAndAnalogy:
            'Think of the difference between feeling an actual spark burn your skin right now and thinking the word "fire." The actual spark (*svalakṣaṇa*) exists for a flash at one exact point in space-time, burns with causal efficacy (*arthakriyākāritva*), and has no duplicate anywhere; no sentence or syllogism can ever replicate that raw sensation. Conversely, the shared label "fire" (*sāmānyalakṣaṇa*) applies across campfires, candles, and stars precisely because the mind constructs a general class. Sensation touches the concrete flash; thought maps general labels—never do the two switch objects.',
          layer3_deepMechanism:
            'Dignāga grounds his two-pramāṇa architecture on strict ontological–epistemic symmetry (*PS* 1.2cd–1.3ab): **(1) *Prameya* duality:** Every possible object of cognition is either *svalakṣaṇa* ("self-characterized," unique in space, time, and form, beyond words) or *sāmānyalakṣaṇa* ("generally characterized," shared across instances, expressible in language). There is NO third hybrid object like a Nyāya "substance qualified by a real universal." **(2) Strict *Pramāṇa-vyavasthā*:** Perception apprehends *only* the *svalakṣaṇa*; inference apprehends *only* the *sāmānyalakṣaṇa*. Thus *śabda* (verbal testimony) and *upamāna* (comparison) collapse into *anumāna* because words and similarities traffic purely in generalized concepts (*sāmānyalakṣaṇa*), never raw momentary particulars. **(3) Why recognition (*pratyabhijñā*) is NOT a hybrid third *pramāṇa*:** When you look at a fire you previously inferred and say "This is that fire," your senses only grasp the fresh momentary *svalakṣaṇa*, while memory and thought (*vikalpa*) supply the connecting universal—so no single *pramāṇa* crosses the border (*samplava* is an illusion).',
          layer4_dialecticalObjections:
            'Nyāya–Vaiśeṣika (Vātsyāyana’s *pramāṇa-samplava*) protests that everyday experience proves convergence: we *hear* about fire, *infer* fire from smoke, and *see* the same fire, and we directly *see* both the jar and its universal *jarness* (*ghaṭatva*) together! Dignāga’s school counters that Nyāya mistakes a rapid mental *synthesis* for pure sensation: the eye never touches a timeless universal *ghaṭatva* spanning past and future jars; it receives an unrepeatable flash of visual data, upon which conceptual thought immediately superimposes the generalized category (*sāmānyalakṣaṇa*) via exclusion of non-jars (*apoha*). Calling both "the same object" confuses the raw particular with a conceptual construct.',
          layer5_expertFrontierAndTrap:
            'Watch two crucial **Unit 3 exam distinctions**: **(1)** In Dignāga’s *pramāṇa-vyavasthā*, **perception and inference are NOT both valid on the same entity** (*contra* Nyāya’s *pramāṇa-samplava*); they have watertight, non-overlapping object domains (*svalakṣaṇa* vs. *sāmānyalakṣaṇa*). **(2)** Why does Dignāga say *svalakṣaṇa* is *indescribable*? Because every word operates via generality (*sāmānya* / *apoha*—excluding the opposite), so the moment you name a sensation "blue" or "fire," you have already stepped out of *pratyakṣa* into *kalpanā* / *anumāna*!',
          primarySource: 'Pramāṇasamuccaya 1.2–1.3ab & Svavṛtti (Hattori 1969, pp. 24–25)',
          recallAnchor: '2 Prameyas (Svalakṣaṇa vs. Sāmānyalakṣaṇa) → 2 Pramāṇas (Pratyakṣa vs. Anumāna) → strict Pramāṇa-vyavasthā (śabda & upamāna collapse into anumāna).',
        },
        {
          id: 'u3_c2',
          name: 'Pratyakṣa as Kalpanāpoḍha, the Fivefold Kalpanā, and the Abhrānta Question',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Dignāga की मशहूर परिभाषा है: **Pratyakṣaṃ kalpanāpoḍham**—यानी Perception वह है जो **Kalpanā** (मानसिक जोड़-तोड़ और शब्दों के लेबल) से पूरी तरह खाली हो। जब आप मैदान में देखते हैं, तो कुछ ही मिलीसेकंड में आपका दिमाग पाँच तरह के लेबल चिपका देता है: नाम (*Nāma*—जैसे ’डिट्ठ’), जाति (*Jāti*—’गाय’), गुण (*Guṇa*—’सफेद’), क्रिया (*Kriyā*—’चरना’) और द्रव्य (*Dravya*—’सींग वाली’)। इन सबसे पहले का शुद्ध अनुभव ही *Pratyakṣa* है।',
          simpleDeepHi:
            'Dignāga के अनुसार ये पाँचों *Kalpanās* असल वस्तु में नहीं होतीं, बल्कि भाषा के सहारे हमारा मन उन्हें जोड़ता है—इसलिए वे Perception को *Śabda* से बिल्कुल अलग मानते हैं। आगे चलकर Dharmakīrti ने इसमें **Abhrānta** (भ्रम-रहित) शब्द जोड़ा ताकि रस्सी को साँप या दो चाँद दिखने जैसी इंद्रिय-गलतियाँ बाहर हो सकें; जबकि Dignāga इसे *Akṣa* (इंद्रिय) की विशेषता मानकर साधारण कारण (*asādhāraṇa-hetu*) से समझाते हैं।',
          layer1_whatIsIt:
            'Dignāga’s celebrated definition in *Pramāṇasamuccaya* 1.3c declares: **pratyakṣaṃ kalpanāpoḍham**—"Perception is cognition completely free from conceptual construction (*kalpanā*)." He defines *kalpanā* precisely as the mental association of a bare sensory datum with five linguistic/conceptual determinations (*nāma, jāti, guṇa, kriyā, dravya*), and treats distorted cognitions like mirages as *pratyakṣābhāsa* (pseudo-perception, PS 1.7cd–8ab)—a point later refined by Dharmakīrti into the fuller formula *pratyakṣaṃ kalpanāpoḍham abhrāntam*.',
          layer2_whyItMattersAndAnalogy:
            'When you glance at a meadow, within milliseconds your mind labels what you see: "That’s *Daisy* [name], a *cow* [universal], *white* [quality], *grazing* [action], *with horns* [substance-attribute]." Dignāga’s surgical insight is that none of those five labels is delivered by the eye itself; they are interpretive overlays generated by memory and language (*kalpanā*). Strip every label, category, and comparison away, and the pure pre-verbal flash remaining *before* judgment clicks in—that alone is *pratyakṣa*.',
          layer3_deepMechanism:
            'Dignāga unpacks his definition across **PS 1.3c–1.4ab and 1.7cd–8ab** (Hattori pp. 25–28): **(1) Fivefold *Kalpanā* (*nāma-jāti-guṇa-kriyā-dravya-yojanā*):** Conceptual construction imposes five types of words (*śabda*): (i) **Nāma-kalpanā** (proper name / arbitrary word *yadṛcchā-śabda*, e.g., *"Ḍittha"*); (ii) **Jāti-kalpanā** (class/universal word, e.g., *"cow"* = *go*); (iii) **Guṇa-kalpanā** (quality word, e.g., *"white"* = *śukla*); (iv) **Kriyā-kalpanā** (action word, e.g., *"cook"* = *pācaka*); (v) **Dravya-kalpanā** (substance/possessor word, e.g., *"staff-bearer"* = *daṇḍin* or *"horned"* = *viṣāṇin*). Notice the Abhidharma/Grammarian nuance Dignāga notes: whether one views the relation via distinction or non-distinction, *kalpanā* always grafts conceptual-linguistic signs onto an unconceptualized datum! **(2) Why named *pratyakṣa* (*PS* 1.4ab)?** Though perception depends on object (*ālambana*) and mind (*manas*) as well as sense organ (*akṣa*), it is named after the sense organ (*prati-akṣa*) because the sense organ is its **uncommon cause (*asādhāraṇa-hetu*)**, just as we say "drum-sound" (*bherī-śabda*) or "barley-sprout" (*yavāṅkura*). **(3) Pseudo-perception (*Pratyakṣābhāsa*, PS 1.7cd–8ab) & *Abhrāntam*:** Dignāga classifies four *pratyakṣābhāsas*: cognition caused by *bhrānti* (error, e.g., mirage-water), *saṃvṛtisajjñāna* (conventional empirical objects like pots construed as wholes), *anumāna-ānusmṛti-abhilāṣa* (inference, memory, desire), and *sataimiram* (distorted vision from eye-disease *timira*, like seeing a double moon or hairs).',
          layer4_dialecticalObjections:
            'Realists (Nyāya and Mīmāṃsā) protest that stripping away *kalpanā* leaves perception mute and useless: if pure perception cannot even register "This is blue" or "This is a pot," how can ordinary human life or inference ever build upon perception? Furthermore, realists point out that if someone has an eye disease (*timira*) or travels on a fast boat seeing trees "move," that distortion occurs in the *sense organ itself* before words—so *kalpanāpoḍham* alone wrongly lets sensory illusions count as valid *pratyakṣa*! Dignāga initially treats *timira* and moving trees as mental *bhrānti* (PS 1.7cd–8ab) involving mistaken superimposition; later **Dharmakīrti** (*Nyāyabindu* 1.4) explicitly adds **abhrāntam** (*"pratyakṣaṃ kalpanāpoḍham abhrāntam"*) specifically to rule out non-conceptual physiological sense-errors like *timira*, yellow-jaundice vision, and moving-boat illusions, while defending the transition from bare *pratyakṣa* to pragmatic *kalpanā* via causal efficacy (*arthakriyā*).',
          layer5_expertFrontierAndTrap:
            'This is one of the sharpest **DU M.A. Expert Traps** in Hattori (*Dignāga on Perception*, pp. 25, 28, 95–96)! **(1)** Did **Dignāga** himself put the word **abhrāntam** into his root definition in *Pramāṇasamuccaya* 1.3c? **NO!** Dignāga’s exact definition is solely **pratyakṣaṃ kalpanāpoḍham** (it was **Dharmakīrti** in *Nyāyabindu* 1.4 who added *abhrāntam*—and even debated *Sautrāntika* vs. *Yogācāra* readings of *abhrānta*!). **(2)** Never confuse the *object* of the five *kalpanās*: *pācaka* ("cook") illustrates *kriyā-kalpanā* (action), *daṇḍin/viṣāṇin* ("staff-bearer/horned") illustrates *dravya-kalpanā* (substance), and *Ḍittha* illustrates *nāma-kalpanā* (matching Annaṃbhaṭa’s *savikalpaka* examples—showing how Nyāya and Dignāga dispute the *very same* linguistic qualifiers!).',
          primarySource: 'Pramāṇasamuccaya 1.3c–1.4ab, 1.7cd–8ab & Svavṛtti (Hattori 1969, pp. 25–28)',
          recallAnchor: 'Dignāga PS 1.3c = pratyakṣaṃ kalpanāpoḍham (Dharmakīrti adds abhrāntam) | 5 Kalpanās: Nāma (Ḍittha), Jāti (go), Guṇa (śukla), Kriyā (pācaka), Dravya (daṇḍin) | Named after akṣa (asādhāraṇa-hetu).',
        },
        {
          id: 'u3_c3',
          name: 'Four Kinds of Perception, Svasaṃvedana, and Pramāṇa–Phala Identity',
          tier: 'Advanced',
          simpleBasicsHi:
            'Dignāga शुद्ध *Pratyakṣa* के चार प्रकार गिनते हैं: **Indriya-pratyakṣa** (पाँच इंद्रियों से), **Mānasa-pratyakṣa** (बिना शब्दों वाली अंदरूनी मानसिक जागरूकता), **Svasaṃvedana** (सुख-दुख और खुद अपने ज्ञान को सीधे महसूस करना), और **Yogi-pratyakṣa** (योगियों की गहरी निर्विकल्प अंतर्दृष्टि)। साथ ही वे पूछते हैं: आपको कैसे पता कि आपने अभी नीला रंग देखा?',
          simpleDeepHi:
            'Nyāya कहता था कि पहले ज्ञान को देखने के लिए एक दूसरा मानसिक ज्ञान (*Anuvyavasāya*) चाहिए, लेकिन Dignāga दिखाते हैं कि इससे अंतहीन सिलसिला (**Anavasthā**) शुरू हो जाएगा और याददाश्त भी नामुमकिन हो जाएगी। इसलिए हर ज्ञान में दो झलकियाँ (**Dvyābhāsa**) होती हैं—वस्तु का रूप (*Viṣayākāra*) और खुद ज्ञान की अपनी अनुभूति (*Svasaṃvedana*)। इसी से **Pramāṇa** (साधन) और **Phala** (परिणाम) एक ही चीज़ साबित होते हैं, दो अलग चीज़ें नहीं।',
          layer1_whatIsIt:
            'Dignāga recognizes four kinds of non-conceptual perception (*PS* 1.4cd–1.7ab): sense perception (*indriya-pratyakṣa*), mental perception (*mānasa-pratyakṣa*), self-awareness (**svasaṃvedana**), and yogic intuition (*yogi-pratyakṣa*). Crucially, he collapses the Nyāya distinction between cognitive instrument (*pramāṇa*) and cognitive result (*pramāṇa-phala*): cognition itself, carrying the form of the object (*viṣayākāra*), serves simultaneously as instrument and result—grounded in cognition’s dual appearance (*dvyābhāsa*) and proved by the memory argument for *svasaṃvedana*.',
          layer2_whyItMattersAndAnalogy:
            'How do you know *that* you just saw blue? Nyāya says you need a *second* introspective mental glance (*anuvyavasāya*) to inspect the first cognition—which threatens an endless hall of mirrors (if cognition 2 knows cognition 1, what knows cognition 2?). Dignāga compares consciousness to a **lamp**: a lamp illuminates both the pot in the dark room (*viṣayābhāsa*) and itself (*svābhāsa*) in the very same flash, needing no second flashlight to see the first light!',
          layer3_deepMechanism:
            'Dignāga builds the phenomenology of perception across **PS 1.4cd–1.12** (Hattori pp. 26–30): **(1) Fourfold Perception:** (i) *Indriya-pratyakṣa* (five senses grasping bare *svalakṣaṇas* without *kalpanā*); (ii) *Mānasa-pratyakṣa* (non-conceptual mental awareness directed immediately to an external sense-object right after sense-cognition, plus awareness of pleasure/pain); (iii) *Svasaṃvedana* (reflexive self-cognition of desire, anger, ignorance, pleasure, pain—and of every mental event itself, completely free of *kalpanā*!); (iv) *Yogi-pratyakṣa* (direct vision of ultimate truth unmixed with scriptural/teacher concepts, *āgama-vikalpa-rahita*). **(2) *Pramāṇa* = *Pramāṇa-phala* (*PS* 1.8cd–1.10):** Rejecting Nyāya’s external instrument (*sannikarṣa*) producing a separate mental result (*pramiti*), Dignāga argues *savyāpāra-pratīti*: the resulting cognition arises bearing the object’s form (*viṣayākāra* / *sārūpya*), so it *appears* as if acting through an instrument. Whether explained from an externalist/Sautrāntika angle (object-resemblance *viṣayābhāsatā* = *pramāṇa*; object-comprehension = *phala*) or an idealist/Yogācāra angle (*svābhāsa* = *prameya/pramāṇa* via *svasaṃvitti* = *phala*), the instrument and result are **non-different** (*na vyatirikta*). **(3) Proof of *Dvyābhāsa* & *Svasaṃvedana* (*PS* 1.11–1.12):** Every cognition displays **two aspects (*dvyābhāsa*)**: object-appearance (*viṣayābhāsa*) and self-appearance (*svābhāsa*). Dignāga proves this via memory (*smṛti*): later we recall not only "blue" (*viṣaya*) but *"I saw blue"* (the cognition itself!). Since memory arises only from prior experience (*anubhava*), that prior cognition must have been experienced *when it occurred*. If it had been experienced only by a *separate* subsequent cognition, that second cognition would need a third, triggering an infinite regress (*anavasthā*) and trapping the mind on one object forever!',
          layer4_dialecticalObjections:
            'Nyāya and Bhāṭṭa Mīmāṃsā both attack *svasaṃvedana* and *pramāṇa = phala*: **(1)** Nyāya argues an axe cannot chop itself, and an eyeball cannot look at itself (*kartṛ-karma-virodha*—subject and object cannot be identical); cognition is known later via a distinct mental perception (*anuvyavasāya*), and regress stops voluntarily because we don’t automatically introspect the *anuvyavasāya* unless desired! **(2)** Bhāṭṭa Mīmāṃsā argues cognition is never perceived directly at all—it is *inferred* from the knownness (*jñātatā*) produced in the object! Dignāga’s tradition counters both: (a) *kartṛ-karma-virodha* fails for self-luminous awareness because cognition is not a physical tool striking wood—its very essence is manifestation (*prakāśa*), and (b) voluntary halting of *anuvyavasāya* fails to explain why *every* unreflectively lived cognition is later seamlessly remembered ("I saw blue") without having explicitly performed a second introspective act at the time!',
          layer5_expertFrontierAndTrap:
            'Look carefully at **PS 1.6 and 1.9–1.10** in Hattori (pp. 27–29) for subtle DU traps: **(1)** *Mānasa-pratyakṣa* in PS 1.6ab actually encompasses *two* functions: non-conceptual mental awareness of objects (*artha*) and non-conceptual *svasaṃvedana* of mental states like *rāga, dveṣa, sukha, duḥkha*—do NOT confuse *svasaṃvedana* with reflective conceptual introspection like *"I feel angry"* (that verbal judgment is already *kalpanā*!). **(2)** Notice how Dignāga writes **PS 1.8cd–1.10** to accommodate *both* **Sautrāntika** external realism (where external objects cast *viṣayākāra* onto cognition) and **Yogācāra** (*Vijñānavāda*, where *grāhya-grāhaka* and *svasaṃvitti* occur solely within consciousness)—an intentional doctrinal bridge in Hattori’s annotation!',
          primarySource: 'Pramāṇasamuccaya 1.4cd–1.12 & Svavṛtti (Hattori 1969, pp. 26–30)',
          recallAnchor: '4 Perceptions (Indriya, Mānasa, Svasaṃvedana, Yogi) | Pramāṇa = Phala via Viṣayākāra/Sārūpya | Memory + No Anavasthā proves Dvyābhāsa & Svasaṃvedana.',
        },
        {
          id: 'u3_c4',
          name: 'Dignāga’s Critique of Nyāya Perception, Sannikarṣa, and Realist Universals',
          tier: 'Expert',
          simpleBasicsHi:
            '*Pramāṇasamuccaya* के तीसरे हिस्से में Dignāga Nyāya की परिभाषा (*NS 1.1.4*) पर सीधा हमला करते हैं। वे पूछते हैं: अगर *Ātman* (आत्मा) को आप नित्य और बदलाव से परे मानते हैं, तो वह मन या इंद्रियों से जुड़कर नया ज्ञान कैसे पैदा कर सकता है? और अगर आँख दूर के बड़े पहाड़ को छूए बिना देख लेती है, तो हर बार शारीरिक संपर्क (*Sannikarṣa*) वाली शर्त कहाँ टिकती है?',
          simpleDeepHi:
            'Dignāga पाँच तीखे वार करते हैं: (1) नित्य *Ātman* में कारण-कार्य संबंध संभव नहीं; (2) *Manas* को इंद्रिय न मानने और फिर जोड़ने में *Nyāyasūtra* के भीतर ही विरोधाभास है; (3) आँख और कान बिना वस्तु को छुए (*Aprāpyakāri*) काम करते हैं; (4) Gautama के शब्द **Avyapadeśya** (शब्द-रहित) और **Vyavasāyātmaka** (निश्चयात्मक निर्णय) आपस में टकराते हैं; और (5) *Jāti* या *Sāmānya* कोई बाहरी सच नहीं बल्कि मन की *Kalpanā* मात्र है।',
          layer1_whatIsIt:
            'In Section 3 of *Pramāṇasamuccaya* Chapter 1 (Hattori pp. 36–41), Dignāga systematically dismantles Gautama’s definition of perception (*NS* 1.1.4) and Vātsyāyana’s *Bhāṣya*. He argues that Nyāya’s eternal *ātman* cannot enter causal contact to produce cognition, that *indriyārtha-sannikarṣa* fails for internal states and distant visual objects, that *avyapadeśya* contradicts *vyavasāyātmaka* while rendering *avyabhicāri* redundant, and that real universals (*sāmānya/jāti*) and substances (*avayavin*) are unperceivable fictions.',
          layer2_whyItMattersAndAnalogy:
            'Why does Dignāga devote pages specifically to attacking Nyāya’s definition of perception? Because if Gautama’s *NS* 1.1.4 holds up, then sense organs really contact permanent substances, qualities, and universals—validating eternal selves (*ātman*) and essentialist metaphysics. Dignāga takes a hammer to every joint of Gautama’s definition: if you claim an eternal, motionless *ātman* needs to "hook up" with *manas* and an eyeball to get a temporary flash of knowledge, you either break *ātman*’s eternity or expose the whole *sannikarṣa* story as incoherent!',
          layer3_deepMechanism:
            'Dignāga’s critique in **PS Ch. 1, Section 3 (Hattori pp. 36–41)** strikes five precise blows against *NS* 1.1.4 and Vātsyāyana: **(1) Critique of *Ātman* & the 4-factor contact:** Against Vātsyāyana’s explanation that *ātma–manas* and *manas–indriya* contacts are omitted as "common causes," Dignāga attacks the premise itself: if *ātman* is eternal and unchanging (*nitya/nirvikāra*), joining with *manas* cannot trigger a new state (*jñāna*) without changing *ātman* into an impermanent entity (*anitya*)! **(2) Critique of *Indriyārtha-sannikarṣa* & *Manas*:** (a) Calling *manas* an *indriya* to cover pleasure/pain (*sukha/duḥkha*) contradicts Gautama’s own enumeration of strictly five *bhautika* sense organs in *NS* 1.1.12 (and if *manas* is accepted from another *śāstra* [*Vaiśeṣika*], why not follow other *śāstras* elsewhere?). (b) External senses like vision and hearing do *not* require physical contact (*aprāpyakāri*): the eye grasps objects larger than its pupil (like a mountain) and distant objects without traveling to touch them—refuting Nyāya’s *prāpyakāritva*! **(3) Critique of *Avyapadeśya* vs. *Vyavasāyātmaka*:** If perception is genuinely *avyapadeśya* (free from verbal/conceptual designation, i.e., *kalpanā*), it *cannot* simultaneously be *vyavasāyātmaka* (determinate judgment of universals, qualities, and substances, *sāmānya-viśeṣādi-vyavasāya*), because determinate predication *is* conceptual *kalpanā*! Conversely, if *avyapadeśya* excludes *kalpanā*, then error (*bhrama*) and doubt (*saṃśaya*)—which occur only in conceptual thought—are already ruled out, making *avyabhicāri* and *vyavasāyātmaka* superfluous! **(4) Critique of *Vyabhicāra* & *Saṃśaya*:** Dignāga points out that mirage-water or mistaking a post for a man happens at the level of *manobhrānti* / conceptual interpretation (*vikalpa*), NOT in pure sense-cognition (*indriya-jñāna*) itself. **(5) Critique of Universals (*Jāti/Sāmānya*) & Substance-Wholes (*Avayavin*):** Real universals (*gotva*, *rūpatva*) cannot be contacted by senses via *saṃyukta-samavāya* because a single timeless entity cannot wholly reside in disconnected multiple cows without contradiction; both universals and whole-substances are conceptual constructions (*kalpanā*) projected onto momentary bundles of sensory *svalakṣaṇas*.',
          layer4_dialecticalObjections:
            'Uddyotakara (*Nyāyavārttika*) and Vācaspati Miśra launch Nyāya’s counter-offensive against Dignāga: **(1)** *Ātman* does not internally mutate when cognition arises; cognition is an adventitious quality (*guṇa*) produced by *ātma–manas* conjunction (*saṃyoga*), leaving *ātman*’s substantial eternity intact. **(2)** Vision operates via outgoing ocular light-rays (*taijasa-raśmi*) expanding outward like a cone to contact distant mountains, preserving *prāpyakāritva*! **(3)** *Avyapadeśyam* and *vyavasāyātmaka* do not clash when read respectively as *nirvikalpaka* (non-verbalized) and *savikalpaka* (determinate perceptual judgment of real *jāti* and *dravya* already present in the object)—and realists insist *sāmānya* is immediately perceived in the individual (*vyakti*) rather than fabricated by words.',
          layer5_expertFrontierAndTrap:
            'Keep clear on **Vātsyāyana’s vs. Dignāga’s exact targets** in Hattori pp. 36–41: **(1)** Dignāga specifically exploits Vātsyāyana’s admission on *NS* 1.1.4 that *manas* is treated as an *indriya* via *tantrāntara* (allied system) even though *NS* 1.1.12 omits *manas*—Dignāga argues *either* *NS* 1.1.4 fails for *sukha/duḥkha*, *or* *NS* 1.1.12 is defective! **(2)** Trap: Do NOT claim Dignāga discusses *Apoha* in full detail inside Ch. 1 pp. 25–41; in Ch. 1 he refutes perceptual realism of universals as *kalpanā* / *sāmānyalakṣaṇa*, while the full semantic theory of *Apoha* (*anyāpoha*) appears later in *Pramāṇasamuccaya* Ch. 5.',
          primarySource: 'Pramāṇasamuccaya Ch. 1, Section 3 (Nyāya Critique) & Svavṛtti (Hattori 1969, pp. 36–41)',
          recallAnchor: 'Dignāga vs. Nyāya (PS 1.3): (1) Eternal ātman can’t enter contact, (2) Manas contradicts NS 1.1.12, (3) Eye sees large/distant objects without touch (aprāpyakāri), (4) Avyapadeśya clashes with vyavasāyātmaka, (5) Sāmānya/Jāti = kalpanā.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_arg1',
          title: 'Dignāga’s Pramāṇa-Vyavasthā & Two-Pramāṇa Reduction',
          proponent: 'Dignāga',
          sourceWork: 'Pramāṇasamuccaya 1.2–1.3ab & Svavṛtti (Hattori 1969, pp. 24–25)',
          premises: [
            'P1 (Exhaustive Dualism of Objects): Every cognizable object (*prameya*) has exclusively one of two natures—either a unique, momentary, causally efficacious particular (*svalakṣaṇa*) or a constructed general character (*sāmānyalakṣaṇa*); there is no third class of object.',
            'P2 (Domain Correlation): Because *svalakṣaṇa* is unrepeatable and non-linguistic, it can be apprehended solely by non-conceptual perception (*pratyakṣa*); because *sāmānyalakṣaṇa* is generalized and relational, it can be apprehended solely by conceptual inference (*anumāna*).',
            'P3 (Reduction of *Śabda* and *Upamāna*): Verbal testimony (*śabda*) and comparison (*upamāna*) operate exclusively through general concepts and signs (*sāmānyalakṣaṇa*), possessing no access to raw *svalakṣaṇas*.',
          ],
          bridgeRule:
            'Epistemic Correspondence Principle: The number and strict boundaries of *pramāṇas* mirror the mutually exclusive kinds of *prameyas* (*prameya-dvaividhya ⊢ pramāṇa-dvaividhya*).',
          conclusion:
            'Therefore, there are strictly two *pramāṇas*—*pratyakṣa* and *anumāna*—with completely non-overlapping object domains (*pramāṇa-vyavasthā*), refuting Nyāya’s fourfold *pramāṇa-samplava*.',
          classicObjection:
            'Vātsyāyana’s Nyāya school objects that we routinely perceive a real cow (*svalakṣaṇa*) *as* possessing cow-ness (*jāti* = general feature) in one sensory act, and recognize the same fire via testimony, inference, and sight (*samplava*).',
          counterReply:
            'Dignāga replies that the sensory component contacts only the unverbalized *svalakṣaṇa*, while applying "cow" or recognizing "the same fire" occurs instantaneously via conceptual synthesis (*kalpanā* / *anumāna*)—so seeming *samplava* is merely a rapid collaboration of two *distinct* cognitions with distinct objects.',
          simpleSummaryHi:
            'Dignāga का कहना है कि दुनिया में जानने लायक objects (*prameya*) सिर्फ दो तरह के होते हैं—या तो बिल्कुल अनोखा, पल भर का *svalakṣaṇa*, या दिमाग़ से बना सामान्य *sāmānyalakṣaṇa*—इसलिए *pramāṇa* भी सिर्फ दो ही हैं (*pratyakṣa* और *anumāna*) और दोनों का क्षेत्र अलग-अलग है (*pramāṇa-vyavasthā*)। Nyāya वाले आपत्ति करते हैं कि हम एक ही गाय में *svalakṣaṇa* और *jāti* दोनों एक साथ देखते हैं, लेकिन Dignāga जवाब देते हैं कि इंद्रियाँ सिर्फ बिना नाम वाले *svalakṣaṇa* को छूती हैं, और ’गाय’ जैसे शब्द या class-concept बाद में *kalpanā* जोड़ती है।',
        },
        {
          id: 'u3_arg2',
          title: 'Dignāga’s Memory & Non-Regress Proof of Svasaṃvedana',
          proponent: 'Dignāga',
          sourceWork: 'Pramāṇasamuccaya 1.11–1.12 & Svavṛtti (Hattori 1969, pp. 29–30)',
          premises: [
            'P1 (Dual Content of Memory): Later, when recalling a perceptual episode, a subject remembers not only the object (e.g., "blue") but also the cognition itself ("I saw blue").',
            'P2 (Causal Law of Memory): Memory (*smṛti*) can reproduce only what was previously experienced (*nānubhūtaṃ smaryate*).',
            'P3 (Exclusion of External Second-Order Perception): If a cognition *C1* could be experienced *only* by a distinct subsequent cognition *C2*, then *C2* itself could be remembered only if experienced by *C3*, generating an infinite regress (*anavasthā*) and making transition to any new object impossible.',
          ],
          bridgeRule:
            'Disjunctive Elimination (*C1* is known either by a separate cognition *C2* or by itself *svasaṃvedana*; *C2* entails *anavasthā* ⊢ *C1* must be self-aware).',
          conclusion:
            'Therefore, every cognition is inherently dual-aspected (*dvyābhāsa*—*viṣayābhāsa* + *svābhāsa*) and reflexively cognizes itself simultaneously (*svasaṃvedana*) without needing a second cognition.',
          classicObjection:
            'Nyāya objects (*anuvyavasāya* theory) that *C1* is grasped by a distinct *C2* only when a person chooses to introspect, and we simply stop at *C2* without an actual infinite regress; moreover, an entity cannot act upon itself (*kartṛ-karma-virodha*).',
          counterReply:
            'Dignāga’s school counters that if *C1* went unexperienced whenever we did not deliberately perform *C2*, we could never spontaneously remember having seen blue during absorbed perception; and self-awareness is not an instrument chopping itself like an axe, but self-luminous presence like a lamp illuminating both pot and flame together.',
          simpleSummaryHi:
            'Dignāga याददाश्त (*smṛti*) के नियम से *svasaṃvedana* साबित करते हैं: बाद में हमें सिर्फ ’नीला रंग’ ही नहीं, बल्कि ’मैंने नीला देखा था’ (cognition खुद) भी याद आता है, और याददाश्त सिर्फ पहले अनुभव की हुई चीज़ की ही हो सकती है। अगर एक cognition C1 को जानने के लिए दूसरा cognition C2 ज़रूरी हो, तो C2 के लिए C3 और ऐसे ही *anavasthā* (infinite regress) हो जाएगी। Nyāya कहता है कि हम सिर्फ कभी-कभी जानबूझकर *anuvyavasāya* (C2) करते हैं, पर Dignāga का जवाब है कि फिर बिना *anuvyavasāya* वाले पुराने अनुभव हमें अपने आप याद कैसे आ जाते?',
        },
      ],
      technicalLexicon: [
        {
          term: 'Svalakṣaṇa',
          transliteration: 'स्वलक्षण',
          tradition: 'Buddhist Epistemology (Dignāga)',
          literalMeaning: 'Self-characterized / bearing its own unique mark',
          technicalMeaning:
            'The strictly momentary, unrepeatable, ineffable particular that possesses causal efficacy (*arthakriyākāritva*) and constitutes the exclusive real object (*prameya*) of perception (*pratyakṣa*).',
          simpleMeaningHi:
            'बिल्कुल अनोखा, पल भर टिकने वाला, शब्दों से परे और काम करने की ताकत (*arthakriyākāritva*) वाला असल तत्व, जो सिर्फ *pratyakṣa* का विषय है। यह दिमाग़ के बनाए सामान्य *sāmānyalakṣaṇa* का ठीक उल्टा है।',
          contrastTerm: 'Sāmānyalakṣaṇa (conceptualized universal / object of anumāna)',
          sourceAnchor: 'Pramāṇasamuccaya 1.2–1.3ab (Hattori 1969, pp. 24–25)',
        },
        {
          term: 'Sāmānyalakṣaṇa',
          transliteration: 'सामान्यलक्षण',
          tradition: 'Buddhist Epistemology (Dignāga)',
          literalMeaning: 'Generally characterized / common mark',
          technicalMeaning:
            'A mentally constructed general property or class-feature shared across particulars, expressible in words and grasped exclusively by inference (*anumāna*) and conceptual construction (*kalpanā*).',
          simpleMeaningHi:
            'दिमाग़ द्वारा गढ़ा गया एक सामान्य गुण या क्लास-फीचर जो कई चीज़ों में कॉमन दिखे और जिसे शब्दों में बोला जा सके। यह सिर्फ *anumāna* और *kalpanā* का विषय है, न कि शुद्ध *svalakṣaṇa* का।',
          contrastTerm: 'Svalakṣaṇa (unique momentary particular)',
          sourceAnchor: 'Pramāṇasamuccaya 1.2–1.3ab (Hattori 1969, pp. 24–25)',
        },
        {
          term: 'Kalpanāpoḍha',
          transliteration: 'कल्पनापोढ',
          tradition: 'Buddhist Epistemology (Dignāga)',
          literalMeaning: 'Free from / devoid of conceptual construction',
          technicalMeaning:
            'Dignāga’s defining criterion of *pratyakṣa* (*PS* 1.3c), denoting raw sensory or reflexive awareness completely unmixed with the five linguistic-mental associations (*nāma, jāti, guṇa, kriyā, dravya*).',
          simpleMeaningHi:
            'Dignāga की *pratyakṣa* की मुख्य कसौटी (*PS* 1.3c): ऐसा सीधा ज्ञान जो पाँचों भाषाई-मानसिक जुड़ावों (*nāma, jāti, guṇa, kriyā, dravya*) से पूरी तरह मुक्त हो। यह *savikalpaka* या *kalpanā-sahita* सोच से अलग है।',
          contrastTerm: 'Savikalpaka / Kalpanā-sahita (conceptualized judgment)',
          sourceAnchor: 'Pramāṇasamuccaya 1.3c–d (Hattori 1969, pp. 25–26)',
        },
        {
          term: 'Svasaṃvedana',
          transliteration: 'स्वसंवेदन',
          tradition: 'Buddhist Epistemology (Dignāga)',
          literalMeaning: 'Self-cognition / reflexive awareness',
          technicalMeaning:
            'The non-conceptual, immediate self-awareness whereby every cognition simultaneously cognizes both its object-appearance (*viṣayābhāsa*) and its own subjective aspect (*svābhāsa*), as well as mental states like desire and pain.',
          simpleMeaningHi:
            'हर ज्ञान की बिना सोच-विचार वाली सीधी आत्म-जागरूकता, जिससे ज्ञान एक ही साथ अपने विषय (*viṣayābhāsa*) और खुद अपने रूप (*svābhāsa*) व सुख-दुख को महसूस करता है। यह Nyāya के अलग दूसरे ज्ञान (*anuvyavasāya*) के खिलाफ है।',
          contrastTerm: 'Anuvyavasāya (Nyāya’s distinct second-order introspective cognition)',
          sourceAnchor: 'Pramāṇasamuccaya 1.6–1.12 (Hattori 1969, pp. 27–30)',
        },
        {
          term: 'Pramāṇa-vyavasthā',
          transliteration: 'प्रमाणव्यवस्था',
          tradition: 'Buddhist Epistemology (Dignāga)',
          literalMeaning: 'Strict regulation / compartmentalization of pramāṇas',
          technicalMeaning:
            'The doctrine that *pratyakṣa* and *anumāna* have strictly distinct, non-overlapping object domains (*svalakṣaṇa* vs. *sāmānyalakṣaṇa*) and never validly cognize the same object.',
          simpleMeaningHi:
            'यह बौद्ध नियम कि *pratyakṣa* और *anumāna* के क्षेत्र बिल्कुल अलग-अलग और तय हैं (*svalakṣaṇa* बनाम *sāmānyalakṣaṇa*) और दोनों कभी एक ही चीज़ को नहीं जानते। यह Nyāya के *pramāṇa-samplava* का उल्टा है।',
          contrastTerm: 'Pramāṇa-samplava (Nyāya’s convergence of multiple pramāṇas on one object)',
          sourceAnchor: 'Pramāṇasamuccaya 1.2–1.3, Section 3 (Hattori 1969, pp. 24, 36–41)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: ADVAITA VEDĀNTA: ON VERBAL TESTIMONY
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Advaita Vedānta: On Verbal Testimony',
      whatThisUnitCovers:
        'This unit studies Chapter 4 (*Āgama-pariccheda*, "On Verbal Testimony") of Dharmarāja Adhvarīndra’s *Vedānta Paribhāṣā* (trans. Swāmi Mādhavānanda 1942, pp. 89–120). It examines how Advaita Vedānta defines *śabda-pramāṇa* without relying on a personal *āpta* speaker, analyzes the four conditions of *śābdabodha* (*ākāṅkṣā, yogyatā, āsatti, tātparya*), reconstructs *śakti* and *lakṣaṇā* (*tātparyānupapatti* trigger; *jahat, ajahat,* and *jahad-ajahal-lakṣaṇā* in *Tat Tvam Asi*), and defends Vedic *apauruṣeyatva* against both Nyāya and Pūrva Mīmāṃsā.',
      simpleIntro:
        'Words can tell us everyday things like pass the salt, yet can language also point toward something beyond ordinary objects—such as the ultimate unity of self and reality? In this final unit, we enter Advaita Vedānta through Dharmarāja Adhvarīndra’s Vedānta Paribhāṣā. We examine how sentences generate understanding when words meet four conditions—expectancy, compatibility, closeness, and intended meaning—and discover a clever linguistic bridge called lakṣaṇā (indirect implication). Just as saying the village on the Ganga actually means the village on the riverbank, Advaita uses partial implication to decode profound statements like That Thou Art.',
      simpleIntroHi:
        'शब्दों से हम रोज़मर्रा की बातें जैसे ’नमक पास करना’ तो आसानी से कह देते हैं, लेकिन क्या भाषा हमें दुनिया की सबसे गहरी सच्चाई—जीव और ब्रह्म की एकता—तक भी ले जा सकती है? इस आखिरी unit में हम Dharmarāja Adhvarīndra की किताब **Vedānta Paribhāṣā** के ज़रिए **Advaita Vedānta** में प्रवेश करते हैं। हम समझते हैं कि वाक्य से अर्थ निकलने (*Śābdabodha*) के लिए कौन-सी चार शर्तें चाहिए, और जब किसी वाक्य का सीधा अर्थ अटक जाए—जैसे ’गंगा पर गाँव बसा है’—तो **Lakṣaṇā** (indirect implication) कैसे मदद करती है और *Tat Tvam Asi* जैसे महावाक्य का असली मतलब खोलती है।',
      readingGuides: [
        {
          citation: 'Mādhavānanda, Swāmi (1942). Vedānta Paribhāṣā (pp. 89–120).',
          simpleTakeaway:
            'Dharmarāja explains how words actually build meaning in our minds—requiring grammatical expectation, sensible fit (fire wets does not fit!), close timing, and context. Most famously, when literal meanings clash—as in the phrase That Thou Art, linking infinite reality with an ordinary person—indirect implication drops what conflicts and keeps the shared core of pure consciousness.',
          deepInsight:
            'Adhvarīndra adapts Navya-Nyāya epistemic tools for Advaita Vedānta: grounding śābdabodha in four conditions while redefining tātparya objectively as fitness to yield a specific meaning rather than speaker intent. This secures apauruṣeyatva (authorlessness of the Vedas) against Nyāya, while jahad-ajahal-lakṣaṇā resolves apparent contradiction in mahāvākyas like Tat Tvam Asi.',
          simpleTakeawayHi:
            'Swāmi Mādhavānanda का यह अनुवाद बताता है कि शब्द हमारे दिमाग में पूरा मतलब कैसे रचते हैं—इसके लिए व्याकरण की माँग (*Ākāṅkṣā*), बात में तुक होना (*Yogyatā*), शब्दों का पास होना (*Āsatti*), और सही संदर्भ (*Tātparya*) ज़रूरी है। सबसे दिलचस्प बात यह है कि जब *Tat Tvam Asi* (’वह तुम हो’) जैसा वाक्य सीधे तौर पर अटपटा लगे, तो **Lakṣaṇā** दोनों तरफ की सीमित चीज़ों को छोड़कर शुद्ध चेतना के साझा सच को बचा लेती है।',
          deepInsightHi:
            'Adhvarīndra *Navya-Nyāya* के औज़ारों को Advaita के लिए ढालते हैं: *tātparya* को वक्ता की इच्छा के बजाय अर्थ पैदा करने की वस्तुनिष्ठ योग्यता मानकर वे वेदों की **apauruṣeyatva** (किसी व्यक्ति या ईश्वर द्वारा न रचे जाने की स्थिति) सिद्ध करते हैं, और **jahad-ajahal-lakṣaṇā** के ज़रिए *mahāvākyas* में छिपे प्रत्यक्ष विरोध को सुलझाते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Āgama-Pramāṇa and the Four Conditions of Śābdabodha (*Ākāṅkṣā, Yogyatā, Āsatti, Tātparya*)',
          tier: 'Basic',
          simpleBasicsHi:
            '*Vedānta Paribhāṣā* के चौथे अध्याय में Dharmarāja **Āgama / Śabda-pramāṇa** की परिभाषा करते समय Nyāya की ’भरोसेमंद वक्ता’ (*Āptavākya*) वाली शर्त हटा देते हैं। उनके मुताबिक वह हर वाक्य सही ज्ञान देता है जिसका मुख्य तात्पर्य किसी दूसरे प्रमाण से काटा न गया हो (*Mānāntareṇa na bādhyate*)। वाक्य से अर्थ समझने (**Śābdabodha**) के चार आधार हैं: **Ākāṅkṣā**, **Yogyatā**, **Āsatti** और **Tātparya**।',
          simpleDeepHi:
            'इन चारों की बारीकी देखें: (1) **Ākāṅkṣā** शब्द-अर्थों की आपसी जिज्ञासा है (’लाओ’ सुनकर ’क्या?’ पूछना); (2) **Yogyatā** अर्थ का आपसी मेल या *Abādha* है (’आग से सींचता है’ में यह नहीं है); (3) **Āsatti** बिना लंबे अंतराल के शब्दों का लगातार होना है (जहाँ ज़रूरत हो वहाँ छूट गया शब्द *Arthādhyāhāra* के बजाय *Padādhyāhāra* से जोड़ा जाता है); और (4) **Tātparya** संदर्भ के मुताबिक सही अर्थ की ओर इशारा करता है।',
          layer1_whatIsIt:
            'In *Vedānta Paribhāṣā* Chapter 4, Dharmarāja defines valid verbal testimony (**Āgama / Śabda-pramāṇa**) objectively: *"That sentence is a valid means of knowledge whose intended relational meaning (*tātparya-viṣayībhūta-saṃsarga*) is not sublated by any other valid means (*mānāntareṇa na bādhyate*)."* Producing meaningful sentence comprehension (**śābdabodha**) requires four causal conditions: syntactic expectancy (*ākāṅkṣā*), semantic compatibility (*yogyatā*), contiguity (*āsatti*), and knowledge of purport (*tātparya-jñāna*).',
          layer2_whyItMattersAndAnalogy:
            'Why does Dharmarāja drop Nyāya’s phrase "statement of a trustworthy person (*āptavākya*)" right at the threshold of Chapter 4? Suppose you discover an ancient mathematical proof carved on an unsigned stone tablet, or hear Vedic *śruti* asserting non-duality: its truth depends on whether what it states holds up unrefuted (*abādhita*), not on interviewing an author! And before checking truth, your mind first needs four linguistic gears to mesh—grammar (*ākāṅkṣā*), logical fit (*yogyatā*), uninterrupted delivery (*āsatti*), and contextual purport (*tātparya*)—without which words remain disconnected noise.',
          layer3_deepMechanism:
            'Dharmarāja analyzes *śābdabodha* across four precise conditions (Mādhavānanda pp. 89–96): **(1) *Ākāṅkṣā* (Syntactic Expectancy):** Defined as *padārthānāṃ paraspara-jijñāsā-viṣayatva-yogyatvam*—the fitness of word-meanings to evoke mutual inquiry. Hearing the verb *"bring" (ānaya)* raises *"bring what?"* which *"the cow" (gām)* satisfies; a random list (*"cow, horse, man, elephant"*) fails *ākāṅkṣā*. **(2) *Yogyatā* (Semantic Fitness / Unsublatedness):** Defined as *tātparya-viṣayībhūta-saṃsargābādhaḥ*—absence of contradiction by another *pramāṇa* in the intended relation. *"He sprinkles with fire" (vahninā siñcati)* fails *yogyatā* because liquidity/wetting contradicts fire’s nature. **(3) *Āsatti* (Contiguity):** Defined as *avyavadhānena padajanya-padārthopasthitiḥ*—uninterrupted recollection of word-meanings *generated by words* (excluding visual sightings mixed with speech, and accommodating elliptical speech like *"Door!"* → *"Close [the door]"* by supplying the unuttered meaning/word via *adhyāhāra*). **(4) *Tātparya-jñāna* (Knowledge of Purport):** Required to resolve ambiguity (e.g., *"saindhavam ānaya"*) and to identify literal vs. figurative speech. Dharmarāja also refutes Vaiśeṣika’s attempt to reduce *śabda* to *anumāna*: in *śābdabodha*, the listener comprehends the object-relation directly from the words without mediating through a *vyāpti-jñāna* inferring the speaker’s belief!',
          layer4_dialecticalObjections:
            'Two rival objections confront Dharmarāja: **(a) Vaiśeṣika & Buddhists** argue that hearing words only lets us infer (*anumāna*) *"This trustworthy speaker has a cognition of X, because he utters these words."* Dharmarāja replies that phenomenological experience contradicts this: we do not pause to infer the speaker’s mental state (*vaktṛ-jñāna*) via *parāmarśa*; even hearing a sentence whose words satisfy *ākāṅkṣā, yogyatā, āsatti* directly produces *śābdabodha*, and *śabda* can reveal realities beyond any observable *vyāpti*. **(b) Nyāya** objects that calling an uncontradicted sentence valid without an *āpta* speaker would validate a parrot’s lucky utterance or an accident. Dharmarāja counters that **valid testimony** (*pramāṇa*) rests on *abādhita* (non-sublated) correspondence with reality plus objective *tātparya*—personal trustworthiness (*āptatva*) is merely an extrinsic check on *human* speakers, never the essence of Vedic *śabda*.',
          layer5_expertFrontierAndTrap:
            'Spot the subtle **Advaita vs. Nyāya** contrast on **Yogyatā** and **Āsatti**: **(1)** Why does Dharmarāja insert *padajanya* ("generated by words") into the definition of *āsatti*? Because if you *see* a pot silently and someone simply utters "bring," the pot-meaning came from *vision*, not from a *word*, so it cannot yield *śābdabodha*! **(2)** On *yogyatā*, Dharmarāja treats *abādha* (actual non-sublation of the *saṃsarga*) as the core criterion, meaning a sentence stating a falsehood (e.g., *"a golden mountain exists"*) strictly lacks real *yogyatā* (even if someone temporarily mistakes it as valid, yielding *śābdābhāsa* rather than *pramā*). **(3)** Remember that *Vedānta Paribhāṣā* accepts *artha-adhyāhāra* (supplying missing word-meanings directly in *āsatti*) rather than demanding *śabda-adhyāhāra* (supplying physical words first, as Prabhākara Mīmāṃsā requires)!',
          primarySource: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 89–96)',
          recallAnchor: 'Āgama = unsublated tātparya-saṃsarga (no āpta required) | 4 Conditions: Ākāṅkṣā (mutual inquiry), Yogyatā (abādha), Āsatti (padajanya contiguity + arthādhyāhāra), Tātparya.',
        },
        {
          id: 'u4_c2',
          name: 'Advaita Theory of Śakti (Denotation) and Objective Tātparya',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Nyāya मानता था कि शब्द का पहला अर्थ (**Śakti**) भगवान की मर्ज़ी (*Īśvarecchā*) से तय होता है और वाक्य का तात्पर्य (**Tātparya**) बोलने वाले की व्यक्तिगत इच्छा (*Vaktṛ-icchā*) पर निर्भर है। Dharmarāja इसे खारिज करते हैं: जैसे आग में जलाने की ताकत अपने आप होती है, वैसे ही शब्द के अंदर अर्थ बताने की अपनी स्वतंत्र शक्ति (**Padārthāntara Śakti**) होती है, जो मुख्य रूप से जाति (*Jāti*) को दिखाती है।',
          simpleDeepHi:
            'इसी तरह **Tātparya** को वे *tat-pratīti-janana-yogyatva* कहते हैं—यानी किसी वाक्य में किसी खास अर्थ को जगाने की अपनी अंदरूनी काबिलियत (जब तक वह किसी और इरादे से किसी दूसरे अर्थ के लिए न बोला गया हो)। वेदों या बड़े ग्रंथों में सही *Tātparya* पहचानने के लिए छह चिन्ह (**Ṣaḍ-liṅga**—जैसे शुरुआत और अंत का मेल, बार-बार दोहराव, फल, आदि) इस्तेमाल किए जाते हैं।',
          layer1_whatIsIt:
            'Rejecting Nyāya’s view that primary word-meaning (**śakti**) is God’s arbitrary convention (*Īśvarecchā*) and that purport (**tātparya**) is a speaker’s subjective intention (*vaktṛ-icchā*), Dharmarāja defines **śakti** as an intrinsic, distinct ontological potency (*padārthāntara*) residing in words toward their primary referent (the universal *jāti*), and redefines **tātparya** objectively as **tat-pratīti-janana-yogyatva**—"the capacity of a sentence to generate cognition of a specific meaning, provided it is not uttered with the intention of conveying something else."',
          layer2_whyItMattersAndAnalogy:
            'Think of why fire burns wood: fire doesn’t need a royal decree every time it meets dry grass—burning is its natural power (*śakti*). Similarly, Dharmarāja holds that words possess a natural significative power (*padārthāntara*), rather than relying on an author’s decree. And why redefine *tātparya* away from "what the author wished"? Because the Vedas have **no personal author (*apauruṣeya*)**! Just as an unsigned legal statute or mathematical theorem still carries an objective, discoverable purport determined by internal textual rules—even if read aloud by someone who doesn’t understand Sanskrit—objective *tātparya* lets impersonal *śruti* mean *Brahman* without needing a human or divine speechwriter.',
          layer3_deepMechanism:
            'Dharmarāja develops **Śakti** and **Tātparya** across two interlocking arguments (Mādhavānanda pp. 96–102): **(1) Nature and Locus of *Śakti*:** Against Nyāya’s *Īśvarecchā* (which fails for modern technical terms *paribhāṣā* and assumes a personal author for the Veda), Advaita regards *śakti* as an independent category (*padārthāntara*), akin to fire’s burning power (*dāhaka-śakti*). Moreover, for a general term like *"cow" (go)*, *śakti* attaches primarily to the **universal (*jāti*, *gotva*)**, NOT to infinitely numerous individual cows (*vyakti*, which would cause logical heaviness *gaurava* and fail for unseen individuals); the individual cow is co-apprehended in the very same cognition (*ekavittivedyatva*) or by necessary implication (*ākṣepa*). **(2) Objective Definition of *Tātparya*:** If *tātparya* were simply *tat-pratītīcchayoccāritatvam* ("uttered with the wish to convey that meaning"), then a Vedic mantra recited by an uncomprehending parrot or a student memorizing syllables by rote would have NO *tātparya*! Dharmarāja therefore defines *tātparya* as *tat-pratīti-janana-yogyatva* (fitness to produce that cognition) qualified by the negative proviso *"provided it is not uttered with a contrary intention"* (*tad-anya-pratītīcchayā anuccāritatva*). Thus, in *"saindhavam ānaya"*, the sentence has *yogyatā* for both salt and horse, and context/speaker’s non-contrary intent selects salt at dinner; in the **Veda** (which has no speaker wishing anything else), *tātparya* operates purely through objective textual fitness ascertained by the **six *tātparya-liṅgas*** (*upakrama-upasaṃhāra, abhyāsa, apūrvatā, phala, arthavāda, upapatti*).',
          layer4_dialecticalObjections:
            'Old Nyāya (and Navya-Nyāya) raises two objections: **(1)** Treating *śakti* as a distinct extra category (*padārthāntara*) violates Vaiśeṣika-Nyāya ontological parsimony (*lāghava*), whereas *Īśvara*’s desire (*icchā*) uses an already accepted attribute (*guṇa*). Dharmarāja replies that *Īśvarecchā* cannot account for *conventional human coinages* (*ādhunika-saṃketa*, e.g., naming a child "Chaitra") unless you split *śakti* from *paribhāṣā*, whereas Advaita treats *śakti* cleanly as a distinct relational potency (*padārthāntara*) analogous to *kāraṇatā*, while accommodating human conventions flexibly. **(2)** Nyāya protests that without *Īśvara*’s intention (*icchā*), Vedic sentences are like a blind parrot’s chatter; Advaita replies that *Īśvara* at creation recalls and transmits the Vedas *without* authoring them freely, so textual fitness determined by the six hermeneutic *liṅgas* suffices cleanly.',
          layer5_expertFrontierAndTrap:
            'Watch this exact **Vedānta Paribhāṣā Ch. 4 nuance** on *Tātparya* and *Śakya*: **(1)** Never write that Dharmarāja defines *tātparya* as "speaker’s wish (*vaktur icchā*)"—that is Annaṃbhaṭa’s *Dīpikā* view (Unit 2), which Dharmarāja *explicitly rejects* in *VP* Ch. 4 so that Vedic *tātparya* and rote-recited verses retain validity! Remember the exact two-part Advaita formula: *tat-pratīti-janana-yogyatva* + *anyapratītīcchā-anuccāritatva*. **(2)** Remember Dharmarāja’s crisp argument why *śakya* of a word is *jāti* rather than *vyakti*: *ānantya* (infinite particulars) and *vyabhicāra* (failure to cover all future instances) would violate parsimony (*gaurava*) if *śakti* attached directly to every individual cow!',
          primarySource: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 96–102)',
          recallAnchor: 'Śakti = distinct potency (padārthāntara) in Jāti (not Īśvarecchā) | Tātparya = tat-pratīti-janana-yogyatva (not vaktṛ-icchā) + 6 tātparya-liṅgas.',
        },
        {
          id: 'u4_c3',
          name: 'Lakṣaṇā: Tātparyānupapatti and Jahad-Ajahal-Lakṣaṇā in Tat Tvam Asi',
          tier: 'Advanced',
          simpleBasicsHi:
            'जब किसी वाक्य का सीधा शब्दार्थ मुख्य उद्देश्य में फिट न बैठे (**Tātparyānupapatti**), तो हम **Lakṣaṇā** (लक्षणा / जुड़ा हुआ दूसरा अर्थ) लेते हैं। जैसे कोई कहे ’मेरा गाँव गंगा पर बसा है’ (*Gaṅgāyāṃ ghoṣaḥ*), तो पानी पर घर नहीं बन सकता—यहाँ **Jahal-lakṣaṇā** से ’गंगा’ छोड़कर ’गंगा का किनारा’ लिया जाता है। अगर कहा जाए ’कौवों से दही बचाओ’, तो **Ajahal-lakṣaṇā** से कौवे के साथ कुत्ते-बिल्ली भी शामिल समझे जाते हैं।',
          simpleDeepHi:
            'पर उपनिषद के महावाक्य **Tat Tvam Asi** (’वह तुम हो’) में तीसरी और सबसे खास **Jahad-ajahal-lakṣaṇā** काम करती है, जैसे ’यह वही देवदत्त है’ (*So ’yaṃ Devadattaḥ*) कहने में। देवदत्त का ’तब का समय-स्थान’ और ’अब का समय-स्थान’ दोनों विरोधी हिस्से छोड़ दिए जाते हैं, और एक ही व्यक्ति बचा रहता है। ठीक वैसे ही, ’सर्वज्ञ ईश्वर’ और ’अल्पज्ञ जीव’ के विरोधी हिस्से हटाकर दोनों में छिपी एक **Śuddha-caitanya** (शुद्ध चेतना) का बोध होता है।',
          layer1_whatIsIt:
            'When the literal primary meaning (*śakya*) of a word fails to satisfy the sentence’s intended purport (**tātparyānupapatti**), the mind shifts to a related secondary meaning via **lakṣaṇā** (*śakya-saṃbandha*). Dharmarāja distinguishes three classic modes—**jahal-lakṣaṇā** (total abandonment of primary sense), **ajahal-lakṣaṇā** (retention + inclusion), and **jahad-ajahal-lakṣaṇā** (partial abandonment and partial retention)—to show how Upaniṣadic *mahāvākyas* like *Tat Tvam Asi* ("That Thou Art") express non-dual identity without contradiction.',
          layer2_whyItMattersAndAnalogy:
            'Suppose someone says at a riverside picnic, *"My village is on the Ganges"* (*Gaṅgāyāṃ ghoṣaḥ*), or says before leaving for a trip, *"Protect the curd from the crows"* (*kākebhyo dadhi rakṣyatām*). Nobody builds houses on flowing water, and nobody lets a dog eat the curd just because the speaker only named crows! You drop "flowing river" and take "riverbank" (*jahat*); you keep "crows" and add "dogs, cats, and pests" (*ajahat*). Now apply the third tool (**jahad-ajahat**) to *"This is that Devadatta"*: drop "seen last year in Varanasi" and "seen today in Delhi," keep **Devadatta himself**—which unlocks *Tat Tvam Asi* by dropping cosmic *māyā* and finite *antaḥkaraṇa* to reveal **Pure Consciousness**!',
          layer3_deepMechanism:
            'Dharmarāja’s account of *lakṣaṇā* in *Vedānta Paribhāṣā* Ch. 4 (Mādhavānanda pp. 102–111) advances four key moves: **(1) Trigger of *Lakṣaṇā* (*Tātparyānupapatti* over *Anvayānupapatti*):** Older Nyāya claims *lakṣaṇā* requires *anvayānupapatti* (syntactic/semantic unintelligibility, as in *"village on the water-stream"*). Dharmarāja refutes this using **"Kākebhyo dadhi rakṣyatām"**: protecting curd *only from crows* is completely coherent literally (*anvaya* works!), yet the speaker’s *purport* (*tātparya* = protecting curd from all predators) fails unless *"crows"* implies all curd-thieves! Hence **tātparyānupapatti** is the true root of *lakṣaṇā*. **(2) Structural division:** *Kevala-lakṣaṇā* (direct relation to *śakya*, e.g., *Gaṅgā* → bank) vs. *Lakṣita-lakṣaṇā* (indirect relation via an intermediate implied sense, e.g., *dvirepha* ["two r’s"] → word *bhramara* → bee). **(3) The Threefold Functional Division:** (i) **Jahal-lakṣaṇā** (*svārtha-tyāga*): abandons primary sense totally for a connected sense (e.g., *"Gaṅgāyāṃ ghoṣaḥ"* → bank; *"mañcāḥ krośanti"* → children on cots). (ii) **Ajahal-lakṣaṇā** (*svārtha-aparityāga*): retains primary sense and includes more (e.g., *"śoṇo dhāvati"* → red horse; *"kākebhyo dadhi rakṣyatām"* → crows + dogs/cats). (iii) **Jahad-ajahal-lakṣaṇā** (*bhāga-tyāga-lakṣaṇā*): drops incompatible qualifiers while retaining the common essence, illustrated by **"So ’yaṃ Devadattaḥ"** (past time/place + present time/place dropped; pure Devadatta retained) and **"Tat Tvam Asi"** (*Tat* = Pure Consciousness qualified by *māyā*/omniscience; *Tvam* = Pure Consciousness qualified by *antaḥkaraṇa*/finite suffering; discarding the contradictory *upādhis* leaves identical **śuddha-caitanya**). **(4) Dharmarāja’s signature refinement:** Having explained *jahad-ajahal-lakṣaṇā*, Dharmarāja adds a bold subtlety: if a word denoting a qualified whole (*viśiṣṭa*) already has the substantive (*viśeṣya*, i.e., Pure Consciousness) as part of its primary denotation (*śakya-ekadeśa*), then *"So ’yaṃ Devadattaḥ"* and *"Tat Tvam Asi"* can even express identity *directly without resorting to lakṣaṇā*—requiring *jahad-ajahal-lakṣaṇā* only if one treats *viśiṣṭa* as an indivisible semantic unit!',
          layer4_dialecticalObjections:
            'Nyāya and Mīmāṃsā object that *lakṣaṇā* cannot operate on an *entire sentence* or yield **akhaṇḍārtha** (an undivided, non-relational identity); in *Tat Tvam Asi*, either *Tvam* literally equals *Tat* (false, since a suffering *jīva* is not omniscient *Īśvara*) or the sentence is mere praise (*arthavāda*) or meditative projection (*upāsanā*). Dharmarāja replies: **(a)** In *Tat Tvam Asi*, *lakṣaṇā* belongs individually to the *words* *Tat* and *Tvam* (not to the whole sentence), just as in *"So ’yaṃ Devadattaḥ"* *saḥ* and *ayam* drop incompatible temporal qualifiers to point to one identical referent; **(b)** Because *jahad-ajahal-lakṣaṇā* cancels every differentiating adjunct (*māyā* and *antaḥkaraṇa*), what remains is an **akhaṇḍārtha**—pure, unmediated identity free from dualistic qualification (*saṃsarga*), analogous to *"Prakṛṣṭa-prakāśaḥ candraḥ"* ("The brightest luminous body is the moon").',
          layer5_expertFrontierAndTrap:
            'Three **top-level exam traps** in *Vedānta Paribhāṣā* Ch. 4 on *Lakṣaṇā*: **(1)** **What triggers *lakṣaṇā*?** Always choose **tātparyānupapatti** (non-intelligibility of purport), NOT *anvayānupapatti* (syntactic incompatibility)—and cite *"Kākebhyo dadhi rakṣyatām"* as Dharmarāja’s smoking-gun proof! **(2)** **Does *ajagal-lakṣaṇā* vs. *jahad-ajahal-lakṣaṇā* fit *Tat Tvam Asi*?** Standard Advaita uses **jahad-ajahal-lakṣaṇā** (*bhāga-tyāga-lakṣaṇā*) for *Tat Tvam Asi* and *So ’yaṃ Devadattaḥ*—NEVER *jahat* (which would erase consciousness completely!) and NEVER *ajahat* (which would retain finite *saṃsāritva* alongside omniscience!). **(3)** Remember Dharmarāja’s own subtle caveat: *if* *viśeṣya* enters directly via *śakya-ekadeśa*, *Tat Tvam Asi* works even *without* *lakṣaṇā* (whereas *lakṣaṇā* is necessary if the *viśiṣṭa* complex itself is the sole *śakya*).',
          primarySource: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 102–111)',
          recallAnchor: 'Tātparyānupapatti ("Kākebhyo dadhi rakṣyatām") triggers Lakṣaṇā | Jahat (Gaṅgā), Ajahat (Śoṇa/Kāka), Jahad-ajahat (So ’yaṃ Devadattaḥ & Tat Tvam Asi → Śuddha-caitanya).',
        },
        {
          id: 'u4_c4',
          name: 'Apauruṣeyatva of the Vedas: Advaita’s Path Between Nyāya and Pūrva Mīmāṃsā',
          tier: 'Expert',
          simpleBasicsHi:
            'आखिर में Dharmarāja वेदों के **Apauruṣeyatva** (किसी व्यक्ति द्वारा न रचे जाने) को साबित करते हैं। सवाल यह है कि क्या वेद ईश्वर ने खुद बैठकर लिखे? Advaita कहता है—नहीं! अगर कोई सर्वज्ञ ईश्वर भी अपनी मर्ज़ी से नई रचना करता, तो शक हो सकता था कि नियम मनमाने तो नहीं हैं। वेदों की खासियत यह है कि हर सृष्टि में उनका उच्चारण पहले से चले आ रहे क्रम के ठीक अनुसार (*Sajātīyoccāraṇāpekṣa*) होता है।',
          simpleDeepHi:
            'यहाँ Advaita **Nyāya** और **Pūrva Mīmāṃsā** दोनों के बीच एक संतुलित रास्ता निकालता है: Nyāya के खिलाफ, *Īśvara* वेदों के स्वतंत्र रचयिता नहीं हैं, बल्कि प्रलय के बाद पहले जैसी ही परंपरा (*yathāpūrvam*) को स्मरण कर दोहराते हैं। और Mīmāṃsā के खिलाफ, Advaita महाप्रलय (*mahāpralaya*) और अक्षरों के अनित्य (*anitya varṇas*) होने को भी मानता है—सिर्फ क्रम की स्वतंत्र रचना का निषेध करता है।',
          layer1_whatIsIt:
            'In the concluding section of *Vedānta Paribhāṣā* Chapter 4 (Mādhavānanda pp. 111–120), Dharmarāja defends the **apauruṣeyatva** (non-personal origin / authorlessness) of the Vedas. Crucially, Advaita carves a **middle path distinct from both Nyāya and Pūrva Mīmāṃsā**: against Nyāya, the Vedas were *not* freely composed by *Īśvara*; against Mīmāṃsā, syllables (*varṇas*) are *impermanent* (*anitya*) and cosmic cycles undergo dissolution (*mahāpralaya*), with *Īśvara* simply recalling and manifesting the exact *same* Vedic order (*yathāpūrvam*) at each new creation.',
          layer2_whyItMattersAndAnalogy:
            'Why does Advaita care whether *Īśvara* "wrote" the Veda? Because if someone freely *composed* the Vedas from scratch—even an omniscient *Īśvara*—critics could always ask how we know the author wasn’t biased, testing us, or inventing arbitrary rules. Conversely, if cosmic cycles dissolve periodically (*pralaya*), how can an unbroken chain of human teachers keep the Vedas alive across cosmic dark ages without a composer? Picture a **master archivist restoring a destroyed library from perfect memory**: *Īśvara* did not *compose* Shakespeare’s plays or invent the Vedas anew—he reproduces them verbatim in the exact pre-existing sequence (*sajātīyoccāraṇāpekṣa*) at the dawn of every cosmic cycle!',
          layer3_deepMechanism:
            'Dharmarāja constructs a rigorous triangular defense of *apauruṣeyatva* (Mādhavānanda pp. 111–120): **(1) Precise definition of *Apauruṣeyatva*:** A text is **pauruṣeya** (personally authored, like *Raghuvaṃśa* or *Mahābhārata*) if its utterance is **independent of any prior utterance of the exact same order (*sajātīyoccāraṇānapekṣoccāraṇaviṣayatvam*)**—i.e., freshly invented by an author. A text is **apauruṣeya** if every utterance of it **depends upon/follows a prior identical utterance (*sajātīyoccāraṇāpekṣoccāraṇaviṣayatvam*)**! Notice how this makes *repetition* of Kālidāsa’s verse still belong to a *pauruṣeya* work because its *original* utterance was independent of any prior exemplar, whereas the Veda has *no* unpreceded first composition! **(2) Refutation of Nyāya’s *Vākyatvāt* Inference:** Nyāya argues: *"The Vedas are personally authored (pauruṣeya), because they are collections of sentences (vākyatvāt), like Kālidāsa’s poems / Mahābhārata."* Dharmarāja dismantles this inference: (a) **No author is remembered (*kartṛ-smaraṇābhāva*):** whereas Vyāsa is universally remembered as author of the *Mahābhārata*, zero author is remembered for the Vedas; (b) **Counter-inference / Upādhi:** Even if *Īśvara* utters the Vedas at creation (*"dhātā yathāpūrvam akalpayat"*; *"niḥśvasitam asya vedāḥ"*), He utters them strictly **as previously ordered (*yathāpūrvam*)**, making His utterance *sajātīyoccāraṇāpekṣa*—just like a teacher repeating an existing scripture rather than composing an original book! **(3) Divergence from Pūrva Mīmāṃsā:** Mīmāṃsā defends *apauruṣeyatva* by denying cosmic creation/dissolution (*pralaya*) and claiming letters/syllables (*varṇas*) are eternal substances (*nitya*) merely manifested by air. Dharmarāja *rejects* Mīmāṃsā’s *varṇa-nityatva*—treating letters (*varṇas*) as *anitya* (created qualities/sounds of *ākāśa* recognized across tokens via *so ’yaṃ gakāraḥ* through universal *gatva* or transient manifestation)—and affirms periodic *pralaya*, using *Īśvara*’s beginningless cosmic memory (*saṃskāra*) to bridge the *kalpa* gap without making *Īśvara* an independent author!',
          layer4_dialecticalObjections:
            'Nyāya objects from two angles: **(1)** Saying *"The Veda is breath-like (*niḥśvasitam*) from Brahman"* in *Bṛhadāraṇyaka Upaniṣad* 2.4.10 proves *Īśvara* originated it just as a poet creates verses! Dharmarāja replies that *breath* (*niḥśvasita*) symbolizes effortless, non-deliberate manifestation—precisely the opposite of intentional human composition (*buddhipūrvaka-kṛti*)—and *Śruti* explicitly adds *"yathāpūrvam"* ("just as in the previous *kalpa*"). **(2)** What about *Smṛti*, *Itihāsa*, and *Purāṇa* (which *do* have named authors like Manu or Vyāsa)? Dharmarāja clarifies that *Smṛtis* have derivative validity insofar as they rest upon remembered or inferred Vedic texts (*śruti-mūlaka*), whereas Vedic *śruti* possesses intrinsic, autonomous *svataḥ-prāmāṇya* grounded in unsublatedness and *apauruṣeyatva*.',
          layer5_expertFrontierAndTrap:
            'This is the classic **Master-Level Unit 4 Exam Differentiator**: compare **three positions on Vedic *Pauruṣeyatva*** cleanly: **(1) Nyāya:** Vedas are **pauruṣeya** (freely composed by omniscient *Īśvara* as *āpta*, proved by *vākyatvāt*); *varṇas* are *anitya*. **(2) Pūrva Mīmāṃsā:** Vedas are **apauruṣeya** and *nitya*; **no *Īśvara*** and **no *mahāpralaya***; *varṇas* themselves are *nitya*. **(3) Advaita Vedānta (*Vedānta Paribhāṣā* Ch. 4):** Vedas are **apauruṣeya** (*sajātīyoccāraṇāpekṣa*), YET Advaita accepts **mahāpralaya**, treats *varṇas* as **anitya**, and invokes **Īśvara** strictly as the **yathāpūrva transmitter/recollector** at the dawn of each *kalpa*—NOT as an autonomous author! Confusing Advaita with Mīmāṃsā on *varṇa-nityatva* or with Nyāya on *Īśvara*-authorship is the #1 Unit 4 trap.',
          primarySource: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 111–120)',
          recallAnchor: 'Apauruṣeya = sajātīyoccāraṇāpekṣa (needs prior identical utterance) | Advaita ≠ Nyāya (Īśvara recalls yathāpūrvam, doesn’t compose) | Advaita ≠ Mīmāṃsā (accepts mahāpralaya + anitya varṇas).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_arg1',
          title: 'Dharmarāja’s Proof That Tātparyānupapatti (Not Anvayānupapatti) Triggers Lakṣaṇā',
          proponent: 'Dharmarāja Adhvarīndra',
          sourceWork: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 102–105)',
          premises: [
            'P1 (Rival Nyāya–Alaṅkāra Thesis): *Lakṣaṇā* (secondary implication) is triggered solely when literal primary meaning yields syntactic-semantic incompatibility (*anvayānupapatti* / *mukhyārtha-bādha*, as in "a village on the Ganges").',
            'P2 (Counterexample — *"Kākebhyo dadhi rakṣyatām"*): In the injunction *"Protect the curd from the crows,"* the primary literal meaning ("crows") connects coherently with the verb ("protect curd from")—producing zero *anvayānupapatti*.',
            'P3 (Actual Linguistic Practice): Despite zero literal incompatibility, every competent listener grasps via *ajahal-lakṣaṇā* that *"crows"* signifies *all curd-stealing animals* (dogs, cats, crows), because protecting curd exclusively from crows while letting dogs devour it defeats the speaker’s obvious *tātparya* (preserving the curd).',
          ],
          bridgeRule:
            'Falsification by Counterexample: Since *lakṣaṇā* genuinely occurs in the presence of full literal *anvaya* whenever *tātparya* would otherwise fail, *anvayānupapatti* is not necessary.',
          conclusion:
            'Therefore, **tātparyānupapatti** (inability of the literal sense to satisfy the sentence’s intended purport)—not *anvayānupapatti*—is the true universal condition (*bīja*) triggering *lakṣaṇā*.',
          classicObjection:
            'A Nyāya semanticist objects that *"Protect the curd from crows"* simply relies on contextual *arthāpatti* or pragmatic common sense, leaving strict *lakṣaṇā* triggered only by *anvayānupapatti*.',
          counterReply:
            'Dharmarāja counters that *arthāpatti* is not the mechanism of word-signification (*vṛtti*)—and Advaita recognizes *śabda* directly communicating *"crows and other curd-destroyers"* through *ajahal-lakṣaṇā* because *tātparya* governs *all* word-interpretation, explaining both *"Gaṅgāyāṃ ghoṣaḥ"* (where *anvayānupapatti* is merely an *index* of *tātparyānupapatti*) and *"Kākebhyo dadhi rakṣyatām"* under a single unified rule.',
          simpleSummaryHi:
            'Nyāya-Alaṅkāra वाले मानते हैं कि *lakṣaṇā* (secondary meaning) सिर्फ तब लागू होती है जब literal meaning आपस में fit न हो (*anvayānupapatti*)। Dharmarāja इसके खिलाफ *’Kākebhyo dadhi rakṣyatām’* (’कौओं से दही बचाओ’) का उदाहरण देते हैं, जहाँ सीधा मतलब ग्रामर के हिसाब से बिल्कुल ठीक है, फिर भी हर सुनने वाला *ajahal-lakṣaṇā* से समझता है कि कुत्ते-बिल्ली से भी बचाना है क्योंकि असली उद्देश्य (*tātparya*) दही बचाना है। इसलिए *lakṣaṇā* की असली वजह *anvayānupapatti* नहीं, बल्कि **tātparyānupapatti** है।',
        },
        {
          id: 'u4_arg2',
          title: 'Advaita Refutation of Nyāya’s Vākyatvāt Inference for Vedic Pauruṣeyatva',
          proponent: 'Dharmarāja Adhvarīndra',
          sourceWork: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 111–116)',
          premises: [
            'P1 (Nyāya Syllogism): Nyāya infers *"The Vedas have a personal author (pauruṣeya), because they are collections of sentences (vākyatvāt), like Kālidāsa’s Raghuvaṃśa or the Mahābhārata."* ',
            'P2 (Criterion of *Apauruṣeyatva*): A text is *pauruṣeya* only if its utterance is independent of a prior utterance of the exact same sequential order (*sajātīyoccāraṇānapekṣa*); if every utterance depends on a prior identical order (*sajātīyoccāraṇāpekṣa*), it is *apauruṣeya*.',
            'P3 (Absence of Remembered Composer + *Yathāpūrva* Tradition): Unlike the *Mahābhārata* (universally attributed to Vyāsa) or *Raghuvaṃśa* (Kālidāsa), no original composer of the Vedas is remembered (*kartṛ-smaraṇābhāva*), and scripture declares that even *Īśvara* manifests them *yathāpūrvam* ("exactly as in the prior *kalpa*").',
          ],
          bridgeRule:
            'Vitiation of *Vyāpti* via *Satpratipakṣa / Upādhi*: *Vākyatva* (sentence-hood) fails to prove free authorship unless the utterance lacks dependence on a prior identical sequence (*sajātīyoccāraṇānapekṣatva*).',
          conclusion:
            'Therefore, Nyāya’s *vākyatvāt* inference fails, and the Vedas are *apauruṣeya*—transmitted cyclically by *Īśvara* without personal composition, preserving error-free *śabda-pramāṇa*.',
          classicObjection:
            'Nyāya objects that since Advaita itself admits *mahāpralaya* (complete cosmic dissolution) where human lineages perish, someone must initiate the Vedic sentences at the start of each new *kalpa*—and initiating speech *is* authoring it (*pauruṣeyatva*).',
          counterReply:
            'Dharmarāja replies that a teacher reciting the *Gītā* after a period of silence does not *author* the *Gītā*; likewise, omniscient *Īśvara* at creation recalls the beginningless Vedic order from latent cosmic memory (*saṃskāra*) *yathāpūrvam*, making His utterance *sajātīyoccāraṇāpekṣa* and leaving the Vedas strictly *apauruṣeya*.',
          simpleSummaryHi:
            'Nyāya स्कूल तर्क देता है कि वेद वाक्य हैं (*vākyatvāt*), इसलिए कालिदास के काव्य की तरह उनका भी कोई रचयिता (*pauruṣeya*) होना चाहिए। Dharmarāja इसे काटते हुए कहते हैं कि कोई ग्रंथ *pauruṣeya* तभी होता है जब उसका उच्चारण पहले के बिल्कुल वैसे ही उच्चारण पर निर्भर न हो, जबकि वेद हर कल्प में *Īśvara* द्वारा पहले की तरह (*yathāpūrvam*) बिना किसी रचनाकार के दोहराए जाते हैं। Nyāya पूछता है कि *mahāpralaya* के बाद कोई नया शुरू करने वाला तो चाहिए, तो Dharmarāja जवाब देते हैं कि जैसे शांत रहने के बाद *Gītā* पढ़कर सुनाने वाला टीचर उसका लेखक नहीं बन जाता, वैसे ही *Īśvara* वेद का रचयिता नहीं, सिर्फ transmitter है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Śābdabodha',
          transliteration: 'शाब्दबोध',
          tradition: 'Advaita Vedānta (*Vedānta Paribhāṣā*)',
          literalMeaning: 'Cognition generated by words / verbal comprehension',
          technicalMeaning:
            'The direct relational cognition of sentence-meaning arising from words when the four causal conditions—*ākāṅkṣā, yogyatā, āsatti,* and *tātparya-jñāna*—are fulfilled, irreducible to *anumāna*.',
          simpleMeaningHi:
            'शब्दों से होने वाला सीधा वाक्य-ज्ञान, जो *ākāṅkṣā, yogyatā, āsatti* और *tātparya-jñāna*—इन चार कारणों के पूरा होने पर होता है। Advaita मानता है कि इसे *anumiti* (inference) में नहीं बदला जा सकता।',
          contrastTerm: 'Anumiti (inferential cognition via parāmarśa)',
          sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 89–96)',
        },
        {
          term: 'Tātparya',
          transliteration: 'तात्पर्य',
          tradition: 'Advaita Vedānta (*Vedānta Paribhāṣā*)',
          literalMeaning: 'Being directed toward that / purport',
          technicalMeaning:
            'Redefined by Dharmarāja as the capacity of a sentence to produce cognition of a specific meaning (*tat-pratīti-janana-yogyatva*), provided it is not uttered with the intention of conveying another meaning (*anuccāritatva*).',
          simpleMeaningHi:
            'Dharmarāja की भाषा में वाक्य की किसी खास अर्थ को पैदा करने की क्षमता (*tat-pratīti-janana-yogyatva*), बशर्ते उसे किसी दूसरे इरादे से न बोला गया हो। यह Nyāya की *vaktṛ-icchā* (बोलने वाले की इच्छा) वाली परिभाषा से अलग है।',
          contrastTerm: 'Vaktṛ-icchā (Nyāya’s speaker-wish definition)',
          sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 93–96)',
        },
        {
          term: 'Śakti',
          transliteration: 'शक्ति',
          tradition: 'Advaita Vedānta (*Vedānta Paribhāṣā*)',
          literalMeaning: 'Potency / primary significative power',
          technicalMeaning:
            'An independent relational category (*padārthāntara*) inherent in words whereby they directly denote their primary referent (*śakya*, specifically the universal *jāti*), rather than God’s arbitrary will (*Īśvarecchā*).',
          simpleMeaningHi:
            'शब्दों में मौजूद एक अलग शक्ति (*padārthāntara*) जिससे वे सीधे अपने मुख्य अर्थ (*jāti*) को बताते हैं, न कि ईश्वर की मर्ज़ी (*Īśvarecchā*) से। यह *lakṣaṇā* (secondary implication) से अलग है।',
          contrastTerm: 'Lakṣaṇā (secondary implication) / Īśvarecchā (Nyāya convention)',
          sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 96–102)',
        },
        {
          term: 'Jahad-ajahal-lakṣaṇā',
          transliteration: 'जहदजहल्लक्षणा',
          tradition: 'Advaita Vedānta (*Vedānta Paribhāṣā*)',
          literalMeaning: 'Implication that partly abandons and partly retains',
          technicalMeaning:
            'Also called *bhāga-tyāga-lakṣaṇā*: discarding contradictory qualifying adjuncts (*upādhis*) while retaining the identical pure core, exemplified by *"So ’yaṃ Devadattaḥ"* and *"Tat Tvam Asi"* (*śuddha-caitanya*).',
          simpleMeaningHi:
            'जिसे *bhāga-tyāga-lakṣaṇā* भी कहते हैं—जहाँ विरोधी गुणों (*upādhis*) को छोड़कर एक जैसे शुद्ध core को रख लिया जाता है, जैसे *’So ’yaṃ Devadattaḥ’* और *’Tat Tvam Asi’* में शुद्ध चैतन्य। यह पूरी तरह छोड़ने (*jahal*) और पूरा रखने (*ajahal*) के बीच का रास्ता है।',
          contrastTerm: 'Jahal-lakṣaṇā (total abandonment) / Ajahal-lakṣaṇā (full retention)',
          sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 106–110)',
        },
        {
          term: 'Apauruṣeyatva',
          transliteration: 'अपौरुषेयत्व',
          tradition: 'Advaita Vedānta (*Vedānta Paribhāṣā*)',
          literalMeaning: 'Non-personal origin / authorlessness',
          technicalMeaning:
            'The status of a text (the Veda) every utterance of which depends upon a prior utterance of the exact same sequential order (*sajātīyoccāraṇāpekṣa*), transmitted cyclically *yathāpūrvam* by *Īśvara* without free composition.',
          simpleMeaningHi:
            'किसी ग्रंथ (वेद) का बिना किसी व्यक्तिगत लेखक के होना, जहाँ हर उच्चारण पहले के ठीक उसी क्रम वाले उच्चारण पर निर्भर हो (*sajātīyoccāraṇāpekṣa*) और *Īśvara* इसे *yathāpūrvam* आगे बढ़ाते हैं। यह *pauruṣeyatva* (नई मौलिक रचना) से अलग है।',
          contrastTerm: 'Pauruṣeyatva (original authorship independent of prior identical utterance)',
          sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 111–120)',
        },
      ],
    },
  ],

  assessments: {
    // =========================================================================
    // 24 DEEP MCQS (6 PER UNIT · BALANCED KEYS: 6 EACH OF 0, 1, 2, 3)
    // =========================================================================
    mcqs: [
      // --- UNIT 1 (Keys: 0, 1, 2, 3, 0, 2) ---
      {
        id: 'u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Vātsyāyana’s Fourfold Epistemic Nexus and Pravṛtti-Sāmarthya (NS 1.1.1)',
        sourceAnchor: 'Nyāyasūtra 1.1.1 & Vātsyāyana-bhāṣya',
        stem: 'In the opening of his *Nyāyabhāṣya* on *Nyāyasūtra* 1.1.1, how does Vātsyāyana establish that *pramāṇa* is purposeful (*arthavat*)?',
        stemHi: '*Nyāyasūtra* 1.1.1 पर अपने *Nyāyabhāṣya* की शुरुआत में Vātsyāyana यह कैसे साबित करते हैं कि *pramāṇa* सार्थक (*arthavat*) है?',
        options: [
          'Because apprehending an object via a *pramāṇa* consistently enables successful volitional action (*pravṛtti-sāmarthya*) to attain or avoid objects',
          'Because *pramāṇa* directly abolishes all external physical objects as *vācārambhaṇa* illusions',
          'Because the Vedas declare *pramāṇa* to be an eternal, authorless (*apauruṣeya*) substance',
          'Because *pramāṇa* produces sensory pleasure (*sukha*) as the permanent essence of *apavarga*',
        ],
        optionsHi: [
          'क्योंकि *pramāṇa* से किसी चीज़ को जानने पर उससे जुड़ी व्यावहारिक गतिविधि लगातार सफल होती है (*pravṛtti-sāmarthya*)',
          'क्योंकि *pramāṇa* सभी बाहरी भौतिक चीज़ों को सिर्फ *vācārambhaṇa* भ्रम मानकर खत्म कर देता है',
          'क्योंकि वेद *pramāṇa* को एक हमेशा रहने वाला और बिना लेखक वाला (*apauruṣeya*) पदार्थ बताते हैं',
          'क्योंकि *pramāṇa* इंद्रियों का सुख (*sukha*) देता है जो *apavarga* का स्थायी रूप है',
        ],
        correctIndex: 0,
        correctExplanation:
          'Vātsyāyana opens his *Bhāṣya* on *NS* 1.1.1 with *"pramāṇato ’rtha-pratipattau pravṛtti-sāmarthyād arthavat pramāṇam"*: without *pramāṇa* there is no apprehension of the object, and when action follows *pramāṇa*-mediated knowledge, it achieves real practical efficacy (*pravṛtti-sāmarthya*).',
        teachingTakeaway:
          'Nyāya validates *pramāṇa* not in an armchair vacuum, but via its indispensable link to *artha-pratipatti* and *pravṛtti-sāmarthya*.',
        explanationHi:
          'Vātsyāyana *Nyāyabhāṣya* की शुरुआत ही *"pramāṇato ’rtha-pratipattau pravṛtti-sāmarthyād arthavat pramāṇam"* से करते हैं—बिना *pramāṇa* के चीज़ नहीं जानी जाती, और जानने के बाद किया गया काम सफल होता है। इससे साफ है कि Nyāya *pramāṇa* की सच्चाई को उसके *artha-pratipatti* और व्यावहारिक सफलता (*pravṛtti-sāmarthya*) से जोड़ता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Advaita Ontological Confusion',
            whyTempting:
              'Students recall *vācārambhaṇa* from classical Indian metaphysics (*DSC 1*) and project illusionism onto Nyāya.',
            refutation:
              'Nyāya is staunchly realist: *pramāṇa* discloses real *prameyas* so the agent (*pramātṛ*) can act successfully upon an objective world.',
          },
          2: {
            trapName: 'Mīmāṃsā/Advaita Scriptural Projection',
            whyTempting:
              'Both Mīmāṃsā and Advaita defend Vedic *apauruṣeyatva* (Unit 4) and intrinsic validity (*svataḥ-prāmāṇya*).',
            refutation:
              'Nyāya upholds *parataḥ-prāmāṇya* (extrinsic testing of validity via *pravṛtti-sāmarthya*) and treats the Vedas as *pauruṣeya* (*Īśvara*-spoken), never *apauruṣeya*.',
          },
          3: {
            trapName: 'Hedonistic Apavarga Distortion',
            whyTempting:
              '*NS* 1.1.1 links *tattvajñāna* to *niḥśreyasa* (*apavarga*), tempting students to equate *apavarga* with eternal pleasure.',
            refutation:
              'Vātsyāyana explicitly rejects eternal positive pleasure in *apavarga* under *NS* 1.1.2/1.1.22, defining release as absolute freedom from *duḥkha*.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'The Five-Link Bondage and Liberation Chain (NS 1.1.2)',
        sourceAnchor: 'Nyāyasūtra 1.1.2 & Vātsyāyana-bhāṣya',
        stem: 'According to *Nyāyasūtra* 1.1.2 (*duḥkha-janma-pravṛtti-doṣa-mithyājñānānām uttarottarāpāye tadanantarāpāyād apavargaḥ*), what is the exact causal sequence through which *tattvajñāna* yields *apavarga*?',
        stemHi: '*Nyāyasūtra* 1.1.2 (*duḥkha-janma-pravṛtti-doṣa-mithyājñānānām uttarottarāpāye tadanantarāpāyād apavargaḥ*) के अनुसार, *tattvajñāna* से *apavarga* मिलने का सही क्रम क्या है?',
        options: [
          'Destroying *duḥkha* first → destroying *janma* → destroying *pravṛtti* → destroying *doṣa* → destroying *mithyājñāna*',
          'Destroying *mithyājñāna* → cessation of *doṣa* → cessation of *pravṛtti* → cessation of *janma* → cessation of *duḥkha* (*apavarga*)',
          'Destroying *pravṛtti* through forced inactivity → destruction of *mithyājñāna* → attainment of eternal sensory bliss',
          'Destroying *doṣa* via ritual sacrifice alone → direct attainment of *apavarga* without removing *mithyājñāna*',
        ],
        optionsHi: [
          'पहले *duḥkha* खत्म → फिर *janma* → फिर *pravṛtti* → फिर *doṣa* → फिर *mithyājñāna* खत्म',
          '*mithyājñāna* खत्म → *doṣa* का नाश → *pravṛtti* रुकना → *janma* रुकना → *duḥkha* का पूरा अंत (*apavarga*)',
          'ज़बरदस्ती काम छोड़कर *pravṛtti* रोकना → *mithyājñāna* खत्म → अनंत इंद्रिय-सुख पाना',
          'सिर्फ यज्ञ-कर्म से *doṣa* हटाना → बिना *mithyājñāna* हटाए सीधे *apavarga* पाना',
        ],
        correctIndex: 1,
        correctExplanation:
          'In *NS* 1.1.2, the sūtra lists the chain from fruit backward to root (*duḥkha ← janma ← pravṛtti ← doṣa ← mithyājñāna*). Therefore, true knowledge (*tattvajñāna*) removes the root *mithyājñāna* first, which successively removes *doṣa*, *pravṛtti*, *janma*, and *duḥkha*, resulting in *apavarga*.',
        teachingTakeaway:
          'Notice the Sanskrit syntax of *uttarottarāpāye*: the reverse causal dismantling moves from *mithyājñāna* down through *doṣa, pravṛtti, janma* to *duḥkha*.',
        explanationHi:
          '*NS* 1.1.2 में शृंखला फल से जड़ की ओर उलटे क्रम में लिखी है (*duḥkha ← janma ← pravṛtti ← doṣa ← mithyājñāna*)। इसलिए *tattvajñāna* सबसे पहले जड़ यानी *mithyājñāna* को हटाता है, जिससे क्रम से *doṣa, pravṛtti, janma* और आखिर में *duḥkha* खत्म होकर *apavarga* मिलता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Left-to-Right Compound Trap',
            whyTempting:
              'The sūtra’s compound starts with *duḥkha* on the left and ends with *mithyājñāna* on the right, leading students to read the eradication sequence forward left-to-right.',
            refutation:
              'You cannot abolish suffering (*duḥkha*) or birth (*janma*) directly before shutting off their root cause *mithyājñāna*; *uttarottara* indicates moving backward from the latter/root term (*mithyājñāna*) to each immediately dependent effect.',
          },
          2: {
            trapName: 'Quietistic Action-First Fallacy',
            whyTempting:
              'Some ascetic traditions prioritize halting physical action (*pravṛtti*) before cognitive realization.',
            refutation:
              'Vātsyāyana stresses that as long as *mithyājñāna* and *doṣas* (*rāga, dveṣa, moha*) remain, *pravṛtti* inevitably re-arises; nor does *apavarga* confer eternal sensory bliss.',
          },
          3: {
            trapName: 'Ritualistic Bypass',
            whyTempting:
              'Early Mīmāṃsā emphasizes ritual karma as central to the Vedic path.',
            refutation:
              'Nyāya strictly identifies *tattvajñāna* (removing *mithyājñāna*) as the indispensable upstream destroyer of *doṣa* and rebirth.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Pramāṇa-Samplava and the Tulā Analogy (NS 1.1.3)',
        sourceAnchor: 'Vātsyāyana-bhāṣya on Nyāyasūtra 1.1.3',
        stem: 'Consider the following statements regarding Vātsyāyana’s commentary on *Nyāyasūtra* 1.1.3:\nI. *Pramāṇa-samplava* means that multiple *pramāṇas* (such as *śabda, anumāna,* and *pratyakṣa*) can converge on the very same object, such as fire or *ātman*.\nII. Vātsyāyana insists that *every* knowable object without exception—including heaven (*svarga*)—is accessible to all four *pramāṇas*.\nIII. Using the analogy of a weighing balance (*tulā*), Vātsyāyana shows that an entity functioning as a *pramāṇa* in one cognitive context can become a *prameya* in another.\nWhich of the above statements are correct?',
        stemHi: '*Nyāyasūtra* 1.1.3 पर Vātsyāyana की टिप्पणी से जुड़े इन कथनों पर ध्यान दें: I. *Pramāṇa-samplava* का मतलब है कई *pramāṇas* (*śabda, anumāna, pratyakṣa*) एक ही चीज़ (जैसे आग या *ātman*) को जान सकते हैं। II. Vātsyāyana कहते हैं कि *svarga* समेत दुनिया की हर चीज़ चारों *pramāṇas* से जानी जा सकती है। III. तराजू (*tulā*) के उदाहरण से वे दिखाते हैं कि जो एक जगह *pramāṇa* है, वह दूसरी जगह *prameya* बन सकता है। इनमें से कौन-से कथन सही हैं?',
        options: ['I and II only', 'II and III only', 'I and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II और III तीनों',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements I and III are exact teachings of Vātsyāyana on *NS* 1.1.3 (*pramāṇa-samplava* exemplified by fire and *ātman*, and the *tulā* balance analogy). Statement II is false: Vātsyāyana explicitly acknowledges *pramāṇa-vyavasthā* in restricted cases, noting that invisible post-mortem goals like heaven (*agnihotra* fruit) are known solely through *śabda*.',
        teachingTakeaway:
          'Vātsyāyana combines *pramāṇa-samplava* (where domains overlap) with pragmatic *vyavasthā* (for supersensible objects like *svarga*), avoiding rigid Buddhist exclusivism.',
        explanationHi:
          'कथन I और III सीधे Vātsyāyana के *NS* 1.1.3 भाष्य से हैं—आग/*ātman* में *pramāṇa-samplava* और तराजू (*tulā*) का उदाहरण। कथन II गलत है क्योंकि Vātsyāyana खुद मानते हैं कि *svarga* (स्वर्ग) जैसी इंद्रियों से परे चीज़ों पर सिर्फ *śabda* लागू होता है, यानी वहाँ *pramāṇa-vyavasthā* काम करती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Omission of Functional Relativity',
            whyTempting:
              'Students know *samplava* and mistakenly think Nyāya denies *any* domain restriction even for heaven, while overlooking the *tulā* example.',
            refutation:
              'Vātsyāyana explicitly contrasts universal convergence with *śabda*-exclusive *vyavasthā* (e.g., *agnihotra* leading to heaven), and explicitly uses *tulā* under *NS* 1.1.3 (and 2.1.16) to explain functional relativity.',
          },
          1: {
            trapName: 'Inverted Exclusion',
            whyTempting:
              'Accepting II mistakenly while recognizing the *tulā* analogy leads here.',
            refutation:
              'Statement I is the cornerstone of Vātsyāyana’s *Bhāṣya* on 1.1.3, whereas Statement II overgeneralizes *samplava* to supersensible Vedic fruits.',
          },
          3: {
            trapName: 'Absolutizing Pramāṇa-Samplava',
            whyTempting:
              'All three sound vaguely Nyāya-realist because I and III are canonical and II exaggerates I.',
            refutation:
              'Vātsyāyana explicitly qualifies *samplava* in his *Bhāṣya* on 1.1.3 by citing cases where only one *pramāṇa* applies (*kvacid vyavasthā*), such as *śabda* alone revealing heaven (*svarga*).',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Omission of Ātma–Manas Contact in NS 1.1.4',
        sourceAnchor: 'Vātsyāyana-bhāṣya on Nyāyasūtra 1.1.4',
        stem: '**Assertion [A]:** Although *Nyāyasūtra* 1.1.4 defines perception solely through *indriyārtha-sannikarṣa* (sense–object contact), Vātsyāyana holds that *ātma–manas* and *manas–indriya* contacts are still causally required for perception.\n**Reason [R]:** Gautama omitted *ātma–manas* and *manas–indriya* contacts from the sūtra because they are common (*sādhāraṇa*) to all cognitions (such as inference), whereas *indriyārtha-sannikarṣa* is the distinctive (*asādhāraṇa*) cause of perception.',
        stemHi: '**Assertion [A]:** हालाँकि *Nyāyasūtra* 1.1.4 में सिर्फ *indriyārtha-sannikarṣa* का नाम है, फिर भी Vātsyāyana मानते हैं कि *pratyakṣa* के लिए *ātma–manas* और *manas–indriya* का संपर्क भी ज़रूरी है। **Reason [R]:** Gautama ने इन्हें सूत्र में इसलिए नहीं लिखा क्योंकि ये सभी ज्ञान (*anumāna* आदि) में कॉमन (*sādhāraṇa*) कारण हैं, जबकि *indriyārtha-sannikarṣa* सिर्फ *pratyakṣa* का खास (*asādhāraṇa*) कारण है।',
        options: [
          '[A] is true, but [R] is false',
          '[A] is false, but [R] is true',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है',
          '[A] गलत है, लेकिन [R] सही है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
        ],
        correctIndex: 3,
        correctExplanation:
          'Both [A] and [R] are true, and [R] directly reproduces Vātsyāyana’s explicit defense in his *Bhāṣya* on *NS* 1.1.4: *ātma–manas* and *manas–indriya* contacts operate in inference and memory too, so Gautama singled out the differentiating (*asādhāraṇa*) cause—*indriyārtha-sannikarṣa*—without denying the other two.',
        teachingTakeaway:
          'Definitional economy in the *Nyāyasūtra* names the *asādhāraṇa* (differentiating) cause while presupposing *sādhāraṇa* (common) causal conditions.',
        explanationHi:
          '[A] और [R] दोनों सही हैं और [R] सीधे Vātsyāyana का तर्क बताता है: *ātma–manas* और *manas–indriya* संपर्क तो अनुमान और याददाश्त में भी होते हैं। इसलिए सूत्र को संक्षिप्त रखने के लिए Gautama ने केवल अलग पहचान वाले (*asādhāraṇa*) कारण *indriyārtha-sannikarṣa* को लिखा।',
        distractorAnalysis: {
          0: {
            trapName: 'Literalist Misreading of NS 1.1.4',
            whyTempting:
              'Students suppose *indriyārtha-sannikarṣa* is the *sole* causal contact rather than the *differentiating* one.',
            refutation:
              'Vātsyāyana explicitly asks why *ātma–manas* contact was omitted and answers precisely via the *sādhāraṇa* vs. *asādhāraṇa* distinction.',
          },
          1: {
            trapName: 'Internal-Contradiction Assumption',
            whyTempting:
              'Remembering Dignāga’s later critique of Nyāya’s *ātma–manas* contact makes students reject [A].',
            refutation:
              'While Dignāga attacks this in Unit 3, Vātsyāyana himself unmistakably affirms [A] and justifies it by [R] in Unit 1.',
          },
          2: {
            trapName: 'Disconnected Explanation Error',
            whyTempting:
              'Students recognize both statements as true Nyāya claims yet fail to see their explanatory link.',
            refutation:
              '[R] is the exact causal explanation Vātsyāyana gives to resolve why [A] does not render *NS* 1.1.4 incomplete.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Precision of the Qualifiers in NS 1.1.4',
        sourceAnchor: 'Nyāyasūtra 1.1.4 & Vātsyāyana-bhāṣya',
        stem: 'Suppose a traveler in a scorching desert sees shimmering sun-rays (*marīci*) and forms the immediate, unwavering certainty "There is water ahead"; meanwhile, another traveler in twilight sees a tall silhouette and hesitates, "Is that a post (*sthāṇu*) or a person (*puruṣa*)?" Which pair of qualifiers in *NS* 1.1.4 respectively excludes these two defective cognitions?',
        stemHi: 'तपती रेगिस्तान में एक यात्री सूरज की चमकती किरणों (*marīci*) को देखकर पक्का मान लेता है ’आगे पानी है’; वहीं धुंधलके में दूसरा यात्री सोच में पड़ जाता है ’यह खंभा (*sthāṇu*) है या इंसान (*puruṣa*)?’ *NS* 1.1.4 के कौन-से दो qualifiers इन दोनों ग़लत ज्ञानों को क्रमशः बाहर करते हैं?',
        options: [
          '*Avyabhicāri* excludes the mirage-water illusion (*bhrama*); *vyavasāyātmakam* excludes the post-or-person doubt (*saṃśaya*)',
          '*Vyavasāyātmakam* excludes the mirage-water illusion; *avyapadeśyam* excludes the post-or-person doubt',
          '*Avyapadeśyam* excludes the mirage-water illusion; *avyabhicāri* excludes the post-or-person doubt',
          '*Indriyārtha-sannikarṣotpannam* excludes both cases because neither involves real sensory contact',
        ],
        optionsHi: [
          '*Avyabhicāri* मृगतृष्णा के भ्रम (*bhrama*) को हटाता है; *vyavasāyātmakam* खंभे-इंसान के शक (*saṃśaya*) को हटाता है',
          '*Vyavasāyātmakam* मृगतृष्णा के भ्रम को हटाता है; *avyapadeśyam* खंभे-इंसान के शक को हटाता है',
          '*Avyapadeśyam* मृगतृष्णा के भ्रम को हटाता है; *avyabhicāri* खंभे-इंसान के शक को हटाता है',
          '*Indriyārtha-sannikarṣotpannam* दोनों को बाहर करता है क्योंकि दोनों में कोई संपर्क नहीं होता',
        ],
        correctIndex: 0,
        correctExplanation:
          'Both examples come directly from Vātsyāyana’s *Bhāṣya* on *NS* 1.1.4! The mirage ("water" in sun-rays, *marīci*) is an illusion (*bhrama/viparyaya*) excluded by *avyabhicāri* (non-erroneous); the twilight hesitation (*sthāṇur vā puruṣo vā*) is doubt (*saṃśaya*) excluded by *vyavasāyātmakam* (definite/determinate).',
        teachingTakeaway:
          'Each qualifier in *NS* 1.1.4 removes a distinct *ativyāpti*: *avyapadeśya* → verbal intrusion; *avyabhicāri* → error (*marīci*); *vyavasāyātmaka* → doubt (*sthāṇu-puruṣa*).',
        explanationHi:
          'ये दोनों उदाहरण सीधे Vātsyāyana के *Bhāṣya* से हैं। सूरज की किरणों में पानी दिखना भ्रम (*bhrama/viparyaya*) है जिसे *avyabhicāri* (अभ्रांत) बाहर करता है, और ’खंभा या आदमी’ वाला शक (*saṃśaya*) पक्का न होने से *vyavasāyātmakam* द्वारा बाहर किया जाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Qualifier–Defect Inversion',
            whyTempting:
              'Since the mirage-traveler seems overly certain and the twilight-traveler doubts, students mismatch *vyavasāyātmakam* with mirage.',
            refutation:
              '*Vyavasāyātmakam* means *certain/ascertained*, so the certain-yet-false mirage passes *vyavasāyātmakam* and must be excluded by *avyabhicāri* (non-deviating from truth).',
          },
          2: {
            trapName: 'Misplaced Avyapadeśya Scope',
            whyTempting:
              'Thinking "water" is a word-label makes students assign *avyapadeśyam* to mirage.',
            refutation:
              '*Avyapadeśyam* excludes *śābda* dependence / word-mediated knowledge, whereas mirage is a false perceptual *bhrama* of water excluded specifically by *avyabhicāri*.',
          },
          3: {
            trapName: 'Denial of Sensory Contact in Error/Doubt',
            whyTempting:
              'Students assume illusions and doubts involve no sense–object contact at all.',
            refutation:
              'Vātsyāyana explicitly notes that *both* mirage and post–person doubt *do* arise from genuine eye–ray or eye–silhouette contact (*indriyārtha-sannikarṣa*), which is precisely why the extra qualifiers are required.',
          },
        },
      },
      {
        id: 'u1_q6',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Vātsyāyana vs. Later Nyāya on Avyapadeśya and Manas (NS 1.1.4)',
        sourceAnchor: 'Vātsyāyana-bhāṣya on Nyāyasūtra 1.1.4 & 1.1.12',
        stem: 'Which exegetical statement accurately captures Vātsyāyana’s *own* position in his *Bhāṣya* on *NS* 1.1.4 regarding *avyapadeśyam* and the internal perception of pleasure/pain (*sukha/duḥkha*)?',
        stemHi: '*NS* 1.1.4 पर Vātsyāyana के *खुद के* *Bhāṣya* में *avyapadeśyam* और सुख-दुख (*sukha/duḥkha*) के आंतरिक प्रत्यक्ष के बारे में कौन-सा कथन बिल्कुल सही है?',
        options: [
          'Vātsyāyana equates *avyapadeśyam* strictly with *nirvikalpaka* and denies that *manas* can serve as an *indriya*',
          'Vātsyāyana treats *avyapadeśyam* as identical to Buddhist *kalpanāpoḍham* and restricts *NS* 1.1.4 strictly to external *bhūta* objects',
          'Vātsyāyana explains *avyapadeśyam* as excluding verbal-designation dependence (not yet using *nirvikalpaka/savikalpaka* terminology), and counts *manas* as an *indriya* via allied *śāstra* consensus despite its omission in *NS* 1.1.12',
          'Vātsyāyana holds that pleasure and pain are known only by inference (*anumāna*) because *manas* has zero *sannikarṣa* with *ātman*',
        ],
        optionsHi: [
          'Vātsyāyana *avyapadeśyam* को सीधे *nirvikalpaka* मानते हैं और *manas* को *indriya* मानने से इनकार करते हैं',
          'Vātsyāyana *avyapadeśyam* को बौद्धों के *kalpanāpoḍham* जैसा मानते हैं और *NS* 1.1.4 को सिर्फ बाहरी *bhūta* पदार्थों तक सीमित रखते हैं',
          'Vātsyāyana *avyapadeśyam* का मतलब शब्द-ज्ञान पर निर्भर न होना बताते हैं (अभी *nirvikalpaka/savikalpaka* शब्द नहीं लाते), और *NS* 1.1.12 में नाम न होने पर भी अन्य *śāstra* सहमति से *manas* को *indriya* मानते हैं',
          'Vātsyāyana मानते हैं कि सुख-दुख सिर्फ *anumāna* से जाने जाते हैं क्योंकि *manas* का *ātman* से कोई संपर्क नहीं होता',
        ],
        correctIndex: 2,
        correctExplanation:
          'In his *Bhāṣya* on *NS* 1.1.4, Vātsyāyana interprets *avyapadeśyam* to guard against confusing perception with verbal designation (*nāmadheya-śabda*)—it was Vācaspati Miśra centuries later who mapped *avyapadeśya/vyavasāyātmaka* onto *nirvikalpaka/savikalpaka*. Likewise, Vātsyāyana defends internal perception of *sukha/duḥkha* by noting *manas* functions as an *indriya* via *tantrāntara-samācāra* even though omitted from the five elemental senses in *NS* 1.1.12.',
        teachingTakeaway:
          'Never project Vācaspati Miśra’s *nirvikalpaka/savikalpaka* split backward onto Vātsyāyana’s own text without noting the historical shift.',
        explanationHi:
          'Vātsyāyana अपने *Bhāṣya* में *avyapadeśyam* से इंद्रिय-ज्ञान को शाब्दिक ज्ञान से अलग करते हैं—*nirvikalpaka/savikalpaka* का बंटवारा तो सदियों बाद Vācaspati Miśra ने किया। साथ ही वे दूसरे शास्त्रों (*tantrāntara*) की सहमति से *manas* को इंद्रिय मानकर सुख-दुख का प्रत्यक्ष सिद्ध करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Retrojective Commentarial Anachronism',
            whyTempting:
              'Standard textbooks summarize *NS* 1.1.4 through Vācaspati Miśra’s famous *nirvikalpaka/savikalpaka* reading.',
            refutation:
              'Vātsyāyana’s *Bhāṣya* itself explains *avyapadeśya* as excluding *śabda*-generated/verbal-relation confusion and explicitly affirms *manas* as an *indriya* on *NS* 1.1.4.',
          },
          1: {
            trapName: 'Buddhist Equivocation',
            whyTempting:
              'Dignāga’s *kalpanāpoḍham* sounds superficially similar to *avyapadeśyam*.',
            refutation:
              'Vātsyāyana never rejects conceptual universals or qualities in perception as Dignāga does; and he explicitly brings internal *sukha/duḥkha* under *pratyakṣa* via *manas*.',
          },
          3: {
            trapName: 'Sāṃkhya/Inferential Misattribution',
            whyTempting:
              'Students forget how *NS* 1.1.16 infers *manas* as a substance and assume pleasure/pain are inferred rather than perceived.',
            refutation:
              'For Nyāya, while the *existence of manas* is inferred (*NS* 1.1.16), *pleasure and pain* themselves are directly *perceived* (*mānasa-pratyakṣa*) via *ātma–manas* contact (*sannikarṣa*).',
          },
        },
      },

      // --- UNIT 2 (Keys: 1, 3, 0, 2, 1, 3) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Buddhi, Smṛti, and Yathārthānubhava (Tarkasaṃgraha)',
        sourceAnchor: 'Tarkasaṃgraha & Dīpikā (Buddhi section)',
        stem: 'In Annaṃbhaṭa’s *Tarkasaṃgraha*, how is *pramā* (*yathārtha-anubhava*) rigorously defined, and why is true memory (*smṛti*) excluded from it?',
        stemHi: 'Annaṃbhaṭa के *Tarkasaṃgraha* में *pramā* (*yathārtha-anubhava*) की सटीक परिभाषा क्या है, और सच्ची याददाश्त (*smṛti*) को इससे बाहर क्यों रखा गया है?',
        options: [
          'As cognition caused solely by latent mental impressions (*saṃskāra-mātra-janya*); memory is excluded because it is always false',
          'As presentative apprehension (*anubhava*) of a property in a locus that genuinely possesses it (*tadvati tat-prakāraka*); memory is excluded because it arises purely from *saṃskāra* and borrows its truth from prior *anubhava*',
          'As cognition never previously known (*anadhigata*); memory is excluded purely because it repeats an old fact',
          'As cognition verified by *tarka*; memory is excluded because *tarka* is an *anubhava* of non-existence',
        ],
        optionsHi: [
          'सिर्फ पुराने संस्कार से पैदा होने वाला ज्ञान (*saṃskāra-mātra-janya*); याददाश्त इसलिए बाहर है क्योंकि वह हमेशा झूठी होती है',
          'किसी चीज़ में जो गुण सच में मौजूद है उसी का सीधा अनुभव (*tadvati tat-prakāraka*); *smṛti* इसलिए बाहर है क्योंकि वह केवल *saṃskāra* से पैदा होती है और अपनी सच्चाई पिछले *anubhava* से उधार लेती है',
          'ऐसा ज्ञान जो पहले कभी न जाना गया हो (*anadhigata*); *smṛti* पुरानी बात दोहराने के कारण बाहर है',
          '*Tarka* से जाँचा गया ज्ञान; *smṛti* बाहर है क्योंकि *tarka* अभाव का अनुभव है',
        ],
        correctIndex: 1,
        correctExplanation:
          'Annaṃbhaṭa divides *buddhi* into *smṛti* (*saṃskāra-mātra-janya*) and *anubhava* (*tad-bhinnam*), defining *pramā* (*yathārtha-anubhava*) as *tadvati tat-prakārako ’nubhavaḥ* (e.g., silver-ness cognized in real silver). Even true memory is excluded from *pramā* because its validity is derivative from the original *anubhava*, not an independent presentative grasp.',
        teachingTakeaway:
          'Nyāya omits Bhāṭṭa Mīmāṃsā’s novelty requirement (*anadhigatatva*) so continuous perception (*dhārāvāhika-jñāna*) stays valid, while excluding *smṛti* by splitting *buddhi* into *smṛti* and *anubhava* first.',
        explanationHi:
          'Annaṃbhaṭa *buddhi* को *smṛti* (*saṃskāra-mātra-janya*) और *anubhava* में बाँटते हैं, और *pramā* को *tadvati tat-prakārako ’nubhavaḥ* कहते हैं। सच्ची *smṛti* को भी बाहर इसलिए रखा क्योंकि वह नया सीधा अनुभव (*anubhava*) नहीं, बल्कि पिछले अनुभव के *saṃskāra* की कॉपी है; यहाँ *anadhigatatva* की शर्त नहीं रखी गई है।',
        distractorAnalysis: {
          0: {
            trapName: 'Definition Swap',
            whyTempting:
              '*Saṃskāra-mātra-janya* is a verbatim Sanskrit phrase from *Tarkasaṃgraha* right next to *yathārthānubhava*.',
            refutation:
              '*Saṃskāra-mātra-janya* defines **smṛti**, NOT *pramā*; and Nyāya explicitly accepts that *smṛti* too can be *yathārtha* (true) or *ayathārtha* (false), just not *pramā*!',
          },
          2: {
            trapName: 'Bhāṭṭa Mīmāṃsā Intrusion',
            whyTempting:
              'Mīmāṃsā and Advaita Vedānta classically define *pramā* using *anadhigatatva* (novelty/unacquiredness) specifically to exclude memory.',
            refutation:
              'Annaṃbhaṭa deliberately *rejects* the *anadhigatatva* condition in *Dīpikā* because it would invalidate continuous perception (*dhārāvāhika-jñāna*) of the same jar in seconds 2, 3, and 4.',
          },
          3: {
            trapName: 'Tarka Misclassification',
            whyTempting:
              '*Tarka* is mentioned right alongside *saṃśaya* and *viparyaya* in *Tarkasaṃgraha*.',
            refutation:
              'Annaṃbhaṭa classifies *tarka* itself under *ayathārtha-anubhava* (*apramā*) because it assumes a known counterfactual falsehood to aid inference, never as the defining criterion of *pramā*.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'The Sixfold Laukika Sannikarṣa (Tarkasaṃgraha)',
        sourceAnchor: 'Tarkasaṃgraha & Dīpikā (Pratyakṣa section)',
        stem: 'According to Annaṃbhaṭa’s *Tarkasaṃgraha*, match the perceived items **potness (*ghaṭatva*)**, **colorness (*rūpatva*)**, **sound (*śabda*)**, and **absence of a pot on the floor (*bhūtale ghaṭābhāvaḥ*)** to their exact ordinary sense–object contacts (*sannikarṣas*):',
        stemHi: 'Annaṃbhaṭa के *Tarkasaṃgraha* के अनुसार, **घटत्व (*ghaṭatva*)**, **रूपत्व (*rūpatva*)**, **शब्द (*śabda*)**, और **ज़मीन पर घड़े का अभाव (*bhūtale ghaṭābhāvaḥ*)** का सही *laukika sannikarṣa* क्रम चुनें:',
        options: [
          '*Saṃyoga*, *Saṃyukta-samavāya*, *Saṃyukta-samaveta-samavāya*, *Samavāya*',
          '*Saṃyukta-samaveta-samavāya*, *Saṃyukta-samavāya*, *Saṃyoga*, *Samaveta-samavāya*',
          '*Saṃyukta-samavāya*, *Samavāya*, *Saṃyoga*, *Viśeṣaṇa-viśeṣya-bhāva*',
          '*Saṃyukta-samavāya*, *Saṃyukta-samaveta-samavāya*, *Samavāya*, *Viśeṣaṇa-viśeṣya-bhāva*',
        ],
        optionsHi: [
          'क्रमशः *Saṃyoga*, *Saṃyukta-samavāya*, *Saṃyukta-samaveta-samavāya*, और *Samavāya*',
          'क्रमशः *Saṃyukta-samaveta-samavāya*, *Saṃyukta-samavāya*, *Saṃyoga*, और *Samaveta-samavāya*',
          'क्रमशः *Saṃyukta-samavāya*, *Samavāya*, *Saṃyoga*, और *Viśeṣaṇa-viśeṣya-bhāva*',
          'क्रमशः *Saṃyukta-samavāya*, *Saṃyukta-samaveta-samavāya*, *Samavāya*, और *Viśeṣaṇa-viśeṣya-bhāva*',
        ],
        correctIndex: 3,
        correctExplanation:
          '1. *Ghaṭatva* (universal of a substance) inheres directly in the conjoined pot → **Saṃyukta-samavāya**. 2. *Rūpatva* (universal of a quality) inheres in color (*rūpa*), which inheres in the conjoined pot → **Saṃyukta-samaveta-samavāya**. 3. *Śabda* (sound) is a quality inhering directly in the auditory *ākāśa* → **Samavāya**. 4. *Ghaṭābhāva* qualifies the conjoined floor → **Viśeṣaṇa-viśeṣya-bhāva**.',
        teachingTakeaway:
          'Count the inherence steps: substance (0: *saṃyoga*); quality/substance-universal (1: *saṃyukta-samavāya*); universal-of-quality (2: *saṃyukta-samaveta-samavāya*); sound in *ākāśa*-ear (direct *samavāya*); absence (*viśeṣaṇa-viśeṣya-bhāva*).',
        explanationHi:
          'आँख के जुड़े घड़े में *ghaṭatva* एक step के *samavāya* से है (*Saṃyukta-samavāya*), घड़े के रंग में *rūpatva* दो step से है (*Saṃyukta-samaveta-samavāya*), कान में *ākāśa* के अंदर *śabda* सीधे *Samavāya* से है, और ज़मीन पर घड़े का अभाव *Viśeṣaṇa-viśeṣya-bhāva* से दिखता है। इसलिए विकल्प D बिल्कुल सही क्रम है।',
        distractorAnalysis: {
          0: {
            trapName: 'Universal-Level Shift',
            whyTempting:
              'Students put *ghaṭatva* at slot 1 (*saṃyoga*) or drop *viśeṣaṇa-viśeṣya-bhāva* altogether.',
            refutation:
              '*Saṃyoga* joins only two substances (eye + pot), never a sense organ directly with a universal (*ghaṭatva*); and *abhāva* cannot inhere via *samavāya*.',
          },
          1: {
            trapName: 'Substance-Universal vs. Quality-Universal Swap',
            whyTempting:
              'Both *ghaṭatva* and *rūpatva* are universals (*jāti*), tempting students to place *ghaṭatva* at the 3-step *saṃyukta-samaveta-samavāya*.',
            refutation:
              '*Ghaṭatva* inheres directly in the pot (substance), requiring only 1 inherence (*saṃyukta-samavāya*), whereas *rūpatva* inheres in *rūpa* (which inheres in the pot), requiring 2 inherences.',
          },
          2: {
            trapName: 'Physical Sound-Contact Misconception',
            whyTempting:
              'Thinking sound hits the eardrum like a particle makes students assign *saṃyoga* to sound.',
            refutation:
              'In Nyāya-Vaiśeṣika, the ear (*śrotra*) IS bounded *ākāśa*, and sound (*śabda*) is a *guṇa* that can *only* inhere (*samavāya*) in *ākāśa*, never enter *saṃyoga* (which holds strictly between substances).',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Inferential Proof of Nirvikalpaka Pratyakṣa (Dīpikā)',
        sourceAnchor: 'Tarkasaṃgraha-dīpikā on Pratyakṣa',
        stem: '**Assertion [A]:** In *Tarkasaṃgraha-dīpikā*, Annaṃbhaṭa maintains that *nirvikalpaka* (indeterminate) perception is *atīndriya* (cannot be introspected by *anuvyavasāya*) and is established by inference rather than direct inner awareness.\n**Reason [R]:** Every determinate cognition of a qualified object (*viśiṣṭa-jñāna*, e.g., "This is a cow") presupposes prior cognition of the qualifier (*viśeṣaṇa-jñāna*, i.e., *gotva*), so to avoid an infinite regress (*anavasthā*), the foundational grasp of the qualifier must itself be *niṣprakāraka* (*nirvikalpaka*).',
        stemHi: '**Assertion [A]:** *Tarkasaṃgraha-dīpikā* में Annaṃbhaṭa कहते हैं कि *nirvikalpaka* प्रत्यक्ष *atīndriya* है (जिसे *anuvyavasāya* सीधे नहीं देख सकता) और इसे सीधा महसूस करने के बजाय *anumāna* से साबित किया जाता है। **Reason [R]:** हर *viśiṣṭa-jñāna* (जैसे ’यह गाय है’) के लिए पहले *viśeṣaṇa-jñāna* (*gotva* का ज्ञान) ज़रूरी है, इसलिए अंतहीन कड़ी (*anavasthā*) से बचने के लिए वह शुरुआती ज्ञान *niṣprakāraka* (*nirvikalpaka*) होना चाहिए।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is true, but [R] is false',
          '[A] is false, but [R] is true',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] सही है, लेकिन [R] गलत है',
          '[A] गलत है, लेकिन [R] सही है',
        ],
        correctIndex: 0,
        correctExplanation:
          'Both [A] and [R] are true and faithfully reproduce Annaṃbhaṭa’s *Dīpikā* proof for *nirvikalpaka*: because introspective apperception (*anuvyavasāya*) grasps only structured *saprakāraka* states (*"I know a pot"*), *nirvikalpaka* is *atīndriya* [A], and is inferred precisely from the causal prerequisite of *viśiṣṭa-jñāna* plus the need to stop infinite regress [R].',
        teachingTakeaway:
          'Unlike Dignāga, who treats non-conceptual sensation as the *only* true perception experienced directly, Annaṃbhaṭa makes *nirvikalpaka* an *inferred* theoretical prerequisite of *savikalpaka* judgment.',
        explanationHi:
          '[A] और [R] दोनों *Dīpikā* की सटीक दलील पेश करते हैं: हमारा *anuvyavasāya* सिर्फ ’मैं घड़े को जानता हूँ’ जैसे *saprakāraka* ज्ञान को ही पकड़ता है, इसलिए *nirvikalpaka* *atīndriya* रहता है। फिर भी *viśiṣṭa-buddhi* की शर्त पूरी करने और *anavasthā* टालने के लिए इसे मानना लाज़िमी है।',
        distractorAnalysis: {
          1: {
            trapName: 'Causal-Link Oversight',
            whyTempting:
              'Students know both sentences from class lectures without noticing that [R] is literally why [A] calls *nirvikalpaka* inferentially established.',
            refutation:
              '[R] gives the exact *anumāna* (*viśiṣṭajñāna-kāraṇatva* + *anavasthā-bhaya*) by which *Dīpikā* proves an imperceptible *nirvikalpaka* stage.',
          },
          2: {
            trapName: 'False Doubt About Viśiṣṭajñāna',
            whyTempting:
              'Grammarians and Viśiṣṭādvaitins reject [R] by denying *niṣprakāraka* cognition altogether.',
            refutation:
              'Within Annaṃbhaṭa’s *Dīpikā*, the causal law *viśiṣṭa-buddhiṃ prati viśeṣaṇa-jñānaṃ kāraṇam* is the centerpiece of the *nirvikalpaka* defense.',
          },
          3: {
            trapName: 'Direct-Introspection Myth',
            whyTempting:
              'Thinking "I saw *something* blurry before recognizing a snake" feels like directly remembering a *nirvikalpaka* experience.',
            refutation:
              '*Dīpikā* explicitly rules that out: even *"something blurry"* already has a *prakāra* ("blurry-thing-ness"); genuine *niṣprakāraka* (*nirvikalpaka*) lacks any *prakāra* for *anuvyavasāya* to grasp and is strictly *atīndriya*.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Distinguishing Kevalānvayi, Kevalavyatireki, and Hetvābhāsas',
        sourceAnchor: 'Tarkasaṃgraha & Dīpikā (Anumāna & Hetvābhāsa)',
        stem: 'Analyze the following four Nyāya inferential examples:\n1. *"The pot is nameable because it is knowable, like cloth."* (`ghaṭo ’bhidheyaḥ prameyatvāt paṭavat`)\n2. *"Earth differs from the remaining elements because it possesses smell."* (`pṛthivī itarebhyo bhidyate gandhavattvāt`)\n3. *"Sound is eternal because of soundness."* (`śabdo nityaḥ śabdatvāt`)\n4. *"The hill has smoke because it has fire."* (`parvato dhūmavān vahnimattvāt`)\nWhich classification accurately maps (1), (2), (3), and (4)?',
        stemHi: 'Nyāya के इन चार उदाहरणों का विश्लेषण करें: (1) *’घड़ा कहने योग्य है क्योंकि वह जानने योग्य है, कपड़े की तरह’* (`ghaṭo ’bhidheyaḥ prameyatvāt paṭavat`) (2) *’पृथ्वी बाकी तत्वों से अलग है क्योंकि इसमें गंध है’* (`pṛthivī itarebhyo bhidyate gandhavattvāt`) (3) *’शब्द नित्य है क्योंकि उसमें शब्दत्व है’* (`śabdo nityaḥ śabdatvāt`) (4) *’पहाड़ पर धुआँ है क्योंकि वहाँ आग है’* (`parvato dhūmavān vahnimattvāt`)। इनका सही वर्गीकरण कौन-सा है?',
        options: [
          '(1) *Anvayavyatireki*; (2) *Asādhāraṇa savyabhicāra*; (3) *Kevalavyatireki*; (4) *Viruddha*',
          '(1) *Kevalānvayi*; (2) *Viruddha*; (3) *Kevalavyatireki*; (4) *Bādhita*',
          '(1) *Kevalānvayi*; (2) *Kevalavyatireki*; (3) *Asādhāraṇa savyabhicāra*; (4) *Vyāpyatvāsiddha* (due to *upādhi*)',
          '(1) *Anupasaṃhārin*; (2) *Kevalavyatireki*; (3) *Sādhāraṇa savyabhicāra*; (4) *Svarūpāsiddha*',
        ],
        optionsHi: [
          '(1) *Anvayavyatireki*; (2) *Asādhāraṇa savyabhicāra*; (3) *Kevalavyatireki*; और (4) *Viruddha*',
          '(1) *Kevalānvayi*; (2) *Viruddha*; (3) *Kevalavyatireki*; और (4) *Bādhita*',
          '(1) *Kevalānvayi*; (2) *Kevalavyatireki*; (3) *Asādhāraṇa savyabhicāra*; और (4) *Vyāpyatvāsiddha* (*upādhi* के कारण)',
          '(1) *Anupasaṃhārin*; (2) *Kevalavyatireki*; (3) *Sādhāraṇa savyabhicāra*; और (4) *Svarūpāsiddha*',
        ],
        correctIndex: 2,
        correctExplanation:
          'All four are Annaṃbhaṭa’s exact textbook specimens! (1) *Kevalānvayi* (no *vipakṣa*, since everything is knowable and nameable); (2) *Kevalavyatireki* (valid negative concomitance: whatever does not differ from other elements lacks smell); (3) *Asādhāraṇa savyabhicāra* (soundness resides *only* in sound, neither in other eternal things nor non-eternal things, failing positive/negative confirmation); (4) *Vyāpyatvāsiddha* (vitiated by the *upādhi* *ārdrendhana-saṃyoga* [wet fuel]).',
        teachingTakeaway:
          'Memorize why (2) is a *valid* *Kevalavyatireki* whereas (3) is *Asādhāraṇa* fallacy: (2) has a valid *vyatireka-vyāpti* separating earth from non-earth, whereas (3) cannot establish eternity over non-eternity.',
        explanationHi:
          '(1) में कोई *vipakṣa* नहीं क्योंकि हर चीज़ जानने और बोलने लायक है (*Kevalānvayi*); (2) में सिर्फ *vyatireka-vyāpti* से सही पहचान होती है (*Kevalavyatireki*); (3) में *śabdatva* सिर्फ *pakṣa* में रहता है पर नित्य/अनित्य कहीं पक्का उदाहरण नहीं मिलता (*Asādhāraṇa*); और (4) में गीली लकड़ी वाला *upādhi* होने से *Vyāpyatvāsiddha* है।',
        distractorAnalysis: {
          0: {
            trapName: 'Kevalavyatireki vs. Asādhāraṇa Swap',
            whyTempting:
              'In both (2) and (3), the *hetu* exists *only* in the *pakṣa* (*gandhavattva* in earth; *śabdatva* in sound)!',
            refutation:
              'In (2), *itarebhyo bheda* (difference from non-earth) is uniquely co-extensive with *gandhavattva*, supporting valid *vyatireka-vyāpti*; in (3), *nityatva* (eternity) belongs to *ākāśa/ātman* which lack *śabdatva*, leaving *śabdatva* stranded without *anvaya* or *vyatireka* proof.',
          },
          1: {
            trapName: 'Misreading Fire–Smoke Reversal as Bādhita',
            whyTempting:
              'A burning hill without smoke can be seen by eyes, tempting students to call (4) *bādhita*.',
            refutation:
              '*Vyāpti* failure due to an adventitious condition (*ārdrendhana-saṃyoga*, wet fuel) is Annaṃbhaṭa’s *canonical* illustration of *vyāpyatvāsiddha* under *Asiddha*, NOT *Bādhita* (whose canonical example is *"fire is cold"*).',
          },
          3: {
            trapName: 'Kevalānvayi vs. Anupasaṃhārin Confusion',
            whyTempting:
              'Both *Kevalānvayi* and *Anupasaṃhārin* use universal predicates like *prameyatva* ("knowable")!',
            refutation:
              '*Kevalānvayi* takes a *partial* subject (*ghaṭa*, leaving *paṭa* as *sapakṣa*), whereas *Anupasaṃhārin* makes *ALL things* (*sarvam*) the *pakṣa* (*"sarvam anityaṃ prameyatvāt"*), leaving zero *sapakṣa* and zero *vipakṣa*.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Dīpikā Refinements on Pakṣatā, Vyāpti, and Bādhita',
        sourceAnchor: 'Tarkasaṃgraha-dīpikā (Anumāna & Hetvābhāsa)',
        stem: 'Consider the following refined definitions from Annaṃbhaṭa’s *Tarkasaṃgraha-dīpikā*:\nI. *Pakṣatā* is defined as *siṣādhayiṣā-viraha-viśiṣṭa-siddhy-abhāvaḥ*, allowing inference to occur even when prior certainty (*siddhi*) exists, provided there is a fresh desire to prove (*siṣādhayiṣā*).\nII. The fifth member of *pañcāvayava*—*nigamana* (*tasmāt tathā*)—is the exact verbal expression of *parāmarśa*.\nIII. *Bādhita* occurs when the absence of the *sādhya* in the *pakṣa* is already ascertained by another *pramāṇa*, as in *"Fire is cold because it is a substance."*\nWhich of the above statements are correct?',
        stemHi: 'Annaṃbhaṭa की *Tarkasaṃgraha-dīpikā* से जुड़े इन तीन कथनों पर गौर करें: I. *Pakṣatā* की परिभाषा है *siṣādhayiṣā-viraha-viśiṣṭa-siddhy-abhāvaḥ*, जिससे पहले से पक्की बात होने पर भी साबित करने की नई इच्छा (*siṣādhayiṣā*) होने पर अनुमान हो सकता है। II. *Pañcāvayava* का पाँचवाँ हिस्सा—*nigamana* (*tasmāt tathā*)—*parāmarśa* का सीधा शाब्दिक रूप है। III. *Bādhita* तब होता है जब किसी दूसरे *pramāṇa* से *pakṣa* में *sādhya* न होना पहले ही साबित हो, जैसे ’आग ठंडी है क्योंकि वह पदार्थ है’। कौन-से कथन सही हैं?',
        options: ['I and II only', 'I and III only', 'II and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I और II',
          'केवल I और III',
          'केवल II और III',
          'I, II और III तीनों',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements I and III are exact teachings of the *Dīpikā*. Statement II is false: it is the fourth member—**upanaya** (*tathā cāyam*, "and this hill is likewise [smoke-possessing pervaded by fire]")—that states *parāmarśa*, whereas *nigamana* states the resulting *anumiti* (*tasmāt tathā*).',
        teachingTakeaway:
          'In the *pañcāvayava* syllogism: *Udāharaṇa* expresses *vyāpti*, **Upanaya** expresses *parāmarśa*, and *Nigamana* states the proven conclusion (*anumiti*).',
        explanationHi:
          'कथन I और III *Dīpikā* के बिल्कुल सही नियम हैं। कथन II गलत है क्योंकि *parāmarśa* को पाँचवाँ नहीं बल्कि चौथा हिस्सा यानी **upanaya** (*tathā cāyam*) व्यक्त करता है, जबकि *nigamana* तो साबित हुआ निष्कर्ष (*anumiti*) बताता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Upanaya–Nigamana Swap',
            whyTempting:
              'Both *upanaya* and *nigamana* occur at the close of the syllogism (*tathā cāyam* / *tasmāt tathā*).',
            refutation:
              '*Upanaya* applies the fire-pervaded smoke to the hill (*parāmarśa*), whereas *nigamana* asserts the final thesis (*parvato vahnimān* / *tasmāt tathā*).',
          },
          2: {
            trapName: 'Ignoring Navya-Nyāya Pakṣatā',
            whyTempting:
              'Students who read only the root *Tarkasaṃgraha* (*sandigdha-sādhyavān pakṣaḥ*) think prior certainty (*siddhi*) always blocks inference.',
            refutation:
              'In the *Dīpikā*, Annaṃbhaṭa explicitly refines *pakṣatā* to *siṣādhayiṣā-viraha-viśiṣṭa-siddhy-abhāvaḥ* so a philosopher who already *knows* *ātman* via *śruti* can still prove *ātman* via *anumāna* out of *siṣādhayiṣā* (desire to prove)!',
          },
          3: {
            trapName: 'Syllogism Member Conflation',
            whyTempting:
              'I and III are true and II uses authentic technical terms.',
            refutation:
              '*Parāmarśa* corresponds strictly to *upanaya* (4th member), NOT *nigamana* (5th member).',
          },
        },
      },
      {
        id: 'u2_q6',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Śabda, Śakti, and the Saindhava Example (TS & Dīpikā)',
        sourceAnchor: 'Tarkasaṃgraha & Dīpikā (Śabda section)',
        stem: 'How do *Tarkasaṃgraha* and *Tarkasaṃgraha-dīpikā* treat **śakti** and **tātparya-jñāna** in verbal testimony (*śabda*)?',
        stemHi: '*Tarkasaṃgraha* और *Tarkasaṃgraha-dīpikā* में *śabda-pramāṇa* के भीतर **śakti** और **tātparya-jñāna** को कैसे समझाया गया है?',
        options: [
          '*Śakti* is an eternal authorless potency (*apauruṣeya*), and *tātparya* is listed directly inside the root *Tarkasaṃgraha* as the sole cause of *śābdabodha*',
          '*Śakti* belongs strictly to *lakṣaṇā*, and *"saindhavam ānaya"* illustrates lack of *yogyatā* rather than *tātparya*',
          '*Śakti* arises purely from human convention (*paribhāṣā*), and *tātparya* is rejected as redundant once *ākāṅkṣā* is present',
          '*Śakti* is defined as divine convention (*Īśvarecchā saṃketaḥ*), and while the root *Tarkasaṃgraha* enumerates three conditions (*ākāṅkṣā, yogyatā, sannidhi*), *Dīpikā* highlights *tātparya-jñāna* using ambiguous sentences like *"saindhavam ānaya"*',
        ],
        optionsHi: [
          '*Śakti* हमेशा रहने वाली बिना लेखक की शक्ति (*apauruṣeya*) है, और मूल *Tarkasaṃgraha* में *tātparya* को *śābdabodha* का एकमात्र कारण बताया गया है',
          '*Śakti* सिर्फ *lakṣaṇā* में होती है, और *’saindhavam ānaya’* वाक्य *tātparya* के बजाय *yogyatā* की कमी दिखाता है',
          '*Śakti* सिर्फ इंसानी नियम (*paribhāṣā*) से आती है, और *ākāṅkṣā* होने पर *tātparya* बेकार हो जाता है',
          '*Śakti* को ईश्वरीय संकेत (*Īśvarecchā saṃketaḥ*) कहा गया है; मूल *Tarkasaṃgraha* तीन शर्तें (*ākāṅkṣā, yogyatā, sannidhi*) गिनाता है, जबकि *Dīpikā* में *’saindhavam ānaya’* जैसे दो-अर्थी उदाहरण से *tātparya-jñāna* को भी ज़रूरी बताया गया है',
        ],
        correctIndex: 3,
        correctExplanation:
          'Annaṃbhaṭa defines *śakti* in *Tarkasaṃgraha* as *asmāt padād ayam artho boddhavya itīśvarecchā saṃketaḥ śaktiḥ* (distinguishing it from modern human convention *paribhāṣā* in *Dīpikā*), lists three conditions (*ākāṅkṣā, yogyatā, sannidhi*) in the root text for *vākyārthajñāna*, and analyzes *tātparya-jñāna* (*tat-pratītīcchayoccāritatvam*) in the *Dīpikā* via *"saindhavam ānaya"* (salt vs. horse).',
        teachingTakeaway:
          'Always distinguish Annaṃbhaṭa’s Nyāya *Īśvarecchā* theory of *śakti* from Dharmarāja’s Advaita *padārthāntara* theory (Unit 4)!',
        explanationHi:
          'मूल *Tarkasaṃgraha* में *śakti* को *Īśvarecchā* कहा गया है (जिसे *Dīpikā* आधुनिक *paribhāṣā* से अलग करती है) और तीन शर्तें (*ākāṅkṣā, yogyatā, sannidhi*) दी गई हैं। *Dīpikā* में *’saindhavam ānaya’* (नमक या घोड़ा लाओ) के उदाहरण से चौथी ज़रूरत *tātparya-jñāna* जोड़ी गई है।',
        distractorAnalysis: {
          0: {
            trapName: 'Advaita–Nyāya Cross-Contamination',
            whyTempting:
              'Unit 4 (*Vedānta Paribhāṣā*) makes *śakti* *apauruṣeya/padārthāntara* and lists four conditions directly in the main text.',
            refutation:
              'Nyāya’s *Tarkasaṃgraha* derives *śakti* from *Īśvara*’s will (*Īśvarecchā*) and explicitly lists three causes in the root *TS* text, expanding *tātparya* in *Dīpikā*.',
          },
          1: {
            trapName: 'Yogyatā–Tātparya Confusion',
            whyTempting:
              '*"Vahninā siñcati"* and *"saindhavam ānaya"* are neighboring examples in the *Śabda* section.',
            refutation:
              '*"Vahninā siñcati"* ("sprinkles with fire") illustrates absence of *yogyatā*; *"saindhavam ānaya"* (salt/horse) illustrates dependence on *tātparya-jñāna*.',
          },
          2: {
            trapName: 'Paribhāṣā Overgeneralization',
            whyTempting:
              'The *Dīpikā* does mention *paribhāṣā* (modern human naming conventions like *"Chaitra"*).',
            refutation:
              '*Dīpikā* contrasts *modern* *paribhāṣā* with perennial *śakti* (*Īśvarecchā*), rather than reducing all *śakti* to human convention.',
          },
        },
      },

      // --- UNIT 3 (Keys: 2, 0, 3, 1, 2, 0) ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Two Pramāṇas and Two Prameyas (PS 1.2–1.3)',
        sourceAnchor: 'Pramāṇasamuccaya 1.2–1.3ab (Hattori 1969, pp. 24–25)',
        stem: 'Why does Dignāga assert in *Pramāṇasamuccaya* 1.2–1.3 that perception (*pratyakṣa*) and inference (*anumāna*) are the **only two** *pramāṇas*?',
        stemHi: 'Dignāga *Pramāṇasamuccaya* 1.2–1.3 में यह क्यों कहते हैं कि *pratyakṣa* और *anumāna* ही **सिर्फ दो** *pramāṇas* हैं?',
        options: [
          'Because *upamāna* and *śabda* are unreliable illusions that generate only false cognition',
          'Because *pratyakṣa* and *anumāna* both grasp the exact same object (*pramāṇa-samplava*), making any third *pramāṇa* numerically pointless',
          'Because every knowable object (*prameya*) has strictly one of two characters—*svalakṣaṇa* (grasped exclusively by *pratyakṣa*) or *sāmānyalakṣaṇa* (grasped exclusively by *anumāna*)',
          'Because the Buddha forbade conceptual thought entirely, leaving only yogic intuition and scriptural faith',
        ],
        optionsHi: [
          'क्योंकि *upamāna* और *śabda* भरोसेमंद नहीं हैं और सिर्फ झूठा ज्ञान देते हैं',
          'क्योंकि *pratyakṣa* और *anumāna* दोनों एक ही चीज़ को जानते हैं (*pramāṇa-samplava*), जिससे तीसरा *pramāṇa* बेकार है',
          'क्योंकि हर जानने लायक चीज़ (*prameya*) का स्वभाव दो में से एक ही होता है—*svalakṣaṇa* (जिसे केवल *pratyakṣa* जानता है) या *sāmānyalakṣaṇa* (जिसे केवल *anumāna* जानता है)',
          'क्योंकि बुद्ध ने सोच-विचार को पूरी तरह मना कर दिया था और सिर्फ योगी का ज्ञान बाकी छोड़ा था',
        ],
        correctIndex: 2,
        correctExplanation:
          'Dignāga grounds *pramāṇa-dvaividhya* in *prameya-dvaividhya*: there are only two kinds of objects—*svalakṣaṇa* (unique particular, the exclusive domain of *pratyakṣa*) and *sāmānyalakṣaṇa* (generalized concept, the exclusive domain of *anumāna*, into which *śabda* and *upamāna* fall).',
        teachingTakeaway:
          'Dignāga does not reject *śabda* as false; he subsumes *śabda* and *upamāna* under *anumāna* because they operate via *sāmānyalakṣaṇa*.',
        explanationHi:
          'Dignāga के अनुसार जितने तरह के *prameya* होते हैं उतने ही *pramāṇa* होते हैं (*prameya-dvaividhya ⊢ pramāṇa-dvaividhya*)। चूँकि *śabda* और *upamāna* भी शब्दों व सामान्य लक्षणों (*sāmānyalakṣaṇa*) से काम करते हैं, इसलिए वे गलत नहीं हैं बल्कि *anumāna* के अंदर ही आ जाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Cārvāka Reduction Trap',
            whyTempting:
              'Cārvāka rejects inference and verbal testimony as unreliable.',
            refutation:
              'Dignāga treats inference (*anumāna*) as a genuine *pramāṇa* for practical communication (*vyavahāra*) and reduces valid *śabda* to *anumāna* rather than dismissing all words as false.',
          },
          1: {
            trapName: 'Samplava–Vyavasthā Reversal',
            whyTempting:
              'Students confuse Vātsyāyana’s *pramāṇa-samplava* (Unit 1) with Dignāga’s *pramāṇa-vyavasthā* (Unit 3).',
            refutation:
              'Dignāga fiercely *opposes* *pramāṇa-samplava*, insisting perception and inference never touch the same object (*pramāṇa-vyavasthā*).',
          },
          3: {
            trapName: 'Anti-Rationalist Caricature',
            whyTempting:
              'Because Dignāga defines perception as *kalpanāpoḍha*, beginners assume he rejects reason and inference too.',
            refutation:
              'Dignāga devotes Chapters 2–4 of *Pramāṇasamuccaya* to establishing *anumāna* as the second indispensable *pramāṇa*.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'The Fivefold Kalpanā in Dignāga (PS 1.3d)',
        sourceAnchor: 'Pramāṇasamuccaya 1.3c–d & Svavṛtti (Hattori 1969, pp. 25–26)',
        stem: 'In Dignāga’s *Pramāṇasamuccaya* 1.3c–d, what are the five types of *kalpanā* (conceptual construction) excluded from pure *pratyakṣa*, together with their standard *Svavṛtti* examples?',
        stemHi: 'Dignāga के *Pramāṇasamuccaya* 1.3c–d के अनुसार शुद्ध *pratyakṣa* से बाहर रखी गई पाँच तरह की *kalpanā* और *Svavṛtti* में उनके सही उदाहरण कौन-से हैं?',
        options: [
          '*Nāma* (*Ḍittha*), *Jāti* (*go* / cow), *Guṇa* (*śukla* / white), *Kriyā* (*pācaka* / cook), and *Dravya* (*daṇḍin* / *viṣāṇin*)',
          '*Pratijñā*, *Hetu*, *Udāharaṇa*, *Upanaya*, and *Nigamana*',
          '*Saṃyoga*, *Samavāya*, *Ākāṅkṣā*, *Yogyatā*, and *Sannidhi*',
          '*Rūpa*, *Vedanā*, *Saṃjñā*, *Saṃskāra*, and *Vijñāna*',
        ],
        optionsHi: [
          '*Nāma* (*Ḍittha*), *Jāti* (*go* / गाय), *Guṇa* (*śukla* / सफ़ेद), *Kriyā* (*pācaka* / रसोइया), और *Dravya* (*daṇḍin* / *viṣāṇin*)',
          '*Pratijñā*, *Hetu*, *Udāharaṇa*, *Upanaya*, और *Nigamana*',
          '*Saṃyoga*, *Samavāya*, *Ākāṅkṣā*, *Yogyatā*, और *Sannidhi*',
          '*Rūpa*, *Vedanā*, *Saṃjñā*, *Saṃskāra*, और *Vijñāna*',
        ],
        correctIndex: 0,
        correctExplanation:
          'Dignāga explicitly defines *kalpanā* in *PS* 1.3d as association with *nāma-jāty-ādi-yojanā*, and in the *Svavṛtti* illustrates all five: *nāma* (*yadṛcchā-śabda* like *Ḍittha*), *jāti* (*go*), *guṇa* (*śukla*), *kriyā* (*pācaka*), and *dravya* (*daṇḍin* / *viṣāṇin*).',
        teachingTakeaway:
          'Notice how Dignāga’s five *kalpanās* deliberately mirror the exact realist categories (*dravya, guṇa, karma, sāmānya* + proper names) that Nyāya-Vaiśeṣika claims to *perceive*!',
        explanationHi:
          'Dignāga *PS* 1.3d में *kalpanā* को *nāma-jāty-ādi-yojanā* कहते हैं और *Svavṛtti* में इन्हीं पाँचों (*nāma, jāti, guṇa, kriyā, dravya*) के उदाहरण देते हैं। मज़े की बात है कि ये वही पाँच यथार्थवादी श्रेणियाँ हैं जिन्हें Nyāya-Vaiśeṣika वाले आँखों से सीधा दिखने का दावा करते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Syllogism Confusion',
            whyTempting:
              'The five-membered *pañcāvayava* is the famous list of five from Unit 2.',
            refutation:
              '*Pratijñā* through *nigamana* are the five members of Nyāya’s *parārthānumāna*, not the five *kalpanās* of *PS* 1.3d.',
          },
          2: {
            trapName: 'Nyāya-Category Mix-up',
            whyTempting:
              'These are valid Nyāya terms from *Tarkasaṃgraha* (contact and verbal testimony conditions).',
            refutation:
              'None of these forms Dignāga’s fivefold linguistic *kalpanā* taxonomy.',
          },
          3: {
            trapName: 'Pañca-skandha Substitution',
            whyTempting:
              'The five aggregates (*pañca-skandha*) are the most famous pentad in Buddhist metaphysics.',
            refutation:
              'In *Pramāṇasamuccaya* 1.3d, the five *kalpanās* are grammatical/ontological superimpositions (*nāma, jāti, guṇa, kriyā, dravya*), not the five *skandhas*.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Four Types of Perception and Pramāṇa = Phala (PS 1.4–1.10)',
        sourceAnchor: 'Pramāṇasamuccaya 1.4–1.10 (Hattori 1969, pp. 26–29)',
        stem: 'Consider the following statements regarding Dignāga’s *Pramāṇasamuccaya* Ch. 1 (pp. 25–30):\nI. Sense perception is named *pratyakṣa* after the sense organ (*akṣa*) because the sense organ is its uncommon cause (*asādhāraṇa-hetu*), like "drum-sound" or "barley-sprout."\nII. *Svasaṃvedana* (self-awareness of pleasure, pain, desire, and cognition itself) is classified as non-conceptual perception (*kalpanāpoḍha*).\nIII. *Pramāṇa* (means) and *pramāṇa-phala* (result) are fundamentally separate real entities, exactly as an axe is distinct from cutting a tree.\nWhich of the above statements are correct?',
        stemHi: 'Dignāga के *Pramāṇasamuccaya* Ch. 1 पर इन कथनों की जाँच करें: I. इंद्रिय-प्रत्यक्ष का नाम *pratyakṣa* इंद्रिय (*akṣa*) के नाम पर पड़ा क्योंकि वह इसका असाधारण कारण (*asādhāraṇa-hetu*) है, जैसे ’नगाड़े की आवाज़’ या ’जौ का अंकुर’। II. सुख, दुख, इच्छा और खुद ज्ञान की आत्म-जागरूकता (*svasaṃvedana*) भी *kalpanāpoḍha* प्रत्यक्ष है। III. कुल्हाड़ी और पेड़ कटने की तरह *pramāṇa* (साधन) और *pramāṇa-phala* (नतीजा) दो बिल्कुल अलग वास्तविक चीज़ें हैं। इनमें से कौन-से कथन सही हैं?',
        options: ['I only', 'II and III only', 'I and III only', 'I and II only'],
        optionsHi: [
          'केवल I',
          'केवल II और III',
          'केवल I और III',
          'केवल I और II',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements I and II faithfully reflect *PS* 1.4ab (drum-sound/barley-sprout *asādhāraṇa-hetu* explanation) and *PS* 1.6–1.7 (*svasaṃvedana* as *kalpanāpoḍha*). Statement III is false: in *PS* 1.8cd–1.10, Dignāga explicitly *identifies* *pramāṇa* and *pramāṇa-phala* (*na vyatirikta*), explaining that cognition’s *savyāpāra-pratīti* ("appearing as if having activity") is due to *viṣayākāra / sārūpya*, unlike Nyāya’s external axe-cutting model.',
        teachingTakeaway:
          'Unlike Nyāya’s sharp divide between *karaṇa* (axe/sense-contact) and *phala* (cutting/cognition), Dignāga holds **pramāṇa = pramāṇa-phala**.',
        explanationHi:
          'कथन I (*PS* 1.4ab) और कथन II (*PS* 1.6–1.7) पूरी तरह सही हैं। कथन III गलत है क्योंकि *PS* 1.8cd–1.10 में Dignāga Nyāya के कुल्हाड़ी वाले मॉडल को खारिज करके **pramāṇa = pramāṇa-phala** बताते हैं—यानी विषय के आकार (*viṣayākāra / sārūpya*) के साथ ज्ञान खुद ही साधन और फल दोनों है।',
        distractorAnalysis: {
          0: {
            trapName: 'Omission of Svasaṃvedana Status',
            whyTempting:
              'Students may assume *svasaṃvedana* is conceptual introspection (*kalpanā*) rather than *pratyakṣa*.',
            refutation:
              '*PS* 1.6ab–7ab explicitly lists *svasaṃvedana* (of *rāga, dveṣa, sukha, duḥkha* and cognition itself) as a genuine form of non-conceptual *pratyakṣa*.',
          },
          1: {
            trapName: 'Axe-Model Projection',
            whyTempting:
              'The axe-cutting analogy is famous in *Tarkasaṃgraha* (Unit 2) and *Nyāyabhāṣya*.',
            refutation:
              'Dignāga explicitly rejects the distinct instrument–result gap (*PS* 1.8cd), holding that cognition’s own object-aspect (*viṣayākāra*) or self-awareness *is* both *pramāṇa* and *phala*.',
          },
          2: {
            trapName: 'Double Inversion',
            whyTempting:
              'Recognizing I while mistakenly attributing Nyāya’s *karaṇa–phala* dualism to Dignāga.',
            refutation:
              'Statement III states the *exact opposite* of *PS* 1.8cd–1.10; Statement II is directly taught in *PS* 1.6.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'The Memory and Non-Regress Proof of Svasaṃvedana (PS 1.11–1.12)',
        sourceAnchor: 'Pramāṇasamuccaya 1.11–1.12 & Svavṛtti (Hattori 1969, pp. 29–30)',
        stem: 'How does Dignāga’s memory argument in *Pramāṇasamuccaya* 1.11d–1.12 deduce that every cognition possesses *svasaṃvedana* (and dual appearance *dvyābhāsa*)?',
        stemHi: '*Pramāṇasamuccaya* 1.11d–1.12 में Dignāga का याददाश्त (*smṛti*) वाला तर्क कैसे साबित करता है कि हर ज्ञान में *svasaṃvedana* और दोहरा रूप (*dvyābhāsa*) होता है?',
        options: [
          'Memory recalls only external physical objects (*svalakṣaṇas*), proving cognition itself has no subjective aspect (*svābhāsa*)',
          'Because we later remember not just the object ("blue") but the prior cognition ("I saw blue"), and memory requires prior experience, that prior cognition must have experienced itself immediately—otherwise needing a *second* cognition to experience it triggers infinite regress (*anavasthā*)',
          'Memory directly perceives past *ātman* via *saṃskāra-mātra*, proving an eternal soul witnesses cognition',
          'Memory demonstrates that *pratyakṣa* includes linguistic *nāma-kalpanā*, allowing past words to be recalled',
        ],
        optionsHi: [
          'याददाश्त सिर्फ बाहरी भौतिक चीज़ों (*svalakṣaṇas*) को याद करती है, जिससे साबित होता है कि ज्ञान का अपना कोई रूप (*svābhāsa*) नहीं है',
          'बाद में हमें सिर्फ नीला रंग नहीं बल्कि ’मैंने नीला देखा था’ (खुद ज्ञान) भी याद आता है, और याददाश्त के लिए पहले का अनुभव ज़रूरी है—इसलिए ज्ञान को खुद अपना अनुभव करना होगा, वरना दूसरे ज्ञान की ज़रूरत से अंतहीन कड़ी (*anavasthā*) बनेगी',
          'याददाश्त *saṃskāra-mātra* से सीधे स्थायी *ātman* को देख लेती है',
          'याददाश्त दिखाती है कि *pratyakṣa* में पहले से *nāma-kalpanā* शामिल रहती है',
        ],
        correctIndex: 1,
        correctExplanation:
          'In *PS* 1.11d–1.12, Dignāga argues: (1) Memory arises exclusively from prior direct experience; (2) we later remember *both* the object (*blue*) and the cognition (*seeing blue*), proving cognition had dual appearance (*dvyābhāsa*: *viṣayābhāsa* + *svābhāsa*); (3) if cognition had been experienced by a *separate* subsequent cognition, that second would need a third, resulting in *anavasthā* (infinite regress) and inability to cognize any subsequent object.',
        teachingTakeaway:
          'Remember the two-step logical engine of *PS* 1.11–1.12: **Memory of cognition** (requires prior experience) + **Avoidance of *anavasthā*** ⊢ **Svasaṃvedana**.',
        explanationHi:
          '*PS* 1.11–1.12 का दो-चरणीय तर्क यही है: (1) याददाश्त बिना पहले अनुभव के नहीं होती और हमें वस्तु के साथ ज्ञान खुद भी याद रहता है (*dvyābhāsa*); (2) अगर इसे जानने के लिए दूसरा अलग ज्ञान मानें तो *anavasthā* होगी। इसलिए हर ज्ञान खुद को साथ-साथ जानता है (*svasaṃvedana*)।',
        distractorAnalysis: {
          0: {
            trapName: 'Cārvāka/Pure-Objectivist Denial',
            whyTempting:
              'Some materialists reduce awareness solely to external objects without reflexive self-appearance.',
            refutation:
              'Dignāga proves the exact opposite in *PS* 1.11: because memory recalls "I *saw* blue" (not merely "blue" in isolation), *svābhāsa* is just as evidenced as *viṣayābhāsa*.',
          },
          2: {
            trapName: 'Nyāya-Ātman Intrusion',
            whyTempting:
              'Memory is cited by Nyāya (*NS* 3.1.14) to prove a persisting *ātman*.',
            refutation:
              'Dignāga explicitly rejects a permanent *ātman* (Section 3); momentary consciousness illuminates itself reflexively (*svasaṃvedana*) without needing an eternal soul.',
          },
          3: {
            trapName: 'Kalpanā Re-entry Error',
            whyTempting:
              'Since memory uses words ("blue"), one might think Dignāga concedes *kalpanā* inside *pratyakṣa*.',
            refutation:
              'Memory itself is non-perceptual (*pratyakṣābhāsa*), yet it accurately *evidences* that the original pre-conceptual experience already contained *svābhāsa* (*svasaṃvedana*).',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Dignāga’s Kalpanāpoḍham vs. Dharmakīrti’s Abhrāntam',
        sourceAnchor: 'Pramāṇasamuccaya 1.3c, 1.7cd–8ab & Hattori Notes (pp. 25, 28)',
        stem: '**Assertion [A]:** In the root definition of perception at *Pramāṇasamuccaya* 1.3c, Dignāga writes *pratyakṣaṃ kalpanāpoḍham* without inserting the extra qualifier *abhrāntam* ("non-erroneous").\n**Reason [R]:** Dignāga treats illusory appearances like seeing a moving tree from a boat or double moons (*timira*) in *PS* 1.7cd–8ab as *pratyakṣābhāsa* involving mental/conceptual superimposition (*bhrānti*), whereas Dharmakīrti later added *abhrāntam* (*Nyāyabindu* 1.4) explicitly to exclude non-conceptual physiological sense-errors.',
        stemHi: '**Assertion [A]:** *Pramāṇasamuccaya* 1.3c की मूल परिभाषा में Dignāga सिर्फ *pratyakṣaṃ kalpanāpoḍham* लिखते हैं और उसमें *abhrāntam* (’भ्रमरहित’) शब्द नहीं जोड़ते। **Reason [R]:** Dignāga नाव से चलते पेड़ दिखने या दो चाँद दिखने (*timira*) जैसी ग़लतियों को *PS* 1.7cd–8ab में मानसिक भ्रम (*pratyakṣābhāsa / manobhrānti*) मानते हैं, जबकि बाद में Dharmakīrti ने गैर-वैचारिक इंद्रिय-दोषों को रोकने के लिए *Nyāyabindu* 1.4 में *abhrāntam* जोड़ा।',
        options: [
          '[A] is true, but [R] is false',
          '[A] is false, but [R] is true',
          'Both [A] and [R] are true, and [R] accurately explains the historical relation between Dignāga and Dharmakīrti',
          'Both [A] and [R] are false because Dignāga adopted Gautama’s *avyabhicāri* verbatim',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है',
          '[A] गलत है, लेकिन [R] सही है',
          '[A] और [R] दोनों सही हैं, और [R] Dignāga व Dharmakīrti के बीच के ऐतिहासिक फर्क को सही समझाता है',
          '[A] और [R] दोनों गलत हैं क्योंकि Dignāga ने Gautama का *avyabhicāri* शब्द ज्यों का त्यों ले लिया था',
        ],
        correctIndex: 2,
        correctExplanation:
          'Both [A] and [R] are accurate: *PS* 1.3c literally reads *pratyakṣaṃ kalpanāpoḍham* (without *abhrāntam*); Dignāga handles illusions in *PS* 1.7cd–8ab under *pratyakṣābhāsa* (treating error as mental *bhrānti* / *manobhrānti* rather than sense-organ illusion), and Dharmakīrti famously added *abhrāntam* in *Nyāyabindu* 1.4 to rule out purely organic sensory distortions (*timira*, moving-boat appearance).',
        teachingTakeaway:
          'Never attribute the exact word *abhrāntam* in the definition to Dignāga’s root text *PS* 1.3c—credit Dignāga for *kalpanāpoḍham* and Dharmakīrti for adding *abhrāntam*.',
        explanationHi:
          '[A] और [R] दोनों बिल्कुल सही हैं। *PS* 1.3c में *abhrāntam* शब्द नहीं है—Dignāga इंद्रिय-भ्रम को मानसिक आरोपण मानकर *pratyakṣābhāsa* में रखते हैं, जबकि Dharmakīrti ने बाद में आँख की बीमारी (*timira*) जैसे बिना विचार वाले भ्रम बाहर रखने के लिए *abhrāntam* जोड़ा।',
        distractorAnalysis: {
          0: {
            trapName: 'Missing PS 1.7cd–8ab Context',
            whyTempting:
              'Students know Dignāga omitted *abhrāntam* yet forget he explicitly analyzed *pratyakṣābhāsa* in *PS* 1.7cd–8ab.',
            refutation:
              'Hattori pp. 28–29 specifically translates Dignāga’s fourfold *pratyakṣābhāsa* (including *bhrānti* and *sataimira*), explaining why Dignāga thought *kalpanāpoḍham* sufficed and why Dharmakīrti later refined it.',
          },
          1: {
            trapName: 'Textbook Conflation Trap',
            whyTempting:
              'Popular Indian philosophy textbooks routinely quote *"pratyakṣaṃ kalpanāpoḍham abhrāntam"* as "the Buddhist/Dignāga definition" without distinguishing Dignāga from Dharmakīrti.',
            refutation:
              'Checking Hattori (p. 25, *PS* 1.3c) confirms Dignāga wrote ONLY *pratyakṣaṃ kalpanāpoḍham*; *abhrāntam* is Dharmakīrti’s later addition.',
          },
          3: {
            trapName: 'Nyāya-Qualifier Confusion',
            whyTempting:
              '*Avyabhicāri* (Unit 1) and *abhrāntam* both mean "non-erroneous."',
            refutation:
              'Dignāga explicitly *critiques* Gautama’s *avyabhicāri* as superfluous in Section 3 (Hattori pp. 38–39) rather than adopting it!',
          },
        },
      },
      {
        id: 'u3_q6',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Dignāga’s Five-Pronged Critique of Nyāya Perception (PS Ch. 1, Sec. 3)',
        sourceAnchor: 'Pramāṇasamuccaya Ch. 1, Section 3 (Hattori 1969, pp. 36–41)',
        stem: 'Which of the following accurately captures Dignāga’s critique of Gautama and Vātsyāyana on perception in *Pramāṇasamuccaya* Ch. 1 (Hattori pp. 36–41)?',
        stemHi: '*Pramāṇasamuccaya* Ch. 1 (Hattori pp. 36–41) में Gautama और Vātsyāyana के प्रत्यक्ष सिद्धांत पर Dignāga की आलोचना को कौन-सा विकल्प सही तरह से समेटता है?',
        options: [
          'Because vision perceives objects larger than the pupil and at a distance without physical touch (*aprāpyakāri*), and because an unchanging *ātman* cannot enter causal contact without losing permanence, Nyāya’s *indriyārtha-sannikarṣa* fails; moreover, if *avyapadeśya* excludes conceptualizing, it contradicts *vyavasāyātmaka* and renders *avyabhicāri* redundant',
          'Dignāga accepts *ātma–manas* contact as valid for *svasaṃvedana* while rejecting only *saṃyukta-samavāya* for universals',
          'Dignāga praises Vātsyāyana for counting *manas* as an *indriya* in *NS* 1.1.4 because it harmonizes seamlessly with *NS* 1.1.12',
          'Dignāga rejects *NS* 1.1.4 solely because Gautama omitted *svalakṣaṇa*, while endorsing Nyāya’s real *jāti* and *avayavin* ontology',
        ],
        optionsHi: [
          'आँख बिना छुए (*aprāpyakāri*) दूर के और पुतली से बड़े पहाड़ देखती है और नित्य *ātman* संपर्क से बदल नहीं सकता, इसलिए *indriyārtha-sannikarṣa* गलत है; साथ ही अगर *avyapadeśya* गैर-वैचारिक है तो वह *vyavasāyātmaka* से टकराता है और *avyabhicāri* को बेकार कर देता है',
          'Dignāga *svasaṃvedana* के लिए *ātma–manas* संपर्क मानते हैं और सिर्फ *jāti* के *saṃyukta-samavāya* को नकारते हैं',
          'Dignāga Vātsyāyana की तारीफ करते हैं कि *NS* 1.1.4 में *manas* को जोड़ना *NS* 1.1.12 से पूरी तरह मेल खाता है',
          'Dignāga *NS* 1.1.4 को सिर्फ इसलिए नकारते हैं क्योंकि उसमें *svalakṣaṇa* नहीं लिखा, बाकी वे Nyāya की *jāti* और *avayavin* मान लेते हैं',
        ],
        correctIndex: 0,
        correctExplanation:
          'Option A summarizes the exact core of Dignāga’s *Nyāya-parīkṣā* (Hattori pp. 36–41): (1) an eternal *ātman* cannot undergo change through contact; (2) visual *aprāpyakāritva* sees distant/large objects (mountains) without physical *sannikarṣa*; (3) *manas* as *indriya* violates *NS* 1.1.12; and (4) *avyapadeśya* either clashes with *vyavasāyātmaka* (conceptual judgment of universals/substances) or makes *avyabhicāri* and *vyavasāyātmaka* redundant.',
        teachingTakeaway:
          'Dignāga attacks Nyāya both metaphysically (*ātman*, *jāti*, *prāpyakāri* senses) and logically (internal tension between *avyapadeśya*, *avyabhicāri*, and *vyavasāyātmaka*).',
        explanationHi:
          'विकल्प A में Dignāga की *Nyāya-parīkṣā* के सारे मुख्य बिंदु हैं: नित्य *ātman* में संपर्क से बदलाव असंभव है, आँख बिना छुए बड़ी व दूर की चीज़ें देखती है (*aprāpyakāritva*), और *avyapadeśya* व *vyavasāyātmaka* में आपसी तार्किक तनाव है।',
        distractorAnalysis: {
          1: {
            trapName: 'Partial-Concession Myth',
            whyTempting:
              'Students know Dignāga critiques *jāti* and *sannikarṣa* and think he might spare *ātma–manas* contact.',
            refutation:
              'As a Buddhist *anātmavādin*, Dignāga begins Section 3 precisely by refuting *ātman* and *ātma–manas* contact; *svasaṃvedana* requires no *ātman* whatsoever.',
          },
          2: {
            trapName: 'Harmony Inversion',
            whyTempting:
              'Vātsyāyana invokes *tantrāntara* to reconcile *NS* 1.1.4 with *NS* 1.1.12.',
            refutation:
              'Dignāga mocks that reconciliation: omitting *manas* in *NS* 1.1.12 and sneaking it in via another school’s authority shows the *Nyāyasūtra* itself is defective.',
          },
          3: {
            trapName: 'Ontological Reversal',
            whyTempting:
              'Realists think *jāti* and *avayavin* might survive if *kalpanā* were adjusted.',
            refutation:
              'Dignāga utterly rejects real *jāti* (universals) and *avayavin* (wholes) as mental *kalpanā* constructions, defending strict nominalism/particularism (*svalakṣaṇa*).',
          },
        },
      },

      // --- UNIT 4 (Keys: 3, 2, 1, 0, 3, 1) ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Advaita Definition of Āgama and the Four Causes of Śābdabodha',
        sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 89–96)',
        stem: 'How does Dharmarāja Adhvarīndra define valid verbal testimony (*Āgama-pramāṇa*) in *Vedānta Paribhāṣā* Chapter 4, and what are the four causes of *śābdabodha*?',
        stemHi: '*Vedānta Paribhāṣā* के चौथे अध्याय में Dharmarāja Adhvarīndra *Āgama-pramāṇa* (शब्द-प्रमाण) को कैसे परिभाषित करते हैं, और *śābdabodha* के चार कारण क्या हैं?',
        options: [
          'As any sentence spoken by an *āpta* (*āptavākya*); its four causes are *pramātā, prameya, sannikarṣa,* and *parāmarśa*',
          'As a subspecies of *anumāna* inferring the speaker’s mind; its four causes are *vyāpti, pakṣadharmatā, upanaya,* and *nigamana*',
          'As words endowed with *Īśvarecchā*; its four causes are *nāma, jāti, guṇa,* and *kriyā*',
          'As a sentence whose purported relational meaning (*tātparya-viṣayībhūta-saṃsarga*) is unsublated by another *pramāṇa*; its four causes are *ākāṅkṣā, yogyatā, āsatti,* and *tātparya-jñāna*',
        ],
        optionsHi: [
          '*Āpta* व्यक्ति द्वारा बोला गया कोई भी वाक्य (*āptavākya*); चार कारण हैं *pramātā, prameya, sannikarṣa, parāmarśa*',
          'बोलने वाले के मन का अनुमान करने वाला *anumāna*; चार कारण हैं *vyāpti, pakṣadharmatā, upanaya, nigamana*',
          '*Īśvarecchā* वाले शब्द; चार कारण हैं *nāma, jāti, guṇa, kriyā*',
          'ऐसा वाक्य जिसका तात्पर्य वाला अर्थ-संबंध (*tātparya-viṣayībhūta-saṃsarga*) किसी दूसरे *pramāṇa* से काटा न गया हो (*abādhita*); चार कारण हैं *ākāṅkṣā, yogyatā, āsatti* और *tātparya-jñāna*',
        ],
        correctIndex: 3,
        correctExplanation:
          'In *VP* Ch. 4, Dharmarāja defines valid *Āgama* objectively via unsublatedness (*mānāntareṇa abādhitatva* of the purported *saṃsarga*)—deliberately omitting Nyāya’s *āptavākya*—and enumerates the four causal conditions of *śābdabodha* as *ākāṅkṣā*, *yogyatā*, *āsatti*, and *tātparya-jñāna*.',
        teachingTakeaway:
          'Advaita bases verbal validity on *objective non-sublation* (*abādhitatva*) rather than speaker pedigree (*āptatva*), preserving *apauruṣeyatva*.',
        explanationHi:
          'Advaita वेद को बिना लेखक (*apauruṣeya*) मानता है, इसलिए Dharmarāja Nyāya की *āptavākya* वाली शर्त हटाकर *Āgama* को *mānāntareṇa abādhitatva* (दूसरे प्रमाण से न कटना) से परिभाषित करते हैं। साथ ही *śābdabodha* के चार कारण *ākāṅkṣā, yogyatā, āsatti* और *tātparya-jñāna* बताते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Nyāya Āptavākya Substitution',
            whyTempting:
              'Unit 2 defines *śabda* as *āptavākya*.',
            refutation:
              'Dharmarāja avoids *āptavākya* specifically because *apauruṣeya* Vedas have no personal *āpta* composer; and *sannikarṣa/parāmarśa* belong to perception and inference.',
          },
          1: {
            trapName: 'Vaiśeṣika Reductionism',
            whyTempting:
              'Vaiśeṣika and Dignāga collapse *śabda* into *anumāna*.',
            refutation:
              'Advaita treats *śabda* as an autonomous *pramāṇa* (the sole access to *Brahman*), explicitly refuting its reduction to *anumāna*.',
          },
          2: {
            trapName: 'Nyāya-Buddhist Hybrid Blend',
            whyTempting:
              '*Īśvarecchā* (Unit 2) and *nāma-jāti-guṇa-kriyā* (Unit 3) are prominent terms in the course.',
            refutation:
              'Dharmarāja rejects *Īśvarecchā* as the nature of *śakti*, and *nāma-jāti-guṇa-kriyā* belong to Dignāga’s *kalpanā*, not the four causes of *śābdabodha*.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Advaita Redefinition of Śakti and Objective Tātparya',
        sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 93–102)',
        stem: 'Why does Dharmarāja reject Nyāya’s definitions of **śakti** (*Īśvarecchā*) and **tātparya** (*vaktṛ-icchā*, speaker’s wish) in *Vedānta Paribhāṣā* Chapter 4?',
        stemHi: '*Vedānta Paribhāṣā* Ch. 4 में Dharmarāja Nyāya की **śakti** (*Īśvarecchā*) और **tātparya** (*vaktṛ-icchā* / बोलने वाले की इच्छा) वाली परिभाषाओं को क्यों खारिज करते हैं?',
        options: [
          'Because Advaita denies *śakti* altogether and reduces all words solely to *lakṣaṇā*',
          'Because Advaita holds words signify *svalakṣaṇas* directly without universals (*jāti*) or *tātparya*',
          'Because *śakti* is an independent potency (*padārthāntara*) resting primarily in universals (*jāti*), and defining *tātparya* as speaker’s wish would destroy the *tātparya* of authorless (*apauruṣeya*) Vedic texts and parrot/rote recitations—so *tātparya* is redefined as *tat-pratīti-janana-yogyatva* (capacity to generate that cognition unless uttered with contrary intent)',
          'Because Advaita agrees with Pūrva Mīmāṃsā that syllables (*varṇas*) are eternal substances needing no *tātparya-liṅgas*',
        ],
        optionsHi: [
          'क्योंकि Advaita *śakti* को पूरी तरह नकार कर सभी शब्दों को सिर्फ *lakṣaṇā* मानता है',
          'क्योंकि Advaita मानता है कि शब्द बिना *jāti* या *tātparya* के सीधे *svalakṣaṇas* को बताते हैं',
          'क्योंकि *śakti* एक अलग शक्ति (*padārthāntara*) है जो मुख्य रूप से *jāti* में रहती है, और *tātparya* को बोलने वाले की इच्छा मानने से बिना लेखक वाले वेदों (*apauruṣeya*) और तोते की रट का अर्थ खत्म हो जाएगा—इसलिए *tātparya* की नई परिभाषा *tat-pratīti-janana-yogyatva* दी गई है',
          'क्योंकि Advaita Pūrva Mīmāṃsā से सहमत है कि अक्षर (*varṇas*) नित्य पदार्थ हैं जिन्हें *tātparya-liṅgas* की ज़रूरत नहीं',
        ],
        correctIndex: 2,
        correctExplanation:
          'Dharmarāja treats *śakti* as a distinct potency (*padārthāntara*) attached to *jāti* (avoiding *gaurava* of infinite *vyaktis*) and redefines *tātparya* objectively as *tat-pratīti-janana-yogyatva* (minus contrary speaker intent), ensuring that impersonal Vedas (*apauruṣeya*) and uncomprehending recitations retain objective purport ascertained via the six *tātparya-liṅgas*.',
        teachingTakeaway:
          'Dharmarāja’s objective definition of *tātparya* (*tat-pratīti-janana-yogyatva*) is the conceptual bridge protecting Vedic *apauruṣeyatva*.',
        explanationHi:
          'अगर *tātparya* सिर्फ बोलने वाले की इच्छा (*vaktṛ-icchā*) हो, तो बिना लेखक के वेदों में कोई *tātparya* नहीं बचेगा। इसलिए Dharmarāja *śakti* को *jāti* में रहने वाला *padārthāntara* मानते हैं और *tātparya* को वाक्य की अपनी अर्थ-पैदा करने की क्षमता (*tat-pratīti-janana-yogyatva*) बताते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Lakṣaṇā Overextension',
            whyTempting:
              '*Tat Tvam Asi* famously involves *lakṣaṇā*, tempting students to generalize *lakṣaṇā* to all words.',
            refutation:
              '*Lakṣaṇā* is *śakya-saṃbandha*—it literally presupposes primary denotation (*śakti*) as its indispensable anchor!',
          },
          1: {
            trapName: 'Dignāga Misattribution',
            whyTempting:
              '*Svalakṣaṇa* rejection of universals is from Unit 3.',
            refutation:
              'Unlike Dignāga, Dharmarāja explicitly assigns primary *śakti* to the universal (*jāti*), with individuals (*vyakti*) co-apprehended.',
          },
          3: {
            trapName: 'Mīmāṃsā Varṇa-Nityatva Confusion',
            whyTempting:
              'Both Mīmāṃsā and Advaita accept *apauruṣeyatva* and the six *tātparya-liṅgas*.',
            refutation:
              'Dharmarāja explicitly *rejects* Mīmāṃsā’s *varṇa-nityatva* (treating letters as *anitya* products) and actively relies on the six *tātparya-liṅgas* (*upakrama-upasaṃhāra*, etc.) to determine Vedic purport.',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Tātparyānupapatti vs. Anvayānupapatti in Lakṣaṇā',
        sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 102–105)',
        stem: '**Assertion [A]:** According to Dharmarāja Adhvarīndra, the true ground (*bīja*) triggering secondary implication (*lakṣaṇā*) is *tātparyānupapatti* (unintelligibility of intended purport), NOT merely *anvayānupapatti* (syntactic/literal unintelligibility).\n**Reason [R]:** In *"Kākebhyo dadhi rakṣyatām"* ("Protect the curd from the crows"), the literal meaning is syntactically and semantically coherent (*anvaya* succeeds), yet *ajahal-lakṣaṇā* must operate because the speaker’s purport of saving the curd would fail if dogs and cats were left free to eat it.',
        stemHi: '**Assertion [A]:** Dharmarāja Adhvarīndra के अनुसार *lakṣaṇā* को जगाने वाली असली जड़ (*bīja*) *tātparyānupapatti* (इरादे का पूरा न होना) है, न कि सिर्फ *anvayānupapatti* (सीधे शाब्दिक जोड़ की गड़बड़ी)। **Reason [R]:** *’Kākebhyo dadhi rakṣyatām’* (’कौओं से दही बचाओ’) में सीधा व्याकरणिक अर्थ (*anvaya*) बिल्कुल ठीक बैठता है, फिर भी *ajahal-lakṣaṇā* ज़रूरी है क्योंकि कुत्तों-बिल्लियों को खाने देने से दही बचाने का असली इरादा (*tātparya*) फेल हो जाएगा।',
        options: [
          '[A] is true, but [R] is false',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is false, but [R] is true',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] गलत है, लेकिन [R] सही है',
        ],
        correctIndex: 1,
        correctExplanation:
          'Both [A] and [R] are true, and [R] is Dharmarāja’s exact proof in *VP* Ch. 4! Whereas *"Gaṅgāyāṃ ghoṣaḥ"* shows both *anvayānupapatti* and *tātparyānupapatti*, *"Kākebhyo dadhi rakṣyatām"* has flawless literal *anvaya* yet demands *ajahal-lakṣaṇā* strictly due to *tātparyānupapatti*.',
        teachingTakeaway:
          '*"Kākebhyo dadhi rakṣyatām"* is Dharmarāja’s decisive counterexample proving *tātparyānupapatti* is broader and more fundamental than *anvayānupapatti*.',
        explanationHi:
          '[A] और [R] दोनों *VP* Ch. 4 का ठीक यही तर्क पेश करते हैं। *’Gaṅgāyāṃ ghoṣaḥ’* में तो *anvaya* और *tātparya* दोनों अटकते हैं, पर *’Kākebhyo dadhi rakṣyatām’* में *anvaya* बिल्कुल साफ होते हुए भी सिर्फ *tātparyānupapatti* के कारण *ajahal-lakṣaṇā* लगती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Forgetting the Curd-Crows Example',
            whyTempting:
              'Students remember *"Gaṅgāyāṃ ghoṣaḥ"* and forget why *"Kākebhyo dadhi rakṣyatām"* breaks the old Nyāya rule.',
            refutation:
              '*Gaṅgāyāṃ ghoṣaḥ* fails literal *anvaya* (a village cannot sit on water), whereas *kākebhyo dadhi rakṣyatām* passes literal *anvaya* yet still invokes *ajahal-lakṣaṇā*—proving [R] directly.',
          },
          2: {
            trapName: 'Disconnected Justification',
            whyTempting:
              'Thinking [R] is merely a random illustration of *ajahal-lakṣaṇā* rather than the argument for [A].',
            refutation:
              'Dharmarāja introduces *"Kākebhyo dadhi rakṣyatām"* *specifically* to refute the *anvayānupapatti* thesis and prove [A].',
          },
          3: {
            trapName: 'Old Nyāya Definition Bias',
            whyTempting:
              'Classical rhetoric (*Kāvyaprakāśa* / Nyāya) defines *lakṣaṇā* by *mukhyārtha-bādha* (*anvayānupapatti*).',
            refutation:
              'Dharmarāja explicitly critiques that standard Nyāya definition in *VP* Ch. 4, replacing *anvayānupapatti* with *tātparyānupapatti*.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Jahat, Ajahat, and Jahad-Ajahal-Lakṣaṇā in Tat Tvam Asi',
        sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 105–110)',
        stem: 'Consider the following statements regarding the threefold classification of *lakṣaṇā* in *Vedānta Paribhāṣā* Ch. 4:\nI. *"Gaṅgāyāṃ ghoṣaḥ"* ("A hamlet on the Ganges") illustrates *jahal-lakṣaṇā*, where the primary referent (flowing river) is abandoned completely in favor of the bank.\nII. *"Śoṇo dhāvati"* ("The red runs") illustrates *ajahal-lakṣaṇā*, retaining redness while adding the connected horse.\nIII. In *"Tat Tvam Asi"* (as well as *"So ’yaṃ Devadattaḥ"*), Dharmarāja teaches *jahad-ajahal-lakṣaṇā* to drop *both* consciousness and reality, leaving sheer void (*śūnya*).\nWhich of the above statements are correct?',
        stemHi: '*Vedānta Paribhāṣā* Ch. 4 में *lakṣaṇā* के तीन भेदों पर इन कथनों की जाँच करें: I. *’Gaṅgāyāṃ ghoṣaḥ’* (’गंगा में गाँव’) *jahal-lakṣaṇā* है जहाँ नदी के मुख्य अर्थ को पूरी तरह छोड़कर किनारा लिया जाता है। II. *’Śoṇo dhāvati’* (’लाल दौड़ता है’) *ajahal-lakṣaṇā* है जहाँ लाल रंग को रखते हुए उससे जुड़ा घोड़ा जोड़ा जाता है। III. *’Tat Tvam Asi’* और *’So ’yaṃ Devadattaḥ’* में Dharmarāja *jahad-ajahal-lakṣaṇā* से चेतना और सत्ता दोनों को छोड़कर शून्य (*śūnya*) निकालते हैं। कौन-से कथन सही हैं?',
        options: ['I and II only', 'II and III only', 'I and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II और III तीनों',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements I and II accurately present *jahal-lakṣaṇā* (*Gaṅgāyāṃ ghoṣaḥ*) and *ajahal-lakṣaṇā* (*śoṇo dhāvati*). Statement III is false: *jahad-ajahal-lakṣaṇā* discards only the incompatible limiting *upādhis* (omniscience/*māyā* and finite suffering/*antaḥkaraṇa*), while **retaining** identical non-dual Pure Consciousness (*śuddha-caitanya*), never sheer void!',
        teachingTakeaway:
          'In *jahad-ajahal-lakṣaṇā* (*bhāga-tyāga*), half is dropped (*jahat* = contradictory *upādhis*) and half is retained (*ajahat* = pure *caitanya* / Devadatta).',
        explanationHi:
          'कथन I और II बिल्कुल सही हैं। कथन III गलत है क्योंकि *jahad-ajahal-lakṣaṇā* (*bhāga-tyāga*) में केवल विरोधी *upādhis* (जैसे सर्वज्ञता/*māyā* और सीमितपन) को छोड़ा जाता है, जबकि शुद्ध चेतना (*śuddha-caitanya*) या एक ही देवदत्त को बनाए रखा जाता है, न कि *śūnya*।',
        distractorAnalysis: {
          1: {
            trapName: 'Negation-as-Nihilism Error',
            whyTempting:
              'Students know *jahat* means "abandoning" and misread *Tat Tvam Asi* as emptying everything into *śūnya*.',
            refutation:
              '*Jahad-ajahal-lakṣaṇā* explicitly *retains* (*ajahat*) the pure conscious substrate (*śuddha-caitanya* / pure Devadatta); abandoning everything would be pure *jahat* or Madhyamaka *śūnyatā*.',
          },
          2: {
            trapName: 'Missing Ajahat Example',
            whyTempting:
              'Mistaking *"śoṇo dhāvati"* for *jahal-lakṣaṇā* and wrongly accepting III.',
            refutation:
              'In *"śoṇo dhāvati"*, the color red is *not* abandoned—the running horse *is* red, so redness stays (*ajahal-lakṣaṇā*).',
          },
          3: {
            trapName: 'Uncritical Agreement',
            whyTempting:
              'Statement III mentions the authentic pair *"Tat Tvam Asi"* and *"So ’yaṃ Devadattaḥ"* before twisting the conclusion.',
            refutation:
              'Always read the end of each statement: *Vedānta Paribhāṣā* leads to pure undivided Consciousness (*śuddha-caitanya*), never *śūnya*.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Dharmarāja’s Subtle Caveat: Identity Without Lakṣaṇā (VP Ch. 4)',
        sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 107–110)',
        stem: 'In *Vedānta Paribhāṣā* Chapter 4, after illustrating *jahad-ajahal-lakṣaṇā* with *"So ’yaṃ Devadattaḥ"* and *"Tat Tvam Asi"*, what subtle semantic refinement does Dharmarāja propose regarding whether *lakṣaṇā* is *strictly necessary* in those two statements?',
        stemHi: '*Vedānta Paribhāṣā* Ch. 4 में *’So ’yaṃ Devadattaḥ’* और *’Tat Tvam Asi’* को *jahad-ajahal-lakṣaṇā* से समझाने के बाद Dharmarāja यह बारीक बात क्या जोड़ते हैं कि क्या वहाँ *lakṣaṇā* सच में हमेशा ज़रूरी है?',
        options: [
          'He concludes that *"Tat Tvam Asi"* must instead be shifted to *jahal-lakṣaṇā* because *Tvam* has zero relation to *Brahman*',
          'He argues that identity statements like *"Tat Tvam Asi"* are actually *arthavāda* (hyperbolic praise) lacking valid *śābdabodha*',
          'He adopts Dignāga’s *apoha* theory, claiming both *Tat* and *Tvam* signify pure exclusions rather than positive *caitanya*',
          'He notes that if a word for a qualified entity (*viśiṣṭa*) already denotes the substantive (*viśeṣya*, i.e., pure *caitanya*) as part of its primary referent (*śakya-ekadeśa*), then pure identity of the *viśeṣya* can be grasped *without* resorting to *lakṣaṇā*, making *jahad-ajahal-lakṣaṇā* necessary only when the qualified complex (*viśiṣṭa*) is taken as an indivisible primary meaning',
        ],
        optionsHi: [
          'वे नतीजा निकालते हैं कि *’Tat Tvam Asi’* को *jahal-lakṣaṇā* में बदल देना चाहिए क्योंकि *Tvam* का *Brahman* से कोई संबंध नहीं',
          'वे कहते हैं कि *’Tat Tvam Asi’* जैसे एकता-वाक्य असल में *arthavāda* (तारीफ) हैं जिनका कोई *śābdabodha* नहीं होता',
          'वे Dignāga का *apoha* सिद्धांत अपनाकर कहते हैं कि *Tat* और *Tvam* सिर्फ नकार बताते हैं',
          'वे बताते हैं कि अगर किसी *viśiṣṭa* (गुणयुक्त) शब्द के मुख्य अर्थ के एक हिस्से (*śakya-ekadeśa*) के रूप में शुद्ध *viśeṣya* (*śuddha-caitanya*) पहले ही आ जाए, तो बिना *lakṣaṇā* के भी एकता का अर्थ निकल आता है; *jahad-ajahal-lakṣaṇā* तभी ज़रूरी होती है जब पूरे *viśiṣṭa* को एक अखंड अर्थ मान लिया जाए',
        ],
        correctIndex: 3,
        correctExplanation:
          'This is one of Dharmarāja’s signature masterstrokes in *VP* Ch. 4: while standard *Advaita* pedagogies explain *"So ’yaṃ Devadattaḥ"* and *"Tat Tvam Asi"* via *jahad-ajahal-lakṣaṇā*, Dharmarāja points out that where the pure substantive (*viśeṣya* = Devadatta / *śuddha-caitanya*) is itself included within primary denotation (*śakya-ekadeśa*), the sentence can directly express the *viśeṣya*’s identity *without* invoking *lakṣaṇā* (*lakṣaṇā* is required only if *viśiṣṭa* as an inseparable unit is taken as the *śakya*).',
        teachingTakeaway:
          'Dharmarāja preserves *jahad-ajahal-lakṣaṇā* pedagogically while showing *akhaṇḍārtha* identity holds even via primary *viśeṣya*-reference (*śakya-ekadeśa*).',
        explanationHi:
          'यह Dharmarāja की बड़ी सूक्ष्म अंतर्दृष्टि है: पारंपरिक Advaita की तरह वे *jahad-ajahal-lakṣaṇā* सिखाते तो हैं, पर साथ ही दिखाते हैं कि चूँकि *viśeṣya* (शुद्ध चैतन्य) खुद *śakya-ekadeśa* है, इसलिए बिना *lakṣaṇā* लगाए भी *akhaṇḍārtha* एकता सीधे समझी जा सकती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Jahal Misclassification',
            whyTempting:
              'If *Tvam* = *jīva* and *Tat* = *Īśvara*, students sometimes guess *jahat* discards *Tvam* totally.',
            refutation:
              '*Jahal-lakṣaṇā* is explicitly rejected for *Tat Tvam Asi* in Advaita because the conscious *Pratyagātman* is never discarded.',
          },
          1: {
            trapName: 'Mīmāṃsā Arthavāda Trap',
            whyTempting:
              'Pūrva Mīmāṃsā routinely relegates non-injunctive *siddhārtha* Upaniṣadic sentences like *Tat Tvam Asi* to *arthavāda* or *upāsanā*.',
            refutation:
              'Advaita fiercely rejects reducing *mahāvākyas* to *arthavāda*; Dharmarāja is defending *literal-grade* liberating *śābdabodha*, not dismissing it.',
          },
          2: {
            trapName: 'Buddhist Apoha Import',
            whyTempting:
              '*Apoha* is a keyword in the course (Dignāga’s semantics).',
            refutation:
              'Advaita never endorses Buddhist *apoha* exclusionism for *Tat Tvam Asi*; Dharmarāja’s semantic device here is *viśiṣṭa / viśeṣya* (*śakya-ekadeśa*) vs. *jahad-ajahal-lakṣaṇā*.',
          },
        },
      },
      {
        id: 'u4_q6',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Advaita Apauruṣeyatva vs. Nyāya and Pūrva Mīmāṃsā (VP Ch. 4)',
        sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 111–120)',
        stem: 'How does Dharmarāja Adhvarīndra’s Advaita doctrine of Vedic **apauruṣeyatva** differ simultaneously from **Nyāya** and **Pūrva Mīmāṃsā**?',
        stemHi: 'वेदों के **apauruṣeyatva** पर Dharmarāja Adhvarīndra का Advaita मत एक ही समय में **Nyāya** और **Pūrva Mīmāṃsā** दोनों से कैसे अलग है?',
        options: [
          'Advaita agrees with Nyāya that *Īśvara* freely composed the Vedas like a poet, and agrees with Mīmāṃsā that cosmic dissolution (*mahāpralaya*) never occurs',
          'Against Nyāya, Advaita denies that *Īśvara* freely composed the Vedas (*apauruṣeyatva* = *sajātīyoccāraṇāpekṣa*, uttered *yathāpūrvam*); yet against Mīmāṃsā, Advaita accepts cosmic dissolution (*mahāpralaya*) and treats letters (*varṇas*) as impermanent (*anitya*)',
          'Against Nyāya, Advaita claims human seers (*ṛṣis*) authored the Vedas from scratch; against Mīmāṃsā, Advaita rejects *śabda* as a valid *pramāṇa*',
          'Advaita adopts Mīmāṃsā’s view completely—rejecting *Īśvara*, denying *mahāpralaya*, and holding *varṇas* to be eternal substances (*nitya*)',
        ],
        optionsHi: [
          'Advaita Nyāya से मानता है कि *Īśvara* ने कवि की तरह वेद रचे, और Mīmāṃsā से मानता है कि *mahāpralaya* कभी नहीं होता',
          'Nyāya के खिलाफ Advaita मानता है कि *Īśvara* ने वेद स्वतंत्र रूप से नहीं रचे (*apauruṣeyatva* = *sajātīyoccāraṇāpekṣa*, पहले जैसा उच्चारण *yathāpūrvam*); वहीं Mīmāṃsā के खिलाफ Advaita *mahāpralaya* मानता है और अक्षरों (*varṇas*) को अनित्य (*anitya*) मानता है',
          'Nyāya के खिलाफ Advaita कहता है कि ऋषियों ने वेद नए सिरे से लिखे, और Mīmāṃsā के खिलाफ *śabda-pramāṇa* को ही छोड़ देता है',
          'Advaita पूरी तरह Mīmāṃsā के रास्ते पर चलते हुए *Īśvara* और *pralaya* दोनों को नकार कर *varṇas* को नित्य मानता है',
        ],
        correctIndex: 1,
        correctExplanation:
          'This captures Dharmarāja’s exact triangular stance in *VP* Ch. 4 (pp. 111–120): (1) Unlike **Nyāya** (which uses *vākyatvāt* to prove *Īśvara* authored the Vedas freely), Advaita defines *apauruṣeyatva* as *sajātīyoccāraṇāpekṣoccāraṇaviṣayatva*—even *Īśvara* at creation recalls and transmits the Vedas *yathāpūrvam* without composing them; (2) Unlike **Mīmāṃsā** (which rejects *pralaya* and *Īśvara* and asserts eternal *varṇas*), Advaita affirms periodic *mahāpralaya* and impermanent *varṇas* (*anitya*), bridging cosmic cycles through *Īśvara*’s beginningless memory.',
        teachingTakeaway:
          'Keep the three-way matrix razor sharp: **Nyāya** (*pauruṣeya* by *Īśvara* + *anitya varṇa*) vs. **Mīmāṃsā** (*apauruṣeya*, no *Īśvara*/no *pralaya* + *nitya varṇa*) vs. **Advaita** (*apauruṣeya* *yathāpūrvam* via *Īśvara* + *mahāpralaya* + *anitya varṇa*).',
        explanationHi:
          '*VP* Ch. 4 में Dharmarāja बीच का अनोखा रास्ता बनाते हैं: Nyāya के *vākyatvāt* से वेद को ईश्वर की स्वतंत्र रचना मानने को वे नकारते हैं (*yathāpūrvam* परंपरा से), और Mīmāṃsā के उलट वे *mahāpralaya*, *Īśvara*, और अक्षरों की अनित्यता (*anitya varṇas*) को स्वीकार करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Double Agreement Chimera',
            whyTempting:
              'Students know Advaita shares *Īśvara* with Nyāya and *apauruṣeyatva* with Mīmāṃsā.',
            refutation:
              'Advaita *rejects* both Nyāya’s free authorship (*Īśvara*-as-composer) and Mīmāṃsā’s denial of *mahāpralaya*.',
          },
          2: {
            trapName: 'Historical Author Fallacy',
            whyTempting:
              'Vedic hymns list names of seers (*ṛṣis* like Viśvāmitra or Vasiṣṭha).',
            refutation:
              'Advaita explicitly treats *ṛṣis* as *mantra-draṣṭāraḥ* (seers/discoverers) rather than free composers (*kartāraḥ*), citing *kartṛ-smaraṇābhāva*, and *śabda* is Advaita’s supreme *pramāṇa* for *Brahman*.',
          },
          3: {
            trapName: 'Vyāvahārika Mīmāṃsā Collapse',
            whyTempting:
              'A famous Advaita maxim says *vyavahāre Bhāṭṭa-nayaḥ* ("in empirical matters Advaita follows Bhāṭṭa Mīmāṃsā").',
            refutation:
              '*VP* Ch. 4 explicitly breaks from Mīmāṃsā on *two* crucial points: accepting periodic cosmic dissolution (*mahāpralaya*) with *Īśvara*’s *yathāpūrva* utterance and treating *varṇas* as *anitya* rather than eternal substances.',
          },
        },
      },
    ],

    // =========================================================================
    // 4 MATCHING COLUMN SETS (1 PER UNIT · 5 PAIRS EACH)
    // =========================================================================
    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1 Match: Gautama’s Nyāyasūtra (1.1.1–4) & Vātsyāyana-bhāṣya',
        instruction:
          'Match each foundational Nyāya term or qualifier in List I with its exact doctrinal role in List II.',
        instructionHi:
          'List I के हर शुरुआती Nyāya शब्द या qualifier को List II में उसके सही दार्शनिक काम से मिलाइए।',
        columnAHeader: 'Nyāya Term / Qualifier',
        columnBHeader: 'Canonical Doctrinal Function',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: '*Pravṛtti-sāmarthya* (Bhāṣya on NS 1.1.1)',
            right: 'Practical success proving that pramāṇas genuinely disclose objects',
            rationale:
              'Vātsyāyana’s opening sentence proves *pramāṇa* is purposeful (*arthavat*) because cognition via *pramāṇa* leads to successful volitional activity.',
            rationaleHi:
              '*Pravṛtti-sāmarthya* का मतलब काम की सफलता है, जिससे Vātsyāyana शुरुआत में साबित करते हैं कि *pramāṇa* सच में चीज़ों को दिखाकर सार्थक (*arthavat*) बनता है।',
          },
          {
            id: 'u1_m1_p2',
            left: '*Uttarottarāpāya* (NS 1.1.2)',
            right: 'Reverse elimination from mithyājñāna down through doṣa, pravṛtti, janma to apavarga',
            rationale:
              'Destroying *mithyājñāna* via *tattvajñāna* collapses each succeeding link in the fivefold bondage chain, resulting in absolute freedom from *duḥkha*.',
            rationaleHi:
              '*Uttarottarāpāya* का अर्थ उलटे क्रम में नाश है—*tattvajñāna* से *mithyājñāna* हटते ही *doṣa, pravṛtti, janma* और *duḥkha* क्रम से खत्म होकर *apavarga* मिलता है।',
          },
          {
            id: 'u1_m1_p3',
            left: '*Pramāṇa-samplava* & *Tulā* (Bhāṣya on NS 1.1.3)',
            right: 'Convergence of multiple pramāṇas on one object and context-relative epistemic roles',
            rationale:
              'The same fire or *ātman* can be known via *śabda, anumāna,* and *pratyakṣa*; like a weighing balance (*tulā*), a *pramāṇa* can itself become a *prameya* when tested.',
            rationaleHi:
              '*Pramāṇa-samplava* बताता है कि आग या *ātman* पर कई *pramāṇas* मिल सकते हैं, और तराजू (*tulā*) दिखाती है कि स्थिति बदलने पर *pramāṇa* खुद *prameya* भी बन सकता है।',
          },
          {
            id: 'u1_m1_p4',
            left: '*Avyabhicāri* (NS 1.1.4)',
            right: 'Qualifier excluding perceptual illusions such as mistaking desert sun-rays for water',
            rationale:
              'Even though mirage-cognition (*marīci* seen as *udaka*) involves eye–ray contact, it deviates from the real object and is excluded by *avyabhicāri*.',
            rationaleHi:
              '*Avyabhicāri* वह शर्त है जो रेगिस्तान में किरणों (*marīci*) को पानी समझने जैसे भ्रम (*bhrama*) को इंद्रिय संपर्क होने के बावजूद बाहर रखती है।',
          },
          {
            id: 'u1_m1_p5',
            left: '*Vyavasāyātmaka* (NS 1.1.4)',
            right: 'Qualifier requiring definite ascertainment to exclude post-or-person doubt',
            rationale:
              'Indecisive wavering (*sthāṇur vā puruṣo vā*) arises from sensory contact yet lacks determinateness (*avadhāraṇa*) and is excluded by *vyavasāyātmaka*.',
            rationaleHi:
              '*Vyavasāyātmaka* पक्का निश्चय माँगता है ताकि धुंधलके में ’खंभा या आदमी’ जैसे शक (*saṃśaya*) को *pratyakṣa* न मान लिया जाए।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Advanced',
        title: 'Unit 2 Match: Tarkasaṃgraha & Dīpikā — Pratyakṣa, Anumāna & Hetvābhāsa',
        instruction:
          'Match each Nyāya-Vaiśeṣika category or fallacy in List I with its exact diagnostic specification in List II.',
        instructionHi:
          'List I के हर Nyāya-Vaiśeṣika नियम या दोष (*hetvābhāsa*) को List II में उसकी सही पहचान से मिलाइए।',
        columnAHeader: 'Tarkasaṃgraha Category',
        columnBHeader: 'Technical Specification',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: '*Saṃyukta-samaveta-samavāya*',
            right: 'Contact perceiving colorness (rūpatva) inhering in the color of a conjoined pot',
            rationale:
              'The third *laukika sannikarṣa* tracks a universal (*rūpatva*) inhering in a quality (*rūpa*) that inheres in a substance (*ghaṭa*) conjoined with the eye.',
            rationaleHi:
              'आँख से जुड़े घड़े के रंग (*rūpa*) में रहने वाली जाति *rūpatva* को देखने का दो-step संपर्क *Saṃyukta-samaveta-samavāya* कहलाता है।',
          },
          {
            id: 'u2_m1_p2',
            left: '*Nirvikalpaka* (*Niṣprakāraka*)',
            right: 'Unqualified sensory grasp inferred via Dīpikā as prerequisite for viśiṣṭa-jñāna',
            rationale:
              'Because *anuvyavasāya* cannot directly introspect a qualifier-free cognition, *nirvikalpaka* is *atīndriya* and inferred to avoid regress in qualified cognition.',
            rationaleHi:
              '*Nirvikalpaka* (*niṣprakāraka*) सीधे *anuvyavasāya* में नहीं दिखता (*atīndriya*), बल्कि *Dīpikā* इसे *viśiṣṭa-jñāna* में regress रोकने के लिए अनुमान से साबित करती है।',
          },
          {
            id: 'u2_m1_p3',
            left: '*Parāmarśa* (*Upanaya*)',
            right: 'Judgment that the pakṣa possesses a hetu invariably pervaded by the sādhya',
            rationale:
              'Synthesizing *vyāpti* and *pakṣadharmatā* (*"vahni-vyāpya-dhūmavān parvataḥ"*), *parāmarśa* is expressed in the fourth syllogistic member (*upanaya*) and immediately produces *anumiti*.',
            rationaleHi:
              '*Parāmarśa* में *vyāpti* और *pakṣadharmatā* का मेल (’आग-व्याप्त धुएँ वाला पहाड़’) होता है, जिसे चौथे हिस्से *upanaya* में बोलकर *anumiti* पाई जाती है।',
          },
          {
            id: 'u2_m1_p4',
            left: '*Vyāpyatvāsiddha* (*Sopādhika*)',
            right: 'Fallacy in "hill has smoke because of fire" caused by the upādhi of wet fuel',
            rationale:
              'Wet-fuel contact (*ārdrendhana-saṃyoga*) pervades smoke (*sādhya-vyāpaka*) without pervading fire (*sādhana-avyāpaka*), invalidating the proposed *vyāpti*.',
            rationaleHi:
              '’पहाड़ पर धुआँ है क्योंकि वहाँ आग है’ में गीली लकड़ी (*ārdrendhana-saṃyoga*) *upādhi* है, जिससे *vyāpti* टूटकर *Vyāpyatvāsiddha* दोष होता है।',
          },
          {
            id: 'u2_m1_p5',
            left: '*Bādhita* (*Hetvābhāsa*)',
            right: 'Fallacy where absence of sādhya in pakṣa is already proven by another pramāṇa',
            rationale:
              'In *"Fire is cold because it is a substance,"* tactile perception has already established that fire is hot (*uṣṇa*), stultifying the inference directly.',
            rationaleHi:
              '*Bādhita* तब होता है जब किसी दूसरे *pramāṇa* से बात पहले ही गलत साबित हो चुकी हो, जैसे छूकर आग के गर्म होने से ’आग ठंडी है’ का खंडन।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Match: Dignāga’s Pramāṇasamuccaya Ch. 1 & Nyāya Critique',
        instruction:
          'Match each Dignāga concept or critical thesis in List I with its precise formulation in List II.',
        instructionHi:
          'List I के हर Dignāga सिद्धांत या आलोचना को List II में उसके सटीक रूप से मिलाइए।',
        columnAHeader: 'Dignāga Concept / Argument',
        columnBHeader: 'Pramāṇasamuccaya Ch. 1 Thesis',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: '*Svalakṣaṇa* (*PS* 1.2–1.3)',
            right: 'Unique, momentary particular accessible solely to non-conceptual perception',
            rationale:
              'Strict ontological–epistemic symmetry (*pramāṇa-vyavasthā*) restricts *pratyakṣa* exclusively to the ineffable *svalakṣaṇa*, leaving *sāmānyalakṣaṇa* to *anumāna*.',
            rationaleHi:
              '*Prameya-dvaividhya* के अनुसार बिल्कुल अनोखा, पल भर का *svalakṣaṇa* केवल बिना-विचार वाले *pratyakṣa* का विषय है, *anumāna* का नहीं।',
          },
          {
            id: 'u3_m1_p2',
            left: '*Kalpanāpoḍha* (*PS* 1.3c–d)',
            right: 'Perception completely free from fivefold association of nāma, jāti, guṇa, kriyā, dravya',
            rationale:
              'Dignāga defines *pratyakṣa* as stripped of all five linguistic-conceptual overlays (with Dharmakīrti later adding *abhrāntam* to guard against sensory defects).',
            rationaleHi:
              '*Kalpanāpoḍha* का मतलब है *nāma, jāti, guṇa, kriyā, dravya* के पाँचों भाषाई जुड़ावों से बिल्कुल खाली प्रत्यक्ष अनुभव (*PS* 1.3c–d)।',
          },
          {
            id: 'u3_m1_p3',
            left: '*Pramāṇa = Pramāṇa-phala* (*PS* 1.8cd–10)',
            right: 'Cognition carrying viṣayākāra (object-form) serves simultaneously as instrument and result',
            rationale:
              'Rejecting Nyāya’s external axe-cutting model, Dignāga explains *savyāpāra-pratīti* through object-resemblance (*sārūpya*) and *svasaṃvitti* within cognition itself.',
            rationaleHi:
              'Nyāya के कुल्हाड़ी उदाहरण को नकारते हुए Dignāga कहते हैं कि *viṣayākāra* लिए हुए ज्ञान खुद ही *pramāṇa* और *pramāṇa-phala* दोनों है।',
          },
          {
            id: 'u3_m1_p4',
            left: '*Svasaṃvedana* (*PS* 1.11–1.12)',
            right: 'Reflexive self-awareness proved from memory of cognition and avoidance of regress',
            rationale:
              'Remembering *"I saw blue"* presupposes prior experience of the cognition itself; requiring a separate second-order awareness triggers *anavasthā*.',
            rationaleHi:
              '’मैंने नीला देखा’ जैसी याददाश्त के नियम और *anavasthā* से बचने की ज़रूरत से Dignāga *svasaṃvedana* (आत्म-जागरूकता) को सिद्ध करते हैं।',
          },
          {
            id: 'u3_m1_p5',
            left: '*Aprāpyakāritva* Critique (Sec. 3)',
            right: 'Visual sight grasps distant mountains larger than the pupil without physical touch',
            rationale:
              'Dignāga refutes Gautama’s *indriyārtha-sannikarṣa* by arguing that vision apprehends large and distant objects without physical contact, alongside attacking eternal *ātman* and *jāti*.',
            rationaleHi:
              '*Aprāpyakāritva* तर्क में Dignāga दिखाते हैं कि आँख बिना शारीरिक छुए दूर के बड़े पहाड़ देख लेती है, जिससे Nyāya का *sannikarṣa* नियम टूटता है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Expert',
        title: 'Unit 4 Match: Vedānta Paribhāṣā Ch. 4 — Śābdabodha, Lakṣaṇā & Apauruṣeyatva',
        instruction:
          'Match each Advaita semantic or scriptural concept in List I with its exact analysis in Dharmarāja’s *Vedānta Paribhāṣā* Ch. 4.',
        instructionHi:
          'List I के हर Advaita भाषाई या शास्त्रीय सिद्धांत को List II में Dharmarāja की *Vedānta Paribhāṣā* Ch. 4 के विश्लेषण से मिलाइए।',
        columnAHeader: 'Vedānta Paribhāṣā Concept',
        columnBHeader: 'Advaita Doctrinal Analysis',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: '*Tātparya* (*Tat-pratīti-janana-yogyatva*)',
            right: 'Objective capacity of a sentence to yield a cognition unless uttered with contrary intent',
            rationale:
              'Dharmarāja replaces Nyāya’s *vaktṛ-icchā* so that authorless (*apauruṣeya*) Vedic texts and uncomprehending recitations retain objective purport via the six *tātparya-liṅgas*.',
            rationaleHi:
              'Dharmarāja *tātparya* को *vaktṛ-icchā* के बजाय वाक्य की *tat-pratīti-janana-yogyatva* कहते हैं ताकि बिना लेखक वाले वेदों का अर्थ सुरक्षित रहे।',
          },
          {
            id: 'u4_m1_p2',
            left: '*Kākebhyo dadhi rakṣyatām*',
            right: 'Counterexample proving tātparyānupapatti, not anvayānupapatti, triggers lakṣaṇā',
            rationale:
              'Protecting curd literally from crows makes flawless syntactic sense (*anvaya*), yet the speaker’s purport requires *ajahal-lakṣaṇā* to include dogs, cats, and all pests.',
            rationaleHi:
              '*’Kākebhyo dadhi rakṣyatām’* में व्याकरणिक *anvaya* ठीक होने पर भी कुत्ते-बिल्ली शामिल करने से साबित होता है कि *tātparyānupapatti* ही *lakṣaṇā* लाती है।',
          },
          {
            id: 'u4_m1_p3',
            left: '*Jahal-lakṣaṇā* (*Gaṅgāyāṃ ghoṣaḥ*)',
            right: 'Total abandonment of primary stream-meaning in favor of the connected riverbank',
            rationale:
              'Because a village cannot stand on water, the primary meaning of *Gaṅgā* is completely dropped (*svārtha-tyāga*) while retaining its contiguous bank (*tīra*).',
            rationaleHi:
              '*’Gaṅgāyāṃ ghoṣaḥ’* में पानी पर गाँव न बस पाने से गंगा के मुख्य प्रवाह-अर्थ को पूरी तरह छोड़कर (*jahal-lakṣaṇā*) किनारा लिया जाता है।',
          },
          {
            id: 'u4_m1_p4',
            left: '*Jahad-ajahal-lakṣaṇā* (*Tat Tvam Asi*)',
            right: 'Discarding contradictory upādhis (māyā / antaḥkaraṇa) to reveal non-dual śuddha-caitanya',
            rationale:
              'Paralleling *"So ’yaṃ Devadattaḥ,"* partial abandonment strips incompatible cosmic and finite adjuncts, leaving pure undivided Consciousness (*akhaṇḍārtha*).',
            rationaleHi:
              '*’Tat Tvam Asi’* में *jahad-ajahal-lakṣaṇā* विरोधी *upādhis* (*māyā* और *antaḥkaraṇa*) को छोड़कर शुद्ध *śuddha-caitanya* की एकता दिखाती है।',
          },
          {
            id: 'u4_m1_p5',
            left: '*Apauruṣeyatva* (*Sajātīyoccāraṇāpekṣa*)',
            right: 'Cyclic yathāpūrva manifestation by Īśvara across mahāpralaya without free authorship',
            rationale:
              'Rejecting both Nyāya’s *Īśvara*-composition (*vākyatvāt*) and Mīmāṃsā’s eternal *varṇas*, Advaita holds every Vedic utterance follows a prior identical order (*yathāpūrvam*).',
            rationaleHi:
              'Advaita में *apauruṣeyatva* का मतलब है हर कल्प में *Īśvara* द्वारा बिना स्वतंत्र रचना के पहले की तरह (*yathāpūrvam*) वेदों को प्रकट करना।',
          },
        ],
      },
    ],

    // =========================================================================
    // 12 WRITTEN Q&As (3 PER UNIT: 1 SHORT, 1 MEDIUM, 1 LONG)
    // =========================================================================
    writtenQAs: [
      // --- UNIT 1 WRITTEN Q&As ---
      {
        id: 'u1_w1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain Vātsyāyana’s fourfold epistemic framework (*pramātṛ, pramāṇa, prameya, pramiti*) and how *pravṛtti-sāmarthya* establishes the purposefulness of *pramāṇa* under *Nyāyasūtra* 1.1.1.',
        questionHi:
          'Vātsyāyana के चार-भाग वाले ज्ञान ढाँचे (*pramātṛ, pramāṇa, prameya, pramiti*) को समझाइए और बताइए कि *Nyāyasūtra* 1.1.1 के तहत *pravṛtti-sāmarthya* कैसे *pramāṇa* को सार्थक साबित करता है।',
        keyTermsToInclude: [
          'Pravṛtti-sāmarthya',
          'Pramātṛ',
          'Pramāṇa',
          'Prameya',
          'Pramiti',
          'Ānvīkṣikī',
        ],
        answerOutline: [
          'Direct thesis: Vātsyāyana grounds Nyāya realism by linking *pramāṇa* to successful practical action (*pravṛtti-sāmarthya*).',
          'Breakdown of the fourfold epistemic structure (*pramātṛ, pramāṇa, prameya, pramiti*) and why all four are indispensable for *tattvajñāna*.',
          'Role of the 16 *padārthas* in *Ānvīkṣikī* vs. mere *adhyātmavidyā*, citing *Nyāyasūtra* 1.1.1.',
        ],
        modelAnswer:
          'At the very opening of his *Nyāyabhāṣya* on *Nyāyasūtra* 1.1.1, Vātsyāyana anchors classical Indian epistemology in practical efficacy: **pramāṇato ’rtha-pratipattau pravṛtti-sāmarthyād arthavat pramāṇam** ("Because volitional activity succeeds when an object is apprehended through a *pramāṇa*, *pramāṇa* is purposeful"). Without a *pramāṇa*, a subject cannot grasp an object (*anapratipanne ’rthe*); without grasping the object, rational action (*pravṛtti*) to obtain the beneficial or avoid the harmful cannot arise; and only when cognition tracks reality does effort yield reliable real-world fruit (*pravṛtti-sāmarthya*).\n\nFrom this pragmatic foundation, Vātsyāyana maps the **fourfold epistemic nexus** required for every act of genuine knowing: (1) **Pramātṛ** (the conscious knower prompted by desire to accept or avoid, *īpsā-jihāsā-prayuktaḥ*), (2) **Pramāṇa** (the specific instrument through which the object is known), (3) **Prameya** (the real object of cognition), and (4) **Pramiti** (the resulting valid knowledge, *artha-vijñāna*). True insight (*tattvajñāna*) into reality hinges on keeping these four factors coherent. Finally, Vātsyāyana explains why *NS* 1.1.1 adds fourteen dialectical and logical categories (*saṃśaya* through *nigrahasthāna*) alongside *pramāṇa* and *prameya*: those fourteen operational categories distinguish Nyāya as critical logic (**Ānvīkṣikī**) from purely soteriological manuals (*adhyātmavidyā*), guiding both truth-discovery and public philosophical defense toward *niḥśreyasa*.',
        simpleAnswerHi:
          'इस 5-नंबर के उत्तर में सबसे पहले Vātsyāyana के प्रसिद्ध वाक्य **"pramāṇato ’rtha-pratipattau pravṛtti-sāmarthyād arthavat pramāṇam"** का अर्थ लिखें कि *pramāṇa* से सही वस्तु दिखने पर ही हमारा काम सफल होता है। इसके बाद चारों स्तंभों—*pramātṛ* (जानने वाला), *pramāṇa* (साधन), *prameya* (जानने योग्य वस्तु) और *pramiti* (सच्चा ज्ञान)—की भूमिका संक्षेप में समझाएँ। अंत में स्पष्ट करें कि Nyāya के 16 *padārthas* केवल आत्म-ज्ञान नहीं बल्कि तर्क-शास्त्र (*Ānvīkṣikī*) के माध्यम से *niḥśreyasa* तक ले जाते हैं, और तुक्के से मिले भ्रम (*saṃvādi-bhrama*) से इसका फर्क दिखाएँ।',
        examinerNote:
          'Reward exact citation of *"pramāṇato ’rtha-pratipattau pravṛtti-sāmarthyād arthavat pramāṇam"* and clear distinction between the 16 epistemic-dialectical *padārthas* and the 7 Vaiśeṣika ontological categories.',
        sourceAnchor: 'Nyāyasūtra 1.1.1 & Vātsyāyana-bhāṣya (Jha 1939; Chattopadhyay & Gangopadhyaya 1967, Vol. 1)',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze Gautama’s four *pramāṇas* and Vātsyāyana’s doctrines of *pramāṇa-samplava* and *apavarga* in *Nyāyasūtra* 1.1.2–1.1.3 with *Nyāyabhāṣya*.',
        questionHi:
          '*Nyāyasūtra* 1.1.2–1.1.3 और *Nyāyabhāṣya* के आधार पर Gautama के चार *pramāṇas*, तथा Vātsyāyana के *pramāṇa-samplava* और *apavarga* सिद्धांत का विश्लेषण कीजिए।',
        keyTermsToInclude: [
          'Apavarga',
          'Mithyājñāna',
          'Uttarottarāpāya',
          'Pramāṇa-samplava',
          'Pramāṇa-vyavasthā',
          'Tulā analogy',
        ],
        answerOutline: [
          'Epistemology serving soteriology: the five-link bondage chain and reverse liberation chain in *NS* 1.1.2.',
          'Vātsyāyana’s conception of *apavarga* as total cessation of *duḥkha* (rejecting eternal sensory bliss).',
          'The four *pramāṇas* of *NS* 1.1.3 (*pratyakṣa, anumāna, upamāna, śabda*) and Vātsyāyana’s brief characterizations.',
          '*Pramāṇa-samplava* vs. situational *vyavasthā* (fire/*ātman* vs. heaven) and the *tulā* (balance) defense against infinite regress.',
        ],
        modelAnswer:
          '**1. Epistemology as Liberation (*NS* 1.1.2):** After stating in *NS* 1.1.1 that *tattvajñāna* of the 16 *padārthas* yields *niḥśreyasa* (the highest good), Gautama immediately specifies the causal mechanism in *NS* 1.1.2: *duḥkha-janma-pravṛtti-doṣa-mithyājñānānām uttarottarāpāye tadanantarāpāyād apavargaḥ*. The five terms move backward from final suffering (*duḥkha*) to its deepest root (*mithyājñāna*, false cognition—such as mistaking the transient body, senses, or intellect for *ātman*). Forward, *mithyājñāna* breeds mental *doṣas* (attachment *rāga*, aversion *dveṣa*, delusion *moha*), which motivate *pravṛtti* (binding moral/immoral deeds producing *dharmādharma*), necessitating *janma* (re-embodiment) and *duḥkha*. Conversely, when valid *tattvajñāna* destroys *mithyājñāna*, each subsequent link (*uttarottara*) collapses automatically: absence of false knowledge ends *doṣa*, ending *pravṛtti*, ending *janma*, and culminating in **apavarga**. Crucially, Vātsyāyana insists that *apavarga* is absolute, unshakeable freedom from all pain (*ātyantika-duḥkha-vimokṣa*), rejecting the claim that liberated *ātman* enjoys eternal positive pleasure—because empirical pleasure is invariably mixed with pain and sense-mediation.\n\n**2. The Four *Pramāṇas* (*NS* 1.1.3):** To acquire *tattvajñāna* and banish *mithyājñāna*, *NS* 1.1.3 establishes four independent *pramāṇas*: (i) *pratyakṣa* (sensory apprehension via sense-object operation, *akṣasyākṣasya prativiṣayaṃ vṛttiḥ*), (ii) *anumāna* (inferential knowledge following upon prior perception of a mark, *mānāt paścāt mānam*), (iii) *upamāna* (analogical identification connecting a word to its referent via similarity), and (iv) *śabda* (verbal testimony of a reliable authority, *āptopadeśa*).\n\n**3. *Pramāṇa-Samplava* and the *Tulā* Analogy:** In his *Bhāṣya* on *NS* 1.1.3, Vātsyāyana introduces a major epistemological thesis—**pramāṇa-samplava** (convergence of multiple *pramāṇas* on one object). Using fire and *ātman* as illustrations, he shows that the *very same* reality can first be learned via trustworthy *śabda*, then established inferentially via *anumāna*, and finally realized directly via *pratyakṣa*. At the same time, Vātsyāyana maintains realistic nuance by recognizing situational *pramāṇa-vyavasthā* (*kvacid vyavasthā*): supersensible realities such as heaven (*svarga*) as the fruit of *agnihotra* are accessed solely by *śabda*, hidden fire via smoke solely by *anumāna*, and burning fire held directly solely by *pratyakṣa*. Finally, anticipating the skeptical charge that *pramāṇas* themselves require another *pramāṇa* ad infinitum, Vātsyāyana offers the **tulā (weighing balance) analogy**: *pramāṇa* and *prameya* are relational functions, not isolated metaphysical boxes; just as a balance serves as *pramāṇa* when weighing gold yet becomes *prameya* when calibrated against a standard weight, a *pramāṇa* can be verified contextually without vicious regress. Together, *NS* 1.1.2–3 bind realist epistemology directly to human emancipation.',
        simpleAnswerHi:
          'इस 10-नंबर के उत्तर को दो मुख्य भागों में बाँटें। पहले भाग में *NS* 1.1.2 की पाँच-कड़ियों वाली शृंखला समझाएँ कि *tattvajñāna* से पहले *mithyājñāna* हटता है, फिर क्रम से *doṣa, pravṛtti, janma* और *duḥkha* खत्म होकर *apavarga* मिलता है—साथ ही नोट करें कि Vātsyāyana मोक्ष में स्थायी इंद्रिय-सुख (*nitya-sukha*) को नकारते हैं। दूसरे भाग में चारों *pramāṇas* (*pratyakṣa, anumāna, upamāna, śabda*) का परिचय देकर *pramāṇa-samplava* (आग और *ātman* का उदाहरण) और स्वर्ग जैसे विषयों में *vyavasthā* व तराजू (*tulā*) के तर्क को साफ लिखें।',
        examinerNote:
          'Full marks require covering *both* the reverse-order *NS* 1.1.2 liberation mechanics (including Vātsyāyana’s denial of eternal sensory bliss in *apavarga*) *and* the nuanced balance of *pramāṇa-samplava*, situational *vyavasthā*, and the *tulā* analogy in *NS* 1.1.3.',
        sourceAnchor: 'Nyāyasūtra 1.1.2–1.1.3 & Vātsyāyana-bhāṣya (Jha 1939; Chattopadhyay & Gangopadhyaya 1967, Vol. 1)',
      },
      {
        id: 'u1_w3',
        unitNumber: 1,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically examine Gautama’s definition of perception (*pratyakṣa*) in *Nyāyasūtra* 1.1.4 and Vātsyāyana’s *Bhāṣya*, evaluating each of its four qualifiers, Vātsyāyana’s defense of *ātma–manas* contact and internal perception, and the later Buddhist and Neo-Nyāya debates over *avyapadeśyam*.',
        questionHi:
          '*Nyāyasūtra* 1.1.4 और Vātsyāyana के *Bhāṣya* में *pratyakṣa* की परिभाषा की आलोचनात्मक जाँच कीजिए—इसके चारों qualifiers, *ātma–manas* संपर्क और आंतरिक प्रत्यक्ष पर Vātsyāyana का बचाव, तथा *avyapadeśyam* पर बाद के बौद्ध और नव्य-न्याय विवादों का मूल्यांकन कीजिए।',
        keyTermsToInclude: [
          'Indriyārtha-sannikarṣotpannam',
          'Avyapadeśyam',
          'Avyabhicāri',
          'Vyavasāyātmakam',
          'Asādhāraṇa-kāraṇa',
          'Manas as indriya',
          'Marīci / Sthāṇu-puruṣa',
        ],
        answerOutline: [
          'Introduction: Centrality of *NS* 1.1.4 as the cornerstone of Indian realist epistemology and exact Sanskrit wording.',
          'Detailed analysis of *indriyārtha-sannikarṣotpannam*: Vātsyāyana’s resolution of the 4-factor contact (*ātma–manas–indriya–artha*) via *sādhāraṇa* vs. *asādhāraṇa* causes and inclusion of *manas* for *sukha/duḥkha*.',
          'Detailed analysis of the three epistemic qualifiers: *avyapadeśyam* (excluding verbal dependence vs. later *nirvikalpaka* reading), *avyabhicāri* (excluding *bhrama* like mirage-water), and *vyavasāyātmakam* (excluding *saṃśaya* like *sthāṇu-puruṣa*).',
          'Dialectical evaluation: Dignāga’s internal-contradiction & *aprāpyakāri* critique (*PS* Ch. 1) vs. Vācaspati Miśra’s and Nyāya’s counter-replies.',
          'Conclusion: Why *NS* 1.1.4 sets the terms for over a millennium of *pramāṇa* debate.',
        ],
        modelAnswer:
          '**1. The Realist Bedrock of *Nyāyasūtra* 1.1.4:** Among the four *pramāṇas* enumerated in *Nyāyasūtra* 1.1.3, perception (*pratyakṣa*) occupies structural priority—not only because inference (*anumāna*) presupposes prior perceptual apprehension of the mark, and comparison (*upamāna*) and verbal testimony (*śabda*) operate on remembered perceptual meanings, but because perception anchors mind directly to an external realist world. In *NS* 1.1.4, Gautama offers one of the most scrutinized definitions in Indian philosophy: **indriyārtha-sannikarṣotpannaṃ jñānam avyapadeśyam avyabhicāri vyavasāyātmakam pratyakṣam** ("Perception is cognition produced by the contact of a sense organ with its object, which is non-verbalizable, non-erroneous, and determinate"). Vātsyāyana’s *Bhāṣya* systematically unpacks each clause as a necessary logical fence guarding valid perception against causal incompleteness, linguistic confusion, error, and doubt.\n\n**2. *Indriyārtha-sannikarṣotpannam* and the Four-Contact Puzzle:** On the surface, *indriyārtha-sannikarṣa* ("sense–object contact") looks causally incomplete. An astute *pūrvapakṣin* objects right away in Vātsyāyana’s *Bhāṣya*: Nyāya itself holds that cognition arises from a four-link chain—the self (*ātman*) conjoins with the mind (*manas*), *manas* conjoins with the sense organ (*indriya*), and *indriya* conjoins with the object (*artha*). Why, then, does Gautama mention only the final link (*indriya–artha*) and omit *ātma–manas* and *manas–indriya* contacts? Vātsyāyana offers a decisive methodological reply grounded in the logic of definition (*lakṣaṇa*): a definition specifies the **uncommon, differentiating cause (*asādhāraṇa-kāraṇa*)**, not factors shared across rival types. *Ātma–manas* conjunction is a **common cause (*sādhāraṇa-kāraṇa*)** present in *all* cognitions—inference, memory, verbal comprehension, and desire alike—just as soil and air remain unmentioned when defining a specific crop by its seed. *Indriyārtha-sannikarṣa*, by contrast, is unique to perception.\n\nYet a second objection immediately follows: if perception requires *indriyārtha-sannikarṣa*, how does Nyāya account for direct internal awareness of pleasure (*sukha*), pain (*duḥkha*), desire, and *ātman* itself, which involve no eye, ear, nose, tongue, or skin? And *NS* 1.1.12 enumerates only those five material (*bhautika*) organs as *indriyas*! Vātsyāyana resolves this cleanly by affirming that **manas itself functions as an internal sense organ (*indriya*)** in grasping *sukha* and *duḥkha*. Although Gautama omits *manas* from the elemental list in *NS* 1.1.12 (since *manas* is non-material and eternal, inferred in *NS* 1.1.16), its status as *indriya* is established by *tantrāntara-samācāra* (consensus with the allied Vaiśeṣika *śāstra* where Gautama raises no dissent). Thus *ātma–manas* contact in internal perception literally *is* an *indriyārtha-sannikarṣa*!\n\n**3. The Three Epistemic Qualifiers (*Avyapadeśya, Avyabhicāri, Vyavasāyātmaka*):** Even after specifying sense–object contact, raw *"cognition arising from sense–object contact"* over-extends (*ativyāpti*) into three defective or non-perceptual states, each walled off by one qualifier:\n- **(a) *Avyapadeśyam* ("not produced by / dependent on verbal designation"):** Vātsyāyana observes that whenever a speaker teaches a learner the name of a sensory object (*"this color is rūpa"* or *"this animal is a cow"*), the resulting awareness combines sensory contact with a word (*nāmadheya*). Without *avyapadeśyam*, critics might collapse perception into *śabda* or claim that perception arises from verbal convention rather than direct sensory contact. Vātsyāyana insists that the core perceptual apprehension operates independently of verbal designation—words merely name the perceived object afterward for communication.\n- **(b) *Avyabhicāri* ("non-erroneous / unerring"):** Sense–object contact does not automatically guarantee truth. In summer heat, desert sun-rays (*marīci*) strike the eye (*indriyārtha-sannikarṣa* genuinely occurs!) and trigger the false cognition *"water!"* (*udaka*). Because such error (*bhrama / viparyaya*) mistakes one thing for what it is not (*atasmims tad iti*), it deviates from reality (*vyabhicarati*). Adding *avyabhicāri* decisively excludes perceptual illusions.\n- **(c) *Vyavasāyātmakam* ("determinate / of the nature of ascertainment"):** Finally, consider a traveler in twilight whose eyes contact a tall distant silhouette and form the hesitant thought, *"Is that a post (sthāṇu) or a person (puruṣa)?"* Doubt (*saṃśaya*) genuinely arises from sense–object contact and does not assert a positive illusion like mirage-water, yet it fails to ascertain reality (*anavadhāraṇa*). Adding *vyavasāyātmakam* excludes *saṃśaya* (and indeterminate vagueness), ensuring that valid *pratyakṣa* delivers settled certainty.\n\n**4. Dialectical Critiques and Commentarial Evolution:** Centuries later, Dignāga (*Pramāṇasamuccaya* Ch. 1, Section 3) mounts a formidable assault on *NS* 1.1.4. First, Dignāga attacks *ātma–manas* contact: an eternal, motionless *ātman* cannot enter causal transactions without becoming impermanent. Second, he rejects Vātsyāyana’s appeal to *tantrāntara* for *manas* and attacks *prāpyakāritva*, arguing that the eye grasps distant mountains larger than the pupil without touching them. Third, Dignāga charges *NS* 1.1.4 with fatal self-contradiction: if *avyapadeśyam* truly excludes verbal/conceptual designation (*kalpanā*), it directly contradicts *vyavasāyātmakam* (determinate conceptual judgment of universals, qualities, and substances); conversely, if perception is non-conceptual, then conceptual errors and doubts cannot arise in sensation, making *avyabhicāri* and *vyavasāyātmakam* redundant.\n\nLater Nyāya masters—beginning with Uddyotakara (*Nyāyavārttika*) and culminating in Vācaspati Miśra (*Tātparyaṭīkā*)—fortify Gautama against Dignāga. Vision operates via outgoing ocular light-rays (*taijasa-raśmi*) contacting distant mountains, preserving *prāpyakāritva*; cognition is an adventitious quality (*guṇa*) of *ātman*, leaving *ātman*’s substance unchanged. Most famously, Vācaspati Miśra reinterprets *avyapadeśyam* and *vyavasāyātmakam* not as conflicting attributes of one flash, but as **two genuine stages of valid perception**: *avyapadeśyam* designates **nirvikalpaka** (pre-verbal, non-predicative sensory grasp), while *vyavasāyātmakam* designates **savikalpaka** (determinate judgment grasping real *jāti, guṇa,* and *dravya*). While students must recognize that Vātsyāyana himself read *avyapadeśyam* strictly to exclude *śābda* dependence rather than naming *nirvikalpaka*, Vācaspati’s synthesis demonstrates the remarkable resilience of *NS* 1.1.4: it anchors both immediate sensory contact and rich realist knowledge in one coherent, anti-skeptical definition.',
        simpleAnswerHi:
          'इस 20-नंबर के निबंध में *NS* 1.1.4 के मूल संस्कृत सूत्र से शुरुआत कर यथार्थवादी दर्शन में इसकी केंद्रीय जगह बताएँ। फिर *indriyārtha-sannikarṣotpannam* के अंदर Vātsyāyana का चार-तत्व संपर्क (*ātma–manas–indriya–artha*) और *manas* को इंद्रिय मानने का बचाव समझाएँ, और तीनों विशेषणों (*avyapadeśyam*, *avyabhicāri* [मृगतृष्णा], *vyavasāyātmakam* [खंभा-आदमी]) का अलग-अलग काम दिखाएँ। अंत में Dignāga की आलोचना (*aprāpyakāritva*, *ātman*, आपसी विरोधाभास) और Vācaspati Miśra द्वारा *avyapadeśya/vyavasāyātmaka* को *nirvikalpaka/savikalpaka* में बदलने का ऐतिहासिक अंतर स्पष्ट करते हुए संतुलित निष्कर्ष दें।',
        examinerNote:
          'Top DU M.A. answers carefully keep Vātsyāyana’s *own* reading of *avyapadeśyam* distinct from Vācaspati Miśra’s later *nirvikalpaka/savikalpaka* reading, cite Vātsyāyana’s exact examples (*marīci* water and *sthāṇu-puruṣa*), and bridge Unit 1 to Dignāga’s critique in Unit 3.',
        sourceAnchor: 'Nyāyasūtra 1.1.4 & Vātsyāyana-bhāṣya (Jha 1939; Chattopadhyay & Gangopadhyaya 1967, Vol. 1)',
      },

      // --- UNIT 2 WRITTEN Q&As ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish *nirvikalpaka* and *savikalpaka* perception in Annaṃbhaṭa’s *Tarkasaṃgraha* and explain how *Tarkasaṃgraha-dīpikā* establishes *nirvikalpaka* despite its imperceptibility.',
        questionHi:
          'Annaṃbhaṭa के *Tarkasaṃgraha* में *nirvikalpaka* और *savikalpaka* प्रत्यक्ष का फर्क स्पष्ट कीजिए और बताइए कि प्रत्यक्ष न दिखने पर भी *Tarkasaṃgraha-dīpikā* *nirvikalpaka* को कैसे सिद्ध करती है।',
        keyTermsToInclude: [
          'Nirvikalpaka',
          'Savikalpaka',
          'Niṣprakāraka',
          'Saprakāraka',
          'Viśiṣṭa-jñāna',
          'Atīndriya',
        ],
        answerOutline: [
          'Direct definitions of *nirvikalpaka* (*niṣprakāraka*) and *savikalpaka* (*saprakāraka*) from *Tarkasaṃgraha* with canonical examples.',
          'Why *nirvikalpaka* is *atīndriya* (beyond introspective *anuvyavasāya*).',
          '*Dīpikā*’s inferential proof from *viśiṣṭa-jñāna* and avoidance of *anavasthā*.',
        ],
        modelAnswer:
          'In *Tarkasaṃgraha*, Annaṃbhaṭa divides valid sensory perception (*pratyakṣa*) into two sequential kinds based on predicative structure. **Nirvikalpaka** (indeterminate perception) is *niṣprakārakaṃ jñānam*—bare, non-relational cognition completely devoid of qualifier–qualificand structure (*viśeṣaṇa-viśeṣya-bhāva*), name, or universal (*"idam kiṃcit"*). **Savikalpaka** (determinate perception) is *saprakārakaṃ jñānam*—structured predicative cognition grasping an object as qualified by a proper name, universal, quality, or relation, exemplified by *"Ḍittho ’yam, brāhmaṇo ’yam, śyāmo ’yam"* ("This is Ḍittha, this is a Brāhmaṇa, he is dark").\n\nCrucially, in the *Tarkasaṃgraha-dīpikā*, Annaṃbhaṭa clarifies that *nirvikalpaka* is **atīndriya**—it can never be directly introspected by apperception (*anuvyavasāya*), which always takes a structured *"I know X as F"* form. Instead, *nirvikalpaka* is established by **inference**: every qualified cognition (*viśiṣṭa-jñāna*, such as *"This is a cow"*) causally presupposes prior cognition of its qualifier (*viśeṣaṇa-jñāna*, i.e., *gotva*). If that prior grasp of *gotva* were itself *savikalpaka*, it would require a further prior qualifier cognition ad infinitum (*anavasthā*). Hence an unverbalized, *niṣprakāraka* first moment (*nirvikalpaka*) must occur before every *savikalpaka* perceptual judgment.',
        simpleAnswerHi:
          'इस 5-नंबर के उत्तर में पहले *Tarkasaṃgraha* से दोनों की सटीक परिभाषा लिखें: *nirvikalpaka* बिना किसी विशेषण-विशेष्य ढाँचे के (*niṣprakārakaṃ jñānam*, जैसे ’यह कुछ है’) होता है, जबकि *savikalpaka* नाम-जाति आदि से जुड़ा (*saprakārakaṃ jñānam*, जैसे ’यह डित्थ है/गाय है’) होता है। फिर समझाएँ कि हमारा आंतरिक अनुभव (*anuvyavasāya*) केवल *saprakāraka* ज्ञान को पकड़ता है, इसलिए *nirvikalpaka* *atīndriya* (इंद्रियों और अनुभव से परे) रहता है। अंत में *Dīpikā* का मुख्य तर्क दें कि हर *viśiṣṭa-jñāna* से पहले *viśeṣaṇa* का ज्ञान ज़रूरी होने से *anavasthā* रोकने के लिए इसे मानना लाज़िमी है।',
        examinerNote:
          'Award full credit when the distinction between *niṣprakāraka* and *saprakāraka* is paired explicitly with *Dīpikā*’s *atīndriya* status and *viśiṣṭa-buddhi* regress proof.',
        sourceAnchor: 'Tarkasaṃgraha & Tarkasaṃgraha-dīpikā (Athalye & Bodas 1974, pp. 240–255; Bhattacharya 1994, pp. 205–220)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Expound Annaṃbhaṭa’s theory of *anumāna* in *Tarkasaṃgraha* and *Dīpikā*, analyzing the nature of *vyāpti*, the crucial role of *parāmarśa*, the five-membered *pañcāvayava* syllogism, and the threefold classification of *liṅga*.',
        questionHi:
          '*Tarkasaṃgraha* और *Dīpikā* में Annaṃbhaṭa के *anumāna* सिद्धांत को स्पष्ट कीजिए—*vyāpti* का स्वरूप, *parāmarśa* की मुख्य भूमिका, पाँच-अंग वाला *pañcāvayava* न्याय, और *liṅga* के तीन प्रकार समझाइए।',
        keyTermsToInclude: [
          'Anumiti',
          'Parāmarśa',
          'Vyāpti',
          'Pakṣadharmatā',
          'Pañcāvayava',
          'Upādhi',
          'Kevalānvayi / Kevalavyatireki',
        ],
        answerOutline: [
          'Definitions of *anumāna*, *anumiti*, and *parāmarśa* (*vyāpti-viśiṣṭa-pakṣadharmatā-jñāna*).',
          '*Vyāpti* in *TS* and *Dīpikā*’s *upādhi*-free formalization; *pakṣatā* in *Dīpikā*.',
          '*Svārtha* vs. *parārtha* inference and exact roles of the five members (*pratijñā, hetu, udāharaṇa, upanaya, nigamana*).',
          'Three *liṅgas* (*anvayavyatireki, kevalānvayi, kevalavyatireki*) with standard Nyāya examples.',
        ],
        modelAnswer:
          '**1. Core Definitions: *Anumāna*, *Anumiti*, and *Parāmarśa*:** In *Tarkasaṃgraha*, Annaṃbhaṭa defines *anumāna* as the instrumental cause (*karaṇa*) of *anumiti* (inferential knowledge), and defines *anumiti* as cognition generated by **parāmarśa** (*parāmarśa-janyaṃ jñānam anumitiḥ*). *Parāmarśa* ("subsumptive reflection") is the unifying cognitive act defined as **vyāpti-viśiṣṭa-pakṣadharmatā-jñānam**—cognizing that the subject (*pakṣa*, the hill) possesses a mark (*hetu*, smoke) qualified by invariable concomitance (*vyāpti*) with the probandum (*sādhya*, fire): *"This hill has smoke invariably pervaded by fire"* (*vahni-vyāpya-dhūmavān ayaṃ parvataḥ*). In the *Dīpikā*, Annaṃbhaṭa explains why *parāmarśa* cannot be skipped: merely knowing a general rule (*vyāpti*) and separately noticing smoke does not generate *anumiti* until *parāmarśa* actively synthesizes them in the *pakṣa*, provided **pakṣatā** holds (defined in *Dīpikā* as *siṣādhayiṣā-viraha-viśiṣṭa-siddhy-abhāvaḥ*—absence of prior certainty unless accompanied by a fresh desire to prove).\n\n**2. *Vyāpti* and *Upādhi*-Exclusion:** *Tarkasaṃgraha* initially characterizes *vyāpti* as invariant co-presence (*yatra yatra dhūmas tatra tatrāgnir iti sāhacarya-niyamaḥ*). To prevent vitiated generalizations, *Dīpikā* sharpens *vyāpti* formally as *hetu-samānādhikaraṇātyantābhāvāpratiyogi-sādhya-sāmānādhikaraṇyam*—co-existence of *hetu* with a *sādhya* that is not the counterpositive of any absolute absence residing in the locus of *hetu*, i.e., free of any **upādhi** (*sādhyavyāpakatve sati sādhanāvyāpakatvam*, such as *ārdrendhana-saṃyoga* [wet fuel] in the invalid inference of smoke from fire).\n\n**3. *Svārtha* vs. *Parārtha* and *Pañcāvayava*:** *Svārthānumāna* (inference for oneself) moves from repeated observation (*bhūyodarśana*) of smoke and fire in kitchens to seeing smoke on a hill, recalling *vyāpti*, forming *parāmarśa*, and grasping *anumiti*. *Parārthānumāna* (demonstration for another) articulates this process in the five-membered **pañcāvayava** syllogism: (1) **Pratijñā** (*parvato vahnimān* — thesis), (2) **Hetu** (*dhūmatvāt* — reason), (3) **Udāharaṇa** (*yo yo dhūmavān sa sa vahnimān, yathā mahānasaḥ* — universal *vyāpti* with confirming instance), (4) **Upanaya** (*tathā cāyam* — application expressing *parāmarśa*), and (5) **Nigamana** (*tasmāt tathā* — proven conclusion).\n\n**4. Three Types of *Liṅga* (*Hetu*):** Annaṃbhaṭa classifies valid marks into three forms: **(a) *Anvayavyatireki*** (supported by both positive *sapakṣa* kitchen and negative *vipakṣa* lake, e.g., smoke–fire); **(b) *Kevalānvayi*** (purely positive concomitance with no *vipakṣa*, e.g., *"The pot is nameable because it is knowable, like cloth"*); and **(c) *Kevalavyatireki*** (purely negative concomitance with no *sapakṣa* outside the *pakṣa*, e.g., *"Earth differs from the remaining elements because it has smell"*—whatever lacks difference from them lacks smell, like water). Together, *vyāpti*, *parāmarśa*, and *pañcāvayava* make Nyāya’s *anumāna* both psychologically realistic and formally rigorous.',
        simpleAnswerHi:
          'इस 10-नंबर के उत्तर में पहले *anumāna*, *anumiti* (*parāmarśa-janyaṃ jñānam*) और *parāmarśa* (*vyāpti-viśiṣṭa-pakṣadharmatā-jñāna*) की परिभाषा दें, फिर *Dīpikā* में *upādhi*-मुक्त *vyāpti* और *pakṣatā* के सुधार को समझाएँ। इसके बाद *svārtha* और *parārtha* अनुमान का फर्क बताकर *pañcāvayava* के पाँचों अंग (*pratijñā, hetu, udāharaṇa, upanaya, nigamana*) लिखें और खासकर जोड़ें कि चौथा अंग *upanaya* ही *parāmarśa* को दिखाता है। अंत में *liṅga* के तीनों प्रकार (*anvayavyatireki*, *kevalānvayi* [’घड़ा अभेद्य/अभिधेय है’], *kevalavyatireki* [’पृथ्वी अन्य से भिन्न है’]) मानक उदाहरणों सहित स्पष्ट करें।',
        examinerNote:
          'Highlight the structural link between *parāmarśa* and the 4th member *upanaya*, and check accurate Latin/IAST examples for *Kevalānvayi* (*ghaṭo ’bhidheyaḥ prameyatvāt*) and *Kevalavyatireki* (*pṛthivī itarebhyo bhidyate gandhavattvāt*).',
        sourceAnchor: 'Tarkasaṃgraha & Tarkasaṃgraha-dīpikā (Athalye & Bodas 1974, pp. 269–345; Bhattacharya 1994, pp. 269–335)',
      },
      {
        id: 'u2_w3',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Give a critical exposition of Annaṃbhaṭa’s five *hetvābhāsas* and his account of *śabda-pramāṇa* in *Tarkasaṃgraha* and *Tarkasaṃgraha-dīpikā*, highlighting how *Dīpikā* refines *sādhāraṇa/asādhāraṇa/vyāpyatvāsiddha* and supplements *śābdabodha* with *tātparya*.',
        questionHi:
          '*Tarkasaṃgraha* और *Dīpikā* में Annaṃbhaṭa के पाँचों *hetvābhāsas* और *śabda-pramāṇa* का आलोचनात्मक वर्णन कीजिए, और दिखाइए कि *Dīpikā* कैसे *sādhāraṇa/asādhāraṇa/vyāpyatvāsiddha* को निखारती है और *śābdabodha* में *tātparya* जोड़ती है।',
        keyTermsToInclude: [
          'Savyabhicāra',
          'Viruddha',
          'Satpratipakṣa',
          'Asiddha / Vyāpyatvāsiddha',
          'Bādhita',
          'Āptavākya / Śakti (Īśvarecchā)',
          'Ākāṅkṣā / Yogyatā / Sannidhi / Tātparya',
        ],
        answerOutline: [
          'Introduction: Why *hetvābhāsa* analysis and *śabda-pramāṇa* complete *Tarkasaṃgraha*’s epistemic system.',
          'Formal account of *hetvābhāsa* in *Dīpikā* (*anumiti-pratibandhaka*) and systematic exposition of all five fallacies with subtypes and canonical examples.',
          'Fine contrasts: *Kevalavyatireki* vs. *Asādhāraṇa*; *Viruddha* vs. *Satpratipakṣa* vs. *Bādhita*; *Upādhi* in *Vyāpyatvāsiddha*.',
          'Nyāya *śabda-pramāṇa*: *āptavākya*, *śakti* as *Īśvarecchā* (vs. *paribhāṣā*), and *ākāṅkṣā, yogyatā, sannidhi* plus *Dīpikā*’s *tātparya-jñāna* (*saindhava* example).',
          'Critical evaluation from Buddhist and Advaita perspectives.',
        ],
        modelAnswer:
          '**1. The Diagnostic Role of *Hetvābhāsa* in *Tarkasaṃgraha* & *Dīpikā*:** While valid *anumāna* rests on flawless *parāmarśa*, everyday and philosophical reasoning constantly fails through pseudo-reasons (**hetvābhāsas**—"what falsely appears like a sound *hetu*"). In *Tarkasaṃgraha-dīpikā*, Annaṃbhaṭa gives a razor-sharp functional definition: a *hetvābhāsa* is the object of a true cognition that obstructs *anumiti* (*anumiti-pratibandhaka-yathārtha-jñāna-viṣayatva*), or prevents the causal conditions of *parāmarśa/anumiti* from succeeding. Annaṃbhaṭa systematically classifies all inferential defects under **five exhaustive types**.\n\n**2. Systematic Taxonomy of the Five *Hetvābhāsas*:**\n- **(i) *Savyabhicāra* (Irregular / *Anaikāntika*):** A reason that strays beyond the probandum, divided into three subtypes: (a) **Sādhāraṇa** (too wide): *hetu* resides in *vipakṣa* (loci lacking *sādhya*), e.g., *"The hill has fire because it is knowable (*prameyatvāt*)"*—knowability also belongs to a lake (*vipakṣa*) lacking fire. (b) **Asādhāraṇa** (too narrow): *hetu* resides *only* in the *pakṣa* and in neither *sapakṣa* nor *vipakṣa*, e.g., *"Sound is eternal because of soundness (*śabdatvāt*)"*—soundness occurs in no other eternal entity (*ākāśa, ātman*) nor any non-eternal pot, leaving *vyāpti* wholly unconfirmed. (Note carefully: *Asādhāraṇa* must not be confused with valid *Kevalavyatireki* like earth’s smell, where *vyatireka-vyāpti* validly differentiates earth from all other substances!) (c) **Anupasaṃhārin** (non-exclusive): *pakṣa* embraces *everything*, leaving neither *sapakṣa* nor *vipakṣa* to verify *vyāpti*, e.g., *"All things are non-eternal because knowable."* \n- **(ii) *Viruddha* (Contradictory):** A reason invariably pervaded by the **absence** of the *sādhya* (*sādhyābhāva-vyāptaḥ*), proving the exact opposite of the thesis, e.g., *"Sound is eternal because it is produced (*kṛtakatvāt*)"*—everything produced is impermanent.\n- **(iii) *Satpratipakṣa* (Counterbalanced):** A reason whose thesis is offset by another equally cogent reason proving *sādhyābhāva*, e.g., *"Sound is eternal because audible like soundness"* countered by *"Sound is non-eternal because produced like a pot."*\n- **(iv) *Asiddha* (Unproved):** Divided into three subtypes: (a) **Āśrayāsiddha** (unreal locus): *"The sky-lotus is fragrant because it is a lotus"*—the subject (*gaganāravinda*) does not exist; (b) **Svarūpāsiddha** (reason absent from subject): *"Sound is a quality because it is visible (*cākṣuṣatvāt*)"*—sound lacks visibility; (c) **Vyāpyatvāsiddha** (vitiated concomitance): occurs when an *upādhi* (*sādhya-vyāpaka* yet *sādhana-avyāpaka*) undermines *vyāpti*, as in *"The hill has smoke because it has fire,"* where wet fuel (*ārdrendhana-saṃyoga*) invariably accompanies smoke without accompanying all fire (red-hot iron balls lack wet fuel and smoke).\n- **(v) *Bādhita* (Sublated / Stultified):** A reason whose probandum’s absence in the *pakṣa* is already conclusively established by a stronger *pramāṇa* (*pramāṇāntara*), e.g., *"Fire is cold because it is a substance"*—tactile perception directly establishes that fire is hot. Crucially, unlike *Viruddha* (where the *hetu* itself proves *sādhyābhāva*) or *Satpratipakṣa* (where a rival *hetu* opposes it), in *Bādhita* the *hetu* (*dravyatva*) is harmlessly neutral, yet a stronger *pramāṇa* overturns the *sādhya* outright.\n\n**3. *Śabda-Pramāṇa* in *Tarkasaṃgraha* and *Dīpikā*:** Having completed inference, Annaṃbhaṭa turns to the fourth *pramāṇa*: **Āptavākyaṃ śabdaḥ** ("Verbal testimony is the sentence of a trustworthy speaker"). An **āpta** is *yathārtha-vaktā*—a speaker who knows reality accurately and communicates without intent to deceive. A sentence (*vākya*) is a collection of meaningful words (*pada-samūhaḥ*), and a word (*pada*) possesses significative potency (**śakti**), defined explicitly in Nyāya as **Īśvarecchā**—divine convention decreeing *"From this word let this meaning be understood."* In *Dīpikā*, Annaṃbhaṭa clarifies that modern human coinages (like naming a child "Chaitra") operate through *paribhāṣā* (conventional stipulation) distinct from perennial divine *śakti*.\n\nFor a hearer to achieve coherent verbal comprehension (*vākyārtha-jñāna* / *śābdabodha*), the root text of *Tarkasaṃgraha* specifies **three structural conditions**: (1) **Ākāṅkṣā** (syntactic expectancy—absent in a disconnected list like *"cow, horse, man, elephant"*); (2) **Yogyatā** (semantic compatibility or absence of contradiction—absent in *"He sprinkles with fire"*, *vahninā siñcati*); and (3) **Sannidhi** (uninterrupted contiguity in utterance—broken if words are spaced hours apart). Crucially, Annaṃbhaṭa’s *Dīpikā* supplements these three with a fourth decisive condition: **Tātparya-jñāna** (knowledge of the speaker’s intended purport, *tat-pratītīcchayoccāritatvam*), proved via the famous ambiguous utterance **"Saindhavam ānaya"** ("Bring *saindhava*"). Because *saindhava* denotes both *salt* and *horse*, the hearer relies on *tātparya*—determined by whether the speaker is dining or riding—to grasp the intended meaning. Finally, Annaṃbhaṭa divides sentences into *Vaidika* (wholly authoritative because uttered by omniscient *Īśvara*) and *Laukika* (authoritative only when spoken by a reliable *āpta*).\n\n**4. Comparative Evaluation:** Dignāga’s Buddhist school (Unit 3) collapses *śabda* into *anumāna* and trims Nyāya’s *pañcāvayava* and *hetvābhāsa* machinery, while Dharmarāja’s Advaita Vedānta (Unit 4) rejects Nyāya’s *Īśvarecchā* theory of *śakti* and speaker-wish *tātparya* in order to uphold Vedic *apauruṣeyatva*. Yet Annaṃbhaṭa’s *Tarkasaṃgraha* and *Dīpikā* remain unmatched in clarity: their fivefold *hetvābhāsa* diagnostic and four-condition *śābdabodha* framework became the standard analytical toolkit across all rival Indian schools.',
        simpleAnswerHi:
          'इस 20-नंबर के उत्तर के पहले आधे हिस्से में *Dīpikā* की परिभाषा (*anumiti-pratibandhaka*) से शुरू करके पाँचों *hetvābhāsas* (*savyabhicāra* के तीनों भेद, *viruddha*, *satpratipakṣa*, *asiddha* के तीनों भेद व *upādhi*, और *bādhita*) के सटीक संस्कृत उदाहरण और बारीक अंतर (*kevalavyatireki* बनाम *asādhāraṇa*) लिखें। दूसरे हिस्से में *śabda-pramāṇa* (*āptavākya*), *śakti* को *Īśvarecchā* बनाम *paribhāṣā*, और *ākāṅkṣā, yogyatā, sannidhi* के साथ *Dīpikā* में *’saindhavam ānaya’* से जोड़े गए *tātparya-jñāna* को समझाएँ। अंत में बौद्धों के *apoha* और Advaita की *padārthāntara* *śakti* से इसका आलोचनात्मक मिलान करें।',
        examinerNote:
          'A 20-mark script must cover all 5 *hetvābhāsas* with exact subtypes and canonical Sanskrit examples, explain the *Dīpikā* refinement of *tātparya* (*saindhava*), and contrast *Īśvarecchā*/*āptavākya* with Advaita’s impersonal *śabda* doctrine.',
        sourceAnchor: 'Tarkasaṃgraha & Tarkasaṃgraha-dīpikā (Athalye & Bodas 1974, pp. 345–368; Bhattacharya 1994, pp. 330–354, 374–403)',
      },

      // --- UNIT 3 WRITTEN Q&As ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain Dignāga’s distinction between *svalakṣaṇa* and *sāmānyalakṣaṇa* in *Pramāṇasamuccaya* Ch. 1 and how it grounds strict *pramāṇa-vyavasthā*.',
        questionHi:
          '*Pramāṇasamuccaya* Ch. 1 में Dignāga द्वारा दिए गए *svalakṣaṇa* और *sāmānyalakṣaṇa* के अंतर को समझाइए और बताइए कि यह कैसे सख्त *pramāṇa-vyavasthā* की नींव रखता है।',
        keyTermsToInclude: [
          'Svalakṣaṇa',
          'Sāmānyalakṣaṇa',
          'Pramāṇa-vyavasthā',
          'Pramāṇa-dvaividhya',
          'Kalpanāpoḍha',
        ],
        answerOutline: [
          'Direct thesis: Two mutually exclusive objects (*prameya-dvaividhya*) determine strictly two *pramāṇas* (*pratyakṣa* and *anumāna*).',
          'Characterization of *svalakṣaṇa* (unique, momentary, ineffable, causally efficacious) vs. *sāmānyalakṣaṇa* (generalized, constructed, verbalizable).',
          'Why *śabda* and *upamāna* collapse into *anumāna* and why Nyāya’s *pramāṇa-samplava* is rejected.',
        ],
        modelAnswer:
          'In *Pramāṇasamuccaya* 1.2–1.3ab (Hattori pp. 24–25), Dignāga revolutionizes Indian epistemology by reducing the valid means of knowledge (*pramāṇas*) to **strictly two**: perception (*pratyakṣa*) and inference (*anumāna*). This epistemic reduction mirrors an exhaustive ontological duality of knowable objects (*prameya-dvaividhya*). The first object, **svalakṣaṇa** ("self-characterized particular"), is strictly unique, momentary, localized in space and time, ineffable by language, and causally efficacious; it can be apprehended **solely** by non-conceptual perception (*pratyakṣa* = *kalpanāpoḍham*). The second object, **sāmānyalakṣaṇa** ("generally characterized universal"), is an abstract, shared feature constructed across moments by conceptual thought and expressible in words; it is apprehended **solely** by inference (*anumāna*).\n\nBecause no object combines both natures, perception and inference operate within completely separate, non-overlapping spheres—a doctrine known as **pramāṇa-vyavasthā** ("strict domain allocation"). Consequently, Nyāya’s **pramāṇa-samplava** (the claim that *śabda*, *anumāna*, and *pratyakṣa* can converge on the *same* fire or cow) is rejected: verbal testimony (*śabda*) and comparison (*upamāna*) deal exclusively with general signs (*sāmānyalakṣaṇa*) and therefore collapse completely into *anumāna*, leaving perception forever wordless and thought forever indirect.',
        simpleAnswerHi:
          'इस 5-नंबर के उत्तर की शुरुआत इस मुख्य सिद्धांत से करें कि Dignāga दो तरह के *prameya* (*prameya-dvaividhya*) के आधार पर सिर्फ दो *pramāṇa* (*pratyakṣa* और *anumāna*) मानते हैं। दोनों का अंतर साफ लिखें: *svalakṣaṇa* बिल्कुल अनोखा, क्षणिक, शब्दों से परे और काम करने वाला (*arthakriyākāri*) वास्तविक तत्व है, जबकि *sāmānyalakṣaṇa* दिमाग़ से गढ़ी सामान्य अवधारणा है। अंत में समझाएँ कि चूँकि *śabda* और *upamāna* भी सामान्य चिह्नों से काम करते हैं, वे *anumāna* में ही समा जाते हैं, जिससे Nyāya का *pramāṇa-samplava* खारिज होकर सख्त *pramāṇa-vyavasthā* स्थापित होती है।',
        examinerNote:
          'Check clear articulation of *prameya-dvaividhya* → *pramāṇa-dvaividhya* and explicit contrast with Vātsyāyana’s *pramāṇa-samplava*.',
        sourceAnchor: 'Pramāṇasamuccaya 1.2–1.3ab & Svavṛtti (Hattori 1969, pp. 24–25)',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Elucidate Dignāga’s doctrine of *pratyakṣa* (*kalpanāpoḍham*), the fivefold *kalpanā*, the four kinds of perception, and his proof of *svasaṃvedana* and *pramāṇa–phala* identity in *Pramāṇasamuccaya* Ch. 1.',
        questionHi:
          '*Pramāṇasamuccaya* Ch. 1 में Dignāga के *pratyakṣa* सिद्धांत (*kalpanāpoḍham*), पाँच तरह की *kalpanā*, चार प्रकार के प्रत्यक्ष, तथा *svasaṃvedana* और *pramāṇa–phala* की एकता को स्पष्ट कीजिए।',
        keyTermsToInclude: [
          'Kalpanāpoḍham',
          'Fivefold Kalpanā',
          'Svasaṃvedana',
          'Dvyābhāsa',
          'Pramāṇa-phala / Sārūpya',
          'Abhrāntam (Dharmakīrti)',
        ],
        answerOutline: [
          'Definition *pratyakṣaṃ kalpanāpoḍham* (*PS* 1.3c), fivefold *kalpanā* (*nāma, jāti, guṇa, kriyā, dravya*), naming via *akṣa* (*asādhāraṇa-hetu*), and *pratyakṣābhāsa* / Dharmakīrti’s *abhrāntam*.',
          'Four kinds of *pratyakṣa*: *indriya, mānasa, svasaṃvedana, yogi-pratyakṣa*.',
          'Identity of *pramāṇa* and *pramāṇa-phala* (*savyāpāra-pratīti* via *viṣayākāra / sārūpya*).',
          'Dual-aspect (*dvyābhāsa*) cognition and the memory/non-regress proof of *svasaṃvedana* (*PS* 1.11–1.12).',
        ],
        modelAnswer:
          '**1. *Kalpanāpoḍham* and the Fivefold *Kalpanā* (*PS* 1.3–1.4, 1.7–1.8):** Dignāga defines perception succinctly in *Pramāṇasamuccaya* 1.3c: **pratyakṣaṃ kalpanāpoḍham**—"Perception is free from conceptual construction." *Kalpanā* means associating a raw datum with five linguistic-mental qualifiers: (1) proper name (*nāma*, e.g., *Ḍittha*), (2) universal (*jāti*, e.g., *go* / cow), (3) quality (*guṇa*, e.g., *śukla* / white), (4) action (*kriyā*, e.g., *pācaka* / cook), and (5) substance/possessor (*dravya*, e.g., *daṇḍin* / staff-bearer). Although cognition also depends on mind and object, sense perception is named *praty-akṣa* after the sense organ (*akṣa*) because it is the uncommon cause (*asādhāraṇa-hetu*), like "drum-sound." Illusions like mirages or double moons (*timira*) are relegated to *pratyakṣābhāsa* (pseudo-perception) in *PS* 1.7cd–8ab as mental *bhrānti*—note that Dignāga himself writes only *kalpanāpoḍham*, while Dharmakīrti later adds **abhrāntam** (*Nyāyabindu* 1.4) to guard against non-conceptual sensory defects.\n\n**2. Four Kinds of Non-Conceptual Perception (*PS* 1.4cd–1.7ab):** Dignāga distinguishes: (i) **Indriya-pratyakṣa** (external five-sense grasp of *svalakṣaṇas*), (ii) **Mānasa-pratyakṣa** (non-conceptual mental perception following immediately upon sense experience), (iii) **Svasaṃvedana** (reflexive self-awareness of desire, anger, pleasure, pain, and cognition itself, strictly *kalpanāpoḍha*), and (iv) **Yogi-pratyakṣa** (unmediated yogic insight freed from verbal scriptural concepts).\n\n**3. *Pramāṇa = Pramāṇa-phala* (*PS* 1.8cd–1.10):** Rejecting Nyāya’s separation of external instrument (*karaṇa*, like an axe) and cognitive result (*pramiti*), Dignāga argues that cognition arises bearing the object’s form (**viṣayākāra** / *sārūpya*), thereby *appearing as if possessing activity* (**savyāpāra-pratīti**). Thus, whether framed via object-resemblance (Sautrāntika) or self-awareness (Yogācāra), the cognitive instrument (*pramāṇa*) and the resulting ascertainment (*phala*) are identical.\n\n**4. Dual Aspect (*Dvyābhāsa*) and the Proof of *Svasaṃvedana* (*PS* 1.11–1.12):** Every cognition exhibits two aspects: object-appearance (*viṣayābhāsa*) and self-appearance (*svābhāsa*). Dignāga proves *svasaṃvedana* through a brilliant **memory argument**: later, we recall not merely "blue," but *"I saw blue"*—remembering the cognition itself alongside the object. Because memory arises exclusively from prior experience, the earlier cognition must have been experienced *at the moment it occurred*. If experiencing cognition *C1* required a *second* distinct cognition *C2* (as in Nyāya’s *anuvyavasāya*), *C2* would require *C3* ad infinitum (*anavasthā*), trapping consciousness endlessly and preventing transition to any new object. Hence cognition is self-illuminating (*svasaṃvedana*).',
        simpleAnswerHi:
          'इस 10-नंबर के उत्तर को चार सधे हुए बिंदुओं में लिखें: पहले *PS* 1.3c की परिभाषा *pratyakṣaṃ kalpanāpoḍham* और पाँचों *kalpanā* (*nāma—Ḍittha, jāti—go, guṇa—śukla, kriyā—pācaka, dravya—daṇḍin*) के उदाहरण दें, और स्पष्ट करें कि *abhrāntam* बाद में Dharmakīrti ने जोड़ा। दूसरे बिंदु में चारों प्रत्यक्ष (*indriya, mānasa, svasaṃvedana, yogi*) समझाएँ। तीसरे और चौथे बिंदु में दिखाएँ कि क्यों *pramāṇa* और *pramāṇa-phala* एक हैं (*viṣayākāra / sārūpya*), और याददाश्त व *anavasthā* से बचते हुए हर ज्ञान का दोहरा रूप (*dvyābhāsa*) और *svasaṃvedana* (*PS* 1.11–1.12) कैसे सिद्ध होता है।',
        examinerNote:
          'Reward precise distinction between Dignāga’s *PS* 1.3c (*kalpanāpoḍham* alone) and Dharmakīrti’s later *abhrāntam*, accurate listing of all 5 *kalpanās* with examples, and step-by-step reconstruction of the *PS* 1.11–12 memory regress proof.',
        sourceAnchor: 'Pramāṇasamuccaya 1.3–1.12 & Svavṛtti (Hattori 1969, pp. 25–30)',
      },
      {
        id: 'u3_w3',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically reconstruct Dignāga’s refutation of the Nyāya theory of perception (*NS* 1.1.4 and Vātsyāyana’s *Bhāṣya*) in *Pramāṇasamuccaya* Chapter 1, examining his attacks on *ātman*, *indriyārtha-sannikarṣa*, *avyapadeśya–vyavasāyātmaka*, and realist universals (*jāti*), together with Nyāya’s counter-defense.',
        questionHi:
          '*Pramāṇasamuccaya* Ch. 1 में Dignāga द्वारा Nyāya के प्रत्यक्ष सिद्धांत (*NS* 1.1.4 और Vātsyāyana के *Bhāṣya*) के खंडन का आलोचनात्मक पुनर्निर्माण कीजिए, जिसमें *ātman*, *indriyārtha-sannikarṣa*, *avyapadeśya–vyavasāyātmaka*, और यथार्थवादी *jāti* पर उनके हमले और Nyāya के जवाबी बचाव की समीक्षा शामिल हो।',
        keyTermsToInclude: [
          'Indriyārtha-sannikarṣa',
          'Aprāpyakāritva',
          'Ātman / Nirvikāra',
          'Manas vs. NS 1.1.12',
          'Avyapadeśya vs. Vyavasāyātmaka',
          'Jāti / Sāmānya as Kalpanā',
          'Uddyotakara / Vācaspati Miśra',
        ],
        answerOutline: [
          'Introduction: Why Dignāga targets Gautama and Vātsyāyana directly in Section 3 of *PS* Ch. 1 (Hattori pp. 36–41).',
          'Metaphysical critique of *ātman* and *ātma–manas* contact (permanence vs. causal change).',
          'Critique of *indriyārtha-sannikarṣa*: internal *manas* contradiction with *NS* 1.1.12 and visual *aprāpyakāritva* (mountains/distant objects).',
          'Logical critique of *avyapadeśya*, *avyabhicāri*, and *vyavasāyātmaka* (contradiction or redundancy).',
          'Critique of real universals (*jāti/sāmānya*) and whole substances (*avayavin*) as mental *kalpanā* rather than sensory percepts.',
          'Nyāya counter-defense (Uddyotakara & Vācaspati Miśra) and comparative evaluation.',
        ],
        modelAnswer:
          '**1. Strategic Stakes of Dignāga’s Nyāya Critique (*PS* Ch. 1, Sec. 3):** In *Pramāṇasamuccaya* Chapter 1 (Hattori pp. 36–41), after establishing his own theory of perception as strictly *kalpanāpoḍha* grasping only momentary *svalakṣaṇas*, Dignāga launches a targeted assault on Gautama’s *Nyāyasūtra* 1.1.4 and Vātsyāyana’s *Bhāṣya*. The stakes are existential for both traditions: if Nyāya’s definition (*indriyārtha-sannikarṣotpannaṃ jñānam avyapadeśyam avyabhicāri vyavasāyātmakam*) stands, then sense organs really touch permanent substances (*dravya*), inherent universals (*jāti*), and an eternal soul (*ātman*)—the very essentialism Buddhism exists to dismantle.\n\n**2. Attack on Eternal *Ātman* and *Ātma–Manas* Contact:** Vātsyāyana had explained under *NS* 1.1.4 that Gautama omitted *ātma–manas* and *manas–indriya* contacts from the sūtra only because they are "common causes" (*sādhāraṇa*), not because they aren’t required. Dignāga strikes straight at that premise: how can an **eternal, unchanging (*nitya, nirvikāra*) *ātman*** enter into productive contact with *manas* to give rise to cognition? If *ātman* undergoes any modification (*vikriyā*) upon contacting *manas*, it becomes changeable and therefore impermanent (*anitya*), destroying Nyāya’s soul-metaphysics! Conversely, if *ātman* remains utterly unchanged whether contacted or not, then *ātma–manas* contact achieves nothing and *ātman* cannot serve as the causal agent of cognition.\n\n**3. Attack on *Indriyārtha-Sannikarṣa* and the *Manas* Dilemma:** Dignāga next exposes a structural dilemma in Gautama’s *sannikarṣa* clause:\n- **(a) *Manas* and internal perception:** When challenged how *indriyārtha-sannikarṣa* covers direct perception of pleasure (*sukha*) and pain (*duḥkha*), Vātsyāyana replied that *manas* counts as an internal *indriya* via *tantrāntara-samācāra* (allied Vaiśeṣika usage), even though *NS* 1.1.12 enumerates only the five elemental senses (*ghrāṇa, rasana, cakṣus, tvak, śrotra*). Dignāga exposes the dilemma: either *NS* 1.1.4 fails to encompass internal perception (under-extension, *avyāpti*), or *NS* 1.1.12 is defective for omitting *manas*—and relying arbitrarily on another school’s *śāstra* undermines the consistency of Gautama’s own *sūtra*!\n- **(b) *Aprāpyakāritva* of sight and hearing:** Nyāya assumes every sense organ must physically contact its object (*prāpyakāritva*). Dignāga refutes this empirically: the eye perceives a distant **mountain** much larger than the physical pupil, and hears distant sounds or sees objects separated by empty space (*sāntara-grahaṇa*) without the eye traveling out to touch them! If sight and hearing are *aprāpyakāri* (operating without physical touch), then *indriyārtha-sannikarṣa* fails even for external perception.\n\n**4. Logical Tension Among *Avyapadeśyam*, *Avyabhicāri*, and *Vyavasāyātmakam*:** Turning to Gautama’s three epistemic qualifiers, Dignāga traps Nyāya in a razor-sharp fork. First, what does *avyapadeśyam* mean? If it truly means free from verbal and conceptual construction (*kalpanā*), then it flatly contradicts *vyavasāyātmakam*—because determinate perceptual judgment (*"This is a pot," "This is white," "This is a cow"*) necessarily involves conceptualizing universals, qualities, and names (*kalpanā*)! Conversely, if perception is genuinely non-conceptual, then neither perceptual illusion (*bhrama*, e.g., mistaking desert rays for water) nor conceptual doubt (*saṃśaya*, e.g., *"post or person?"*) can occur inside bare sensation—since error and doubt belong to mental superimposition (*manobhrānti / vikalpa*). Therefore, **avyabhicāri** and **vyavasāyātmakam** become logically redundant!\n\n**5. Critique of Realist Universals (*Jāti/Sāmānya*) and Substance-Wholes (*Avayavin*):** Underneath *Tarkasaṃgraha*’s *savikalpaka* and *saṃyukta-samavāya* lies Nyāya’s realism about universals (*jāti* like *gotva*) and composite wholes (*avayavin*). Dignāga argues that no sense organ ever perceives a timeless, indivisible universal residing simultaneously across scattered cows: how could one intact *gotva* inhabit *here* and *there* at once without splitting or leaving empty space between them? Nor can senses perceive a separate *avayavin* over and above its atomic sensory qualities (*rūpa, gandha*, etc.). Both *jāti* and *avayavin* are mental constructs (*sāmānyalakṣaṇa / kalpanā*) synthesized *after* the sensory flash of unique momentary *svalakṣaṇas*.\n\n**6. Nyāya’s Counter-Defense and Critical Assessment:** Later Nyāya thinkers—notably Uddyotakara (*Nyāyavārttika*) and Vācaspati Miśra (*Nyāyavārttikatātparyaṭīkā*)—reply forcefully. First, *ātman* does not alter its substance when cognizing; cognition is an adventitious quality (*guṇa*) produced extrinsically by *ātma–manas* conjunction (*saṃyoga*). Second, vision remains *prāpyakāri* because luminous ocular rays (*taijasa-raśmi*) shoot outward in an expanding cone to envelop distant mountains! Third, Vācaspati resolves the clash between *avyapadeśyam* and *vyavasāyātmakam* by treating them as *two successive phases*: *nirvikalpaka* (non-verbalized, pre-predicative contact) and *savikalpaka* (determinate judgment apprehending real universals already inhering in external particulars). Yet Dignāga’s critique remains philosophically decisive: he forces Nyāya to concede an unconceptualized sensory bedrock (*nirvikalpaka*) and forever draws the battle-line between Buddhist nominalism (*svalakṣaṇa*) and Nyāya realism (*sāmānya* + *sannikarṣa*).',
        simpleAnswerHi:
          'इस 20-नंबर के निबंध में Section 3 (Hattori pp. 36–41) के पाँचों तर्क क्रम से रखें: (1) नित्य *ātman* किसी संपर्क से बदल नहीं सकता, (2) *NS* 1.1.12 में *manas* को इंद्रिय न गिनने से Vātsyāyana का बचाव सूत्र से टकराता है, (3) आँख बिना शारीरिक छुए (*aprāpyakāritva*) पुतली से बड़े और दूर के पहाड़ देख लेती है, (4) *avyapadeśya* और *vyavasāyātmaka* में तार्किक टकराव है व *avyabhicāri* बेकार पड़ता है, और (5) *jāti* व *avayavin* इंद्रिय-ग्राह्य न होकर केवल *kalpanā* हैं। इसके बाद Uddyotakara व Vācaspati Miśra के Nyāya-जवाब (छह-प्रकार के *sannikarṣa*, तेज़-किरण सिद्धांत, *nirvikalpaka/savikalpaka* विभाजन) का मूल्यांकन कर संतुलित निष्कर्ष लिखें।',
        examinerNote:
          'This 20-mark essay must explicitly trace Dignāga’s five distinct arguments in *PS* Ch. 1 Sec. 3 (Hattori pp. 36–41)—*ātman*, *manas/NS 1.1.12*, *aprāpyakāritva*, *avyapadeśya–vyavasāyātmaka* dilemma, and universals—before evaluating Nyāya’s rejoinders.',
        sourceAnchor: 'Pramāṇasamuccaya Ch. 1, Section 3 (Hattori 1969, pp. 36–41); Nyāyasūtra 1.1.4 & 1.1.12',
      },

      // --- UNIT 4 WRITTEN Q&As ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain the four causal conditions of *śābdabodha* in *Vedānta Paribhāṣā* Chapter 4, highlighting how Dharmarāja’s Advaita definition of *tātparya* departs from Nyāya.',
        questionHi:
          '*Vedānta Paribhāṣā* Ch. 4 में *śābdabodha* के चार कारणों को स्पष्ट कीजिए और बताइए कि Dharmarāja द्वारा दी गई *tātparya* की Advaita परिभाषा Nyāya से कैसे अलग है।',
        keyTermsToInclude: [
          'Ākāṅkṣā',
          'Yogyatā',
          'Āsatti',
          'Tātparya',
          'Tat-pratīti-janana-yogyatva',
          'Padajanya',
        ],
        answerOutline: [
          'Objective Advaita definition of *Āgama-pramāṇa* (*abādhita-saṃsarga*, no *āpta* needed).',
          'Concise definitions of *ākāṅkṣā*, *yogyatā*, and *āsatti* (*padajanya* + *arthādhyāhāra*).',
          'Why Dharmarāja replaces Nyāya’s *vaktṛ-icchā* with *tat-pratīti-janana-yogyatva* for *tātparya*.',
        ],
        modelAnswer:
          'In *Vedānta Paribhāṣā* Chapter 4 (Mādhavānanda pp. 89–96), Dharmarāja Adhvarīndra defines valid verbal testimony (*Āgama*) objectively as a sentence whose purported relational meaning (*tātparya-viṣayībhūta-saṃsarga*) is unsublated by any other *pramāṇa*, deliberately omitting Nyāya’s personal *āptavākya* requirement. Generating verbal comprehension (*śābdabodha*) depends on four conditions: (1) **Ākāṅkṣā** (syntactic expectancy: the fitness of word-meanings to evoke mutual inquiry, *paraspara-jijñāsā-viṣayatva-yogyatva*, lacking in a bare noun-list); (2) **Yogyatā** (semantic fitness: non-contradiction of the intended relation, *saṃsargābādha*, absent in *"sprinkles with fire"*); (3) **Āsatti** (contiguity: uninterrupted presentation of word-meanings *generated by words* [*padajanya*], accommodating ellipsis via *arthādhyāhāra*); and (4) **Tātparya-jñāna** (knowledge of purport).\n\nCrucially, Dharmarāja rejects Nyāya’s definition of *tātparya* as "speaker’s desire" (*tat-pratītīcchayoccāritatvam*), because the authorless (*apauruṣeya*) Vedas—as well as mantras recited by rote or by a parrot—have no personal speaker wishing meaning! Instead, Dharmarāja defines *tātparya* objectively as **tat-pratīti-janana-yogyatva**: the sentence’s intrinsic fitness to produce cognition of a specific meaning, provided it is not uttered with contrary intent—allowing Vedic purport to be settled objectively via the six *tātparya-liṅgas*.',
        simpleAnswerHi:
          'इस 5-नंबर के उत्तर की शुरुआत इस बात से करें कि Dharmarāja *Āgama-pramāṇa* को *āptavākya* के बजाय किसी अन्य *pramāṇa* से न कटने वाले (*abādhita*) संबंध-ज्ञान से परिभाषित करते हैं। फिर *śābdabodha* के चारों कारणों—*ākāṅkṣā*, *yogyatā* (*abādha*), *āsatti* (*padajanya* उपस्थिति और *arthādhyāhāra* नहीं), और *tātparya-jñāna*—को संक्षेप में लिखें। अंत में प्रमुख अंतर स्पष्ट करें कि Nyāya *tātparya* को बोलने वाले की इच्छा (*vaktṛ-icchā*) मानता है, जबकि Dharmarāja वेदों के *apauruṣeyatva* की रक्षा के लिए इसे वाक्य की अपनी योग्यता (*tat-pratīti-janana-yogyatva*, बिना विरोधी इरादे के) बताते हैं।',
        examinerNote:
          'Reward precise inclusion of *padajanya* in *āsatti*, *abādha* in *yogyatā*, and the exact two-part Advaita redefinition of *tātparya* protecting *apauruṣeyatva*.',
        sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 89–96)',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Contrast *śakti* and *lakṣaṇā* in *Vedānta Paribhāṣā* Chapter 4, explaining why *tātparyānupapatti* triggers *lakṣaṇā* and how *jahad-ajahal-lakṣaṇā* unlocks the meaning of *Tat Tvam Asi*.',
        questionHi:
          '*Vedānta Paribhāṣā* Ch. 4 में *śakti* और *lakṣaṇā* की तुलना कीजिए, और स्पष्ट कीजिए कि *tātparyānupapatti* कैसे *lakṣaṇā* को जन्म देती है तथा *jahad-ajahal-lakṣaṇā* *’Tat Tvam Asi’* का अर्थ कैसे खोलती है।',
        keyTermsToInclude: [
          'Śakti (Padārthāntara)',
          'Jāti as Śakya',
          'Tātparyānupapatti',
          'Kākebhyo dadhi rakṣyatām',
          'Jahal / Ajahal / Jahad-ajahal-lakṣaṇā',
          'Tat Tvam Asi',
        ],
        answerOutline: [
          '*Śakti* in Advaita (*padārthāntara* resting in *jāti*, rejecting Nyāya’s *Īśvarecchā*).',
          'Trigger of *lakṣaṇā*: Dharmarāja’s refutation of *anvayānupapatti* via *"Kākebhyo dadhi rakṣyatām"* in favor of *tātparyānupapatti*.',
          'Threefold taxonomy: *jahal-lakṣaṇā* (*Gaṅgāyāṃ ghoṣaḥ*), *ajahal-lakṣaṇā* (*śoṇo dhāvati*), and *jahad-ajahal-lakṣaṇā* (*So ’yaṃ Devadattaḥ* and *Tat Tvam Asi*).',
          'Dharmarāja’s own subtle caveat regarding *viśeṣya*-denotation (*śakya-ekadeśa*) without *lakṣaṇā*.',
        ],
        modelAnswer:
          '**1. *Śakti* vs. *Lakṣaṇā*:** Dharmarāja divides verbal signification (*vṛtti*) into **śakti** (primary denotation) and **lakṣaṇā** (secondary implication). Against Nyāya’s claim that *śakti* is divine convention (*Īśvarecchā*), Advaita defines *śakti* as a distinct relational potency (*padārthāntara*), akin to fire’s burning power, resting primarily in the universal (**jāti**, e.g., *gotva*) rather than infinitely many individuals (*vyakti*, avoiding *gaurava*). **Lakṣaṇā** is a relation to that primary meaning (*śakya-saṃbandha*), resorted to when literal meaning cannot satisfy the sentence.\n\n**2. *Tātparyānupapatti* as the True Trigger:** Earlier logicians claimed *lakṣaṇā* arises from *anvayānupapatti* (literal syntactic incompatibility, as in *"a village on the Ganges"*). Dharmarāja refutes this with a decisive counterexample: **"Kākebhyo dadhi rakṣyatām"** ("Protect the curd from the crows"). Literally, protecting curd specifically from crows makes complete grammatical and physical sense (*anvaya* works!). Yet *ajahal-lakṣaṇā* expands *"crows"* to include dogs, cats, and all curd-eaters because otherwise the speaker’s **purport (*tātparya*)** of saving the curd fails. Hence **tātparyānupapatti**—not *anvayānupapatti*—is the universal trigger of *lakṣaṇā*.\n\n**3. Three Modes of *Lakṣaṇā* and *Tat Tvam Asi*:** Dharmarāja distinguishes *kevala-lakṣaṇā* (direct) and *lakṣita-lakṣaṇā* (indirect, like *dvirepha* → bee), and details three functional modes: **(a) *Jahal-lakṣaṇā*** totally abandons primary meaning, as in *"Gaṅgāyāṃ ghoṣaḥ"* (dropping flowing water to mean the bank). **(b) *Ajahal-lakṣaṇā*** retains primary meaning while adding a connected referent, as in *"śoṇo dhāvati"* ("the red [horse] runs") or *"kākebhyo dadhi rakṣyatām"*. **(c) *Jahad-ajahal-lakṣaṇā*** (*bhāga-tyāga*) discards incompatible qualifiers while retaining the identical core. In *"So ’yaṃ Devadattaḥ"* ("This is that Devadatta"), past and present spatio-temporal qualifiers are dropped to identify the single Devadatta. Identically, in **Tat Tvam Asi** ("That Thou Art"), *Tat* signifies Pure Consciousness qualified by *māyā* and omniscience (*Īśvara*), while *Tvam* signifies Pure Consciousness qualified by *antaḥkaraṇa* and finite sorrow (*jīva*). Dropping both contradictory limiting adjuncts (*upādhis*) reveals undivided non-dual Consciousness (*śuddha-caitanya / akhaṇḍārtha*). Subtlety: Dharmarāja adds that if *viśeṣya* (*śuddha-caitanya*) already forms part of primary denotation (*śakya-ekadeśa*), *Tat Tvam Asi* can even convey identity directly without *lakṣaṇā*, requiring *jahad-ajahal-lakṣaṇā* only when the qualified whole (*viśiṣṭa*) is taken as indivisible.',
        simpleAnswerHi:
          'इस 10-नंबर के उत्तर में पहले *śakti* को Advaita के हिसाब से शब्द में रहने वाली अलग शक्ति (*padārthāntara*, मुख्यतः *jāti* में—न कि Nyāya की *Īśvarecchā*) के रूप में समझाएँ। फिर *lakṣaṇā* की जड़ के रूप में *anvayānupapatti* का खंडन करते हुए *’Kākebhyo dadhi rakṣyatām’* का उदाहरण दें और साबित करें कि *tātparyānupapatti* ही असली कारण है। इसके बाद तीनों भेद—*jahal* (*Gaṅgāyāṃ ghoṣaḥ*), *ajahal* (*śoṇo dhāvati*), और *jahad-ajahal-lakṣaṇā* (*So ’yaṃ Devadattaḥ* तथा *Tat Tvam Asi* में विरोधी *upādhis* छोड़कर शुद्ध चैतन्य)—समझाकर Dharmarāja की यह बारीक टिप्पणी भी जोड़ें कि *viśeṣya* (*śakya-ekadeśa*) के आधार पर बिना *lakṣaṇā* के भी अखंड एकता मिल सकती है।',
        examinerNote:
          'Top answers cite *"Kākebhyo dadhi rakṣyatām"* explicitly to distinguish *tātparyānupapatti* from *anvayānupapatti*, align *"So ’yaṃ Devadattaḥ"* with *Tat Tvam Asi*, and note Dharmarāja’s own *viśeṣya* refinement.',
        sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 96–111)',
      },
      {
        id: 'u4_w3',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically examine Dharmarāja Adhvarīndra’s defense of *śabda-pramāṇa* and Vedic *apauruṣeyatva* in *Vedānta Paribhāṣā* Chapter 4, showing how Advaita refutes the Buddhist/Vaiśeṣika reduction of *śabda* to *anumāna* and carves a distinctive position between Nyāya and Pūrva Mīmāṃsā.',
        questionHi:
          '*Vedānta Paribhāṣā* Ch. 4 में Dharmarāja Adhvarīndra द्वारा *śabda-pramāṇa* और वेदों के *apauruṣeyatva* के बचाव की आलोचनात्मक जाँच कीजिए, और दिखाइए कि Advaita कैसे बौद्ध/वैशेषिक के *anumāna*-घटाव को खारिज कर Nyāya और Pūrva Mīmāṃsā के बीच अपना अलग रास्ता बनाता है।',
        keyTermsToInclude: [
          'Āgama-pramāṇa / Abādhitatva',
          'Irreducibility to Anumāna',
          'Apauruṣeyatva',
          'Sajātīyoccāraṇāpekṣa',
          'Vākyatvāt inference (Nyāya)',
          'Yathāpūrvam / Mahāpralaya',
          'Varṇa-anityatva',
        ],
        answerOutline: [
          'Introduction: Why Advaita Vedānta depends upon an autonomous, authorless (*apauruṣeya*) *śabda-pramāṇa* to reveal non-dual *Brahman*.',
          'Part I — Irreducibility of *śabda* to *anumāna*: refuting Vaiśeṣika and Buddhist inferentialist accounts of linguistic comprehension.',
          'Part II — Dharmarāja’s formal definition of *apauruṣeyatva* (*sajātīyoccāraṇāpekṣoccāraṇaviṣayatva* vs. *sajātīyoccāraṇānapekṣa*).',
          'Part III — Refutation of Nyāya’s *vākyatvāt* inference (*Īśvara* as free poet vs. *Īśvara* as *yathāpūrva* transmitter; *kartṛ-smaraṇābhāva*).',
          'Part IV — Advaita’s departure from Pūrva Mīmāṃsā (*mahāpralaya* and *anitya varṇas* vs. Mīmāṃsā’s eternal syllables and world without dissolution).',
          'Conclusion: Coherence of Advaita’s middle way in *Vedānta Paribhāṣā* Ch. 4.',
        ],
        modelAnswer:
          '**1. The Epistemic Burden of Advaita Vedānta:** For Advaita Vedānta, non-dual *Brahman* lacks color, sound, or parts—lying outside sensory *indriyārtha-sannikarṣa*—and cannot be deduced conclusively through worldly inferential marks (*liṅga-vyāpti*). Consequently, liberating non-dual truth (*Tat Tvam Asi*) relies uniquely on **śabda-pramāṇa** (*Āgama* / Upaniṣadic *śruti*). Yet this leaves Advaita vulnerable on two fronts: Buddhists and Vaiśeṣikas collapse *śabda* into *anumāna*, stripping scripture of independent authority; while Nyāya attributes the Vedas to a personal divine author (*pauruṣeya*), and Mīmāṃsā locks Vedic eternity into an eternalist universe denying cosmic dissolution (*mahāpralaya*). In Chapter 4 (*Āgama-pariccheda*) of the *Vedānta Paribhāṣā* (Mādhavānanda pp. 89–120), Dharmarāja Adhvarīndra answers every challenger systematically.\n\n**2. Refuting the Reduction of *Śabda* to *Anumāna*:** Vaiśeṣika (and Dignāga’s Buddhist tradition) argues that hearing words yields knowledge only inferentially: *"These words were uttered by an āpta speaker; reliable words imply their referent’s existence; therefore, X exists."* Dharmarāja dismantles this inferentialist reduction on phenomenological and logical grounds. First, *śābdabodha* requires no mediating knowledge of *vyāpti* or *parāmarśa* regarding a speaker’s psychological sincerity: the moment words fulfilling *ākāṅkṣā, yogyatā, āsatti,* and *tātparya* are heard, the listener apprehends the relational object-meaning (*saṃsarga*) *directly* from the words’ *śakti*/*lakṣaṇā*. Second, Dharmarāja defines valid *Āgama* objectively as any sentence whose intended *saṃsarga* is **unsublated by any other *pramāṇa*** (*mānāntareṇa abādhita*). Even in a sentence uttered by a parrot or printed without a visible speaker, if objective *tātparya* (*tat-pratīti-janana-yogyatva*) and *yogyatā* hold, verbal cognition arises immediately—proving *śabda* is an irreducible *pramāṇa*.\n\n**3. Dharmarāja’s Exact Definition of *Apauruṣeyatva*:** To keep Vedic *śruti* free from human or personal fallibility (*bhrama, pramāda, vipralipsā, karaṇāpāṭava*), Advaita defends **apauruṣeyatva** ("non-personal origin"). Dharmarāja formulates the criterion with surgical precision: a composition is **pauruṣeya** (personally authored) if its utterance is **independent of any prior utterance of the exact same sequential order (*sajātīyoccāraṇānapekṣoccāraṇaviṣayatvam*)**. When Kālidāsa composed *Raghuvaṃśa* or Vyāsa composed *Mahābhārata*, their original utterances sprang freely from creative composition without repeating an identical pre-existing text (and students reciting them later inherit that original *pauruṣeya* status). By contrast, a text is **apauruṣeya** if **every utterance of it depends upon a prior utterance of the exact same order (*sajātīyoccāraṇāpekṣoccāraṇaviṣayatvam*)**—it has *no* unpreceded first composer!\n\n**4. Critique of Nyāya’s *Vākyatvāt* Inference:** Nyāya challenges *apauruṣeyatva* with a standard inference: *"The Vedas are personally authored (pauruṣeya), because they are collections of sentences (vākyatvāt), like the Mahābhārata or Raghuvaṃśa,"* assigning authorship to omniscient *Īśvara*. Dharmarāja refutes Nyāya through three crisp countermoves: **(a) Absence of remembered composer (*kartṛ-smaraṇābhāva*):** Whereas human tradition faithfully preserves Vyāsa for the *Mahābhārata* and Kālidāsa for *Raghuvaṃśa*, zero historical memory records any original author of the Vedas—not even *Īśvara* as an inventor. **(b) Flawed *vyāpti* / Counterbalance:** Simply being a sentence (*vākyatva*) fails to prove free authorship unless the utterance is *sajātīyoccāraṇānapekṣa* (unpreceded by an identical sequence). **(c) *Yathāpūrva* Re-utterance vs. Authorship:** When Vedic texts say *"The Creator arranged the Vedas just as before (dhātā yathāpūrvam akalpayat)"* or *"The Vedas are like the breath (niḥśvasitam) of Brahman,"* *breath* indicates effortless, non-deliberate manifestation rather than literary invention, and *yathāpūrvam* proves *Īśvara* at creation merely **recalls and transmits** the identical beginningless Vedic sequence from the previous cosmic cycle—exactly as a teacher reciting the *Gītā* does not become the *Gītā*’s author!\n\n**5. Advaita’s Crucial Departure from Pūrva Mīmāṃsā:** Most strikingly, Dharmarāja refuses to simply copy Pūrva Mīmāṃsā’s doctrine of Vedic eternity. Pūrva Mīmāṃsā denies periodic cosmic dissolution (*mahāpralaya*), rejects an omniscient *Īśvara*, and insists that Sanskrit letters/phonemes (**varṇas**) are eternal, uncreated substances (*nitya*) merely made audible by vocal air. Dharmarāja rejects both pillars of Mīmāṃsā metaphysics: **(a)** Advaita accepts periodic **mahāpralaya** (total dissolution of the universe into unmanifest *māyā* between cosmic cycles), meaning human teacher–student chains cannot run unbroken forever without *Īśvara*’s cosmic memory bridging each *pralaya*; and **(b)** Advaita treats **varṇas (syllables/sounds) as impermanent (*anitya*)** qualities/products of *ākāśa* generated anew at each utterance (explaining recognition like *"This is that same letter ‘ga’"* via the universal *gatva*, not by claiming each phoneme is an eternal substance!).\n\n**6. Critical Synthesis:** Dharmarāja Adhvarīndra thus achieves a masterly equilibrium in *Vedānta Paribhāṣā* Chapter 4. By grounding *tātparya* objectively in textual fitness (*tat-pratīti-janana-yogyatva*), explaining *Tat Tvam Asi* via *tātparyānupapatti* and *jahad-ajahal-lakṣaṇā*, and defining *apauruṣeyatva* as *sajātīyoccāraṇāpekṣa* manifestation across *mahāpralaya*, Advaita preserves error-free *śruti* against Nyāya’s personalism without adopting Mīmāṃsā’s atheistic eternalism—completing the trajectory of *Pramāṇa Śāstra* from empirical observation to non-dual self-knowledge.',
        simpleAnswerHi:
          'इस 20-नंबर के निबंध में पहले बताएँ कि निर्गुण *Brahman* तक इंद्रिय और अनुमान की पहुँच न होने से Advaita के लिए स्वतंत्र *śabda-pramāṇa* क्यों जीवन-मरण का प्रश्न है। फिर (1) वैशेषिक और बौद्ध के शब्द को *anumāna* मानने का खंडन, (2) *apauruṣeyatva* की सटीक परिभाषा (*sajātīyoccāraṇāpekṣoccāraṇaviṣayatva*), (3) Nyāya के *vākyatvāt* अनुमान का खंडन और *mahāpralaya* के बाद *Īśvara* को रचयिता के बजाय *yathāpūrvam* transmitter दिखाना, और (4) Mīmāṃsā से अंतर (*mahāpralaya* और *anitya varṇas* स्वीकार करना) स्पष्ट करें। यह त्रिकोणीय तुलना (Advaita बनाम Nyāya बनाम Mīmāṃsā) पूरे 20-मार्क्स उत्तर की जान होगी।',
        examinerNote:
          'Top-band 20-mark essays nail the exact three-cornered comparison: **Advaita** (*apauruṣeya* + *Īśvara yathāpūrvam* + *mahāpralaya* + *anitya varṇa*) vs. **Nyāya** (*pauruṣeya* by *Īśvara* via *vākyatvāt*) vs. **Mīmāṃsā** (*apauruṣeya* + no *Īśvara* + no *mahāpralaya* + *nitya varṇa*), alongside refuting *śabda* = *anumāna*.',
        sourceAnchor: 'Vedānta Paribhāṣā Ch. 4 (Mādhavānanda 1942, pp. 89–120)',
      },
    ],
  },
};

export default suite;
