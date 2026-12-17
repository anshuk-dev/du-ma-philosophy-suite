import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_dse_3',
  code: 'DSE 3',
  semester: 1,
  title: 'Philosophy of Mind (Indian)',
  guideWords: 'MANAS — CITTA — VIDYĀ',
  orientation: {
    simpleOverview:
      'When you focus on a book, worry about tomorrow, or drop into deep dreamless sleep, who is doing the noticing—and what is the difference between your busy thinking mind and quiet awareness itself? Philosophy of Mind (Indian) explores how Indian traditions map our inner world. First, we distinguish pure consciousness (Cit) from the restless inner organ (Manas), examining psychological functions and Nyāya proofs of an atomic mind. Next, we compare Yoga-Vāsiṣṭha’s bold claim that mind creates our experienced world with Vedānta and Buddhist models of mental states. Then we tackle fierce debates over whether an enduring self (Ātman) owns your thoughts. Finally, we explore practical methods—from Upaniṣadic meditation and Ayurveda to music and Tantra.',
    simpleOverviewHi:
      'जब आप किसी किताब पर ध्यान लगाते हैं, कल की चिंता करते हैं या बिना सपनों वाली गहरी नींद में सो जाते हैं, तो इन सब बदलावों को देखने वाला कौन है—और भागदौड़ करते हुए मन व शांत चेतना में क्या फर्क है? **Philosophy of Mind (Indian)** हमारी भीतरी दुनिया के नक्शे को खोलती है। इस course की चार units में हम पहले शुद्ध चेतना (**Cit**) और भीतरी उपकरण (**Manas**) का फर्क समझते हैं, फिर **Yoga-Vāsiṣṭha**, **Vedānta** और **Buddhist** दर्शन में मन की बनावट देखते हैं। तीसरी unit में आत्मा (**Ātman**) बनाम क्षणिक मन की तीखी बहस आती है, और अंत में हम ध्यान, आयुर्वेद, संगीत (**Nāda-Brahman**) और तंत्र से मन को शांत करने के व्यावहारिक तरीके सीखते हैं।',
    whatIsIt:
      'Philosophy of Mind (Indian)—DU M.A. Elective DSE 3—investigates how classical and contemplative Indian traditions understand **consciousness (*Cit / Saṃvit*), the inner mental instrument (*Manas / Antaḥkaraṇa*), subjective agency (*Ātman vs. Anātman*), mental illness, and contemplative transformation**. Unlike modern Western models that routinely conflate *mind* with *pure consciousness*, Indian thinkers draw a surgical line between **incorporeal yet insentient mental instruments (*manas/buddhi*)** and **luminous witnessing Awareness (*Ātman / Cit*)**—ranging from Nyāya atomic realism and Buddhist stream-of-cognitions (*citta*) to Advaita *vṛtti*-knowledge, *Yoga-Vāsiṣṭha* idealism, Ayurveda, music (*Saṅgīta*), and *Vijñāna Bhairava Tantra*.',
    whyItMatters:
      'Studying DSE 3 transforms how students read *both* cognitive science and soteriology. In an era haunted by the Western "Hard Problem" (*how dead neurons spark subjectivity*), classical Indian traditions ask sharper structural questions: Can atomic *manas* explain attention’s bottleneck (*why we don’t perceive 5 senses simultaneously*, Nyāya)? Can memory and moral accountability survive without an eternal Soul (*Udayana vs. Vasubandhu*)? How do sensory *antahkaraṇa-vṛttis* bridge physical objects and timeless Awareness (*Vedāntaparibhāṣā*)? And can breath, trauma, music, and *tridoṣa* balance heal the embodied mind directly (*Caraka, Vijñāna Bhairava*)?',
    unitArc:
      '**Unit 1** establishes the baseline architecture of **Indian Psychology** from the **Vedas and Upaniṣads** (*Māṇḍūkya’s* four states, *Kaṭha’s* chariot, *Taittirīya’s* five sheaths) through **B. Kuppuswami’s (1990)** sensory–cognitive–emotional synthesis and **Kisor Kumar Chakrabarti’s (2001, Ch. 5)** study of **Nyāya’s atomic *manas*** (proving *manas* is an internal physical/substance-organ via non-simultaneity of cognitions). **Unit 2** tracks three diverse **models of mind**: **Yoga-Vāsiṣṭha** (*mano-mātra*: world-illusion projected by *saṅkalpa* and cured by dismantling *manas*), **Dharmarāja Adhvarin’s *Vedāntaparibhāṣā*** (*Ch. I*: outgoing *antaḥkaraṇa-vṛtti* uniting *pramātṛ–pramāṇa–viṣaya caitanya*), and **Thupten Jinpa’s (2020, Ch. 1)** presentation of Indian Buddhist **mind (*citta*)** as sheer non-substantial luminosity and knowing (**51 *caittas***). **Unit 3** stages the fierce classical **Self vs. No-Self debate**: **Udayana’s *Ātmatattvaviveka*** + **Chakrabarti’s Appendix (2001)** defending an enduring **Ātman** (*memory, recognition `pratyabhijñā`, apperception `anuvyavasāya`*) against Buddhist **momentariness & Pudgalavāda/Abhidharma critiques**, paired with **B. L. Atreya’s** analysis of **Yoga-Vāsiṣṭha’s dissolution of ego-mind**. **Unit 4** spans practical and embodied **Methods of Mind Transformation**: **Atharvavedic *Yajña-vidyā***, **Muṇḍakopaniṣad (*parā/aparā Brahman-vidyā*)**, **Pañcadaśī Ch. 1** (*witness persisting unbroken across states*), **Ayurveda (*Caraka/Suśruta* on *sattva-rajas-tamas* mental *doṣas*)**, **Saṅgīta Ratnākara (*nāda* acoustics)**, and **Vijñāna Bhairava Tantra** (*112 awareness dhāraṇās*).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Fundamental Indian Vocabulary & Antaḥkaraṇa Map',
        competency:
          'Separate *manas* (material/subtle instrument of attention & inner sense) from pure *Cit / Ātman*, identify the 4 Upaniṣadic states (*Jāgarita, Svapna, Suṣupti, Turīya*), and list primary *pramāṇas/caittas*.',
        diagnosticCheck:
          'Can you explain the *Kaṭha Upaniṣad* chariot metaphor (*Ātman = rider, Buddhi = charioteer, Manas = reins, Indriyas = horses*) and state *why* Indian psychology refuses to call *manas* "immortal pure Soul"?',
      },
      {
        tier: 'Intermediate',
        focus: 'School Mechanisms (*Nyāya, Advaita, Yoga-Vāsiṣṭha, Buddhism*)',
        competency:
          'Explain Nyāya’s inference for atomic *manas* (`non-simultaneous cognitions`), Advaita’s outgoing *antaḥkaraṇa-vṛtti* (*Ch. I Vedāntaparibhāṣā*), Buddhist primary *citta* vs. secondary *caittas* (*Jinpa 2020*), and Ayurvedic *sattva–rajas–tamas* mental equilibrium.',
        diagnosticCheck:
          'Can you describe *how* water filling a field-trench mirrors Advaita’s *vṛtti* grasping a jar, and define Buddhism’s two criteria of mind (**mere luminosity & knowing**)?',
      },
      {
        tier: 'Advanced',
        focus: 'Cross-Tradition Polemics: Udayana vs. Buddhists & Witness Proofs',
        competency:
          'Reconstruct **Udayana’s *Ātmatattvaviveka*** argument from **recognition (*pratyabhijñā*) and synthesis (*pratisandhāna*)** against Buddhist **Kṣaṇikavāda**, Nyāya’s **anuvyavasāya** vs. Buddhist/Advaita **svaprakāśa**, and *Yoga-Vāsiṣṭha*’s **"manonāśa"** (*annihilation of conceptualizing mind*).',
        diagnosticCheck:
          'Can you demonstrate why Udayana claims memory (*"I saw yesterday what I touch today"*) breaks momentary cognitive streams (*santāna*)?',
      },
      {
        tier: 'Expert',
        focus: 'Textual & Methodological Mastery Across Six Domains',
        competency:
          'Master exact canonical citations: *Muṇḍaka* `I.2.12` (*parīkṣya lokān*) & `II.1.1–4`, *Pañcadaśī* Ch. 1 **Saṃvit** proof across dreamless sleep, why Dharmarāja insists *manas is NOT an external indriya*, Vasubandhu’s critique of *Pudgala*, and *Vijñāna Bhairava* Ch. 1–3 (*gap between breaths*).',
        diagnosticCheck:
          'Can you spot why *Vedāntaparibhāṣā* Ch. I refuses Nyāya’s claim that *manas* is an **indriya** (`how then does internal pleasure get perceived directly?`) and distinguish *Tantra’s* embrace of emotion from sterile suppression?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: INTRODUCTION TO INDIAN APPROACHES TO MIND (MANAS)
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Introduction to Indian Approaches to Mind (Manas)',
      whatThisUnitCovers:
        'This unit introduces the foundational landscape of Indian psychology and metaphysics of mind: moving from **Vedic and Upaniṣadic** frameworks of consciousness (*Māṇḍūkya, Taittirīya, Kaṭha*), through **B. Kuppuswami’s (1990)** synthesis of the **functions of *antaḥkaraṇa*, cognition, emotion (*bhāva*), and conation (*pravṛtti*)**, to **Kisor Kumar Chakrabarti’s (2001, Ch. 5)** technical reconstruction of **Nyāya’s dualist conception of *manas*** as an eternal, atomic internal substance-organ.',
      simpleIntro:
        'Think of your five senses like five cameras pointed outward, while a central switchboard decides which feed to watch right now—that switchboard is close to what classical Indian thinkers call Manas (the inner mental instrument), distinct from sheer aware presence (Cit). Why can’t you fully listen to two conversations at the exact same instant? Nyāya philosophers argue this proves manas is tiny (atomic) and moves rapidly one sensation at a time! In this unit, we trace early Vedic and Upaniṣadic ideas of mind alongside B. Kuppuswami’s survey of mental powers and Kisor Kumar Chakrabarti’s reconstruction of Nyāya dualism.',
      simpleIntroHi:
        'अपनी पाँच इंद्रियों को बाहर की तरफ लगे पाँच कैमरों की तरह सोचिए, और अंदर बैठे उस मुख्य स्विचबोर्ड को **Manas** मानिए जो तय करता है कि अभी कौन सी स्क्रीन देखनी है—जबकि उस स्क्रीन को देखने वाली असली रोशनी शुद्ध चेतना (**Cit**) है। आखिर हम एक ही पल में पूरी तरह दो अलग बातों पर एक साथ ध्यान क्यों नहीं दे पाते? **Nyāya** दार्शनिक कहते हैं यह साबित करता है कि **manas** बहुत छोटा (**atomic**) है और बिजली की तेजी से एक-एक इंद्रिय के पास जाता है! इस unit में **Kuppuswami** और **Chakrabarti** के साथ हम भारतीय मन के इसी ढांचे को समझते हैं।',
      readingGuides: [
        {
          citation: 'B. Kuppuswami (1990) — Elements of Ancient Indian Psychology (All Chapters)',
          simpleTakeaway:
            'Kuppuswami gathers insights scattered across Vedic, Upaniṣadic, Yoga, and Sāṃkhya texts into a clear guide to ancient Indian psychology. He shows Indian thinkers never treated the mind as a vague black box: they carefully analyzed how sensing, feeling, memory, attention, dreams, and willpower work together—and how undisciplined habits cloud judgment.',
          deepInsight:
            'Kuppuswami synthesizes the classical antaḥkaraṇa architecture (manas, buddhi, ahaṃkāra) and triguṇa psychology (sattva, rajas, tamas) across orthodox darśanas, highlighting how cognitive, affective, and conative processes are functionally differentiated yet integrated in empirical subjectivity without collapsing pure consciousness (puruṣa / cit) into mental modifications (vṛtti).',
          simpleTakeawayHi:
            'Kuppuswami वेदों, उपनिषदों, योग और सांख्य में बिखरे विचारों को जोड़कर प्राचीन भारतीय मनोविज्ञान की एक साफ तस्वीर बनाते हैं। वे दिखाते हैं कि भारतीय चिंतकों ने मन को कोई धुंधली पहेली नहीं छोड़ा: उन्होंने बारीकी से विश्लेषण किया कि संवेदन, भावनाएं, याददाश्त, ध्यान, सपने और इच्छाशक्ति मिलकर कैसे काम करते हैं—और बिना सधे आदतें कैसे बुद्धि को ढक लेती हैं।',
          deepInsightHi:
            'Kuppuswami रूढ़िवादी **darśanas** में **antaḥkaraṇa** (**manas, buddhi, ahaṃkāra**) और **triguṇa** (**sattva, rajas, tamas**) मनोविज्ञान का समेकन करते हैं। वे उजागर करते हैं कि कैसे ज्ञानात्मक, भावात्मक और क्रियात्मक प्रक्रियाएं आपस में जुड़कर काम करती हैं, बिना शुद्ध चेतना (**puruṣa / cit**) को मन की बदलती वृत्तियों (**vṛtti**) में मिलाए।',
        },
        {
          citation: 'Kisor Kumar Chakrabarti (2001) — Classical Indian Philosophy of Mind: The Nyāya Dualist Tradition (Ch. 5)',
          simpleTakeaway:
            'Why do you miss a tap on your shoulder when you are completely absorbed in a movie? Nyāya thinkers point out that even when eyes and ears are wide open, experiences happen in a single-file line, not all in a blur. Chakrabarti walks through their rigorous proof that the mind (manas) must be an indivisible, fast-moving atom connecting soul and senses.',
          deepInsight:
            'Chapter 5 reconstructs the Nyāya-Vaiśeṣika anumāna (inference) for the existence and atomic dimension (aṇutva) of manas from the non-simultaneity of cognitions (yugapaj-jñānānutpatti). Chakrabarti situates Nyāya substance-dualism against both Cartesian interactionism and physicalism, showing how an unconscious material manas mediates between an all-pervading ātman and sensory organs.',
          simpleTakeawayHi:
            'जब आप किसी फिल्म में पूरी तरह खोए होते हैं, तो कंधे पर थपथपी भी क्यों महसूस नहीं होती? **Nyāya** विचारक बताते हैं कि आंख-कान खुले रहने पर भी हमारे अनुभव एक-एक करके कतार में आते हैं, सब एक साथ घालमेल होकर नहीं। Chakrabarti उनके इस सटीक तर्क को समझाते हैं कि **manas** एक अविभाज्य, तेज रफ्तार अणु जैसा उपकरण है जो आत्मा को इंद्रियों से जोड़ता है।',
          deepInsightHi:
            'Chapter 5 ज्ञान के एक साथ न होने (**yugapaj-jñānānutpatti**) से **manas** के अस्तित्व और उसके **aṇutva** (atomic size) के लिए **Nyāya-Vaiśeṣika anumāna** को सामने रखता है। Chakrabarti Nyāya के **substance-dualism** की तुलना Cartesian interactionism और physicalism दोनों से करते हैं, दिखाते हुए कि अचेतन भौतिक **manas** सर्वव्यापी **ātman** और इंद्रियों के बीच कड़ी का काम करता है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'From Vedas to Upaniṣads: Consciousness (Cit) vs. Subtle Mind (Manas)',
          tier: 'Basic',
          simpleBasicsHi:
            'भारतीय चिंतन और आधुनिक Western दर्शन में सबसे बड़ा फर्क यह है कि भारतीय परंपरा **Manas** (सोचने-महसूस करने का यंत्र) और **Cit / Ātman** (शुद्ध साक्षी चेतना) को कभी आपस में नहीं मिलाती। जैसे एक सिनेमा प्रोजेक्टर की सफेद रोशनी (`Cit`) लगातार बदलती हुई कांच की स्लाइड्स (`Manas` के विचार, सपने, चिंताएं) को चमकाती है—स्लाइडें बदलती और टूटती रहती हैं, लेकिन रोशनी हमेशा एक जैसी बनी रहती है।',
          simpleDeepHi:
            'ऋग्वेद के **Śivasankalpa Sūkta** और मुख्य उपनिषदों में **manas** को तेज चलने वाला लेकिन एक सूक्ष्म भौतिक/प्राकृतिक उपकरण (**jaḍa** और रथ की लगाम जैसा) माना गया है, जिसे जीवन-ऊर्जा और भोजन सहारा देते हैं। वहीं **Ātman / Cit** जागने, सपने देखने और गहरी नींद—तीनों बदलती अवस्थाओं के पीछे का न बदलने वाला साक्षी प्रकाश है।',
          layer1_whatIsIt:
            'The first monumental insight separating Indian philosophy of mind from modern Western thought (`Descartes onward`) is a **sharp structural distinction between *Manas* (Mind) and *Cit / Ātman* (Pure Consciousness)**. Across the **Vedas and Principal Upaniṣads**, *manas* is treated as a **subtle, dynamic, material/psychological instrument** (*like the steering reins of a chariot, Kaṭha Upaniṣad 1.3.3–4*)—never the unchanging Light of Consciousness itself (**Ātman/Brahman**), which witnesses waking, dream, and deep sleep effortlessly (**Māṇḍūkya Upaniṣad**).',
          layer2_whyItMattersAndAnalogy:
            'Imagine a **cinema projector beam** shining continuously onto changing painted glass slides (`waking thoughts, anxious dreams, blank deep sleep`). Modern Western philosophy often mixes up the *painted slide* (*changing thoughts, memories, worries*) with the *light beam itself*—so when thoughts pause, Descartes panics that `"I"` ceased existing! Indian Upaniṣadic psychology separates them crisply: **Manas / Antaḥkaraṇa** is the flickering inner cinema-slide/control-board (`made of subtle elemental matter/prakṛti`), whereas **Pure Witnessing Consciousness (`Cit / Ātman`)** is the **projecting Light** illuminating every passing emotion without getting burned or stained by them!',
          layer3_deepMechanism:
            'Trace the evolutionary Upaniṣadic architecture (*Kuppuswami 1990* & Unit 1 Syllabus):\n**(1) Vedic Antecedents (`Śivasankalpa Sūkta` / `Nāsadīya`):** Early hymns salute **manas** as swift, luminous, all-sensing inner steering power (`Yajurveda 34`: *"may that my mind be of auspicious resolve — śiva-saṅkalpa"*), while *Ṛgveda 10.129* probes cosmic *kāma* (primal desire/mind’s seed) before duality.\n**(2) The *Kaṭha Upaniṣad* Chariot Model (`1.3.3–4`):** Hierarchically distinguishes **(i) *Ātman* (silent Chariot-Rider)**, **(ii) *Śarīra* (physical Chariot)**, **(iii) *Buddhi* (discriminative Intellect-Charioteer)**, **(iv) *Manas* (reins unifying impulses)**, **(v) *Indriyas* (wild sense-horses)**, and **(vi) *Viṣayas* (roadways/objects)**.\n**(3) *Taittirīya* Pañcakośa & *Māṇḍūkya* Catuṣpāda:** Maps layered embodiment from outer *Annamaya* (food) and *Prāṇamaya* (vital breath) through **Manomaya** (conceptual–emotional mind) and *Vijñānamaya* (intellect) into *Ānandamaya*—while **Māṇḍūkya Upaniṣad** demonstrates Pure Witness (*Turīya*, "The Fourth") stays unchangingly present across **Jāgarita** (*waking external experience*), **Svapna** (*mental dream projections*), and **Suṣupti** (*undifferentiated peaceful dreamless sleep*).',
          layer4_dialecticalObjections:
            '**Cārvāka Materialists** (`lokāyata`) and **Early Buddhists (`Anātmavāda`, Unit 3)** fiercely attack splitting *"Witnessing Ātman"* above embodied mental faculties: look closely inside sleep or daily reflection—if you strip away every perception (`eye`), thought (`manas`), and pleasant feeling (`sukha`), **what actual evidence proves an extra hidden "Chariot-Rider (`Ātman`)" sits behind the scenes?!** Vedāntins answer via *Suṣupti* recollection (*"I slept peacefully knowing nothing"*—proving non-stop witnessing even when *manas* rested dormant!).',
          layer5_expertFrontierAndTrap:
            'Number-One DSE 3 Foundational Guard: **NEVER translate Indian *Manas* blindly as Western Cartesian "Conscious Soul"!** In almost all orthodox Hindu systems (`Nyāya, Vaiśeṣika, Sāṃkhya, Advaita`), **Manas itself is *jaḍa* (non-conscious / material or elemental-sāttvic instrument)**! It *borrows* luminosity either as an accessory of the eternal **Ātman** (`Nyāya`) or via reflection of **Cit / Puruṣa** (`Sāṃkhya–Advaita`).',
          primarySource: 'B. Kuppuswami, Elements of Ancient Indian Psychology (1990); Upaniṣadic Core (Kaṭha / Māṇḍūkya / Taittirīya)',
          recallAnchor: 'Western **"Mind"** blurs *thought-tool* with *Awareness*; Indian thought separates **Manas (*jaḍa* reins/instrument)** from **Cit/Ātman (Witnessing Light across 4 states)**.',
        },
        {
          id: 'u1_c2',
          name: 'Kuppuswami (1990): Functions of Mind — Cognition, Emotion & Action',
          tier: 'Intermediate',
          simpleBasicsHi:
            'B. Kuppuswami (1990) दिखाते हैं कि भारतीय मनोविज्ञान मन को तीन हिस्सों में जोड़कर देखता है: जानना (**Jñāna**), महसूस करना (**Bhāva / Sukha-Duḥkha**), और इच्छा व कोशिश से काम करना (**Icchā–Prayatna–Kriyā**)। जैसे सड़क किनारे गरम समोसे की खुशबू आते ही पहले ज्ञान पहचानता है, तुरंत मन में पसंद (**rāga**) या परहेज (**dveṣa**) जागता है, और फिर हाथ बढ़ाने की कोशिश शुरू होती है।',
          simpleDeepHi:
            'इस ढांचे में पाँच **Jñānendriyas** और पाँच **Karmendriyas** के पीछे चार हिस्सों वाला **Antaḥkaraṇa** (Sāṃkhya–Vedānta में **manas, buddhi, ahaṃkāra, citta**) काम करता है—जबकि **Nyāya** केवल एक **atomic manas** से काम चलाता है। पूरे मानसिक जीवन पर **Sattva, Rajas** और **Tamas** के **triguṇa** संतुलन का सीधा असर पड़ता है।',
          layer1_whatIsIt:
            'Drawing on B. Kuppuswami’s comprehensive survey (*Elements of Ancient Indian Psychology*, 1990), Indian psychology treats mind *not* as a sterile abstract calculator, but as a dynamic **triadic psychological apparatus integrating Cognition (*Jñāna*), Emotion/Feeling (*Bhāva / Sukha-Duḥkha*), and Volitional Action (*Icchā–Prayatna–Kriyā*)**, organizing five **jñānendriyas** (sense-gateways), five **karmendriyas** (action-faculties), and the fourfold **antaḥkaraṇa** (*inner organ*).',
          layer2_whyItMattersAndAnalogy:
            'Watch how a real person responds to smelling hot street-side samosas: first **cognition** notices golden shape and spicy fragrance (**jñāna**); instantly **affect/valuation** sparks delight (`rāga`) or dietary dread (`dveṣa`); and **desire–effort** moves hand and mouth (**karmendriyas / pravṛtti**) to eat—or turn away! Notice Western Enlightenment models often isolate cold logic from messy "passions"; Indian treatises like *Nyāyabhāṣya* and Sāṃkhya–Yoga unify **knowing (`jñāna`) → feeling/desiring (`icchā/dveṣa`) → striving (`prayatna`)** into one continuous **cognitive–affective–conative loop** (`also applied directly in emotional regulation / yoga-therapies`!).',
          layer3_deepMechanism:
            'Break down Kuppuswami’s systematic taxonomy of Indian mental functions:\n**(1) Ten Outer Instruments + Fourfold Inner *Antaḥkaraṇa* (`Sāṃkhya–Vedānta` framework):** Five *Jñānendriyas* (*sight, sound, smell, taste, touch*) + Five *Karmendriyas* (*speech, grasping, locomotion, excretion, generation*) supervised centrally by the **Antaḥkaraṇa** (differentiated functionally into **(i) *Manas*** [*oscillating selection, saṅkalpa–vikalpa*], **(ii) *Buddhi*** [*ascertainment/decision, adhyavasāya*], **(iii) *Ahaṅkāra*** [*egoic I-appropriation*], and **(iv) *Citta*** [*memory-storehouse & attentional focus*]).\n**(2) Classical Cognitive Cycle (`Jñāna → Icchā → Yatna` in Nyāya–Vaiśeṣika):** Every purposeful action follows an exact causal chain inside *Ātman*: knowing something beneficial (**jñāna**) triggers desire (**icchā**) or aversion (**dveṣa**), generating internal effort (**prayatna**), driving bodily speech and limbs.\n**(3) Emotion (*Bhāva / Kleśa*) & Practical Application:** Unchecked reactive identification breeds emotional turbulence (*kāma, krodha, lobha, moha* and Patañjali’s five **kleśas**). Indian psychology applies self-observation (**viveka**, **pratipakṣa-bhāvana**, **abhyāsa–vairāgya**) not just for transcendent *mokṣa*, but as holistic mental hygiene harmonizing cognition, emotion, and ethical conduct.',
          layer4_dialecticalObjections:
            'Modern empirical cognitive scientists ask: how accurately does the *Sāṃkhya–Advaita* functional division (`Manas / Buddhi / Ahaṅkāra`) align with modular neuroscience (`executive prefrontal cortex vs. limbic amygdala vs. hippocampal memory`), especially since **Nyāya–Vaiśeṣika** **rejects** splitting *manas*, *buddhi*, and *citta* into separate inner faculties (*treating `buddhi` strictly as temporary `jñāna` cognition-qualities of Ātman, NEVER a cosmic Sāṃkhya faculty!*)?',
          layer5_expertFrontierAndTrap:
            'Crucial School Contrast (`Kuppuswami vs. Chakrabarti`!): **Sāṃkhya–Vedānta** calls *Buddhi* (`intellect`), *Ahaṅkāra*, and *Manas* distinct sub-functions of *antaḥkaraṇa* evolved from *Prakṛti*; **Nyāya–Vaiśeṣika** **flatly rejects Sāṃkhya’s *Buddhi/Ahaṅkāra* split**, treating **`buddhi = jñāna`** (`simply another word for transient cognition`, *NS* 1.1.15!) and insisting on **strictly ONE eternal atomic inner sense (`manas`)** per self!',
          primarySource: 'B. Kuppuswami, Elements of Ancient Indian Psychology (1990)',
          recallAnchor: 'Unified loop: **Jñāna (`knowing`) → Icchā/Dveṣa (`affect/desire`) → Prayatna (`conation`)**. Watch **Sāṃkhya 4-part *Antaḥkaraṇa*** vs. **Nyāya single atomic *Manas***!',
        },
        {
          id: 'u1_c3',
          name: 'Chakrabarti (2001, Ch. 5): Nyāya Dualism & Proof of Atomic Manas',
          tier: 'Advanced',
          simpleBasicsHi:
            '**Nyāyasūtra 1.1.16** से **Chakrabarti** (2001, Ch. 5) एक बहुत ठोस प्रमाण रखते हैं: जब आप किताब पढ़ने में डूबे होते हैं, तो बाहर की बारिश या आवाज सुनाई नहीं देती, भले कान पूरी तरह काम कर रहे हों। इससे साबित होता है कि इंद्रियों और सर्वव्यापी **Ātman** के बीच एक ऐसा द्वारपाल **manas** है जो एक समय में सिर्फ एक ही सिग्नल अंदर आने देता है (**yugapaj-jñānānutpatti**)।',
          simpleDeepHi:
            'Nyāya मानता है कि अगर **manas** पूरे शरीर जितना बड़ा होता, तो एक साथ सभी इंद्रियों से टकराकर अनगिनत अनुभव एक साथ हो जाते; इसलिए **manas** जरूर **aṇu** (अणु जितना छोटा) और शाश्वत है। कई काम एक साथ लगते हैं (जैसे एक साथ खाना और बोलना), तो वह ठीक वैसा ही है जैसे तेज सुई से सौ कमल की पत्तियों को छेदना—वे बेहद तेजी से क्रम में होते हैं। और खुद **manas** अचेतन (**acetana**) है; चेतना केवल **Ātman** की है।',
          layer1_whatIsIt:
            'In Chapter 5 of *Classical Indian Philosophy of Mind: The Nyāya Dualist Tradition* (2001), **Kisor Kumar Chakrabarti** reconstructs one of philosophy of mind’s sharpest empirical arguments (**Nyāyasūtra 1.1.16**): *how do we prove an internal organ called **manas** exists alongside eye, ear, nose, tongue, and skin—and why must **manas** be strictly **infinitesimal (atomic / *aṇu*)** rather than vast or all-pervasive?* Nyāya’s decisive proof rests on **the non-simultaneity of cognitions (*yugapaj-jñānānutpatti*)**: even when five sense organs touch light, music, perfume, mango, and silk at the exact same instant, **we apprehend them *sequentially* (`one after another`), never all five simultaneously in clear focus**!',
          layer2_whyItMattersAndAnalogy:
            'Have you ever sat beside an open window reading a dense book while rain drums outside, coffee steams beside your hand, and someone calls your name—yet you didn’t even *"hear"* their voice until you lifted your attention away from the page? Wait: sound waves hit your healthy eardrum and eyes touched ink **at the exact same microsecond**! Why couldn’t an omnipotent soul (`vibhu Ātman` filling the entire body!) absorb eye, ear, nose, tongue, and touch inputs all at once cleanly? Nyāya solves this **attention bottleneck** brilliantly: there is a single **tiny, rapid spotlight-relay (`atomic manas`)** that can touch **only ONE external sense channel per micro-instant**, zipping rapidly between senses like a blazing torch spun in a circle (`creating the illusion of simultaneous perception`)!',
          layer3_deepMechanism:
            'Walk through Chakrabarti’s rigorous reconstruction of **Nyāya’s *Manas* Doctrine (Ch. 5)**:\n**(1) Five Grounds Establishing *Manas* as a Distinct Internal Organ (*Indriya*):**\n  - *Attention / Non-Simultaneity Proof (`NS 1.1.16` — `yugapaj-jñānānutpattir manaso liṅgam`):* If all-pervading *ātman* directly met every open sense organ without an intervening gatekeeper (`manas`), **five simultaneous distinct perceptions** (*plus simultaneous memories!*) would flood awareness nonstop. Therefore, *manas* serves as the essential **gatekeeping connector**.\n  - *Direct Inner Perception of Pain, Pleasure, Desire (`Sukha–Duḥkha`):* Eye and skin cannot look inward at grief or joy (`requiring an internal *indriya*`, see `DSC 4`!).\n  - *Memory Retrieval (`Smṛti`) & Yogic Concentration.* \n**(2) Why *Manas* Must Be Infinitesimally Atomic (*Aṇu*) & Eternal (*Nitya*):** Suppose against Nyāya that *manas* were **medium-sized** (`madhyama-parimāṇa`, like a brain or grapefruit) OR **all-pervading** (`vibhu`, like *ātman*): **(i)** If *vibhu*, *manas* would contact *all five sense organs simultaneously*—destroying the very non-simultaneity attention proof! **(ii)** If *madhyama-parimāṇa*, it would consist of spatial parts (`composite`) and therefore be perishable/breakable (*anitya*, losing continuity across rebirths!). Thus, **only an uncompounded, indivisible, ultra-fast *atomic* (*aṇu*) substance** explains why attention focuses **one channel per instant** while spinning rapidly (*alātacakravat*, like a whirling firebrand) to mimic multi-sensory awareness! **Crucially:** like earth/water/air atoms, *manas* is **material/unconscious (*acetana*)**, NOT identical to conscious *Ātman* (*Nyāya Dualism*: **Ātman = conscious owner; Manas = atomic mechanical tool**)!',
          layer4_dialecticalObjections:
            '**Mīmāṃsakas (`Bhāṭṭa`)** and **Advaitins (`Unit 2`)** strike hard against atomic *manas*: **(1) *Simultaneous Multi-Sensory Experience (`Pañca-indriya` Cake Example):*** *"When you eat a warm, sweet, fragrant cake wrapped in foil (`seeing, tasting, smelling, touching, hearing crunch`), don’t you genuinely experience several modalities **simultaneously**?!"* Nyāya replies like a cognitive psychologist: just as a needle piercing a **hundred stacked lotus petals (`śatapatra-vedha`)** looks instantaneous to coarse eyes while actually piercing one petal after another in microseconds, super-fast *manas* hops so swiftly across senses (`alātacakra`) it *feels* simultaneous! **(2)** *Vedāntaparibhāṣā* (`Unit 2`) attacks atomic *manas* harder for lacking **parts** (*how can a geometric zero-sized point stretch out or assume the spatial square shape of a pot?*).',
          layer5_expertFrontierAndTrap:
            'Triple Exam Distinction on Nyāya *Manas* (`Chakrabarti Ch. 5`): **(1)** Nyāya classifies *manas* strictly as an **eternal, infinitesimal (`aṇu`) *dravya*** (substance #9 in Vaiśeṣika), **NOT** an emergent collection of bodily parts (`unlike Sāṃkhya’s finite medium-sized *antaḥkaraṇa*`). **(2)** Unlike consciousness (*jñāna*), which belongs strictly as an **adventitious quality (*guṇa*) of *Ātman*** (`never residing inside *manas*!`), *manas* is **insentient (*jaḍa*)**—so calling *manas* `"the soul"` or `"the thinker"` commits a fatal Nyāya heresy!',
          primarySource: 'Kisor Kumar Chakrabarti, Classical Indian Philosophy of Mind (2001), Ch. 5',
          recallAnchor: '*Yugapaj-jñānānutpatti* (`attention bottleneck`) proves **Manas exists** & is **atomic (*aṇu*)** + **eternal**, zipping swiftly (*lotus-petal needle*) while remaining **unconscious (`acetana`) instrument of conscious *Ātman***!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'Nyāya Inference for an Internal Atomic Organ (Manas) from Attention Bottleneck',
          proponent: 'Gautama & Vātsyāyana (reconstructed by Kisor Kumar Chakrabarti 2001, Ch. 5)',
          sourceWork: 'Classical Indian Philosophy of Mind (2001), Ch. 5; Nyāyasūtra 1.1.16',
          premises: [
            'P1: Multiple external sense organs (eyes, ears, skin, nose, tongue) routinely receive simultaneous physical stimuli at the exact same moment while connected to the all-pervasive *Ātman*.',
            'P2: Empirical introspection proves human cognition grasps **only one sensory focus clearly per micro-instant** (**non-simultaneity of cognitions**, *yugapaj-jñānānutpatti*)—requiring an intervening finite selector (**manas**).',
            'P3: If *manas* were all-pervading (*vibhu*), it would touch every sense simultaneously, ruining the bottleneck; if composite/medium-sized, it would perish (`made of separable parts`).',
          ],
          bridgeRule: 'Uncompounded Instrument Deduction: Explaining sequential attentional selection alongside transtemporal karmic continuity necessitates an uncompounded (*nitya*), non-spatial-composite **atomic (*aṇu*)** substance.',
          conclusion: 'C: Every conscious *Ātman* possesses a distinct, unconscious, eternal, **atomic *manas*** capable of hyper-rapid serial switching (*lotus-petal needle analogy*).',
          classicObjection: 'Vedāntins and Mīmāṃsakas object that tasting and seeing warm mango occur genuinely *simultaneously* (*non-serial*), and an atomic zero-point lacks extension to grasp complex wholes.',
          counterReply: 'Nyāya explains apparent simultaneity via ultra-fast cyclic transit (`whirling firebrand / piercing 100 lotus petals`), preserving sharp structural priority across serial attention.',
          simpleSummaryHi:
            'Nyāya तर्क देता है कि आँख, कान, त्वचा आदि कई sense organs को एक साथ बाहरी संवेदनाएँ मिलने के बावजूद हम एक पल में केवल एक ही बात स्पष्ट जान पाते हैं (**non-simultaneity of cognitions / yugapaj-jñānānutpatti**)। अगर **manas** सर्वव्यापी (*vibhu*) होता तो सभी इंद्रियाँ एक साथ ज्ञान दे देतीं, और अगर मध्यम आकार का होता तो टूट सकता था—इसलिए एक अनंत, जड़ और **atomic (*aṇu*) manas** मानना ज़रूरी है। Vedāntins और Mīmāṃsakas कहते हैं कि गरम आम खाते समय स्वाद और रूप एक साथ दिखते हैं, पर Nyāya इसे 100 कमल की पंखुड़ियों में सुई चुभोने (*śatapatra-vedha*) और घूमते हुए अंगारे (*alātacakra*) जैसी बेहद तेज़ क्रमिक गति बताता है।',
        },
        {
          id: 'u1_a2',
          title: 'Upaniṣadic Proof of Witnessing Consciousness Distinct from Changing Mental Modes',
          proponent: 'Upaniṣadic / Vedāntic Psychology (Kuppuswami 1990; Māṇḍūkya / Kaṭha)',
          sourceWork: 'Elements of Ancient Indian Psychology (1990); Māṇḍūkya Upaniṣad',
          premises: [
            'P1: Every mental thought, emotion, and bodily sensation (`annamaya` through `vijñānamaya` sheaths) appears as an **object observed in flux**, shifting across waking (*jāgarita*), dreaming (*svapna*), and vanishing inside deep dreamless sleep (*suṣupti*).',
            'P2: Whatever varies as a changeable observed object cannot simultaneously constitute the invariable subjective ground tracking and recalling those shifts (`even waking memory: "I slept happily unaware of dreams"`).',
            'P3: Hence *manas* functions like chariot reins (`instrument`) guided by intellect (`charioteer`), distinct from the immutable Chariot-Rider (**Ātman / Turīya Witness**).',
          ],
          bridgeRule: 'Subject–Object Witness Criterion (*Dṛg–Dṛśya-Viveka*): What is consistently witnessed as rising and setting (*manas*) belongs to observed nature, presupposing an unmodified witnessing Consciousness (*Cit*).',
          conclusion: 'C: Pure Consciousness (*Cit / Ātman*) transcends dynamic psychological processes (*manas*), providing the unchanging anchor of self-awareness.',
          classicObjection: 'Buddhist Anātmavāda (*Jinpa/Vasubandhu*) insists `"I slept well"` is simply a retrospective inference (`not continuous witnessing during dreamless sleep!`), requiring no unchanging soul.',
          counterReply: 'Vedānta replies memory cannot infer what was never directly experienced (*non-experiencing stone leaves no "I rested deeply" recollection*), anchoring positive continuity in Witness Consciousness (`Saṃvit`).',
          simpleSummaryHi:
            'Upaniṣads बताते हैं कि सारे विचार, भावनाएँ और शारीरिक संवेदनाएँ (*annamaya* से *vijñānamaya kośa* तक) लगातार बदलते हुए देखे जाने वाले objects की तरह हैं, और जो खुद बदलता है वह इन बदलावों को एक साथ देखने वाला स्थायी साक्षी नहीं हो सकता। इसलिए *Kaṭha* रथ में **manas** लगाम है जिसे बुद्धि (*charioteer*) थामती है, और रथ का मालिक अपरिवर्तनीय **Ātman / Cit** है। Buddhist *Anātmavāda* कहता है कि गहरी नींद के बाद ’मैं अच्छा सोया’ बस बाद का अनुमान है; Vedānta जवाब देता है कि बिना प्रत्यक्ष अनुभव के कोई पत्थर यह याद नहीं कर सकता कि ’मैं गहरी शांति में सोया था’।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Antaḥkaraṇa (Fourfold Inner Organ)',
          tradition: 'Sāṃkhya–Vedānta / Kuppuswami (1990)',
          literalMeaning: 'The internal psychological instrument',
          technicalMeaning: 'Subtle insentient (`jaḍa`) cognitive apparatus functionally divided into **Manas** (*hesitation/synthesis*), **Buddhi** (*ascertainment*), **Ahaṅkāra** (*I-making*), and **Citta** (*memory-retention*)—rejected as distinct substances by Nyāya!',
          simpleMeaningHi:
            '**Antaḥkaraṇa** (Sāṃkhya–Vedānta में) एक सूक्ष्म जड़ मानसिक यंत्र है जिसके चार काम हैं—**Manas**, **Buddhi**, **Ahaṅkāra**, और **Citta**; जबकि **Nyāya** चार भाग न मानकर सिर्फ एक atomic **Manas** मानता है और *buddhi* को क्षणिक ज्ञान (*jñāna*) कहता है।',
          contrastTerm: 'Nyāya Singular Atomic *Manas* (`buddhi = transient cognition`)',
          sourceAnchor: 'B. Kuppuswami, Elements of Ancient Indian Psychology (1990)',
        },
        {
          term: 'Yugapaj-jñānānutpatti (Non-Simultaneity of Cognitions)',
          tradition: 'Nyāya Dualism (NS 1.1.16; Chakrabarti 2001 Ch. 5)',
          literalMeaning: 'Absence of simultaneous multiple cognitions',
          technicalMeaning: 'Crucial attentional bottleneck proving the existence and **atomic (`aṇu`) size** of *manas* as the serial connector bridging all-pervasive *Ātman* to five simultaneous senses.',
          simpleMeaningHi:
            '**Yugapaj-jñānānutpatti** यानी एक ही पल में पाँचों इंद्रियों का ज्ञान साथ न हो पाना यह साबित करता है कि **manas** मौजूद है और उसका आकार **atomic (*aṇu*)** है, सर्वव्यापी (*vibhu*) नहीं।',
          contrastTerm: 'All-Pervading (`Vibhu`) Substance (*Ātman, Ākāśa*)',
          sourceAnchor: 'Chakrabarti, Classical Indian Philosophy of Mind (2001), Ch. 5',
        },
        {
          term: 'Catuṣpāda & Turīya (Māṇḍūkya Upaniṣad)',
          tradition: 'Upaniṣadic Consciousness Theory',
          literalMeaning: 'Four quarters: Waking, Dream, Deep Sleep, & The Fourth',
          technicalMeaning: 'Integrates outer **Jāgarita** (*Vaiśvānara*), inner dream **Svapna** (*Taijasa*), peaceful **Suṣupti** (*Prājña*), and **Turīya**—not a fourth experience *after* sleep, but non-dual awareness grounding all three.',
          simpleMeaningHi:
            '*Māṇḍūkya Upaniṣad* चेतना के चार पहलू बताता है—जाग्रत (*Jāgarita*), स्वप्न (*Svapna*), सुषुप्ति (*Suṣupti*), और **Turīya**, जो चौथी अलग अवस्था नहीं बल्कि तीनों को संभालने वाला शुद्ध अद्वैत साक्षी है।',
          contrastTerm: 'Ephemeral Waking-Only Reductionism',
          sourceAnchor: 'Kuppuswami (1990); Māṇḍūkya Upaniṣad',
        },
        {
          term: 'Jñāna → Icchā → Prayatna Loop',
          tradition: 'Classical Indian Action Theory (Nyāya / Kuppuswami)',
          literalMeaning: 'Cognition → Desire/Aversion → Conative Effort',
          technicalMeaning: 'Causal chain demonstrating how cognitive evaluation (`knowing good/bad`), emotion/desire, and bodily motor action form one integrated motivational trajectory inside self.',
          simpleMeaningHi:
            '**Jñāna → Icchā → Prayatna Loop** दिखाता है कि सही-गलत का ज्ञान, इच्छा/द्वेष, और शारीरिक प्रयास आपस में जुड़े हुए एक ही मानसिक चक्र के हिस्से हैं।',
          contrastTerm: 'Humean Inert-Reason / Isolated Passion Split',
          sourceAnchor: 'Kuppuswami (1990); Chakrabarti (2001)',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: CONCEPT OF MIND (YOGA-VĀSIṢṬHA, ADVAITA & BUDDHISM)
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Concept of Mind (Yoga-Vāsiṣṭha)',
      whatThisUnitCovers:
        'This unit examines three profound Indian theories defining **mind and cognition**: **(1) Vāsiṣṭha’s Absolute Idealism (*Yoga-Vāsiṣṭha-Mahārāmāyaṇa*)**, revealing the empirical world and individual ego as vibrant dream-projections of **saṅkalpa** (*conceptualizing mind: "mano-mātram idaṃ jagat"*); **(2) Dharmarāja Adhvarin’s *Vedāntaparibhāṣā* (Ch. I)**, detailing Advaita’s outgoing **antaḥkaraṇa-vṛtti** that unites subject- and object-consciousness (`and denying *manas* is an indriya!`); and **(3) Thupten Jinpa (2020, Ch. 1)**, framing Indian Buddhist **mind (*citta / vijñāna*)** as **mere clarity and knowing** structured into primary awareness and 51 mental factors (**caittas**).',
      simpleIntro:
        'Have you ever noticed how a scary shadow in the dark looks like a snake until someone turns on a flashlight—or how a dream feels completely solid until you wake up? The Yoga-Vāsiṣṭha pushes that insight further: what we call the solid world is shaped through and through by the restless creative power of mind (mano-mātra). Yet different Indian schools disagree sharply on how this inner engine actually works! Here we compare Yoga-Vāsiṣṭha’s world-creating mind with Dharmarāja’s Advaita account of perception (denying manas is an ordinary sense organ) and the Buddhist map of primary mind (citta) and mental factors (caittas).',
      simpleIntroHi:
        'क्या आपने गौर किया है कि अंधेरे में पड़ी रस्सी डर के कारण सांप जैसी दिखती है, या सपना टूटने से पहले बिल्कुल ठोस सच लगता है? **Yoga-Vāsiṣṭha** इस बात को आगे बढ़ाकर कहता है कि हम जिसे ठोस दुनिया समझते हैं, वह पूरी तरह मन (**mano-mātra**) की कल्पना और रचना है। लेकिन भारत के अलग-अलग दर्शन इस अंदरूनी इंजन को अलग तरह से समझते हैं: जहाँ **Advaita** के **Dharmarāja** कहते हैं कि ज्ञान में मन रोशनी की तरह बाहर जाता है (पर वह कोई छठी इंद्रिय नहीं है), वहीं **Buddhist** दर्शन मन को एक मुख्य चेतना (**citta**) और उसके साथ चलने वाले 51 मानसिक गुणों (**caittas**) का प्रवाह मानता है।',
      readingGuides: [
        {
          citation: 'The Yoga-Vāsiṣṭha-Mahārāmāyaṇa of Vālmīki (1891, California Press)',
          simpleTakeaway:
            'Using lively stories—like kings living whole lifetimes inside a few minutes of illusion—the Yoga-Vāsiṣṭha teaches that mind (manas) builds our experienced world through desire and imagination. Just as calming ripples lets a pond reflect the sky clearly, quieting compulsive thought dissolves suffering and reveals who you really are beyond shifting mental movies.',
          deepInsight:
            'The Yoga-Vāsiṣṭha advances a radical idealistic non-dualism (dṛṣṭi-sṛṣṭi / mano-mātra) where bondage and liberation alike are projections of manas driven by latent impressions (vāsanā). Its narratives dismantle rigid ātman–anātman binaries by treating ego-bound mind as an illusory knot (cit-jaḍa-granthi) whose dissolution (manonāśa) leaves pure, non-dual awareness.',
          simpleTakeawayHi:
            'दिलचस्प कहानियों के ज़रिए—जैसे कोई राजा कुछ ही मिनटों के भ्रम में पूरी जिंदगी जी लेता है—**Yoga-Vāsiṣṭha** सिखाता है कि मन (**manas**) ही हमारी इच्छाओं और कल्पनाओं से इस दुनिया को गढ़ता है। जैसे तालाब की लहरें शांत होते ही आसमान साफ झलकने लगता है, वैसे ही भटकती सोच को शांत करने से दुख मिटता है और आप बदलती फिल्म के पार अपना असली रूप पहचानते हैं।',
          deepInsightHi:
            '**Yoga-Vāsiṣṭha** एक उग्र आदर्शवादी अद्वैत (**dṛṣṭi-sṛṣṭi / mano-mātra**) रखता है जहाँ बंधन और मुक्ति दोनों **vāsanā** से चलने वाले मन के प्रक्षेपण हैं। इसकी कथाएं **ātman–anātman** के कठोर भेद को तोड़ती हैं और अहं-बद्ध मन को **cit-jaḍa-granthi** (चेतन और जड़ की गांठ) मानती हैं, जिसके समाप्त (**manonāśa**) होने पर शुद्ध अद्वैत चेतना शेष रहती है।',
        },
        {
          citation: 'Dharmarāja Adhvarīndra — Vedāntaparibhāṣā (Ch. I, Suryanarayana Sastri Trans.)',
          simpleTakeaway:
            'When you spot a pot across the room, how does your mind actually reach it? Dharmarāja explains that the mind’s inner faculty (antaḥkaraṇa) flows out through your eyes like a beam of light, takes the pot’s shape, and lets awareness illuminate it. Interestingly, he argues this inner faculty isn’t a sixth ’sense organ’ like eyes or ears—because awareness knows mental states directly.',
          deepInsight:
            'Chapter I (Pratyakṣa-pariccheda) presents Advaita Vedānta’s epistemological mechanism of antaḥkaraṇa-vṛtti (mental modification) attaining object-likeness (tadākāratā) to remove ignorance (āvaraṇābhibhava). Crucially, Dharmarāja refutes the Nyāya classification of manas as an indriya (sense organ), analyzing perception via consciousness-delimited-by-object, -mode, and -knower (viṣaya, vṛtti, and pramātṛ-caitanya).',
          simpleTakeawayHi:
            'जब आप कमरे के दूसरे कोने में रखा घड़ा देखते हैं, तो आपका मन उस तक पहुँचता कैसे है? Dharmarāja समझाते हैं कि आपका भीतरी मन (**antaḥkaraṇa**) आंखों के रास्ते रोशनी की किरण की तरह बाहर निकलकर घड़े का आकार ले लेता है, जिससे चेतना उसे देख लेती है। खास बात यह कि वे मन को आंख-कान जैसी छठी ’इंद्रिय’ नहीं मानते, क्योंकि चेतना सुख-दुख को तो बिना किसी बाहरी औजार के सीधे जान लेती है।',
          deepInsightHi:
            '**Pratyakṣa-pariccheda** में Dharmarāja Advaita के **antaḥkaraṇa-vṛtti** (घड़े के आकार जैसा होना—**tadākāratā**) से अज्ञान का पर्दा (**āvaraṇābhibhava**) हटने की प्रक्रिया समझाते हैं। वे Nyāya के इस मत को खारिज करते हैं कि **manas** एक **indriya** है, और प्रत्यक्ष ज्ञान को **viṣaya, vṛtti** व **pramātṛ-caitanya** की एकता के रूप में विश्लेषण करते हैं।',
        },
        {
          citation: 'Thupten Jinpa (2020) — Science and Philosophy in the Indian Buddhist Classics: The Mind, Vol. II (Ch. 1)',
          simpleTakeaway:
            'Rather than picturing the mind as one solid boss sitting inside your head, Indian Buddhist thinkers see it as a flowing stream of moments—each made of basic awareness (citta) paired with specific mental helpers (caittas) like attention, warmth, distraction, or anger. Jinpa introduces this crisp Buddhist map clearly, bridging classical texts and modern cognitive science.',
          deepInsight:
            'Jinpa’s Chapter 1 outlines the Abhidharma and Yogācāra taxonomy of mind (citta / vijñāna) and mental factors (caitta / caitasika), distinguishing primary consciousness (apprehending the bare object) from fifty-one mental factors (apprehending specific qualities and affective valences). It also introduces key debates over reflexivity (svasaṃvedana) and how momentary causal streams account for continuity without an enduring ātman.',
          simpleTakeawayHi:
            'दिमाग के अंदर कोई एक स्थायी मालिक बैठाने के बजाय, भारतीय बौद्ध चिंतक मन को हर पल बहती हुई एक नदी जैसा मानते हैं—जहाँ मूल जागरूकता (**citta**) के साथ ध्यान, गुस्सा, शांति या बेचैनी जैसे खास मानसिक साथी (**caittas**) जुड़े रहते हैं। Thupten Jinpa इस साफ बौद्ध नक्शे को आधुनिक cognitive science से जोड़ते हुए सरलता से समझाते हैं।',
          deepInsightHi:
            'Jinpa का Chapter 1 Abhidharma और Yogācāra की **citta / vijñāna** (केवल वस्तु के मूल स्वरूप को पकड़ना) और 51 **caitta / caitasika** (विशिष्ट गुणों और भावनाओं को पकड़ना) की व्यवस्था बताता है। यह स्व-संवेदन (**svasaṃvedana**) की बहस और इस बात पर भी रोशनी डालता है कि बिना स्थायी **ātman** के भी क्षणिक कारणों की श्रृंखला मन की निरंतरता कैसे बनाए रखती है।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Yoga-Vāsiṣṭha: Manas as World-Creator (Mano-Mātra) & Concept of Self',
          tier: 'Basic',
          simpleBasicsHi:
            '**Yoga-Vāsiṣṭha** में ऋषि वसिष्ठ उदास राजकुमार राम को समझाते हैं कि यह पूरा संसार मन के सिवा कुछ नहीं (**Manomātram idaṃ jagat**)। सोचिए रात के सपने में आप ईंट के पुल पर चले, डर से भागे और गर्मी महसूस की—जबकि आपका शरीर बिस्तर पर बिल्कुल चुपचाप पड़ा था! ठीक वैसे ही शुद्ध चेतना (**Cinmātra**) अपनी इच्छा-संकल्प (**saṅkalpa**) से इस जागते हुए जगत के रूप में घनी होकर दिखाई देती है।',
          simpleDeepHi:
            'यहाँ **manas** Nyāya जैसा कोई अलग अणु नहीं, बल्कि शुद्ध चेतना का ही चलायमान रूप है। बड़ी बात यह है कि **Yoga-Vāsiṣṭha** भाग्य के भरोसे बैठने (**Daiva**) को ठुकराकर सक्रिय पुरुषार्थ (**Pauruṣa**) और विवेक पर जोर देता है, जिससे मन की चंचलता मिटकर **Amanastā** (निर्विचार शांति) आती है और व्यक्ति जीते-जी मुक्त (**Jīvanmukti**) हो जाता है।',
          layer1_whatIsIt:
            'In the monumental philosophical poem **Yoga-Vāsiṣṭha-Mahārāmāyaṇa** (*Prescribed Reading*, examined alongside **B. L. Atreya 1936**), Sage Vasiṣṭha consoles a deeply despondent young Prince Rāma (`"Why act when death destroys everything?"`) by unveiling radical non-dual idealism (**Advaita / Dṛṣṭi-sṛṣṭi**): **"This entire universe is nothing but mind (*manomātram idaṃ jagat*)"**—meaning the solid external cosmos, bound individuality, pleasure, and suffering are **imaginative configurations (*saṅkalpa*)** inside one limitless Cosmic Consciousness (**Cit / Brahman**), *like characters inside a lucid dream*!',
          layer2_whyItMattersAndAnalogy:
            'Remember last night’s vivid dream: inside that dream you walked across stone bridges, felt terrifying heat, ran from roaring tigers, and feared dying—all while sleeping completely motionless on a soft quiet bed! What manufactured those brick bridges, blazing fires, and panicking legs? **Solely your dreaming *Manas* (*creative imagination / vāsanā*)!** Now Vasiṣṭha turns the mirror toward waking life (*like the famous stories of King Lavana living seventy peasant years in a single royal instant, or Queen Līlā watching three whole worlds coexist simultaneously!*): waking solidity differs from night-dreams **only by longer repetitive habit-stability (*dṛḍha-bhāvanā*)**—and *"mind alone is the cause of humans’ bondage and liberation!"*',
          layer3_deepMechanism:
            'Trace **Yoga-Vāsiṣṭha’s philosophical mechanics of Self and Mind**:\n**(1) Infinite *Cit* Condensed Into *Manas*:** Ultimate Reality is purely non-dual, spotless **Pure Consciousness (*Cinmātra / Para-Brahman*)**. *Manas* is *not* an independent physical atom (`contra Nyāya!`); rather, **Manas IS Consciousness vibrating outward as intentional longing and conceptual distinction (*saṅkalpa / cetanā-spanda*)**—splitting undivided wholeness into `"I"` (`ego-knot / ahaṅkāra`) vs. `"Other"` (`world`).\n**(2) Conditioning by *Vāsanās* (*Latent Habit-Tendencies*):** Bound individual selves (`jīvas`) are simply knots of repetitive craving and belief (**vāsanās**). Because *"you become unconditionally what you deeply contemplate/imagine"* (`yathā saṅkalpaḥ`), trapped desires lock the mind into repeating cycles of fear (`saṃsāra`), just as a silkworm spins its own prison cocoon.\n**(3) Concept of True Self (`Ātman`) & *Jīvanmukti*:** Liberation doesn’t require dying or flying away from palaces! Realizing that both ego-bound narrator (`Rāma`) and mountain-world shine inside unchanging **Pure Witnessing *Cit*** extinguishes compulsive *saṅkalpa* (**amanastā / no-mind**)—enabling **Jīvanmukti** (living peacefully and actively in the world without existential anxiety, like King Janaka!).',
          layer4_dialecticalObjections:
            '**Nyāya Realists** (`Udayana / Chakrabarti, Unit 3`) attack *Yoga-Vāsiṣṭha’s* dream-idealism with sharp realist arrows: **(1)** Inside waking life, a blazing fire cooks rice for *everyone* coherently whether we imagine it or not, whereas a dream-fire burns *nobody* outside (`public intersubjective stability & causal efficacy`); **(2)** If `"world = mere mind-projection"`, how can an absolute spotless *Brahman* fall into suffering dream-hallucinations in the first place (`the classic Avidyā / illusion origin puzzle`)? Vasiṣṭha responds cleanly: public stability reflects **shared deep *Brahmā-mind vāsanās*** (*cosmic vs. individual dreaming*), while questioning *"how illusion began"* dissolves automatically the instant awakening sees **bondage was illusory from day one (`Ajātivāda`)**!',
          layer5_expertFrontierAndTrap:
            'Precision Distinction in *Yoga-Vāsiṣṭha*: **Wait—is Vasiṣṭha preaching apathetic sloth ("Do nothing, everything’s a dream!")?** **EXACT OPPOSITE!** Remember **Prakaraṇa II (*Mumukṣu-vyavahāra*)**: Vasiṣṭha famously elevates **Pauruṣa (*self-effort / free human initiative*) fiercely ABOVE passive fatalism (*Daiva / fate*)**! Because *manas* actively sculpts reality through *saṅkalpa*, **vigorous disciplined present self-effort** can overwrite *all* past *vāsanās* and awaken Prince Rāma into fearless civic action (`Jīvanmukti`)!',
          primarySource: 'The Yoga-Vāsiṣṭha-Mahārāmāyaṇa; B. L. Atreya, The Philosophy of the Yoga-Vasishtha (1936)',
          recallAnchor: '***Manomātram idaṃ jagat*** (`world = mental saṅkalpa condensation of Pure Cit`). **Pauruṣa (free self-effort)** conquers passive **Daiva** → **Amanastā** & active **Jīvanmukti**.',
        },
        {
          id: 'u2_c2',
          name: 'Dharmarāja’s Vedāntaparibhāṣā (Ch. I): Antaḥkaraṇa-Vṛtti & Rejection of Manas as Indriya',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Vedāntaparibhāṣā** (Ch. I) में Dharmarāja तालाब और नहर की प्रसिद्ध उपमा देते हैं: जैसे तालाब का पानी नहर से बहकर खेत की चौकोर क्यारी में जाकर उसी का आकार ले लेता है, वैसे ही हमारा **antaḥkaraṇa** आंखों से बाहर निकलकर घड़े के पास जाकर **घड़े का आकार (vṛtti)** धारण कर लेता है—तभी हमें घड़ा दिखता है। साथ ही वे साफ कहते हैं कि **manas** कोई **indriya** (sense organ) नहीं है।',
          simpleDeepHi:
            'Advaita के अनुसार चेतना एक ही है पर तीन उपाधियों में दिखती है: **Pramātṛ-caitanya** (ज्ञाता), **Pramāṇa-caitanya** (मन की **vṛtti**), और **Viṣaya-caitanya** (बाहरी वस्तु)। जब मन बाहर जाकर वस्तु का रूप लेता है, तो **vṛtti** और वस्तु की चेतना एक हो जाती हैं और अज्ञान का पर्दा हट जाता है। वहीं आंतरिक सुख-दुख का ज्ञान सीधे **sākṣi-pratyakṣa** से होता है, इसलिए मन को इंद्रिय मानने की कोई जरूरत नहीं।',
          layer1_whatIsIt:
            'In Chapter I (*Pratyakṣa Pariccheda* — Perception) of **Vedāntaparibhāṣā** (ed. S. S. Suryanarayana Sastri), Advaita systematizer **Dharmarāja Adhvarin** resolves two formidable puzzles of Advaita philosophy of mind: **(1)** How does non-dual unchanging **Brahman-Consciousness** know concrete external pots and colors directly? Via the **outgoing modification (*vṛtti*) of *antaḥkaraṇa*** matching the object’s form! And **(2)** **Why is *Manas* NOT an *indriya* (sense organ) in Advaita**, flatly opposing Nyāya realism?!',
          layer2_whyItMattersAndAnalogy:
            'Use Dharmarāja’s celebrated **Irrigation Water & Tank Analogy**: imagine pure sunlight or tank-water (`*antaḥkaraṇa*`, light and swift) sitting inside a room (`the body`). When your eye opens toward a square courtyard pot, a stream of *antaḥkaraṇa* **rushes out cleanly through the eye-channel**, washes over the pot outside, and **takes on the pot’s exact geometric shape** (`just as water pouring down a narrow irrigation trench into a square rice-bed instantaneously assumes the exact square outline of that paddy bed!`)! Notice what that **vṛtti** accomplishes: **by aligning the mind-wave spatially right onto the object**, it dissolves the opaque veil separating **knower-consciousness (`pramātṛ-caitanya`)** from **object-consciousness (`viṣaya-caitanya`)**, sparking instant direct perceptual realization!',
          layer3_deepMechanism:
            'Master **Dharmarāja’s exact four-part Advaita perceptual theory (`Ch. I`)**:\n**(1) Three Modes of One Consciousness (*Upādhi* Differentiation):** One indivisible Consciousness wears three functional disguises: **(i) *Viṣaya-caitanya*** (`consciousness delimited by the pot`), **(ii) *Pramāṇa-caitanya*** (`consciousness delimited by the outgoing mental *vṛtti*`), and **(iii) *Pramātṛ-caitanya*** (`consciousness delimited by the individual *antaḥkaraṇa*`).\n**(2) How External Perception Works (*Vṛtti-Vyāpti + Phala-Vyāpti*):** When *antaḥkaraṇa* streams outward via eye/ear and coats the pot, **`Pramāṇa-caitanya` merges directly with `Viṣaya-caitanya`** (**object-directness**). For external pots veiled by ignorance (*avidyā*), *vṛtti* removes ignorance (**āvaraṇa-bhaṅga**), letting reflected Consciousness illuminate the pot!\n**(3) Why *Manas* Is NOT an *Indriya* (Bold Break With Nyāya!):** Wait—how then do we feel internal pleasure (*sukha*) and pain (*duḥkha*) without an internal sense organ? Dharmarāja turns Nyāya’s `Chakrabarti Ch. 5` argument upside down! **Why** does perception require *sense organs* at all? Strictly to reach distant veiled objects—whereas **pleasure, pain, and *antaḥkaraṇa* states themselves are directly illuminated by the Sākṣin (Witness)** (`Kevala-sākṣi-bhāṣya` / self-manifest *pratyakṣa*) **without any sense-medium!** Calling *manas* an `"indriya"` breaks Vedāntic scriptural authority (`"manas is superior to indriyas"`, *Gītā* & *Kaṭha*) and misidentifies immediate internal witness-states as indirect inferential memory (`and if *manas* itself needed an organ to perceive *manas*, regress looms!`)!',
          layer4_dialecticalObjections:
            '**Nyāya Realists (`Unit 1 & 3`)** fire back two fierce physical challenges against Dharmarāja’s *outgoing vṛtti*: **(1)** Wait—if physical/subtle *antaḥkaraṇa* rushes outside the skull to hug distant stars (`Polaris`), how can a bodily mind cross light-years in zero seconds without breaking physics? **(2)** Why doesn’t the outgoing mind-fluid bump into walls or leak permanently? Advaitins answer carefully that **light (*taijasa* / subtle fiery element) of *antaḥkaraṇa* travels instantaneously like eye-beams**, not sluggish muddy water—meaning *only* the subtle modifying form (*vṛtti*) stretches continuously while its core abides inside the heart/body!',
          layer5_expertFrontierAndTrap:
            'High-Yield Exam Distinction (`Dharmarāja Ch. I`): **Always note the asymmetry between *External Pots* and *Internal Pleasure/Pain*!** External pots need **BOTH** *vṛtti-vyāpti* (`vṛtti taking pot-shape`) AND *phala-vyāpti* (`cit illumination`); **internal states (*sukha, duḥkha*)** need **ONLY direct *sākṣin*-mediated awareness (`*manas* is NOT an *indriya* in Advaita!`)**—and remember **`Śabda` (hearing *"You are the Tenth Man!"*) can ALSO yield immediate *pratyakṣa* perception (`aparokṣa`) when the object is already immediately present (*Tat Tvam Asi*)**!',
          primarySource: 'Dharmarāja Adhvarin, Vedāntaparibhāṣā (ed. S. S. Suryanarayana Sastri, Ch. I: Perception)',
          recallAnchor: '**Irrigation Tank-Trench Analogy**: *Antaḥkaraṇa* streams out via eye to form **Vṛtti**, unifying *Pramāṇa- & Viṣaya-Caitanya*. **Manas ≠ *Indriya*** (*internal sukha is sākṣi-pratyakṣa*!).',
        },
        {
          id: 'u2_c3',
          name: 'Thupten Jinpa (2020, Ch. 1): Indian Buddhist Conception of Mind (Citta & Caittas)',
          tier: 'Advanced',
          simpleBasicsHi:
            'Thupten Jinpa (2020, Ch. 1) में बौद्ध परंपरा आत्मा (**Ātman / Puruṣa**) को नकारकर मन को पानी और उसमें घुलते रंगों की तरह समझाती है: बिना किसी रंग के साफ पारदर्शी पानी जैसा है **Primary Mind (Citta)**, जो सामने खड़ी चीज़ को सीधे पहचानता है (जैसे ’नीला कप’); और उसमें गिरने वाली खुशी, ध्यान, चिड़चिड़ापन या करुणा की बूंदें हैं **Mental Factors (Caittas)**।',
          simpleDeepHi:
            'बौद्ध ग्रंथों में मन की दो पक्की पहचानें बताई गई हैं: **Clarity (Prakāśa)**—यानी यह पूरी तरह अभौतिक और बिना रुकावट वाला है—और **Knowing** (वस्तु को ग्रहण करना)। इसमें 6 **consciousnesses** (पाँच इंद्रियाँ + मानसिक चेतना) और **51 caittas** (जिनमें 5 हमेशा मौजूद रहते हैं) शामिल हैं—यानी मन अभौतिक होने के बावजूद हर पल बदलता और **selfless (Anātman)** रहता है।',
          layer1_whatIsIt:
            'In Chapter 1 of **Science and Philosophy in the Indian Buddhist Classics: The Mind (Vol. II, 2020)** edited by **Thupten Jinpa**, Indian Buddhist Abhidharma and epistemological masters (*Vasubandhu, Asaṅga, Dignāga, Dharmakīrti*) present a radical **no-substance alternative**: rejecting both Nyāya’s eternal *Ātman* and Sāṃkhya’s eternal *Puruṣa*, Buddhism defines **Mind (*citta / vijñāna / blo*) purely functionally by two qualities**: **clarity/luminosity (*gsal ba* / *prakāśa*)** and **knowing/cognizing (*rig pa* / *jñāna*)**—an impermanent, momentary stream of six awarenesses paired with **mental factors (*caittas*)**.',
          layer2_whyItMattersAndAnalogy:
            'Think of **clear mountain spring water vs. coloring drops**: the **water’s luminous transparency (*reflecting whatever stands beside it*)** is **Primary Mind (*Citta / Vijñāna*)**, which grasps the *bare entity* of an object (`blue cup`). Now drop **attention (`manaskāra`), warmth, sharp anger, compassion, or attachment** into that stream: those colorings and attitudes are **Mental Factors (*Caittas / Cetasikas*)**—which grasp *qualitative specifications* (`"this *annoying* blue cup!"`)! Crucially, Buddhism refuses to posit an invisible permanent ghost-box standing *behind* the running river (`"There is a flowing stream, NO frozen river-master!"`).',
          layer3_deepMechanism:
            'Trace **Thupten Jinpa’s Ch. 1 systematic Buddhist framework**:\n**(1) Twofold Definition of Mind (*Citta*):**\n- **Clarity / Luminosity (*Prakāśa / Gsal ba*):** Strictly **non-physical / un-obstructive** nature (`devoid of shape, color, atomic resistance`) capable of reflecting/rendering objects manifest.\n- **Knowing / Cognizing (*Jñāna / Rig pa*):** Active experiential **engagement with an object** (*"mind is always consciousness OF something"*—parallel to phenomenological *intentionality*!).\n**(2) Six Consciousnesses & *Manas*:** Instead of Nyāya’s single atomic relay, Abhidharma models **six distinct awareness channels**: **five sensory consciousnesses** (*eye, ear, nose, tongue, body—strictly non-conceptual direct grasp!*) PLUS **mental consciousness (*mano-vijñāna*)** (`capable of conceptual thought, memory, imagination, and meditative clear awareness`). Yogācāra later adds **afflicted ego-mentality (*kliṣṭa-manas*)** and foundational **storehouse consciousness (*ālaya-vijñāna*)**!\n**(3) Primary Mind (*Citta*) vs. 51 Mental Factors (*Caittas*):** Every mental instant co-arises with five **omnipresent (*sarvatraga*) factors** (*feeling/vedanā, discrimination/saṃjñā, intention/cetanā, contact/sparśa, attention/manaskāra*) alongside **virtuous factors** (*faith, mindfulness, non-violence*) and **afflictive *kleśas*** (*desire, anger, ignorance*), enabling disciplined ethical transformation of consciousness without invoking an eternal Soul!',
          layer4_dialecticalObjections:
            '**Nyāya Realists (`Udayana`, Unit 3)** and **Cārvākas (`Sem 3 DSE 30`)** press **two fierce objections**: **(1) Cārvāka Materialist Charge:** If mind is utterly immaterial (`"neither composed of earth, water, fire, air"`), how do alcohol, fever, and physical brain injuries distort clarity immediately? **(2) Nyāya Charge:** Without a persistent *Ātman* binding *yesterday’s eye-impression* with *today’s memory*, how does a momentary flicker-stream (`kṣaṇika citta`) avoid moral chaos and broken identity? Buddhists answer **(1)** physical organs serve merely as **supporting conditions (*adhipati-pratyaya*)**, while mind’s **substantial cause (*upādāna-kāraṇa*)** is strictly the *immediately preceding mental moment* (**beginningless continuum!**)—and **(2)** causal transmission (`seed → sprout`, *saṃtāna*) preserves memory cleanly *without* needing an immutable statue-Soul!',
          layer5_expertFrontierAndTrap:
            'Critical Nuance in Jinpa (2020 Ch. 1): **Do NOT confuse Indian Buddhist "non-material luminous *citta*" with Cartesian Dualist eternal Soul (`Ātman`)!** Buddhism rejects **BOTH** *physicalism* (*mind = molecules of dead carbon*) **AND** *eternal substance dualism* (`Ātman`)! Consciousness is strictly **non-physical/luminous YET wholly conditioned, momentary, selfless (`anātman`), and dependently originated**!',
          primarySource: 'Thupten Jinpa (Ed.), Science and Philosophy in the Indian Buddhist Classics: The Mind, Vol. II (2020), Ch. 1',
          recallAnchor: 'Buddhist Mind (*Citta*): **Clarity (*unobstructed*) + Knowing (*intentional*)**; **6 Consciousnesses** + **51 Caittas (`5 omnipresent`)**; **Non-Physical YET Impermanent & Selfless (*Anātman*)**!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Dharmarāja’s Advaita Derivation of Vṛtti-Perception & Non-Sensory Manas',
          proponent: 'Dharmarāja Adhvarin',
          sourceWork: 'Vedāntaparibhāṣā (ed. S. S. Suryanarayana Sastri, Ch. I)',
          premises: [
            'P1: Reality’s ultimate epistemic substratum is indivisible Pure Consciousness (*Brahman*), appearing pragmatically delimited under three adjuncts (*upādhi*): knower (*pramātṛ*), cognitive mode (*pramāṇa*), and object (*viṣaya*).',
            'P2: External perception of veiled objects (*e.g., clay pot*) succeeds when fluid *antaḥkaraṇa* streams outward through eye-channels, assumes the pot’s shape (**vṛtti**), removes ignorance (*āvaraṇa*), and merges **Pramāṇa-Caitanya seamlessly with Viṣaya-Caitanya**.',
            'P3: Unlike outer veiled pots, internal pleasure (*sukha*) and pain (*duḥkha*) are never hidden from Witnessing Consciousness (*Sākṣin*) and require zero mediating physical sense organs (*supported by scriptural ordering separating `manas` above `indriyas`*).',
          ],
          bridgeRule: 'Direct Witness Illumination Criterion: Where awareness grasps an internal state directly via unmodified Witness (*sākṣin*) rather than through external causal channels, positing an extra "internal indriya" violates parsimony and invites regress.',
          conclusion: 'C: Perception achieves non-dual immediacy via **outgoing *vṛttis*** for outer objects, while **Manas is strictly NOT an *indriya***—overturning Nyāya’s `NS 1.1.4/16` defense.',
          classicObjection: 'Nyāya objects that without admitting *manas* as an *indriya*, Gautama’s general definition of perception (*indriyārtha-sannikarṣa*) splits arbitrarily into two unrelated definitions (`one for outer pots, one for inner pains`), and denies instantaneous physical streaming to distant stars.',
          counterReply: 'Dharmarāja rejoins that defining perception universally as **direct unity of Pramāṇa- and Viṣaya-Caitanya** (*capable even under immediate Śabda: `"You are the Tenth"`!*) proves vastly more unified than Nyāya’s sense–contact formula!',
          simpleSummaryHi:
            'Dharmarāja (*Vedāntaparibhāṣā* Ch. I) कहते हैं कि बाहरी घड़े आदि के प्रत्यक्ष में सूक्ष्म **antaḥkaraṇa** आँख के रास्ते बाहर निकलकर घड़े का आकार ले लेता है (**vṛtti**) और **Pramāṇa-caitanya** को **Viṣaya-caitanya** से जोड़ देता है। लेकिन अंदरूनी सुख (*sukha*) और दुख (*duḥkha*) पर किसी अज्ञान का पर्दा नहीं होता, वे सीधे साक्षी (**Sākṣin**) द्वारा जाने जाते हैं—इसलिए **Manas कोई indriya नहीं है** (जो Nyāya के *NS 1.1.4/16* का खंडन है)। Nyāya आपत्ति करता है कि इससे इंद्रिय-सन्निकर्ष वाली परिभाषा टूटती है, पर Dharmarāja कहते हैं कि प्रत्यक्ष का असली नियम *Caitanya* का एक होना है, जिससे ’त्वमेव दशमः’ जैसे तुरंत **Śabda** से भी प्रत्यक्ष होता है।',
        },
        {
          id: 'u2_a2',
          title: 'Buddhist Substantial-Cause Proof for Non-Physical Continuum of Citta',
          proponent: 'Indian Buddhist Abhidharma / Dharmakīrti (Jinpa 2020, Ch. 1)',
          sourceWork: 'Science and Philosophy in the Indian Buddhist Classics: The Mind (2020), Ch. 1',
          premises: [
            'P1: Every conditioned momentary event arises from two distinct causal contributors: a **substantial cause (*upādāna-kāraṇa*)** giving rise to an entity’s intrinsic kind (`barley seed → barley sprout`), and **cooperative conditions (*sahakāri-pratyaya*)** (`water, soil, sunlight`).',
            'P2: Mind’s essential defining nature is **non-obstructive clarity and intentional knowing** (`gsal zhing rig pa`), utterly devoid of physical mass, resistance, or shape.',
            'P3: Dead insentient physical matter (`molecules, brain elements`) can serve as **cooperative support conditions** (`damaged eyes blur sight`), yet cannot act as the *sole substantial cause* turning insentient mass into sheer first-person knowing.',
          ],
          bridgeRule: 'Causal Kind Continuity (*Sajātīya-Kāraṇa*): Luminous conscious cognitions (*citta*) derive their intrinsic experiential nature immediately from preceding moments of conscious awareness across a dynamic selfless stream (*santāna*).',
          conclusion: 'C: Mind is **neither physical brain chemistry** (*materialism*) **nor a static eternal Soul** (*Ātmavāda*), but a beginningless, selfless causal continuum of luminous knowing moments paired with dynamic mental factors (*caittas*).',
          classicObjection: 'Cārvāka materialists argue fermentation proves intoxicating properties (*new emergent power!*) spawn fresh from non-intoxicating barley and yeast—so consciousness too can emerge strictly from combined bodily elements without preceding mind-moments!',
          counterReply: 'Dharmakīrti replies that intoxication in alcohol remains strictly *physical chemical interaction* observable externally—unlike non-spatial luminous reflexivity (`svasaṃvedana`), which never emerges from spatial geometric re-arrangements alone.',
          simpleSummaryHi:
            'बौद्ध परंपरा (*Jinpa 2020*) के अनुसार हर क्षणिक घटना के लिए एक समान स्वभाव वाला **substantial cause (*upādāna-kāraṇa*)** और सहायक कारण (*sahakāri-pratyaya*) चाहिए। मन (**citta**) का स्वभाव स्पष्ट और जानने वाला (*gsal zhing rig pa*) है जिसमें कोई जड़ भौतिक भार नहीं होता, इसलिए दिमाग़ के भौतिक तत्व सिर्फ सहायक हो सकते हैं पर वे मन का मूल कारण नहीं बन सकते—मन का मूल कारण पिछला मन का ही क्षण है। Cārvāka कहते हैं कि जौ और खमीर से नशा पैदा होता है वैसे ही शरीर से चेतना बनती है, पर Dharmakīrti जवाब देते हैं कि नशा तो बाहर दिखने वाला रासायनिक बदलाव है, जबकि मन का बिना जगह घेरे जानना उससे बिल्कुल अलग है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Mano-Mātra & Saṅkalpa (Yoga-Vāsiṣṭha)',
          tradition: 'Non-Dual Idealism (Yoga-Vāsiṣṭha)',
          literalMeaning: 'Universe composed solely of conceptualizing mind-imagination',
          technicalMeaning: 'Teaching (*"manomātram idaṃ jagat"*) that empirical space, body, and world-suffering arise from repetitive **vāsanās** and **saṅkalpa** (`conceptual construction`) inside Pure *Cit*, overcome via *Pauruṣa* and *Amanastā*.',
          simpleMeaningHi:
            '*Yoga-Vāsiṣṭha* की शिक्षा **Mano-Mātra** (’यह जगत मन की ही रचना है’) बताती है कि संसार और दुख बार-बार की **vāsanās** और **saṅkalpa** से बनते हैं, जिन्हें अंधे भाग्य (*Daiva*) के बजाय **Pauruṣa** (सजग प्रयास) से जीता जाता है।',
          contrastTerm: 'Nyāya External Physical Pluralism',
          sourceAnchor: 'Yoga-Vāsiṣṭha-Mahārāmāyaṇa; Atreya (1936)',
        },
        {
          term: 'Antaḥkaraṇa-Vṛtti & Threefold Caitanya',
          tradition: 'Advaita Epistemology (Vedāntaparibhāṣā Ch. I)',
          literalMeaning: 'Outgoing mental modification aligning consciousness',
          technicalMeaning: 'Like tank water assuming a field’s shape, *antaḥkaraṇa* streams outward through sense organs to match the object’s form, fusing **Pramāṇa-caitanya** with **Viṣaya-caitanya** (*and rejecting Manas as an Indriya!*).',
          simpleMeaningHi:
            '**Antaḥkaraṇa-Vṛtti** का मतलब है कि जैसे तालाब का पानी नाली से खेत में जाकर उसका आकार लेता है, वैसे ही *antaḥkaraṇa* इंद्रिय से बाहर जाकर वस्तु का रूप लेता है और **Pramāṇa** व **Viṣaya-caitanya** को एक कर देता है।',
          contrastTerm: 'Nyāya Sense-Ray (`Prāpyakāritva` without outgoing `Vṛtti`)',
          sourceAnchor: 'Dharmarāja Adhvarin, Vedāntaparibhāṣā, Ch. I',
        },
        {
          term: 'Citta as Clarity and Knowing (Gsal zhing rig pa)',
          tradition: 'Indian Buddhist Mind Science (Jinpa 2020, Ch. 1)',
          literalMeaning: 'Luminous non-obstructive awareness of objects',
          technicalMeaning: 'Standard Buddhist definition of primary mind (*citta/vijñāna*) across **six sensory/mental channels**—neither physical matter nor eternal *Ātman*, strictly intentional and momentary.',
          simpleMeaningHi:
            'बौद्ध दर्शन में **Citta** को **clarity और knowing (*gsal zhing rig pa*)** कहा जाता है—यह न तो भौतिक दिमाग़ का मांस है और न ही कोई शाश्वत *Ātman*, बल्कि क्षणिक जागरूक धारा है।',
          contrastTerm: 'Nyāya Eternal *Ātman* / Cārvāka Element-Emergence',
          sourceAnchor: 'Thupten Jinpa, Science and Philosophy in the Indian Buddhist Classics (2020), Ch. 1',
        },
        {
          term: 'Citta vs. Caittas (51 Mental Factors)',
          tradition: 'Abhidharma & Yogācāra Taxonomy (Jinpa 2020)',
          literalMeaning: 'Primary awareness vs. accompanying mental attitudes',
          technicalMeaning: '**Citta** grasps the bare overall object (`blue cup`), while **caittas** (including 5 omnipresent factors: *feeling, discrimination, intention, contact, attention*) specify affective, ethical, and attentional stances.',
          simpleMeaningHi:
            'बौद्ध मनोविज्ञान में **Citta** (primary mind) किसी वस्तु की मोटी पहचान पकड़ता है, जबकि **51 Caittas** (mental factors) उसमें जुड़े सुख-दुख, ध्यान, करुणा या क्रोध जैसे गुणों को जोड़ते हैं।',
          contrastTerm: 'Monolithic Undivided Soul-Action',
          sourceAnchor: 'Jinpa (2020), Vol. II, Ch. 1',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: CRITICISM OF THE CONCEPT OF MIND IN INDIAN TRADITIONS
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Criticism of the Concept of Mind in Indian Traditions',
      whatThisUnitCovers:
        'This unit examines India’s deepest cross-school critiques of mind and selfhood: **(1) Udayana’s *Ātmatattvaviveka*** and **Kisor Kumar Chakrabarti’s Appendix (2001, pp. 219–276)** staging the epic **Nyāya vs. Buddhist debate over *Ātman*, Momentariness (*Kṣaṇikavāda*), Memory/Recognition (*Pratyabhijñā*), and Apperception (*Anuvyavasāya*)**, paired with **(2) B. L. Atreya’s (1936)** analysis of **Yoga-Vāsiṣṭha’s self-dissolving critique of *manas* and ego**. *(Strengthened by Suggested Readings on Vasubandhu’s `Abhidharmakośa` critique of Pudgalavāda & `Milindapañha`.)*',
      simpleIntro:
        'Think of a river you visited ten years ago: every drop of water has moved on, yet we still call it the same river. Buddhist thinkers say your mind works just like that—a fast stream of connected thoughts with no permanent owner (anātman). Yet Hindu Nyāya philosophers strongly disagree: if there were no lasting self owning yesterday’s memories and today’s hopes, how could you recognize yourself or be responsible for past promises? In this unit, we watch Udayana battle Buddhist momentariness, explore how we know our own thoughts, and hear Yoga-Vāsiṣṭha’s radical claim that the ego-mind itself must be seen through.',
      simpleIntroHi:
        'दस साल पहले देखी किसी नदी के बारे में सोचिए: उसका हर कतरा बहकर आगे जा चुका है, फिर भी हम उसे वही नदी कहते हैं। बौद्ध विचारक कहते हैं कि हमारा मन भी बस ऐसा ही है—जुड़े हुए विचारों की एक तेज़ धारा, जिसका कोई स्थायी मालिक (**anātman**) नहीं है। लेकिन **Nyāya** के **Udayana** इस पर कड़ी आपत्ति जताते हैं: अगर कल की यादों और आज के इरादों को थामने वाला कोई एक स्थायी **Self (Ātman)** न हो, तो आप खुद को पहचानेंगे कैसे और पुराने वादों या कर्मों के जिम्मेदार कौन होंगे? इस unit में हम इसी जंग के साथ खुद के विचारों को जानने का तरीका और **Yoga-Vāsiṣṭha** द्वारा अहं-मन की पूरी आलोचना देखते हैं।',
      readingGuides: [
        {
          citation: 'B. L. Atreya (1936) — The Philosophy of the Yoga-Vāsiṣṭha',
          simpleTakeaway:
            'Atreya offers a clear, systematic map of the massive Yoga-Vāsiṣṭha, showing why it critiques our ordinary idea of a solid little ’me’ inside the head. What we call ’mind’ is not a permanent thing, but a restless habit of craving and imagining—and once you see how it builds problems out of thin air, its tyranny loses its grip.',
          deepInsight:
            'Atreya synthesizes the Yoga-Vāsiṣṭha’s anti-realist critique of manas and ahaṃkāra (ego-sense), contrasting its ajātivāda (doctrine of non-origination) and jīvanmukti ideal with realist Nyāya-Vaiśeṣika and dualistic Sāṃkhya. He elucidates how saṃkalpa (volitional conceptualization) generates spatio-temporal worlds and why deconstructing manas constitutes direct liberation.',
          simpleTakeawayHi:
            'Atreya विशाल **Yoga-Vāsiṣṭha** का एक साफ नक्शा देते हैं और दिखाते हैं कि वह सिर के अंदर बैठे किसी ठोस छोटे ’मैं’ के हमारे आम खयाल को क्यों तोड़ता है। जिसे हम ’मन’ कहते हैं वह कोई स्थायी वस्तु नहीं, बल्कि इच्छा और कल्पना करने की एक बेचैन आदत है—और एक बार जब आप देख लेते हैं कि वह हवा से समस्याएं कैसे गढ़ता है, तो उसका दबाव खुद ढीला पड़ जाता है।',
          deepInsightHi:
            'Atreya **Yoga-Vāsiṣṭha** के **manas** व **ahaṃkāra** (ego-sense) के यथार्थवाद-विरोधी खंडन को समेटते हैं, और इसके **ajātivāda** व **jīvanmukti** आदर्श की तुलना Nyāya-Vaiśeṣika व सांख्य से करते हैं। वे साफ करते हैं कि कैसे **saṃkalpa** देश-काल की दुनिया रचता है और मन को विघटित करना ही प्रत्यक्ष मुक्ति है।',
        },
        {
          citation: 'Udayana — Ātmatattvaviveka (Dinanatha Tripathi Ed., 1989, Section on Self)',
          simpleTakeaway:
            'Udayana plays defense attorney for the enduring soul (Ātman) against Buddhist critics who say you are only a chain of momentary flashes. Imagine hearing a word: when you hear the last syllable, how do you connect it to the first? Udayana insists memory, recognition (’I am the one who saw that’), and moral accountability make no sense unless one steady self endures through change.',
          deepInsight:
            'In Ātmatattvaviveka (’Discourse on the Reality of the Self’), Udayana systematically refutes Buddhist kṣaṇabhaṅgavāda (universal momentariness) and nairātmyavāda (no-self). Analyzing cross-temporal recognition (pratyabhijñā), causal ownership of memory (smṛti), and karmic desert, he argues that a mere causal continuum (santāna) cannot ground unified phenomenal synthesis (ekapratisandhāna).',
          simpleTakeawayHi:
            'Udayana बौद्ध आलोचकों के खिलाफ एक स्थायी आत्मा (**Ātman**) के वकील की तरह खड़े होते हैं, जो कहते हैं कि आप बस क्षणिक चमक के एक सिलसिले हैं। सोचिए कोई शब्द सुनते समय जब आखिरी अक्षर आता है, तो आप उसे पहले अक्षर से जोड़ते कैसे हैं? Udayana अड़ जाते हैं कि याददाश्त, पहचान (’मैं वही हूँ जिसने वह देखा था’) और नैतिक जिम्मेदारी किसी एक टिकने वाले **Self** के बिना नामुमकिन हैं।',
          deepInsightHi:
            '**Ātmatattvaviveka** में Udayana बौद्ध **kṣaṇabhaṅgavāda** (सार्वभौमिक क्षणिकवाद) और **nairātmyavāda** (अनात्मवाद) का व्यवस्थित खंडन करते हैं। वे काल के पार होने वाली पहचान (**pratyabhijñā**), स्मृति (**smṛti**) के स्वामित्व और कर्म-फल का विश्लेषण करके तर्क देते हैं कि केवल कारणों की धारा (**santāna**) एकीकृत अनुभव (**ekapratisandhāna**) नहीं दे सकती।',
        },
        {
          citation: 'Kisor Kumar Chakrabarti (2001) — Classical Indian Philosophy of Mind (Appendix, pp. 219–276)',
          simpleTakeaway:
            'How do you know that you are currently happy or seeing blue? Some Indian thinkers say every thought shines its own flashlight on itself (self-luminosity), while Nyāya thinkers say a second quick thought looks back at the first (after-cognition). Chakrabarti unpacks this debate alongside modern ’bundle’ theories of self, showing how Indian arguments sharpen contemporary philosophy of mind.',
          deepInsight:
            'Chakrabarti’s Appendix analyzes the epistemological dispute between Nyāya anuvyavasāya (higher-order reflective apperception) and Advaita/Prābhākara/Buddhist svaprakāśa (intrinsic self-luminosity). Bringing Udayana and Nyāya into dialogue with Humean and Parfitian bundle theories, he evaluates whether ownerless mental streams can coherently account for memory attribution and diachronic personal identity.',
          simpleTakeawayHi:
            'आपको कैसे पता चलता है कि आप इस वक्त खुश हैं या नीला रंग देख रहे हैं? कुछ भारतीय चिंतक कहते हैं कि हर विचार खुद पर अपनी टॉर्च चमकाता है (**self-luminosity**), जबकि **Nyāya** कहता है कि एक दूसरा तुरंत आने वाला विचार पहले वाले को पीछे मुड़कर देखता है (**after-cognition**)। Chakrabarti इस बहस को आधुनिक Hume और Parfit के ’bundle theory’ विवाद से जोड़ते हैं।',
          deepInsightHi:
            'Chakrabarti का Appendix Nyāya के **anuvyavasāya** (higher-order apperception) और Advaita/Prābhākara/बौद्ध **svaprakāśa** (स्व-प्रकाश) के ज्ञानमीमांसीय विवाद का विश्लेषण करता है। Udayana को Hume और Parfit के सामने रखकर वे जांचते हैं कि क्या बिना मालिक वाली मानसिक धाराएं स्मृति और **diachronic personal identity** को संभाल सकती हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Udayana’s Ātmatattvaviveka: Defending Enduring Self Against Buddhist Momentariness',
          tier: 'Basic',
          simpleBasicsHi:
            'दसवीं सदी के Nyāya दार्शनिक **Udayana** अपने ग्रंथ **Ātmatattvaviveka** में बौद्ध क्षणिकवाद (**Kṣaṇikavāda**) और **Anātmavāda** पर सीधा हमला करते हैं। मान लीजिए सोमवार को ’व्यक्ति 1’ ने खट्टा नींबू खाया और तुरंत हमेशा के लिए गायब हो गया, और मंगलवार को सिर्फ उसकी फोटो लेकर ’व्यक्ति 2’ आ गया—क्या व्यक्ति 2 सच में कह सकता है ’मैंने कल नींबू खाया था’? Udayana के अनुसार याददाश्त और पहचान के लिए एक स्थायी **Ātman** का होना जरूरी है।',
          simpleDeepHi:
            'Udayana तीन बड़े तर्क रखते हैं: (1) **Smṛti और Pratyabhijñā** (एक ही देखने वाले के बिना कल की चीज आज पहचानी नहीं जा सकती); (2) **Cross-sensory synthesis** (जिसे आंखों से देखा उसे हाथ से छूकर एक ही मानना); और (3) **नैतिक न्याय** (अगर करने वाला पल भर में खत्म हो गया, तो फल किसी और को मिलेगा—**kṛta-nāśa** और **akṛtābhyāgama**)। इसलिए क्षणिक विचार स्थायी **Ātman** के ही गुण (**guṇa**) हैं।',
          layer1_whatIsIt:
            'In his towering polemical masterpiece **Ātmatattvaviveka** (*"Discrimination of the Reality of the Self"*, with *Tātparya* commentary; plus **Chakrabarti 2001 Appendix**), tenth-century Nyāya philosopher **Udayana** mounts a surgical counter-attack against Buddhist **No-Self (*Anātmavāda*)** and **Universal Momentariness (*Kṣaṇikavāda*)**. Buddhism claims there is **no enduring self or stable mind-owner**, only rapid firecrackers of momentary awarenesses (`citta-santāna`) linked causally like falling dominoes. Udayana proves that if no enduring **Ātman** bridges moments, **memory, cross-sensory recognition (*pratyabhijñā*), desire, and moral karmic justice collapse completely**!',
          layer2_whyItMattersAndAnalogy:
            'Imagine two totally separate strangers standing in line: **Stranger 1** eats a bitter lemon on Monday and immediately vanishes forever (`momentary flash`!). **Stranger 2** appears on Tuesday inheriting Stranger 1’s faint photo album. Can Stranger 2 truthfully think: ***"This very fruit I am touching right now with my fingers is the exact same fruit *I* saw yesterday with my eyes!"*** (**Pratyabhijñā / Cross-Modal Synthesis**)? **No!** Stranger 2 only heard second-hand about what *someone else* saw! Udayana argues our daily unified memory, recognition (`"So ’yam"` — *"That very Devadatta is this man!"*), and cross-sensory integration (`seeing & touching one mango simultaneously`) are **impossible unless one single persistent *Ātman*** experiences *both* earlier and later moments!',
          layer3_deepMechanism:
            'Trace **Udayana’s three classic arguments** against Buddhism in *Ātmatattvaviveka*:\n**(1) Cross-Moment Memory & Recognition (*Smṛti* & *Pratyabhijñā*):** A memory of yesterday’s fire occurs strictly to **the same conscious agent** who originally perceived yesterday’s fire (*ekāśrayatva*: same experiential locus!). Saying *"a causal chain (`santāna`) passes impressions forward like a student copying a professor’s notebook"* fails because the student still thinks *"My teacher saw X,"* NEVER ***"I saw X"***! Worse, a **single cognitive moment cannot even notice its own fleeting existence** (`without enduring longer than one mathematical point!`).\n**(2) Cross-Sensory Integration (*Eka-pratisandhāna*):** When you see a crimson round apple (*eye*) and instantly feel cool hardness (*skin*), uniting sight and touch under *"The very same thing I see, I now touch"* proves **one common owner distinct from perishable eye, skin, and flickering cognitions**.\n**(3) Agency & Moral Karmic Desert (`Kṛta-hāna` & `Akṛtābhyāgama`):** Under pure momentariness (`Kṣaṇikavāda`), **the agent who committed the virtuous/evil act perished in that exact instant** (`loss of earned deed — *kṛta-nāśa*`), while **a completely different successor cognition receives the reward/punishment** (`reaping unearned fruit — *akṛtābhyāgama*`)! Only an enduring **Ātman** preserves moral desert and liberated identity (*mukti*).',
          layer4_dialecticalObjections:
            'Buddhist philosophers (**Vasubandhu’s *Abhidharmakośa*** & **Nāgasena in *Milindapañha***, *Suggested Readings*) respond boldly to Udayana: **(1) *Chariot / Flame / Stream Analogy*:** Just as one flickering **candle-flame** across 10 hours has zero unchanging core-substance (*constantly burning fresh wax each microsecond*), yet genuinely burns *one continuous chain* lighting the room—and **milk turning into curds** cleanly transfers causal efficiency without remaining unchanged milk!—**continuous causal series (*santāna*)** explain memory (`vāsanā` causal imprint from moment `t₁` directly causing `"I"`-habit in `t₂`!) and karmic ripening *without violating impermanence*! **(2)** Worse, Vasubandhu points against Nyāya: **if eternal *Ātman* never changes internally (*nitya*), how could it EVER change from ignorant bondage (`saṃsāra`) to enlightened freedom (`mokṣa`)?!** Unchanging statues can never learn!',
          layer5_expertFrontierAndTrap:
            'Essential Nyāya–Buddhist Technical Nuance: **Notice *why* Nyāya still agrees with Buddhism that *cognitions (`jñāna`)* are fleeting/momentary while *disagreeing* over the owner!** Look closely: **Nyāya is NOT Vedānta!** Nyāya holds *cognitions, pleasures, and desires* are **impermanent passing qualities (`guṇas`) lasting roughly 2–3 moments**, yet insists **transitory qualities cannot float unowned (`guṇas require a permanent *dravya* substratum — Ātman!`)**—precisely targeting Buddhist **bundle-theory** (`cognitions without any enduring dravya-substratum`)!',
          primarySource: 'Udayana, Ātmatattvaviveka (1989); K. K. Chakrabarti (2001), Appendix pp. 219–276',
          recallAnchor: 'Udayana vs. Buddhists: **Memory/Recognition (`Pratyabhijñā`)** + **Cross-Sensory Synthesis** + **Moral Desert (`Kṛta-nāśa / Akṛtābhyāgama`)** require enduring **Ātman** supporting fleeting **guṇa-cognitions**.',
        },
        {
          id: 'u3_c2',
          name: 'Chakrabarti (2001 Appendix): Ownership, Anuvyavasāya vs. Self-Luminosity & Bundle Debates',
          tier: 'Advanced',
          simpleBasicsHi:
            'हम अपने ही विचारों को कैसे जानते हैं? **Chakrabarti (2001 Appendix)** में **Nyāya** की तुलना किसी चाकू या आंख से करता है—चाकू सब कुछ काटता है पर खुद अपने ब्लेड को नहीं काट सकता; इसलिए पहला ज्ञान (’यह घड़ा है’ = **vyavasāya**) अपने आप को नहीं जानता, बल्कि तुरंत बाद आने वाला दूसरा अंदरूनी ज्ञान (’मैं जानता हूँ कि मैं घड़ा देख रहा हूँ’ = **anuvyavasāya**) उसे पकड़ता है। इसके उलट **बौद्ध और अद्वैत** चिंतक ज्ञान को दीपक जैसा **स्व-प्रकाश (svaprakāśa)** मानते हैं।',
          simpleDeepHi:
            'जब **svaprakāśa** वाले पूछते हैं कि क्या हर ज्ञान को जानने के लिए एक और ज्ञान की अंतहीन कतार (**anavasthā**) नहीं लगेगी? तो Nyāya जवाब देता है कि दूसरा ज्ञान वैकल्पिक है—घड़ा पहले ही जान लिया गया, इसलिए अंतहीन कतार जरूरी नहीं। साथ ही Appendix में **Udayana** और आधुनिक **bundle theories** (Hume, Parfit) के बीच भी तुलना होती है कि बिना स्वामी के स्मृति कैसे जुड़ेगी।',
          layer1_whatIsIt:
            'In the rich **Appendix (pp. 219–276)** of *Classical Indian Philosophy of Mind*, **Kisor Kumar Chakrabarti** traces deep analytical battles between **Nyāya Dualism** and **Indian Buddhism** over **how we know our own minds**: **Nyāya** argues every first-order cognition (`vyavasāya`: *"This is a pot"*) is *not* self-illuminating—it must be grasped retroactively by a **second-order internal perception (*anuvyavasāya*: `"I know that I know this pot"`)** mediated by *manas*! **Buddhists (`Dignāga/Dharmakīrti`) and Advaitins**, conversely, defend **self-luminosity (*svaprakāśa / svasaṃvedana*)** (`a cognition lights up *itself* simultaneously with lighting up the pot, like a lamp`)!',
          layer2_whyItMattersAndAnalogy:
            'Think about looking at a dark painting under a **flashlight beam**: **Nyāya (`Parataḥ-prakāśa / Anuvyavasāya`)** argues *consciousness works like an eye or scalpel*: a knife cuts vegetables cleanly yet **cannot cut its own blade**, and an eye sees lamps yet needs a mirror (`a second reflective cognition`) to see itself! Thus, experiencing joy doesn’t automatically prove *self-reflection*: first **`vyavasāya`** (`"Pot!"`), then millisecond-two **`anuvyavasāya`** (`"I am aware of perceiving a pot!"`). **Buddhists/Advaitins (`Svaprakāśa`)** jump in with a sharp infinite regress threat: *"Wait—if Cognition-1 needs Cognition-2 (`anuvyavasāya`) to become conscious, doesn’t Cognition-2 stay unconscious unless grasped by Cognition-3... launching an endless ladder (`anavasthā`)?!"*',
          layer3_deepMechanism:
            'Compare the **two master debates** inside Chakrabarti’s Appendix (`pp. 219–276`):\n**(1) *Anuvyavasāya* vs. *Svaprakāśa* (Reflexivity Debate):**\n- **Nyāya Reply to Infinite Regress (*Anavasthā*):** No endless ladder exists! Cognition-1 (`"Pot!"`) achieves its whole goal (`illuminating the pot`) *completely* without anyone needing to know Cognition-1; **Cognition-2 (`anuvyavasāya`: `"I know the pot"`) arises *only optionally* whenever curiosity prompts introspection**, needing no Cognition-3 unless one chooses to reflect further!\n- **Buddhist Counter (`Dignāga’s Memory Argument`):** Notice how we recall *not only* yesterday’s sunset (`object`), **but also *having seen* yesterday’s sunset (`subject-cognition`)** without explicitly running double introspection at the time—proving **reflexive self-awareness (*svasaṃvedana*)** accompanied every experience natively!\n**(2) Vasubandhu’s Twofold Critique (`Abhidharmakośa`, Ch. IX *Pudgalaviniścaya* — Suggested Reading):** Vasubandhu demolishes *both* **Nyāya’s eternal *Ātman*** AND the **Pudgalavādin Buddhist sect’s** *"inexpressible Person (`Pudgala`) neither identical with nor different from the 5 aggregates (`skandhas`)"*—arguing anything utterly neither identical nor distinct from causal aggregates (`like "fire vs. fuel"`) collapses into nominal convention (**prajñapti-sat**), never real substantial existence (**dravya-sat**)!',
          layer4_dialecticalObjections:
            'Modern analytic philosophers (**Derek Parfit**, cited right in Suggested Reading #12 alongside **Ananya Basu**) notice stunning convergence between **Vasubandhu’s Buddhist reductionism** and Parfit’s *Reasons and Persons*: personal identity over time isn’t a deep indivisible Cartesian/Nyāya Pearl (`Ātman`)—it is simply **psychological continuity (`Relation R`)** inside evolving causal bundles (`skandhas`), which paradoxically *reduces narcissistic dread of death*! Meanwhile, Nyāya defenders (**Chakrabarti, Ganeri**) push back sharply: Parfit’s impersonal `"thoughts just think themselves"` strips *first-person experiential ownership* (**"mineness"**) needed to ground rational coherence and moral agency.',
          layer5_expertFrontierAndTrap:
            'Surgical Distinction (`Chakrabarti Appendix`): **NEVER confuse Nyāya’s *Parataḥ-prakāśa (`Anuvyavasāya`)* with Advaita’s *Svaprakāśa*!** Notice BOTH Nyāya and Advaita affirm an enduring **Ātman** against Buddhism, YET divide sharply over **whether a cognition illuminates *itself* automatically**: **Advaita & Yogācāra Buddhists agree on *Svaprakāśa* (`self-luminosity`)**, whereas **Nyāya sides against *Svaprakāśa***—insisting cognitions are revealed purely by a **subsequent second-order `anuvyavasāya`** (`"just as an eye sees outward colors yet needs a mirror to glimpse itself"`)!',
          primarySource: 'Kisor Kumar Chakrabarti (2001), Appendix pp. 219–276; Vasubandhu (Suggested Readings #8, #15)',
          recallAnchor: '**Anuvyavasāya (`Nyāya`)** = 2nd-order introspection grasps Cognition-1 (`no regress since optional`) vs. **Svaprakāśa (`Buddhist/Advaita`)** = self-luminous awareness (`lamp lighting itself + pot`).',
        },
        {
          id: 'u3_c3',
          name: 'Critique of Manas & Ego in Mahā Rāmāyaṇa / Yoga-Vāsiṣṭha (Atreya 1936)',
          tier: 'Expert',
          simpleBasicsHi:
            'Atreya (1936) दिखाते हैं कि **Yoga-Vāsiṣṭha** न तो Nyāya की तरह **manas** को एक अमर अणु मानता है और न ही उसे कोई ठोस चीज़। सोचिए रेगिस्तान की मरीचिका या अंधेरे में रस्सी के सांप को लेकर दो लोग लड़ें कि वह किस पदार्थ से बना है—असली बात यह है कि वह सांप है ही नहीं! इसी तरह **manas** और **ahaṅkāra** (अहंकार) केवल भटकती हुई कल्पना (**saṅkalpa**) के नाम हैं, जिनका अलग कोई अस्तित्व नहीं।',
          simpleDeepHi:
            'जैसे बहुत से पेड़ों के अलावा ’जंगल’ नाम की कोई अलग चीज़ नहीं होती, वैसे ही इच्छाओं की हलचल (**spanda**) के अलावा कोई ’मन’ नहीं है। लेकिन इसे मिटाने का रास्ता किसी बाहरी ताकत से लड़ना नहीं, बल्कि **Kaṭaka-nut** (जो पानी की गंदगी को नीचे बैठाकर खुद भी बैठ जाती है) या कांटे से कांटा निकालने जैसी **Vicāra** (तर्कपूर्ण आत्म-जांच) है, जिससे **Ahaṅkāra** शांत होकर सहज **Jīvanmukti** मिलती है।',
          layer1_whatIsIt:
            'Examining the third Unit 3 topic (**"Critique in Mahā Rāmāyaṇa"** via **B. L. Atreya’s 1936** classic *The Philosophy of the Yoga-Vasishtha*), **Yoga-Vāsiṣṭha** turns critical analysis **against the very existence of *Manas* and Ego (*Ahaṅkāra*)**! Paradoxically, **unlike Nyāya** (which turns *manas* into an eternal atomic brick!) and **unlike psychological Buddhism** (which keeps purifying *citta* within karmic streams), Vasiṣṭha deconstructs *manas* itself as a **non-existent ghost**—comparable to *"a castle built in the evening sky (*gandharva-nagara*)"* or *"the blue color seen in clear empty space"*—whose power evaporates completely under fearless rational scrutiny (**vicāra**)!',
          layer2_whyItMattersAndAnalogy:
            'Look at the classic Indian optical illusion of **"mirage-water in desert sand"** or **"the fearful snake curled in twilight rope"**: suppose two scientists argue heatedly—one claiming the snake is *"a real eternal atom"* and the other claiming *"it’s a fast stream of sequential snake-scales"*—without ever shining a flashlight to inspect the **bare rope**! **Yoga-Vāsiṣṭha** smiles at both Nyāya and Abhidharma disputes: **`Manas` and individual `Ego` are the phantom snake!** Notice how fragile ego-anxiety actually is: when someone investigates persistently **`"Who am I that suffers—is this worrying ’I’ inside skin, bone, blood, or passing thoughts?"`**, the restless conceptualizer (*manas*) finds zero solid footing and quietly dissolves into serene luminous **Ātman / Cit** (**manonāśa**)!',
          layer3_deepMechanism:
            'Trace **Atreya’s (1936)** account of *Yoga-Vāsiṣṭha*’s radical **double critique**:\n**(1) Critique of *Manas*’s Ontological Reality (`Vaitathya`):** Vasiṣṭha analyzes *manas* as **purely functional restlessness** (`spanda` / craving *saṅkalpa*) rather than an actual substance: *"When there is conceptualizing desire (`saṅkalpa`), there is `manas`; when desire ceases completely, no entity called `manas` remains anywhere!"* Just as **"a forest" exists *solely* as clustered trees** (`no separate thing called "forest"`), **`manas` exists *solely* as fleeting anxious thoughts**—expose the thought-habits through **vicāra** (*self-inquiry*), and the separate prison-warden vanishes!\n**(2) Critique of Bodily Identification & Personal Agency (*Ahaṅkāra*):** Because individual ego (`jīva`) merges two incompatible poles (`pure unchanging Witness-Cit` + `perishable physical body`), *Ahaṅkāra* is a **living illusion (*cidābhāsa / false knot, cit-jaḍa-granthi*)**—producing artificial fear (`"I am dying!"`) whenever the physical frame shifts.\n**(3) Difference Between *Svarūpa-Manonāśa* (Dissolving Illusion While Living) and *Arūpa-Manonāśa* (Post-Mortem):** In this life (*jīvanmukti*), wise sages still communicate, teach, and govern cleanly using **transmuted peaceful mind (*sattva-śuddha* — "cooked seeds that never sprout binding rebirth")**—meaning Vasiṣṭha critiques **ego-bound conceptual clinging**, NOT active intelligent compassion!',
          layer4_dialecticalObjections:
            '**Engaged Action & Pragmatic Realists** challenge *Yoga-Vāsiṣṭha’s* dismantling of *manas*: if **both** `suffering manas` AND `discriminating intellect (vicāra)` sit inside illusory mental constructions, **how can an illusory mind use illusory inquiry to awaken into real timeless Brahman** (*"can a dream-sword truly wake up a sleeping dreamer?!"*)? Atreya cites Vasiṣṭha’s classic Indian reply (**Kaṭaka-reṇu / Soap-nut Powder** & **Thorn-Removing-Thorn** analogies): clearing muddy water requires throwing **clearing-nut (*kataka*) powder**, which binds impurities AND **settles cleanly out of sight alongside the mud**—just as *vicāra* cancels false *manas* and falls peacefully silent!',
          layer5_expertFrontierAndTrap:
            'Essential Distinction (*Atreya 1936*): **Keep *Yoga-Vāsiṣṭha’s* Non-Dual Critique distinct from Patañjali Yoga’s Dualist suppression (`Citta-vṛtti-nirodha`)!** While Patañjali Yoga sees *Citta* (`Prakṛti`) and *Puruṣa* as **two permanently separate eternal realities** (*so freeing Puruṣa requires isolating Puruṣa back from real Prakṛti*), *Yoga-Vāsiṣṭha* insists **no second dead *Prakṛti* exists outside Consciousness**—the apparent *manas/world* literally *is* sparkling **Cit itself** misconstrued by dualistic habit!',
          primarySource: 'B. L. Atreya, The Philosophy of the Yoga-Vasishtha (1936); Mahā Rāmāyaṇa / Yoga-Vāsiṣṭha',
          recallAnchor: 'Vasiṣṭha critiques *Manas* as **forest-without-separate-tree** (`saṅkalpa` illusion); **Kaṭaka-nut / Thorn-by-thorn** inquiry (**Vicāra**) dissolves *Ahaṅkāra* into active serene **Jīvanmukti**.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Udayana’s Cross-Temporal Synthesis Proof Refuting Buddhist Momentariness',
          proponent: 'Udayana (analyzed by Chakrabarti 2001, Appendix)',
          sourceWork: 'Ātmatattvaviveka (1989); Classical Indian Philosophy of Mind (2001, pp. 219–276)',
          premises: [
            'P1: Everyday personal experience exhibits real **recollection (*smṛti*)** and **recognition (*pratyabhijñā*)** (`"The very person I saw yesterday is standing here today"`), alongside **cross-sensory unification** (`"I simultaneously touch what I see"`).',
            'P2: Under strict **Buddhist Momentariness (*Kṣaṇikavāda*)**, yesterday’s visual cognition vanished completely at `t₁` and today’s cognition is a wholly new discrete mental entity arising at `t₂` (`no common enduring perceiver across t₁ and t₂`).',
            'P3: One distinct entity (`cognition at t₂`) can no more directly recognize *"I myself experienced t₁"* than Devadatta can directly remember what Yajñadatta tasted—nor could karmic fruit belong justly to its real doer (`kṛta-nāśa`).',
          ],
          bridgeRule: 'Single-Substratum Ownership Rule (*Ekāśrayatva*): Trans-temporal first-person recollection and karmic responsibility presuppose one enduring **dravya-substratum (Ātman)** supporting passing cognitive qualities.',
          conclusion: 'C: Buddhist momentariness and selfless stream-theory collapse; mind requires a persistent, non-momentary **Self (*Ātman*)** distinct from momentary cognitions.',
          classicObjection: 'Vasubandhu and Nāgasena (*Abhidharmakośa* & *Milindapañha*) maintain **causal series (*santāna*)** propagate imprinted dispositions (`vāsanā` like flame-to-flame or seed-to-fruit) explaining memory and karma cleanly without an unchanging eternal block (*Ātman*).',
          counterReply: 'Udayana retorts that causal *influence* (`teacher handing notes to pupil`) still accounts only for *similar external knowledge*, never irreducible **first-person identity (`"I myself lived yesterday"`)**!',
          simpleSummaryHi:
            'Udayana (*Ātmatattvaviveka*) तर्क देते हैं कि हमें ’मैंने कल जिसे देखा था आज भी वही देख रहा हूँ’ जैसी स्मृति (*smṛti*) और पहचान (**pratyabhijñā**) होती है। अगर बौद्ध **Momentariness (*Kṣaṇikavāda*)** मानें तो कल का ज्ञान तुरंत नष्ट हो गया और आज का ज्ञान बिल्कुल नई चीज़ है—तब एक क्षण दूसरे का अनुभव वैसे ही याद नहीं कर सकता जैसे Devadatta को Yajñadatta की बात याद नहीं रहती। Vasubandhu और Nāgasena **santāna** (एक ही मोमबत्ती की लौ या *vāsanā* श्रृंखला) से जवाब देते हैं, पर Udayana कहते हैं कि नोट्स देने वाले गुरु से शिष्य को जानकारी तो मिल सकती है, पर ’मैंने ही देखा था’ वाला एक **Ātman** का मालिकपन नहीं आ सकता।',
        },
        {
          id: 'u3_a2',
          title: 'Advaita / Buddhist Reflexivity (Svaprakāśa) vs. Nyāya Anuvyavasāya',
          proponent: 'Nyāya vs. Buddhist/Advaita (Chakrabarti 2001, Appendix)',
          sourceWork: 'K. K. Chakrabarti, Classical Indian Philosophy of Mind (2001), Appendix',
          premises: [
            'P1 (*Buddhist/Advaita Regress Charge*): If first-order awareness (`C₁: "This is blue"`) is utterly blind to itself and requires a second cognition (`C₂: anuvyavasāya`) to become known, then `C₂` likewise requires `C₃` ad infinitum—else consciousness starts out completely dark (`anavasthā`).',
            'P2 (*Nyāya Counter-Principle*): Visual organs and lamps reveal external shapes (`knife cuts vegetables without cutting itself`); knowing *X* requires no mandatory awareness of the knowing act itself unless intentional reflection occurs.',
            'P3 (*Nyāya Regress-Stop*): Therefore `C₂` (`anuvyavasāya`) arises **only occasionally** via voluntary attention (`manas`) and needs no compulsory `C₃`.',
          ],
          bridgeRule: 'Epistemic Sufficiency vs. Memory Check: While Nyāya blocks formal infinite regress cleanly by making `C₂` *optional*, Buddhists reply we remember **un-introspected perceptions** (`"I remember seeing a horse even when absorbed unreflectively!"`), proving silent reflexivity (`svasaṃvedana`).',
          conclusion: 'C: Nyāya rescues objective realism cleanly via sequential **anuvyavasāya**, whereas Buddhism and Advaita anchor direct subjective self-manifestation via intrinsic **svaprakāśa / svasaṃvedana**.',
          classicObjection: 'Nyāya asks Dignāga: if *one single momentary cognition* splits into *"object-grasping aspect + self-grasping aspect + validator"*, doesn’t that destroy non-composite simplicity inside a single cognitive flash?!',
          counterReply: 'Dharmakīrti replies reflexivity isn’t a violent knife cutting itself—like light shining smoothly on a table **while simultaneously standing visibly illuminated itself**, self-luminosity requires zero self-bifurcation!',
          simpleSummaryHi:
            'बौद्ध और Advaita कहते हैं कि अगर पहले ज्ञान (`C₁: ’यह नीला है’`) को जानने के लिए एक दूसरा ज्ञान (`C₂`) ज़रूरी हो, तो `C₂` को जानने के लिए `C₃` चाहिए होगा और **infinite regress (*anavasthā*)** आ जाएगा। Nyāya जवाब देता है कि जैसे चाकू दूसरों को काटता है खुद को नहीं, वैसे `C₁` बिना खुद को जाने बाहर की चीज़ दिखा देता है, और **anuvyavasāya (`C₂`)** केवल कभी-कभी इच्छा होने पर *manas* से होता है। Nyāya पूछता है कि क्या एक ही क्षणिक ज्ञान में दो हिस्से होने से एकता नहीं टूटती; Dharmakīrti कहते हैं कि यह चाकू की तरह खुद को काटना नहीं बल्कि दीपक की रोशनी की तरह एक साथ मेज़ को भी दिखाना और खुद भी चमकना (**svaprakāśa**) है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Kṣaṇikavāda & Santāna (Momentariness vs. Ātman)',
          tradition: 'Buddhism vs. Udayana’s Ātmatattvaviveka',
          literalMeaning: 'Instantaneous perishability vs. continuous causal stream',
          technicalMeaning: 'Buddhist doctrine denying unchanging permanence (`anything real perishes instantaneously`), attacked by **Udayana** over memory/recognition (**pratyabhijñā**) and karmic justice (**kṛta-nāśa / akṛtābhyāgama**).',
          simpleMeaningHi:
            '**Kṣaṇikavāda** हर चीज़ को पल भर में नष्ट होने वाला मानता है जिसे लगातार चलने वाली **santāna** धारा जोड़ती है; **Udayana** इस पर पहचान (**pratyabhijñā**) और कर्मफल के न्याय को लेकर हमला करते हैं।',
          contrastTerm: 'Nyāya Eternal *Ātman* Supporting Momentary *Guṇas*',
          sourceAnchor: 'Udayana, Ātmatattvaviveka (1989); Chakrabarti Appendix',
        },
        {
          term: 'Anuvyavasāya (Apperceptive After-Cognition)',
          tradition: 'Nyāya Epistemology of Mind (Chakrabarti 2001)',
          literalMeaning: 'Subsequent internal cognition of a prior cognition',
          technicalMeaning: 'Second-order mental perception (`"I know that I know this pot"`) mediated by atomic **manas**, proving first-order *vyavasāya* is **not** intrinsically self-luminous (`parataḥ-prakāśa`).',
          simpleMeaningHi:
            '**Anuvyavasāya** Nyāya का दूसरा ज्ञान (’मैं जानता हूँ कि मैं घड़ा देख रहा हूँ’) है जो *manas* से कभी-कभी होता है; यह मानता है कि पहला ज्ञान अपने आप को खुद नहीं जानता (*parataḥ-prakāśa*)।',
          contrastTerm: 'Svaprakāśa / Svasaṃvedana (Buddhist & Advaita Reflexivity)',
          sourceAnchor: 'Chakrabarti (2001), Appendix pp. 219–276',
        },
        {
          term: 'Pudgalavāda Critique (Vasubandhu’s Kośa IX)',
          tradition: 'Abhidharma Buddhism (Suggested Reading #8)',
          literalMeaning: 'Refutation of an inexpressible "Person" entity',
          technicalMeaning: 'Vasubandhu’s demolition of Buddhist *Pudgalavādins* (*who posited a Person neither same nor distinct from 5 aggregates*): proving *"Person"* is strictly a pragmatic **nominal designation (*prajñapti-sat*)**, never substantial reality.',
          simpleMeaningHi:
            'Vasubandhu (*Kośa IX*) ने **Pudgalavāda** के उस ’Person’ का खंडन किया जो न पाँच स्कंधों से एक है न अलग—उसे असल सत्ता (*dravya-sat*) के बजाय बस एक बोलचाल का नाम (**prajñapti-sat**) साबित किया।',
          contrastTerm: 'Substantial Reality (*Dravya-sat*) / Parfit’s Reductionism',
          sourceAnchor: 'Vasubandhu, Abhidharmakośa Ch. IX; Chakrabarti Appendix',
        },
        {
          term: 'Kaṭaka-Nuṭ Analogy & Svarūpa-Manonāśa',
          tradition: 'Yoga-Vāsiṣṭha Method (Atreya 1936)',
          literalMeaning: 'Clearing-nut precipitating mud and vanishing itself',
          technicalMeaning: 'Illustrates how self-inquiry (**vicāra**) dissolves illusory ego-concepts (*manas*) without leaving dogmatic mind-artifacts behind, transforming active sages into serene **Jīvanmuktas**.',
          simpleMeaningHi:
            '**Kaṭaka-Nut (निर्मली बीज)** का उदाहरण बताता है कि जैसे वह बीज पानी की गंदगी नीचे बैठाकर खुद भी मिट जाता है, वैसे ही **vicāra** झूठे अहंकार को मिटाकर शांत हो जाता है और साधक **Jīvanmukta** बनता है।',
          contrastTerm: 'Passive Post-Mortem Nihilism',
          sourceAnchor: 'B. L. Atreya, The Philosophy of the Yoga-Vasishtha (1936)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: METHODS OF INDIAN PHILOSOPHY OF MIND
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Methods of Indian Philosophy of Mind',
      whatThisUnitCovers:
        'This unit explores **practical, contemplative, medical, acoustic, and tantric methods** for investigating and transforming the Indian mind across **six official syllabus axes**: **(1) Vedic *Yajña-Vidyā* (*Atharvaveda*) & Upaniṣadic *Brahman-Vidyā* (*Muṇḍakopaniṣad* I.2.12, II.1.1–4)**; **(2) *Ṣaḍ-Darśana Ātmavidyā* (`Vidyāraṇya’s *Pañcadaśī* Ch. 1` witnessing consciousness across states & `Atreya Ch. V`)**; **(3) Ayurveda (*Caraka, Suśruta, Atreya* on *sattva–rajas–tamas* mental *doṣas* & psychosomatic balance)**; **(4) *Saṅgīta Ratnākara* (Ch. 6: acoustic *Nāda* yoga)**; and **(5) *Vijñāna Bhairava Tantra* (Ch. 1–3: 112 *dhāraṇā* portals into Cit)**.',
      simpleIntro:
        'Indian thinkers never treated the mind as something you only study in a sterile lab or armchair—they built practical methods to heal, calm, and awaken it! How do you work directly with awareness in daily life? This final unit surveys six rich methods across Indian civilization. We begin with Vedic symbol-meditation and Upaniṣadic self-inquiry (Ātmavidyā), move into Ayurveda’s whole-body approach linking food, mood, and mental health through the three qualities (guṇas), then explore how classical Indian music (Nāda-Brahman) and Tantric breath-and-awareness practices (Vijñāna Bhairava) transform ordinary experience into deep clarity.',
      simpleIntroHi:
        'भारतीय दार्शनिकों ने मन को सिर्फ बंद कमरे या लैब में बहस करने की चीज़ नहीं समझा—उन्होंने उसे शांत करने, ठीक करने और जगाने के सीधे प्रैक्टिकल तरीके बनाए! रोजमर्रा की जिंदगी में हम अपनी जागरूकता पर काम कैसे कर सकते हैं? यह आखिरी unit भारतीय परंपरा के छह समृद्ध रास्ते खोलती है: वेदों की प्रतीक-साधना और **Muṇḍakopaniṣad** व **Pañcadaśī** की आत्म-जांच (**Ātmavidyā**), भोजन, नींद और तीन **guṇas** से मन को संतुलित करने वाला **Ayurveda**, **Saṅgīta Ratnākara** का **Nāda-Brahman**, और सांस के बीच के खाली पल में चेतना पहचानने वाला **Vijñāna Bhairava Tantra**।',
      readingGuides: [
        {
          citation: 'B. L. Atreya (1936) — The Philosophy of the Yoga-Vāsiṣṭha (Ch. V)',
          simpleTakeaway:
            'In Chapter 5, Atreya lays out the practical toolkit the Yoga-Vāsiṣṭha recommends for calming a frantic mind—not through painful repression, but through gentle steady wisdom (jñāna), breath awareness (prāṇa), and dropping compulsive attachment. Think of untangling headphones: pulling harder tightens the knot, whereas patient attention lets it fall loose.',
          deepInsight:
            'Chapter V examines the Yoga-Vāsiṣṭha’s integrated sādhanā combining yukti (rational inquiry), prāṇa-nirodha (regulation of vital breath, treated as co-linked with mental agitation), and vāsanā-kṣaya (attenuation of latent tendencies). It details the seven bhūmikās (stages of wisdom) charting the gradual transition from delusional entanglement to stabilized jīvanmukti.',
          simpleTakeawayHi:
            'Chapter 5 में Atreya **Yoga-Vāsiṣṭha** के बताए प्रैक्टिकल तरीके रखते हैं, जो मन को जबरदस्ती दबाने के बजाय सहज ज्ञान (**jñāna**), सांस पर ध्यान (**prāṇa**) और पुरानी आदतों की पकड़ ढीली करने से शांत करते हैं। उलझे हुए ईयरफोन के तार की तरह: जोर से खींचने पर गांठ और कसती है, लेकिन धीरज से ध्यान देने पर वह खुद खुल जाती है।',
          deepInsightHi:
            'Chapter V **Yoga-Vāsiṣṭha** की समेकित **sādhanā** का विश्लेषण करता है, जिसमें **yukti** (तार्किक जांच), **prāṇa-nirodha** (सांस का नियमन, जिसे मानसिक हलचल से जुड़ा माना गया है) और **vāsanā-kṣaya** (अंतर्निहित संस्कारों का क्षय) मिलते हैं। यह ज्ञान की सात **bhūmikās** (अवस्थाओं) को विस्तार से बताता है जो भ्रम से स्थिर **jīvanmukti** तक ले जाती हैं।',
        },
        {
          citation: 'M. Srinivasa Rau & K. A. Krishnaswamy Aiyar (1912) — Pañcadaśī of Vidyāraṇya (Ch. 1, pp. 1–8)',
          simpleTakeaway:
            'Why does awareness feel completely steady across waking, dreaming, and deep sleep even while everything else changes? Vidyāraṇya uses crisp examples to separate your shifting experiences—like clouds drifting past—from the quiet witness (sākṣī) noticing them all. Chapter 1 gives a gentle step-by-step method of noticing what stays constant inside every changing state.',
          deepInsight:
            'Opening Tattvaviveka (Chapter 1 of Pañcadaśī), Vidyāraṇya employs avasthā-traya-viveka (analysis of the three states: waking, dream, deep sleep) and pañcakośa-viveka to demonstrate that consciousness (saṃvit) is invariant (anuvṛtta) whereas objects and mental states are variable (vyāvṛtta), laying out the Advaitin contemplative method for ātma-vidyā.',
          simpleTakeawayHi:
            'जागते हुए, सपने में और गहरी नींद में सब कुछ बदल जाने के बाद भी भीतर ’कुछ’ एक जैसा क्यों महसूस होता है? **Vidyāraṇya** आसान मिसालों से बादलों की तरह आते-जाते अनुभवों को उस शांत साक्षी (**sākṣī**) से अलग करते हैं जो इन सबको देख रहा है। Chapter 1 हर बदलती स्थिति में स्थिर रहने वाले तत्व को पहचानने की एक सीधी विधि सिखाता है।',
          deepInsightHi:
            '**Pañcadaśī** के पहले chapter (**Tattvaviveka**) की शुरुआत में Vidyāraṇya **avasthā-traya-viveka** (जागृत, स्वप्न, सुषुप्ति का विश्लेषण) और **pañcakośa-viveka** लगाते हैं, यह दिखाने के लिए कि चेतना (**saṃvit**) हर जगह बनी रहती है (**anuvṛtta**) जबकि विषय और मन की दशाएं बदलती रहती हैं (**vyāvṛtta**)।',
        },
        {
          citation: 'Swami Krishnananda (2008) — Muṇḍakopaniṣad (Selected Mantras: I.2.12, II.1.1–2, II.1.4)',
          simpleTakeaway:
            'These famous verses warn that outward rituals alone give only temporary rewards—like shaky rafts on a rough sea. True peace comes from approaching a wise teacher with humility and turning attention inward to the unchanging source from which all minds, senses, and stars spill forth like sparks from one blazing fire.',
          deepInsight:
            'These Muṇḍakopaniṣad passages contrast aparā-vidyā (lower empirical and ritual knowledge) with parā-vidyā (imperishable self-knowledge), using the blazing-fire-and-sparks simile (II.1.1) and cosmic-person imagery (II.1.4) to model contemplative reabsorption of sensory and mental faculties (manas, prāṇa) into non-dual Brahman.',
          simpleTakeawayHi:
            'ये मशहूर मंत्र चेताते हैं कि बाहरी कर्मकांड केवल अस्थायी फल देते हैं—जैसे उफनते समुद्र को पार करने के लिए कमजोर नावें। असली शांति विनम्रता से किसी ज्ञानी गुरु के पास जाकर ध्यान को अंदर उस अविनाशी स्रोत की ओर मोड़ने से मिलती है, जिससे सारे मन, इंद्रियाँ और तारे एक धधकती आग की चिंगारियों की तरह निकलते हैं।',
          deepInsightHi:
            '**Muṇḍakopaniṣad** के ये अंश **aparā-vidyā** (निचला कर्मकांड व व्यावहारिक ज्ञान) की तुलना **parā-vidyā** (अक्षर आत्म-ज्ञान) से करते हैं। आग और चिंगारी की उपमा (II.1.1) और विराट पुरुष की छवि (II.1.4) इंद्रियों व **manas / prāṇa** को अद्वैत **Brahman** में वापस समेटने की ध्यान-प्रक्रिया दिखाती हैं।',
        },
        {
          citation: 'Swami Sadashiva Tirtha & R. C. Uniyal (1998) — Ayurveda Encyclopedia (Chs. 10 & 13)',
          simpleTakeaway:
            'Have you noticed how heavy greasy food makes you sluggish while anxious rushing ruins your digestion? Ayurveda treats mind and body as close partners rather than separate worlds. These chapters explain mental health through three mental qualities—calm clarity (sattva), restless drive (rajas), and dull inertia (tamas)—offering diet, sleep, and lifestyle tools to restore balance.',
          deepInsight:
            'Drawing on classical Caraka and Suśruta frameworks, Chapters 10 and 13 detail Ayurveda’s psychosomatic model linking bodily humors (tridoṣa: vāta, pitta, kapha) with mental guṇas (sattva, rajas, tamas). Mental disorders (unmāda, emotional imbalance) are approached therapeutically through sattvāvajaya (mind-cultivation), sensory hygiene, and lifestyle alignment rather than purely biochemical reduction.',
          simpleTakeawayHi:
            'क्या आपने कभी गौर किया है कि भारी तला हुआ खाना दिमाग को सुस्त कर देता है और जल्दबाजी व चिंता पेट खराब कर देती है? **Ayurveda** शरीर और मन को दो अलग कमरे नहीं, बल्कि बेहद करीबी साझेदार मानता है। ये chapters मानसिक स्वास्थ्य को तीन गुणों—शांत स्पष्टता (**sattva**), चंचल जोश (**rajas**) और सुस्त भारीपन (**tamas**)—से समझाकर खान-पान, नींद और दिनचर्या के इलाज बताते हैं।',
          deepInsightHi:
            'Caraka और Suśruta पर आधारित Chapters 10 और 13 आयुर्वेद का **psychosomatic** मॉडल पेश करते हैं, जो शारीरिक दोषों (**tridoṣa: vāta, pitta, kapha**) को मानसिक गुणों (**sattva, rajas, tamas**) से जोड़ता है। मानसिक रोगों (**unmāda**) का इलाज सिर्फ दवा के बजाय **sattvāvajaya** (मन का प्रशिक्षण), इंद्रिय-संयम और जीवनशैली के तालमेल से किया जाता है।',
        },
        {
          citation: 'R. K. Shringy (Trans., 1999) — Saṅgīta Ratnākara (Ch. 6)',
          simpleTakeaway:
            'Why can a single musical note melt grief or quiet racing thoughts faster than a long lecture? Śārṅgadeva’s classic treatise on Indian music treats sound (nāda) as a bridge between everyday hearing and deep cosmic awareness. Chapter 6 explores how focused listening and rhythmic harmony train emotion, breath, and attention into serene stillness.',
          deepInsight:
            'Chapter 6 of Śārṅgadeva’s Saṅgīta Ratnākara grounds Indian musicology in Nāda-Brahman metaphysics—tracing anāhata (unstruck) and āhata (struck) sound through physiological prāṇa pathways. Music functions simultaneously as aesthetic rasa and yogic method (nādopāsanā) for unifying dispersed manas.',
          simpleTakeawayHi:
            'संगीत का सिर्फ एक सुर लंबे व्याख्यान से भी तेज हमारे दुख को पिघलाकर भागते विचारों को शांत क्यों कर देता है? भारतीय संगीत के महान ग्रंथ **Saṅgīta Ratnākara** में Śārṅgadeva ध्वनि (**nāda**) को साधारण सुनने और गहरी जागरूकता के बीच का पुल मानते हैं। Chapter 6 दिखाता है कि सधा हुआ सुनना और लय-ताल हमारी भावनाओं, सांस और ध्यान को एक गहरी शांति में ले आते हैं।',
          deepInsightHi:
            '**Saṅgīta Ratnākara** का Chapter 6 भारतीय संगीतशास्त्र को **Nāda-Brahman** की तत्वमीमांसा पर टिकाता है—प्राण और अग्नि से **anāhata** (अनहद) तथा **āhata** (आहत) ध्वनि के जन्म को समझते हुए। यहाँ संगीत एक साथ सौंदर्य के **rasa** और भटके हुए **manas** को एकाग्र करने की योग-विधि (**nādopāsanā**) दोनों का काम करता है।',
        },
        {
          citation: 'Jaideva Singh (1979) — Vijñāna Bhairava Tantra (Chs. 1–3)',
          simpleTakeaway:
            'What if meditation didn’t require locking yourself in a cave, but could happen right in the gap between two breaths, inside a burst of music, or at the edge of sudden surprise? The Vijñāna Bhairava offers short, vivid awareness exercises (dhāraṇās) designed to snap you out of autopilot and taste spacious, clear presence right inside ordinary life.',
          deepInsight:
            'Singh’s translation and commentary on this foundational Kashmiri Śaiva (Trika) manual detail 112 dhāraṇā techniques grounded in Pratyabhijñā non-dualism. Rather than suppressing vṛttis via dualistic effort, these methods redirect everyday sensory intensity, breath pauses (madhya), and emotional peaks to trigger sudden recognition of non-dual cit-śakti (dynamic consciousness).',
          simpleTakeawayHi:
            'क्या हो अगर ध्यान लगाने के लिए गुफा में बंद होने की ज़रूरत न हो, बल्कि आप इसे दो सांसों के बीच के छोटे से खाली ठहराव में, संगीत की गूंज में, या अचानक आई हैरानी के पल में कर सकें? **Vijñāna Bhairava Tantra** जागरूकता के ऐसे ही छोटे, सजीव प्रयोग (**dhāraṇās**) देता है जो आपको आदत के autopilot से निकालकर आम जिंदगी में ही खुली शांत उपस्थिति का स्वाद चखाते हैं।',
          deepInsightHi:
            'कश्मीरी शैव (**Trika**) परंपरा के इस ग्रंथ पर Jaideva Singh की टीका Pratyabhijñā अद्वैत पर आधारित 112 **dhāraṇā** विधियाँ बताती है। विचारों को जबरन दबाने के बजाय, ये प्रयोग सांस के बीच के बिंदु (**madhya**), तीव्र इंद्रिय अनुभवों और भावनाओं की ऊर्जा को मोड़कर अद्वैत **cit-śakti** की सीधी पहचान कराते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Vedic Yajña-Vidyā, Muṇḍakopaniṣad & Pañcadaśī (Ch. 1) Methods of Ātmavidyā',
          tier: 'Basic',
          simpleBasicsHi:
            '**Pañcadaśī** (Ch. 1) में Vidyāraṇya अपने मन और असली चेतना को अलग देखने का एक सिनेमा जैसा आसान तरीका बताते हैं: मान लीजिए एक ही अंधेरे थिएटर में तीन अलग फिल्में चल रही हैं—एक्शन फिल्म (**जागना**), अजीब फैंटेसी (**सपना**), और बिल्कुल खाली काली स्क्रीन (**गहरी नींद**)। फिल्में बदलती और खत्म होती रहती हैं, पर उन्हें देखने वाला एक ही साक्षी प्रकाश (**Saṃvit**) हर हालत में बिना टूटे मौजूद रहता है।',
          simpleDeepHi:
            'यहाँ तीन वैदिक-औपनिषदिक विधियाँ जुड़ती हैं: **Atharvaveda** की **Yajña-Vidyā** (बाहरी कर्म को भीतरी प्राण-संकल्प से जोड़ना), **Muṇḍakopaniṣad** (I.2.12 व II.1.1–4, जहाँ ऊँचा आत्मज्ञान पाने के लिए गुरु के पास जाने और आग-चिंगारी की तरह सब कुछ **Akṣara** से निकलने का बोध होता है), और **Pañcadaśī** की **anuvṛtta–vyāvṛtta** परख जो तीनों अवस्थाओं में अपरिवर्तित साक्षी को अलग पहचानती है।',
          layer1_whatIsIt:
            'Indian traditions do **not** treat philosophy of mind solely as passive textbook debate; they treat consciousness as verifiable directly through disciplined **epistemic-contemplative methods (*Vidyās*)**: moving from outer ritual harmonization (**Atharvavedic *Yajña-Vidyā***) to higher non-conceptual realization (**Muṇḍakopaniṣad’s *Parā-Vidyā***, turning critically away from perishable karma-ritual results in `I.2.12` toward a realized teacher) and **Vidyāraṇya’s *Pañcadaśī* (Ch. 1)** proving **one unchanging Witness Consciousness (*Saṃvit*)** abides uninterrupted across waking, dream, and deep sleep.',
          layer2_whyItMattersAndAnalogy:
            'Look at **Pañcadaśī Chapter 1’s famous Witnessing Method (*Tattvaviveka*, pp. 1–8)**: imagine watching three completely different cinema movies inside one dark theater—*a noisy action blockbuster* (**Waking**), *a surreal fantasy* (**Dreaming**), and *an utterly blank calm black screen* (**Dreamless Sleep**). Everything projected—mountains, anxious thoughts, even total pitch-black absence of scenes—**came and went** (`never identical to the light!`). Yet **did the underlying screen-light ever flicker out or change into an angry monster or pitch-black hole?! No!** Across months and years of changing thoughts, **pure knowing *Saṃvit* neither rose nor set**—proving directly inside daily experience what **Muṇḍaka II.1.1–4** hymns cosmically: *every mind, sense, sun, and breath springs out of and returns cleanly to Imperishable *Akṣara* Puruṣa!*',
          layer3_deepMechanism:
            'Trace **all three textual anchors** prescribed in Unit 4:\n**(1) *Atharvaveda Yajña-Vidyā* & *Muṇḍakopaniṣad* (`I.2.12`, `II.1.1–4`, Krishnananda 2008):** While *Atharvavedic* ritual (`Yajña-vidyā`) integrates breath (*prāṇa*), intention (*saṅkalpa*), and psycho-cosmic order (*mind as inner altar*), **Muṇḍaka I.2.12 (*"Parīkṣya lokān karma-citān..."*)** delivers a monumental **critique of karma-ritualism**: *"Examining the temporary heavens earned by works (`aparā-vidyā`), let a discriminating seeker realize **the uncreated eternal cannot be won by created ritual acts** (`nāsty akṛtaḥ kṛtena`)!"* Therefore, **fuel in hand (`samit-pāṇiḥ`)**, one approaches a guru rooted in scripture and lived experience (`śrotriyaṃ brahmaniṣṭham`). **Muṇḍaka II.1.1–4** then traces cosmic micro-macro unity: just as thousands of uniform sparks leap from blazing fire (*II.1.1*), from that **Purusha** emerge **Prāṇa, Manas, and all Indriyas** (`II.1.3`), whose cosmic body unites fire-head, sun/moon-eyes, and Vedas (*II.1.4*).\n**(2) Vidyāraṇya’s *Pañcadaśī* Ch. 1 (`pp. 1–8` — *Tattvaviveka*):** Systematically investigates all three states (**waking/dream/sleep**) showing external sounds and mental images differ vastly in form, *yet the **Consciousness (*Saṃvit*)** noticing them stays strictly identical, self-luminous, and uninterrupted across days, months, and yugas*—establishing Advaita **Ātmavidyā** alongside **Mīmāṃsā** (*Dharma-focused mental duty*) and **Sāṃkhya** (*Viveka-khyāti* separating *Puruṣa* from *Prakṛti*).',
          layer4_dialecticalObjections:
            '**Pūrva Mīmāṃsā (`Kumārila / Prabhākara`)** defends **Vedic *Yajña-Vidyā*** sharply against Upaniṣadic/Advaita dismissal: *doesn’t human liberation (`or cosmic order`) depend on disciplined embodied ritual and moral duty (**Karma-kāṇḍa**) rather than passive armchair "pure witnessing"?* Advaitins (**Śaṃkara / Vidyāraṇya**) reply cleanly via *Sattva-śuddhi*: ritual and ethical discipline purify turbid restless mind (*preparing the soil*), yet **only direct *Ātma-jñāna*** (`Muṇḍaka I.2.12`) cuts fundamental *Avidyā*, since actions can never manufacture something already eternally uncreated (`akṛta`)!',
          layer5_expertFrontierAndTrap:
            'Exact Prescribed Verse Trap (`Unit 4 Essential Readings`): **Check *Muṇḍakopaniṣad* `I.2.12` (*"Parīkṣya lokān..."*) vs `II.1.1–4` carefully!** `I.2.12` articulates **detachment from finite ritual rewards** and seeking a realized **guru** (`fuel-in-hand`, **parā-vidyā** transition); `II.1.1–4` presents the celebrated **fire–sparks analogy (`yathā sudīptāt pāvakāt...`)** deriving **`Prāṇa`, `Manas`, and all senses** straight out of **Imperishable *Akṣara Puruṣa***!',
          primarySource: 'Muṇḍakopaniṣad (Krishnananda 2008: I.2.12, II.1.1–4); Pañcadaśī of Vidyāraṇya (Ch. 1, pp. 1–8)',
          recallAnchor: '***Muṇḍaka I.2.12*** (`karma cannot win uncreated Akṣara → seek realized Guru`); ***II.1.1–4*** (`fire–sparks → Prāṇa/Manas/Universe`); ***Pañcadaśī Ch. 1*** (`witness Saṃvit unbroken across waking, dream, deep sleep`).',
        },
        {
          id: 'u4_c2',
          name: 'Ayurveda (Caraka, Suśruta & Atreya): Psychosomatic Mind, Guṇas & Mental Health',
          tier: 'Intermediate',
          simpleBasicsHi:
            'आधुनिक अस्पतालों में अक्सर पेट की बीमारी एक इमारत में और मानसिक तनाव दूसरी इमारत में देखा जाता है, जैसे दोनों का कोई रिश्ता ही न हो! **Caraka** और **Suśruta** का **Ayurveda** इस बंटवारे को नहीं मानता: वह शरीर (**Śarīra**), इंद्रियों, मन (**Sattva**) और **Ātman** को एक मानता है, और कहता है कि शारीरिक बीमारियाँ तीन **doṣas** (`Vāta, Pitta, Kapha`) से होती हैं जबकि मन की बीमारियाँ दो दोषों (`Rajas` यानी बेचैनी और `Tamas` यानी आलस्य) से आती हैं।',
          simpleDeepHi:
            'आयुर्वेद में **Sattva** खुद कोई दोष नहीं, बल्कि मन का स्वस्थ और साफ स्वरूप है। बीमारियों की गहरी जड़ **Prajñāparādha** (समझ की चूक, यानी गलत आहार-विहार चुनना) है। इसके इलाज के लिए दवाओं के साथ **Sattvāvajaya** (अहितकर चीजों से मन को संभालना), सही दिनचर्या और तर्कसंगत उपचार (**Yukti**) का इस्तेमाल किया जाता है।',
          layer1_whatIsIt:
            'Through **Caraka, Suśruta, and Atreya** (*Ayurveda Encyclopedia*, Ch. 10 & 13), classical Indian medicine bridges **mind and biology seamlessly** (*rejecting Cartesian mind–body isolation centuries before modern psychoneuroimmunology!*). Ayurveda holds the living person integrates **Śarīra (Body), Indriya (Senses), Sattva (Mind / *Manas*), and Ātman**, diagnosing mental clarity vs. psychological disorder (**Unmāda / Apasmāra / anxiety**) through dynamic balance between **three bodily humors (*Vāta, Pitta, Kapha*)** and **three subtle mental qualities (*Sattva, Rajas, Tamas*)**.',
          layer2_whyItMattersAndAnalogy:
            'Think about modern Western clinics that treat stomach ulcers in one hospital building (`Gastroenterology`) and crippling anxiety in an unrelated building across town (`Psychiatry`) as if food and stress lived on separate planets! Ayurveda treats human life like **two tightly coupled mirrors**: physical toxins (`Vāta–Pitta–Kapha` imbalance from bad sleep, food, trauma) cloud mental clarity (`agitating Rajas or dulling Tamas`), while chronic grief, anger, and obsessive fear poison bodily digestion (`Agni`) and channels (**Manovaha-srotas**)! Real healing harmonizes **diet/herbs + ethical self-control (`Sadvṛtta`) + joyful wisdom (`Sattvāvajaya`)** together.',
          layer3_deepMechanism:
            'Master **Ayurvedic Philosophy of Mind** (`Caraka / Suśruta / Ch. 10 & 13`):\n**(1) *Sattva* as Pure Clarity vs. *Rajas & Tamas* as *Mānasa Doṣas* (`Mental Pathogens`):** While physical pathology centers on **Vāta–Pitta–Kapha** (*śārīra-doṣas*), **Caraka Saṃhitā** sharply designates **Rajas (*turbulent passion, anger, craving*) and Tamas (*dull delusion, lethargy, despair*)** strictly as **the two *mānasa-doṣas*** (mental impurities clouding intrinsic mental luminosity—**Sattva**)! Notice the therapeutic goal is **cultivated *Sattva*** (mental clarity, equanimity, compassion).\n**(2) Two Functions of Mind & Three Dimensions of Mental Competence:** Mind regulates **(i) *Indriyābhigraha*** (restraint/coordination of sensory impulses) and **(ii) *Svasya nigraha*** (self-control, reasoning, resolve)—operating cleanly when **Dhī** (`discriminative intelligence`), **Dhṛti** (`restraining patience/willpower`), and **Smṛti** (`clear memory`) harmonize (`their breakdown — **Prajñāparādha** / "intellect-crime" — is the root cause of human disease!`)\n**(3) *Trividha Cikitsā* (Threefold Therapy — Ch. 13):** Rather than drugging patients mechanically alone, Ayurveda combines **(i) *Daiva-vyapāśraya*** (*faith/mantra/ritual confidence*), **(ii) *Yukti-vyapāśraya*** *(rational dietary, herbal, and sleep hygiene targeting srotas)*, and **(iii) *Sattvāvajaya*** (**conquest of mind**: deliberate withdrawal of *manas* from harmful emotional habits via **Jñāna, Vijñāna, Dhairya, Smṛti, and Samādhi**!).',
          layer4_dialecticalObjections:
            'Strict physicalist psychiatrists ask whether reducing depression and psychosis partly to *"moral/mental *Rajas–Tamas* imbalance or *Prajñāparādha*"* unfairly blames sufferers for biological brain chemistry anomalies—or relies on pre-modern humoral metaphors (`Vāta/Pitta`)! Ayurvedic philosophers respond cleanly: **Caraka explicitly treats brain/mind disorders (`Unmāda`) BOTH biologically (`panchakarma`, medicinal herbs, rest) AND psychologically (`Sattvāvajaya`)**—recognizing organic heredity/biology without erasing the patient’s existential agency, emotional hygiene, and meaningful social environment!',
          layer5_expertFrontierAndTrap:
            'Precision Ayurvedic Taxonomy Guard: **NEVER call *Sattva* a pathogenic *"Mānasa Doṣa"*!** Across *Caraka* and Ch. 10 & 13, bodily *doṣas* are *three* (`Vāta, Pitta, Kapha`), whereas **Mental *Doṣas (`Mānasa Doṣas`)* are strictly TWO (`Rajas` and `Tamas`)**—**Sattva** (`purity, balance, light`) is the *healthy essence/ideal* of *manas*, NEVER a disease-humor! Remember also **Prajñāparādha** (`breakdown of Dhī–Dhṛti–Smṛti`) links ethics directly to clinical health.',
          primarySource: 'Ayurveda Encyclopedia (Sadashiva Tirtha & Uniyal 1998, Ch. 10 & 13); Caraka/Suśruta framework',
          recallAnchor: 'Bodily *Doṣas* = 3 (`Vāta, Pitta, Kapha`); **Mental *Doṣas* = ONLY 2 (`Rajas, Tamas`)**; **Sattva** = healthy clarity! Disease root = **Prajñāparādha**; cured via **Sattvāvajaya + Yukti**.',
        },
        {
          id: 'u4_c3',
          name: 'Method of Saṅgīta (Nāda-Brahman), Yoga-Vāsiṣṭha (Ch. V) & Vijñāna Bhairava Tantra',
          tier: 'Expert',
          simpleBasicsHi:
            'जहाँ कड़ा वैराग्य अक्सर संगीत, गहरी भावनाओं और इंद्रियों से भागने को कहता है, वहीं **Saṅgīta Ratnākara** और **Vijñāna Bhairava Tantra** उन्हें ही ध्यान का दरवाजा बना देते हैं। **Nāda-Brahman** में स्वर और ताल में डूबकर मन की भटकन अपने आप शांत हो जाती है, और **Vijñāna Bhairava** की 112 **dhāraṇās** सिखाती हैं कि अंदर आती और बाहर जाती सांस के बीच का छोटा सा ठहराव ही शुद्ध चेतना (**Cit**) को खोल देता है।',
          simpleDeepHi:
            'इस इकाई में तीन व्यावहारिक प्रणालियाँ मिलती हैं: **Atreya (Yoga-Vāsiṣṭha Ch. V)** का **Jñāna + Vāsanākṣaya + Prāṇa-nirodha** का त्रिक; **Śārṅgadeva** (Ch. 6) की **Nāda** साधना जो **prāṇa** व अग्नि से निकली **āhata** और **anāhata** ध्वनि से **laya** लाती है; और **Vijñāna Bhairava** की 112 तकनीकें जो द्वैत के संघर्ष के बिना साधारण अनुभव के **madhya** (केंद्र) में शुद्ध **Bhairava** चेतना जगाती हैं।',
          layer1_whatIsIt:
            'Concluding Unit 4, Indian traditions prove you can investigate and liberate the mind **directly through aesthetic sound, calm meditative disassembly, and embodied sensory intensity**: **(1) Śārṅgadeva’s *Saṅgīta Ratnākara* (Ch. 6)** unveils musical acoustics (**Nāda-Brahman**), turning breath and *svara/rāga* tones into focused meditative absorption (*laya*); **(2) B. L. Atreya (1936, Ch. V)** synthesizes *Yoga-Vāsiṣṭha’s* three therapeutic legs (**Jñāna, Vāsanākṣaya, Prāṇa-spanda-nirodha**); and **(3) *Vijñāna Bhairava Tantra* (Ch. 1–3, Jaideva Singh 1979)** hands seekers **112 non-dual *dhāraṇās*** using **ordinary breath gaps, joy, terror, music, and sheer stillness** to shatter mental contraction!',
          layer2_whyItMattersAndAnalogy:
            'Notice how stern asceticism often treats ordinary human senses—music, intense feelings, warm breath—as dangerous enemies you must starve out in a mountain cave! **Saṅgīta Ratnākara** and **Vijñāna Bhairava Tantra** flip that assumption on its head: think of **surfing an ocean wave rather than fighting the sea with a broom**! When **music** resonates across *anāhata* subtle energy (`Śārṅgadeva`) or when **Vijñāna Bhairava** asks you simply to rest awareness inside **the silent pause between inhalation and exhalation (`*Kumbhaka* gaps`)** or **the raw stunned stillness right after dropping off a galloping horse**, ordinary intense experience snaps the mind’s chattering time-line open directly into boundless **Bhairava Consciousness**!',
          layer3_deepMechanism:
            'Synthesize all three culminating practical methods prescribed in Unit 4:\n**(1) *Saṅgīta Ratnākara* (`Ch. 6` — Shringey 1999):** Music rests on **Nāda** (*manifest acoustic vibration forged from vital *prāṇa* air + inner fire `na` + `da`*), ascending from coarse audible resonance (*āhata*) toward unstruck silent absorption (**anāhata-nāda**)—aligning wandering *manas* effortlessly into tranquil concentration (**Nāda-upāsanā**).\n**(2) Atreya (1936, Ch. V — *Yoga-Vāsiṣṭha* Triple Method):** Because **mind (`manas`)**, **latent craving (*vāsanā*)**, and **breath-vibration (*prāṇa-spanda*)** lock together like three legs of a tripod (`move one and the other two follow`), liberation works smoothly via **three mutually supportive practices**: *(i) Tattva-jñāna* (`rational inquiry/vicāra`), *(ii) Vāsanā-kṣaya* (`exhausting reactive cravings via vairāgya`), and *(iii) Prāṇa-nirodha* (`gentle prāṇāyāma pacifying restless vital air`).\n**(3) *Vijñāna Bhairava Tantra* (`Ch. 1–3` — Jaideva Singh 1979):** Rejecting dull scholastic ritualism and painful physical asceticism alike (`"Bhairava is NOT attained by sterile debate or blind bodily torture"`), Lord Śiva teaches Devī direct **Pratyabhijñā / Trika Kaśmīra Śaiva** techniques (**112 *Dhāraṇās* / *Yuktīs***): noticing **the luminous still junction (*madhya*) between incoming *prāṇa* and outgoing *apāna***, gazing cleanly at empty blue space without blinking support, **dissolving completely into musical rapture (`Vīṇā` sound!)**, or freezing thought completely during acute surprise/joy/fear—converting **world-experience itself directly into awakened *Śiva–Śakti* awareness**!',
          layer4_dialecticalObjections:
            'Classical Patañjali Yogins (`Citta-vṛtti-nirodha`) and strict Advaita monks warn against tantric/aesthetic embrace of music (`Saṅgīta`) and intense emotion (`Vijñāna Bhairava`): *"Doesn’t focusing on sweet Vīṇā melodies or thrilling sensory joy trap weak minds back into *rāga* (*sensual craving*) rather than quiet renunciation?"* **Kashmir Śaiva Tantra & Nāda-Yogins** answer incisively (**matching Jaideva Singh’s intro!**): craving (*vikalpa*) belongs to a small possessive *ego* clutching objects! When *Vijñāna Bhairava* plunges attention strictly into the **pure non-dual essence of aesthetic wonder (*camatkāra*)**—stripping away possessive grasping—sound and emotion act as **lightning rockets** outstripping dry book-repression!',
          layer5_expertFrontierAndTrap:
            'Comparative Synthesis Trap (`Unit 4 Mastery`): **Contrast how Yoga-Vāsiṣṭha/Advaita vs. Vijñāna Bhairava Tantra treat *Manas* and the *World*!** Early *Advaita / Yoga-Vāsiṣṭha* emphasizes **deconstructing illusion (`neti neti` / *vāsanākṣaya* — treating *manas* as mirage)**; **Vijñāna Bhairava Tantra** emphasizes **affirming dynamic power (`Śakti`) right inside breath, emotion, music, and cosmos (`"every sensation IS Bhairava’s radiance once ego-contraction snaps!"`)**—bridging smoothly into Sem IV’s `DSE 48` (Kaśmīra Śaivism)!',
          primarySource: 'Atreya (1936, Ch. V); Shringey (trans. 1999, Saṅgīta Ratnākara Ch. 6); Jaideva Singh (1979, Vijñāna Bhairava Tantra Ch. 1–3)',
          recallAnchor: '**Atreya Ch. V tripod**: `Jñāna + Vāsanākṣaya + Prāṇa-nirodha`. **Saṅgīta**: `Nāda-brahman` stillness. **Vijñāna Bhairava**: **112 Dhāraṇās** tapping breath-gaps, music & emotion into non-dual **Cit**!',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Vidyāraṇya’s Unbroken-Witness (Saṃvit) Proof Across the Three States',
          proponent: 'Vidyāraṇya (Pañcadaśī) & Upaniṣadic Tradition',
          sourceWork: 'Pañcadaśī (Ch. 1: Tattvaviveka, pp. 1–8); Muṇḍakopaniṣad I.2.12',
          premises: [
            'P1: Across waking, dreaming, and deep sleep (`three alternating conditions`), sensory objects, dream images, and sheer blank darkness continuously arise and vanish (*vyabhicāri* / variable).',
            'P2: Yet the **knowing awareness (*Saṃvit*)** witnessing waking sights, dream visions, and dreamless blankness never breaks, divides, or transforms into those variable forms (*avyabhicāri* / constant)—remaining self-luminous without needing external proof.',
            'P3: As *Muṇḍakopaniṣad* (`I.2.12`) confirms, finite action (*karma*) can produce only finite mutable effects (*created worlds*), never the uncreated immutable ground (*akṛta Akṣara*).',
          ],
          bridgeRule: 'Invariance Witnessing Rule (*Anvaya–Vyatireka*): What consistently persists unbroken across changing states is real witnessing **Ātman–Consciousness**; whatever shifts is superposed **manas**.',
          conclusion: 'C: Realizing freedom requires rising past external ritual outcomes (*parīkṣya lokān*) through **Ātmavidyā** inquiry under a realized teacher to recognize invariable **Saṃvit**.',
          classicObjection: 'Nyāya and Abhidharma protest that during deep sleep (*suṣupti*) zero awareness occurs at all—we only infer *"I slept peacefully"* upon waking by inspecting refreshed limbs (`physical relaxation`).',
          counterReply: 'Vidyāraṇya counters you cannot remember non-experience from physical tension alone: direct recollection *"I knew nothing effortlessly"* proves peaceful witnessing awareness shone cleanly even over the blank absence of thoughts!',
          simpleSummaryHi:
            'Vidyāraṇya (*Pañcadaśī* Ch. 1) दिखाते हैं कि जागना, सपना और गहरी नींद—ये तीनों अवस्थाएँ और उनके विषय बदलते रहते हैं, पर उन्हें जानने वाली **Saṃvit** (चेतना) कभी न टूटती है, न उगती है और न डूबती है। *Muṇḍakopaniṣad* (`I.2.12`) भी बताता है कि सीमित कर्म (*karma*) से केवल नाशवान फल मिलते हैं, अनंत सत्य नहीं। Nyāya और Abhidharma कहते हैं कि गहरी नींद (*suṣupti*) में कोई चेतना नहीं होती, बस जागकर अनुमान लगाया जाता है; Vidyāraṇya जवाब देते हैं कि अगर कोई अनुभव न हुआ होता तो ’मैं बड़े आराम से कुछ न जानकर सोया’ इसकी सीधी याद नहीं आ सकती थी।',
        },
        {
          id: 'u4_a2',
          title: 'Indian Holistic Integration: Psychosomatic Ayurveda vs. Tantric Dhāraṇā',
          proponent: 'Caraka–Suśruta & Vijñāna Bhairava Tantra',
          sourceWork: 'Ayurveda Encyclopedia (Ch. 10 & 13); Vijñāna Bhairava Tantra (Singh 1979, Ch. 1–3)',
          premises: [
            'P1: Bodily humors (`Vāta, Pitta, Kapha`) and mental qualities (`Sattva clarity vs. Rajas/Tamas pathogens`) mutually influence one another continuously through vital breath (*prāṇa*) and **Manovaha-srotas**—making purely disembodied therapies incomplete (*Ayurveda*).',
            'P2: Conversely, *Vijñāna Bhairava Tantra* notes dry book logic and violent physical self-torture leave deep egoic grasping untouched (*merely shifting conceptual vikalpas*).',
            'P3: Resting non-dual attention cleanly inside **natural somatic & aesthetic doorways** (*breath-pauses, musical *nāda*, Sattvic self-restraint*) turns physiology itself from mental bondage into transparent awareness.',
          ],
          bridgeRule: 'Mind–Prāṇa Coupling Principle (*Tripod*): Pacifying bodily impurities (*yukti/Sattvāvajaya*) alongside resting inside breath-and-sound stillness cuts agitated egoic *vikalpas* at their psychosomatic root.',
          conclusion: 'C: Indian methods of mind heal suffering holistically by unifying **medical humoral/mental hygiene (*Ayurveda*)**, **musical harmonization (*Saṅgīta*)**, and **direct embodied contemplation (*Vijñāna Bhairava*)**.',
          classicObjection: 'Dry rationalists ask how subjective musical bliss or breathing gaps can yield objective intersubjective knowledge rather than temporary emotional soothing.',
          counterReply: 'Indian contemplative masters answer both experimentally and phenomenologically: the criterion isn’t dogmatic fantasy, but **empirical elimination of reactive suffering (*kleśas*), restored clarity (*Dhī–Dhṛti–Smṛti*), and repeatable inner stillness**!',
          simpleSummaryHi:
            'Ayurveda मानता है कि शरीर के दोष (`Vāta, Pitta, Kapha`) और मन के दोष (`Rajas, Tamas`) एक-दूसरे को लगातार प्रभावित करते हैं, इसलिए इलाज के लिए **Sattvāvajaya** और जीवनशैली दोनों ज़रूरी हैं। दूसरी ओर *Vijñāna Bhairava Tantra* और *Saṅgīta Ratnākara* बताते हैं कि सूखे किताबी तर्क या शरीर को सताने से अहंकार नहीं मिटता, बल्कि साँस के ठहराव, संगीत के **Nāda** और सीधी अनुभूति की **112 dhāraṇās** से मन सहज ही शांत होता है। तर्कवादियों के यह पूछने पर कि संगीत या साँस से पक्का ज्ञान कैसे मिलेगा, भारतीय परंपरा कहती है कि इसकी कसौटी अंधविश्वास नहीं बल्कि दुख, भ्रम और चंचलता का प्रत्यक्ष मिटना है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Muṇḍaka Parā vs. Aparā Vidyā (`I.2.12` & `II.1.1–4`)',
          tradition: 'Upaniṣadic Brahman-Vidyā',
          literalMeaning: 'Higher non-dual wisdom vs. lower ritual/textual lore',
          technicalMeaning: 'Notice `I.2.12` criticizes finite *karma* worlds (*cannot win uncreated *Akṣara* → seek realized Guru*), while `II.1.1–4` shows **Prāṇa, Manas, and Senses** radiating like sparks from **Akṣara Puruṣa**.',
          simpleMeaningHi:
            '*Muṇḍakopaniṣad* (`I.2.12`) में **Aparā Vidyā** (सीमित फल देने वाले कर्मकांड) से ऊपर **Parā Vidyā** (सद्गुरु से अद्वैत सत्य का ज्ञान) को रखा गया है, और `II.1.1–4` में *Prāṇa* व *Manas* को अग्नि की चिंगारियों की तरह **Akṣara Puruṣa** से निकला बताया गया है।',
          contrastTerm: 'Purely Ritualistic Karma-Mīmāṃsā',
          sourceAnchor: 'Muṇḍakopaniṣad (Krishnananda 2008: I.2.12, II.1.1–4)',
        },
        {
          term: 'Saṃvit across Three States (Pañcadaśī Ch. 1)',
          tradition: 'Advaita Ātmavidyā (Vidyāraṇya)',
          literalMeaning: 'Invariable self-luminous Witness Consciousness',
          technicalMeaning: 'Demonstrates in Ch. 1 (*Tattvaviveka*) that **pure awareness (*Saṃvit*)** neither breaks nor varies across waking, dream, and deep sleep—grounding eternal self-identity.',
          simpleMeaningHi:
            '*Pañcadaśī* Ch. 1 में **Saṃvit** वह अविनाशी और खुद से चमकने वाली चेतना है जो जागने, सपने और गहरी नींद के सारे बदलते दृश्यों के पीछे एक जैसी बनी रहती है।',
          contrastTerm: 'Transient Object-Forms (`Vyabhicāri`)',
          sourceAnchor: 'Vidyāraṇya, Pañcadaśī (Ch. 1, pp. 1–8)',
        },
        {
          term: 'Mānasa Doṣas (`Rajas & Tamas`) & Sattvāvajaya',
          tradition: 'Ayurvedic Psychology (Caraka / Suśruta)',
          literalMeaning: 'Mental impurities & Mind-Conquest psychotherapy',
          technicalMeaning: 'Diagnoses **Rajas** (`agitation/craving`) and **Tamas** (`inertia/delusion`) as the two mental *doṣas* clouding healthy **Sattva**, healed alongside *Prajñāparādha* correction via **Sattvāvajaya** (*withdrawal from harmful stimuli*).',
          simpleMeaningHi:
            'Ayurveda में शरीर के तीन दोषों से अलग मन के सिर्फ दो दोष (**Mānasa Doṣas**) हैं—**Rajas** (चंचलता) और **Tamas** (जड़ता/मोह)—जिन्हें **Sattvāvajaya** (बुद्धि, धैर्य व ध्यान के अभ्यास) से ठीक किया जाता है।',
          contrastTerm: 'Bodily *Tridoṣa* (`Vāta, Pitta, Kapha`)',
          sourceAnchor: 'Ayurveda Encyclopedia (Ch. 10 & 13)',
        },
        {
          term: 'Nāda-Brahman & 112 Dhāraṇās (*Vijñāna Bhairava*)',
          tradition: 'Saṅgīta Ratnākara & Kaśmīra Śaiva Tantra',
          literalMeaning: 'Acoustic vibration-Absolute & embodied awareness techniques',
          technicalMeaning: '*Saṅgīta Ratnākara* Ch. 6 traces subtle cosmic **Nāda** uniting sound and mind; **Vijñāna Bhairava** Ch. 1–3 teaches **112 direct techniques** (`breath pauses, sound, emotion`) dissolving ego-contraction into **Bhairava**. ',
          simpleMeaningHi:
            '*Saṅgīta Ratnākara* संगीत के **Nāda-Brahman** से मन को एकाग्र करता है, और *Vijñāna Bhairava Tantra* साँस, ध्वनि और भावनाओं के ज़रिए अहंकार गलाने की **112 Dhāraṇās** देता है।',
          contrastTerm: 'Repressive Bodily Asceticism',
          sourceAnchor: 'Shringey (1999, Ch. 6); Jaideva Singh (1979, Ch. 1–3)',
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
        questionType: 'Conceptual',
        topic: 'Manas vs. Cit / Ātman in Indian Philosophy',
        sourceAnchor: 'Kuppuswami (1990); Chakrabarti (2001, Ch. 5)',
        stem: 'What **fundamental conceptual contrast** separates orthodox Indian philosophy of mind (`Nyāya, Sāṃkhya, Advaita`) from post-Cartesian Western mind–body dualism regarding **Manas (Mind)**?',
        stemHi: '**Manas (Mind)** के बारे में पारंपरिक भारतीय दर्शन (`Nyāya, Sāṃkhya, Advaita`) और Descartes के बाद के पश्चिमी mind–body dualism के बीच कौन-सा **बुनियादी फर्क** है?',
        options: [
          'Unlike Western models that equate "mind" directly with conscious self-awareness, orthodox Indian systems treat **Manas as a subtle, unconscious/insentient (*jaḍa* / *acetana*) instrument** (`reins` in the *Kaṭha* chariot), strictly distinct from pure **Conscious Witness (*Ātman / Cit / Puruṣa*)**.',
          'Indian systems equate *manas* exclusively with immortal divine Brahman devoid of sensory activity.',
          'Indian traditions deny human beings possess any internal psychological faculties whatsoever.',
          'Indian thought identifies *manas* purely with skeletal bone structure inside the skull.',
        ],
        optionsHi: [
          'पश्चिमी मॉडलों में ’mind’ को ही सीधे चेतन आत्मा मान लिया जाता है, जबकि भारतीय दर्शन **Manas को एक सूक्ष्म, जड़/अचेतन (*jaḍa / acetana*) यंत्र** (*Kaṭha* रथ की लगाम) मानता है जो शुद्ध **Conscious Witness (*Ātman / Cit / Puruṣa*)** से बिल्कुल अलग है।',
          'भारतीय दर्शन *manas* को केवल बिना किसी इंद्रिय गतिविधि वाला अमर ईश्वर (*Brahman*) मानता है।',
          'भारतीय परंपराएँ इस बात से इनकार करती हैं कि इंसानों के अंदर कोई मानसिक क्षमता होती है।',
          'भारतीय विचार *manas* को केवल खोपड़ी के अंदर की हड्डियों के ढाँचे से जोड़कर देखता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'This foundational Unit 1 insight solves huge Western–Indian confusion cleanly: Descartes lumped rational thinking, sensory awareness, and consciousness inside one soul (`res cogitans`). Indian schools (`Sāṃkhya, Advaita, Nyāya`) carefully treat **Manas** as a **subtle material/mechanical psychological instrument (*jaḍa*)**, keeping **Consciousness (*Cit / Ātman*)** distinct!',
        teachingTakeaway:
          '**Manas ≠ Pure Consciousness (*Ātman/Cit*)**: in Nyāya, Sāṃkhya, and Vedānta alike, *manas* is an **unconscious instrument (*jaḍa*)**!',
        explanationHi:
          'Descartes ने सोचने, महसूस करने और शुद्ध चेतना—सबको एक ही `res cogitans` में मिला दिया। इसके उलट Sāṃkhya, Advaita और Nyāya तीनों स्पष्ट करते हैं कि **Manas** खुद जड़ (*jaḍa*) यंत्र है, जबकि असली चेतना शुद्ध साक्षी **Ātman / Cit / Puruṣa** है।',
        distractorAnalysis: {
          1: {
            trapName: 'Consciousness/Instrument Confusion',
            whyTempting:
              'English translations often call both *manas* and *Ātman* `"mind/spirit."`',
            refutation:
              '*Yoga-Vāsiṣṭha* and *Vedānta* even call mind an **illusion (*vikalpa*)** over *Brahman*—*manas* itself is never *Cit*!',
          },
          2: {
            trapName: 'Absurd Nihilism',
            whyTempting:
              'Misreads Buddhist/Advaita critiques.',
            refutation:
              'Every Indian darśana maps perception, memory, emotion (`kāma, krodha`), and *antaḥkaraṇa* carefully.',
          },
          3: {
            trapName: 'Biological Materialism Reduction',
            whyTempting:
              'Distractor.',
            refutation:
              'Even Nyāya treats *manas* as an **indivisible, eternal subtle atom (*aṇu*)**, never bone calcium.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Chakrabarti (2001, Ch. 5): Proof of Atomic Manas',
        sourceAnchor: 'K. K. Chakrabarti (2001), Ch. 5; Nyāyasūtra 1.1.16',
        stem: 'How does Nyāya (*Nyāyasūtra* 1.1.16, analyzed by **Kisor Kumar Chakrabarti Ch. 5**) prove **both** that *manas* exists as a distinct organ **AND** that its size must be strictly **infinitesimally atomic (*aṇu*)**?',
        stemHi: 'Nyāya (*Nyāyasūtra* 1.1.16, **Kisor Kumar Chakrabarti Ch. 5**) **दोनों** बातें कैसे साबित करता है—कि *manas* एक अलग अंग है **और** उसका आकार बिल्कुल **सूक्ष्म परमाणु (*aṇu*)** जैसा होना चाहिए?',
        options: [
          'Because dissection surgeons weighed *manas* at exactly one microgram inside brains.',
          'From **the non-simultaneity of cognitions (*yugapaj-jñānānutpatti*)**: even when five sense organs meet objects simultaneously, we apprehend only one focus cleanly per instant—requiring a finite connector (*not* all-pervading *vibhu*) without separable perishable parts (*not* medium-sized!).',
          'Because *manas* must be infinitely vast (`vibhu`) like space (*ākāśa*) in order to perceive five senses concurrently.',
          'Because Nyāya denies all external physical sense organs exist.',
        ],
        optionsHi: [
          'क्योंकि शल्य-चिकित्सकों ने दिमाग़ के अंदर *manas* का वज़न ठीक एक माइक्रोग्राम तौला था।',
          '**ज्ञान के एक साथ न होने (*yugapaj-jñānānutpatti*)** से: पाँचों इंद्रियों का विषयों से एक साथ संपर्क होने पर भी हमें एक पल में एक ही स्पष्ट ज्ञान होता है—इसके लिए एक सीमित जोड़ने वाला तत्व चाहिए जो *vibhu* (सर्वव्यापी) न हो और न ही टूटने वाले हिस्से रखता हो (*इसलिए aṇu*)।',
          'क्योंकि पाँचों इंद्रियों को एक साथ जानने के लिए *manas* को आकाश (*ākāśa*) जितना अनंत (*vibhu*) होना ज़रूरी है।',
          'क्योंकि Nyāya इस बात से इनकार करता है कि शरीर में कोई बाहरी इंद्रियाँ होती हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Chakrabarti Ch. 5 reconstructs *NS* 1.1.16 cleanly: **if *manas* were all-pervading (*vibhu*)**, five simultaneous sense inputs would always flood consciousness at once (`eliminating attention bottleneck`); **if medium-sized**, it would be made of divisible parts and perish at death. Hence **atomic (*aṇu*) eternal *manas*** racing rapidly like a spun firebrand (*alātacakra*) or piercing 100 lotus petals (*śatapatra-vedha*)!',
        teachingTakeaway:
          '**Non-simultaneity (`attention limit`)** → Not *vibhu*; **Immortality/simplicity** → Not medium-sized → **Atomic (`aṇu`) Manas**!',
        explanationHi:
          'Chakrabarti Ch. 5 दिखाते हैं कि अगर *manas* आकाश जैसा सर्वव्यापी (*vibhu*) होता तो पाँचों इंद्रियों के संकेत एक साथ मन में आ जाते, और मध्यम आकार का होने पर वह हिस्सों से बना होकर नाशवान होता। इसलिए वह अमर और **aṇu** (अणु आकार का) सिद्ध होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Crude Physicalist Myth',
            whyTempting:
              'Modern neuroimaging bias.',
            refutation:
              '*Manas* is a **non-sensory inferred subtle substance (`aṇu`)**, never visible on medical scales.',
          },
          2: {
            trapName: 'Size Reversal (*Vibhu* Trap)',
            whyTempting:
              '*Ātman* IS all-pervasive (*vibhu*) in Nyāya!',
            refutation:
              '**Ātman = *vibhu***; **Manas = *aṇu* (atomic)**! Confusing their sizes destroys Nyāya’s exact attention proof.',
          },
          3: {
            trapName: 'Idealistic Flip',
            whyTempting:
              'That belongs closer to *Yoga-Vāsiṣṭha* (Unit 2).',
            refutation:
              'Nyāya is fiercely **external-realist** about five material *indriyas*!',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Kuppuswami (1990): Sāṃkhya–Vedānta Antaḥkaraṇa vs. Nyāya',
        sourceAnchor: 'B. Kuppuswami, Elements of Ancient Indian Psychology (1990)',
        stem: 'Which **precise structural disagreement** divides **Sāṃkhya–Vedānta** from **Nyāya–Vaiśeṣika** regarding the internal psychological faculties (*Kuppuswami 1990*)?',
        stemHi: 'अंदरूनी मानसिक अंगों को लेकर **Sāṃkhya–Vedānta** और **Nyāya–Vaiśeṣika** के बीच कौन-सा **सटीक ढाँचागत मतभेद** है (*Kuppuswami 1990*)?',
        options: [
          'Sāṃkhya–Vedānta insists *manas* is completely eternal atomic matter incapable of any emotional transformation.',
          'Nyāya divides the inner organ into four separate evolutes of primeval *Prakṛti*: *Manas, Buddhi, Ahaṅkāra*, and *Citta*.',
          '**Sāṃkhya–Vedānta** differentiates the inner organ (**antaḥkaraṇa**) into four functional aspects (`Manas, Buddhi, Ahaṅkāra, Citta`), whereas **Nyāya–Vaiśeṣika** rejects separate *buddhi/ahaṅkāra* substances—equating **`buddhi = transient cognition (jñāna)`** inside *Ātman* alongside **one single atomic *manas***!',
          'Both schools reject all external sense organs (*jñānendriyas*) completely.',
        ],
        optionsHi: [
          'Sāṃkhya–Vedānta ज़ोर देता है कि *manas* एक शाश्वत परमाणु है जिसमें कोई भावनात्मक बदलाव नहीं हो सकता।',
          'Nyāya अंदरूनी अंग को *Prakṛti* से निकले चार अलग हिस्सों—*Manas, Buddhi, Ahaṅkāra*, और *Citta*—में बाँटता है।',
          '**Sāṃkhya–Vedānta** अंदरूनी यंत्र (**antaḥkaraṇa**) को चार कार्यात्मक हिस्सों (`Manas, Buddhi, Ahaṅkāra, Citta`) में बाँटता है, जबकि **Nyāya–Vaiśeṣika** अलग *buddhi/ahaṅkāra* अंगों को नहीं मानता—वह **`buddhi = क्षणिक ज्ञान (jñāna)`** को *Ātman* का गुण और **सिर्फ एक atomic *manas*** मानता है!',
          'दोनों दर्शन सभी बाहरी ज्ञानेंद्रियों (*jñānendriyas*) को पूरी तरह नकारते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Kuppuswami (1990) flags this exact **inter-school boundary** essential for M.A. exams: in **Sāṃkhya–Vedānta**, `Buddhi` (*mahat*), `Ahaṅkāra`, and `Manas` are evolving internal *Prakṛti* organs (`antaḥkaraṇa`); in **Nyāya**, `buddhi` is NOT a distinct faculty/organ at all—*NS 1.1.15* explicitly equates `buddhi = upalabdhi = jñāna` (`fleeting attribute of Ātman`), leaving strictly **one atomic inner organ (`manas`)**!',
        teachingTakeaway:
          '**Sāṃkhya/Vedānta**: 4-fold *Antaḥkaraṇa* (`Manas ≠ Buddhi`). **Nyāya**: 1 atomic *Manas* (`Buddhi = Jñāna quality`, NOT an organ)!',
        explanationHi:
          'Kuppuswami (1990) इस बड़े अंतर पर ध्यान दिलाते हैं: Sāṃkhya–Vedānta में *Buddhi* और *Ahaṅkāra* जड़ *Prakṛti* के अंग हैं, जबकि Nyāya में **Buddhi** कोई अलग अंग नहीं बल्कि आत्मा में पैदा होने वाला अस्थायी ज्ञान (*jñāna*) है, और अंदरूनी यंत्र सिर्फ एक **atomic *manas*** है।',
        distractorAnalysis: {
          0: {
            trapName: 'Total School Swap',
            whyTempting:
              'Matches the opposite school accurately.',
            refutation:
              'Atomic unchanging *manas* is **Nyāya**, NOT Sāṃkhya–Vedānta!',
          },
          1: {
            trapName: 'Inverted Assignment',
            whyTempting:
              'Both descriptions are real—simply assigned to the wrong darśana!',
            refutation:
              'Fourfold *Prakṛti antaḥkaraṇa* defines **Sāṃkhya**, explicitly repudiated by Nyāya!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both schools preserve all five *jñānendriyas* (*and Sāṃkhya adds five karmendriyas!*).',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Upaniṣadic Consciousness: Kaṭha, Taittirīya & Māṇḍūkya',
        sourceAnchor: 'Kuppuswami (1990); Kaṭha & Māṇḍūkya Upaniṣads',
        stem: 'Assess these statements regarding **Vedic and Upaniṣadic philosophy of mind**:\n(I) In the **Kaṭha Upaniṣad** chariot allegory, *Ātman* sits as the silent Chariot-Owner (*rathī*), **Buddhi** acts as Charioteer, **Manas** acts as the Reins, and sense organs (*Indriyas*) are the restless Horses.\n(II) The **Māṇḍūkya Upaniṣad** analyzes consciousness across **four dimensions**: waking (*Jāgarita*), dream (*Svapna*), dreamless sleep (*Suṣupti*), and **Turīya** (pure non-dual witness permeating all three).\n(III) In the **Taittirīya Upaniṣad’s** five sheaths (*Pañcakośa*), the *Manomaya-kośa* (*mental sheath*) is crowned as the supreme unchanging ultimate Brahman.\nWhich statements are accurate?',
        stemHi: '**वैदिक और उपनिषद** दर्शन से जुड़े इन कथनों को परखिए:\n(I) **Kaṭha Upaniṣad** के रथ रूपक में *Ātman* शांत रथ-स्वामी (*rathī*) है, **Buddhi** सारथी है, **Manas** लगाम है, और इंद्रियाँ (*Indriyas*) चंचल घोड़े हैं।\n(II) **Māṇḍūkya Upaniṣad** चेतना को **चार आयामों** में समझता है: जाग्रत (*Jāgarita*), स्वप्न (*Svapna*), सुषुप्ति (*Suṣupti*), और **Turīya** (तीनों में व्याप्त शुद्ध अद्वैत साक्षी)।\n(III) **Taittirīya Upaniṣad** के पाँच कोशों (*Pañcakośa*) में *Manomaya-kośa* को ही सर्वोच्च अपरिवर्तनीय Brahman बताया गया है।\nकौन-से कथन सही हैं?',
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
          '(I) and (II) faithfully match *Kaṭha 1.3.3–4* and *Māṇḍūkya*. (III) is **false**: *Taittirīya* places *Manomaya* firmly **below** *Vijñānamaya* and *Ānandamaya* as a **sheath (*kośa*) concealing Ātman**, never identifying *manas* with unchanging ultimate *Brahman*!',
        teachingTakeaway:
          'Upaniṣads consistently subordinate *Manomaya-kośa* (`fluctuating thoughts`) below deep bliss and non-dual **Brahman/Ātman**!',
        explanationHi:
          '(I) और (II) *Kaṭha* और *Māṇḍūkya* उपनिषद की बातें बिल्कुल सही रखते हैं। (III) गलत है क्योंकि *Taittirīya Upaniṣad* में *Manomaya-kośa* सिर्फ एक मध्य स्तर का आवरण है, जिसके ऊपर *Vijñānamaya* और *Ānandamaya* तथा उनके भी पार **Brahman/Ātman** है।',
        distractorAnalysis: {
          0: {
            trapName: 'Omission of Māṇḍūkya',
            whyTempting:
              'Checked only *Kaṭha*.',
            refutation:
              '(II) gives the canonical *Māṇḍūkya* four-state structure.',
          },
          1: {
            trapName: 'Sheath Confusion Trap',
            whyTempting:
              'Notices `"Brahman"` in *Taittirīya*.',
            refutation:
              '*Taittirīya* specifically ascends *past* *Annamaya → Prāṇamaya → **Manomaya** → Vijñānamaya → Ānandamaya*!',
          },
          2: {
            trapName: 'Unfiltered Trap',
            whyTempting:
              'Missed the subtle error in (III).',
            refutation:
              'No Upaniṣad equates the *Manomaya* sheath with ultimate unchanging Brahman.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Nyāya Lotus-Petal Analogy (*Śatapatra-vedha*)',
        sourceAnchor: 'Chakrabarti (2001), Ch. 5',
        stem: '**Assertion (A):** Critics attack Nyāya’s atomic *manas* by pointing out that eating a warm sweet cake seems to deliver taste, smell, sight, and sound **simultaneously**.\n**Reason (R):** Nyāya answers via the **piercing of a hundred lotus petals (*śatapatra-vedha*)** and **whirling firebrand (*alātacakra*)** analogies: atomic *manas* shifts among sensory organs at imperceptible microsecond speeds, creating the *phenomenological illusion* of simultaneity across genuinely sequential steps.',
        stemHi: '**Assertion (A):** आलोचक Nyāya के atomic *manas* पर हमला करते हैं कि गरम मीठा केक खाते समय स्वाद, गंध, रूप और आवाज़ सब **एक साथ** महसूस होते दिखते हैं।\n**Reason (R):** Nyāya **सौ कमल की पंखुड़ियों में सुई चुभोने (*śatapatra-vedha*)** और **घूमती हुई लुआठी (*alātacakra*)** के उदाहरण से जवाब देता है कि atomic *manas* पलक झपकते ही इतनी तेज़ी से इंद्रियों के बीच घूमता है कि क्रमिक प्रक्रिया भी हमें एक साथ होने का भ्रम देती है।',
        options: [
          '(A) is false, because Nyāya concedes atomic *manas* perceives all five senses in exact simultaneity.',
          'Both (A) and (R) are true, and (R) accurately explains Nyāya’s counter-reply.',
          '(A) is true, but (R) is false because Nyāya argues the mind has five distinct sub-atoms splitting concurrently.',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि Nyāya मानता है कि atomic *manas* पाँचों इंद्रियों को बिल्कुल एक ही पल में जानता है।',
          '(A) और (R) दोनों सही हैं, और (R) Nyāya के जवाब को ठीक से समझाता है।',
          '(A) सही है, पर (R) गलत है क्योंकि Nyāya कहता है कि मन पाँच अलग उप-परमाणुओं में बँट जाता है।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Chakrabarti (Ch. 5) presents this exact dialectic: just as piercing 100 stacked lotus petals with one needle or spinning one blazing torch fast (`alātacakra`) mimics one solid ring or instant puncture despite strictly **serial micro-events**, hyper-fast atomic *manas* defends `yugapaj-jñānānutpatti` effortlessly!',
        teachingTakeaway:
          '**100 Lotus Petals** (`śatapatra-vedha`) + **Whirling Firebrand** (`alātacakra`) = Nyāya’s classic defense of serial attention!',
        explanationHi:
          'Chakrabarti (Ch. 5) यह सुंदर न्यायिक तर्क देते हैं: जैसे घूमती हुई जलती लकड़ी एक पूरा गोला दिखती है या सौ पंखुड़ियों में सुई एक साथ चुभती लगती है पर असल में वह एक के बाद एक होती है, वैसे ही *manas* अति-तीव्र गति से एक-एक इंद्रिय पर जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Concession Error',
            whyTempting:
              'Eating cake *feels* simultaneous!',
            refutation:
              'If Nyāya conceded *true simultaneous perception*, its entire *NS 1.1.16* proof for *manas* would collapse!',
          },
          2: {
            trapName: 'Multiplicity Fabrication',
            whyTempting:
              'Sounds clever (*"five mini-atoms"*).',
            refutation:
              'Nyāya proves **strictly ONE atomic *manas* per *Ātman*** (`precisely to account for unified attentional control`).',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) reproduce classical Nyāya debate faithfully.',
          },
        },
      },

      // --- UNIT 2 MCQs ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Yoga-Vāsiṣṭha: Manomātra & Pauruṣa vs. Daiva',
        sourceAnchor: 'The Yoga-Vāsiṣṭha-Mahārāmāyaṇa; B. L. Atreya (1936)',
        stem: 'In the **Yoga-Vāsiṣṭha-Mahārāmāyaṇa**, what does Vasiṣṭha teach Prince Rāma regarding the relationship between **world-creation (`manomātram idaṃ jagat`)**, **fatalism (`Daiva`)**, and **free human effort (`Pauruṣa`)**?',
        stemHi: '**Yoga-Vāsiṣṭha-Mahārāmāyaṇa** में ऋषि Vasiṣṭha राजकुमार Rāma को **संसार-रचना (`manomātram idaṃ jagat`)**, **भाग्य (`Daiva`)**, और **स्वतंत्र पुरुषार्थ (`Pauruṣa`)** के रिश्ते पर क्या उपदेश देते हैं?',
        options: [
          'Because the world is sheer mental appearance (*mano-mātra*), all human action is futile and seekers should wait passively for fate (*Daiva*).',
          'Because physical mountains exist independently as eternal dead atoms, human thoughts can never alter mental distress.',
          'The world’s suffering arises from **mind’s habitual *saṅkalpa* and *vāsanās*** inside Pure Consciousness—and **vigorous present free effort (*Pauruṣa*) conquers blind fatalism (*Daiva*)**, purifying mind into fearless **Jīvanmukti** (*active living liberation*).',
          'Rāma must abandon his royal duties completely and spend his life blaming previous lives’ destiny.',
        ],
        optionsHi: [
          'चूँकि संसार केवल मानसिक आभास (*mano-mātra*) है, इसलिए हर मानवीय प्रयास व्यर्थ है और साधक को चुपचाप भाग्य (*Daiva*) का इंतज़ार करना चाहिए।',
          'चूँकि पहाड़ शाश्वत जड़ परमाणुओं से स्वतंत्र रूप से बने हैं, इसलिए इंसानी विचार कभी मानसिक दुख नहीं बदल सकते।',
          'संसार का दुख शुद्ध चेतना में मन की **saṅkalpa और vāsanās** की आदतों से बनता है—और **वर्तमान का सजग पुरुषार्थ (*Pauruṣa*) अंधे भाग्य (*Daiva*) को जीतकर** मन को शुद्ध और सक्रिय **Jīvanmukti** में बदल देता है।',
          'Rāma को अपने राजकाज छोड़कर पूरी ज़िंदगी पिछले जन्म के भाग्य को कोसना चाहिए।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Never confuse *Yoga-Vāsiṣṭha’s* non-dual idealism with gloomy fatalism! **Prakaraṇa II** fiercely elevates **Pauruṣa** (`self-effort reshaping mind`) over cowardly appeals to **Daiva** (*"only fools worship blind fate as destiny!"*)—showing because *manas* forged our mental shackles through *vāsanās*, awakened effort frees us right inside active life (**Jīvanmukti**)!',
        teachingTakeaway:
          '*Yoga-Vāsiṣṭha*: **Mind makes bondage (`saṅkalpa`), so *Pauruṣa* (present free effort) triumphs over *Daiva* (fate) → active *Jīvanmukti*!**',
        explanationHi:
          '*Yoga-Vāsiṣṭha* को कभी निराशावादी भाग्यवाद नहीं समझना चाहिए। Vasiṣṭha साफ कहते हैं कि ’मन ही संसार बनाता है’, इसलिए कायरों की तरह **Daiva** (भाग्य) को रोने के बजाय वर्तमान के प्रयास (**Pauruṣa**) से मन को बदलना ही **Jīvanmukti** का रास्ता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Quietist Fatalism Caricature',
            whyTempting:
              'People assume *"world is dream-like"* entails passive inactivity.',
            refutation:
              'Vasiṣṭha explicitly **denounces fatalism (`Daiva`)** across Prakaraṇa II as laziness!',
          },
          1: {
            trapName: 'Nyāya Materialism Swap',
            whyTempting:
              'Describes Nyāya–Vaiśeṣika atomism.',
            refutation:
              'Opposite of *manomātram idaṃ jagat* idealism!',
          },
          3: {
            trapName: 'Ascetic Abandonment Flip',
            whyTempting:
              'Rāma began despondent wanting to quit.',
            refutation:
              'The entire epic dialogue aims *to cure Rāma’s paralysis* and return him to luminous, non-attached action (**Jīvanmukti**, *King Janaka model*)!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Dharmarāja (Vedāntaparibhāṣā Ch. I): Vṛtti & Why Manas ≠ Indriya',
        sourceAnchor: 'Dharmarāja Adhvarin, Vedāntaparibhāṣā, Ch. I',
        stem: 'In Chapter I of **Vedāntaparibhāṣā**, **how** does an external pot get perceived according to **Dharmarāja Adhvarin**, and **why** does he reject Nyāya’s doctrine that **Manas is an *indriya* (sense organ)**?',
        stemHi: '**Vedāntaparibhāṣā** के पहले अध्याय में **Dharmarāja Adhvarin** के अनुसार बाहरी घड़े का प्रत्यक्ष **कैसे** होता है, और वे Nyāya के इस मत को **क्यों** खारिज करते हैं कि **Manas एक *indriya* (इंद्रिय) है**?',
        options: [
          'The subtle **antaḥkaraṇa streams outward** through the eye like irrigation water filling a square bed (**vṛtti**) to unify **Pramāṇa- and Viṣaya-Caitanya**; **Manas is NOT an *indriya*** because inner states like pleasure (*sukha*) are **immediately known by the *Sākṣin* (Witness)** without sense mediation (supported by *Gītā*/*Upaniṣad* text).',
          'Dharmarāja holds physical eyes create tiny brain photographs while *manas* operates strictly as Nyāya’s sixth atomic organ.',
          'Dharmarāja agrees external objects never exist and denies *antaḥkaraṇa* undergoes any structural modification.',
          'Because *antaḥkaraṇa* stays strictly motionless inside the heart and never contacts distant pots.',
        ],
        optionsHi: [
          'सूक्ष्म **antaḥkaraṇa** आँख से सिंचाई के पानी की तरह बाहर बहकर घड़े का आकार (**vṛtti**) लेता है जिससे **Pramāṇa- और Viṣaya-Caitanya** एक हो जाते हैं; **Manas *indriya* नहीं है** क्योंकि सुख (*sukha*) आदि अंदरूनी भाव बिना किसी इंद्रिय के सीधे **Sākṣin (साक्षी)** द्वारा जाने जाते हैं (*Gītā/Upaniṣad* के प्रमाण से)।',
          'Dharmarāja मानते हैं कि आँखें दिमाग़ में छोटी तस्वीरें बनाती हैं और *manas* पूरी तरह Nyāya के छठे atomic अंग की तरह काम करता है।',
          'Dharmarāja सहमत हैं कि बाहरी वस्तुएँ होती ही नहीं और *antaḥkaraṇa* में कोई बदलाव नहीं होता।',
          'क्योंकि *antaḥkaraṇa* हमेशा हृदय के भीतर बिना हिले स्थिर रहता है और कभी दूर के घड़ों तक नहीं जाता।',
        ],
        correctIndex: 0,
        correctExplanation:
          'This dual mechanism defines *Vedāntaparibhāṣā* Ch. I: **(1) *Taṭāka-kulyā* (Tank-Trench Analogy)** shows *antaḥkaraṇa* flowing out to take pot-shape (`vṛtti`), merging `Pramāṇa-` & `Viṣaya-caitanya`; **(2)** **Manas ≠ *Indriya*** refutes Nyāya cleanly—since pleasure/pain sit un-veiled before the **Sākṣin**, inserting an inner sense-organ creates useless machinery and violates *Gītā 15.7* (*"manaḥ-ṣaṣṭhānīndriyāṇi"* properly explained)!',
        teachingTakeaway:
          '**Vṛtti = outgoing mind-channel (`tank water`) uniting consciousness**; **Manas ≠ *Indriya*** (`inner *sukha* is *sākṣi-pratyakṣa*`!).',
        explanationHi:
          '*Vedāntaparibhāṣā* Ch. I के दो मुख्य बिंदु हैं: (1) **Taṭāka-kulyā (तालाब-नाली)** के उदाहरण से *antaḥkaraṇa* का बाहर जाकर घड़े के आकार में ढलना (**vṛtti**), और (2) अंदर के सुख-दुख का सीधा **Sākṣi-pratyakṣa** होना, जो साबित करता है कि **Manas कोई indriya नहीं** है।',
        distractorAnalysis: {
          1: {
            trapName: 'Representationist + Nyāya Hybrid',
            whyTempting:
              'Blends modern brains with Nyāya.',
            refutation:
              'Dharmarāja fiercely rejects *both* indirect inner copies *and* calling *manas* an *indriya*!',
          },
          2: {
            trapName: 'Vijñānavāda Conflation',
            whyTempting:
              'Mistakes Advaita for Yogācāra subjective idealism.',
            refutation:
              'Advaita fiercely upholds empirical realism (*vyāvahārika* pot exists outside before *vṛtti* reaches it!)!',
          },
          3: {
            trapName: 'Inactivity Confusion',
            whyTempting:
              'Some thinkers reject *vṛtti* movement.',
            refutation:
              'Dharmarāja explicitly champions **vṛtti-nirgama** (mind flowing outward cleanly through sense channels)!',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Thupten Jinpa (2020, Ch. 1): Buddhist Definition of Citta vs. Caittas',
        sourceAnchor: 'Thupten Jinpa (Ed.), Science and Philosophy in the Indian Buddhist Classics (2020), Ch. 1',
        stem: 'How does classical Indian Buddhism—as systematized in **Thupten Jinpa (2020, Vol. II, Ch. 1)**—define **mind (*citta / vijñāna*)**, and how do **primary minds** differ from **mental factors (*caittas*)**?',
        stemHi: 'शास्त्रीय भारतीय बौद्ध दर्शन (**Thupten Jinpa 2020, Vol. II, Ch. 1**) **मन (*citta / vijñāna*)** को कैसे परिभाषित करता है, और **primary minds** तथा **mental factors (*caittas*)** में क्या फर्क है?',
        options: [
          'Mind is an unchanging eternal atomic pearl (`Ātman`) completely detached from sensory channels.',
          'Mind is strictly physical gray neural tissue lacking non-physical luminosity.',
          'Mind is purely unthinking subconscious instinct devoid of intentionality (*knowing*).',
          'Mind is defined as **mere clarity (*luminosity, non-obstructiveness*) and knowing (*cognizing*)** (*neither dead physical matter nor eternal Soul*); **Primary mind (*citta*)** apprehends the **bare entity** of an object, whereas **51 Mental Factors (*caittas*)** apprehend **distinctive affective/qualitative features** (*feeling, attention, intention, compassion, anger*).',
        ],
        optionsHi: [
          'मन एक अपरिवर्तनीय शाश्वत परमाणु मोती (*Ātman*) है जो इंद्रियों से पूरी तरह कटा रहता है।',
          'मन केवल दिमाग़ का भूरा भौतिक मांस है जिसमें कोई गैर-भौतिक चमक नहीं होती।',
          'मन केवल बिना किसी जानने (*knowing*) की क्षमता वाली अवचेतन आदत है।',
          'मन को **केवल स्पष्टता (*luminosity/गैर-भौतिक खुलापन*) और जानने (*cognizing*)** के रूप में परिभाषित किया गया है (*न जड़ पदार्थ, न शाश्वत आत्मा*); **Primary mind (*citta*)** वस्तु के **मूल रूप** को पकड़ता है, जबकि **51 Mental Factors (*caittas*)** उसके **भावनात्मक/गुणात्मक पहलुओं** (*वेदना, ध्यान, करुणा, क्रोध*) को पकड़ते हैं।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Jinpa’s Ch. 1 highlights Buddhism’s crisp middle path: defining *citta* via **clarity (`gsal ba`: non-physical luminous openness)** + **knowing (`rig pa`: intentional cognition)** avoids *both* Cārvāka dead-matter physicalism AND eternalist *Ātmavāda*—while separating **Primary awareness (*citta*)** (`bare thing`) cleanly from **51 *Caittas*** (`affective & ethical qualifiers`)!',
        teachingTakeaway:
          '**Mind = Clarity + Knowing** (`not matter, not eternal Ātman`); **Citta** grasps *bare object*, **Caittas** grasp *attitudes & details*!',
        explanationHi:
          'Jinpa Ch. 1 बौद्ध दर्शन के मध्यम मार्ग को दिखाते हैं: मन की परिभाषा **clarity (`gsal ba`) + knowing (`rig pa`)** है, जो Cārvāka भौतिकवाद और शाश्वत *Ātman* दोनों से बचती है। **Citta** पूरे विषय को पकड़ता है और **51 Caittas** उसमें जुड़े रवैयों को आकार देते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Ātmavāda Contradiction',
            whyTempting:
              'Nyāya/Vedānta eternal Self.',
            refutation:
              'Buddhism’s central pillar (**Anātman**) flatly denies any unchanging atomic soul behind shifting *cittas*!',
          },
          1: {
            trapName: 'Physicalist Reduction Error',
            whyTempting:
              'Contemporary Western neuroscience assumption.',
            refutation:
              'Indian Buddhism treats physical organs purely as **cooperating conditions**, insisting mind’s **substantial cause** is non-material preceding awareness!',
          },
          2: {
            trapName: 'Unconscious Instinct Mistake',
            whyTempting:
              'Distractor.',
            refutation:
              '**Knowing (*rig pa*)** is literally half of Buddhism’s core definition of mind!',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Dharmarāja on Immediate Śabda Perception ("You Are the Tenth!")',
        sourceAnchor: 'Dharmarāja Adhvarin, Vedāntaparibhāṣā, Ch. I',
        stem: '**Assertion (A):** In Chapter I of *Vedāntaparibhāṣā*, Dharmarāja argues that perceptual immediacy (*pratyakṣatva*) does *not* strictly require physical sense–object contact (`against Gautama’s NS 1.1.4`).\n**Reason (R):** Because the true essence of **pratyakṣa** is simply the **unification of Pramāṇa-caitanya and Viṣaya-caitanya** (`absence of difference between knowing consciousness and object consciousness`), even verbal testimony (**Śabda**) like *"You are the Tenth Man!"* (`Daśamas tvam asi` / *"Tat Tvam Asi"*) yields genuine **immediate perceptual knowledge** when the object is already immediately present!',
        stemHi: '**Assertion (A):** *Vedāntaparibhāṣā* के पहले अध्याय में Dharmarāja तर्क देते हैं कि ज्ञान की प्रत्यक्षता (*pratyakṣatva*) के लिए हमेशा इंद्रिय–वस्तु संपर्क ज़रूरी नहीं है (`Gautama के NS 1.1.4 के विरुद्ध`)।\n**Reason (R):** क्योंकि **pratyakṣa** का असली सार सिर्फ **Pramāṇa-caitanya और Viṣaya-caitanya का एक होना (*abheda*)** है, इसलिए **Śabda** (शब्द) जैसे *’तुम ही दसवें हो!’* (`Daśamas tvam asi` / *’Tat Tvam Asi’*) से भी तुरंत **अपरिमित प्रत्यक्ष ज्ञान** हो सकता है जब विषय पहले से सामने मौजूद हो!',
        options: [
          '(A) is false, because Dharmarāja wholly adopts Gautama’s sense-contact rule *indriyārtha-sannikarṣa*.',
          '(A) is true, but (R) is false because Dharmarāja excludes *Śabda* from ever revealing immediate reality.',
          'Both (A) and (R) are true, and (R) accurately explains (A).',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि Dharmarāja Gautama के *indriyārtha-sannikarṣa* नियम को पूरी तरह स्वीकार करते हैं।',
          '(A) सही है, पर (R) गलत है क्योंकि Dharmarāja *Śabda* से कभी भी सीधा सत्य दिखने से मना करते हैं।',
          '(A) और (R) दोनों सही हैं, और (R) बिल्कुल ठीक से (A) को समझाता है।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'This celebrated Advaita doctrine from *Vedāntaparibhāṣā* Ch. I rescues *Śabda*-born liberating realization (*Tat Tvam Asi*): freeing *pratyakṣa* from sensory-organ tyranny (**defining immediacy via *abheda* uniting `Pramāṇa` and `Viṣaya-caitanya`**!) explains *both* direct Witnessing of *sukha* (without *indriya*!) *and* immediate self-recognition upon hearing *"You are the Tenth!"*',
        teachingTakeaway:
          '**Advaita *Pratyakṣa* = Unification of *Pramāṇa* & *Viṣaya-Caitanya***—not blind mechanical sense-bumping! Hence *"You are the Tenth"* is *immediate*!',
        explanationHi:
          'Advaita के लिए यह बहुत ज़रूरी है कि उपनिषद के *’Tat Tvam Asi’* जैसे वाक्यों (**Śabda**) से भी परोक्ष नहीं बल्कि सीधा प्रत्यक्ष बोध हो सके। इसलिए Dharmarāja प्रत्यक्ष की परिभाषा इंद्रिय-संपर्क से हटाकर **Pramāṇa- और Viṣaya-caitanya की एकता** पर टिकाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Nyāya-Sūtra Assimilation',
            whyTempting:
              'Memory from `DSC 4` Nyāya!',
            refutation:
              'Dharmarāja **explicitly rejects** *NS 1.1.4* because *Īśvara*’s perception and immediate internal/verbal enlightenment occur without physical sense-organs!',
          },
          1: {
            trapName: 'Mediate-Only Bias',
            whyTempting:
              'Nyāya holds *Śabda* is ALWAYS mediate (`parokṣa`)!',
            refutation:
              'Advaita’s signature epistemological coup in Ch. I is proving **Śabda-janya-aparokṣa-jñāna** (*"You are the Tenth"* / *"Tat Tvam Asi"*)!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) reproduce Ch. I of *Vedāntaparibhāṣā* faithfully.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Cross-Unit 2: Yoga-Vāsiṣṭha, Advaita & Buddhism',
        sourceAnchor: 'Yoga-Vāsiṣṭha; Vedāntaparibhāṣā Ch. I; Jinpa (2020)',
        stem: 'Inspect these three comparisons across **Unit 2**:\n(I) Both **Advaita Vedānta** (*Vedāntaparibhāṣā*) and **Yoga-Vāsiṣṭha** ground experience ultimately in **non-dual Pure Consciousness (*Cit / Brahman*)**, while differing in pedagogical framing (systematic empirical realism of *vyāvahārika* vs. poetic *dṛṣṭi-sṛṣṭi* dream analogy).\n(II) Both **Abhidharma Buddhism (*Jinpa 2020*)** and **Advaita Vedānta** reject reducing consciousness merely to physical earth/water/air matter.\n(III) Indian Buddhism (*Jinpa Ch. 1*) agrees with *Yoga-Vāsiṣṭha* and Advaita that an eternal, unchanging **Ātman–Brahman** permanently abides behind all experiences.\nWhich statements are accurate?',
        stemHi: '**Unit 2** से जुड़ी इन तीन तुलनाओं को जाँचिए:\n(I) **Advaita Vedānta** (*Vedāntaparibhāṣā*) और **Yoga-Vāsiṣṭha** दोनों अनुभव का अंतिम आधार **अद्वैत शुद्ध चेतना (*Cit / Brahman*)** को मानते हैं, बस सिखाने का तरीका अलग है (*vyāvahārika* यथार्थवाद बनाम *dṛṣṭi-sṛṣṭi* स्वप्न उदाहरण)।\n(II) **Abhidharma Buddhism (*Jinpa 2020*)** और **Advaita Vedānta** दोनों चेतना को पृथ्वी-जल-वायु जैसे भौतिक पदार्थ में घटाने से इनकार करते हैं।\n(III) भारतीय बौद्ध दर्शन (*Jinpa Ch. 1*) *Yoga-Vāsiṣṭha* और Advaita से सहमत है कि सभी अनुभवों के पीछे एक शाश्वत, अपरिवर्तनीय **Ātman–Brahman** स्थायी रूप से टिकता है।\nकौन-से कथन सही हैं?',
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
          '(I) and (II) nail subtle agreements and methodological contrasts cleanly. (III) is **totally false**: Indian Abhidharma/Madhyamaka/Pramāṇa traditions (**Jinpa Ch. 1**) vigorously reject **Ātman / eternal unchanging Soul**, treating mind strictly as a **momentary, selfless causal continuum**!',
        teachingTakeaway:
          '**Buddhism + Advaita** both reject **Dead-Matter Physicalism**; yet split violently over **Selfless Stream (*Anātman*)** vs. **Eternal Witness (*Ātman*)**!',
        explanationHi:
          '(I) और (II) Advaita, Yoga-Vāsiṣṭha और बौद्ध दर्शन के असली संबंध को सही पकड़ते हैं। (III) पूरी तरह गलत है क्योंकि बौद्ध परंपरा (**Jinpa Ch. 1**) किसी भी शाश्वत और अपरिवर्तनीय **Ātman** का सख्त विरोध करती है और मन को क्षणिक धारा (*anātman*) मानती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Partial Selection',
            whyTempting:
              'Focused solely on Vedāntic kinship.',
            refutation:
              '(II) captures the real anti-materialist alliance shared by Buddhism and Vedānta against Cārvāka.',
          },
          2: {
            trapName: 'Hindu–Buddhist Conflation',
            whyTempting:
              'Common Western confusion blending *Citta* into eternal *Brahman*.',
            refutation:
              'Chapter 1 of Jinpa (2020) keeps **selfless impermanent *citta*** completely distinct from eternalist *Ātmavāda*!',
          },
          3: {
            trapName: 'Unfiltered Trap',
            whyTempting:
              'Missed (III)’s classic trap.',
            refutation:
              '(III) directly violates Buddhism’s defining doctrine of **Anātman**.',
          },
        },
      },

      // --- UNIT 3 MCQs ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Udayana (Ātmatattvaviveka): Refuting Momentariness via Memory & Karma',
        sourceAnchor: 'Udayana, Ātmatattvaviveka (1989); Chakrabarti (2001) Appendix',
        stem: 'In **Ātmatattvaviveka**, why does **Udayana** argue that Buddhist **universal momentariness (*Kṣaṇikavāda*)** destroys memory, recognition (**pratyabhijñā**), and moral **karma**?',
        stemHi: '**Ātmatattvaviveka** में **Udayana** क्यों तर्क देते हैं कि बौद्ध **सर्व-क्षणिकतावाद (*Kṣaṇikavāda*)** स्मृति, पहचान (**pratyabhijñā**), और नैतिक **karma** को नष्ट कर देता है?',
        options: [
          'Because Buddhism rejects causality completely in empirical nature.',
          'Because Udayana asserts *manas* itself is the supreme immortal Consciousness rather than an instrument.',
          'Because Buddhism accepts *Ātman* explicitly inside every Abhidharma textbook.',
          'Because if yesterday’s experiencer perished instantaneously and today’s awareness is a wholly different momentary flash, nobody could recognize ***"The very thing I saw yesterday, I touch today"***—and moral action would fall into **losing earned merit (*kṛta-nāśa*)** and **punishing an innocent successor (*akṛtābhyāgama*)**!',
        ],
        optionsHi: [
          'क्योंकि बौद्ध दर्शन प्रकृति में कार्य-कारण के नियम को पूरी तरह नकारता है।',
          'क्योंकि Udayana *manas* को ही एक यंत्र के बजाय सर्वोच्च अमर चेतना मानते हैं।',
          'क्योंकि बौद्ध दर्शन अपनी हर Abhidharma किताब में *Ātman* को साफ तौर पर मानता है।',
          'क्योंकि अगर कल अनुभव करने वाला क्षण तुरंत नष्ट हो गया और आज का ज्ञान कोई बिल्कुल नई चीज़ है, तो कोई यह नहीं पहचान पाएगा कि ***’जिसे मैंने कल देखा था, आज उसी को छू रहा हूँ’***—और कर्म में **किए हुए फल के नष्ट होने (*kṛta-nāśa*)** तथा **बिना किए कर्म का फल भोगने (*akṛtābhyāgama*)** का दोष आ जाएगा!',
        ],
        correctIndex: 3,
        correctExplanation:
          'Udayana wields **three interlocked arguments** from *Ātmatattvaviveka*: **(1) Recognition (*pratyabhijñā*)**, **(2) Cross-sensory integration**, and **(3) Moral karmic coherence (`kṛta-hāna / akṛtābhyāgama`)**—proving fleeting cognitive qualities (`guṇas`) demand one persisting **dravya substratum (`Ātman`)**!',
        teachingTakeaway:
          'Udayana’s Formula: Without enduring **Ātman**, *"I saw then what I touch now"* breaks, and **one moment commits karma while another unrelated moment suffers it (`akṛtābhyāgama`)**!',
        explanationHi:
          'Udayana के तीन जुड़े हुए प्रहार हैं: पहचान (**pratyabhijñā**), अलग-अलग इंद्रियों के अनुभव को एक ’मैं’ में जोड़ना, और **kṛta-nāśa / akṛtābhyāgama** (एक क्षण कर्म करे और दूसरा नया क्षण फल भोगे)। इसलिए वे एक स्थायी **Ātman** को ज़रूरी बताते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Causality Misattribution',
            whyTempting:
              'Mistakes momentariness for random chance.',
            refutation:
              'Buddhism is staunchly **causal (*Pratītyasamutpāda*)**—Udayana attacks specifically whether *sheer causal likeness between different momentary things* produces **first-person memory & moral justice**!',
          },
          1: {
            trapName: 'Nyāya Internal Flip',
            whyTempting:
              'Swaps *manas* and *Ātman*!',
            refutation:
              'Udayana defends **Ātman** as conscious owner, keeping *manas* strictly as its atomic **instrument**!',
          },
          2: {
            trapName: 'Opposite Thesis',
            whyTempting:
              'False historical claim.',
            refutation:
              'Vasubandhu and Abhidharma categorically reject eternal *Ātman*.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Chakrabarti Appendix: Anuvyavasāya vs. Svaprakāśa',
        sourceAnchor: 'Chakrabarti (2001), Appendix pp. 219–276',
        stem: 'How does **Nyāya** (**Chakrabarti 2001 Appendix**) defend its theory of **Anuvyavasāya** (*second-order introspection*) against the **Buddhist / Advaita** charge of infinite regress (**anavasthā**)?',
        stemHi: '**Nyāya** (**Chakrabarti 2001 Appendix**) अपने **Anuvyavasāya** (*दूसरे क्रम के आत्म-निरीक्षण*) के सिद्धांत को **बौद्ध / Advaita** के अनवस्था (**anavasthā / infinite regress**) के आरोप से कैसे बचाता है?',
        options: [
          'Nyāya concedes infinite regress and accepts *svaprakāśa* (*self-luminosity*) unconditionally.',
          'Nyāya proves first-order cognitions vanish completely without ever lighting up outer objects.',
          'Nyāya argues **first-order cognition (`vyavasāya`: `"Pot!"`) completes its illuminating job without needing to know *itself***; **second-order `anuvyavasāya` (`"I know I see a pot"`) arises ONLY *optionally* when prompted by reflective interest**—halting regress cleanly!',
          'Nyāya declares every cognition has three simultaneous self-reflexive mirrors built inside.',
        ],
        optionsHi: [
          'Nyāya अनवस्था दोष मानकर बिना शर्त *svaprakāśa* (*स्व-प्रकाशता*) को स्वीकार कर लेता है।',
          'Nyāya साबित करता है कि पहले स्तर का ज्ञान बिना बाहरी वस्तुओं को दिखाए ही पूरी तरह नष्ट हो जाता है।',
          'Nyāya कहता है कि **पहला ज्ञान (`vyavasāya`: `’घड़ा!’`) खुद को जाने बिना ही बाहर की चीज़ को दिखाने का काम पूरा कर देता है**; **दूसरा ज्ञान `anuvyavasāya` (`’मैं जानता हूँ कि मैं घड़ा देख रहा हूँ’`) सिर्फ *कभी-कभी* (optionally) इच्छा होने पर उठता है**—जिससे infinite regress वहीं रुक जाता है!',
          'Nyāya घोषणा करता है कि हर ज्ञान के अंदर एक साथ तीन स्व-प्रतिबिंबित शीशे लगे होते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Just as a **knife cuts bread without needing to slice its own steel blade**, Cognition-1 reveals the pot cleanly on its own (**parataḥ-prakāśa**). Only *when* introspection turns inward via *manas* does **anuvyavasāya (`Cognition-2`)** occur—requiring no obligatory Cognition-3 unless chosen—neatly breaking **anavasthā**!',
        teachingTakeaway:
          '**Knife cuts other things without cutting itself** → `Anuvyavasāya` is **optional** (`stops infinite regress cleanly`), whereas Buddhists reply with *un-introspected memory*!',
        explanationHi:
          'Nyāya के अनुसार जैसे **चाकू बाकी सब्जियाँ काटता है पर खुद को नहीं काटता**, वैसे ही पहला ज्ञान घड़े को दिखा देता है (*parataḥ-prakāśa*)। `Anuvyavasāya` हर बार होना ज़रूरी नहीं है, वह सिर्फ तब होता है जब *manas* अंदर मुड़कर देखता है—इसलिए अनंत श्रृंखला नहीं बनती।',
        distractorAnalysis: {
          0: {
            trapName: 'School Surrender Myth',
            whyTempting:
              'Infinite regress sounds lethal!',
            refutation:
              'Nyāya fiercely *rejects* `svaprakāśa` across Udayana, Gaṅgeśa, and Chakrabarti!',
          },
          1: {
            trapName: 'Skeptical Distortion',
            whyTempting:
              'Distorts `"non-self-luminous."`',
            refutation:
              'Non-self-luminous (`parataḥ-prakāśa`) illuminates **external pots (`viṣaya-prakāśa`)** effortlessly—it merely doesn’t illuminate *itself* automatically!',
          },
          3: {
            trapName: 'Dignāga’s Svasaṃvedana Reversal',
            whyTempting:
              'Tri-part cognition belongs to **Dignāga** (`grāhya + grāhaka + svasaṃvitti`), NOT Nyāya!',
            refutation:
              'You are describing Nyāya’s exact Buddhist *adversary*!',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Buddhist Replies: Flame/Curd Analogies & Vasubandhu on Pudgala',
        sourceAnchor: 'Chakrabarti Appendix; Suggested Readings #8 Vasubandhu, #13 Milindapañha',
        stem: 'How do **Indian Buddhists** (*Nāgasena in Milindapañha*, **Vasubandhu in *Abhidharmakośa Ch. IX***) counter Udayana’s moral/memory critique and refute **Pudgalavāda**’s compromise *"Person"*?',
        stemHi: '**भारतीय बौद्ध विचारक** (*Milindapañha में Nāgasena*, *Abhidharmakośa Ch. IX में Vasubandhu*) Udayana की नैतिक/स्मृति वाली आलोचना का जवाब कैसे देते हैं और **Pudgalavāda** के समझौतावादी *’Person’* का खंडन कैसे करते हैं?',
        options: [
          'They compare karmic/memory continuity to a **single candle-flame (`neither identical nor wholly unrelated`)** or milk-to-curd transformation transferring causal imprints (**vāsanā / santāna**) cleanly without eternal substances; against **Pudgalavāda**, **Vasubandhu** proves an *"inexpressible Person neither same nor distinct from aggregates"* collapses into **mere nominal label (*prajñapti-sat*)**.',
          'They argue eternal unchanged *Ātman* explains learning and spiritual growth effortlessly without change.',
          'They embrace *Pudgala* enthusiastically as an eternal indivisible crystal soul inside the brain.',
          'They reject causal laws altogether in favor of random spontaneous miracles.',
        ],
        optionsHi: [
          'वे स्मृति और कर्म की निरंतरता की तुलना **मोमबत्ती की लौ (*न बिल्कुल वही, न बिल्कुल अलग*)** या दूध से दही बनने से करते हैं जो बिना किसी शाश्वत आत्मा के संस्कार (**vāsanā / santāna**) आगे बढ़ाती है; और **Pudgalavāda** के खिलाफ **Vasubandhu** साबित करते हैं कि स्कंधों से ’न एक, न अलग’ कोई अनिर्वचनीय Person बस **बोलचाल का नाम (*prajñapti-sat*)** है।',
          'वे तर्क देते हैं कि एक अपरिवर्तनीय शाश्वत *Ātman* बिना किसी बदलाव के ही सीखने और आध्यात्मिक विकास को समझा देता है।',
          'वे *Pudgala* को दिमाग़ के अंदर मौजूद एक शाश्वत अविभाज्य स्फटिक आत्मा के रूप में खुशी-खुशी मान लेते हैं।',
          'वे अचानक होने वाले चमत्कारों के पक्ष में कार्य-कारण के सभी नियमों को ही खारिज कर देते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'This unit-3 dialectic unites Suggested Readings cleanly with Udayana: **flame/curd causality (*santāna*)** answers *"Who reaps karma?"* (`"Not the exact same substance, yet not a stranger outside this causal chain!"`), while Vasubandhu exposes *Pudgalavāda’s* half-hearted *"inexpressible Person"* as logically impossible—leaving **Person (`pudgala`)** purely a useful conventional name (**prajñapti-sat**)!',
        teachingTakeaway:
          '**Candle-Flame / Curd Chain (`santāna`)** = responsibility without static Soul; **Pudgala** = conventional name (`prajñapti-sat`), never **dravya-sat**!',
        explanationHi:
          'लौ और दूध-दही के उदाहरण से **santāna** दिखाता है कि बिना किसी ठोस स्थायी आत्मा के भी कर्मफल और याद की ज़िम्मेदारी आगे चलती है। वहीं Vasubandhu *Kośa IX* में साफ करते हैं कि ’व्यक्ति’ असली तत्व (*dravya-sat*) नहीं बल्कि सिर्फ नाम (**prajñapti-sat**) है।',
        distractorAnalysis: {
          1: {
            trapName: 'Immunization Inversion',
            whyTempting:
              'Exactly what Vasubandhu attacks in Nyāya!',
            refutation:
              'Buddhists press the exact *reverse*: an **unchanging eternal *Ātman* cannot learn or suffer**!',
          },
          2: {
            trapName: 'Target Endorsement Error',
            whyTempting:
              'Pudgalavādins *were* an actual minor Buddhist school!',
            refutation:
              '**Vasubandhu (`Abhidharmakośa Ch. IX`)** is *famous specifically for refuting Pudgalavāda* as disguised eternalism!',
          },
          3: {
            trapName: 'Anti-Causal Confusion',
            whyTempting:
              'Mistakes selflessness for randomness.',
            refutation:
              'Buddhism insists on iron-clad causal continuity (*Pratītyasamutpāda*)!',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Atreya (1936): Mahā Rāmāyaṇa Critique of Mind & Kataka-Nut Analogy',
        sourceAnchor: 'B. L. Atreya, The Philosophy of the Yoga-Vasishtha (1936)',
        stem: 'How does the **Yoga-Vāsiṣṭha (*Mahā Rāmāyaṇa*)**, analyzed by **B. L. Atreya (1936)**, critique *both* Nyāya and Buddhist debates over mind (`manas`), and what does the **clearing-nut (*kaṭaka-nut*)** analogy resolve?',
        stemHi: '**B. L. Atreya (1936)** के विश्लेषण के अनुसार **Yoga-Vāsiṣṭha (*Mahā Rāmāyaṇa*)** मन (`manas`) को लेकर Nyāya और बौद्ध दोनों बहसों की आलोचना कैसे करता है, और **निर्मली बीज (*kaṭaka-nut*)** का उदाहरण क्या सुलझाता है?',
        options: [
          'It validates Nyāya’s eternal atomic *manas* unconditionally as ultimate reality.',
          'It argues **`manas` and `ego` exist purely as empty illusions (*saṅkalpa*) like "a forest apart from trees"**—and rational inquiry (**vicāra**) acts like **clearing-nut (*kaṭaka*) powder**, precipitating illusory mental mud and vanishing peacefully alongside it into active serene **Jīvanmukti**!',
          'It insists rational inquiry strengthens ego-ambition infinitely until the individual becomes an isolated atomic deity.',
          'It argues *manas* can only be escaped via permanent physical bodily suicide.',
        ],
        optionsHi: [
          'यह Nyāya के शाश्वत atomic *manas* को बिना शर्त परम सत्य के रूप में सही ठहराता है।',
          'यह कहता है कि **`manas` और `अहंकार` ’पेड़ों से अलग जंगल’ की तरह कोरे भ्रम (*saṅkalpa*) हैं**—और विवेकपूर्ण विचार (**vicāra**) **निर्मली बीज (*kaṭaka*)** के चूर्ण की तरह काम करता है, जो झूठे मानसिक कीचड़ को नीचे बैठाकर खुद भी शांत हो जाता है और सक्रिय **Jīvanmukti** देता है!',
          'यह ज़ोर देता है कि विचार-विमर्श अहंकार को अनंत तक बढ़ाता है जब तक व्यक्ति एक अलग परमाणु देवता न बन जाए।',
          'यह तर्क देता है कि *manas* से केवल शरीर को स्थायी रूप से समाप्त करके ही बचा जा सकता है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Atreya (1936) illuminates *Yoga-Vāsiṣṭha’s* radical critique of *manas*: arguing whether an illusory dream-snake is *"eternally real"* (`Nyāya`) or *"sequentially momentary"* (`Buddhism`) forgets to shine light on the bare **rope (*Pure Cit*)**! Self-inquiry (`vicāra`) dissolves ego-confusion like **kaṭaka-nut** clearing muddy water (`leaving zero new dogmatic burden behind`)!',
        teachingTakeaway:
          '**Vasiṣṭha vs. Both Schools**: *Manas* = false snake on Pure *Cit*; **Vicāra (`clearing-nut`)** removes mud AND settles silently away!',
        explanationHi:
          'Atreya (1936) दिखाते हैं कि *Yoga-Vāsiṣṭha* के हिसाब से भ्रम के साँप को ’शाश्वत’ (Nyāya) या ’क्षणिक’ (बौद्ध) साबित करने से बेहतर है कि रस्सी (**Pure Cit**) को पहचाना जाए। **Kaṭaka-nut** की तरह **vicāra** मन के मैल को हटाकर खुद भी चुप हो जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Realist Absorption Error',
            whyTempting:
              'Unit 1 Nyāya bias.',
            refutation:
              '*Yoga-Vāsiṣṭha* flatly repudiates atomic realism in favor of radical *Cit*-monism.',
          },
          2: {
            trapName: 'Ego-Inflation Flip',
            whyTempting:
              'Exact opposite of *Ahaṅkāra* dissolution!',
            refutation:
              '*Vicāra* specifically dismantles personal ego (`"Who am I?"`) rather than puffing it up.',
          },
          3: {
            trapName: 'Death-Liberation Mistake',
            whyTempting:
              'Confuses *videhamukti* with *jīvanmukti*.',
            refutation:
              'Vasiṣṭha explicitly prohibits bodily neglect/suicide and crowns **Jīvanmukti** (`peaceful living engagement while ego-clinging is burnt`).',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Vasubandhu vs. Nyāya on Unchanging Soul & Liberation',
        sourceAnchor: 'Chakrabarti Appendix; Suggested Readings #12, #15',
        stem: '**Assertion (A):** In the classical Indian debate over Mind and Self, **Buddhists** argue an immutable eternal *Ātman* cannot plausibly explain psychological suffering, learning, or spiritual progress.\n**Reason (R):** Because a literally unchanging (`nitya`) entity cannot acquire fresh memories, shift from delusion to enlightenment, or gain new causal traits (`since changing qualities break immutability, whereas untouched detachment renders *Ātman* irrelevantly idle!`).',
        stemHi: '**Assertion (A):** मन और आत्मन् पर शास्त्रीय भारतीय बहस में **बौद्ध** तर्क देते हैं कि एक अपरिवर्तनीय शाश्वत *Ātman* दुख, सीखने या आध्यात्मिक प्रगति को ठीक से नहीं समझा सकता।\n**Reason (R):** क्योंकि एक सचमुच अपरिवर्तनीय (`nitya`) सत्ता में न तो नई यादें जुड़ सकती हैं, न वह अज्ञान से ज्ञान की ओर बदल सकती है, और न ही नए गुण ग्रहण कर सकती है (`बदलाव मानने पर नित्यता टूटती है, और अछूता मानने पर Ātman बेकार/निष्क्रिय हो जाता है!`)।',
        options: [
          'Both (A) and (R) are true, and (R) provides the exact Buddhist critique.',
          '(A) is false, because Buddhists affirm eternal unchanging *Ātman* across all Abhidharma texts.',
          '(A) is true, but (R) is false because Nyāya agrees *Ātman* has zero variable qualities (*nirguṇa*).',
          'Both (A) and (R) are false.',
        ],
        optionsHi: [
          '(A) और (R) दोनों सही हैं, और (R) सटीक बौद्ध आलोचना को बताता है।',
          '(A) गलत है, क्योंकि बौद्ध दर्शन अपने सभी Abhidharma ग्रंथों में शाश्वत अपरिवर्तनीय *Ātman* को मानता है।',
          '(A) सही है, पर (R) गलत है क्योंकि Nyāya मानता है कि *Ātman* में कोई बदलने वाले गुण नहीं होते (*nirguṇa*)।',
          '(A) और (R) दोनों गलत हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'This captures one side of India’s greatest metaphysical impasse (**Unit 3**): Buddhists press *why an immutable entity would ever get modified by ignorance/wisdom*, whereas Nyāya defends its middle-ground (**substance *Ātman* stays persistent while *adventitious qualities (`guṇas`: cognition, pleasure, effort)* rise and pass on it!**—in contrast with Vedānta’s strictly attribute-free *nirguṇa Brahman*!).',
        teachingTakeaway:
          '**Buddhist Dilemmas vs. Nyāya**: Static eternal Soul can’t change/learn! **Nyāya reply**: Substance persists while *guṇas* (`thoughts`) change!',
        explanationHi:
          'बौद्ध दार्शनिक पूछते हैं कि जो चीज़ कभी बदलती ही नहीं, वह कभी दुखी कैसे होगी और अभ्यास से मुक्त कैसे होगी? इसके जवाब में Nyāya कहता है कि *Ātman* (substance) स्थायी रहता है, पर उसके गुण (*guṇas*, जैसे सुख, दुख, ज्ञान) बदलते रहते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Anātman Reversal',
            whyTempting:
              'Total slip.',
            refutation:
              'Rejecting eternal *Ātman* defines Buddhist identity (**Anātmavāda**).',
          },
          2: {
            trapName: 'Advaita–Nyāya Mixup',
            whyTempting:
              'Advaita Brahman is *nirguṇa* (`attributeless`)!',
            refutation:
              '**Nyāya’s *Ātman* (`saguṇa dravya`) explicitly possesses changing *guṇas*** (`cognition, pleasure, pain, desire, merit`), unlike Advaita *nirguṇa Brahman*!',
          },
          3: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) capture the real Abhidharma–Nyāya duel cleanly.',
          },
        },
      },

      // --- UNIT 4 MCQs ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Muṇḍakopaniṣad (I.2.12 & II.1.1–4) & Yajña-Vidyā Transition',
        sourceAnchor: 'Muṇḍakopaniṣad (Krishnananda 2008: I.2.12, II.1.1–4)',
        stem: 'What crucial methodological shift does **Muṇḍakopaniṣad `I.2.12` (*"Parīkṣya lokān karma-citān..."*)** enact regarding Vedic ritual works (*aparā-vidyā*) vs. liberating **Brahman-Vidyā (*parā-vidyā*)**?',
        stemHi: '**Muṇḍakopaniṣad `I.2.12` (*’Parīkṣya lokān karma-citān...’*)** वैदिक कर्मकांड (*aparā-vidyā*) बनाम मुक्तिदायी **Brahman-Vidyā (*parā-vidyā*)** के बारे में कौन-सा महत्वपूर्ण तरीकागत बदलाव दिखाता है?',
        options: [
          'It argues mechanical Vedic sacrifices alone automatically grant uncreated eternal immortality without self-knowledge.',
          'It teaches that by examining the perishable results of finite ritual actions (`karma`), a wise seeker realizes **"the uncreated cannot be won by created works"** (*nāsty akṛtaḥ kṛtena*) and approaches a **learned, Brahman-rooted Guru** (*śrotriya brahmaniṣṭha*) fuel-in-hand (`samit-pāṇiḥ`).',
          'It instructs seekers to reject all teachers completely and focus solely on anatomical brain dissection.',
          'It claims *Prāṇa* and *Manas* are accidental illusions never emanating from Imperishable *Puruṣa* (*II.1.3*).',
        ],
        optionsHi: [
          'यह तर्क देता है कि यांत्रिक वैदिक यज्ञ अकेले बिना आत्म-ज्ञान के ही अपने-आप अमरता दे देते हैं।',
          'यह सिखाता है कि कर्मों (`karma`) से बने नश्वर लोकों को परखकर एक बुद्धिमान साधक समझता है कि **’किए हुए कर्म से अकृत (अनंत) सत्य नहीं मिल सकता’** (*nāsty akṛtaḥ kṛtena*) और हाथ में समिधा लिए (`samit-pāṇiḥ`) **शास्त्रज्ञ व ब्रह्मनिष्ठ गुरु** के पास जाता है।',
          'यह साधकों को सभी गुरुओं को छोड़कर केवल दिमाग़ की चीर-फाड़ पर ध्यान लगाने का निर्देश देता है।',
          'यह दावा करता है कि *Prāṇa* और *Manas* महज़ आकस्मिक भ्रम हैं जो कभी अविनाशी *Puruṣa* से नहीं निकले (*II.1.3*)।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Prescribed mantra **I.2.12** marks the Upaniṣads’ classic critique of ritualism: *karma* produces only limited transient worlds (*kṛta*), incapable of achieving the uncreated Infinite (*akṛta*), necessitating transformative **parā-vidyā** transmission under a *śrotriya brahmaniṣṭha* mentor; **II.1.1–4** then hymns *Prāṇa, Manas*, and senses springing like sparks from blazing **Akṣara Puruṣa**!',
        teachingTakeaway:
          '**Muṇḍaka I.2.12**: Created ritual (`karma`) cannot win uncreated **Brahman** → Guru-guided **Parā-Vidyā** (`fuel in hand`).',
        explanationHi:
          '*Muṇḍaka I.2.12* बताता है कि सीमित कर्मों से सीमित और नाशवान दुनिया ही मिल सकती है, अनंत **Akṣara Brahman** नहीं। इसलिए साधक को अहंकार छोड़कर एक अनुभवी गुरु से **Parā-Vidyā** की दीक्षा लेनी चाहिए।',
        distractorAnalysis: {
          0: {
            trapName: 'Karma-Mīmāṃsā Inversion',
            whyTempting:
              'Mīmāṃsā prioritizes Vedic ritual duty!',
            refutation:
              '*Muṇḍakopaniṣad* directly challenges ritual-heaven optimism in I.2.7–12 (`"frail rafts are those 18 forms of sacrifice"`!).',
          },
          2: {
            trapName: 'Guru-Rejection Error',
            whyTempting:
              'Individualist reading.',
            refutation:
              '`"Samit-pāṇiḥ gurum evābhigacchet"` explicitly mandates approaching a **qualified Guru (`śrotriya brahmaniṣṭha`)**!',
          },
          3: {
            trapName: 'II.1.3 Contradiction',
            whyTempting:
              'Garbles II.1.1–4.',
            refutation:
              '**Muṇḍaka II.1.3** explicitly proclaims: ***"From Him are born Prāṇa, Manas, and all the sense-organs!"***',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Pañcadaśī Ch. 1 (Vidyāraṇya): Unbroken Saṃvit Proof',
        sourceAnchor: 'Vidyāraṇya, Pañcadaśī (Rau & Aiyar 1912, Ch. 1, pp. 1–8)',
        stem: 'How does **Vidyāraṇya’s *Pañcadaśī*** (Chapter 1, pp. 1–8) prove the unchanging reality of **Self-Consciousness (*Saṃvit*)** from ordinary everyday states (*waking, dream, deep sleep*)?',
        stemHi: '**Vidyāraṇya की *Pañcadaśī*** (अध्याय 1, पृ. 1–8) रोज़मर्रा की अवस्थाओं (*जागना, सपना, गहरी नींद*) के आधार पर **स्व-चेतना (*Saṃvit*)** की अपरिवर्तनीय सच्चाई कैसे साबित करती है?',
        options: [
          'By asserting human consciousness shuts down completely every night during deep sleep like a dead battery.',
          'By identifying *Saṃvit* directly with external acoustic sound frequencies (*śabda*) inside air.',
          'By relying solely on Nyāya’s second-order *anuvyavasāya* without touching sleep.',
          'By showing that while waking sounds, dream imagery, and deep-sleep blankness constantly **vary and vanish**, the **Knowing Consciousness (*Saṃvit*)** witnessing them **never rises, sets, or alters across days, months, or cosmic ages**—proving itself self-luminous (*svayam-jyoti*).',
        ],
        optionsHi: [
          'यह मानकर कि हर रात गहरी नींद में इंसान की चेतना किसी खराब बैटरी की तरह पूरी तरह बंद हो जाती है।',
          '*Saṃvit* को सीधे हवा में चलने वाली बाहरी ध्वनि तरंगों (*śabda*) के बराबर बताकर।',
          'गहरी नींद को छुए बिना केवल Nyāya के दूसरे क्रम के *anuvyavasāya* पर निर्भर रहकर।',
          'यह दिखाकर कि जागने की आवाज़ें, सपने के दृश्य, और गहरी नींद का खालीपन लगातार **बदलते और गायब होते हैं**, लेकिन उन्हें **जानने वाली चेतना (*Saṃvit*)** दिनों, महीनों या युगों में **कभी न उगती है, न डूबती है, और न बदलती है**—जिससे वह खुद से प्रकाशित (*svayam-jyoti*) सिद्ध होती है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Pages 1–8 of *Pañcadaśī* (`Tattvaviveka`) apply razor-sharp phenomenology (*anvaya-vyatireka*): external pots vary across waking; inner fantasies vary across dreams; yet **"knowing" (`Saṃvit`) stays identically self-luminous** across all waking hours, dreams, and even witnessing dreamless blankness (`"I slept blissfully knowing nothing"`), never flickering out!',
        teachingTakeaway:
          '*Pañcadaśī* Ch. 1: **Objects vary; *Saṃvit* (Witness Consciousness) neither rises nor sets across waking, dream, or deep sleep**!',
        explanationHi:
          '*Pañcadaśī* Ch. 1 (`Tattvaviveka`) में **anvaya-vyatireka** विधि लगाई गई है: बाहर के विषय और सपने बदलते रहते हैं, पर ’जानना’ (**Saṃvit**) हर समय एक जैसा बना रहता है—यही खुद से चमकता हुआ साक्षी **Ātman** है।',
        distractorAnalysis: {
          0: {
            trapName: 'Sleep-Blackout Error',
            whyTempting:
              'Materialist reading of dreamless sleep.',
            refutation:
              '*Pañcadaśī* Ch. 1 proves explicitly that **Saṃvit never switches off during dreamless sleep**—only objects disappear!',
          },
          1: {
            trapName: 'Saṅgīta Mixing Error',
            whyTempting:
              '*Nāda* appears in Unit 4 too.',
            refutation:
              '*Nāda-brahman* belongs to *Saṅgīta Ratnākara*, whereas *Pañcadaśī* argues from invariable witnessing across three states.',
          },
          2: {
            trapName: 'Nyāya Substitution',
            whyTempting:
              'Mixes Unit 3 Nyāya into Advaita.',
            refutation:
              'Vidyāraṇya defends *svaprakāśa* (`self-luminous Saṃvit`), explicitly rejecting Nyāya’s dependent *anuvyavasāya*!',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Ayurveda (Caraka / Suśruta): Mānasa Doṣas & Sattvāvajaya',
        sourceAnchor: 'Ayurveda Encyclopedia (1998, Ch. 10 & 13)',
        stem: 'Within the Ayurvedic philosophy of mind (**Caraka, Suśruta & Atreya**, Ch. 10 & 13), which **two qualities** are classified strictly as **mental pathogens (*Mānasa Doṣas*)**, and what therapy targets them directly at the cognitive–emotional level?',
        stemHi: 'आयुर्वेद के मन-दर्शन (**Caraka, Suśruta & Atreya**, Ch. 10 & 13) में कौन-से **दो गुण** खास तौर पर **मानसिक दोष (*Mānasa Doṣas*)** माने गए हैं, और भावनात्मक-बौद्धिक स्तर पर किस चिकित्सा से इनका इलाज होता है?',
        options: [
          'Bodily *Vāta* and *Kapha* exclusively; treated strictly with surgical bloodletting without psychological discipline.',
          '**Sattva** and **Prāṇa**; cured by completely suppressing all sensory inputs permanently.',
          '**Rajas** (*turbulent passion/craving*) and **Tamas** (*delusion/inertia*)—contrasted against healthy clarity (**Sattva**)—corrected cognitively alongside physical remedies through **Sattvāvajaya** (*disciplining `manas` away from harmful impulses via knowledge, patience, memory, and meditation*) after breakdowns of *Dhī–Dhṛti–Smṛti* (**Prajñāparādha**).',
          'Cartesian immaterial *res cogitans* and *epiphenomena*; treated purely by abstract analytic logic.',
        ],
        optionsHi: [
          'केवल शारीरिक *Vāta* और *Kapha*; जिनका इलाज बिना किसी मानसिक अनुशासन के सिर्फ खून निकालने से होता है।',
          '**Sattva** और **Prāṇa**; जिनका इलाज सभी इंद्रियों को हमेशा के लिए बंद कर देने से होता है।',
          '**Rajas** (*चंचलता/तृष्णा*) और **Tamas** (*मोह/जड़ता*)—जो स्वस्थ **Sattva** के विपरीत हैं—इन्हें *Dhī–Dhṛti–Smṛti* के बिगड़ने (**Prajñāparādha**) के बाद ज्ञान, धैर्य, स्मृति और ध्यान से मन को साधने वाली **Sattvāvajaya** चिकित्सा से ठीक किया जाता है।',
          'Descartes के immaterial *res cogitans* और *epiphenomena*; जिनका इलाज केवल कोरे तर्कशास्त्र से होता है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Never mistake **Sattva** for a *doṣa*! In *Caraka Saṃhitā* and Ch. 10 & 13, bodily humors are 3 (`Vāta, Pitta, Kapha`), while **mental pathogens (*Mānasa Doṣas*) are strictly 2: *Rajas* and *Tamas***! Mental disorder (`Prajñāparādha`) connects body (`yukti-vyapāśraya`) with cognitive-emotional self-conquest (**Sattvāvajaya**) seamlessly!',
        teachingTakeaway:
          '**2 Mānasa Doṣas = *Rajas + Tamas*** (**Sattva** = healthy goal!); cured psychosomatically via **Sattvāvajaya + Yukti**.',
        explanationHi:
          'ध्यान रहे कि **Sattva** कोई दोष नहीं बल्कि मन की स्वस्थ और शुद्ध अवस्था है! शरीर के तीन दोषों (`Vāta, Pitta, Kapha`) से अलग मन के सिर्फ दो दोष (**Mānasa Doṣas**) हैं—**Rajas** और **Tamas**—जिनका इलाज **Sattvāvajaya** मनोचिकित्सा से होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Dualistic Surgery Only',
            whyTempting:
              'Mentions real bodily humors (`Vāta/Kapha`).',
            refutation:
              'Ignores *Caraka’s* explicit distinction of **Mānasa Doṣas** (`Rajas/Tamas`) and **Sattvāvajaya** mental therapy!',
          },
          1: {
            trapName: 'Fatal *Sattva* Trap',
            whyTempting:
              'Lumps all 3 *Sāṃkhya guṇas* (`Sattva, Rajas, Tamas`) blindly together as pathogens!',
            refutation:
              'Ayurveda explicitly treats **only *Rajas* and *Tamas*** as mental *doṣas*—**Sattva** is unclouded natural mental health!',
          },
          3: {
            trapName: 'Western Anachronism',
            whyTempting:
              'Imports DSE 2 terms.',
            refutation:
              'Entirely foreign to *Caraka–Suśruta* texts.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Saṅgīta Ratnākara, Yoga-Vāsiṣṭha Ch. V & Vijñāna Bhairava Tantra',
        sourceAnchor: 'Shringey (1999, Ch. 6); Atreya (1936, Ch. V); Jaideva Singh (1979, Ch. 1–3)',
        stem: 'Check these three methodological practices prescribed in Unit 4:\n(I) **Atreya (1936, Ch. V)** summarizes *Yoga-Vāsiṣṭha*’s threefold practical method binding **mind (*manas*), latent cravings (*vāsanā*), and vital breath (*prāṇa*)**: pacifying one stabilizes the other two.\n(II) **Śārṅgadeva’s *Saṅgīta Ratnākara* (Ch. 6)** develops musical sound (**Nāda**) arising from breath and inner fire (`āhata → anāhata`) as an acoustic path harmonizing restless *manas* into meditative stillness.\n(III) **Vijñāna Bhairava Tantra (Ch. 1–3)** forbids utilizing breath gaps, music, or intense emotions—insisting enlightenment requires painful physical self-starvation and dry scholastic syllogisms.\nWhich statements are accurate?',
        stemHi: 'Unit 4 में बताए गए इन तीन अभ्यास तरीकों को परखिए:\n(I) **Atreya (1936, Ch. V)** *Yoga-Vāsiṣṭha* की तीन-तरफ़ा विधि बताते हैं जो **मन (*manas*), वासना (*vāsanā*), और प्राण (*prāṇa*)** को जोड़ती है: किसी एक को शांत करने पर बाकी दो भी स्थिर होते हैं।\n(II) **Śārṅgadeva का *Saṅgīta Ratnākara* (Ch. 6)** साँस और अंदरूनी अग्नि से उठने वाले संगीत के नाद (**Nāda**, `āhata → anāhata`) को चंचल *manas* को ध्यान में लीन करने का मार्ग बताता है।\n(III) **Vijñāna Bhairava Tantra (Ch. 1–3)** साँस के ठहराव, संगीत या गहरी भावनाओं के इस्तेमाल से मना करता है और ज़ोर देता है कि मुक्ति के लिए दर्दनाक उपवास और सूखे किताबी तर्क ही काफी हैं।\nकौन-से कथन सही हैं?',
        options: [
          '(I) and (II) only',
          '(I) only',
          '(II) and (III) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I) और (II)',
          'केवल (I)',
          'केवल (II) और (III)',
          '(I), (II), और (III)',
        ],
        correctIndex: 0,
        correctExplanation:
          '(I) and (II) match Atreya Ch. V and *Saṅgīta Ratnākara* Ch. 6 accurately. (III) is **completely inverted**: *Vijñāna Bhairava Tantra* expressly **rejects** barren scholasticism and self-mortification—offering **112 concrete experiential *dhāraṇās*** using **breath-pauses, musical *Vīṇā* delight, space, and vivid emotions** as direct gateways to Bhairava-Consciousness!',
        teachingTakeaway:
          '**Vijñāna Bhairava Tantra** celebrates **embodied doorways** (`breath pauses, musical absorption, emotional intensity`) over dry bookish asceticism!',
        explanationHi:
          '(I) और (II) Atreya और *Saṅgīta Ratnākara* की विधियों को बिल्कुल सही बताते हैं। (III) बिल्कुल उल्टा है क्योंकि *Vijñāna Bhairava Tantra* सूखे किताबी विवाद और शरीर को सताने को नकारकर साँस, ध्वनि और सीधे अनुभव की **112 व्यावहारिक *dhāraṇās*** सिखाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Partial Omission',
            whyTempting:
              'Overlooked music’s yogic role.',
            refutation:
              '(II) accurately describes Śārṅgadeva’s **Nāda-brahman** framework.',
          },
          2: {
            trapName: 'Tantra–Ascetic Inversion',
            whyTempting:
              'Stereo-types *all* Indian meditation as grim starvation.',
            refutation:
              'Kaśmīra Śaiva Tantra (`Vijñāna Bhairava`) explicitly breaks away from joyless body-denial!',
          },
          3: {
            trapName: 'All-True Distractor',
            whyTempting:
              'Missed the direct reversal in (III).',
            refutation:
              '(III) flatly contradicts Ch. 1–3 of Jaideva Singh’s *Vijñāna Bhairava*.',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Holistic Integration Across Six Darśanas, Ayurveda & Tantra',
        sourceAnchor: 'Unit 4: Ṣaḍ Darśana, Ayurveda & Tantra',
        stem: '**Assertion (A):** Unlike Western analytic philosophy of mind, which separates epistemological description from clinical mental wellness and meditation, classical Indian methods treat **knowledge (*tattvajñāna / parā-vidyā*), ethical health (*sattva*), and contemplative skill** as indivisible dimensions of mind-study.\n**Reason (R):** Because suffering (*duḥkha / unmāda / saṃsāra*) springs simultaneously from cognitive distortion (**avidyā / prajñāparādha**), turbulent *vāsanā/rajas* emotion, and disordered *prāṇa*, genuine *Ātmavidyā*, Ayurveda (*Sattvāvajaya*), and Tantra (*Vijñāna Bhairava*) each target lived psychosomatic transformation rather than bare conceptual classification.',
        stemHi: '**Assertion (A):** पश्चिमी analytic philosophy of mind से अलग, जो ज्ञान की व्याख्या को मानसिक स्वास्थ्य और ध्यान से अलग रखती है, शास्त्रीय भारतीय विधियाँ **ज्ञान (*tattvajñāna / parā-vidyā*), मानसिक स्वास्थ्य (*sattva*), और ध्यान-अभ्यास** को मन के अध्ययन के अविभाज्य हिस्से मानती हैं।\n**Reason (R):** क्योंकि दुख (*duḥkha / unmāda / saṃsāra*) एक साथ बौद्धिक भ्रम (**avidyā / prajñāparādha**), चंचल *vāsanā/rajas* भावनाओं, और बिगड़े हुए *prāṇa* से उठता है, इसलिए सच्चा *Ātmavidyā*, Ayurveda (*Sattvāvajaya*), और Tantra (*Vijñāna Bhairava*) सिर्फ नाम गिनने के बजाय पूरे मनो-शारीरिक रूपांतरण पर काम करते हैं।',
        options: [
          '(A) is false, because Indian traditions forbid connecting philosophy of mind with suffering or therapy.',
          '(A) is true, but (R) is false because *Caraka’s Ayurveda* prohibits all cognitive or ethical therapies completely.',
          'Both (A) and (R) are false.',
          'Both (A) and (R) are true, and (R) provides the exact rationale of (A).',
        ],
        optionsHi: [
          '(A) गलत है, क्योंकि भारतीय परंपराएँ मन के दर्शन को दुख या चिकित्सा से जोड़ने से मना करती हैं।',
          '(A) सही है, पर (R) गलत है क्योंकि *Caraka का Ayurveda* किसी भी तरह की मानसिक या नैतिक चिकित्सा को पूरी तरह रोकता है।',
          '(A) और (R) दोनों गलत हैं।',
          '(A) और (R) दोनों सही हैं, और (R) बिल्कुल ठीक से (A) का कारण बताता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Synthesizing Unit 4 (`Vedic Yajña, Muṇḍaka, Pañcadaśī, Ayurveda, Saṅgīta, Vijñāna Bhairava`), every prescribed system links epistemic clarity with **pragmatic emancipation and mental wholeness**—whether releasing existential ignorance (`Parā-vidyā`), healing mental pathogens (`Sattvāvajaya`), or turning breath and sound into awakened *Cit*!',
        teachingTakeaway:
          'Indian Philosophy of Mind = **Theory + Therapy + Liberation**: `Avidyā/Prajñāparādha` cured across **Ātmavidyā, Ayurveda, Music & Tantra**!',
        explanationHi:
          'Unit 4 के सभी ग्रंथ—*Muṇḍaka*, *Pañcadaśī*, *Ayurveda*, *Saṅgīta*, और *Vijñāna Bhairava*—इस बात पर एकमत हैं कि मन को समझना केवल कोरी थ्योरी नहीं है, बल्कि भ्रम मिटाकर जीवन को स्वस्थ और मुक्त बनाने की एक समग्र साधना है।',
        distractorAnalysis: {
          0: {
            trapName: 'Therapeutic Blindness',
            whyTempting:
              'Projects pure armchair academicism onto India.',
            refutation:
              'Practically every Indian *darśana* opens with liberating *duḥkha* (`mokṣa / nirvāṇa / ārogya`)!',
          },
          1: {
            trapName: 'Ayurveda Over-Mechanization',
            whyTempting:
              'Reduces Ayurveda purely to herbs.',
            refutation:
              '*Caraka’s* **Sattvāvajaya** explicitly defines psychological-ethical restraint as one of its three supreme pillars!',
          },
          2: {
            trapName: 'Blanket Denial',
            whyTempting:
              'Distractor.',
            refutation:
              'Both (A) and (R) accurately anchor Unit 4’s integrative theme.',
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
        title: 'Unit 1 Match: Foundations of Indian Mind (Upaniṣads, Kuppuswami & Nyāya)',
        instruction:
          'Match each concept from Unit 1 (*Upaniṣads, Kuppuswami 1990, Chakrabarti 2001 Ch. 5*) in List I with its exact characterization in List II.',
        instructionHi:
          'List I में दिए गए Unit 1 (*Upaniṣads, Kuppuswami 1990, Chakrabarti 2001 Ch. 5*) के सिद्धांतों को List II में उनके सटीक विवरण से मिलाइए।',
        columnAHeader: 'Classical Concept',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: 'Kaṭha Chariot Allegory (1.3.3–4)',
            right: 'Atman as passive rider, Buddhi as charioteer, Manas as reins, Indriyas as horses',
            rationale:
              'Establishes hierarchy between unconscious mental steering tools and pure witnessing Consciousness.',
            rationaleHi:
              'Kaṭha रथ रूपक में Ātman शांत स्वामी है, Buddhi सारथी, Manas लगाम और Indriyas घोड़े—जो मन को चेतन साक्षी से नीचे एक यंत्र दिखाता है।',
          },
          {
            id: 'u1_m1_p2',
            left: 'Sāṃkhya Antaḥkaraṇa vs. Nyāya Manas',
            right: 'Four-part prakṛtic inner organ contrasted with single atomic eternal substance',
            rationale:
              'Nyāya collapses Sāṃkhya *Buddhi* directly into transient *jñāna* attributes of *Ātman*.',
            rationaleHi:
              'Sāṃkhya में Prakṛti से बना चार भागों वाला Antaḥkaraṇa है, जबकि Nyāya में सिर्फ एक atomic Manas है और Buddhi क्षणिक ज्ञान (*jñāna*) है।',
          },
          {
            id: 'u1_m1_p3',
            left: 'Yugapaj-jñānānutpatti (NS 1.1.16)',
            right: 'Attentional non-simultaneity proving existence and atomic size of manas',
            rationale:
              'Blocks all-pervasive *vibhu* size (`avoiding 5 concurrent floods`) and perishable spatial parts.',
            rationaleHi:
              'Yugapaj-jñānānutpatti बताती है कि पाँच इंद्रियाँ होने पर भी ज्ञान एक-एक करके आता है, जो *manas* के अस्तित्व और *aṇu* आकार को सिद्ध करता है।',
          },
          {
            id: 'u1_m1_p4',
            left: 'Śatapatra-vedha & Alātacakra',
            right: 'Lotus-petal needle and firebrand analogies explaining fast serial attention illusion',
            rationale:
              'Demonstrates why eating cake *feels* multi-sensory simultaneously while occurring serially.',
            rationaleHi:
              'कमल की 100 पंखुड़ियों और घूमते अंगारे के उदाहरण समझाते हैं कि बेहद तेज़ क्रमिक ध्यान हमें एक साथ होने का भ्रम कैसे देता है।',
          },
          {
            id: 'u1_m1_p5',
            left: 'Māṇḍūkya Catuṣpāda & Turīya',
            right: 'Unchanging non-dual awareness permeating waking, dream, and deep dreamless sleep',
            rationale:
              'Grounds Upaniṣadic model distinguishing changing thoughts from Witness Consciousness.',
            rationaleHi:
              'Māṇḍūkya के Catuṣpāda में Turīya जाग्रत, स्वप्न और सुषुप्ति—तीनों बदलती अवस्थाओं के पीछे मौजूद शुद्ध अद्वैत साक्षी है।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2 Match: Yoga-Vāsiṣṭha, Vedāntaparibhāṣā & Buddhism',
        instruction:
          'Match each concept from *Yoga-Vāsiṣṭha*, *Vedāntaparibhāṣā Ch. I*, and *Jinpa Ch. 1* in List I with its precise thesis in List II.',
        instructionHi:
          'List I में दिए गए *Yoga-Vāsiṣṭha*, *Vedāntaparibhāṣā Ch. I*, और *Jinpa Ch. 1* के सिद्धांतों को List II में उनके सटीक अर्थ से मिलाइए।',
        columnAHeader: 'School Concept',
        columnBHeader: 'Philosophical Mechanism',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: 'Manomātram idam jagat (Yoga-Vāsiṣṭha)',
            right: 'World and bondage shaped via saṅkalpa habit-projections inside Pure Cit',
            rationale:
              'Demands active **Pauruṣa** (`self-effort`) conquering **Daiva** fatalism toward active *Jīvanmukti*.',
            rationaleHi:
              'Yoga-Vāsiṣṭha मानता है कि जगत मन के संकल्प से बनता है, जिसे अंधे भाग्य (*Daiva*) के बजाय सजग प्रयास (*Pauruṣa*) से जीतकर Jīvanmukti मिलती है।',
          },
          {
            id: 'u2_m1_p2',
            left: 'Irrigation Tank-Trench Vṛtti (Dharmarāja)',
            right: 'Antaḥkaraṇa streaming outward via eye to merge Pramāṇa and Viṣaya Consciousness',
            rationale:
              'Removes ignorance veiling empirical pots, achieving direct immediate perceptual union.',
            rationaleHi:
              'Dharmarāja की सिंचाई नाली वाली vṛtti दिखाती है कि antaḥkaraṇa आँख से बाहर जाकर Pramāṇa और Viṣaya-caitanya को जोड़ देता है।',
          },
          {
            id: 'u2_m1_p3',
            left: 'Manas ≠ Indriya (Vedāntaparibhāṣā Ch. I)',
            right: 'Internal pleasure and pain grasped directly by Sākṣin without sense organs',
            rationale:
              'Rejects Nyāya’s sixth-organ thesis cleanly while grounding *Śabda* perceptual immediacy.',
            rationaleHi:
              'Vedāntaparibhāṣā कहती है कि सुख-दुख सीधे Sākṣin द्वारा जाने जाते हैं, इसलिए Manas कोई indriya नहीं है।',
          },
          {
            id: 'u2_m1_p4',
            left: 'Citta: Clarity and Knowing (Jinpa 2020)',
            right: 'Non-physical luminous cognizance devoid of eternal Ātman substance',
            rationale:
              'Avoids both materialist brain-reduction and unchanging substance-dualism cleanly.',
            rationaleHi:
              'Jinpa 2020 के अनुसार बौद्ध दर्शन में Citta का अर्थ प्रकाश और जानना है, जो भौतिकवाद और शाश्वत Ātman दोनों से दूर रहता है।',
          },
          {
            id: 'u2_m1_p5',
            left: 'Primary Citta vs. 51 Caittas',
            right: 'Apprehending bare object versus qualitative feelings, attention, and ethics',
            rationale:
              'Explains how afflictive *kleśas* and virtuous attitudes co-arise in momentary awareness.',
            rationaleHi:
              'Primary Citta वस्तु का मोटा रूप पकड़ता है जबकि 51 Caittas उसके साथ भावना, ध्यान और नैतिक गुण जोड़ते हैं।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Match: Udayana vs. Buddhism & Yoga-Vāsiṣṭha Critique',
        instruction:
          'Match each dialectical argument from *Ātmatattvaviveka*, Chakrabarti Appendix, and *Atreya* in List I with its exact target or role in List II.',
        instructionHi:
          'List I में दिए गए *Ātmatattvaviveka*, Chakrabarti Appendix, और *Atreya* के तर्कों को List II में उनकी सटीक भूमिका से मिलाइए।',
        columnAHeader: 'Argument / Technical Term',
        columnBHeader: 'Dialectical Role',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: 'Pratyabhijñā & Cross-Sensory Unity',
            right: 'Udayana’s proof that recognizing objects across time requires persistent Ātman',
            rationale:
              'Challenges Buddhist momentariness over how later flashes own yesterday’s experiences.',
            rationaleHi:
              'Udayana दिखाते हैं कि ’मैंने कल जो देखा आज वही छू रहा हूँ’ जैसी पहचान (*pratyabhijñā*) के लिए एक स्थायी Ātman ज़रूरी है।',
          },
          {
            id: 'u3_m1_p2',
            left: 'Kṛta-nāśa & Akṛtābhyāgama',
            right: 'Moral dilemma charging momentariness with unearned reward and lost karmic merit',
            rationale:
              'Countered by Buddhists via continuous causal **santāna** (`flame / milk-to-curd`) imprints.',
            rationaleHi:
              'Kṛta-nāśa और Akṛtābhyāgama बौद्ध क्षणिकता पर नैतिक संकट खड़ा करते हैं, जिसका जवाब बौद्ध मोमबत्ती की लौ वाली *santāna* धारा से देते हैं।',
          },
          {
            id: 'u3_m1_p3',
            left: 'Nyāya Anuvyavasāya vs. Svaprakāśa',
            right: 'Optional second-order introspection contrasted against self-luminous cognition',
            rationale:
              'Nyāya uses *knife/eye* analogies (`parataḥ-prakāśa`) to halt infinite regress without *svaprakāśa*.',
            rationaleHi:
              'Nyāya चाकू के उदाहरण से optional Anuvyavasāya मानकर बिना Svaprakāśa के ही infinite regress रोक देता है।',
          },
          {
            id: 'u3_m1_p4',
            left: 'Vasubandhu on Pudgalavāda',
            right: 'Reduces inexpressible Person to conventional nominal label rather than substance',
            rationale:
              'Antedates Derek Parfit’s psychological reductionism (`prajñapti-sat vs. dravya-sat`).',
            rationaleHi:
              'Vasubandhu Pudgalavāda के ’Person’ को असली द्रव्य मानने से इनकार करके उसे सिर्फ एक व्यावहारिक नाम (*prajñapti-sat*) बताते हैं।',
          },
          {
            id: 'u3_m1_p5',
            left: 'Kaṭaka-Nut & Forest Analogy (Atreya)',
            right: 'Demonstrates vicāra dissolves illusory ego-mind and falls peacefully quiet',
            rationale:
              'Transcends both Nyāya eternal-atom realism and Buddhist aggregate disputes.',
            rationaleHi:
              'Atreya के अनुसार निर्मली बीज (*kaṭaka-nut*) की तरह *vicāra* झूठे अहंकार-मन को साफ करके खुद भी शांत हो जाता है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4 Match: Methods of Indian Mind Transformation',
        instruction:
          'Match each prescribed classical method or text from Unit 4 in List I with its specific doctrine in List II.',
        instructionHi:
          'List I में दिए गए Unit 4 के ग्रंथों और विधियों को List II में उनके सटीक सिद्धांत से मिलाइए।',
        columnAHeader: 'Text / Method',
        columnBHeader: 'Contemplative or Medical Practice',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: 'Muṇḍaka I.2.12 & II.1.1–4',
            right: 'Surpassing finite karma via realized Guru and tracing manas to Akṣara Puruṣa',
            rationale:
              'Unites critical renunciation of ritual rewards (`aparā`) with cosmic fire–sparks unity.',
            rationaleHi:
              'Muṇḍaka I.2.12 सीमित कर्मकांड छोड़कर गुरु से Parā-Vidyā सीखने को कहता है और II.1.1–4 *manas* को Akṣara Puruṣa से जोड़ता है।',
          },
          {
            id: 'u4_m1_p2',
            left: 'Pañcadaśī Ch. 1 (Tattvaviveka)',
            right: 'Distinguishing unbroken witnessing Saṃvit from changing waking and dream objects',
            rationale:
              'Establishes immediate self-luminous continuity even across peaceful dreamless sleep.',
            rationaleHi:
              'Pañcadaśī Ch. 1 जागने, सपने और गहरी नींद के बदलते अनुभवों के बीच अपरिवर्तनीय स्व-प्रकाशित Saṃvit को दिखाती है।',
          },
          {
            id: 'u4_m1_p3',
            left: 'Rajas/Tamas & Sattvāvajaya (Caraka)',
            right: 'Healing mental pathogens and Prajñāparādha alongside bodily humors via self-mastery',
            rationale:
              'Anchors Ayurveda’s holistic psychosomatic framework while reserving **Sattva** as health.',
            rationaleHi:
              'Caraka शारीरिक त्रिदोष के साथ Rajas और Tamas मानसिक दोषों व Prajñāparādha को Sattvāvajaya से ठीक करने का मार्ग देते हैं।',
          },
          {
            id: 'u4_m1_p4',
            left: 'Saṅgīta Ratnākara Ch. 6',
            right: 'Focusing prāṇic acoustic Nāda vibrations into unstruck anāhata mental absorption',
            rationale:
              'Turns musical resonance directly into disciplined yoga of attention (`Nāda-brahman`).',
            rationaleHi:
              'Saṅgīta Ratnākara Ch. 6 संगीत के ध्वनि-स्पंदन (*Nāda*) को *anāhata* ध्यान में लीन होने का योग बनाता है।',
          },
          {
            id: 'u4_m1_p5',
            left: 'Vijñāna Bhairava Tantra Ch. 1–3',
            right: 'Using 112 somatic dhāraṇās like breath pauses and emotion to dissolve ego',
            rationale:
              'Converts immediate lived sensation into Kaśmīra Śaiva non-dual **Bhairava** clarity.',
            rationaleHi:
              'Vijñāna Bhairava Tantra साँस के विराम और भावनाओं जैसी 112 *dhāraṇās* से रोज़मर्रा के अनुभव में ही अहंकार को गला देता है।',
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
          'Explain **Nyāya’s** inferential proof for the existence and **atomic size (*aṇutva*)** of **manas** under *Nyāyasūtra* 1.1.16 (*Chakrabarti 2001, Ch. 5*), and respond to the objection from seemingly simultaneous multi-sensory experiences.',
        questionHi:
          '*Nyāyasūtra* 1.1.16 (*Chakrabarti 2001, Ch. 5*) के अंतर्गत **manas** के अस्तित्व और उसके **अणु आकार (*aṇutva*)** के लिए **Nyāya** के आनुमानिक प्रमाण को समझाइए, तथा एक साथ होने वाले बहु-इंद्रिय अनुभवों की आपत्ति का उत्तर दीजिए।',
        keyTermsToInclude: [
          'Yugapaj-jñānānutpatti',
          'Attention bottleneck',
          'Aṇu (infinitesimal) vs. Vibhu',
          'Śatapatra-vedha / Alātacakra',
          'Acetana (unconscious instrument)',
        ],
        answerOutline: [
          'Define **non-simultaneity of cognitions (`yugapaj-jñānānutpatti`)**: why an all-pervading *Ātman* still fails to produce simultaneous sights, sounds, smells, and tastes.',
          'Deduce **atomic (`aṇu`) & eternal** size: ruling out *vibhu* (`would flood senses concurrently`) and medium composite size (`would perish`).',
          'Answer multi-sensory eating/cake objection via **piercing 100 lotus petals (`śatapatra-vedha`)** and **whirling firebrand (`alātacakra`)**, keeping *manas* distinct from conscious *Ātman*.',
        ],
        modelAnswer:
          'In Chapter 5 of *Classical Indian Philosophy of Mind*, **Kisor Kumar Chakrabarti** reconstructs Gautama’s classical proof for an internal substance-organ (**manas**, *Nyāyasūtra* 1.1.16) from a single empirical puzzle: **the non-simultaneity of cognitions (*yugapaj-jñānānutpatti*)**. When five healthy external sense organs contact sights, sounds, fragrances, flavors, and touch concurrently—connecting to an all-pervading conscious **Ātman**—why don’t we apprehend all five modalities clearly in one flash? Because an intervening finite selector (**manas**) can connect *Ātman* to **only one sense-channel per micro-instant**!\n\nWhy must *manas* be **infinitesimally atomic (*aṇu*)**? Were *manas* all-pervading (*vibhu*), it would contact all five senses simultaneously, recreating the very flood it prevents; were it medium-sized, it would possess physical parts and disintegrate (*losing transtemporal rebirth continuity*). Only an uncompounded, **unconscious (*acetana*) atomic instrument** preserves unified attentional focus.\n\nWhen critics object that tasting, smelling, and seeing a warm mango cake occur *simultaneously*, Nyāya answers via **piercing a hundred lotus petals (*śatapatra-vedha*)** and the **whirling firebrand (*alātacakra*)**: *manas* hops across channels at microsecond speeds too rapid for gross awareness to split—producing a vivid illusion of simultaneity over genuinely serial steps.',
        simpleAnswerHi:
          'Nyāya *manas* के होने का सबूत **ज्ञान के एक साथ न होने (*yugapaj-jñānānutpatti*)** से देता है: भले ही पाँचों इंद्रियाँ एक साथ बाहरी विषयों से जुड़ी हों, फिर भी हमें एक पल में सिर्फ एक ही स्पष्ट ज्ञान होता है—जो दिखाता है कि सर्वव्यापी *Ātman* और इंद्रियों के बीच कोई जुड़ने वाला अंदरूनी यंत्र है। आकार की बात करें तो अगर *manas* सर्वव्यापी (*vibhu*) होता तो पाँचों ज्ञान एक साथ हो जाते, और अगर मध्यम आकार का होता तो हिस्सों से बना होकर नाशवान होता—इसलिए *manas* अनंत और **अणु (*aṇu*)** आकार का है। जब आलोचक कहते हैं कि केक खाते समय स्वाद, गंध और रूप एक साथ लगते हैं, तो Nyāya **सौ कमल की पंखुड़ियों में सुई चुभोने (*śatapatra-vedha*)** और **घूमती हुई जलती लकड़ी (*alātacakra*)** के उदाहरण से समझाता है कि *manas* इतनी तेज़ी से क्रमिक गति करता है कि हमें सब एक साथ होने का भ्रम होता है।',
        examinerNote:
          'Keep *Vibhu* (`Ātman`) cleanly distinct from *Aṇu* (`Manas`), and explicitly include the **lotus-petal / whirling firebrand** response.',
        sourceAnchor: 'K. K. Chakrabarti, Classical Indian Philosophy of Mind (2001), Ch. 5',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Trace how Indian philosophy of mind distinguishes **Pure Consciousness (*Cit / Ātman*)** from **psychological *Manas*** across the **Upaniṣads** (*Kaṭha, Māṇḍūkya, Taittirīya*) and **B. Kuppuswami (1990)**, highlighting how Indian psychology integrates **cognition, emotion, and action**.',
        questionHi:
          '**उपनिषदों** (*Kaṭha, Māṇḍūkya, Taittirīya*) और **B. Kuppuswami (1990)** के आधार पर समझाइए कि भारतीय मन-दर्शन **शुद्ध चेतना (*Cit / Ātman*)** को **मानसिक *Manas*** से कैसे अलग करता है, और **ज्ञान, भावना व कर्म** को कैसे जोड़ता है।',
        keyTermsToInclude: [
          'Jaḍa vs. Cit',
          'Kaṭha chariot allegory',
          'Māṇḍūkya Catuṣpāda / Turīya',
          'Taittirīya Pañcakośa',
          'Jñāna → Icchā → Prayatna',
          'Antaḥkaraṇa vs. Nyāya Manas',
        ],
        answerOutline: [
          'Contrast Western Cartesian equation (`mind = consciousness`) with Indian separation (`Manas = subtle instrument` vs. `Cit = Witness`).',
          'Analyze the **Upaniṣadic Trio**: *Kaṭha* chariot (`Ātman/Buddhi/Manas/Indriyas`), *Taittirīya* five sheaths (`Manomaya` subordinated to deeper Witness), and *Māṇḍūkya* four states (`Jāgarita, Svapna, Suṣupti, Turīya`).',
          'Examine **Kuppuswami’s functional model**: unifying **cognition (`jñāna`)**, **emotion (`rāga/dveṣa/bhāva`)**, and **action (`karmendriya/prayatna`)** into applied psychological well-being.',
          'Note key school divergence (**Sāṃkhya fourfold *Antaḥkaraṇa*** vs. **Nyāya singular atomic *Manas***).',
        ],
        modelAnswer:
          'Whereas modern post-Cartesian Western thought repeatedly conflated active cognitive thoughts with pure subjective consciousness, **Indian philosophy of mind** (*Kuppuswami 1990*) draws an incisive vertical division between **Manas (the subtle, restless, material/insentient mental instrument)** and **Cit / Ātman (the unstained Witnessing Awareness)**.\n\n**1. From Vedas to Principal Upaniṣads:** Early Vedic hymns (`Yajurveda 34` *Śivasankalpa*) celebrate *manas* as swift internal steering resolve, while the Principal Upaniṣads formalize this hierarchy systematically:\n- **Kaṭha Upaniṣad (`1.3.3–4`):** Separates the silent Chariot-Owner (**Ātman**), discriminative Intellect-Driver (**Buddhi**), Reins (**Manas**), and Sense-Horses (**Indriyas**)—showing *manas* serves solely as a bridge mediating wild sensory impulses under intelligent guidance.\n- **Taittirīya Upaniṣad (`Pañcakośa`):** Places **Manomaya-kośa** (`mental-emotional sheath`) above physical food (*Annamaya*) and breath (*Prāṇamaya*), yet strictly below *Vijñānamaya* and deep *Ānandamaya*.\n- **Māṇḍūkya Upaniṣad (`Catuṣpāda`):** Tracks awareness seamlessly across external **waking (`Jāgarita`)**, projected **dreaming (`Svapna`)**, and peaceful objectless **deep sleep (`Suṣupti`)**, anchoring them all in **Turīya**—unchanging non-dual awareness.\n\n**2. Unified Cognitive–Emotional–Conative Architecture (`Kuppuswami 1990`):** Rejecting cold Western splits separating pure reason from "blind passions," Indian schools integrate **knowing, feeling, and acting** along one seamless causal thread: cognitive appraisal (**jñāna**) awakens affective desire/aversion (**icchā / dveṣa**, *bhāvas*), sparking internal volition (**prayatna**), driving speech and hands (**karmendriyas**). Applied disciplines diagnose unchecked **kleśas** (*egoic delusion, craving, hostility*) as root emotional disturbances cured through disciplined **viveka** and mental steadiness.\n\n**3. Intra-Indian School Nuance:** Importantly, Kuppuswami stresses that while **Sāṃkhya–Vedānta** partitions the subtle *Prakṛtic* inner organ (**Antaḥkaraṇa**) functionally into **Manas** (*oscillation*), **Buddhi** (*judgment*), **Ahaṅkāra** (*ego*), and **Citta** (*retention*), **Nyāya–Vaiśeṣika** rejects distinct *Prakṛti* organs—collapsing *buddhi* into transient attributes of *Ātman* (`jñāna`) coordinated by **one eternal atomic *manas*** (*NS* 1.1.16).',
        simpleAnswerHi:
          'पश्चिमी दर्शन में अक्सर सोचने की क्रिया और शुद्ध चेतना को एक ही ’mind’ में मिला दिया गया, पर भारतीय परंपरा **Manas** (एक सूक्ष्म, अचेतन/जड़ यंत्र) और **Cit / Ātman** (शुद्ध साक्षी चेतना) में साफ लकीर खींचती है। *Kaṭha Upaniṣad* के रथ में *Ātman* रथ का स्वामी है, *Buddhi* सारथी और *Manas* लगाम; *Taittirīya* में *Manomaya-kośa* सिर्फ एक परत है जिसके पार आनंद और ब्रह्म हैं; और *Māṇḍūkya* तीनों बदलती अवस्थाओं के पीछे अद्वैत **Turīya** को दिखाता है। **Kuppuswami (1990)** बताते हैं कि भारतीय मनोविज्ञान में ज्ञान (*jñāna*), इच्छा/भावना (*icchā*), और प्रयास/कर्म (*prayatna*) एक ही चक्र के अंग हैं—साथ ही **Sāṃkhya** के चार भागों वाले *Antaḥkaraṇa* और **Nyāya** के अकेले atomic *Manas* के फर्क को भी याद रखना ज़रूरी है।',
        examinerNote:
          'Ensure students nail the *Kaṭha* chariot roles accurately (`Buddhi = charioteer`, `Manas = reins`) and explicitly mark the **Sāṃkhya 4-fold *Antaḥkaraṇa* vs. Nyāya single *Manas*** boundary.',
        sourceAnchor: 'B. Kuppuswami (1990); Principal Upaniṣads (Kaṭha, Māṇḍūkya, Taittirīya)',
      },

      // --- UNIT 2 ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Dharmarāja Adhvarin’s** theory of perceptual cognition (**antaḥkaraṇa-vṛtti**) in Chapter I of *Vedāntaparibhāṣā*, and state why Advaita denies **Manas is an *indriya*** (*opposing Nyāya*).',
        questionHi:
          '*Vedāntaparibhāṣā* के पहले अध्याय में **Dharmarāja Adhvarin** के **antaḥkaraṇa-vṛtti** सिद्धांत को समझाइए, और बताइए कि Nyāya के विरुद्ध Advaita **Manas को indriya** मानने से इनकार क्यों करता है।',
        keyTermsToInclude: [
          'Antaḥkaraṇa-vṛtti',
          'Tank–irrigation trench analogy',
          'Pramātṛ / Pramāṇa / Viṣaya-caitanya',
          'Manas ≠ Indriya',
          'Kevala-sākṣi-pratyakṣa',
        ],
        answerOutline: [
          'Describe the **irrigation-water analogy**: *antaḥkaraṇa* flows out through sense channels (`eye`) to take the object’s shape (**vṛtti**).',
          'Explain how this dissolves duality between **Pramāṇa-caitanya** and **Viṣaya-caitanya** (`eliminating veil of ignorance`).',
          'Contrast internal states (*sukha, duḥkha*): witnessed directly by **Sākṣin** without needing any internal sense organ (**Manas ≠ Indriya**, backed by *Gītā*/*Kaṭha* priority).',
        ],
        modelAnswer:
          'In Chapter I (*Pratyakṣa*) of *Vedāntaparibhāṣā*, **Dharmarāja Adhvarin** explains empirical perception inside non-dual Advaita through **antaḥkaraṇa-vṛtti** using his famous **Tank-and-Trench Analogy**: just as clear reservoir water flows down a narrow channel into a square paddy bed and instantly assumes the bed’s exact square geometry, translucent **antaḥkaraṇa** streams out through the open eye onto an external pot and assumes the pot’s exact shape (**vṛtti**). By overlapping the object spatially, *vṛtti* removes ignorance (`āvaraṇa-bhaṅga`), unifying **Pramāṇa-Caitanya** (`mode-delimited Consciousness`) cleanly with **Viṣaya-Caitanya** (`object-delimited Consciousness`).\n\nCrucially, Dharmarāja breaks sharply with **Nyāya realism** by denying **Manas is an *indriya* (sense organ)**: sense organs exist strictly to carry mind outward toward veiled physical pots! Internal states like pleasure (**sukha**), pain (**duḥkha**), and desire sit wholly un-veiled inside **immediate Witness awareness (*kevala-sākṣi-pratyakṣa*)**, needing zero sixth sense organ (*preserving scriptural priority separating manas above indriyas* and avoiding regress).',
        simpleAnswerHi:
          '**Dharmarāja** *Vedāntaparibhāṣā* Ch. I में प्रत्यक्ष ज्ञान को **तालाब और नाली (*taṭāka-kulyā*)** के उदाहरण से समझाते हैं: जैसे तालाब का पानी नाली से बहकर चौकोर खेत में जाता है और उसी का आकार ले लेता है, वैसे ही पारदर्शी **antaḥkaraṇa** आँख के रास्ते बाहर निकलकर घड़े का आकार (**vṛtti**) लेता है। इससे वस्तु पर पड़ा अज्ञान का पर्दा हटता है और **Pramāṇa-caitanya** व **Viṣaya-caitanya** एक हो जाते हैं। लेकिन सुख और दुख जैसे अंदरूनी अनुभवों पर कोई पर्दा नहीं होता—उन्हें **Sākṣin** सीधे देखता है, इसलिए **Manas कोई indriya नहीं है** और *Śabda* (’तुम ही दसवें हो’) से भी तुरंत प्रत्यक्ष ज्ञान संभव है।',
        examinerNote:
          'Must accurately pair the **Tank/Irrigation analogy (`outer pots`)** with **Sākṣi-immediacy (`inner *sukha*, making *Manas ≠ Indriya*`)**.',
        sourceAnchor: 'Dharmarāja Adhvarin, Vedāntaparibhāṣā (ed. Suryanarayana Sastri, Ch. I)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Compare the conception of mind in the **Yoga-Vāsiṣṭha-Mahārāmāyaṇa** (*mano-mātra* idealism) with the classical **Indian Buddhist framework** presented in **Thupten Jinpa (2020, Vol. II, Ch. 1)** (*citta* and *caittas*), evaluating points of convergence and metaphysical divergence.',
        questionHi:
          '**Yoga-Vāsiṣṭha-Mahārāmāyaṇa** (*mano-mātra* आदर्शवाद) और **Thupten Jinpa (2020, Vol. II, Ch. 1)** में वर्णित शास्त्रीय **भारतीय बौद्ध ढाँचे** (*citta* और *caittas*) की मन-धारणा की तुलना कीजिए, और दोनों की समानता व तात्विक मतभेद बताइए।',
        keyTermsToInclude: [
          'Manomātram idaṃ jagat',
          'Saṅkalpa & Vāsanā',
          'Pauruṣa vs. Daiva',
          'Clarity & Knowing (gsal zhing rig pa)',
          'Citta vs. 51 Caittas',
          'Pure Cit vs. Anātman stream',
        ],
        answerOutline: [
          'Expound **Yoga-Vāsiṣṭha**: world as creative conceptual projection (`saṅkalpa / vāsanā`) inside eternal non-dual **Pure Cit**; transformative role of **Pauruṣa** and **Jīvanmukti**.',
          'Expound **Indian Buddhism (*Jinpa Ch. 1*)**: mind defined solely by **luminosity/clarity (*non-material*) + knowing (*intentional*)**, six awareness channels, and **primary *citta* vs. 51 *caittas***.',
          'Highlight **Convergence**: both reject dead-matter physicalism (`Cārvāka`) and Nyāya external atomic pluralist *manas*, emphasizing habit-conditioning (`vāsanā`) and meditation.',
          'Pinpoint **Irreconcilable Divergence**: Vasiṣṭha dissolves changing thoughts back into **eternal non-dual *Ātman/Brahman***; Buddhism rejects unchanging substance completely in favor of **selfless dependently originated stream (*Anātman*)**.',
        ],
        modelAnswer:
          'Reading the **Yoga-Vāsiṣṭha-Mahārāmāyaṇa** alongside **Thupten Jinpa’s (2020, Ch. 1)** synthesis of Indian Buddhist mind-science reveals one of philosophy’s subtlest dialogues—showing extraordinary phenomenological kinship paired with razor-sharp ontological opposition.\n\n**1. Yoga-Vāsiṣṭha (*Mano-Mātra* & *Pauruṣa*):** Sage Vasiṣṭha awakens Prince Rāma by exposing external space, wealth, and mortality as stabilized dream-projections (**manomātram idaṃ jagat**): when undivided **Pure Consciousness (*Cit*)** vibrates into conceptualizing desire (**saṅkalpa**), repetitive **vāsanās** solidify illusory `"I"` (`ego`) against an apparently heavy outer world. Yet unlike bleak fatalism, Vasiṣṭha exalts **free present effort (*Pauruṣa*)** over passive destiny (*Daiva*): dissolving clinging knots extinguishes illusion (**amanastā**), freeing sages into joyful world-engagement (**Jīvanmukti**).\n\n**2. Indian Buddhism (*Jinpa 2020, Vol. II, Ch. 1*):** Abhidharma and Epistemological Buddhists (*Vasubandhu, Dharmakīrti*) avoid *both* Cartesian/Nyāya Soul-dualism AND Cārvāka physicalism by defining mind strictly via **clarity (*gsal ba* — non-obstructive non-physical luminosity)** and **knowing (*rig pa* — cognitive engagement)**. Experience parses cleanly across **six sensory/mental awarenesses** paired with **51 Mental Factors (*caittas*)** (including 5 omnipresent factors—feeling, discrimination, intention, contact, attention—plus virtues and afflictive *kleśas*). Unlike brain tissue (`merely a cooperative physical condition`), mind’s *substantial cause* is strictly its immediately preceding moment of clarity.\n\n**3. Convergence vs. Ultimate Divergence:** Both traditions brilliantly diagnose how obsessive conceptual grasping (`saṅkalpa / kleśas`) manufactures *saṃsāric* suffering, agreeing consciousness **cannot emerge bottom-up from dead external atoms**. Yet their metaphysical horizons split completely: *Yoga-Vāsiṣṭha* traces flickering mind back into **eternal, changeless, non-dual *Pure Cit / Ātman*** (`never born, never dying`), whereas **Buddhism (`Anātman`)** refuses every permanent Witness-Ground—maintaining liberation occurs cleanly inside a purified, enlightened, yet strictly **momentary and selfless continuum (*santāna*)**!',
        simpleAnswerHi:
          '**Yoga-Vāsiṣṭha** सिखाता है कि पूरा संसार शुद्ध चेतना के भीतर **saṅkalpa** और **vāsanā** की आदतों से रचा हुआ (*mano-mātra*) है, जिसे कायर भाग्य (*Daiva*) छोड़कर सजग पुरुषार्थ (**Pauruṣa**) से जीतकर सक्रिय **Jīvanmukti** पाई जाती है। दूसरी तरफ, **Jinpa (2020, Ch. 1)** के अनुसार बौद्ध दर्शन मन (**citta**) को केवल स्पष्टता (*clarity*) और जानने (*knowing*) की क्षणिक धारा मानता है, जिसमें **51 caittas** (वेदना, ध्यान, क्लेश आदि) जुड़े रहते हैं। दोनों इस बात पर एकमत हैं कि मन भौतिक शरीर या Cārvāka जड़ तत्वों में नहीं घटता और ध्यान से मन को बदला जा सकता है—पर सबसे बड़ा मतभेद यह है कि *Yoga-Vāsiṣṭha* सब कुछ एक शाश्वत अद्वैत **Cit / Ātman** में समेटता है, जबकि बौद्ध दर्शन किसी भी स्थायी आत्मा (**Anātman**) को सिरे से नकारता है।',
        examinerNote:
          'Reward sharp precision separating *both* traditions cleanly from Cārvāka physicalism while nailing the **Eternal Non-Dual Witness (`Vasiṣṭha`) vs. Selfless Impermanent Stream (`Jinpa Ch. 1`)** crux.',
        sourceAnchor: 'The Yoga-Vāsiṣṭha; Thupten Jinpa (Ed.), The Mind, Vol. II (2020), Ch. 1',
      },

      // --- UNIT 3 ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Summarize **Udayana’s** key arguments against the **Buddhist No-Self (*Anātmavāda*) / Momentariness (*Kṣaṇikavāda*)** doctrine in *Ātmatattvaviveka*, and note Buddhism’s classic reply (*Milindapañha / Abhidharmakośa*).',
        questionHi:
          '*Ātmatattvaviveka* में बौद्ध **अनात्मवाद (*Anātmavāda*) / क्षणिकवाद (*Kṣaṇikavāda*)** के खिलाफ **Udayana** के मुख्य तर्क संक्षेप में लिखिए, और बौद्ध दर्शन का शास्त्रीय जवाब (*Milindapañha / Abhidharmakośa*) बताइए।',
        keyTermsToInclude: [
          'Pratyabhijñā (Recognition)',
          'Ekāśrayatva (Same locus)',
          'Kṛta-nāśa & Akṛtābhyāgama',
          'Santāna (Flame/Curd continuum)',
          'Ekā-pratisandhāna',
        ],
        answerOutline: [
          'State **Udayana’s three strikes** in *Ātmatattvaviveka*: (1) *Smṛti & Pratyabhijñā* (`same experiencer required`), (2) Cross-sensory synthesis (`seeing and touching same mango`), and (3) Moral karma crisis (`kṛta-nāśa` & `akṛtābhyāgama`).',
          'Summarize the **Buddhist counter-model** (`santāna`): candle-flame and milk-to-curd causal transfer preserve memory and karmic continuity without an eternal immutable block (*which couldn’t learn or liberate!*).',
        ],
        modelAnswer:
          'In *Ātmatattvaviveka* (*Chakrabarti 2001 Appendix*), Nyāya master **Udayana** mounts a decisive assault on Buddhist **universal momentariness (*Kṣaṇikavāda*)** and **selflessness (*Anātmavāda*)** using three linked arguments:\n1. **Memory & Recognition (*Smṛti / Pratyabhijñā*):** Recalling *"This very Devadatta I see today is he whom **I** saw yesterday"* requires **one shared enduring subject (`ekāśrayatva`)** spanning both moments (`unlike Stranger B merely reading Stranger A’s diary`).\n2. **Cross-Sensory Synthesis:** Uniting visual shape and tactile warmth (*"What I see, I touch"*) requires an enduring perceiver distinct from perishable sense organs and momentary flashes.\n3. **Moral Accountability (`Kṛta-nāśa` & `Akṛtābhyāgama`):** If the doer perished instantly at `t₁`, virtuous deeds earn zero merit for the doer (`lost action`), while an unrelated successor cognition `t₂` unjustly suffers punishment (`unearned consequence`).\n\nBuddhists (*Nāgasena, Vasubandhu*) answer via **causal continuity (*santāna*)**: like a **single candle-flame** (`each moment burning fresh wax cleanly yet preserving one unbroken causal chain`) or **milk becoming curds**, dispositional imprints (*vāsanās*) transmit memory and karmic justice seamlessly without invoking an unchanging *Ātman* (*asking how an immutable Soul could ever change from ignorance to wisdom!*).',
        simpleAnswerHi:
          'Udayana *Ātmatattvaviveka* में तीन जुड़े हुए तर्कों से बौद्ध **Kṣaṇikavāda** पर हमला करते हैं: (1) **Smṛti और Pratyabhijñā**—’जिसे मैंने कल देखा आज उसी को देख रहा हूँ’, इसके लिए दोनों समय एक ही जानने वाला **Ātman** चाहिए; (2) अलग-अलग इंद्रियों के अनुभवों को एक साथ जोड़ना; और (3) नैतिक नियम—अगर हर क्षण खत्म हो जाता है तो कर्म करने वाला नष्ट हो जाएगा (**kṛta-nāśa**) और किसी और नए क्षण को उसका फल भुगतना पड़ेगा (**akṛtābhyāgama**)। इसके जवाब में बौद्ध *Milindapañha* और *Abhidharmakośa* **santāna** (एक ही मोमबत्ती की लौ या दूध से दही बनने वाली कारण-श्रृंखला) से समझाते हैं कि बिना किसी ठोस स्थायी आत्मा के भी पुराने संस्कार (*vāsanā*) और नैतिक ज़िम्मेदारी आगे चलती रहती है।',
        examinerNote:
          'Include the exact Sanskrit pair **`kṛta-nāśa / akṛtābhyāgama`** alongside **recognition (`pratyabhijñā`)** and the **candle-flame causal reply**.',
        sourceAnchor: 'Udayana, Ātmatattvaviveka (1989); Chakrabarti (2001) Appendix pp. 219–276',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically reconstruct the classical **Indian debates over Self, Consciousness, and Reflexivity** across **Unit 3**: **Udayana’s *Ātmatattvaviveka***, **Chakrabarti’s Appendix (`Anuvyavasāya vs. Svaprakāśa`)**, **Vasubandhu’s critique of *Pudgalavāda***, and **Yoga-Vāsiṣṭha’s dissolution of *Manas* (*Atreya 1936*)**.',
        questionHi:
          '**Unit 3** में आत्मन्, चेतना और स्व-प्रकाशता (**Reflexivity**) पर शास्त्रीय भारतीय बहसों—**Udayana का *Ātmatattvaviveka***, **Chakrabarti का Appendix (`Anuvyavasāya vs. Svaprakāśa`)**, **Vasubandhu की *Pudgalavāda* आलोचना**, और **Yoga-Vāsiṣṭha में *Manas* का विलय (*Atreya 1936*)**—का आलोचनात्मक पुनर्निर्माण कीजिए।',
        keyTermsToInclude: [
          'Pratyabhijñā & Kṛta-nāśa',
          'Anuvyavasāya vs. Svaprakāśa',
          'Anavasthā (infinite regress)',
          'Pudgala (Prajñapti-sat vs. Dravya-sat)',
          'Saṃtāna & Vāsanā',
          'Kaṭaka-nut & Jīvanmukti',
        ],
        answerOutline: [
          'Introduction: Three classical Indian attitudes toward Mind & Self—**Nyāya Substantial Dualism**, **Buddhist Selfless Process**, and **Yoga-Vāsiṣṭha Non-Dual Deconstruction**.',
          '**Debate 1 (*Ontology of Self — Udayana vs. Vasubandhu*)**: Recognition (`pratyabhijñā`), cross-modal integration, moral desert (`kṛta-nāśa`), Buddhist *flame/curd santāna* reply, and **Vasubandhu’s Abhidharmakośa demolition of *Pudgalavāda*** (*prajñapti-sat vs dravya-sat*, paralleling Derek Parfit).',
          '**Debate 2 (*Epistemology of Reflexivity — Chakrabarti Appendix*)**: **Nyāya *Anuvyavasāya*** (`optional 2nd-order introspection`, *knife/eye* defense halting regress) vs. **Buddhist *Svasaṃvedana* / Advaita *Svaprakāśa*** (`Dignāga’s un-introspected memory check`!).',
          '**Debate 3 (*Atreya on Yoga-Vāsiṣṭha*)**: Shifting entirely past both atomic souls and mental bundles—deconstructing *manas* and ego (`cidābhāsa`) as illusory *"forest without separate tree,"* using **kaṭaka-nut *vicāra*** into non-dual *Cit*.',
          'Synthesis: Evaluating first-person ownership ("mineness") against reductionism and non-dual awareness.',
        ],
        modelAnswer:
          '**1. Three Rival Metaphysics of Mind & Selfhood:** Unit 3 captures India’s deepest philosophical triangle—pitting **Nyāya’s Realist Dualism (`Udayana / Chakrabarti`)**, **Buddhist Process Phenomenology (`Abhidharma / Yogācāra / Vasubandhu`)**, and **Yoga-Vāsiṣṭha Non-Dual Idealism (`Atreya`)** against one another over two core questions: *Does experience belong to a durable Self (`Ātman`)? And how does consciousness know itself?*\n\n**2. Udayana’s *Ātmatattvaviveka* vs. Buddhist Momentariness (`Kṣaṇikavāda`) & Pudgalavāda:** Facing Buddhist claims that reality consists solely of fleeting momentary flashes (`citta-santāna`), **Udayana** mounts a classic tripartite defense of enduring **Ātman** (`Chakrabarti Appendix, pp. 219–276`):\n- **(a) Memory & Recognition (*Smṛti / Pratyabhijñā*):** Recognizing *"That very gold ring I saw yesterday is what I grip today"* requires **one common substratum (*ekāśrayatva*)** experiencing *both* `t₁` and `t₂`—distinct from transient cognitive qualities (*guṇas*).\n- **(b) Cross-Sensory Integration:** Co-attributing sight and cool touch simultaneously cannot rest inside divided eye or skin organs.\n- **(c) Moral Accountability (`Kṛta-nāśa / Akṛtābhyāgama`):** Momentariness threatens dissolving karmic justice into one fleeting entity sowing action and an utterly distinct successor reaping punishment!\n\nIndian Buddhists (**Nāgasena, Vasubandhu**) fire back deftly. First, **Vasubandhu (*Abhidharmakośa* IX)** prevents compromise by crushing even fellow Buddhist **Pudgalavādins** (*who posited a mysterious Person neither identical with nor distinct from five aggregates*): any `"Person"` failing causal identity/difference analysis is strictly a **conventional nominal construct (`prajñapti-sat`)**—prefiguring **Derek Parfit’s** contemporary psychological continuity (`Relation R`)! Second, comparing causal transmission to a **single candle-flame burning fresh wax each millisecond** (`without eternal core`) preserves memory (`vāsanā`) and moral karma cleanly while challenging Nyāya: *how could an immutable eternal Ātman ever learn, suffer, or convert from bondage to liberation?!* Nyāya resolves this subtly by making **Ātman enduring substance (`dravya`)** bearing **impermanent mutable qualities (`guṇas`: cognition, desire, effort)**—unlike Advaita’s attributeless *Brahman*!\n\n**3. How Consciousness Knows Itself: Nyāya *Anuvyavasāya* vs. *Svaprakāśa*:** Turning inward (`Chakrabarti Appendix`), Nyāya insists first-order perception (**vyavasāya**: *"This is blue"*) illuminates *only* its outer object—never *itself*! To become aware *"I know this blue pot,"* atomic *manas* must trigger a **second-order apperception (*anuvyavasāya*)**. Dignāga and Advaitins immediately throw the **infinite regress sword (*anavasthā*)**: *"If Cognition-1 stays blind without Cognition-2, doesn’t Cognition-2 stay dark without Cognition-3 forever?!"* Nyāya parries with precision: **Cognition-1 illuminates pots completely *without* self-awareness (`like a knife slicing fruit without slicing its own steel`!); `anuvyavasāya` (`Cognition-2`) occurs *strictly optionally* when curiosity motivates reflection!** Yet Dignāga counters powerfully from memory: we effortlessly recall *"I **saw** a speeding carriage"* even when wholly un-reflective at the time—supporting intrinsic **self-luminosity (*svasaṃvedana / svaprakāśa*)** (*like a lamp illuminating both desk and itself concurrently!*).\n\n**4. The Radical Step Back: *Mahā Rāmāyaṇa / Yoga-Vāsiṣṭha* (`Atreya 1936`):** Stepping completely outside Nyāya vs. Abhidharma, **Vasiṣṭha** treats the quarrel between *"permanent atomic manas/soul"* and *"momentary thought-bundles"* like doctors disputing the weight of a **mirage-oasis**! **Manas** and **Ahaṅkāra (Ego)** possess **zero independent existence (`like a forest apart from discrete trees` or a *gandharva-nagara* cloud-castle)**—they exist solely as conceptual habits (*saṅkalpa*) clouding limitless **Pure Cit**. Using **vicāra (persistent rational inquiry)** acts like **clearing-nut (*kaṭaka*) powder**: removing illusory muddy confusion while falling serenely silent itself into active **Jīvanmukti**.\n\n**5. Comparative Appraisal:** Modern analytic philosophy of mind (`Parfit, Strawson, Ganeri`) keeps returning precisely to Udayana and Vasubandhu’s exact fault-line: **Buddhist process-streams** solve substance-paradoxes cleanly yet struggle to capture unified **first-person "mineness" (*ekāśrayatva*)** across perception and moral culpability, whereas **Nyāya + Vasiṣṭha** protect lived subjectivity—one realistically (`Ātman + atomic Manas`), the other non-dually (`Witness Cit dissolving egoic Manas`).',
        simpleAnswerHi:
          'Unit 3 मन और आत्मन् के तीन बड़े भारतीय दृष्टिकोणों को आमने-सामने रखता है। पहली बहस **आत्मन् के अस्तित्व** पर है: **Udayana** पहचान (*pratyabhijñā*) और कर्म-न्याय (`kṛta-nāśa / akṛtābhyāgama`) से स्थायी *Ātman* सिद्ध करते हैं, जबकि **Vasubandhu** *santāna* धारा से इसका उत्तर देते हैं और *Pudgalavāda* के अनिर्वचनीय ’Person’ को महज़ एक बोलचाल का नाम (**prajñapti-sat**) साबित करते हैं। दूसरी बहस **ज्ञान की स्व-प्रकाशता** पर है: **Nyāya** *anuvyavasāya* (वैकल्पिक दूसरा ज्ञान) और चाकू के उदाहरण से अनवस्था रोकता है, जबकि बौद्ध व Advaita **svaprakāśa / svasaṃvedana** को बिना आत्म-निरीक्षण वाली स्मृति के आधार पर ज़्यादा स्वाभाविक मानते हैं। तीसरी ओर, **Atreya (1936)** *Yoga-Vāsiṣṭha* से दिखाते हैं कि शाश्वत या क्षणिक *manas* पर लड़ने से बेहतर है **निर्मली बीज (*kaṭaka-nut*)** की तरह **vicāra** से मन-अहंकार के भ्रम को ही गलाकर शांत हो जाना।',
        examinerNote:
          'First-class comprehensive essays balance *every* prescribed voice cleanly (**Udayana’s 3 proofs, Vasubandhu’s `Prajñapti-sat` & flame reply, Chakrabarti’s `Anuvyavasāya vs. Svaprakāśa` optional-halt debate, and Atreya’s `Kaṭaka-nut` dissolution**).',
        sourceAnchor: 'Udayana (1989); K. K. Chakrabarti (2001 Appendix); Atreya (1936); Vasubandhu',
      },

      // --- UNIT 4 ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain **Ayurveda’s** theory of mind (**Caraka, Suśruta & Atreya**, Ch. 10 & 13), clearly distinguishing bodily *tridoṣa*, the **two *mānasa-doṣas***, **Prajñāparādha**, and **Sattvāvajaya** psychotherapy.',
        questionHi:
          '**आयुर्वेद** के मन-दर्शन (**Caraka, Suśruta & Atreya**, Ch. 10 & 13) को समझाइए—शारीरिक *tridoṣa*, **दो *mānasa-doṣas***, **Prajñāparādha**, और **Sattvāvajaya** मनोचिकित्सा में साफ फर्क कीजिए।',
        keyTermsToInclude: [
          'Śarīra–Indriya–Sattva–Ātman',
          'Tridoṣa (Vāta, Pitta, Kapha)',
          '2 Mānasa Doṣas (Rajas, Tamas)',
          'Prajñāparādha (Dhī-Dhṛti-Smṛti)',
          'Sattvāvajaya therapy',
        ],
        answerOutline: [
          'Define holistic Ayurvedic personhood uniting body (*Śarīra*), senses (*Indriya*), mind (*Sattva*), and Self (*Ātman*).',
          'Contrast **3 bodily *doṣas* (`Vāta, Pitta, Kapha`)** against **2 strictly mental *doṣas* (`Rajas, Tamas`)**—preserving **Sattva** as unclouded health.',
          'Define **Prajñāparādha** (`breakdown of Dhī–Dhṛti–Smṛti`) and **Sattvāvajaya** (`cognitive-emotional withdrawal/discipline alongside diet/herbs`).',
        ],
        modelAnswer:
          'In classical **Ayurveda** (*Caraka, Suśruta, Atreya*; *Ayurveda Encyclopedia* Ch. 10 & 13), human life is an indivisible **psychosomatic continuum** uniting **Śarīra (Body), Indriya (Senses), Sattva (Mind / *Manas*), and Ātman**. Rather than splitting medical neurology from psychology, mental imbalances perturb bodily chemistry via **Manovaha-srotas**, just as bodily toxins distort mental calm.\n\nCritically, Ayurveda assigns **three bodily humors (*Śārīra Doṣas*: Vāta, Pitta, Kapha)** and strictly **TWO mental pathogens (*Mānasa Doṣas*: *Rajas* [`agitation, anger, obsession`] and *Tamas* [`inertia, delusion, despair`])**—keeping **Sattva** (`luminosity, balance, equanimity`) cleanly as the healthy essence of mind, *never* a disease-humor!\n\nA primary root of both mental (*Unmāda*) and physical illness is **Prajñāparādha** ("offense against wisdom"): the breakdown of **Dhī** (`discrimination`), **Dhṛti** (`restraint`), and **Smṛti** (`clear memory`). Accordingly, Caraka prescribes **three healing arms** combining rational herbs/diet (*Yukti-vyapāśraya*), spiritual comfort (*Daiva*), and **Sattvāvajaya** ("conquest of mind": systematically withdrawing attention from harmful sensory/emotional triggers via **knowledge, patience, steadiness, and contemplation**).',
        simpleAnswerHi:
          'आयुर्वेद में मनुष्य शरीर (*Śarīra*), इंद्रिय, मन (*Sattva*), और आत्मन् का एक जुड़ा हुआ मनो-शारीरिक तंत्र है। यहाँ शरीर के **तीन दोष** (`Vāta, Pitta, Kapha`) हैं, जबकि **मानसिक दोष (*Mānasa Doṣas*) केवल दो हैं—Rajas और Tamas**; स्वस्थ मन का नाम **Sattva** है (जिसे कभी दोष नहीं समझना चाहिए)। जब बुद्धि (*Dhī*), धैर्य (*Dhṛti*), और स्मृति (*Smṛti*) में गड़बड़ी होती है तो व्यक्ति **Prajñāparādha** (बुद्धि का अपराध/गलत निर्णय) करता है, जिससे मानसिक और शारीरिक रोग जन्म लेते हैं। इसके इलाज में दवाइयों (*yukti*) के साथ **Sattvāvajaya** चिकित्सा दी जाती है, जिसमें ज्ञान, धैर्य, स्मृति और ध्यान के ज़रिए मन को नुकसानदायक इच्छाओं से मोड़ा जाता है।',
        examinerNote:
          'Crucial check: **Mānasa Doṣas = 2 (`Rajas` & `Tamas` ONLY)**; **Sattva** = healthy essence/ideal!',
        sourceAnchor: 'Ayurveda Encyclopedia (Sadashiva Tirtha & Uniyal 1998, Ch. 10 & 13)',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Examine the plural **Methods of Indian Philosophy of Mind** across **Unit 4**: **Vedic *Yajña-Vidyā* & *Muṇḍakopaniṣad* (`I.2.12`, `II.1.1–4`)**, **Vidyāraṇya’s *Pañcadaśī* (`Ch. 1`)**, **Atreya (`Ch. V`)**, **Saṅgīta Ratnākara (`Ch. 6`)**, and **Vijñāna Bhairava Tantra (`Ch. 1–3`)**, showing how Indian philosophy bridges conceptual analysis with lived contemplation.',
        questionHi:
          '**Unit 4** में भारतीय मन-दर्शन की बहुल **विधियों**—**वैदिक *Yajña-Vidyā* व *Muṇḍakopaniṣad* (`I.2.12`, `II.1.1–4`)**, **Vidyāraṇya की *Pañcadaśī* (`Ch. 1`)**, **Atreya (`Ch. V`)**, **Saṅgīta Ratnākara (`Ch. 6`)**, और **Vijñāna Bhairava Tantra (`Ch. 1–3`)**—का परीक्षण कीजिए कि भारतीय दर्शन तर्क और जीवंत ध्यान-अभ्यास को कैसे जोड़ता है।',
        keyTermsToInclude: [
          'Parā vs. Aparā Vidyā (Muṇḍaka I.2.12)',
          'Fire–sparks analogy (Muṇḍaka II.1.1–4)',
          'Saṃvit across 3 states (Pañcadaśī Ch. 1)',
          'Manas–Vāsanā–Prāṇa tripod (Atreya Ch. V)',
          'Nāda-Brahman (Saṅgīta Ch. 6)',
          '112 Dhāraṇās (Vijñāna Bhairava)',
        ],
        answerOutline: [
          'Introduction: Why Indian philosophy treats *vidyā* / *upāsanā* as an integrated empirical-contemplative method rather than purely speculative abstraction.',
          '**Axis 1 (*Vedic Yajña & Upaniṣadic Brahman-Vidyā*)**: From *Atharvavedic* ritual harmonization (*prāṇa–saṅkalpa*) to **Muṇḍaka `I.2.12`** (*exceeding perishable karma-heavens via Guru-guided Parā-Vidyā*) & **`II.1.1–4`** (*Purusha–sparks deriving Prāṇa & Manas*).',
          '**Axis 2 (*Ṣaḍ-Darśana Ātmavidyā & Yoga-Vāsiṣṭha*)**: **Vidyāraṇya’s *Pañcadaśī* Ch. 1** (*invariable Saṃvit across waking/dream/sleep*) paired with **Atreya Ch. V** (*dismantling Manas–Vāsanā–Prāṇa tripod*) alongside Mīmāṃsā duty & Sāṃkhya discrimination.',
          '**Axis 3 (*Aesthetic Sound & Embodied Tantra — Saṅgīta & Vijñāna Bhairava*)**: **Śārṅgadeva’s Ch. 6** (`Nāda-Brahman` calming wandering mind via *āhata → anāhata* resonance) and **Vijñāna Bhairava Ch. 1–3** (`112 dhāraṇās` transforming breath pauses, sound, and acute emotion directly into non-dual Bhairava awareness).',
          'Critical Comparison: Assessing tension between *World-Negating Renunciation* vs. *World-Affirming Tantric/Ayurvedic Integration*.',
        ],
        modelAnswer:
          '**1. Theory in Service of Inner Transformation:** Across Unit 4, the DU M.A. syllabus reveals a defining hallmark of Indian Philosophy of Mind: **understanding consciousness (*manas / cit*) is never merely a theoretical taxonomy; every epistemic diagnosis culminates in a practical *method (vidyā / sādhanā)* for freeing attention from existential confusion**. Spanning **Vedic liturgy, Upaniṣadic wisdom, *Ṣaḍ-darśana* metaphysics, Ayurveda, classical musicology, and Kaśmīra Śaiva Tantra**, Unit 4 demonstrates **five complementary Indian methods of transforming the mind**.\n\n**2. Vedic *Yajña-Vidyā* to *Muṇḍakopaniṣad* *Brahman-Vidyā*:** In early **Atharvavedic *Yajña-vidyā***, inner resolve (*saṅkalpa*), vital breaths (*prāṇa*), and outer sacrificial rhythms align the human microcosm with cosmic *Ṛta*. Yet the Upaniṣads soon expose the structural ceiling of ritual works (*aparā-vidyā*). In prescribed **Muṇḍakopaniṣad `I.2.12`** (*"Parīkṣya lokān karma-citān..."*), the seeker rigorously audits all fruits won by ritual acts (`karma-worlds`) and reaches a razor-sharp philosophical verdict: **what is created by finite acts (*kṛta*) must perish; the uncreated Imperishable (*akṛta*) cannot be manufactured by works!** Humility replaces ritual pride—approaching a realized, scripturally rooted Guru (*śrotriya brahmaniṣṭha*, fuel-sticks in hand) for liberating **Parā-Vidyā**. Turning then to cosmic psychology in **`II.1.1–4`**, the Upaniṣad unveils how *"like myriad sparks leaping from blazing fire,"* **Prāṇa, Manas, and all sense-organs emanate seamlessly from the One Imperishable Puruṣa**—grounding individual mind in universal consciousness.\n\n**3. *Ṣaḍ-Darśana Ātmavidyā*: *Pañcadaśī* (`Ch. 1`) & *Yoga-Vāsiṣṭha* (`Atreya Ch. V`):** Moving into systematic *Ṣaḍ-darśana* contemplation (contrasting Pūrva Mīmāṃsā’s ritual duty-discipline and Sāṃkhya’s dualist *viveka-khyāti* separating *Puruṣa* from *Prakṛti*), **Vidyāraṇya’s *Pañcadaśī* (Ch. 1, pp. 1–8)** presents an extraordinarily accessible analytical meditation (**Tattvaviveka**). Examining daily waking experience, dream imagery, and deep dreamless sleep side by side, Vidyāraṇya proves that **while all objects (`vyabhicāri`) continuously arise and vanish, pure Witnessing Awareness (*Saṃvit*) neither breaks nor rises nor sets across days, months, or cosmic cycles**—even witnessing sleep’s blankness! Complementing this stillness practically, **B. L. Atreya (`1936, Ch. V`)** distills *Yoga-Vāsiṣṭha’s* **triple interdependent tripod**: **Manas (thought), Vāsanā (subconscious habit-craving), and Prāṇa-spanda (breath movement)**. Just as stopping one spoke halts a spinning wheel, harmonizing rational **Jñāna (`vicāra`)**, **Vāsanākṣaya** (`non-reactive detachment`), and **Prāṇa-nirodha** dissolves mental turmoil organically.\n\n**4. Aesthetic & Embodied Methods: *Saṅgīta* (`Ch. 6`) & *Vijñāna Bhairava Tantra* (`Ch. 1–3`):** Perhaps the boldest corrective against joyless stereotypes of Indian philosophy arrives via Unit 4’s acoustic and tantric classics (joining **Ayurvedic *Sattvāvajaya*** balancing *Rajas/Tamas* with dietary *yukti*):\n- **Method of *Saṅgīta* (*Śārṅgadeva’s Saṅgīta Ratnākara Ch. 6*, Shringey 1999):** Treating cosmic music (**Nāda-Brahman**) as vital breath meeting internal fire (`nā` = prāṇa + `da` = agni), classical musicology channels restless *manas* effortlessly through **āhata** (struck audible harmonies) toward **anāhata** (unstruck silent absorption)—harnessing human aesthetic bliss directly for contemplative concentration!\n- **Method of Tantra (*Vijñāna Bhairava Ch. 1–3*, Jaideva Singh 1979):** Rejecting *both* empty scholastic debates (`"dry vikalpa cannot touch Bhairava"`) and oppressive physical mortification, Bhairava reveals **112 non-dual *dhāraṇās*** rooted inside ordinary embodied reality: focusing purely on **the silent luminous pause (`madhya`) between inhalation and exhalation**, gazing seamlessly into cloudless sky, diving wholly into **Vīṇā music or deep joy**, or freezing conceptual labeling during shock and desire! Rather than fleeing sensations, Tantra reveals **every breath and feeling as shimmering *Śakti*** once ego-contraction snaps!\n\n**5. Philosophical Evaluation (`Renunciation vs. Integration`):** Comparing **Muṇḍaka/Pañcadaśī** against **Saṅgīta/Ayurveda/Vijñāna Bhairava** brings out Indian philosophy’s richest methodological tension: should a seeker first **renounce** sensory attachment via analytical *neti neti* (`Māṇḍūkya / Muṇḍaka I.2.12`) before resting peacefully, OR can **vitalized embodiment (`Ayurveda, Nāda, Tantric Dhāraṇās`)** transform sensory experience *directly* into realization? Far from colliding, mature Indian traditions map these as **calibrated pedagogical rungs**: Ayurveda stabilizes *Sattva* and health; *Saṅgīta* and breath-pauses focus scattered attention; *Pañcadaśī* and *Muṇḍaka* clarify the unchanging Witness; and *Vijñāna Bhairava* reunites liberated awareness joyously with the living world.',
        simpleAnswerHi:
          'Unit 4 दिखाता है कि भारतीय दर्शन में मन का अध्ययन केवल कोरा वर्गीकरण नहीं बल्कि दुख से मुक्ति की जीवंत विधि (**vidyā / sādhanā**) है। पहले हिस्से में वैदिक संकल्प-प्राण की एकता से आगे बढ़ते हुए **Muṇḍaka `I.2.12`** सीमित कर्मकांड की सीमा दिखाकर गुरु से **Parā-Vidyā** सीखने को कहता है, और `II.1.1–4` *Prāṇa* व *Manas* को अग्नि की चिंगारियों की तरह *Akṣara Puruṣa* से जोड़ता है। दूसरे हिस्से में **Pañcadaśī Ch. 1** जागने, सपने और गहरी नींद में अपरिवर्तनीय **Saṃvit** को दिखाती है, और **Atreya Ch. V** *manas–vāsanā–prāṇa* के आपसी जुड़ाव के साथ **Ayurveda** के *Sattvāvajaya* का उपयोग करता है। तीसरे हिस्से में **Saṅgīta Ratnākara Ch. 6** संगीत के **Nāda-Brahman** से और **Vijñāna Bhairava Tantra** साँस व भावनाओं की **112 dhāraṇās** से रोज़ के अनुभव में ही अहंकार विसर्जित करने का समग्र मार्ग दिखाते हैं।',
        examinerNote:
          'Top marks come from covering **every single Unit 4 pillar** explicitly with crisp textual citations (`Muṇḍaka I.2.12 & II.1.1–4`, `Pañcadaśī Ch. 1 pp. 1–8`, `Atreya Ch. V`, `Ayurveda Ch. 10/13`, `Saṅgīta Ch. 6`, `Vijñāna Bhairava Ch. 1–3`) rather than leaving out music or Ayurveda!',
        sourceAnchor: 'Unit 4: Muṇḍaka, Pañcadaśī Ch. 1, Atreya Ch. V, Ayurveda Ch. 10/13, Saṅgīta Ch. 6, Vijñāna Bhairava Ch. 1–3',
      },
    ],
  },
};

export default suite;
