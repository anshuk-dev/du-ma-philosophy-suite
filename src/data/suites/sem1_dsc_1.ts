import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem1_dsc_1',
  code: 'DSC 1',
  semester: 1,
  title: 'Classical Indian Philosophy: Tattva Mīmāṃsā',
  guideWords: 'SVABHĀVA — ŚŪNYATĀ',
  orientation: {
    simpleOverview:
      'Look at a wooden chair, a passing cloud, or even your own thoughts, and ask a simple question: what is really real here, and what is only a temporary shape or name? Tattva Mīmāṃsā—disciplined inquiry into the true nature of reality (tattva)—takes that everyday wonder seriously. Across four units, this course traces how classical Indian thinkers wrestled with existence. First, Vedic hymns and Upaniṣadic teachers ask how one undivided reality appears as our many-sided world. Next, Jaina philosophers argue that reality holds many sides at once, so no single label captures everything. Then Buddhist thinker Nāgārjuna challenges the idea that anything exists on its own without depending on causes. Finally, Mīmāṃsā thinkers ask how timeless sacred words and moral duty (dharma) connect to reality.',
    simpleOverviewHi:
      'एक लकड़ी की कुर्सी, उड़ते हुए बादल या खुद अपने विचारों को देखिए और एक सीधा सवाल पूछिए: इनमें सच में permanent और real क्या है, और क्या सिर्फ बदलता हुआ रूप या नाम है? **Tattva Mīmāṃsā** यानी reality के असली स्वरूप की जांच इसी रोजमर्रा के सवाल से शुरू होती है। इस course की चार units में हम देखते हैं कि classical Indian thinkers ने existence के इस सवाल को कैसे सुलझाया: पहले Vedic hymns और Upaniṣads पूछते हैं कि एक undivided reality इस अनेक रूपों वाली दुनिया में कैसे दिखती है। फिर Jaina thinkers कहते हैं कि reality के कई पहलू एक साथ होते हैं, फिर Buddhist thinker **Nāgārjuna** साबित करते हैं कि कोई भी चीज़ अपने दम पर (independent) नहीं टिकती, और आखिर में Mīmāṃsā thinkers बताते हैं कि eternal Vedic words और moral duty (**dharma**) reality से कैसे जुड़ते हैं।',
    whatIsIt:
      '*Tattva Mīmāṃsā* means the disciplined inquiry (*mīmāṃsā*) into the ultimate nature, status, and structure of reality (*tattva*). Rather than asking casually what things exist in the world, classical Indian thinkers ask a sharper metaphysical question: *Do things possess an independent, intrinsic, self-sustaining essence (svabhāva), or are all apparent things empty (śūnya / niḥsvabhāva) of intrinsic essence precisely because they arise through dependence?* This paper stages the foundational clash between India’s great essentialist traditions—the Vedic hymns, Upaniṣadic non-dualism, Jaina perspectival realism, and Mīmāṃsā realist hermeneutics—and the radical anti-essentialism of Nāgārjuna and Candrakīrti.',
    whyItMatters:
      'Every epistemic, ethical, and linguistic problem in Indian philosophy depends on how you settle *tattva*. If *Sat* (Pure Being) alone is real and differences are merely verbal (*vācārambhaṇa*), liberation requires piercing illusion through self-knowledge (*Tat Tvam Asi*). If reality is infinitely multifaceted (*anekānta*), dogmatism collapses and language must become conditional (*syādvāda*). If nothing possesses *svabhāva*, every metaphysical foundation—God, eternal substance, atoms, or self-caused essence—dissolves under *catuṣkoṭi* analysis, freeing the mind from conceptual proliferation (*prapañca*). And if Vedic injunctions (*codanā*) are to command objective moral duty (*dharma*), Mīmāṃsā must prove that external objects, words, and intrinsic cognitive validity (*svataḥ-prāmāṇya*) stand firm against Buddhist deconstruction.',
    unitArc:
      '**Unit 1** opens in cosmic wonder with the *Nāsadīya-sūkta* (Ṛgveda 10.129), moving beyond being and non-being into *Tad Ekam*, before anchoring Vedic speculation in the *Chāndogya Upaniṣad* (Ch. 6 *Sad-vidyā*) and Śaṃkara’s non-dual reading of *Tat Tvam Asi*. **Unit 2** rejects both Advaita’s one-sided permanence and Buddhist flux: Malliṣeṇa’s *Syādvādamañjarī* (Ch. 21–30) defends *Anekāntavāda*, *Saptabhaṅgī*, *Nayavāda*, and an inherently conscious, body-coextensive *Jīva*. **Unit 3** unleashes the anti-essentialist storm: Nāgārjuna’s *Mūlamadhyamakakārikā* (Ch. 1 *Pratyaya-parīkṣā*) and Candrakīrti’s *Prasannapadā* dismantle all four causal options and the four Ābhidharmika *pratyayas*, equating *pratītyasamutpāda* with *niḥsvabhāvatā*. **Unit 4** mounts the realist counter-offensive from Jaimini’s *Mīmāṃsā-sūtra* (Ch. 1), Śabara’s *Bhāṣya*, and Kumārila Bhaṭṭa’s *Ślokavārttika* (Sūtras I–IV), culminating in the Bhāṭṭa–Prābhākara debate on *arthatantra*, *svataḥ-prāmāṇya*, and *autpattika* authority.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Foundational Ontology & Primary Vocabulary',
        competency:
          'Grasp core terms (*sat/asat*, *Tad Ekam*, *syāt*, *śūnyatā*, *codanā*) and understand why *Tattva Mīmāṃsā* turns on *svabhāva* vs. *niḥsvabhāvatā*.',
        diagnosticCheck:
          'Can you distinguish Vedic non-categorial origin, Jaina conditionalism, Madhyamaka emptiness, and Mīmāṃsā Vedic injunction without confusing śūnyatā with nihilism?',
      },
      {
        tier: 'Intermediate',
        focus: 'Canonical Arguments & School-by-School Mechanics',
        competency:
          'Trace exact textual moves: Uddālaka’s clay/gold analogies (*vācārambhaṇa*), the seven *bhaṅgas* of *Saptabhaṅgī*, the *catuṣkoṭi* of MMK 1.1, and Kumārila’s *svataḥ-prāmāṇya*.',
        diagnosticCheck:
          'Can you explain how syād asti and syān nāsti avoid contradiction, and why perception cannot cognize Dharma (MS 1.1.4)?',
      },
      {
        tier: 'Advanced',
        focus: 'Cross-School Polemics (Pūrvapakṣa–Siddhānta)',
        competency:
          'Reconstruct inter-school debates: Śaṃkara vs. *Asadvāda*/*Pariṇāma*, Malliṣeṇa vs. *Ekāntavāda*, Nāgārjuna vs. the four *pratyayas*, and Kumārila vs. Prabhākara on *arthatantra* and *śābdabodha*.',
        diagnosticCheck:
          'Can you reconstruct Nāgārjuna’s interdependence of svabhāva and parabhāva (MMK 1.3) and contrast Abhihitānvaya with Anvitābhidhāna?',
      },
      {
        tier: 'Expert',
        focus: 'Textual Nuances, Commentarial Rifts & Exam Traps',
        competency:
          'Master internal commentarial controversies: *kramārpaṇa* vs. *sahārpaṇa* in *Saptabhaṅgī*, Candrakīrti’s *prasaṅga* defense against Bhāviveka’s *svatantra* in *Prasannapadā* Ch. 1, Śaṃkara’s *sāmānādhikaraṇya* on *Tat Tvam Asi*, and *bhāvanā* vs. *niyoga*.',
        diagnosticCheck:
          'Can you identify why Śaṃkara rejects literal pariṇāma in Chāndogya 6.1.4, and why Candrakīrti forbids a Mādhyamika from advancing a svatantra syllogism?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: VEDIC AND UPANIṢADIC PHILOSOPHY
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Vedic and Upaniṣadic Philosophy',
      whatThisUnitCovers:
        'This unit examines the earliest Indian cosmological and metaphysical inquiries into the source and ground of existence. Part A studies the *Nāsadīya-sūkta* (Ṛgveda 10.129) through Raimundo Panikkar and Marta Bręgiel-Pant, tracing how the hymn transcends *sat* and *asat*, posits *Tad Ekam* breathing windlessly by *svadhā*, introduces *tapas* and *kāma*, and culminates in epistemic puzzlement. Part B turns to *Chāndogya Upaniṣad* Chapter 6 (*Sad-vidyā*) with Śaṃkara’s *Bhāṣya* (Som Raj Gupta and S. Radhakrishnan), examining Uddālaka Āruṇi’s refutation of *Asadvāda*, the clay/gold/iron analogies (*vācārambhaṇa*), *trivṛtkaraṇa*, the nine *dṛṣṭāntas*, and the non-dual identity *Tat Tvam Asi*.',
      simpleIntro:
        'Have you ever looked up at the night sky and wondered how anything came to exist at all—and whether human words can even describe the beginning? This unit opens with that exact awe. First, the ancient Nāsadīya-sūkta (Hymn of the Origin) admits that before the universe began, there was neither being nor non-being, daring to leave the mystery open rather than pretending to know everything. Then the Chāndogya Upaniṣad offers a bold answer through everyday images like clay and pots: just as pots are only temporary shapes and names given to one clay, all things belong to one underlying reality (Brahman), identical with your deepest self (Ātman).',
      simpleIntroHi:
        'क्या आपने कभी रात के आसमान को देखकर सोचा है कि यह सब शुरू कैसे हुआ होगा—और क्या इंसान के शब्द उस शुरुआत को बयां भी कर सकते हैं? यह unit इसी गहरे आश्चर्य से शुरू होती है। पहले **Nāsadīya-sūkta** साफ मान लेता है कि सृष्टि से पहले न being (**sat**) था न non-being (**asat**), और किसी बनावटी जवाब के बजाय इस रहस्य को खुला छोड़ देता है। फिर **Chāndogya Upaniṣad** मिट्टी और घड़े जैसे आसान उदाहरणों से दिखाता है कि अलग-अलग नाम-रूप के पीछे एक ही reality (**Brahman / Sat**) है, जो आपके सबसे भीतरी **Ātman** से अलग नहीं है।',
      readingGuides: [
        {
          citation: 'Nāsadīya-sūkta (Ṛgveda 10.129)',
          simpleTakeaway:
            'Before our world existed, there was neither existence nor non-existence, neither death nor immortality—only ’That One’ (Tad Ekam) breathing by its own power without air. Like standing before a fog so thick you cannot see its edge, the poet closes with radical humility: perhaps the highest overseer in heaven knows how it began, or perhaps even he does not.',
          deepInsight:
            'This hymn pioneers second-order epistemic skepticism in Indian philosophy by rejecting the binary logic of sat (being) and asat (non-being). Its concepts of svadhā (autonomous inner impulse) and kāma (desire) as the primal seed of mind anticipate later debates over whether cosmic order emerges from conscious agency or self-organizing ontological potential.',
          simpleTakeawayHi:
            'दुनिया बनने से पहले न existence था न non-existence, न मौत थी न अमरता—बस **Tad Ekam** (’That One’) था जो बिना हवा के अपनी खुद की power (**svadhā**) से सांस ले रहा था। जैसे घने कोहरे के सामने खड़े होकर उसका छोर न दिखे, वैसे ही कवि पूरी ईमानदारी से मान लेता है कि शायद आसमान के सबसे बड़े **adhyakṣa** को भी पता हो, या शायद उन्हें भी न पता हो।',
          deepInsightHi:
            'यह hymn **sat** (being) और **asat** (non-being) के binary logic को नकारकर Indian philosophy में second-order epistemic skepticism की नींव रखता है। इसमें **svadhā** (inner autonomous impulse) और **kāma** (desire, जो **manas** का पहला बीज है) जैसे ideas आगे की बहस की जमीन तैयार करते हैं कि cosmic order किसी conscious creator से आता है या self-organizing potential से।',
        },
        {
          citation: 'Panikkar, Raimundo — The Vedic Experience: Mantramañjarī (pp. 54–59)',
          simpleTakeaway:
            'Panikkar translates and introduces the Creation Hymn so modern readers hear it not as a naive myth, but as a profound meditation on mystery. Whenever we ask ’Who made everything?’, our minds hit a wall because every answer assumes something already existed. Panikkar shows why Vedic poets treated honest wonder and silence as disciplined philosophical stances.',
          deepInsight:
            'Panikkar situates Ṛgveda 10.129 within a ’cosmotheandric’ hermeneutic where cosmic, divine, and human awareness co-emerge. He highlights how the hymn resists both dogmatic creationism and flat materialism by treating aporia (epistemic puzzlement) as an intellectually rigorous stance rather than a failure to be prematurely resolved.',
          simpleTakeawayHi:
            'Panikkar इस Creation Hymn को ऐसे समझाते हैं कि आज के readers इसे कोई पुरानी कहानी न समझें, बल्कि गहरे रहस्य पर एक शांत चिंतन की तरह सुनें। जब भी हम पूछते हैं कि ’सब कुछ किसने बनाया?’, दिमाग अटक जाता है क्योंकि हर जवाब में मान लिया जाता है कि पहले से कुछ मौजूद था। Panikkar दिखाते हैं कि Vedic कवियों ने ईमानदार wonder और चुप्पी को एक disciplined philosophical stance माना।',
          deepInsightHi:
            'Panikkar **Ṛgveda 10.129** को एक ’cosmotheandric’ hermeneutic में रखते हैं जहाँ cosmic, divine और human awareness एक साथ उभरते हैं। वे दिखाते हैं कि यह hymn dogmatic creationism और flat materialism दोनों से बचते हुए **aporia** (epistemic puzzlement) को बौद्धिक कमजोरी नहीं, बल्कि एक rigorous stance बनाता है।',
        },
        {
          citation: 'Marta Bręgiel-Pant (Trans., 2021) — Why Is There I Rather Than It?; Nāsadīya-sūkta (pp. 17–36)',
          simpleTakeaway:
            'Instead of asking the familiar question ’Why is there something rather than nothing?’, this study asks why first-person awareness (’I’) exists rather than mere dead objects (’it’). Reading the Nāsadīya-sūkta alongside modern thought, it highlights how desire and conscious awareness sit right at the origin of how a world becomes meaningful to us.',
          deepInsight:
            'Bręgiel-Pant brings Vedic cosmogony into dialogue with phenomenology and philosophy of consciousness, examining the transition from undifferentiated Tad Ekam to subject–object polarity. By tracing kāma (desire) as the ’first seed of manas’ (mind), she analyzes how intentionality and selfhood arise out of pre-reflective unity.',
          simpleTakeawayHi:
            'आमतौर पर पूछा जाता है ’कुछ भी क्यों है, शून्य क्यों नहीं?’—लेकिन यह study पूछती है कि सिर्फ बेजान चीज़ों (’It’) के बजाय महसूस करने वाला ’मैं’ (’I’) क्यों मौजूद है? **Nāsadīya-sūkta** को modern thought के साथ पढ़ते हुए यह दिखाती है कि हमारी desire (**kāma**) और conscious awareness शुरू से ही दुनिया को meaningful बनाती हैं।',
          deepInsightHi:
            'Bręgiel-Pant Vedic cosmogony को phenomenology और philosophy of consciousness के साथ जोड़ती हैं और देखती हैं कि बिना भेद वाले **Tad Ekam** से subject–object polarity कैसे बनती है। **kāma** को **manas** (mind) के पहले बीज के रूप में समझते हुए वे दिखाती हैं कि pre-reflective unity से intentionality और selfhood कैसे निकलते हैं।',
        },
        {
          citation: 'B: Upaniṣadic Philosophy (Chāndogya Syllabus Sub-unit)',
          simpleTakeaway:
            'Moving from early Vedic hymns to the Upaniṣads shifts our focus from outer rituals to inner discovery. Instead of only asking how the cosmos started long ago, teachers ask what you are right now. Like realizing ocean waves are still water, this section explores how everyday changing life connects to one unchanging reality.',
          deepInsight:
            'Pedagogically, this syllabus transition marks the shift from karma-kāṇḍa (ritual action) to jñāna-kāṇḍa (knowledge of reality) within Vedāntic exegesis. The curriculum isolates Chapter 6 of the Chāndogya Upaniṣad (Sad-vidyā) as the primary scriptural anchor for debates between Advaita non-dualism and qualified or dualistic readings of Brahman.',
          simpleTakeawayHi:
            'Early Vedic hymns से Upaniṣads की ओर आने पर ध्यान बाहरी rituals से हटकर भीतर की खोज पर आ जाता है। सिर्फ यह पूछने के बजाय कि ब्रह्मांड बहुत पहले कैसे बना, गुरु पूछते हैं कि अभी इस वक्त आप सच में क्या हैं। जैसे समुद्र की लहरें आखिर में पानी ही हैं, यह हिस्सा बताता है कि बदलती जिंदगी एक न बदलने वाली reality से कैसे जुड़ी है।',
          deepInsightHi:
            'Syllabus का यह मोड़ Vedāntic exegesis में **karma-kāṇḍa** (ritual action) से **jñāna-kāṇḍa** (knowledge of reality) की ओर बदलाव दिखाता है। यह हिस्सा **Chāndogya Upaniṣad** के Chapter 6 (**Sad-vidyā**) को Advaita non-dualism और qualified या dualistic readings के बीच की मुख्य बहस के आधार के रूप में चुनता है।',
        },
        {
          citation: 'Concept of Tat (Chāndogya Upaniṣad 6.2 & 6.8–6.16)',
          simpleTakeaway:
            'In the famous teaching ’Tat Tvam Asi’ (’You are That’), ’Tat’ (’That’) names the single living reality behind the whole cosmos. Just as one lump of clay is the true substance of every jar, bowl, and brick made from it, Tat is the hidden root from which everything arises, lives, and returns—not a distant ruler, but reality itself.',
          deepInsight:
            'In Sad-vidyā, Tat denotes Sat (pure Being), characterized as ekam eva advitīyam (’one only, without a second’). Refuting asadvāda (origination from sheer non-being), Uddālaka Āruṇi establishes satkāryavāda—effects pre-exist in their material cause—laying the logical foundation for Śaṃkara’s grammatical analysis of sāmānādhikaraṇya (co-referentiality) between Tat and Tvam.',
          simpleTakeawayHi:
            'मशहूर शिक्षा **’Tat Tvam Asi’** (’You are That’) में **’Tat’** (’That’) उस एक जिंदा reality का नाम है जो पूरे ब्रह्मांड के पीछे है। जैसे मिट्टी का एक ढेला उससे बने हर घड़े, कटोरे और ईंट की असली बुनियाद है, वैसे ही **Tat** वह जड़ है जिससे सब कुछ निकलता है, टिकता है और उसी में लौट जाता है।',
          deepInsightHi:
            '**Sad-vidyā** में **Tat** शुद्ध **Sat** (Being) को बताता है, जिसे **ekam eva advitīyam** (’one only, without a second’) कहा गया है। **asadvāda** (शून्य से उत्पत्ति) का खंडन करके Uddālaka Āruṇi **satkāryavāda** स्थापित करते हैं—कि effect अपने material cause में पहले से मौजूद होता है—जो आगे Śaṃkara के **sāmānādhikaraṇya** विश्लेषण की नींव बनता है।',
        },
        {
          citation: 'Methods to Attain Brahman (Chāndogya Chapter 6)',
          simpleTakeaway:
            'How do you recognize something that is already right here? Not by traveling far away, but by careful listening, questioning, and clearing away confusion—like being untied when blindfolded in a forest and shown the road home. Through dialogue between father and son, the text shows inquiry, fasting, and reflection stripping away false ideas.',
          deepInsight:
            'The Upaniṣad models a progressive pedagogical methodology combining scriptural listening, reflection, and empirical demonstration—such as Śvetaketu’s fifteen-day fast proving the dependence of mental clarity (manas) on food (anna). Rather than treating liberation (mokṣa) as a newly produced product of action, it frames realization as cognitive sublation (bādha) of misidentification.',
          simpleTakeawayHi:
            'जो चीज़ पहले से यहीं मौजूद है, उसे पहचानने के लिए कहीं दूर जाने की ज़रूरत नहीं होती। जैसे जंगल में आंखों की पट्टी खोलकर घर का रास्ता दिखा दिया जाए, वैसे ही ध्यान से सुनने, सवाल करने और भ्रम हटाने से बात साफ होती है। बाप-बेटे के संवाद में उपवास और तर्क के ज़रिए गलतफहमियां दूर की जाती हैं।',
          deepInsightHi:
            'यह Upaniṣad एक step-by-step pedagogical method दिखाता है जिसमें scriptural listening, reflection और empirical test शामिल हैं—जैसे Śvetaketu का 15 दिन का उपवास यह दिखाने के लिए कि **manas** की स्पष्टता **anna** (food) पर निर्भर है। यहाँ **mokṣa** किसी कर्म से बनने वाला नया product नहीं, बल्कि गलत पहचान का cognitive sublation (**bādha**) है।',
        },
        {
          citation: 'Illustrations / Nine Dṛṣṭāntas (Chāndogya 6.8–6.16)',
          simpleTakeaway:
            'To make an abstract truth unforgettable, the teacher uses nine vivid everyday pictures (dṛṣṭāntas): bees mixing nectars into one honey, rivers losing their names in the sea, sap nourishing a whole tree, and salt dissolving invisibly into water. You cannot point to the salt with a finger, yet every drop tastes salty—just like the unseen reality inside everything.',
          deepInsight:
            'The nine dṛṣṭāntas function as analogical proofs (udāharaṇa) addressing distinct metaphysical objections: indistinguishability in unity (honey, rivers), immanent vitality (tree), invisible pervasiveness (salt-water, banyan seed), and soteriological guidance (the Gandhāra traveler). Crucially, Advaita and Viśiṣṭādvaita exegetes debate whether these analogies teach absolute identity or organic inseparability.',
          simpleTakeawayHi:
            'गहरी बात को हमेशा के लिए यादगार बनाने के लिए गुरु नौ रोजमर्रा के उदाहरण (**dṛṣṭāntas**) देते हैं: मधुमक्खियों का अलग-अलग फूलों का रस मिलाकर एक शहद बनाना, नदियों का समुद्र में मिलकर नाम खो देना, और पानी में नमक का घुल जाना। आप उंगली रखकर नमक नहीं दिखा सकते, पर पानी की हर बूंद नमकीन होती है—यही हाल हर चीज़ में मौजूद अदृश्य reality का है।',
          deepInsightHi:
            'नौ **dṛṣṭāntas** अलग-अलग metaphysical आपत्तियों के जवाब में analogical proofs (**udāharaṇa**) की तरह काम करते हैं: एकता में भेद न बचना (शहद, नदियाँ), भीतर की जीवन-शक्ति (पेड़), अदृश्य व्याप्ति (नमक-पानी, बरगद का बीज) और ज्ञान का मार्गदर्शन (गंधार का यात्री)। Advaita और Viśiṣṭādvaita इसी बात पर बहस करते हैं कि ये उपमाएं absolute identity दिखाती हैं या organic inseparability।',
        },
        {
          citation: 'Essential Readings: Chāndogya Upaniṣad Primary Texts',
          simpleTakeaway:
            'Rather than relying only on secondhand summaries, this syllabus marker directs you to read Chapter 6 of the Chāndogya Upaniṣad directly through trusted translations and classical commentary. Seeing the exact conversation between wise Uddālaka and his proud, newly graduated son Śvetaketu lets you watch real philosophical questioning unfold line by line.',
          deepInsight:
            'Reading the primary Sanskrit discourse alongside classical bhāṣya (commentary) exposes the exegetical mechanics by which later darśanas (schools) extract systematic ontology from dialogical Upaniṣadic prose—especially how vācārambhaṇa (’a modification resting merely on speech’) is mobilized to argue for non-dual causation (vivartavāda versus pariṇāmavāda).',
          simpleTakeawayHi:
            'सिर्फ दूसरी किताबों की summary पढ़ने के बजाय यह हिस्सा आपको सीधे **Chāndogya Upaniṣad** का Chapter 6 पढ़ने को कहता है। बुद्धिमान Uddālaka और अपने ज्ञान पर घमंड करने वाले उनके बेटे Śvetaketu की असली बातचीत को लाइन-दर-लाइन पढ़कर आप देख सकते हैं कि असली philosophical questioning कैसे आगे बढ़ती है।',
          deepInsightHi:
            'Primary Sanskrit text को classical **bhāṣya** (commentary) के साथ पढ़ने से दिखता है कि बाद के **darśanas** संवाद वाली Upaniṣadic prose से systematic ontology कैसे निकालते हैं—खासकर **vācārambhaṇa** (’वाणी पर टिका हुआ रूप-बदलाव’) के ज़रिए **vivartavāda** बनाम **pariṇāmavāda** की बहस।',
        },
        {
          citation: 'Chāndogya Upaniṣad with Śaṃkara-bhāṣya (Som Raj Gupta Trans., 2001)',
          simpleTakeaway:
            'Here we read Chapter 6 together with the great philosopher Śaṃkara’s line-by-line explanation. When a goldsmith turns one gold bar into rings and necklaces, only the shapes and words change; the gold never stops being gold. Śaṃkara uses that simple insight to explain why changing things depend completely on one unchanging reality (Brahman).',
          deepInsight:
            'Śaṃkara’s bhāṣya on vācārambhaṇa (6.1.4) and trivṛtkaraṇa (tripartition of fire, water, earth) advances vivartavāda: effects are apparent superimpositions (adhyāsa) lacking independent ontological status (mithyā), whereas Sat alone is ultimately real. His analysis of Tat Tvam Asi employs jahad-ajahal-lakṣaṇā (partial-inclusion secondary implication) to strip away incompatible empirical qualifiers.',
          simpleTakeawayHi:
            'यहाँ हम Chapter 6 को महान दार्शनिक **Śaṃkara** की आसान और गहरी explanation के साथ पढ़ते हैं। जब सुनार एक सोने की ईंट से अंगूठी और हार बनाता है, तो सिर्फ आकार और नाम बदलते हैं—सोना कभी सोना होना नहीं छोड़ता। Śaṃkara इसी सीधी बात से समझाते हैं कि बदलती हुई हर चीज़ एक न बदलने वाले **Brahman** पर टिकी है।',
          deepInsightHi:
            '**vācārambhaṇa** (6.1.4) और **trivṛtkaraṇa** (fire, water, earth का तीन गुना मिश्रण) पर Śaṃkara का **bhāṣya** **vivartavāda** को आगे बढ़ाता है: effects सिर्फ **adhyāsa** (superimposition) हैं जिनकी अपनी स्वतंत्र सत्ता (**mithyā**) नहीं है, जबकि केवल **Sat** ही ultimately real है। वे **Tat Tvam Asi** में **jahad-ajahal-lakṣaṇā** लगाकर विरोधाभासी गुणों को हटाते हैं।',
        },
        {
          citation: 'Radhakrishnan, S. — The Principal Upaniṣads (pp. 446–467)',
          simpleTakeaway:
            'Radhakrishnan offers a smooth English translation and clear notes on Chapter 6 of the Chāndogya Upaniṣad. He helps first-time readers follow Uddālaka’s lessons—from ’in the beginning there was Being alone’ to the famous refrain ’Tat Tvam Asi’—without getting lost in unfamiliar Sanskrit grammar.',
          deepInsight:
            'Radhakrishnan’s commentary bridges traditional Advaita readings with comparative idealism, framing Sat as dynamic spiritual reality rather than static abstraction. His notes clarify textual variants and show how the Chāndogya reconciles empirical plurality (nāma-rūpa) with non-dual ground without dismissing the world’s value prematurely.',
          simpleTakeawayHi:
            'Radhakrishnan **Chāndogya Upaniṣad** के Chapter 6 का साफ English translation और सरल notes देते हैं। इससे नए students बिना मुश्किल Sanskrit grammar में उलझे Uddālaka की पूरी सीख—’शुरुआत में केवल Being था’ से लेकर **’Tat Tvam Asi’** तक—आसानी से समझ सकते हैं।',
          deepInsightHi:
            'Radhakrishnan की commentary पारंपरिक Advaita और comparative idealism के बीच पुल बनाती है, और **Sat** को किसी static abstraction के बजाय dynamic spiritual reality की तरह पेश करती है। उनके notes textual variants साफ करते हैं और दिखाते हैं कि यह पाठ empirical plurality (**nāma-rūpa**) को non-dual ground से कैसे जोड़ता है।',
        },
        {
          citation: 'Mitra, R. L. & Cowell, E. B. (Trans.) — The Twelve Principal Upaniṣads, Vol. II',
          simpleTakeaway:
            'This classic translation lets you compare how another pair of careful scholars renders the Chāndogya dialogues into English. Reading two translations side by side is like viewing a sculpture from two angles: small differences in how words like ’being,’ ’mind,’ or ’modification’ are translated reveal rich hidden layers in the original text.',
          deepInsight:
            'Consulting Mitra and Cowell alongside Gupta and Radhakrishnan trains philological sensitivity to Sanskrit technical compounds—especially vācārambhaṇaṃ vikāro nāmadheyam and sāmānādhikaraṇya. Comparing nineteenth-century Indological renderings with twentieth-century philosophical translations illuminates how translation choices subtly tilt the text toward realism, pantheism, or strict Advaita.',
          simpleTakeawayHi:
            'यह classic translation आपको दो विद्वानों की नज़रों से एक ही संवाद की तुलना करने का मौका देता है। दो translations को आमने-सामने पढ़ना एक मूर्ति को दो angles से देखने जैसा है: ’being’, ’mind’ या ’modification’ जैसे शब्दों के छोटे-छोटे फर्क मूल पाठ की कई छिपी परतें खोल देते हैं।',
          deepInsightHi:
            'Gupta और Radhakrishnan के साथ Mitra और Cowell को पढ़ने से Sanskrit के तकनीकी compounds—खासकर **vācārambhaṇaṃ vikāro nāmadheyam** और **sāmānādhikaraṇya**—की बारीक समझ बनती है। उन्नीसवीं और बीसवीं सदी के translations की तुलना दिखाती है कि शब्द-चयन पाठ को realism, pantheism या strict Advaita की ओर कैसे मोड़ सकता है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Nāsadīya-sūkta (Ṛgveda 10.129): Tad Ekam, Svadhā, and Epistemic Puzzlement',
          tier: 'Basic',
          simpleBasicsHi:
            '**Nāsadīya-sūkta** (Ṛgveda 10.129) दुनिया की शुरुआत पर सात मंत्रों का एक ऐसा hymn है जो यह मानने से मना करता है कि पहले सिर्फ **sat** (होना) था या सिर्फ **asat** (न होना)। मान लीजिए किसी ने पूछा कि ’पहला शब्द बोलने से पहले कौन-सी भाषा थी?’—यहाँ पुराने शब्द काम ही नहीं करते। इसलिए ऋषि **Tad Ekam** (’That One’) की बात करते हैं, जो बिना हवा के अपनी अंदरूनी ताकत (**svadhā**) से सांस ले रहा था।',
          simpleDeepHi:
            'यह hymn पहले दोनों छोर (**sat** और **asat**), फिर **tapas** (तप/ऊष्मा) से **kāma** (desire, जो **manas** का पहला बीज है) के उभरने की बात करता है। सबसे गहरा philosophical point अंत में आता है: देवता (**devāḥ**) तो सृष्टि के बाद आए, इसलिए शायद आकाश का सबसे ऊँचा **adhyakṣa** जानता हो, या शायद वह भी न जानता हो—यानी यह खुले **epistemic puzzlement** को ईमानदार ज्ञान मानता है।',
          layer1_whatIsIt:
            'The *Nāsadīya-sūkta* ("Hymn of Not-Non-Being," Ṛgveda 10.129) is a seven-verse Vedic inquiry into cosmic origins that refuses to begin with either an absolute Being (*sat*) or an absolute Void (*asat*). Instead, it gestures toward a gender-neutral, pre-cosmic unity called *Tad Ekam* ("That One"), which breathes without air by its own intrinsic power (*svadhā*), before Desire (*kāma*) sparks differentiation—and ends by questioning whether even the supreme cosmic overseer (*adhyakṣa*) knows how creation occurred.',
          layer2_whyItMattersAndAnalogy:
            'Most creation myths simply push the mystery back one step by naming a cosmic architect. *Nāsadīya-sūkta* stops before the first conceptual binary: it asks how categories like "exists" or "does not exist" could apply before space, time, death, or night existed. Think of asking what color an unlit, unshaped canvas was *before* light and eyes existed; any color-word already borrows from the finished world. By calling the primordial source *Tad Ekam* and closing with "or perhaps He does not know," the hymn establishes philosophical wonder (*jijñāsā*) and intellectual humility at the root of Indian metaphysics.',
          layer3_deepMechanism:
            'The hymn unfolds across four progressive moves in Ṛgveda 10.129.1–7: **(1) Double negation of categories (vv. 1–2):** Neither *asat* nor *sat*, neither airy realm (*rajas*) nor sky (*vyoman*), neither death (*mṛtyu*) nor immortality (*amṛta*), nor day/night markers (*praketa*) existed; only *Tad Ekam* breathed without wind (*ānīd avātaṃ*) through its inherent potency (*svadhā*), with nothing beyond it. **(2) Emergence via *tapas* (v. 3):** Darkness was concealed by darkness as an undifferentiated ocean (*apraketaṃ salilam*); the latent potential (*ābhu*), veiled by emptiness (*tucchya*), was born as the One through the greatness of generative heat/ardor (*tapasas tan mahinā*). **(3) Psychological and ontological bridge (v. 4):** Primal Desire (*kāma*) arose upon That as the first seed of mind (*manaso retaḥ prathamam*); sages searching within their hearts with wisdom (*hṛdi pratīṣyā kavayo manīṣā*) discovered the bond of being in non-being (*sato bandhum asati*). **(4) Aporetic culmination (vv. 5–7):** After picturing a measuring cord (*raśmi*) dividing *svadhā* below and *prayati* (offering/energy) above, the poet turns skeptical: since even the gods (*devāḥ*) appeared *after* creation (*arvāg asya visarjanena*), who truly knows whence this *visṛṣṭi* arose? Even the highest overseer (*adhyakṣa parame vyoman*) knows—or perhaps does not know (*yadi vā na veda*).',
          layer4_dialecticalObjections:
            'A *pūrvapakṣin* (theistic or dogmatic literalist) objects that concluding with "perhaps even the overseer does not know" undermines scriptural authority and plunges cosmology into agnosticism. Panikkar (*The Vedic Experience*, pp. 54–59) and Bręgiel-Pant (*Why Is There I Rather Than It?*, pp. 17–36) counter that the aporia is deliberate and philosophical: the origin of the cosmos cannot be converted into an empirical object among objects. If the *adhyakṣa* stood *outside* creation looking down as a separate subject viewing an "it," the non-dual unity of *Tad Ekam* would already be fractured. Later Vedānta reads this aporia as signaling that the ground of Being precedes the subject–object split, while Nāgārjuna’s tradition later radicalizes the refusal of *sat* and *asat* into anti-essentialism.',
          layer5_expertFrontierAndTrap:
            'Watch the exact wording of 10.129.1–2 and 10.129.7: **(a)** The hymn does NOT teach *creation ex nihilo* (being coming out of *asat*); verse 1 explicitly denies *asat* just as it denies *sat*, anticipating Chāndogya 6.2’s rejection of *asadvāda*. **(b)** *Tad Ekam* is neuter, not a personal anthropomorphic creator like Prajāpati or a late sectarian deity, and the *devāḥ* are explicitly subordinate and posterior (*arvāg*). **(c)** Exam trap: confusing *svadhā* (intrinsic self-sustaining power of *Tad Ekam*, repeated below in v. 5) with *kāma* (the primal seed of mind arising in v. 4) or claiming that the *Nāsadīya-sūkta* asserts dogmatic atheism rather than reflective, non-objectifying inquiry.',
          primarySource: 'Ṛgveda 10.129.1–7; Panikkar (1977, pp. 54–59); Bręgiel-Pant (2021, pp. 17–36)',
          recallAnchor: 'Neither sat nor asat → Tad Ekam breathes by svadhā → tapas & kāma → devāḥ come later → adhyakṣa: "or maybe not".',
        },
        {
          id: 'u1_c2',
          name: 'Sad-vidyā (Chāndogya Upaniṣad 6.2): Ekam Evādvitīyam and the Refutation of Asadvāda',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Chāndogya Upaniṣad** 6.2 में Uddālaka अपने बेटे Śvetaketu को **Sad-vidyā** सिखाते हैं: शुरुआत में यह पूरा जगत केवल शुद्ध **Sat** (Being) था—एक ही, बिना किसी दूसरे के (**ekam evādvitīyam**)। अगर कोई कहे कि ’कुछ नहीं’ (**asat**) से दुनिया बनी, तो मान लीजिए कोई सुनार कहे कि उसने बिना सोने के हवा से हार बना दिया—यह बात तर्क से बिल्कुल नामुमकिन है।',
          simpleDeepHi:
            'Uddālaka **Asadvāda** (शून्य से उत्पत्ति) को यह पूछकर खारिज करते हैं कि *katham asataḥ saj jāyeta?*—बिना कारण के अगर कुछ भी बन जाए, तो पत्थर से भी आम उगने लगेंगे। इसलिए **Sat** ने खुद संकल्प किया (**tad aikṣata**—’मैं बहुत हो जाऊँ’) और क्रम से **Tejas** (अग्नि/प्रकाश), **Āpaḥ** (जल) और **Annam** (पृथ्वी/अन्न) को रचा, जो **satkāryavāda** की नींव है।',
          layer1_whatIsIt:
            '*Sad-vidyā* ("Knowledge of Being") in *Chāndogya Upaniṣad* 6.2 is Uddālaka Āruṇi’s foundational metaphysical thesis taught to his son Śvetaketu: in the beginning, this universe was pure Being (*Sat*) alone, One only without a second (*ekam evādvitīyam*). It explicitly rejects the rival view (*Asadvāda*) that non-being (*asat*) came first and generated being.',
          layer2_whyItMattersAndAnalogy:
            'If something could pop out of sheer nothingness, anything could come from anything at any time—stone could sprout mangoes and chaos would reign, destroying both causal order and rational inquiry. Suppose a goldsmith claimed he forged a necklace out of absolute zero without gold or tools: no sane person believes "nothing" produces "gold." Establishing *Sat* as the sole, secondless root grounds every later Hindu realist and Vedāntic ontology against nihilism.',
          layer3_deepMechanism:
            'Uddālaka’s argument proceeds in three steps in *Chāndogya* 6.2.1–4: **(1) Ontological thesis (6.2.1):** *Sad eva somyedam agra āsīd ekam evādvitīyam* ("In the beginning, dear one, this was Being alone, one only without a second"). **(2) Refutation of *Asadvāda* (6.2.1–2):** Noting that "some say in the beginning this was non-being (*asat*) alone, one without a second, and from that non-being, being was born," Uddālaka challenges it with a decisive rhetorical principle: *kathaṃ tv evaṃ syād iti hovāca, katham asataḥ saj jāyeta?* ("How could it be so? How could Being be born from Non-being?"). Because *asat* lacks any causal potency or nature, it cannot generate *sat*. **(3) Self-willed emanation (6.2.3–4):** That Being reflected/willed (*tad aikṣata*): *bahu syāṃ prajāyeya* ("May I be many, may I grow forth"). From *Sat* came Fire/Heat (*tejas*); *tejas* willed and produced Water (*āpaḥ*); *āpaḥ* willed and produced Food/Earth (*annam*). Because *Sat* is conscious enough to "see/will" (*īkṣaṇa*), *Sat* is not dead insentient matter (refuting Sāṃkhya’s *pradhāna* in Śaṃkara’s reading).',
          layer4_dialecticalObjections:
            'A *pūrvapakṣin* (such as an *Asatkāryavādin* Nyāya-Vaiśeṣika thinker or a Buddhist citing *Chāndogya* 3.19.1 or *Taittirīya* 2.7 where *asat* appears prior to *sat*) argues that Vedic texts themselves sometimes say "non-being was in the beginning," or else that a pot did not exist before production, proving *sat* arises from prior non-existence (*prāgabhāva*). In his *Bhāṣya* on *Chāndogya* 6.2.1–2, Śaṃkara replies: **(a)** Whenever other Upaniṣads speak of *asat*, they mean *unmanifested* (*avyākṛta-nāmarūpa*) Being, never sheer void (*tuccha-asat*); **(b)** an effect before manifestation is already present in its material cause (*satkārya*), so non-manifestation is not absolute non-being; **(c)** *ekam* rules out any other material cause or internal parts, while *advitīyam* rules out any separate efficient cause (like a potter distinct from clay), establishing *Sat* as *abhinna-nimittopādāna-kāraṇa* (non-different efficient and material cause).',
          layer5_expertFrontierAndTrap:
            'Classic exam distinction on **ekam eva advitīyam**: in Śaṃkara’s *Chāndogya-bhāṣya* (6.2.1), *ekam* negates internal differentiation or rival causes of the same type, *eva* stresses strict exclusion, and *advitīyam* negates any external helper or second entity (*nimitta-kāraṇāntara-pratiṣedha*). Later Advaita textbooks formalize this via the triad of negated differences: *svagata-bheda* (internal parts), *sajātīya-bheda* (another of the same kind), and *vijātīya-bheda* (another of a different kind). Trap: do NOT assume *Sat* in *Chāndogya* 6.2 turns into clay/pots through real self-modification (*pariṇāma*); for Śaṃkara, *Sat* remains immutable while names and forms are *vācārambhaṇa* appearances.',
          primarySource: 'Chāndogya Upaniṣad 6.2.1–4; Śaṃkara-bhāṣya (Gupta 2001, Vol. 4; Radhakrishnan 1974, pp. 446–450)',
          recallAnchor: 'Sat alone (ekam evādvitīyam) → "katham asataḥ saj jāyeta?" → Sat wills (tad aikṣata) → Tejas → Āpaḥ → Annam.',
        },
        {
          id: 'u1_c3',
          name: 'Vācārambhaṇa and Trivṛtkaraṇa (Chāndogya 6.1, 6.3–6.5): Śaṃkara’s Non-Dual Cause–Effect Analysis',
          tier: 'Advanced',
          simpleBasicsHi:
            'Uddālaka **vācārambhaṇa** के नियम से समझाते हैं कि मिट्टी का घड़ा, सोने की अंगूठी या लोहे की कील जैसे सारे बदलाव (**vikāra**) असल में सिर्फ बोलचाल के नाम हैं; असली सच केवल मिट्टी, सोना या लोहा है। ठीक वैसे ही **Trivṛtkaraṇa** बताता है कि दुनिया की हर दिखने वाली चीज़—चाहे आग हो, खाना हो या हमारा मन—तीन बुनियादी तत्वों (**Tejas, Āpaḥ, Annam**) के आपसी मेल से बनती है।',
          simpleDeepHi:
            'Chāndogya 6.1.4–6 में **vācārambhaṇaṃ vikāro nāmadheyam** को आधार बनाकर **Śaṃkara** अपना **vivartavāda** रखते हैं: effects कारण का कोई नया स्वतंत्र रूप नहीं हैं, बल्कि केवल **adhyāsa** (appearance) हैं। वहीं **Trivṛtkaraṇa** (6.3–6.5) दिखाता है कि लाल रंग **Tejas**, सफेद **Āpaḥ** और काला **Annam** है, और खाए हुए **anna** का सबसे बारीक हिस्सा हमारा **manas** बनाता है।',
          layer1_whatIsIt:
            '*Vācārambhaṇa* ("grounded in/originating in speech") is Uddālaka’s key formula (Chāndogya 6.1.4–6) declaring that all modifications (*vikāra*) like pots, dishes, or ornaments are merely names arising from speech (*vācārambhaṇaṃ vikāro nāmadheyam*), while the underlying substance (clay, gold, iron) alone is real (*satyam*). *Trivṛtkaraṇa* (6.3–6.5) is the cosmological rule that every empirical object is a threefold mixture of Fire (*tejas*), Water (*āpaḥ*), and Food/Earth (*annam*).',
          layer2_whyItMattersAndAnalogy:
            'Uddālaka opens Chapter 6 by asking the proud scholar Śvetaketu whether he learned that single instruction (*ādeśa*) by which the unheard becomes heard and the unknown becomes known. How can knowing *one* thing make *everything* known? Because if you understand clay, you already know every cup, jar, and plate ever molded from clay—their shapes and labels ("cup," "jar") are convenient linguistic handles, not independent substances. *Trivṛtkaraṇa* extends this reductive insight to the entire sensory universe: even fire, sun, moon, and lightning have no autonomous essence beyond the three elements, which themselves reduce back to *Sat*.',
          layer3_deepMechanism:
            'In **Chāndogya 6.1.4–6**, Uddālaka gives three *dṛṣṭāntas*: **(1) Clay (*mṛtpiṇḍa*):** by knowing one lump of clay, all clay-modifications are known; *vācārambhaṇaṃ vikāro nāmadheyaṃ mṛttikety eva satyam*. **(2) Gold (*lohamani* / *suvarṇa*):** by one nugget of gold, all gold items are known. **(3) Iron (*kṛṣṇāyas*):** by one pair of nail-scissors (*nakha-nikṛntana*), all iron tools are known. Then in **6.3.2–4**, *Sat* resolves to enter the three deities (*tejas, āpaḥ, annam*) as the living self (*jīvena ātmanā*) and differentiate names and forms (*nāmarūpe vyākaravāṇi*), making each of the three threefold (*trivṛtam ekaikāṃ karavāṇi*). Thus in **6.4**, what appears red in fire, sun, moon, or lightning belongs to *tejas*; what is white belongs to *āpaḥ*; what is black belongs to *annam*. Once you strip away these three colors/elements, even "fireness" (*agnitva*), "sunness" (*ādityatva*), etc. vanish as *vācārambhaṇa*! In **6.5–6.6**, food, water, and fire each divide into gross, medium, and subtle parts: the subtlest part of food becomes *manas* (mind), of water becomes *prāṇa* (breath), and of fire becomes *vāk* (speech).',
          layer4_dialecticalObjections:
            'A *Bhedābheda* or *Pariṇāmavādin* (and Nyāya-Vaiśeṣika *Ārambhavādin*) objects: pots carry water while raw clay lumps do not, so effects must possess either real new existence (*asatkārya* / Nyāya) or real transformed reality (*pariṇāma* / Bhāskara, Rāmānuja). Why dismiss *vikāra* as "mere name"? In his *Bhāṣya* on 6.1.4, Śaṃkara counters that an effect (*kārya*) has no separate substantial essence (*vastvantaratva*) apart from its material cause (*kāraṇa*): when examined independently of clay, "pot" is nothing but a linguistic convention (*vāg-ālambana-mātra*). Crucially, Śaṃkara invokes *vācārambhaṇa* to advance **Vivartavāda** (apparent superimposition without real mutation of *Sat*) over *Pariṇāmavāda*: if *Sat* actually mutated into finite worlds, *Sat* would become composite, mutable, and destructible. Instead, *nāmarūpa* is empirically functional (*vyāvahārika*) yet ontologically non-other than *Sat*.',
          layer5_expertFrontierAndTrap:
            'Subtle textual point on *Chāndogya* 6.3–6.5 vs. later Vedāntic *Pañcīkaraṇa*: *Chāndogya* 6 teaches **Trivṛtkaraṇa** (tripartition of ONLY three gross elements: *tejas*, *āpaḥ*, *annam*), NOT the later fivefold *Pañcīkaraṇa* (which adds *ākāśa* and *vāyu* as in *Pañcadaśī* or *Vedāntasāra*, drawing on *Taittirīya*’s five elements). Exam trap: claiming *Chāndogya* Ch. 6 teaches *Pañcīkaraṇa* or claiming *vācārambhaṇa* means "nothing empirically exists at all" (Śaṃkara preserves empirical utility while denying independent substantiality to *vikāra*). Also remember the physiological thesis of 6.5.4: *annamayaṃ hi somya manaḥ* ("mind consists of food")—for *Chāndogya*, even *manas*, *prāṇa*, and *vāk* belong to subtle material *nāmarūpa*, NOT to the unconditioned *Ātman*!',
          primarySource: 'Chāndogya Upaniṣad 6.1.4–6, 6.3–6.6; Śaṃkara-bhāṣya (Gupta 2001; Radhakrishnan 1974, pp. 446–454)',
          recallAnchor: 'Clay/Gold/Iron → vācārambhaṇaṃ vikāro nāmadheyam → Trivṛtkaraṇa (Red=Tejas, White=Āpaḥ, Black=Annam) → subtle food = manas.',
        },
        {
          id: 'u1_c4',
          name: 'Tat Tvam Asi and the Nine Dṛṣṭāntas (Chāndogya 6.8–6.16): Sāmānādhikaraṇya and Sublation',
          tier: 'Expert',
          simpleBasicsHi:
            '**Tat Tvam Asi** (’That Thou Art’) इस Upaniṣad का वह मशहूर **mahāvākya** है जिसे Uddālaka नौ बार दोहराते हैं ताकि छात्र यह न सोचे कि भगवान या **Sat** कहीं दूर ऊपर बैठे हैं। नौ सुंदर उदाहरणों (**dṛṣṭāntas**) जैसे पानी में घुला नमक या सागर में मिली नदियाँ—इनके ज़रिए वे दिखाते हैं कि दिखने वाला यह पूरा जगत और आपके भीतर का असली **Self (Pratyagātman)** एक ही हैं।',
          simpleDeepHi:
            'Advaita के अनुसार, वाक्य **Tat Tvam Asi** में ’Tat’ (सर्वज्ञ सृष्टि-मूल) और ’Tvam’ (सीमित जीव) सीधे एक नहीं लग सकते, इसलिए **sāmānādhikaraṇya** और **jahad-ajahal-lakṣaṇā** का इस्तेमाल होता है। इससे दोनों के बाहरी **upādhis** (सीमित और असीमित गुण) हट जाते हैं और उनके भीतर की एक शुद्ध चेतना की एकता (**sublation** के ज़रिए) साफ दिखाई देती है।',
          layer1_whatIsIt:
            '*Tat Tvam Asi* ("That Thou Art"), repeated nine times across *Chāndogya Upaniṣad* 6.8.7–6.16.3, is the great Upaniṣadic *mahāvākya* declaring the ultimate non-difference between the cosmic ground of all existence (*Tat* = *Sat*) and the innermost self of the seeker (*Tvam* = Śvetaketu’s *Pratyagātman*). Uddālaka pairs this refrain with vivid empirical illustrations (*dṛṣṭāntas*) and methods of inward concentration to awaken direct self-realization.',
          layer2_whyItMattersAndAnalogy:
            'Even after hearing that *Sat* created everything, a student instinctively thinks: "That infinite *Sat* is up there, while I am down here—a finite, anxious individual." Uddālaka destroys this alienation using concrete metaphors: a tiny banyan seed seems empty when split, yet contains the invisible *aṇiman* (subtle essence) sustaining a massive tree (6.12); salt dissolved in water disappears from sight yet flavors every drop (6.13); and a blindfolded prisoner abandoned far from Gandhāra needs a compassionate teacher to untie the cloth and point homeward (6.14). Knowledge of *Tat Tvam Asi* is that unbinding.',
          layer3_deepMechanism:
            'Across **6.8–6.16**, Uddālaka builds a rigorous pedagogical ladder: **(1) Sleep & root-analysis (6.8):** In deep sleep (*svapiti*), the mind merges into its own source (*svam apīto bhavati*); every creature has *Sat* as root, abode, and resting place (*sanmūlāḥ... sadāyatanāḥ satpratiṣṭhāḥ*). **(2) Unity vs. unawakened return (6.9–6.10):** Like nectars blended into honey (*madhu*) or rivers flowing into the sea (*samudra*), beings merge into *Sat* in sleep/death without self-knowledge, hence return to their roles until awakened. **(3) Life, hidden essence, and pervasion (6.11–6.13):** The *jīva* sustains the tree (6.11); the invisible *aṇiman* sustains the banyan tree (6.12); dissolved salt pervades every sip of water (6.13). **(4) Guru, dying merger, and truth-ordeal (6.14–6.16):** Removing the Gandhāra traveler’s blindfold models *ācāryavān puruṣo veda* ("one who has a teacher knows," 6.14.2); death sequentially resolves speech→mind→breath→heat→Supreme Deity (6.15); the heated axe ordeal (*paraśuṃ taptam*, 6.16) proves truth protects while falsehood burns. **(5) Śaṃkara’s semantic method (Bhāṣya on 6.8.7):** In *Tat Tvam Asi*, *Tat* denotes *Sat* (cause of the cosmos) and *Tvam* denotes Śvetaketu. Because omniscient cosmic creator and sorrowful finite boy have incompatible attributes, Śaṃkara applies **sāmānādhikaraṇya** (co-referential predication, like "this is that Devadatta"): cancelling the limiting adjuncts (*upādhis*) of cosmic creatorhood and *saṃsāritva* (suffering agency) reveals their identical pure essence—non-dual *Sat/Ātman*.',
          layer4_dialecticalObjections:
            'The *Pūrvapakṣin* (a Mīmāṃsaka or dualist realist like Nyāya/later Viśiṣṭādvaita) raises two major objections: **(1) Grammatical impossibility:** If *Tat* means infinite omniscient Brahman and *Tvam* means ignorant suffering Śvetaketu, saying "That is Thou" is as absurd as saying "Fire is cold." **(2) Inaction (*karma*) vs. mere praise (*upāsanā*):** Mīmāṃsā contends *Tat Tvam Asi* cannot convey a bare factual identity; it must be either a metaphorical injunction to meditate on oneself *as* *Sat* (*sampad/adhyāsa-upāsanā*) or mere eulogy (*arthavāda*). In his *Chāndogya-bhāṣya* (6.8.7ff.), Śaṃkara replies: **(a)** Co-referentiality (*sāmānādhikaraṇya*) does not equate contradictory *upādhis*—it sublates (*apavāda*) the illusory *saṃsāritva* superimposed on the inner witness (*pratyagātman*), just as "This Devadatta is that Devadatta" discards past/present spatial-temporal qualifiers to identify the single person (a move later Advaita codifies as *bhāga-tyāga-lakṣaṇā* / *jahad-ajahal-lakṣaṇā*). **(b)** *Tat Tvam Asi* cannot be mere meditative make-believe (*upāsanā*), because ninefold solemn repetition culminating in "Śvetaketu knew it" (*tadd hāsya vijajñau*, 6.16.3) removes real grief, whereas imagined equivalence leaves bondage intact.',
          layer5_expertFrontierAndTrap:
            'Crucial scholarly precision for DU M.A. exams: **(1)** In the nine illustrations (6.9–6.16), distinguish the epistemic obstacle of 6.9–6.10 (bees/rivers merge into *Sat* *unconsciously* and thus still undergo rebirth) from 6.14 (the blindfolded Gandhāra traveler needs a *human teacher* + scriptural pointer to escape delusion, highlighting *śravaṇa-manana-nididhyāsana* / method of attaining Brahman). **(2)** Note the exact division of *lakṣaṇā*: while later manuals (*Vedāntasāra*) explicitly name *bhāga-tyāga-lakṣaṇā* (*jahad-ajahal-lakṣaṇā*) for *Tat Tvam Asi*, Śaṃkara’s own *Chāndogya-bhāṣya* emphasizes *sāmānādhikaraṇya* and the *negation of saṃsāritva* (*apavāda*), treating *bheda* itself as *vācārambhaṇa*. Exam trap: confusing *Tat Tvam Asi* as an *injunction to perform an act* (which Mīmāṃsā wants) or claiming *Chāndogya* 6.9 (honey) teaches *permanent personal immortality of distinct individual souls* (it teaches absorption without separate self-consciousness until right knowledge liberates).',
          primarySource: 'Chāndogya Upaniṣad 6.8–6.16; Śaṃkara-bhāṣya (Gupta 2001, Vol. 4; Radhakrishnan 1974, pp. 455–467)',
          recallAnchor: '9 Dṛṣṭāntas (Sleep, Honey, Rivers, Tree, Nyagrodha, Salt, Gandhāra, Death, Heated Axe) → Sāmānādhikaraṇya strips upādhis → Tat = Tvam.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_arg1',
          title: 'Uddālaka’s Refutation of Asadvāda (Priority of Sat)',
          proponent: 'Uddālaka Āruṇi (with Śaṃkara-bhāṣya)',
          sourceWork: 'Chāndogya Upaniṣad 6.2.1–2 & Śaṃkara-bhāṣya',
          premises: [
            'P1 (Existent Effects): The empirical cosmos currently exists as a structured realm of *Sat* (*idam sat*).',
            'P2 (Ex Nihilo Impossibility): Absolute non-being (*asat*) is devoid of all attributes, power, or causal efficacy, so Being cannot originate from Non-being (*katham asataḥ saj jāyeta?*).',
            'P3 (Exhaustive Disjunction): Prior to manifestation, the cosmos must be grounded either in *Asat* alone or in *Sat* alone.',
          ],
          bridgeRule:
            'By disjunctive elimination (Modus Tollendo Ponens) backed by the causal impossibility of *asat* generating *sat*, *Asadvāda* collapses.',
          conclusion:
            'Therefore, in the beginning this universe was *Sat* (Pure Being) alone, One only without a second (*sad eva somyedam agra āsīd ekam evādvitīyam*).',
          classicObjection:
            'The *Asatkāryavādin* (Nyāya-Vaiśeṣika) objects that a pot does not exist before the potter’s work (*prāgabhāva*), and even *Taittirīya Upaniṣad* 2.7 says *asad vā idam agra āsīt*; hence effects must arise from prior non-being.',
          counterReply:
            'Śaṃkara replies that prior to production, the pot already exists *as clay* (only its differentiated *nāmarūpa* is unmanifest); similarly, Vedic occurrences of *asat* denote unmanifested name-and-form (*avyākṛta-nāmarūpa*), never absolute void (*tuccha-asat*), because absolute non-existence cannot serve as a causal substrate.',
          simpleSummaryHi:
            'Uddālaka समझाते हैं कि आज दिखने वाली यह पूरी दुनिया असल में *Sat* (Pure Being) से बनी है, और बिल्कुल शून्य (*asat*) से कभी कोई चीज़ पैदा नहीं हो सकती। पहले दुनिया या तो सिर्फ *Asat* में थी या सिर्फ *Sat* में—चूंकि *Asat* में कोई ताकत या गुण नहीं होते, इसलिए शुरुआत में केवल *Sat* ही था (’ekam evādvitīyam’)। Nyāya-Vaiśeṣika का कहना है कि घड़ा बनने से पहले नहीं था (*prāgabhāva*), पर Śaṃkara जवाब देते हैं कि घड़ा पहले भी मिट्टी के रूप में मौजूद था—सिर्फ उसका नया नाम-रूप (*nāmarūpa*) बाद में सामने आया।',
        },
        {
          id: 'u1_arg2',
          title: 'Śaṃkara’s Vācārambhaṇa Argument Against Real Plurality (Vikāra)',
          proponent: 'Uddālaka Āruṇi & Ādi Śaṃkara',
          sourceWork: 'Chāndogya Upaniṣad 6.1.4–6 & Śaṃkara-bhāṣya',
          premises: [
            'P1 (Comprehensive Knowledge Claim): By knowing one lump of clay (*ekena mṛtpiṇḍena*), all clay modifications (*vikāras*) become known.',
            'P2 (Identity-Preserving Condition): One substance cannot make a *wholly distinct substance* known unless the modifications have no independent substantial reality apart from the material cause.',
            'P3 (Scriptural Formula): All modifications are merely verbal handles/names (*vācārambhaṇaṃ vikāro nāmadheyam*), whereas the underlying cause (clay, and ultimately *Sat*) alone is real (*satyam*).',
          ],
          bridgeRule:
            'If an effect possessed independent reality (*vastvantaratva*), knowing the cause would fail to yield complete knowledge of effects; since knowing the cause *does* yield it, effects are ontologically dependent appearances.',
          conclusion:
            'Therefore, finite plural entities (*vikāra* / *nāmarūpa*) possess no independent *svabhāva* apart from *Sat*, establishing non-dualism (*ekam evādvitīyam*) without real mutation (*pariṇāma*) of *Sat*.',
          classicObjection:
            'A real *pariṇāmavādin* (or Mīmāṃsaka) objects that pots perform functions (carrying water) that raw clay lumps cannot, proving *vikāras* have real causal efficacy and cannot be "mere words."',
          counterReply:
            'Śaṃkara replies that *vācārambhaṇa* does not deny empirical utility (*vyāvahārika* function) of pot-shapes, any more than a dream lion fails to frighten a dreamer; it denies *independent substantial reality* (*pāramārthika sattā*) apart from clay/*Sat*, because "potness" cannot be exhibited independently of clay.',
          simpleSummaryHi:
            'एक मिट्टी के ढेले (*ekena mṛtpiṇḍena*) को जान लेने से मिट्टी की बनी सारी चीज़ें समझ आ जाती हैं, और ऐसा तभी मुमकिन है जब घड़े जैसे बदलाव (*vikāra*) मिट्टी से अलग कोई स्वतंत्र चीज़ न हों। *Chāndogya* 6.1.4 कहता है कि ये सारे रूप सिर्फ बोलचाल के नाम (*vācārambhaṇa*) हैं, असली सच तो सिर्फ मूल कारण (*Sat*) है। अगर कोई कहे कि घड़ा पानी ला सकता है पर मिट्टी का ढेला नहीं, तो Śaṃkara समझाते हैं कि व्यवहार (*vyāvahārika*) में नाम-रूप का काम चलता है—जैसे सपने का शेर भी डराता है—पर परमार्थ में *Sat* के अलावा कोई अलग चीज़ नहीं बदलती।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Tad Ekam',
          transliteration: 'तद् एकम्',
          tradition: 'Ṛgveda (Nāsadīya-sūkta)',
          literalMeaning: 'That One (neuter singular)',
          technicalMeaning:
            'The pre-cosmic, non-dual, genderless ultimate principle in *Nāsadīya-sūkta* (10.129.2–3) that breathes without air (*ānīd avātam*) prior to *sat*, *asat*, and even the gods (*devāḥ*).',
          simpleMeaningHi:
            '*Nāsadīya-sūkta* (10.129) का वह आदिम, निर्गुण और अद्वैत तत्व जो *sat*, *asat* और देवताओं (*devāḥ*) से भी पहले बिना हवा के सांस लेता है (*ānīd avātam*)। इसका सीधा फर्क बाद में आने वाले देवताओं और बंटी हुई सृष्टि (*viśṛṣṭi*) से है।',
          contrastTerm: 'Devāḥ (posterior gods) / Viśṛṣṭi (differentiated creation)',
          sourceAnchor: 'Ṛgveda 10.129.2–3; Panikkar (1977, pp. 54–59)',
        },
        {
          term: 'Svadhā',
          transliteration: 'स्वधा',
          tradition: 'Vedic Cosmology',
          literalMeaning: 'Self-positing / intrinsic power or law',
          technicalMeaning:
            'The autonomous, self-inherent sustaining potency by which *Tad Ekam* breathes prior to any external air or cause (10.129.2), and the immanent power below contrasted with *prayati* (energy/offering) above (10.129.5).',
          simpleMeaningHi:
            '*Tad Ekam* की अपनी अंदरूनी, आत्मनिर्भर ताकत जिसके सहारे वह बिना किसी बाहरी हवा या सहारे के अस्तित्व में रहता है। यह किसी दूसरे पर निर्भर रहने (*paratantra*) के बिल्कुल उलट उसकी स्वतंत्र शक्ति को दिखाता है।',
          contrastTerm: 'Prayati (energy above) / Paratantra (other-dependence)',
          sourceAnchor: 'Ṛgveda 10.129.2, 10.129.5; Bręgiel-Pant (2021)',
        },
        {
          term: 'Sad-vidyā',
          transliteration: 'सद्विद्या',
          tradition: 'Upaniṣadic / Advaita Vedānta',
          literalMeaning: 'Lore or knowledge of Being (Sat)',
          technicalMeaning:
            'Uddālaka Āruṇi’s meditation-and-knowledge teaching in *Chāndogya Upaniṣad* Ch. 6 demonstrating that Pure Being (*Sat*), one without a second, is the sole material and efficient source of all things (*sanmūlāḥ*).',
          simpleMeaningHi:
            '*Chāndogya Upaniṣad* के छठे अध्याय में Uddālaka Āruṇi का वह उपदेश जो बताता है कि अकेला शुद्ध *Sat* ही इस पूरे जगत का मूल कारण है। यह शून्य से उत्पत्ति मानने वाले *Asadvāda* के सीधे खिलाफ है।',
          contrastTerm: 'Asadvāda (origination from non-being)',
          sourceAnchor: 'Chāndogya Upaniṣad 6.2.1–2; Śaṃkara-bhāṣya',
        },
        {
          term: 'Vācārambhaṇa',
          transliteration: 'वाचारम्भण',
          tradition: 'Chāndogya / Advaita Vedānta',
          literalMeaning: 'Originating in speech / a verbal handle',
          technicalMeaning:
            'Key ontological formula (Chāndogya 6.1.4) asserting that modifications (*vikāra*) like pots or ornaments are mere nominal distinctions grounded in speech (*nāmadheya*), lacking substantial reality independent of their cause (*Sat*).',
          simpleMeaningHi:
            '*Chāndogya* 6.1.4 का मशहूर सूत्र कि घड़े या गहने जैसे सारे बदलाव (*vikāra*) असल में केवल वाणी के दिए नाम (*nāmadheya*) हैं। असली टिकाऊ सच्चाई (*satyam*) उनके पीछे मौजूद मिट्टी या सोना यानी मूल कारण ही है।',
          contrastTerm: 'Satyam (the enduring substantial substrate)',
          sourceAnchor: 'Chāndogya Upaniṣad 6.1.4–6; Śaṃkara-bhāṣya',
        },
        {
          term: 'Trivṛtkaraṇa',
          transliteration: 'त्रिवृत्करण',
          tradition: 'Chāndogya Upaniṣad',
          literalMeaning: 'Making threefold / tripartition',
          technicalMeaning:
            'Cosmological process (Chāndogya 6.3–6.5) wherein *Sat* enters *tejas* (fire), *āpaḥ* (water), and *annam* (food/earth) as *jīva* and mixes all three in every empirical entity, leaving only the three root forms (*rūpas*) as distinct from sheer verbal objects.',
          simpleMeaningHi:
            '*Chāndogya* 6.3–6.5 की प्रक्रिया जिसमें *Sat* अग्नि (*tejas*), जल (*āpaḥ*) और अन्न/पृथ्वी (*annam*) में प्रवेश करके तीनों को आपस में मिलाता है, जिससे दुनिया की हर चीज़ इन तीनों से बनी दिखती है। इसे बाद के *Advaita* के पांच तत्वों वाले *Pañcīkaraṇa* से अलग समझना चाहिए।',
          contrastTerm: 'Pañcīkaraṇa (later five-element mixing in post-Śaṃkara Advaita)',
          sourceAnchor: 'Chāndogya Upaniṣad 6.3.3–6.4.7',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: PHILOSOPHY OF JAINISM
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Philosophy of Jainism',
      whatThisUnitCovers:
        'This unit explores Jaina non-absolutist realism (*Anekāntavāda*) as systematized in Malliṣeṇa’s *Syādvādamañjarī* (Chapters 21–30; A. B. Dhruva ed. & F. W. Thomas trans., pp. 129–165), the commentary on Hemacandra’s *Anyayogavyavacchedadvātriṃśikā*. It covers Jaina ontology of reality (*utpāda-vyaya-dhrauvya* across *dravya* and *paryāya*), the sevenfold conditional predication (*Syādvāda / Saptabhaṅgī*) with Malliṣeṇa’s defense against contradiction (*virodha*), *Nayavāda* vs. *Pramāṇa* (exposing rival *darśanas* as *ekāntavāda* / *nayābhāsa*), and the Jaina doctrine of the soul (*Jīva*) as *upayoga*, *pariṇāmi-nitya*, and coextensive with its body (*svadehaparimāṇa*).',
      simpleIntro:
        'Imagine six blindfolded people touching different parts of an elephant—one feels a leg like a pillar, another a trunk like a snake, and each insists the others are wrong. Jaina philosophy begins with that everyday insight: reality is far richer than any single viewpoint. Instead of claiming a person either never changes or changes completely, Jaina thinkers teach Anekāntavāda (the many-sidedness of reality). In this unit, we see how things both endure and change at once, how careful qualified statements (Syādvāda, ’in a certain respect’) prevent dogmatism, and how the living soul (Jīva) acts as an aware, dynamic center.',
      simpleIntroHi:
        'सोचिए छह आंखों पर पट्टी बंधे लोग एक हाथी को छू रहे हैं—कोई पैर पकड़कर उसे खंभा कहता है, कोई सूंड पकड़कर सांप, और हर कोई दूसरे को गलत मानता है। Jaina philosophy इसी रोजमर्रा की समझ से शुरू होती है कि reality किसी एक नज़रिए से बहुत बड़ी है। यह कहने के बजाय कि कोई चीज़ या तो कभी नहीं बदलती या पूरी तरह बदल जाती है, Jaina thinkers **Anekāntavāda** सिखाते हैं। इस unit में हम देखते हैं कि चीज़ें एक साथ टिकती और बदलती कैसे हैं, **Syādvāda** (’किसी एक नज़रिए से’) कट्टरता से कैसे बचाता है, और **Jīva** क्या है।',
      readingGuides: [
        {
          citation: 'Malliṣeṇa — Syādvādamañjarī (A. B. Dhruva Ed., 1933, Chs. 21–30)',
          simpleTakeaway:
            'Malliṣeṇa defends the Jaina idea that one-sided claims always miss part of the truth. Just as water feels cold next to boiling tea yet warm next to ice, real things hold many traits depending on the angle you take. In these chapters, he shows how seven careful ways of speaking capture that richness without contradiction.',
          deepInsight:
            'Composed as a commentary on Hemacandra’s Anyayogavyavacchedadvātriṃśikā, Chapters 21–30 articulate anekāntavāda as utpāda-vyaya-dhrauvya (simultaneous origination, cessation, and persistence of substance dravya and modes paryāya). Malliṣeṇa distinguishes valid partial perspectives (naya) from dogmatic absolutism (ekāntavāda / nayābhāsa) and formalizes sevenfold predication (saptabhaṅgī) via conditional syāt.',
          simpleTakeawayHi:
            'Malliṣeṇa इस Jaina विचार का बचाव करते हैं कि एकतरफा दावे हमेशा सच का कोई न कोई हिस्सा छोड़ देते हैं। जैसे वही पानी उबलती चाय के बाद ठंडा लगता है और बर्फ के बाद गर्म, वैसे ही असली चीज़ों में देखने के कोण के हिसाब से कई गुण होते हैं। इन chapters में वे दिखाते हैं कि सात सावधान तरीकों से बात कहने पर बिना किसी contradiction के पूरा सच पकड़ में आ सकता है।',
          deepInsightHi:
            'Hemacandra की **Anyayogavyavacchedadvātriṃśikā** पर लिखी इस commentary के Chapters 21–30 **anekāntavāda** को **utpāda-vyaya-dhrauvya** (एक साथ उत्पत्ति, नाश और स्थायित्व) के रूप में रखते हैं। Malliṣeṇa सही आंशिक दृष्टिकोण (**naya**) और कट्टर एकतरफापन (**ekāntavāda / nayābhāsa**) में फर्क करते हैं और **syāt** के ज़रिए **saptabhaṅgī** को व्यवस्थित करते हैं।',
        },
        {
          citation: 'F. W. Thomas (Trans., 1960) — The Flowers’ Spray of the Quodammodo Doctrine (pp. 129–165)',
          simpleTakeaway:
            'Thomas translates Malliṣeṇa’s ’Doctrine of In a Certain Way’ (quodammodo = syāt) into clear English. He helps you see that Jaina philosophy is not lazy relativism saying ’anything goes.’ Rather, it insists every claim is true under specific conditions—which is simply honest, disciplined thinking.',
          deepInsight:
            'Thomas’s annotated translation clarifies kathaṃcit / syāt as a modal-contextual operator rather than skeptical doubt (saṃśaya). These pages illuminate Jaina critiques of both Advaitin pure permanence (kūṭastha-nityatā) and Buddhist momentariness (kṣaṇikatva), defending the jīva as pariṇāmi-nitya (changing-yet-enduring), characterized by upayoga (consciousness) and co-extensive with its body (svadehaparimāṇa).',
          simpleTakeawayHi:
            'Thomas Malliṣeṇa के ’किसी खास तरीके से सच होने के सिद्धांत’ (**quodammodo = syāt**) का साफ English translation देते हैं। वे यह समझने में मदद करते हैं कि Jaina philosophy कोई आलसी relativism नहीं है जो कहे कि ’सब कुछ चलता है’। बल्कि यह मानती है कि हर दावा खास शर्तों में ही सच होता है—जो कि ईमानदार और अनुशासित सोच है।',
          deepInsightHi:
            'Thomas का annotated translation साफ करता है कि **kathaṃcit / syāt** कोई संदेह (**saṃśaya**) नहीं, बल्कि एक modal-contextual operator है। ये पन्ने Advaita के शुद्ध स्थायित्व (**kūṭastha-nityatā**) और Buddhist क्षणिकवाद (**kṣaṇikatva**) दोनों पर Jaina आलोचना दिखाते हैं, और **jīva** को **pariṇāmi-nitya** (बदलते हुए भी स्थायी), **upayoga** युक्त और **svadehaparimāṇa** साबित करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Anekāntavāda: Reality as Utpāda–Vyaya–Dhrauvya (Dravya and Paryāya)',
          tier: 'Basic',
          simpleBasicsHi:
            '**Anekāntavāda** का सीधा मतलब है कि कोई भी असली चीज़ एकतरफा नहीं होती, बल्कि उसमें अनगिनत गुण एक साथ होते हैं। जैसे सोने की अंगूठी को पिघलाकर हार बना दिया जाए, तो सोना (**dravya**) वही रहता है (**dhrauvya**), अंगूठी का रूप चला जाता है (**vyaya**) और हार का नया रूप आता है (**utpāda**)। यानि permanence और change दोनों एक ही सिक्के के दो पहलू हैं।',
          simpleDeepHi:
            'Umāsvāti के सूत्र *utpāda-vyaya-dhrauvya-yuktaṃ sat* के आधार पर Malliṣeṇa दिखाते हैं कि हर **vastu** में गुण (**guṇa**) और बदलते रूप (**paryāya**) एक साथ टिकते हैं। यह कोई ’कुछ भी सच है’ वाला relativism नहीं, बल्कि सख्त pluralistic realism है जहाँ हर चीज़ अपने **svacatuṣṭaya** (अपनी substance, place, time, form) से है और **paracatuṣṭaya** (दूसरों के गुणों) से नहीं है।',
          layer1_whatIsIt:
            '*Anekāntavāda* ("doctrine of non-one-sidedness / many-facetedness") is the Jaina ontological thesis that every real thing (*sat* / *vastu*) simultaneously possesses infinite attributes (*anantadharmātmaka*) uniting persistence (*dhrauvya*), origination (*utpāda*), and cessation (*vyaya*). Reality is neither frozen permanence alone (like Advaita’s *Sat*) nor pure perishing flux alone (like Buddhist *kṣaṇikatva*), but an enduring substance (*dravya*) constantly expressing itself through changing modes (*paryāya*).',
          layer2_whyItMattersAndAnalogy:
            'Consider a gold ring melted down and recast into a necklace. Is the gold permanent or impermanent? From the standpoint of the gold substance (*dravya*), it persists untouched (*dhrauvya*); from the standpoint of the ring-form, something ceased (*vyaya*); and from the standpoint of the necklace-form, something new originated (*utpāda*). Any philosophy that calls reality *only* permanent cannot explain why anything ever changes or acts; any philosophy that calls reality *only* momentary flux cannot explain recognition, memory, or moral karma. *Anekāntavāda* prevents both extremes by showing permanence and change are complementary faces of every concrete entity.',
          layer3_deepMechanism:
            'In *Syādvādamañjarī* (Ch. 21–30; citing Umāsvāti’s *Tattvārthasūtra* *utpāda-vyaya-dhrauvya-yuktaṃ sat*), Malliṣeṇa builds Jaina realism on three interlocking structures: **(1) Substance–Mode integration (*Dravya–Guṇa–Paryāya*):** A substance (*dravya*) is the substrate possessing qualities (*guṇas*, co-present attributes like consciousness in *jīva*) and sequential modifications (*paryāyas*, changing states like joy/pain or pot/sherd). Neither *dravya* without *paryāya* nor *paryāya* without *dravya* can exist independently (*ayutasiddha*-like inseparability in reality). **(2) Co-presence of opposites in distinct respects:** A single entity embodies existence (*astitva*) and non-existence (*nāstitva*), identity (*abheda*) and difference (*bheda*), universality (*sāmānya*) and particularity (*viśeṣa*). **(3) Fourfold specification (*Catuṣṭaya*):** Every concrete thing *is* with reference to its own substance (*svadravya*), own place (*svakṣetra*), own time (*svakāla*), and own intrinsic nature (*svabhāva* = *svacatuṣṭaya*), while it *is not* with reference to another thing’s substance (*paradravya*), place (*parakṣetra*), time (*parakāla*), and nature (*parabhāva* = *paracatuṣṭaya*).',
          layer4_dialecticalObjections:
            'Both essentialist monists (Advaita Vedānta) and flux theorists (Buddhism) attack *Anekāntavāda* as internally inconsistent: how can one and the same thing be both permanent (*nitya*) and impermanent (*anitya*), or existent and non-existent, without violating the Law of Non-Contradiction? Malliṣeṇa responds (*Syādvādamañjarī*, Ch. 21–30; Thomas pp. 129–165) by turning the charge back on his opponents: **pure one-sidedness (*ekāntavāda*) makes experience impossible.** If reality were purely unchanging *Sat* (Advaita), no bondage, liberation, speech, or teaching could ever occur; if reality were purely momentary *kṣaṇas* without abiding substrate (Buddhism), neither causal continuity nor karmic retribution could belong to any agent. Contradiction arises *only* if *nitya* and *anitya* are predicated in the exact same respect (*ekasmin aṃśe*), whereas Jainism predicates persistence of *dravya* and origination/cessation of *paryāya*.',
          layer5_expertFrontierAndTrap:
            'Avoid three common exam misconceptions: **(1)** *Anekāntavāda* is **NOT** philosophical relativism saying "truth is whatever you feel"; it is a **hard metaphysical realism** claiming that external objects *genuinely possess* manifold real properties (*vastudharma*), which partial statements imperfectly track. **(2)** Distinguish *Anekāntavāda* (the ontological theory of the manifold nature of *reality*) from *Syādvāda* (the linguistic/logical method of sevenfold conditional *predication*) and *Nayavāda* (the epistemological doctrine of partial *standpoints*). **(3)** Also remember why Jainism rejects pure *svalakṣaṇa* atomism AND pure *advaita*: both collapse *sāmānya-viśeṣa-ātmaka* reality into one extreme.',
          primarySource: 'Syādvādamañjarī of Malliṣeṇa, Ch. 21–30 (Dhruva 1933; Thomas 1960, pp. 129–165)',
          recallAnchor: 'Sat = utpāda + vyaya + dhrauvya | Gold ring→necklace | Svacatuṣṭaya (is) vs. Paracatuṣṭaya (is not) | Not relativism, pluralistic realism.',
        },
        {
          id: 'u2_c2',
          name: 'Syādvāda and Saptabhaṅgī: Sevenfold Conditional Predication (Kathaṃcit)',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Syādvāda** बात कहने का वह तरीका है जहाँ हर वाक्य की शुरुआत **syāt** शब्द से होती है—जिसका मतलब ’शायद’ नहीं, बल्कि ’किसी एक खास पहलू से’ (**kathaṃcit**) होता है। अगर कोई पूछे ’क्या घड़ा मौजूद है?’, तो बिना शर्त ’हाँ’ कहने का मतलब होगा कि घड़ा हर जगह और कपड़े के रूप में भी मौजूद है! इसलिए Jaina logic सात सटीक वाक्य (**Saptabhaṅgī**) बनाता है ताकि बात कभी अधूरी या गलत न हो।',
          simpleDeepHi:
            'Malliṣeṇa तीन मूल पदों—**asti** (है), **nāsti** (नहीं है) और **avaktavya** (एक साथ शब्दों में न कहा जा सकने वाला)—को मिलाकर **सात bhaṅgas** बनाते हैं। यहाँ तीसरे भंग (*syād asti nāsti ca*) में दोनों बातें क्रम से (**kramārpaṇa**) कही जाती हैं, जबकि चौथे (*syād avaktavya*) में दोनों को एक साथ (**sahārpaṇa**) पकड़ने की कोशिश होती है—जो दिखाता है कि हमारी भाषा reality की तुलना में सीमित है।',
          layer1_whatIsIt:
            '*Syādvāda* ("doctrine of conditional predication") is the Jaina logical-linguistic method of qualifying every factual judgment with the particle *syāt* ("in a certain respect / somehow / *kathaṃcit*," translated by F. W. Thomas as *quodammodo*). Its systematic formulation is **Saptabhaṅgī**—a complete matrix of seven logically non-redundant ways to predicate existence, non-existence, and inexpressibility of any *anekānta* object.',
          layer2_whyItMattersAndAnalogy:
            'Suppose someone asks flatly, "Does a clay pot exist?" If you shout "Yes, unconditionally!" you imply the pot exists even as cloth or water everywhere and always—which is false. If you shout "No, unconditionally!" you deny the pot right in front of you—which is also false. Ordinary language forces blunt binary answers onto nuanced reality. Qualifying claims with *syāt* functions like adding precise coordinates ("In respect of clay, here, now, as a pot: yes; in respect of gold or elsewhere: no"), transforming clumsy dogmas into exact truth.',
          layer3_deepMechanism:
            'In *Syādvādamañjarī* (Ch. 21–30), Malliṣeṇa derives the **seven bhaṅgas** from three primary predicates—**asti** (is), **nāsti** (is not), and **avaktavya** (inexpressible)—taken singly and in combination (2³ - 1 = 7): **(1) Syād asti:** In some respect (*svacatuṣṭaya*), the entity *is*. **(2) Syān nāsti:** In some respect (*paracatuṣṭaya*), it *is not*. **(3) Syād asti ca nāsti ca:** In some respect, it *is* and *is not* **successively (*kramārpaṇa*)**—affirming its own-nature first and negating other-nature next. **(4) Syād avaktavyaḥ:** In some respect, it is **inexpressible**—arising when one attempts to affirm existence and non-existence **simultaneously (*sahārpaṇa*)** in a single verbal utterance, because speech is linear and lacks a single word expressing both at once. **(5) Syād asti cāvaktavyaḥ:** In some respect, it *is* (own-nature) and is *inexpressible* (when own-nature and other-nature are jointly intended simultaneously). **(6) Syān nāsti cāvaktavyaḥ:** In some respect, it *is not* and is *inexpressible*. **(7) Syād asti ca nāsti cāvaktavyaḥ:** In some respect, it *is* and *is not* (successively) and is *inexpressible* (simultaneously).',
          layer4_dialecticalObjections:
            'Nyāya, Advaita, and Buddhist logicians press classical defects (*doṣas*) against *Saptabhaṅgī* (extensively answered by Malliṣeṇa in *Syādvādamañjarī*): **(a) Contradiction (*virodha*):** Affirming both *asti* and *nāsti* violates non-contradiction. *Reply:* Contradiction holds only if both are affirmed unconditionally in the *same* respect (*abhinna-rūpeṇa*); here *asti* rests on *svacatuṣṭaya* and *nāsti* on *paracatuṣṭaya*. **(b) Doubt/Indeterminacy (*saṃśaya*):** *Syāt* means "perhaps," destroying certainty. *Reply:* In Jaina grammar, *syāt* is an indeclinable (*nipāta/avyaya*) meaning *kathaṃcit* ("in a specific respect"), NOT the optative verb "might be"; each *bhaṅga* expresses **definite, certain truth** under its stated condition! **(c) Redundancy of Bhaṅga 4 (*avaktavya*) vs. Bhaṅga 3:** If *asti ca nāsti ca* already covers both, why add *avaktavya*? *Reply:* Bhaṅga 3 uses *kramārpaṇa* (successive focus), whereas Bhaṅga 4 reflects *sahārpaṇa* (simultaneous intention) where language fails (*avaktavya*), proving that reality exceeds single-stroke linguistic tags without becoming totally ineffable (*sarvathā avaktavya* would contradict *Saptabhaṅgī* itself!).',
          layer5_expertFrontierAndTrap:
            'Two lethal exam traps in *Saptabhaṅgī*: **(1)** Never translate *syāt* in Jaina philosophy as "maybe / perhaps / possibly" (*saṃśaya*)—this is the single worst misreading refuted explicitly by Malliṣeṇa; it means *anekāntadyotaka kathaṃcit* ("in a certain respect / conditionally"). **(2)** Never confuse **Bhaṅga 3** (*syād asti ca nāsti ca*) with **Bhaṅga 4** (*syād avaktavyaḥ*): both involve existence and non-existence, yet Bhaṅga 3 rests on **kramārpaṇa** (sequential presentation) while Bhaṅga 4 rests on **sahārpaṇa** (simultaneous presentation), and *avaktavya* does NOT mean "mystically unknowable"—it means *not expressible by a single simultaneous verbal predicate*, though fully knowable by *pramāṇa*!',
          primarySource: 'Syādvādamañjarī of Malliṣeṇa, Ch. 21–30 (Thomas 1960, pp. 129–165)',
          recallAnchor: 'Syāt = kathaṃcit (NOT "maybe") | 3 primitives (asti, nāsti, avaktavya) → 7 bhaṅgas | Bhaṅga 3 = kramārpaṇa, Bhaṅga 4 = sahārpaṇa.',
        },
        {
          id: 'u2_c3',
          name: 'Nayavāda vs. Pramāṇa and the Critique of Ekāntavāda (Nayābhāsa)',
          tier: 'Advanced',
          simpleBasicsHi:
            '**Nayavāda** में एक **naya** का मतलब है किसी चीज़ को एक सही कोण से देखना, बिना यह कहे कि बाकी कोण झूठे हैं। वहीं **pramāṇa** पूरी तस्वीर को एक साथ (**sakalādeśa**) देखता है, जबकि **naya** एक हिस्से (**vikalādeśa**) पर ध्यान देता है। दिक्कत तब होती है जब कोई अपने आंशिक सच में ’ONLY’ (केवल यही सच है) जोड़ दे—तब सही **sunaya** बिगड़कर **nayābhāsa** (ekāntavāda) बन जाता है।',
          simpleDeepHi:
            'Malliṣeṇa **nayas** को दो मुख्य धाराओं में बांटते हैं: **Dravyārthika-naya** (जो न बदलने वाले substance और unity पर जोर देता है, जैसे Advaita) और **Paryāyārthika-naya** (जो पल-पल के बदलाव पर जोर देता है, जैसे Buddhism)। इनके भीतर चार **Artha-nayas** और तीन **Śabda-nayas** आते हैं; इनमें से कोई भी तब गलत (**nayābhāsa**) हो जाता है जब वह दूसरे पहलुओं का निषेध कर दे।',
          layer1_whatIsIt:
            '*Nayavāda* is the Jaina epistemology of partial standpoints (*nayas*). Whereas **pramāṇa** (valid comprehensive cognition) grasps the whole multifaceted reality (*sakalādeśa*), a **naya** grasps one genuine aspect of that reality without denying its other aspects (*vikalādeśa*). When a partial standpoint falsely claims to be the *whole* truth and denies all rival facets, it degenerates into a pseudo-standpoint (**nayābhāsa** or *ekāntavāda*).',
          layer2_whyItMattersAndAnalogy:
            'Remember the classic parable of the blindfolded people touching an elephant: one feels the leg and insists "It is a pillar," another feels the ear and shouts "It is a winnowing fan." Their mistake is NOT that they lied about the leg or the ear—those observations were real! Their error was adding the silent word **"only"** ("It is *only* a pillar"). *Nayavāda* provides a diagnostic map showing how rival Indian schools (*Advaita*, *Nyāya*, *Buddhism*) each grasped a genuine thread of reality yet turned it into *ekānta* (*nayābhāsa*) by excluding the rest.',
          layer3_deepMechanism:
            'Malliṣeṇa structures *Nayavāda* in *Syādvādamañjarī* (Ch. 21–30) along two foundational axes and seven canonical *nayas*: **(1) Master Binary:** *Dravyārthika-naya* (substantival standpoint emphasizing permanence, unity, and universality) vs. *Paryāyārthika-naya* (modal standpoint emphasizing change, plurality, and particularity). **(2) Seven Nayas (descending from broadest to narrowest):** *(i) Naigama* (non-distinguished/teleological, considering general and particular loosely, e.g., carrying water by saying "I am cooking rice"); *(ii) Saṃgraha* (synthetic/collective, grouping things under universal Being); *(iii) Vyavahāra* (empirical/practical, subdividing genera into concrete usable species); *(iv) Ṛjusūtra* (straight-line, narrowing focus to the strictly present moment); *(v) Śabda* (verbal, tying tense/gender differences to slight semantic shifts); *(vi) Samabhirūḍha* (etymological, distinguishing synonyms by root derivation); *(vii) Evaṃbhūta* (strictly actualized, applying a word like *pācaka* "cook" only while the person is actively cooking). **(3) Criterion of validity:** Each *naya* is valid (*sunaya*) ONLY when harmonized with *Syādvāda*; each turns into *nayābhāsa* (*durnaya*) when absolutized (e.g., *Saṃgraha-nayābhāsa* yields Advaita pure-Being monism; *Ṛjusūtra-nayābhāsa* yields Buddhist *kṣaṇabhanga*).',
          layer4_dialecticalObjections:
            'A rival essentialist (or Mādhyamika) challenges *Nayavāda*: if every *naya* is merely partial, is the assertion "*Nayas* are partial" itself just another partial *naya* (making Jaina philosophy self-undermining), or is it an absolute *ekānta*? Malliṣeṇa’s solution is subtle (*Syādvādamañjarī*): **Anekāntavāda itself is multi-faceted (*anekāntātmaka*)!** Just as *pramāṇa* integrates all *nayas* (*sakalādeśa*) while *syādvāda* expresses them conditionally, *Anekāntavāda* is grasped via *pramāṇa* (which is *anekānta* when applied to reality in its completeness) and *ekāntas* are themselves valid *in their proper partial domain* (*kathaṃcit ekānta* = *naya*) while wrong only when claiming *sarvathā* exclusivity!',
          layer5_expertFrontierAndTrap:
            'Expert-level precision: **(1)** Distinguish *Artha-nayas* (the first four—*naigama, saṃgraha, vyavahāra, ṛjusūtra*—dealing with objects/things) from *Śabda-nayas* (the last three—*śabda, samabhirūḍha, evaṃbhūta*—dealing with words/usage). **(2)** Note the classic school mappings in Jaina doxography: Nyāya-Vaiśeṣika slips into *Naigama-nayābhāsa* (absolutizing separate universals/particulars), Advaita Vedānta into *Saṃgraha-nayābhāsa* (absolutizing bare *Sat*), Cārvāka into *Vyavahāra-nayābhāsa*, and Sautrāntika/Buddhist momentariness into *Ṛjusūtra-nayābhāsa*. **(3)** Exam trap: treating *naya* and *pramāṇa* as identical or claiming *nayābhāsa* means the *naya* has zero truth—actually it is a *genuine partial truth inflated into an exclusive dogma*.',
          primarySource: 'Syādvādamañjarī of Malliṣeṇa, Ch. 21–30 (Dhruva 1933; Thomas 1960, pp. 129–165)',
          recallAnchor: 'Pramāṇa = sakalādeśa (whole) | Naya = vikalādeśa (part) | 4 Artha-nayas + 3 Śabda-nayas | Adding "ONLY" turns sunaya into nayābhāsa.',
        },
        {
          id: 'u2_c4',
          name: 'The Jaina Theory of Jīva: Upayoga, Pariṇāmi-Nitya, and Svadehaparimāṇa',
          tier: 'Expert',
          simpleBasicsHi:
            'Jaina philosophy में पूरी दुनिया **Jīva** (चेतन आत्मा) और **Ajīva** (अचेतन तत्व जैसे **pudgala** यानी matter, space, time आदि) में बंटी है। यहाँ **Jīva** कोई पत्थर की तरह स्थिर चीज़ नहीं, बल्कि सक्रिय चेतना (**upayoga**) वाला कर्ता और भोक्ता (**kartā/bhoktā**) है। जैसे कमरे के हिसाब से दीपक की रोशनी फैलती या सिमटती है, वैसे ही **Jīva** अपने शरीर के आकार (**svadehaparimāṇa**) के बराबर फैलता है।',
          simpleDeepHi:
            'Malliṣeṇa **Jīva** की अवधारणा से तीन विरोधी मतों को काटते हैं: Cārvāka (जो चेतना को सिर्फ शरीर मानता है), Nyāya-Vaiśeṣika (जो **ātman** को **vibhu** यानी सर्वव्यापी मानता है और चेतना को उसका बाहरी गुण बताता है) और Advaita (जो आत्मा को पूरी तरह **kūṭastha** यानी न बदलने वाला कहता है)। इसके उलट Jaina **Jīva** बदलते हुए भी एक बना रहता है (**pariṇāmi-nitya**) और उसमें ज्ञान व दर्शन रूपी **upayoga** हमेशा रहते हैं।',
          layer1_whatIsIt:
            'In Jaina metaphysics, reality divides fundamentally into **Jīva** (conscious living souls) and **Ajīva** (non-conscious substances: *pudgala* matter, *dharma* medium of motion, *adharma* medium of rest, *ākāśa* space, and *kāla* time). *Jīva* is a real, plural, eternal-yet-modifiable (*pariṇāmi-nitya*) substance whose defining mark is **upayoga** (active conscious attention: knowledge *jñāna* and perception/intuition *darśana*), which acts as genuine agent (*kartā*) and experiencer (*bhoktā*) and expands or contracts to fit the body it occupies (*svadehaparimāṇa*).',
          layer2_whyItMattersAndAnalogy:
            'Look at the classic dilemma among Indian theories of self: Nyāya-Vaiśeṣika makes *ātman* all-pervading (*vibhu*) and intrinsically unconscious (consciousness happens only when *manas* touches it); Sāṃkhya makes *puruṣa* a passive witness who never really acts; Advaita makes *Ātman* one unchanging ocean; Buddhism dissolves the self into fleeting moments. Jainism asks: *If the soul is everywhere, how does it experience pain specifically in this body? If it never changes, how can it be bound by karma and later become liberated?* Think of a **lamp inside a small room versus a palace**: its light effortlessly fills whichever space encloses it without splitting or losing its essence (*pradīpa-vat*). That is how Jaina *jīva* adapts to any body while remaining an enduring conscious substance.',
          layer3_deepMechanism:
            'Malliṣeṇa’s account of *Jīva* (*Syādvādamañjarī*, Ch. 21–30) rests on four interlocking claims: **(1) Essential consciousness (*Upayoga-lakṣaṇa*):** Consciousness (*cetanā* / *upayoga*) is not an accidental quality acquired upon body-contact (contra Nyāya-Vaiśeṣika and Cārvāka); even a bound soul retains obscured *upayoga*, while liberation (*mokṣa*) frees infinite knowledge (*ananta-jñāna*), infinite perception (*ananta-darśana*), infinite bliss (*ananta-sukha*), and infinite energy (*ananta-vīrya*). **(2) Moral agency (*Kartṛtva–Bhoktṛtva*):** *Jīva* really performs intentions/acts, attracts subtle material *pudgala* particles (*āsrava* → *bandha*), halts influx (*saṃvara*), sheds karma (*nirjarā*), and attains *mokṣa*. **(3) Dynamic permanence (*Pariṇāmi-nitya*):** By *Anekāntavāda*, *Jīva* is permanent as *dravya* yet genuinely undergoes changing *paryāyas* (e.g., ignorance → omniscience, embodiment → liberation). **(4) Bodily coextension (*Svadehaparimāṇa*):** Having non-physical spatial points (*asaṃkhyeya-pradeśas*), the soul expands or contracts (*saṃkoca-vikāsa*) to pervade the body from an ant to an elephant, just as cloth stretches/folds or lamplight fills small/large chambers.',
          layer4_dialecticalObjections:
            'Rival schools—especially Advaita Vedānta, Nyāya, and Śaṃkara in *Brahmasūtra-bhāṣya* (also echoed in *Syādvādamañjarī* debates)—launch a sharp attack on **svadehaparimāṇa** (body-sized soul): **Anything having parts (*sāvayava*) and changing size (*vikārin*) must be composite and therefore impermanent/perishable (*anitya*) like a jar!** How can an ant-soul expand into an elephant-soul without gaining or losing substantial parts? Malliṣeṇa replies using *Anekāntavāda* and *pariṇāmi-nityatva*: **(a)** Expansion and contraction of *pradeśas* are **modal (*paryāya*) changes**, NOT addition or destruction of the soul’s *dravya* (just as a lump of wet clay flattens into a broad plate or rolls into a tight ball without altering its quantity of clay, or lamplight fills a small box or huge hall). **(b)** Rejecting Nyāya’s all-pervading (*vibhu*) soul, Malliṣeṇa notes that if every soul were infinite and everywhere, every soul would be entangled in every body and every object simultaneously, making individual bondage and localized sensation absurd.',
          layer5_expertFrontierAndTrap:
            'Crucial distinction in Jaina ontology of *Jīva*: **(1)** In the **final liberated state (*siddha*)**, the soul ceases physical *saṃsāra* and stays permanently in the size of its *last body* (or slightly contracted ~two-thirds, per Jaina *āgama*, without further change of *pudgala* body). **(2)** Unlike Cārvāka (*dehātmavāda*, where consciousness is a perishable byproduct of four physical elements), Jainism holds *jīva* is an **immaterial (*amūrta*) substance distinct from matter (*pudgala*)** even though it is coextensive with the body! Exam trap: confusing *svadehaparimāṇa* (Jaina immaterial soul coextensive with the body) with Cārvāka *bhūtacaitanyavāda* (identifying soul *with* the physical body), or calling Jaina *jīva* unchangingly static (*kūṭastha-nitya*) like Sāṃkhya *puruṣa* (it is *pariṇāmi-nitya*).',
          primarySource: 'Syādvādamañjarī of Malliṣeṇa, Ch. 21–30 (Dhruva 1933; Thomas 1960, pp. 129–165)',
          recallAnchor: 'Jīva = upayoga + kartā/bhoktā + pariṇāmi-nitya + svadehaparimāṇa (lamp analogy) ≠ Cārvāka materialism, ≠ Nyāya vibhu, ≠ Advaita static.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_arg1',
          title: 'Malliṣeṇa’s Defense of Syādvāda Against the Charge of Contradiction (Virodha-Nirāsa)',
          proponent: 'Malliṣeṇa Sūri',
          sourceWork: 'Syādvādamañjarī, Ch. 21–30 (Thomas 1960, pp. 129–165)',
          premises: [
            'P1 (Rule of Contradiction): Logical contradiction (*virodha*) occurs only when affirmation (*asti*) and negation (*nāsti*) are asserted of the *same entity, at the same time, in the exact same respect* (*ekasmin aṃśe*).',
            'P2 (Respect-Differentiation via Catuṣṭaya): In *Saptabhaṅgī*, *syād asti* predicates existence strictly in respect of an entity’s own substance, place, time, and nature (*svacatuṣṭaya*), while *syān nāsti* predicates non-existence strictly in respect of alien substance, place, time, and nature (*paracatuṣṭaya*).',
            'P3 (Simultaneous vs. Successive Modes): Where both respects are asserted successively (*kramārpaṇa*), we get Bhaṅga 3; where both are intended simultaneously (*sahārpaṇa*), language hits its linear limit, yielding Bhaṅga 4 (*avaktavya*) rather than contradiction.',
          ],
          bridgeRule:
            'Because *svacatuṣṭaya* and *paracatuṣṭaya* represent distinct logical respects (*prakāra-bheda*), the conditions required for genuine *virodha* are never met.',
          conclusion:
            'Therefore, *Syādvāda* and *Saptabhaṅgī* are completely free of self-contradiction (*avirodha*) and doubt (*asaṃśaya*), accurately mirroring an *anekānta* world.',
          classicObjection:
            'A Vedāntin or Naiyāyika objects that if *syād asti* and *syān nāsti* refer to different respects, they don’t say opposite things about the same subject at all; and if *syāt* means "perhaps," then Jaina philosophy reduces to universal doubt (*saṃśaya*).',
          counterReply:
            'Malliṣeṇa replies that *syāt* means *kathaṃcit* ("in a certain respect"), never "perhaps" (*saṃśaya*): a pot is *certainly* existent as clay-pot and *certainly* non-existent as cloth. Both predicates truly qualify the *one concrete entity* (not two disconnected worlds), because a concrete thing’s determinate identity *requires* both its own being and its exclusion of others.',
          simpleSummaryHi:
            'Malliṣeṇa बताते हैं कि विरोध (*virodha*) तभी होता है जब एक ही समय, एक ही जगह और एक ही पहलू से किसी चीज़ के बारे में ’है’ (*asti*) और ’नहीं है’ (*nāsti*) दोनों कहा जाए। *Saptabhaṅgī* में *syād asti* किसी चीज़ के अपने गुण-धर्म (*svacatuṣṭaya*) की बात करता है, और *syān nāsti* दूसरे गुणों (*paracatuṣṭaya*) की—जैसे घड़ा मिट्टी के रूप में है, पर कपड़े के रूप में नहीं। जब इन्हें बारी-बारी (*kramārpaṇa*) कहते हैं तो तीसरा *bhaṅga* बनता है और एक साथ (*sahārpaṇa*) बोलने पर शब्द कम पड़ जाते हैं (*avaktavya*)—इसलिए *syāt* का मतलब ’शायद’ (*saṃśaya*) नहीं बल्कि ’किसी खास पहलू से’ (*kathaṃcit*) होता है और इसमें कोई विरोधाभास नहीं है।',
        },
        {
          id: 'u2_arg2',
          title: 'Jaina Argument for Pariṇāmi-Nitya Jīva and Svadehaparimāṇa',
          proponent: 'Malliṣeṇa Sūri',
          sourceWork: 'Syādvādamañjarī, Ch. 21–30 (Thomas 1960, pp. 129–165)',
          premises: [
            'P1 (Conditions of Moral & Cognitive Life): Memory, karmic agency (*kartṛtva*), and experiential bondage/liberation require both an enduring subject (*dravya*) and genuine change of states (*paryāya*).',
            'P2 (Refutation of Extremes): An unchanging static soul (*kūṭastha-nitya* like Advaita/Sāṃkhya) cannot really become bound or freed, while a momentary stream (*kṣaṇika* like Buddhism) destroys identical moral responsibility; similarly, an all-pervading (*vibhu*) unconscious soul (Nyāya) cannot explain localized bodily experience.',
            'P3 (Modal Elasticity): Spatial contraction and expansion (*saṃkoca-vikāsa*) of the soul’s immaterial *pradeśas* represent changing modes (*paryāyas*) of an unchanging quantity of soul-substance (*dravya*), like lamplight filling different rooms.',
          ],
          bridgeRule:
            'Only a substance that is enduring in essence yet modifiable in states (*pariṇāmi-nitya*) and coextensive with its lived organism (*svadehaparimāṇa*) satisfies both epistemic experience and ethical accountability.',
          conclusion:
            'Therefore, the *Jīva* is an inherently conscious (*upayoga*), plural, *pariṇāmi-nitya*, and body-coextensive substance distinct from *Ajīva*.',
          classicObjection:
            'Advaita and Nyāya object that whatever increases or decreases in size (*sāvayava* and *vikārin*) must be composite and perishable (*anitya*), destroying immortality.',
          counterReply:
            'Jainism distinguishes *substantial division/destruction* from *modal rearrangement of pradeśas*: just as folded cloth covers a small area and unfolded cloth covers a wide table without losing a single thread of cloth, *jīva* adapts its *pradeśas* to different bodies without dividing or destroying its *dravya*.',
          simpleSummaryHi:
            'याददाश्त, कर्म का कर्ता होना (*kartṛtva*) और बंधन-मोक्ष जैसी बातें तभी समझ आती हैं जब आत्मा (*Jīva*) मूल रूप से टिकाऊ भी हो और उसके हालात बदलते भी रहें। Advaita या Sāṃkhya की बिल्कुल न बदलने वाली आत्मा (*kūṭastha-nitya*) न बंध सकती है न मुक्त हो सकती है, और बौद्धों की हर पल मिटने वाली धारा में कर्म का फल कौन भोगेगा? इसलिए जैन दर्शन *Jīva* को *pariṇāmi-nitya* (अंदर से टिकाऊ पर अवस्थाओं में बदलने वाला) और शरीर के बराबर फैलने-सिकुड़ने वाला (*svadehaparimāṇa*) मानता है—विरोधियों का कहना है कि आकार बदलने से आत्मा नाशवान हो जाएगी, पर जैसे मुड़ा या खुला कपड़ा बिना टूटे अलग जगह घेरता है, वैसे ही आत्मा के *pradeśas* केवल अवस्था (*paryāya*) बदलते हैं।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Anekāntavāda',
          transliteration: 'अनेकान्तवाद',
          tradition: 'Jainism',
          literalMeaning: 'Doctrine of non-one-sidedness / many-facetedness',
          technicalMeaning:
            'The Jaina ontological doctrine that every real entity (*vastu*) possesses infinite facets (*anantadharmātmaka*), integrating persisting substance (*dravya*) with origination and cessation (*utpāda-vyaya-dhrauvya*).',
          simpleMeaningHi:
            'जैन दर्शन का सिद्धांत कि हर असली चीज़ (*vastu*) में अनंत पहलू होते हैं, जिसमें टिकाऊ मूल तत्व (*dravya*) और बदलती अवस्थाएं (*utpāda-vyaya-dhrauvya*) साथ रहती हैं। यह किसी एक ही पक्ष को अंतिम मानने वाले *Ekāntavāda* का उलटा है।',
          contrastTerm: 'Ekāntavāda (one-sided absolutism)',
          sourceAnchor: 'Syādvādamañjarī, Ch. 21–30 (Thomas 1960, pp. 129–165)',
        },
        {
          term: 'Syādvāda',
          transliteration: 'स्याद्वाद',
          tradition: 'Jainism',
          literalMeaning: 'Doctrine of "in a certain respect" (quodammodo)',
          technicalMeaning:
            'The Jaina method of conditional predication qualifying every statement with *syāt* (*kathaṃcit*, "under a specific respect/condition"), avoiding false universalization without lapsing into skepticism.',
          simpleMeaningHi:
            'जैन तर्क की वह पद्धति जिसमें हर बात से पहले *syāt* (यानी *kathaṃcit*, किसी खास पहलू या शर्त के तहत) जोड़ा जाता है। इससे बिना संदेहवाद (*saṃśayavāda*) में गिरे, एकतरफा दावों (*sarvathā-vāda*) से बचकर सटीक सच कहा जाता है।',
          contrastTerm: 'Sarvathā-vāda (unconditional predication) / Saṃśayavāda (skepticism)',
          sourceAnchor: 'Syādvādamañjarī, Ch. 21–30',
        },
        {
          term: 'Saptabhaṅgī',
          transliteration: 'सप्तभङ्गी',
          tradition: 'Jainism',
          literalMeaning: 'Sevenfold division / predication',
          technicalMeaning:
            'The exhaustive logical matrix of seven valid conditional statements combining *asti*, *nāsti*, and *avaktavya* via successive (*kramārpaṇa*) and simultaneous (*sahārpaṇa*) perspectives.',
          simpleMeaningHi:
            'जैन दर्शन का सात वाक्यों वाला तार्किक ढांचा जो *asti*, *nāsti* और *avaktavya* को बारी-बारी (*kramārpaṇa*) और एक साथ (*sahārpaṇa*) रखकर किसी चीज़ के सभी सही पहलुओं को दिखाता है। इसकी तुलना Madhyamaka की चारों कोटियां नकारने वाली *Catuṣkoṭi* से की जाती है।',
          contrastTerm: 'Catuṣkoṭi (Madhyamaka fourfold negation)',
          sourceAnchor: 'Syādvādamañjarī, Ch. 21–30',
        },
        {
          term: 'Nayavāda',
          transliteration: 'नयवाद',
          tradition: 'Jainism',
          literalMeaning: 'Doctrine of partial standpoints',
          technicalMeaning:
            'The epistemic analysis of truth-claims into valid partial perspectives (*nayas*—broadly *dravyārthika* and *paryāyārthika*, seven in total) which become fallacious (*nayābhāsa*) only when claiming exclusive validity.',
          simpleMeaningHi:
            'किसी बड़ी सच्चाई को एक खास आंशिक नज़रिए (*naya*—मुख्य रूप से *dravyārthika* या *paryāyārthika*) से देखने का तरीका, जो तब तक सही रहता है जब तक वह पूरे ज्ञान (*pramāṇa*) को नकार कर एकतरफा जिद (*nayābhāsa*) न बन जाए।',
          contrastTerm: 'Pramāṇa (integral comprehension, sakalādeśa) / Nayābhāsa',
          sourceAnchor: 'Syādvādamañjarī, Ch. 21–30',
        },
        {
          term: 'Jīva (Upayoga)',
          transliteration: 'जीव (उपयोग)',
          tradition: 'Jainism',
          literalMeaning: 'Living conscious self (cognitive attentiveness)',
          technicalMeaning:
            'One of the two ultimate categories alongside *Ajīva*; a plural, *pariṇāmi-nitya*, body-coextensive (*svadehaparimāṇa*) immaterial substance whose intrinsic nature is *upayoga* (*jñāna* and *darśana*).',
          simpleMeaningHi:
            '*Ajīva* से अलग वह चेतन, अभौतिक और बहुसंख्यक तत्व जिसका असली स्वभाव ज्ञान और दर्शन (*upayoga*) है, जो अपने गुणों में बदलते हुए भी मूल रूप में बना रहता है (*pariṇāmi-nitya*) और शरीर के आकार में ढल जाता है (*svadehaparimāṇa*)।',
          contrastTerm: 'Ajīva (pudgala, dharma, adharma, ākāśa, kāla)',
          sourceAnchor: 'Syādvādamañjarī, Ch. 21–30',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: BUDDHIST PHILOSOPHY
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Buddhist Philosophy',
      whatThisUnitCovers:
        'This unit presents the anti-essentialist (*niḥsvabhāvavādin*) pinnacle of *Tattva Mīmāṃsā* through Nāgārjuna’s *Mūlamadhyamakakārikā* (*Madhyamakaśāstra*) Chapter 1 (*Pratyaya-parīkṣā*) and Candrakīrti’s monumental commentary *Prasannapadā* (P. L. Vaidya ed., 1960; Mervyn Sprung trans., *Lucid Exposition of the Middle Way*, pp. 32–75). Topics include *pratītyasamutpāda* characterized by the Eight Negations (*aṣṭa-niṣedha*), the *catuṣkoṭi* dismantling intrinsic causation (MMK 1.1), the critique of the four Ābhidharmika *pratyayas* (*hetu, ālambana, samanantara, adhipati*, MMK 1.2–1.14), the Two Truths (*saṃvṛti* and *paramārtha*), and Candrakīrti’s methodological defense of *prasaṅga* against Bhāviveka’s *svatantra* logic.',
      simpleIntro:
        'Think of a candle flame burning all night: is the flame at midnight the exact same flame you lit at dusk, or a totally new one? Neither answer feels quite right—each moment of flame depends on the previous moment, the wax, and the air. Buddhist philosopher Nāgārjuna pushes this insight to its daring limit. Nothing in the universe has a solid, standalone core (svabhāva); everything arises only in dependence on other things (Pratītyasamutpāda). In this unit, we watch Nāgārjuna dismantle four common theories of causation to reveal emptiness (śūnyatā)—not blank nothingness, but complete interdependence.',
      simpleIntroHi:
        'रात भर जलती हुई मोमबत्ती की लौ के बारे में सोचिए: क्या आधी रात की लौ बिल्कुल वही है जो शाम को जली थी, या कोई बिल्कुल नई लौ है? कोई भी एक जवाब सही नहीं लगता—हर पल की लौ पिछले पल, मोम और हवा पर निर्भर होकर ही बनती है। Buddhist philosopher **Nāgārjuna** इसी समझ को सबसे आगे ले जाते हैं। दुनिया में किसी भी चीज़ का अपना अकेला, स्वतंत्र **svabhāva** नहीं होता; सब कुछ दूसरों के सहारे पैदा होता है (**Pratītyasamutpāda**)—और इसी interdependence को वे **śūnyatā** कहते हैं।',
      readingGuides: [
        {
          citation: 'Nāgārjuna & Candrakīrti — Madhyamakaśāstra with Prasannapadā (Ch. 1, Vaidya Ed., 1960)',
          simpleTakeaway:
            'In his famous opening chapter, Nāgārjuna examines how a cause makes an effect—say, how a seed becomes a sprout. Does the sprout come from itself, from something completely different, from both, or from pure luck? Showing that every option breaks down under questioning, he concludes nothing has a standalone essence; things exist only through mutual dependence.',
          deepInsight:
            'Mūlamadhyamakakārikā Chapter 1 deploys the catuṣkoṭi (tetralemma: neither self-caused, other-caused, both, nor uncaused) and eight negations (aṣṭa-niṣedha) to refute intrinsic nature (niḥsvabhāvavāda) across the four Abhidharma conditions (hetu, ālambana, samanantara, adhipati). Candrakīrti’s Prasannapadā defends Prāsaṅgika reductio against Bhāviveka’s Svātantrika syllogisms, grounding the two truths (satya-dvaya).',
          simpleTakeawayHi:
            'अपने मशहूर पहले chapter में **Nāgārjuna** जांचते हैं कि कारण से फल—जैसे बीज से अंकुर—कैसे बनता है। क्या अंकुर खुद अपने आप से बनता है, किसी बिल्कुल अलग चीज़ से, दोनों से, या बिना किसी कारण के? यह दिखाकर कि चारों विकल्प तर्क की कसौटी पर टूट जाते हैं, वे साबित करते हैं कि किसी चीज़ का अपना standalone essence नहीं है; सब आपसी निर्भरता से चलते हैं।',
          deepInsightHi:
            '**Mūlamadhyamakakārikā** Chapter 1 चार Abhidharma conditions (**hetu, ālambana, samanantara, adhipati**) में intrinsic nature (**niḥsvabhāvavāda**) को खारिज करने के लिए **catuṣkoṭi** और आठ निषेधों (**aṣṭa-niṣedha**) का इस्तेमाल करता है। Candrakīrti की **Prasannapadā** Bhāviveka के **Svātantrika** syllogisms के खिलाफ **Prāsaṅgika** reductio का बचाव करती है और **satya-dvaya** (two truths) की नींव रखती है।',
        },
        {
          citation: 'Mervyn Sprung (Trans.) — Lucid Exposition of the Middle Way (pp. 32–75)',
          simpleTakeaway:
            'Sprung translates Candrakīrti’s ’Clear Words’ (Prasannapadā) so you can follow Nāgārjuna’s rapid-fire arguments step by step. You discover why ’emptiness’ does not mean the world vanishes into thin air; it means nothing stands frozen on its own, which is precisely why change, growth, and everyday speech are possible.',
          deepInsight:
            'Sprung’s rendering clarifies the meta-philosophical clash between prasaṅga (deconstructive consequence exposing an opponent’s contradiction without asserting a counter-thesis) and svatantra (autonomous inference). It shows how śūnyatā acts as a therapeutic solvent of conceptual reification (prapañca), establishing that pratītyasamutpāda and śūnyatā are co-extensive within conventional truth (saṃvṛti-satya).',
          simpleTakeawayHi:
            'Sprung Candrakīrti की ’Clear Words’ (**Prasannapadā**) का English translation देते हैं ताकि आप **Nāgārjuna** के तेज़ तर्कों को step by step पकड़ सकें। यहाँ आपको समझ आता है कि ’emptiness’ (**śūnyatā**) का मतलब दुनिया का गायब हो जाना नहीं है; इसका मतलब है कि कुछ भी पत्थर की तरह जड़ और अलग-थलग नहीं है, और इसी वजह से बदलाव, विकास और बातचीत मुमकिन हैं।',
          deepInsightHi:
            'Sprung का translation **prasaṅga** (बिना अपना अलग thesis रखे प्रतिद्वंद्वी के तर्क में खुद विरोधाभास दिखाना) और **svatantra** (स्वतंत्र अनुमान) के बीच के meta-philosophical टकराव को साफ करता है। यह दिखाता है कि **śūnyatā** वैचारिक जकड़न (**prapañca**) को घोलने की दवा की तरह काम करती है, जिससे **pratītyasamutpāda** और **śūnyatā** **saṃvṛti-satya** में एक ही साबित होते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Pratītyasamutpāda and the Eight Negations (Aṣṭa-niṣedha): Emptiness as Niḥsvabhāvavāda',
          tier: 'Basic',
          simpleBasicsHi:
            'Madhyamaka में **Pratītyasamutpāda** (dependent origination) का मतलब सिर्फ एक चीज़ का दूसरी को धक्का देना नहीं है, बल्कि यह कि जो भी चीज़ शर्तों पर निर्भर है, उसका अपना कोई स्वतंत्र core (**svabhāva**) नहीं होता—यही **niḥsvabhāvavāda** या **śūnyatā** है। जैसे पहाड़ की गूंज (echo) आवाज़, चट्टान और हवा के बिना अकेली कोई ’चीज़’ नहीं है, फिर भी हम उसे साफ सुनते हैं।',
          simpleDeepHi:
            '**Prasannapadā** के शुरू में Candrakīrti बताते हैं कि **Aṣṭa-niṣedha** (उत्पत्ति, नाश, शाश्वत, उच्छेद, एकता, अनेकता, आना, जाना का निषेध) सीधे **pratītyasamutpāda** से निकलता है और **Middle Way (madhyamā pratipad)** बनाता है। अगर चीज़ों में पक्का **svabhāva** होता, तो वे कभी बदल ही नहीं पातीं—इसलिए असली **śūnyatā** **śāśvatavāda** (eternalism) और **ucchedavāda** (nihilism) दोनों अतियों को काटती है।',
          layer1_whatIsIt:
            'In Madhyamaka philosophy, **pratītyasamutpāda** (dependent origination) does NOT mean a chain of essence-bearing entities pushing each other like billiard balls; it means that *whatever arises in dependence on conditions lacks intrinsic, independent self-nature (niḥsvabhāva / śūnya)*. At the opening of the *Mūlamadhyamakakārikā* (*Prasannapadā* Ch. 1), Nāgārjuna salutes the Buddha for teaching dependent origination as the pacification of conceptual proliferation (*prapañcopaśama*) marked by **Eight Negations (*aṣṭa-niṣedha*)**: no cessation (*anirodha*), no arising (*anutpāda*), no annihilation (*anuccheda*), no permanence (*aśāśvata*), no unity (*anekārtha*), no plurality (*anānārtha*), no coming (*anāgama*), and no going (*anirgama*).',
          layer2_whyItMattersAndAnalogy:
            'Suppose you ask whether the "echo" inside a canyon has its own hidden substance independent of your shout, the canyon walls, and the air. If you stripped away the shout, air, and rock, no standalone "echo-thing" remains—yet you genuinely hear an echo! People think "empty" (*śūnya*) means "dead nothingness" (like an empty cup with zero water). Nāgārjuna uses "empty" in the exact opposite sense: **empty of standalone essence (*svabhāva*)**, which is the *only reason* anything can change, speak, or respond conditionally! If things were solid, self-caused essences (*svabhāva*), nothing could ever move or grow.',
          layer3_deepMechanism:
            'In the opening pages of *Prasannapadā* Ch. 1 (Sprung pp. 32–44), Candrakīrti unpacks why the Eight Negations follow strictly from *pratītyasamutpāda* as the **Middle Way (*madhyamā pratipad*)**: **(1) Refuting eternalism (*śāśvatavāda*) and annihilationism (*ucchedavāda*):** If a thing possessed *svabhāva* (defined later in MMK 15.2 and explicitly used here as uncreated, independent self-existence: *akṛtrimaḥ nirapekṣaḥ*), it could never arise (*anutpāda*) or cease (*anirodha*); conversely, because dependent things arise only conventionally, they are neither eternal (*aśāśvata*) nor destroyed from an eternal essence (*anuccheda*). **(2) Refuting monism and pluralism:** Neither pure singular identity (*anekārtha*—contra Upaniṣadic/Advaita monism) nor sheer discrete multiplicity (*anānārtha*—contra Ābhidharmika/Vaiśeṣika atomism) survives mutual dependence. **(3) Refuting movement of essences:** Nothing comes from elsewhere (*anāgama*) or departs intact (*anirgama*). **(4) Purpose (*prayojana*):** Realizing *niḥsvabhāvatā* stills *prapañca* (conceptual reification and linguistic clinging), yielding peace (*śivam*).',
          layer4_dialecticalObjections:
            'Essentialist opponents (*svabhāvavādins*—both Hindu realists like Nyāya and Buddhist Ābhidharmikas) protest: **"If everything is empty of *svabhāva*, you destroy the Four Noble Truths, karma, bondage, and everyday causality—Madhyamaka is just disguised nihilism (*nāstikatva / ucchedavāda*)!"** Nāgārjuna and Candrakīrti reverse the charge completely (*Prasannapadā* Ch. 1; cf. MMK 24): **It is *svabhāva* that destroys causality!** If things had fixed, independent, uncreated *svabhāva*, they could neither arise from conditions nor cease, freezing the cosmos into permanent paralysis. Precisely because phenomena lack *svabhāva* (*śūnya*), dependent origination (*pratītyasamutpāda*) works cleanly at the conventional level (*saṃvṛti*).',
          layer5_expertFrontierAndTrap:
            'Three razor-sharp distinctions for DSC 1 exams: **(1)** Distinguish **earlier Buddhist dependent origination (*pratītyasamutpāda*)** (Ābhidharmikas accepted *dharmas* as *dravyasat* possessing *svalakṣaṇa/svabhāva*, while conditioning their *compounds*) from **Nāgārjuna’s radicalization** (even the ultimate elementary *dharmas* are *niḥsvabhāva*—*dharma-nairātmya* alongside *pudgala-nairātmya*!). **(2)** Never mistake *anutpāda* ("non-origination") in the Eight Negations for "nothing ever appears conventionally"—it means **no origination of things endowed with intrinsic essence (*svabhāvataḥ anutpāda*)**. **(3)** Never treat *śūnyatā* as an alternative cosmic Absolute standing behind appearances like Brahman; Candrakīrti warns that reifying emptiness into a substantial entity is an incurable disease.',
          primarySource: 'Mūlamadhyamakakārikā Maṅgalācaraṇa & Prasannapadā Ch. 1 (Vaidya 1960; Sprung 1979, pp. 32–44)',
          recallAnchor: 'Pratītyasamutpāda = Niḥsvabhāvatā = Śūnyatā | 8 Negations block eternalism, nihilism, monism, pluralism | Svabhāva freezes change.',
        },
        {
          id: 'u3_c2',
          name: 'The Catuṣkoṭi of Causation (MMK 1.1): Na Svato Nāpi Parataḥ',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**MMK 1.1** में Nāgārjuna अपना मशहूर चार-कोनों वाला निषेध (**Catuṣkoṭi**) रखते हैं: कोई भी चीज़ न तो खुद अपने आप से (**na svataḥ**) पैदा होती है, न किसी बिल्कुल अलग चीज़ से (**nāpi parataḥ**), न दोनों से (**na dvābhyām**), और न बिना कारण के (**nāpy ahetutaḥ**)। सोचिए, अगर मेज पहले से ही लकड़ी में पूरी बनी बैठी थी, तो बढ़ई की मेहनत बेकार है—और अगर बिल्कुल अलग थी, तो किसी भी चीज़ से कुछ भी बन जाना चाहिए!',
          simpleDeepHi:
            'Candrakīrti इन चारों **koṭis** को चार ऐतिहासिक विचारधाराओं पर लागू करते हैं: **na svataḥ** Sāṃkhya के **satkāryavāda** को काटता है (पहले से मौजूद चीज़ का दोबारा बनना बेकार है), **nāpi parataḥ** Nyāya और Abhidharma को काटता है (अगर कारण और फल में अपना अलग **svabhāva** हो तो उनमें कोई रिश्ता ही नहीं बनेगा)। इसी तरह दोनों का जोड़ और Cārvāka जैसी अकारण उत्पत्ति भी तर्क से गिर जाते हैं।',
          layer1_whatIsIt:
            '*Mūlamadhyamakakārikā* 1.1 states Nāgārjuna’s famous four-cornered negation (**catuṣkoṭi**) of essentialist origination: *"Not from self (*na svataḥ*), not from other (*nāpi parataḥ*), not from both (*na dvābhyām*), nor without a cause (*nāpy ahetutaḥ*)—do any entities (*bhāvāḥ*) ever arise anywhere."* Every logically conceivable model of *svabhāva*-bearing production collapses under scrutiny.',
          layer2_whyItMattersAndAnalogy:
            'Imagine claiming a wooden table "produced itself." Either the table was *already* there before carpentry (in which case hammering nails did nothing!), or it wasn’t there yet (in which case it wasn’t a "self" capable of producing anything!). Now imagine claiming the table came from something "wholly other." If raw unrelatedness is enough to produce a table, why doesn’t a table sprout out of snow, water, or a pebble—since all of them are equally "other" from the table? By knocking out all four corners of production (*self, other, both, uncaused*), Nāgārjuna exposes that "real intrinsic origination" (*utpāda*) is an incoherent conceptual myth.',
          layer3_deepMechanism:
            'In *Prasannapadā* on MMK 1.1 (Sprung pp. 44–58), Candrakīrti systematically refutes four historical schools mapped to the four *koṭis*: **(1) *Na svataḥ* (Refuting Sāṃkhya *satkāryavāda*):** If the effect already exists in its cause (*svātman*), re-arising is pointless (*vyartha*); moreover, if existent things arise again, there is infinite regress (*anavasthā*), and cause and effect become indistinguishable. **(2) *Nāpi parataḥ* (Refuting Ābhidharmika, Nyāya-Vaiśeṣika *asatkāryavāda*):** If cause and effect are intrinsically distinct entities (*parabhāva* / *anya*), then "otherness" holds equally between a seed and darkness as between a seed and a sprout—so *everything could arise from anything* (*sarvaṃ sarvataḥ sambhavet*)! **(3) *Na dvābhyām* (Refuting Jaina / dualist hybrid models):** Combining two flawed theses (pot arising partly from clay-identity and partly from potter-otherness) merely doubles the absurdities of *svataḥ* and *parataḥ* without curing either. **(4) *Nāpy ahetutaḥ* (Refuting Cārvāka / natural-chance *svabhāvavāda*):** If things arose without causes, everything would arise everywhere at all times, crows could produce peacocks, and purposeful effort (*ārambha*) would be meaningless.',
          layer4_dialecticalObjections:
            'A Naiyāyika or Sarvāstivādin objects: **"Wait—everyone observes sprouts coming from seeds, not from pebbles! Your refutation of *parataḥ* ignores empirical regularity (*pratiniyama*)!"** Candrakīrti replies: *Empirical regularity holds perfectly well at the level of dependent conventionality (saṃvṛti), where neither seed nor sprout has fixed svabhāva!* It is ONLY the *essentialist* claim that seed and sprout are two **intrinsically independent essences (*svabhāva–parabhāva*)** linked by an essential production-relation that collapses: two truly unrelated essences cannot cross the chasm between them, whereas *empty* (interdependent) seeds and sprouts smoothly co-arise conventionally.',
          layer5_expertFrontierAndTrap:
            'Notice carefully how the **Buddhapālita vs. Bhāviveka vs. Candrakīrti controversy** erupts *specifically on MMK 1.1* inside *Prasannapadā* Ch. 1 (Sprung pp. 44–56)! Buddhapālita glossed *na svataḥ* by simply showing the absurd consequences (*prasaṅga*) of Sāṃkhya’s own premise ("pointless + infinite regress"). Bhāviveka (*Prajñāpradīpa*) criticized Buddhapālita, demanding formal autonomous syllogisms (*svatantra-anumāna*) with an explicit reason (*hetu*) and example (*dṛṣṭānta*), arguing that otherwise negating "from self" implies affirming "from other" by bare negation (*paryudāsa*). Candrakīrti fiercely defends Buddhapālita, invoking **prasajya-pratiṣedha** (pure non-implicative negation): negating "not from self" does NOT affirm "from other"—it simply dissolves the opponent’s view without committing the Mādhyamika to any *svabhāva*-laden thesis (*pratijñā*)!',
          primarySource: 'MMK 1.1 & Prasannapadā Ch. 1 (Vaidya 1960; Sprung 1979, pp. 44–58)',
          recallAnchor: 'MMK 1.1 Catuṣkoṭi: Svataḥ (Sāṃkhya) / Parataḥ (Nyāya/Abhidharma) / Dvābhyām (Hybrid) / Ahetutaḥ (Acausalism) — plus Buddhapālita vs. Bhāviveka on prasajya-pratiṣedha.',
        },
        {
          id: 'u3_c3',
          name: 'Critique of the Four Pratyayas (MMK 1.2–1.14): Hetu, Ālambana, Samanantara, Adhipati',
          tier: 'Advanced',
          simpleBasicsHi:
            'सामान्य उत्पत्ति के सिद्धांतों को नकारने के बाद, **MMK 1.2–1.14** में Nāgārjuna Buddhist Abhidharma की खास चार शर्तों (**catvāraḥ pratyayāḥ**: **hetu**, **ālambana**, **samanantara**, **adhipati**) की बारीकी से जांच करते हैं। एक ईमानदार ऑडिटर की तरह वे पूछते हैं कि इन चार शर्तों में ’फल’ (**phala**) कहाँ छिपा है? न वह इन शर्तों के अंदर पहले से है, और न बाहर से जादू की तरह टपक सकता है।',
          simpleDeepHi:
            'MMK 1.3 दिखाता है कि अगर खुद का **svabhāva** नहीं है, तो दूसरे का **parabhāva** भी नहीं हो सकता। आगे 1.6 साबित करता है कि न तो पहले से मौजूद (**sat**) चीज़ को शर्तों की ज़रूरत है, और न गैर-मौजूद (**asat**) चीज़ कोई शर्त ले सकती है; और 1.11–14 दिखाते हैं कि चूंकि फल न शर्तों में है न उनके बाहर, इसलिए वे शर्तें कोई real **pratyayas** नहीं बन पातीं।',
          layer1_whatIsIt:
            'After dismissing general models of origination in MMK 1.1, Nāgārjuna turns in **MMK 1.2–1.14** to the technical causal taxonomy of Buddhist Abhidharma: the **Four Conditions (*catvāraḥ pratyayāḥ*)**—root/primary cause (*hetu*), objective support (*ālambana*), immediately preceding condition (*samanantara*), and dominant/governing condition (*adhipati*). Nāgārjuna demonstrates that not a single one of these four can generate an essence-bearing effect (*phala*).',
          layer2_whyItMattersAndAnalogy:
            'After losing the broad metaphysical fight, an Ābhidharmika retreats: "Forget big Hindu substances like Brahman or Prakṛti! Let us explain causation rigorously with four micro-conditions (*pratyayas*)." Nāgārjuna inspects that toolbox piece by piece like an auditor examining four locked safes: *Where is the effect before those conditions operate?* If it is already in the conditions, the conditions have no work to do; if it is not in the conditions, then conditions hold no more of the effect than *non-conditions* (a pebble holds no sprout just as a seed holds no sprout inside its intrinsic essence)!',
          layer3_deepMechanism:
            'Follow the exact progression of **MMK 1.2–1.14** in *Prasannapadā* (Sprung pp. 58–75): **(1) Enumeration (1.2):** The four *pratyayas* are *hetu, ālambana, samanantara, adhipati*; there is no fifth. **(2) Interdependence of *svabhāva* and *parabhāva* (1.3):** *Na hi svabhāvo bhāvānāṃ pratyayādiṣu vidyate | avidyamāne svabhāve parabhāvo na vidyate*—no entity has *svabhāva* in conditions, and without *svabhāva*, *parabhāva* (other-essence) is impossible too! **(3) Critique of *kriyā* and timing (1.4–1.6):** Causal activity (*kriyā*) cannot have conditions (infinite regress) or lack them (acausal); conditions aren’t even "conditions" until the effect arises (1.5); and neither an existent (*sat*—already present!) nor a non-existent (*asat*—nothing to receive help!) entity can take a condition (1.6). **(4) Dismantling each *pratyaya* (1.7–1.10):** *Hetu* (1.7) cannot produce an existent, non-existent, or both; *ālambana* (1.8) cannot support an already-existent consciousness or a non-existent one; *samanantara* (1.9) fails because cessation (*nirodha*) does not obtain if nothing genuinely arose—and a ceased state cannot act; *adhipati* (1.10) ("this existing, that arises") cannot bind things devoid of *svabhāva*. **(5) Summary on the effect (1.11–1.14):** The effect (*phala*) exists neither in conditions individually nor collectively, so conditions are indistinguishable from non-conditions (*apratyayāḥ*).',
          layer4_dialecticalObjections:
            'An Ābhidharmika defends *hetu-pratyaya* and *adhipati-pratyaya* by appealing to the Buddha’s own canonical formula of *pratītyasamutpāda*: *"This existing, that arises" (asmin satīdaṃ bhavati)*—didn’t the Buddha himself teach the four *pratyayas* and *kriyā* (causal action)? In *Prasannapadā* on MMK 1.3 and 1.10, Candrakīrti replies: **The Buddha taught *asmin satīdaṃ bhavati* solely to indicate conventional interdependence (*idampratyayatā*), NOT to affirm intrinsic essence (*svabhāva*) in conditions or effects!** If the four *pratyayas* really possessed *svabhāva*, then MMK 1.3 proves *parabhāva* ("other-nature") could not mediate between them: an independent *svabhāva* is inherently self-contained (*nirapekṣa*), so calling it a "condition for another" is a contradiction in terms.',
          layer5_expertFrontierAndTrap:
            'Look closely at **MMK 1.3** (*avidyamāne svabhāve parabhāvo na vidyate*) and **MMK 1.6** (*naivāsato naiva sataḥ pratyayo ’rthasya yujyate*): **(1)** In Buddhist scholasticism, *hetu-pratyaya* specifically means an *intrinsic generating cause* (distinct from *svabhāva* when viewed as *parabhāva*), whereas *adhipati-pratyaya* is the overarching formula "this being present, that occurs." **(2)** Crucial exam trap: students confuse **MMK 1.3** as saying "things have no *svabhāva*, therefore they have *parabhāva* (dependent nature)." Wrong! MMK 1.3 explicitly **denies *parabhāva* too**: *parabhāva* simply means "another thing’s *svabhāva*." Since *no* entity has *svabhāva*, *parabhāva* collapses right along with *svabhāva*!',
          primarySource: 'MMK 1.2–1.14 & Prasannapadā Ch. 1 (Vaidya 1960; Sprung 1979, pp. 58–75)',
          recallAnchor: '4 Pratyayas (Hetu, Ālambana, Samanantara, Adhipati) → No svabhāva → No parabhāva (1.3) → Neither sat nor asat takes condition (1.6) → Phala not in conditions (1.11–14).',
        },
        {
          id: 'u3_c4',
          name: 'Prasannapadā Methodological Debate & Satya-dvaya: Prasaṅga vs. Svatantra',
          tier: 'Expert',
          simpleBasicsHi:
            '**Prasannapadā** में Candrakīrti बहस करने का एक अनोखा तरीका अपनाते हैं जिसे **Prasaṅga** कहते हैं: अपना कोई नया कट्टर दावा करने के बजाय, वे सामने वाले की ही मानी हुई बातों से उसमें contradiction दिखा देते हैं। साथ ही वे **Satya-dvaya** (Two Truths) समझाते हैं—हमारी रोजमर्रा की दुनिया (**saṃvṛti**) शर्तों और बातचीत से बिल्कुल सही चलती है, और गहरा सच (**paramārtha**) यही है कि किसी चीज़ का ठोस स्वतंत्र स्वभाव नहीं है।',
          simpleDeepHi:
            'यहाँ **Prāsaṅgika** (Candrakīrti और Buddhapālita) और **Svātantrika** (Bhāviveka) के बीच method की बड़ी बहस है: Bhāviveka स्वतंत्र syllogism (**svatantra-anumāna**) चाहते हैं, पर Candrakīrti कहते हैं कि इसके लिए दोनों पक्षों को किसी साझा **hetu** के **svabhāva** पर सहमत होना पड़ेगा, जो Madhyamaka के खिलाफ है। इसलिए सिर्फ **prasajya-pratiṣedha** (बिना नया दावा थोपे निषेध) ही सही रास्ता है।',
          layer1_whatIsIt:
            'In *Prasannapadā* Ch. 1, Candrakīrti develops two pillars of **Prāsaṅgika Madhyamaka**: **(1) Methodologically**, Madhyamaka proceeds via **prasaṅga** (reductio ad absurdum using *prasajya-pratiṣedha*, non-implicative negation) rather than **svatantra-anumāna** (Bhāviveka’s autonomous syllogisms grounded in a mutually shared essence-bearing *hetu*); **(2) Ontologically**, it reconciles everyday discourse with ultimate emptiness via the **Two Truths (*Satya-dvaya*)**—conventional truth (*saṃvṛti-satya*) and ultimate truth (*paramārtha-satya*).',
          layer2_whyItMattersAndAnalogy:
            'Imagine two debaters arguing whether "unicorns exist." If you try to prove "unicorns do not exist" by appealing to "unicorn-DNA" (*svatantra hetu*), you already fell into your opponent’s trap of assuming unicorns have measurable DNA! Instead, you take the opponent’s own claim ("A unicorn has one magical horn on a real biological horse") and expose how their own definitions contradict each other (*prasaṅga*). That is why Candrakīrti insists a Mādhyamika never puts forward an autonomous *svabhāva*-premise—and why conventional talk of "trees" and "causes" remains intact like everyday traffic laws (*saṃvṛti*) even after ultimate analysis finds zero *svabhāva* (*paramārtha*).',
          layer3_deepMechanism:
            'Candrakīrti’s methodology in *Prasannapadā* Ch. 1 (Sprung pp. 44–56) turns on three technical doctrines: **(1) Failure of *Svatantra* Inference:** For Bhāviveka’s autonomous syllogism to work, both debaters must agree on an identically characterized *pakṣa* (subject) and *hetu* (reason) established by *pramāṇa* (e.g., "inner sense-bases do not arise from themselves, *because they exist*"). Candrakīrti objects that an essentialist takes the subject and reason as *svabhāva*-possessing, while a Mādhyamika sees them as empty; hence *no neutral shared essence exists* to anchor an autonomous syllogism! **(2) Power of *Prasaṅga* and *Prasajya-pratiṣedha*:** A *prasaṅga* adopts ONLY what the opponent *already accepts* (*paraprasiddha*) to trigger internal contradiction. Using non-implicative negation (*prasajya-pratiṣedha*—"there is no self-origination," leaving zero positive counter-entity) instead of implicative negation (*paryudāsa-pratiṣedha*—"not-A implies B"), Madhyamaka avoids asserting a counter-thesis (*pratijñā*). **(3) Two Truths (*Satya-dvaya*):** Conventional truth (*saṃvṛti*, meaning both "concealing" ignorance and mutual worldly convention *lokavyavahāra*) validates ordinary cause, speech, and ethics without ultimate *svabhāva*; ultimate truth (*paramārtha*) is the direct realization of *niḥsvabhāvatā* / silence (*prapañcopaśama*) accessible by realizing *saṃvṛti* is empty.',
          layer4_dialecticalObjections:
            'Bhāviveka (*Svātantrika* objection reported in *Prasannapadā* Ch. 1) argues: **"If a Mādhyamika makes NO independent inference and holds NO *pratijñā*, he loses the debate by default under Indian *nyāya* rules—or else he merely offers negative quibbles (*vitaṇḍā*)!"** Candrakīrti counters decisively: **(a)** A debate *prasanga* is NOT idle *vitaṇḍā* when it serves therapeutic liberation—showing the opponent that *their own* axioms refute their claims brings them to relinquish *svabhāva* clinging. **(b)** Even everyday worldly consensus (*lokaprasiddhi*) is accepted *without ontological commitment* as *saṃvṛti*; what Madhyamaka rejects is only the philosopher’s super-added claim of *svabhāva* (intrinsic essence). **(c)** As Nāgārjuna famously declares (and Candrakīrti insists), if one had any *svabhāva*-thesis, one would be in error; having no essentialist thesis, Madhyamaka is faultless.',
          layer5_expertFrontierAndTrap:
            'Subtle expert nuance in *Prasannapadā* Ch. 1: **(1)** Distinguish **paryudāsa-pratiṣedha** (relative negation that implies the opposite term: "not-from-self → therefore from-other") from **prasajya-pratiṣedha** (bare denial: "simply no origination-from-self," implying nothing). Bhāviveka worried *na svataḥ* risked *paryudāsa*; Candrakīrti proved *na svataḥ* is strictly *prasajya*! **(2)** Note the difference between Bhāviveka’s *Svatantra* compromise (accepting *svalakṣaṇa* conventionally via *pramāṇa* while denying *svabhāva* ultimately) and Candrakīrti’s strict *Prāsaṅgika* stance (refusing *svabhāva* even *conventionally*!). Exam trap: claiming Candrakīrti accepts Bhāviveka’s conventional *svabhāva*, or confusing *saṃvṛti-satya* with "false hallucination" (a mirage is *mithyā-saṃvṛti*, whereas ordinary water is *tathya-saṃvṛti* / *loka-saṃvṛti*, functionally reliable though empty of *svabhāva*).',
          primarySource: 'Prasannapadā Ch. 1 on MMK 1.1 (Vaidya 1960; Sprung 1979, pp. 44–56)',
          recallAnchor: 'Prāsaṅgika (Candrakīrti/Buddhapālita) vs. Svātantrika (Bhāviveka) | Prasajya-pratiṣedha ≠ Paryudāsa | Two Truths: Saṃvṛti (no svabhāva even here!) vs. Paramārtha.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_arg1',
          title: 'Nāgārjuna’s Tetralemma (Catuṣkoṭi) Against Essentialist Causation',
          proponent: 'Nāgārjuna & Candrakīrti',
          sourceWork: 'Mūlamadhyamakakārikā 1.1 & Prasannapadā Ch. 1 (Sprung pp. 44–58)',
          premises: [
            'P1 (Exhaustive Typology): If any entity (*bhāva*) arose with intrinsic nature (*svabhāva*), it would have to arise (a) from itself (*svataḥ*), (b) from another (*parataḥ*), (c) from both (*dvābhyām*), or (d) without any cause (*ahetutaḥ*).',
            'P2 (Failure of Self & Other): Self-origination makes production redundant and infinite (an already existent entity needs no arising); other-origination makes non-causes equally productive (pure intrinsic "otherness" links everything to anything); both merely combine these defects.',
            'P3 (Failure of Acausalism): Uncaused origination destroys all causal order and human action (*ārambha*).',
          ],
          bridgeRule:
            'Because every member of an exhaustive fourfold disjunction (*catuṣkoṭi*) entails absurdity via *prasajya-pratiṣedha*, intrinsic origination (*svabhāva-utpāda*) is impossible.',
          conclusion:
            'Therefore, no entities ever arise with intrinsic nature anywhere (*na svato nāpi parato... utpannā jātu vidyante bhāvāḥ*).',
          classicObjection:
            'Sāṃkhya and Nyāya complain that empirical observation clearly shows oil comes from sesame seeds and pots from clay, proving real causal production exists.',
          counterReply:
            'Candrakīrti responds that seed-to-sprout regularity is fully affirmed as conventional dependent origination (*saṃvṛti / pratītyasamutpāda*), which requires no *svabhāva*; what the *catuṣkoṭi* refutes is only the *metaphysical reification* of seed and sprout as intrinsic, independent essences.',
          simpleSummaryHi:
            'Nāgārjuna कहते हैं कि अगर कोई चीज़ अपने स्वतंत्र स्वभाव (*svabhāva*) के साथ पैदा होती, तो उसे या तो खुद से (*svataḥ*), या किसी दूसरे से (*parataḥ*), या दोनों से, या बिना किसी कारण के (*ahetutaḥ*) पैदा होना पड़ता। खुद से पैदा होना बेकार है क्योंकि जो पहले से है वह फिर क्यों पैदा होगा; दूसरे से पैदा होना मानें तो किसी भी चीज़ से कुछ भी पैदा हो सकता है; और बिना कारण के मानने पर दुनिया का सारा नियम और मेहनत बेकार हो जाएगी। Sāṃkhya और Nyāya तिल से तेल और मिट्टी से घड़े का उदाहरण देते हैं, पर Candrakīrti कहते हैं कि रोज़मर्रा के स्तर (*saṃvṛti*) पर *pratītyasamutpāda* बिल्कुल माना जाता है—हम केवल स्वतंत्र *svabhāva* वाली उत्पत्ति को *prasajya-pratiṣedha* से नकार रहे हैं।',
        },
        {
          id: 'u3_arg2',
          title: 'The Svabhāva–Pratyaya Refutation: Why Intrinsic Nature Destroys Conditionality',
          proponent: 'Nāgārjuna & Candrakīrti',
          sourceWork: 'Mūlamadhyamakakārikā 1.3–1.6 & Prasannapadā Ch. 1 (Sprung pp. 58–66)',
          premises: [
            'P1 (Definition of Svabhāva): *Svabhāva* is intrinsic, uncreated, and independent of anything else (*nirapekṣa*).',
            'P2 (No Svabhāva in Conditions, MMK 1.3): No entity’s *svabhāva* is found inside its conditions (*pratyayas*), and where *svabhāva* is absent, *parabhāva* (the *svabhāva* of an "other") cannot exist either.',
            'P3 (Dilemma of Taking a Condition, MMK 1.6): Prior to conditioning, an effect is either existent (*sat*—hence already complete and needing no condition) or non-existent (*asat*—hence lacking any subject to be helped by a condition).',
          ],
          bridgeRule:
            'Conditional production requires both an active relation across conditions and an effect capable of receiving conditioning; neither holds under *svabhāva*/*asat* binaries.',
          conclusion:
            'Therefore, the four *pratyayas* (*hetu, ālambana, samanantara, adhipati*) cannot produce *svabhāva*-possessing effects; conditions themselves are conventionally empty (*niḥsvabhāva*).',
          classicObjection:
            'Ābhidharmikas counter that the Buddha himself listed the four *pratyayas* and taught *asmin satīdaṃ bhavati* ("this existing, that arises"), proving *pratyayas* are real.',
          counterReply:
            'Candrakīrti replies (MMK 1.10) that the Buddha’s formula teaches pure *interdependence* (*idampratyayatā*) without *svabhāva*; treating *pratyayas* as possessing independent essence turns conditions into non-conditions (*apratyayāḥ*), defeating the Buddha’s own *Middle Way*.',
          simpleSummaryHi:
            '*Svabhāva* का मतलब है ऐसी अपनी सत्ता जो किसी और पर निर्भर न हो (*nirapekṣa*), लेकिन MMK 1.3 दिखाता है कि कारणों और शर्तों (*pratyayas*) के भीतर कहीं भी फल का *svabhāva* नहीं मिलता, और जब *svabhāva* ही नहीं है तो *parabhāva* भी नहीं हो सकता। MMK 1.6 आगे कहता है कि शर्त लेने से पहले फल या तो मौजूद (*sat*) होगा—जिसे किसी शर्त की ज़रूरत नहीं—या बिल्कुल नहीं (*asat*) होगा, जो किसी शर्त को पकड़ ही नहीं सकता। जब Ābhidharmikas याद दिलाते हैं कि खुद Buddha ने चार *pratyayas* बताए हैं, तो Candrakīrti (MMK 1.10) जवाब देते हैं कि Buddha ने *svabhāva* के बिना आपसी निर्भरता (*idampratyayatā*) सिखाई थी, न कि ठोस स्वतंत्र शर्तें।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Svabhāva',
          transliteration: 'स्वभाव',
          tradition: 'Madhyamaka Critique of Essentialism',
          literalMeaning: 'Own-being / intrinsic self-nature',
          technicalMeaning:
            'Independent, uncreated, immutable essence (*akṛtrima, nirapekṣa*) attributed to realities by essentialists (Vedic/Upaniṣadic *Sat*, Ābhidharmika *dharmas*, Jaina *dravyas*) and thoroughly refuted by Nāgārjuna.',
          simpleMeaningHi:
            'किसी चीज़ का ऐसा अपना, अनबना और स्वतंत्र स्वभाव (*akṛtrima, nirapekṣa*) जिसे बाकी यथार्थवादी दर्शनों और Abhidharma ने सच माना, पर Nāgārjuna ने पूरी तरह खंडन कर दिया। इसका उलटा *Niḥsvabhāvatā* (स्वभाव से खाली होना) है।',
          contrastTerm: 'Niḥsvabhāvatā (emptiness of intrinsic essence) / Parabhāva',
          sourceAnchor: 'MMK 1.3 & Prasannapadā Ch. 1 (Sprung 1979, pp. 32–75)',
        },
        {
          term: 'Śūnyatā',
          transliteration: 'शून्यता',
          tradition: 'Madhyamaka Buddhism',
          literalMeaning: 'Emptiness / voidness (of own-nature)',
          technicalMeaning:
            'Not non-existence or nihilism, but the universal absence of intrinsic essence (*niḥsvabhāvatā*) in all phenomena (*dharmas*) precisely because all things are dependently originated (*pratītyasamutpanna*).',
          simpleMeaningHi:
            'इसका मतलब शून्य या कुछ भी न होना (*ucchedavāda*) बिल्कुल नहीं है, बल्कि यह कि सारी चीज़ें अपने स्वतंत्र *svabhāva* से खाली हैं क्योंकि वे आपसी शर्तों से पैदा होती हैं (*pratītyasamutpanna*)। यह शाश्वत *Svabhāvavāda* और उच्छेदवाद दोनों से मुक्त बीच का रास्ता है।',
          contrastTerm: 'Svabhāvavāda (essentialism) / Ucchedavāda (nihilism)',
          sourceAnchor: 'MMK Ch. 1 & Prasannapadā (Sprung 1979)',
        },
        {
          term: 'Pratītyasamutpāda',
          transliteration: 'प्रतीत्यसमुत्पाद',
          tradition: 'Madhyamaka Buddhism',
          literalMeaning: 'Dependent co-arising / conditioned origination',
          technicalMeaning:
            'In MMK’s opening verses, the non-dual Middle Way freed from the Eight Negations (*anirodham anutpādam...*) and conceptual proliferation (*prapañcopaśama*), synonymous with *śūnyatā* rather than mechanical causation among essences.',
          simpleMeaningHi:
            'MMK के शुरुआती श्लोकों में वह गहरा मध्य-मार्ग जो आठों निषेधों (*anirodham anutpādam* आदि) और मानसिक उलझनों की शांति (*prapañcopaśama*) को दिखाता है। यहां *pratītyasamutpāda* किसी यांत्रिक कारण-नियम के बजाय *śūnyatā* के ही बराबर है।',
          contrastTerm: 'Ahetutva (acausalism) / Śāśvatavāda (eternalism)',
          sourceAnchor: 'MMK Maṅgalācaraṇa & Prasannapadā Ch. 1',
        },
        {
          term: 'Catuṣkoṭi',
          transliteration: 'चतुष्कोटि',
          tradition: 'Madhyamaka Logic',
          literalMeaning: 'Four-cornered / tetralemma',
          technicalMeaning:
            'Exhaustive logical grid of four alternatives (*is, is not, both, neither*; or in MMK 1.1: *svataḥ, parataḥ, dvābhyām, ahetutaḥ*) systematically negated via *prasajya-pratiṣedha* to dissolve essentialist positions.',
          simpleMeaningHi:
            'किसी बात के चार संभावित विकल्पों (जैसे MMK 1.1 में *svataḥ, parataḥ, dvābhyām, ahetutaḥ*) का पूरा खाका, जिसे *prasajya-pratiṣedha* से एक-एक कर नकारकर *svabhāva* की हर जिद खत्म की जाती है। यह जैनों की सात-पक्षीय *Saptabhaṅgī* से ठीक उलटा तरीका है।',
          contrastTerm: 'Saptabhaṅgī (Jaina sevenfold conditional affirmation)',
          sourceAnchor: 'MMK 1.1 & Prasannapadā Ch. 1',
        },
        {
          term: 'Catvāraḥ Pratyayāḥ',
          transliteration: 'चत्वारः प्रत्ययाः',
          tradition: 'Abhidharma / Madhyamaka Critique',
          literalMeaning: 'Four conditions',
          technicalMeaning:
            'The four Ābhidharmika causal conditions analyzed and deconstructed in MMK 1.2–1.14: *hetu* (primary cause), *ālambana* (objective support), *samanantara* (immediately preceding condition), and *adhipati* (governing condition).',
          simpleMeaningHi:
            'Abhidharma की वे चार कारण-शर्तें (*hetu, ālambana, samanantara, adhipati*) जिनकी MMK 1.2–1.14 में चीर-फाड़ करके Nāgārjuna दिखाते हैं कि अगर फल में *svabhāva* माना जाए तो ये शर्तें और गैर-शर्तें (*apratyayāḥ*) एक बराबर बेअसर हो जाती हैं।',
          contrastTerm: 'Apratyayāḥ (non-conditions, indistinguishable once phala lacks locus)',
          sourceAnchor: 'MMK 1.2–1.14 & Prasannapadā Ch. 1 (Sprung pp. 58–75)',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: MĪMĀṂSĀ PHILOSOPHY
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Mīmāṃsā Philosophy',
      whatThisUnitCovers:
        'This unit moves into Pūrva Mīmāṃsā’s realist and linguistic defense of Vedic *tattva* and *dharma*, grounded in Jaimini’s *Mīmāṃsā-sūtra* Chapter 1 (*Tarkapāda*), *Śabara-bhāṣya* (Ganganatha Jha 1933, pp. 1–48), and Kumārila Bhaṭṭa’s *Ślokavārttika*, Sūtras I–IV (Ganganatha Jha 1909, pp. 1–112). Topics include the inquiry into Dharma (*athāto dharmajijñāsā*), *codanā* as the sole *pramāṇa* of Dharma, exclusion of sense-perception (*vidyamānopalambhanatvāt*), *svataḥ-prāmāṇya* (intrinsic validity), *autpattika* (eternal) word–meaning relation, *apūrva*, and the landmark debate between **Kumārila Bhaṭṭa** and **Prabhākara Miśra** on *arthatantra*, *śābdabodha*, *khyāti*, and *codanā*.',
      simpleIntro:
        'Suppose a friend tells you, ’I’ll meet you at five,’ and you naturally take their word at face value unless something looks suspicious. Mīmāṃsā philosophers care deeply about language, moral duty (dharma), and how we know what we ought to do. Since ordinary eyesight cannot show unseen moral obligations, Mīmāṃsā turns to timeless Vedic injunctions (Śabda). In this unit, you explore their bold claim that knowledge is innocent until proven guilty (svataḥ-prāmāṇya), why words naturally link to meanings, and how two great Mīmāṃsā rivals—Kumārila and Prabhākara—argue over how sentences convey meaning.',
      simpleIntroHi:
        'मान लीजिए कोई दोस्त आपसे कहता है, ’मैं पाँच बजे मिलूँगा,’ तो जब तक कोई शक की खास वजह न हो, आप उसकी बात को सीधे सच मान लेते हैं। **Mīmāṃsā** दार्शनिक भाषा, नैतिक कर्तव्य (**dharma**) और सही ज्ञान की इसी भरोसेमंद बुनियाद को गहराई से समझते हैं। चूंकि हमारी आंखें यह नहीं देख सकतीं कि आगे चलकर किस कर्म से **dharma** मिलेगा, Mīmāṃsā अनंत Vedic शब्दों (**Śabda**) को आधार बनाती है। इस unit में आप जानेंगे कि ज्ञान अपने आप में सच क्यों माना जाता है (**svataḥ-prāmāṇya**) और **Kumārila** व **Prabhākara** वाक्य के अर्थ पर क्यों भिड़ते हैं।',
      readingGuides: [
        {
          citation: 'Jaimini — Mīmāṃsā-sūtra, Ch. 1 (with Kumārila & Prabhākara on Arthatantra)',
          simpleTakeaway:
            'Jaimini opens his treatise with a clear mission: let us inquire into dharma—what ought to be done. Because our eyes only show what is happening right now, not what should be done, he argues duty comes through authoritative Vedic commands. Later thinkers Kumārila and Prabhākara famously clash over whether words point to things first or directly to action.',
          deepInsight:
            'Mīmāṃsā-sūtra 1.1.1–1.1.5 establishes dharmajijñāsā, excludes perception (pratyakṣa) as a pramāṇa for dharma (since dharma is future-oriented), and posits an innate (autpattika) word–meaning relation alongside apauruṣeyatva (authorlessness of the Veda) and apūrva (unseen ritual efficacy). The Kumārila–Prabhākara dispute over arthatantra, śābdabodha, and khyāti (theories of error) anchors classical Indian semantics.',
          simpleTakeawayHi:
            'Jaimini अपने ग्रंथ की शुरुआत एक साफ सवाल से करते हैं: आइए हम **dharma** की जांच करें—यानी हमें क्या करना चाहिए। चूंकि हमारी आंखें सिर्फ वही देखती हैं जो अभी सामने है, यह नहीं कि क्या करना उचित है, इसलिए वे कहते हैं कि कर्तव्य का ज्ञान Vedic आदेशों (**codanā**) से मिलता है। बाद के दो बड़े गुरु **Kumārila** और **Prabhākara** इस पर भिड़ते हैं कि शब्द पहले चीज़ों की ओर इशारा करते हैं या सीधे काम करने के निर्देश की ओर।',
          deepInsightHi:
            '**Mīmāṃsā-sūtra** 1.1.1–1.1.5 **dharmajijñāsā** स्थापित करता है, **dharma** के लिए **pratyakṣa** को खारिज करता है (क्योंकि **dharma** भविष्य से जुड़ा है), और **apauruṣeyatva** (वेद का बिना किसी इंसान या ईश्वर के रचा होना) तथा **apūrva** के साथ शब्द-अर्थ का **autpattika** (जन्मजात) रिश्ता मानता है। **arthatantra**, **śābdabodha** और **khyāti** पर Kumārila–Prabhākara विवाद शास्त्रीय भारतीय भाषा-दर्शन का केंद्र है।',
        },
        {
          citation: 'Ganganatha Jha (Trans., 1909) — Ślokavārttika, Sūtra I–IV (pp. 1–112)',
          simpleTakeaway:
            'Jha translates Kumārila Bhaṭṭa’s brilliant verse commentary on Jaimini’s first four aphorisms. Kumārila argues that when you see a cup or hear a sentence, your mind naturally trusts it immediately—doubt only enters later if you spot a flaw. Otherwise, if you needed a proof to trust every single proof, knowing anything would trigger an endless chain!',
          deepInsight:
            'In Ślokavārttika Sūtra II (Codanā-sūtra), Kumārila formulates svataḥ-prāmāṇya (intrinsic validity of cognition in origination and ascertainment) and parataḥ-aprāmāṇya (extrinsic falsification via defect or sublation), avoiding infinite regress (anavasthā) against Nyāya’s parataḥ-prāmāṇya. Sūtras I–IV also systematically defend eternal śabda against Buddhist momentariness and apoha.',
          simpleTakeawayHi:
            'Jha Kumārila Bhaṭṭa की प्रसिद्ध काव्य-टीका (**Ślokavārttika**) का आसान English अनुवाद देते हैं। Kumārila समझाते हैं कि जब आप कोई कप देखते हैं या कोई बात सुनते हैं, तो मन उसे तुरंत सच मान लेता है—शक तभी आता है जब कोई खराबी दिखे। वरना अगर हर बात को सच मानने के लिए एक अलग सबूत चाहिए होता, तो जांच की कतार कभी खत्म ही न होती!',
          deepInsightHi:
            '**Ślokavārttika** के Sūtra II (**Codanā-sūtra**) में Kumārila **svataḥ-prāmāṇya** (उत्पत्ति और ज्ञान दोनों में स्वयंसिद्ध सत्यता) और **parataḥ-aprāmāṇya** (खराबी या खंडन से बाहरी असत्यता) का सिद्धांत देते हैं, जिससे Nyāya के **parataḥ-prāmāṇya** में आने वाले **anavasthā** (infinite regress) से बचा जा सके। साथ ही वे Buddhist क्षणिकवाद और **apoha** के खिलाफ नित्य **śabda** का बचाव करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Jaimini’s Dharmajijñāsā and Exclusion of Pratyakṣa (MS 1.1.1–1.1.4; Ślokavārttika I–IV)',
          tier: 'Basic',
          simpleBasicsHi:
            'Jaimini पहले चार सूत्रों (**MS 1.1.1–1.1.4**) में साफ करते हैं कि अब हम **dharma** की जांच शुरू कर रहे हैं, और **dharma** वह भला कर्म है जिसकी पहचान केवल Vedic **codanā** (आदेश) से होती है। हमारी आंख-कान जैसे **pratyakṣa** केवल उसी चीज़ को पकड़ सकते हैं जो अभी इस वक्त सामने मौजूद है; वे यह नहीं देख सकते कि किसी अच्छे काम का अदृश्य फल भविष्य में कैसे मिलेगा।',
          simpleDeepHi:
            'Śabara और Kumārila के **Ślokavārttika** के मुताबिक, **MS 1.1.1** का ’atha’ वेद पढ़ने के ठीक बाद (**vedādhyayanānantaram**) की अवस्था को बताता है। **1.1.2** में **artha** शब्द का होना जरूरी है ताकि **śyena** जैसे नुकसानदेह जादू-टोने को **dharma** न मान लिया जाए। **1.1.4** **pratyakṣa** को *sat-saṃprayoga* कहकर यह तय कर देता है कि इंद्रियां सिर्फ वर्तमान वस्तु (**vidyamānopalambhana**) ही देख सकती हैं, **dharma** नहीं।',
          layer1_whatIsIt:
            'Jaimini opens the *Mīmāṃsā-sūtra* with four foundational aphorisms: **1.1.1** (*athāto dharmajijñāsā*—"Now, therefore, the inquiry into Dharma"), **1.1.2** (*codanālakṣaṇo ’rtho dharmaḥ*—"Dharma is that desirable good whose sole indicator is Vedic injunction *codanā*"), **1.1.3** (*tasya nimitta-parīkṣā*—"Examining the means of knowing Dharma"), and **1.1.4** (*sat-saṃprayoge... vidyamānopalambhanatvāt*—"Perception arises from sense-contact with an existent object, and is NOT the means of knowing Dharma because it grasps only what is currently present").',
          layer2_whyItMattersAndAnalogy:
            'Why can’t a scientist test whether a Vedic ritual leads to *svarga* (heaven) or unseen moral merit (*dharma*) using eyes, microscopes, or syllogisms? Suppose a doctor measures your blood pressure today; that instrument only reads what is *already physically present right now* (*vidyamāna*). Moral/ritual *oughts* ("one ought to perform this duty") and unseen future fruits (*bhaviṣyat*) cannot be seen with eyeballs! To defend objective *dharma* against Buddhist skepticism and pure empiricism, Mīmāṃsā draws a strict epistemic boundary: perception and inference handle present empirical facts, while authorless Vedic *codanā* alone reveals *dharma*.',
          layer3_deepMechanism:
            'In *Śabara-bhāṣya* and Kumārila’s *Ślokavārttika* Sūtras I–IV (Jha 1909, pp. 1–112): **(1) *Pratijñā-sūtra* (MS 1.1.1):** *Atha* means *immediately after studying the Veda* (*vedādhyayanānantaram*), and *ataḥ* means because Vedic texts require rational exegesis (*nyāya*) to distinguish duties (*dharma*) from non-duties (*adharma*). **(2) *Codanā-sūtra* (MS 1.1.2):** *Codanā* (injunctive verb/statement impelling action, like *yajeta*) defines *dharma* as *artha* (genuine human good/felicity, not harmful acts like *śyena* black magic, which is *anartha* despite using Vedic syntax!). **(3) *Nimitta-parīkṣā* & *Pratyakṣa-sūtra* (MS 1.1.3–4):** *Pratyakṣa* requires *sat-saṃprayoga* (real sense-contact with an existing external object—affirming hard realism against Buddhist *śūnyavāda*/*vijñānavāda*!). Yet precisely *because* perception operates only on *vidyamāna* (presently existing) objects, it cannot reveal *bhaviṣyat* (what *ought to be brought about*), and inference (*anumāna*)—being rooted in perception (*pratyakṣa-pūrvaka*)—cannot independently access *dharma* either.',
          layer4_dialecticalObjections:
            'A Buddhist or Cārvāka *pūrvapakṣin* raises two sharp challenges: **(1) Against *sat-saṃprayoga*:** Buddhist idealists claim perceptual appearances lack external objects (*nirālambana*) or that concepts (*savikalpaka*) falsify pure momentary *svalakṣaṇas*. **(2) Against *codanā*:** If Dharma cannot be perceived or inferred, why isn’t Vedic *codanā* hallucination or priestly fiction? Kumārila (*Ślokavārttika* Sūtra IV *Pratyakṣa-sūtra*) answers **(1)** by analyzing both **nirvikalpaka** (indeterminate, pre-verbal direct contact with the real object and its latent generic/specific features) and **savikalpaka** (determinate, conceptual perception faithfully unfolding real universals *jāti* and qualities already present in the object—hence perception is valid *pramāṇa* about the external world!). And he answers **(2)** via **svataḥ-prāmāṇya** (Sūtra II): *codanā* is self-validating, uncontradicted by perception (*bādhaka*) because perception cannot access the domain of unseen *dharma*!',
          layer5_expertFrontierAndTrap:
            'Precision checkpoints for MS 1.1.1–4 and *Ślokavārttika* Sūtras I–IV: **(1)** Never confuse Mīmāṃsā’s *atha* (MS 1.1.1 = immediately after *vedādhyayana*, Vedic recitation) with Śaṃkara’s *atha* in *Brahmasūtra* 1.1.1 (*sādhanacatuṣṭaya*, fourfold spiritual prerequisite)! In fact, Mīmāṃsā insists you do NOT leave household life to study *dharma*. **(2)** In MS 1.1.2, notice **artha** distinguishes beneficial *dharma* (e.g., *agnihotra*, *jyotiṣṭoma*) from harmful rituals (*śyena-yāga*, destroying enemies), which are *anartha* / *adharma* even though found in Vedic sentences! **(3)** In MS 1.1.4, notice the double-edged sword: *sat-saṃprayoga* affirms external objects (anti-Madhyamaka/Yogācāra realism), while *vidyamānopalambhanatvāt* bars sense-perception from encroaching on Vedic *dharma*.',
          primarySource: 'Mīmāṃsā-sūtra 1.1.1–4; Śabara-bhāṣya (Jha 1933); Ślokavārttika Sūtras I–IV (Jha 1909, pp. 1–112)',
          recallAnchor: '1.1.1 Atha (after vedādhyayana) → 1.1.2 Codanālakṣaṇo ’rtho dharmaḥ (excludes śyena) → 1.1.4 Pratyakṣa = sat-saṃprayoga, blocked from dharma by vidyamānopalambhanatvāt.',
        },
        {
          id: 'u4_c2',
          name: 'Svataḥ-prāmāṇya and Parataḥ-aprāmāṇya (Ślokavārttika, Sūtra II: Codanā-sūtra)',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Svataḥ-prāmāṇya** का सीधा मतलब है ’innocent until proven guilty’—हर ज्ञान पैदा होते ही अपने आप सच और भरोसेमंद होता है, और उसे सच मानने के लिए किसी दूसरे test की ज़रूरत नहीं। मान लीजिए अगर किसी बात को सच साबित करने के लिए एक दूसरा सबूत चाहिए, फिर उस दूसरे के लिए तीसरा—तो ज्ञान का यह सिलसिला कभी रुकेगा ही नहीं (**anavasthā**)! गलती (**aprāmāṇya**) ही सिर्फ किसी बाहरी खराबी से आती है।',
          simpleDeepHi:
            'Kumārila **Ślokavārttika** के Sūtra II में एक अनोखा symmetry-breaking सिद्धांत देते हैं: **prāmāṇya** (validity) अपने बनने (**utpattau**) और पता चलने (**jñaptau**) दोनों में **svataḥ** (intrinsic) है, जबकि **aprāmāṇya** (invalidity) हमेशा **parataḥ** (extrinsic) होता है—यानी या तो कारण में कोई दोष (**kāraṇa-doṣa**, जैसे पीलिया) हो या बाद में कोई खंडन करने वाला ज्ञान (**bādhaka**, जैसे रस्सी दिख जाना) मिल जाए। यह सिद्धांत Nyāya के खिलाफ वेद की प्रामाणिकता को बचाता है।',
          layer1_whatIsIt:
            '**Svataḥ-prāmāṇya** ("intrinsic validity of cognition") is Kumārila Bhaṭṭa’s flagship epistemological doctrine in *Ślokavārttika* Sūtra II (*Codanā-sūtra*, Jha pp. 27–88). It states that every cognition’s **truth/validity (*prāmāṇya*)** both *arises* intrinsically from the very causal factors that produce the cognition (*utpattau svataḥ*) and is *known/ascertained* automatically without needing an external test (*jñaptau svataḥ*). Conversely, **invalidity (*aprāmāṇya*) is extrinsic (*parataḥ*)**, arising only from defects (*doṣas*) in the cognitive apparatus or revealed by a sublating cognition (*bādhaka-jñāna*).',
          layer2_whyItMattersAndAnalogy:
            'How do you know your vision right now isn’t tricking you? Suppose a skeptic (like Nyāya’s *parataḥ-prāmāṇya* theory) demands: "Every cognition needs a *second* test cognition (like checking practical efficacy *pravṛtti-sāmarthya*) to verify it is true!" Wait: how do you know that *second* verification-cognition is itself true? You would need a third test, and a fourth, forever (**anavasthā**—infinite regress), so you could never trust *anything*! Think of an **innocent-until-proven-guilty court**: cognitions carry self-evident credit the moment they arise, and you doubt one *only* if concrete counter-evidence (*bādhaka*, like reaching for "silver" and picking up a shell) or a known defect (jaundice, dim dusk) disqualifies it. Plus, this rescues the authorless Veda (*apauruṣeya*): since the Veda has no human speaker whose reliability (*āptatva*) could be checked externally, *svataḥ-prāmāṇya* guarantees its unshakeable truth!',
          layer3_deepMechanism:
            'In *Ślokavārttika* Sūtra II (*Codanā-sūtra*), Kumārila establishes the famous **symmetry-breaking thesis** (*prāmāṇyaṁ svataḥ, aprāmāṇyaṁ parataḥ*) against Nyāya (which holds *both* validity and invalidity extrinsic, *parataḥ*) and Buddhism (often schematized as validity extrinsic, *parataḥ*, and invalidity intrinsic, *svataḥ*): **(1) *Utpattau svataḥ* (Intrinsic origination of validity):** The causal conditions of cognition itself (healthy sense-organ + object contact, or grammatical understanding of words) generate true cognition directly; no extra positive quality (*guṇa*) is needed for truth—absence of defects (*doṣābhāva*) suffices! **(2) *Jñaptau svataḥ* (Intrinsic ascertainment of validity):** The moment a cognition arises, it reveals its object with prima facie certainty (*niścaya*), immediately prompting action without waiting for corroboration (*saṃvāda*). **(3) *Parataḥ aprāmāṇya* (Extrinsic falsity):** Falsity is a positive distortion caused *solely* by extrinsic causal defects (*kāraṇa-doṣa*, e.g., bilious eye or human author’s greed/delusion) and discovered by an explicit sublating cognition (*bādhaka-pratyaya*, e.g., "This is shell, not silver") or awareness of the defect. **(4) Application to Vedic *codanā*:** Since the Veda is *apauruṣeya* (authorless), it is *permanently free of human speaker defects* (*vaktṛ-doṣābhāva*); and since perception cannot contradict unseen *dharma*, no *bādhaka* can ever overturn Vedic *codanā*.',
          layer4_dialecticalObjections:
            'A Naiyāyika (*parataḥ-prāmāṇyavādin*) objects forcefully: **(a)** If every cognition is intrinsically valid, how can false cognitions (like seeing a rope as a snake) ever arise? **(b)** When we doubt whether distant water is real or a mirage, we check it by walking over and drinking (*pravṛtti-sāmarthya* / *abhyāsadaśāpanna*)—showing validity depends on external confirmation (*parataḥ*)! Kumārila replies: **(a)** In a snake-illusion, the *intrinsic cognitive machinery* did not break internally—an extrinsic *doṣa* (twilight darkness + fear) distorted it, and a later *bādhaka* ("Oh, it’s just a rope") refutes the error *without* requiring a regress of positive truth-tests for the rope cognition! **(b)** Checking distant water merely removes *an occasional subjective doubt* (*saṃśaya-nirāsa*) by confirming *absence of defects*, NOT by manufacturing validity from scratch; once the verifying cognition occurs, *its* validity must still be accepted intrinsically (*svataḥ*) on pain of *anavasthā*!',
          layer5_expertFrontierAndTrap:
            'Notice the subtle internal contrast between **Kumārila** and **Prabhākara** on *svataḥ-prāmāṇya* (essential for Unit 4!): **(1)** Both are Mīmāṃsakas defending *svataḥ-prāmāṇya* against Nyāya, **yet** Kumārila allows genuine cognitive *error* (*aprāmāṇya* = *viparītakhyāti*, positive misapprehension caused extrinsically by *kāraṇa-doṣa*), whereas Prabhākara goes so far as to claim *sarvaṃ jñānam yathārtham / pramāṇam* ("every experience *qua* awareness is valid"; there is NO positive cognitive *aprāmāṇya*—what we call illusion is *akhyāti*, non-discrimination between a valid perception and an unflagged memory)! **(2)** Also distinguish Mīmāṃsā’s view of *svataḥ-prāmāṇya* from Sāṃkhya’s *both svataḥ* (where both validity and invalidity are somehow intrinsic to *prakṛti*/*buddhi*) and Nyāya’s *both parataḥ*.',
          primarySource: 'Ślokavārttika of Kumārila Bhaṭṭa, Sūtra II Codanā-sūtra (Jha 1909, pp. 27–88)',
          recallAnchor: 'Prāmāṇya = svataḥ (utpattau & jñaptau, blocks anavasthā & protects apauruṣeya Veda) | Aprāmāṇya = parataḥ (via kāraṇa-doṣa & bādhaka).',
        },
        {
          id: 'u4_c3',
          name: 'Autpattika Word–Meaning Relation (MS 1.1.5), Apauruṣeyatva, and Apūrva',
          tier: 'Advanced',
          simpleBasicsHi:
            '**MS 1.1.5** में Jaimini कहते हैं कि शब्द (**śabda**) और उसके अर्थ (**artha**) का रिश्ता किसी राजा या इंसान के बनाए समझौते (**saṃketa**) से नहीं बना, बल्कि जन्म से ही पक्का और हमेशा रहने वाला (**autpattika / nitya**) है। इसी से जुड़ा है **Apauruṣeyatva**—यानी वेदों को न किसी इंसान ने लिखा है न किसी ईश्वर ने, इसलिए उनमें मानवीय गलती हो ही नहीं सकती। और **Apūrva** वह अदृश्य शक्ति है जो आज किए गए कर्म को भविष्य के फल से जोड़ती है।',
          simpleDeepHi:
            'Śabara **autpattika** का अर्थ **nitya** (eternal) करते हैं: शब्द के अक्षर (**varṇa**) अमर हैं और उनका अर्थ से रिश्ता **saṃketa** के बजाय स्वाभाविक है। इसके चलते Mīmāṃsā सृष्टिकर्ता **Īśvara** की ज़रूरत भी नहीं मानती और वेद को दोष-मुक्त (**apauruṣeya**) बताती है। चूंकि यज्ञ या कर्म तो तुरंत खत्म हो जाता है, **Apūrva** उस कर्म और दूर भविष्य में मिलने वाले **svarga** जैसे फल के बीच एक ज़रूरी causal bridge बनता है।',
          layer1_whatIsIt:
            'In *Mīmāṃsā-sūtra* 1.1.5, Jaimini declares: *"The relation between word (śabda) and its meaning (artha) is innate/uncreated (**autpattika**); therefore, Vedic instruction (**upadeśa**) is an unfailing, independent means of knowledge (pramāṇa), as Bādarāyaṇa too holds."* Combined with the authorlessness of the Veda (**apauruṣeyatva**) and **apūrva** (the unprecedented subtle potency linking present ritual action to future fruit), this secures objective reality and authority for Vedic speech.',
          layer2_whyItMattersAndAnalogy:
            'If words meant things purely by a king’s decree or random human pact (*saṃketa*, as Nyāya argues for God’s or speakers’ convention), someone could suspect the Veda was invented by clever ancient poets—and every time a word changed meaning, *dharma* would wobble! Imagine treating the relation between fire and heat as a "parliamentary convention": heat belongs to fire naturally, not by vote. Mīmāṃsā claims the bond connecting eternal *varṇas* (phonemes) and eternal universals (*jāti / ākṛti*) is *autpattika* (beginingless and natural), while *apūrva* solves the time-gap problem: how does a five-day ritual performed today yield heaven (*svarga*) after death?',
          layer3_deepMechanism:
            'Three interlocking Mīmāṃsā pillars from MS 1.1.5, *Śabara-bhāṣya* (Jha 1933, pp. 1–48), and *Ślokavārttika*: **(1) *Autpattika* (*Nitya-saṃbandha*):** Śabara glosses *autpattika* as *nitya* ("eternal, uncreated, inseparable from origin"). Words (*śabda*, constituted by eternal *varṇas* manifested—not created—by vocal effort) signify eternal universals (*ākṛti*/*jāti*), and the relation between *śabda* and *artha* has no temporal author (*kartṛ*). Human speakers merely *learn* and *use* this preexisting linguistic power (*śakti*), just as eyes reveal preexisting colors. **(2) *Apauruṣeyatva*:** Neither human sages nor a personal Creator God (*Īśvara*) authored the Veda; an unbroken teacher–student transmission (*sampradāya*) rules out any founding author whose flaws could corrupt Vedic *codanā*. **(3) *Apūrva* (unseen potency):** Since an action like a sacrifice perishes the moment it finishes (*kṣaṇabhaṅgi* / transient act), it cannot directly exist years later at death to produce heaven (*svarga*). *Codanā*’s meaningfulness (*arthavattva*) therefore requires postulating **apūrva** (literally "never seen before" via sense/inference)—a latent spiritual efficacy generated by the ritual in the agent’s self (Kumārila) or embedded in the *kārya/niyoga* itself (Prabhākara) until the fruit matures.',
          layer4_dialecticalObjections:
            'Nyāya-Vaiśeṣika and Buddhists press two devastating objections: **(1) Against *autpattika*:** Different languages call the same animal "cow," "*gauḥ*," or "*āvu*," and a child clearly learns meanings by convention (*saṃketa*); furthermore, hearing the word "razor" doesn’t cut the tongue or hearing "honey" doesn’t sweeten the mouth! **(2) Against *apauruṣeyatva*:** Why wouldn’t an omniscient *Īśvara* make the Veda even more trustworthy (*āptoktatva*)? Mīmāṃsā replies: **(a)** Vocal utterances vary and learners discover *which* eternal word fits *which* object through *vṛddha-vyavahāra* (observing elders), just as learning how to light a lamp reveals an existing room—no human creates the underlying expressive power (*śakti*), and words refer via *denotation*, not physical contact (*saṃsarga*), so "razor" needn’t cut! **(b)** Introducing a personal *Īśvara* destroys *svataḥ-prāmāṇya* and lands in circularity (proving God via the Veda while proving the Veda via God) alongside the problem of cosmic partiality and cruelty.',
          layer5_expertFrontierAndTrap:
            'Sharpest exam distinctions on *Śabda, Autpattika,* and *Apūrva*: **(1)** Mīmāṃsā holds **Varṇavāda** (individual phonemes like *g-au-ḥ* are eternal and manifest meaning together via mental impressions *saṃskāra*), fiercely rejecting Bhartṛhari’s indivisible **Sphoṭavāda**! **(2)** What is the primary referent of a common noun like "cow" (*śabdārtha*)? Kumārila holds it denotes the **universal (*jāti / ākṛti*)** directly and individual particulars (*vyakti*) via secondary implication (*ākṣepa*), whereas Nyāya holds *vyakti-ākṛti-jāti-viśiṣṭa*. **(3)** Distinguish Kumārila vs. Prabhākara on *Apūrva*: for **Kumārila**, *apūrva* is a residual potency (*śakti*) lodged in the **agent’s soul (*ātma-niṣṭha*)** connecting act to *phala*; for **Prabhākara**, the Vedic **niyoga** (unconditional moral imperative itself) is the *apūrva* / *kārya* directly signified by the optative verb!',
          primarySource: 'Mīmāṃsā-sūtra 1.1.5; Śabara-bhāṣya (Jha 1933, pp. 1–48); Ślokavārttika (Jha 1909)',
          recallAnchor: 'MS 1.1.5 Autpattika = nitya śabdārtha-saṃbandha (NOT conventional saṃketa) → Apauruṣeya Veda (no Īśvara) → Apūrva bridges perishable rite to future fruit.',
        },
        {
          id: 'u4_c4',
          name: 'Kumārila Bhaṭṭa vs. Prabhākara on Arthatantra, Śābdabodha, and Khyāti',
          tier: 'Expert',
          simpleBasicsHi:
            'एक ही Mīmāṃsā परंपरा के होते हुए भी **Kumārila Bhaṭṭa** और **Prabhākara** भाषा, गलती और कर्तव्य की समझ पर आपस में खूब बहस करते हैं। इसे यूं समझिए: Kumārila भाषा को एक map की तरह देखते हैं जो दुनिया की असली चीज़ों और उनसे मिलने वाले फायदों (**artha / siddhārtha**) को बताता है, जबकि Prabhākara भाषा को एक instruction manual की तरह मानते हैं जहाँ हर शब्द का असली मकसद किसी काम या कर्तव्य (**kārya / niyoga**) से जुड़ना है।',
          simpleDeepHi:
            'इस बहस के चार मुख्य मोर्चे हैं: (1) **Meaning (Śābdabodha):** Kumārila **Abhihitānvayavāda** मानते हैं (शब्द पहले अपना-अपना अलग अर्थ देते हैं, फिर वाक्य में जुड़ते हैं), जबकि Prabhākara **Anvitābhidhānavāda** मानते हैं (शब्द किसी क्रिया/आदेश से जुड़े होकर ही अर्थ देते हैं)। (2) **Error (Khyāti):** Kumārila **Viparītakhyāti** (एक चीज़ को दूसरी समझ लेना, जैसे सीप को चांदी) मानते हैं, जबकि Prabhākara **Akhyāti** (गलत ज्ञान होता ही नहीं, बस दो अलग स्मृतियों का फर्क भूल जाना) और स्व-प्रकाशित **Triputī-pratyakṣa** का पक्ष लेते हैं।',
          layer1_whatIsIt:
            'While both Kumārila Bhaṭṭa (*Bhāṭṭa* school) and Prabhākara Miśra (*Prābhākara / Guru* school) defend Mīmāṃsā realism against Buddhist anti-essentialism, they clash systematically in *Mīmāṃsā-sūtra* Chapter 1 over **Arthatantra** (what determines reality, cognition, and Vedic meaning—objective real facts/ends *artha* vs. imperative action *kārya*). Their conflict splits across four tightly linked battlegrounds: **śābdabodha** (sentence meaning), **prāmāṇya of non-injunctive statements** (*siddhārtha*), **theories of error** (*khyātivāda*), and **self-luminosity of cognition** (*triputī* vs. *jñātatā*).',
          layer2_whyItMattersAndAnalogy:
            'Think of reading an instruction manual vs. a map. **Kumārila** treats language and reality as anchored in *real existing things and desirable goals* (**arthatantra** in broad objective realism): words already name independent things ("water," "pot," "heaven"), and you combine those independent pieces to understand both descriptive facts ("There is water in the well") and goal-driven actions (**bhāvanā**, "Desiring heaven, one ought to sacrifice"). **Prabhākara** treats language strictly as a **command-driven practical tool** (*kārya-tantra* / *niyoga*): you never even learn what a word means outside a command ("Bring the cow!" "Tie the cow!"), so pure descriptive statements without a duty to perform carry no independent Vedic authority, and *duty itself (niyoga)* binds you even apart from craving fruit!',
          layer3_deepMechanism:
            'Trace all four axes of the **Kumārila vs. Prabhākara** debate in MS Ch. 1: **(1) *Arthatantra* & *Siddhārtha* vs. *Kārya*:** For Kumārila, **artha** (real object/beneficial end) governs meaning and cognition; even indicative sentences describing existent entities (*siddhārtha*) convey genuine knowledge independently, while Vedic *codanā* operates through **bhāvanā** (goal-oriented productive impetus aiming at *phala*). For Prabhākara, Vedic *śabda* is strictly **kārya-para** (action/imperative-governed): factual descriptions (*arthavāda* or *siddha-vastu*) gain validity ONLY by subordinating themselves as auxiliaries to an injunction (*vidhi/kārya*), and the primary force of *codanā* is **niyoga** (categorical duty). **(2) *Śābdabodha*:** Kumārila teaches **Abhihitānvayavāda**—words first express their isolated meanings (*padārtha*), which then combine into sentence-meaning (*vākyārtha*) via *ākāṅkṣā, yogyatā, sannidhi*. Prabhākara teaches **Anvitābhidhānavāda**—words signify their meanings *only as already syntactically connected* to an action (*kārya*), learned via elders’ commands (*vṛddha-vyavahāra*). **(3) *Khyātivāda* (Error):** Kumārila holds **Viparītakhyāti** (shell is positively misperceived *as* silver due to *kāraṇa-doṣa*). Prabhākara holds **Akhyāti** (zero positive error occurs inside cognition: one truly perceives "thisness" and truly remembers "silver," merely failing to notice their non-identity—*bhedāgraha*—due to memory-obscuration *smṛti-pramoṣa*). **(4) Self-awareness of cognition:** Kumārila denies direct self-awareness of cognition—cognition is inferred via **jñātatā** (the newly produced "knownness" quality on the external object); Prabhākara asserts **Triputī-pratyakṣavāda**—every cognition simultaneously self-illuminates (*svaprakāśa*) the knower (*pramātā*), known (*prameya*), and cognition (*pramā*).',
          layer4_dialecticalObjections:
            'Kumārila’s school mounts a sharp counter-attack against Prabhākara’s *kārya*-exclusivism and *akhyāti*: **(a)** If words only carry meaning when bound to an imperative (*anvitābhidhāna*), how do two friends converse about purely factual news ("A son has been born to you") or learn poetry where no command occurs? **(b)** Under *akhyāti*, if someone reaching for shell-silver merely *omits* noticing a difference rather than positively holding a false judgment, why would *negative absence of awareness* actively propel a person to run, bend down, and pick up the shell? Prabhākara retorts: **(a)** Even "A son is born" derives its communicative point from an implicit practical context (*artha/kārya* learned earlier through commands), and in Vedic exegesis, *siddhārtha* assertions would make the Veda redundant with perception/inference unless subordinated to *kārya*! **(b)** Active pursuit comes from the positive *similarity* between remembered silver and perceived luster combined with non-apprehension of difference (*bhedāgraha*), preserving the absolute *arthatantra* purity of every *anubhūti* without letting falsehood infect awareness itself.',
          layer5_expertFrontierAndTrap:
            'High-yield DU M.A. exam traps on Kumārila vs. Prabhākara: **(1)** Both schools accept *svataḥ-prāmāṇya*, *apauruṣeyatva*, external realism, and rejection of *Īśvara*—do NOT mistake Prabhākara for a Vedāntin or Nyāya *parataḥ-prāmāṇyavādin*! **(2)** Note the irony on *prāmāṇya*: Prabhākara’s *Akhyāti* means *no cognition as awareness is ever erroneous* (*sarvaṃ jñānaṃ pramāṇam*—recognizing *anubhūti* as infallibly object-bound), whereas Kumārila explicitly defines *aprāmāṇya* as extrinsic positive error (*viparītakhyāti*). **(3)** Compare how both schools impact *Vedānta*: Advaita later adopts Kumārila’s *Abhihitānvaya* (and *bhāṭṭa* *vyavahāra* epistemology) precisely because Kumārila grants *independent validity to siddhārtha (non-injunctive) statements* like *Tat Tvam Asi*, whereas Prabhākara’s strict *kārya-para* rule forces Upaniṣadic statements about *Sat/Brahman* to subordinate themselves to meditation injunctions (*upāsanā-vidhi*)!',
          primarySource: 'Mīmāṃsā-sūtra Ch. 1; Śabara-bhāṣya (Jha 1933); Ślokavārttika Sūtras I–IV (Jha 1909); Ramulu (1990)',
          recallAnchor: 'Kumārila = Artha/Siddhārtha + Bhāvanā + Abhihitānvaya + Viparītakhyāti + Jñātatā | Prabhākara = Kārya/Niyoga + Anvitābhidhāna + Akhyāti + Triputī.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_arg1',
          title: 'Kumārila’s Regress Argument for Svataḥ-prāmāṇya',
          proponent: 'Kumārila Bhaṭṭa',
          sourceWork: 'Ślokavārttika, Sūtra II Codanā-sūtra (Jha 1909, pp. 27–88)',
          premises: [
            'P1 (Exhaustive Alternative): Either the validity (*prāmāṇya*) of a cognition is inherent and known intrinsically through the cognition’s own causal apparatus (*svataḥ*), or every cognition requires an external corroborating test (*parataḥ*, such as verifying a speaker’s reliability or practical success).',
            'P2 (Infinite Regress of Extrinsicism): If cognition C₁ requires an external validating cognition C₂ to be known as true, then C₂ itself cannot be accepted as true without a further validating cognition C₃, and so on ad infinitum (*anavasthā*), preventing any knowledge from ever starting.',
            'P3 (Authorless Veda Protection): Because the Veda is *apauruṣeya* (authorless), it lacks any human speaker whose character (*āptatva*) could be verified externally; thus if *parataḥ-prāmāṇya* held, Vedic *codanā* could never be authoritative.',
          ],
          bridgeRule:
            'Since the extrinsic alternative generates an impossible epistemic regress (*anavasthā*), intrinsic validity must hold at the base.',
          conclusion:
            'Therefore, validity (*prāmāṇya*) arises and is apprehended intrinsically (*svataḥ*), while invalidity (*aprāmāṇya*) arises extrinsically (*parataḥ*) via causal defects (*kāraṇa-doṣa*) or sublating cognitions (*bādhaka*).',
          classicObjection:
            'Nyāya objects that people actually verify doubtful cognitions (e.g., testing water to see if it quenches thirst, *pravṛtti-sāmarthya*), proving validity is known extrinsically (*parataḥ*), and argues that *svataḥ-prāmāṇya* would make illusions impossible.',
          counterReply:
            'Kumārila replies that testing distant water merely *removes an occasional doubt* by confirming no defect interfered, and once we taste water, that taste-cognition itself is accepted *svataḥ* (stopping regress); illusions occur not because validity fails to be intrinsic, but because extrinsic *doṣas* distort cognition until exposed by a *bādhaka*.',
          simpleSummaryHi:
            'Kumārila का कहना है कि किसी ज्ञान की सच्चाई (*prāmāṇya*) या तो उसके अपने पैदा होने के साथ ही अपने-आप तय हो जाती है (*svataḥ*), या उसे परखने के लिए किसी दूसरे ज्ञान की ज़रूरत पड़ती है (*parataḥ*)। अगर ज्ञान C₁ को सच साबित करने के लिए दूसरा ज्ञान C₂ चाहिए, तो C₂ को भी किसी C₃ से जांचना पड़ेगा और यह सिलसिला कभी खत्म न होने वाली कड़ी (*anavasthā*) बन जाएगा—साथ ही किसी इंसान के बनाए न होने (*apauruṣeya*) से वेदों के पास कोई मानव वक्ता भी नहीं है जिसकी विश्वसनीयता जांची जा सके। Nyāya पूछता है कि फिर लोग पानी पीकर जांच क्यों करते हैं (*pravṛtti-sāmarthya*), तो Kumārila कहते हैं कि जांच सिर्फ बीच के शक को हटाकर दोष न होने की पुष्टि करती है, असली *prāmāṇya* हमेशा *svataḥ* होता है और केवल गलती (*aprāmāṇya*) बाहरी दोष (*kāraṇa-doṣa*) से आती है।',
        },
        {
          id: 'u4_arg2',
          title: 'Exclusion of Perception and Defense of Autpattika Śabda for Dharma',
          proponent: 'Jaimini, Śabara & Kumārila Bhaṭṭa',
          sourceWork: 'Mīmāṃsā-sūtra 1.1.2, 1.1.4–5; Ślokavārttika Sūtras II–IV (Jha 1909, pp. 27–112)',
          premises: [
            'P1 (Nature of Perception, MS 1.1.4): Perception (*pratyakṣa*) arises from sense-organ contact with an already present, existent entity (*sat-saṃprayoga*) and therefore apprehends only what is currently present (*vidyamānopalambhanatvāt*).',
            'P2 (Nature of Dharma, MS 1.1.2): Dharma is *bhaviṣyat* (an unseen moral *ought* / future beneficial fruit achieved through ritual) rather than a presently visible physical object; inference too depends on prior perception (*pratyakṣa-pūrvaka*).',
            'P3 (Autpattika Relation, MS 1.1.5): The bond between eternal *śabda* and its meaning (*artha*) is innate/uncreated (*autpattika*) and free from human authorial defects (*apauruṣeya*).',
          ],
          bridgeRule:
            'Because perception and perception-rooted inference are structurally confined to *vidyamāna* empirical entities, only an independent, authorless verbal injunction (*codanā*) can serve as *pramāṇa* for Dharma.',
          conclusion:
            'Therefore, perception is not the means of knowing Dharma (*apramāṇa* regarding Dharma, though fully valid for external objects), and Vedic *codanā* alone reveals Dharma infallibly.',
          classicObjection:
            'Buddhists and Vaiśeṣikas argue that word–meaning relations are purely human or divine conventions (*saṃketa*), and if *śabda* refers to unseen Dharma, why doesn’t a blind person trust random hearsay about unseen things?',
          counterReply:
            'Mīmāṃsā replies that convention (*saṃketa*) fails because an original convention-maker could never be witnessed without infinite regress of prior language; speakers only *discover* an eternal *autpattika* potency (*śakti*). Random human speech can err because of speaker defects (*vaktṛ-doṣa*), whereas *apauruṣeya* Vedic *codanā* has zero speaker defects and cannot be falsified by perception.',
          simpleSummaryHi:
            'MS 1.1.4 के अनुसार इंद्रियों से होने वाला ज्ञान (*pratyakṣa*) केवल अभी सामने मौजूद चीज़ों (*vidyamāna*) को जान सकता है, जबकि MS 1.1.2 बताता है कि *Dharma* कोई अभी रखी चीज़ नहीं बल्कि कर्म से भविष्य में मिलने वाला अनदेखा कल्याणकारी फल (*bhaviṣyat*) है। क्योंकि *pratyakṣa* और उस पर टिका *anumāna* भविष्य के इस अदृश्य कर्तव्य तक नहीं पहुंच सकते, इसलिए *Dharma* जानने का एकमात्र साधन वेदों का आदेश (*codanā*) है—जहां शब्द और अर्थ का रिश्ता MS 1.1.5 के हिसाब से जन्मजात और नित्य (*autpattika*) है। बौद्धों और Vaiśeṣikas के इस ऐतराज़ पर कि शब्द-अर्थ का रिश्ता किसी इंसान या ईश्वर की बनाई परंपरा (*saṃketa*) है, Mīmāṃsā कहती है कि पहली बार परंपरा बनाने के लिए भी तो पहले से भाषा होनी चाहिए थी, वरना फिर *anavasthā* (infinite regress) फंस जाएगी।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Codanā',
          transliteration: 'चोदना',
          tradition: 'Pūrva Mīmāṃsā',
          literalMeaning: 'Impelling command / injunctive utterance',
          technicalMeaning:
            'The Vedic injunctive sentence (typically using optative/potential verbal endings like *yajeta*) that serves as the *sole pramāṇa* revealing Dharma and impelling an agent toward unseen moral/ritual ends (*MS 1.1.2*).',
          simpleMeaningHi:
            'वेदों का वह प्रेरणादायक आदेशात्मक वाक्य (जैसे *yajeta*) जो *MS 1.1.2* के अनुसार अनदेखे और भविष्य में पूरे होने वाले *Dharma* को जानने का एकमात्र *pramāṇa* है। इसके उलट *Pratyakṣa* सिर्फ अभी सामने मौजूद चीज़ों को ही पकड़ पाता है।',
          contrastTerm: 'Pratyakṣa (restricted to present vidyamāna entities)',
          sourceAnchor: 'Mīmāṃsā-sūtra 1.1.2; Ślokavārttika Sūtra II (Jha 1909, pp. 27–88)',
        },
        {
          term: 'Svataḥ-prāmāṇya',
          transliteration: 'स्वतःप्रामाण्य',
          tradition: 'Pūrva Mīmāṃsā (Kumārila & Prabhākara)',
          literalMeaning: 'Intrinsic validity',
          technicalMeaning:
            'Epistemological principle that cognitive truth both arises (*utpattau*) and is ascertained (*jñaptau*) from the cognition’s own causal conditions without needing external corroboration, while invalidity (*aprāmāṇya*) is extrinsic (*parataḥ*).',
          simpleMeaningHi:
            'यह सिद्धांत कि ज्ञान की सच्चाई (*prāmāṇya*) अपने पैदा होने (*utpatti*) और जाने जाने (*jñapti*) दोनों में खुद अपने कारणों से ही साबित होती है, किसी बाहरी सबूत की मोहताज नहीं। केवल गलती (*aprāmāṇya*) बाहरी दोष से आती है, जो Nyāya के *Parataḥ-prāmāṇya* के खिलाफ है।',
          contrastTerm: 'Parataḥ-prāmāṇya (Nyāya extrinsic validity)',
          sourceAnchor: 'Ślokavārttika, Sūtra II Codanā-sūtra (Jha 1909, pp. 27–88)',
        },
        {
          term: 'Arthatantra',
          transliteration: 'अर्थतन्त्र',
          tradition: 'Pūrva Mīmāṃsā',
          literalMeaning: 'Governed by the real object / purpose / matter',
          technicalMeaning:
            'Principle that valid cognition and meaning are determined by real objective *artha* (objects, ends, facts) rather than arbitrary human whim (*puruṣa-tantra*); central to Kumārila’s defense of *siddhārtha* realism & *bhāvanā* against Prabhākara’s strict *kārya-tantra* (*niyoga*).',
          simpleMeaningHi:
            'वह नियम कि सही ज्ञान और शब्दों का अर्थ व्यक्ति की मनमर्जी (*puruṣa-tantra*) से नहीं बल्कि असली ठोस विषय (*artha*) से तय होता है। इसी के दम पर Kumārila वेदों के तथ्य बताने वाले वाक्यों (*siddhārtha*) की भी सच्चाई बचाते हैं।',
          contrastTerm: 'Puruṣatantra (wish-dependent) / Kāryatantra (imperative-only)',
          sourceAnchor: 'Mīmāṃsā-sūtra Ch. 1; Ślokavārttika; Ramulu (1990)',
        },
        {
          term: 'Autpattika',
          transliteration: 'औत्पत्तिक',
          tradition: 'Pūrva Mīmāṃsā',
          literalMeaning: 'Co-original / innate / natural (glossed as nitya)',
          technicalMeaning:
            'Term in *Mīmāṃsā-sūtra* 1.1.5 characterizing the eternal, uncreated, non-conventional relation between Vedic words (*śabda*) and their meanings (*artha*), securing independence (*anapekṣatva*) of Vedic testimony.',
          simpleMeaningHi:
            '*Mīmāṃsā-sūtra* 1.1.5 का वह शब्द जो बताता है कि वैदिक शब्द (*śabda*) और उनके अर्थ (*artha*) का रिश्ता जन्मजात, नित्य और बिना किसी के बनाए (*nitya*) है। यह Nyāya के मानव या ईश्वरीय संकेत (*saṃketita / kṛtaka*) वाले मत को नकारता है।',
          contrastTerm: 'Saṃketita / Kṛtaka (man-made or God-ordained convention in Nyāya)',
          sourceAnchor: 'Mīmāṃsā-sūtra 1.1.5; Śabara-bhāṣya (Jha 1933, pp. 1–48)',
        },
        {
          term: 'Apūrva',
          transliteration: 'अपूर्व',
          tradition: 'Pūrva Mīmāṃsā',
          literalMeaning: 'Unprecedented / never before known by sense or inference',
          technicalMeaning:
            'The subtle, imperceptible moral-ritual potency generated by performing a Vedic injunction (*codanā*), bridging the temporal gap between a transient ritual act and its future remote fruit (e.g., *svarga*); lodged in *ātman* (Kumārila) or identical with *niyoga* (Prabhākara).',
          simpleMeaningHi:
            'वैदिक कर्म (*codanā*) करने से पैदा होने वाली वह सूक्ष्म और अनदेखी शक्ति जो पल भर में खत्म होने वाले यज्ञ और भविष्य में मिलने वाले फल (जैसे *svarga*) के बीच का पुल बनती है। इसका फर्क तुरंत दिखने वाले सांसारिक फल (*dṛṣṭa-phala*) से है।',
          contrastTerm: 'Dṛṣṭa-phala (immediately visible empirical effect)',
          sourceAnchor: 'Mīmāṃsā-sūtra Ch. 1–2; Śabara-bhāṣya; Ślokavārttika',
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
        topic: 'Nāsadīya-sūkta: Tad Ekam and Svadhā',
        sourceAnchor: 'Ṛgveda 10.129.1–3; Panikkar (1977, pp. 54–59)',
        stem: 'In the opening verses of the *Nāsadīya-sūkta* (Ṛgveda 10.129.1–2), how is the primordial reality *Tad Ekam* ("That One") characterized prior to the emergence of cosmic distinctions?',
        stemHi: '*Nāsadīya-sūkta* (Ṛgveda 10.129.1–2) के शुरुआती मंत्रों में सृष्टि के भेद खुलने से पहले आदिम तत्व *Tad Ekam* (‘वह एक’) का वर्णन कैसे किया गया है?',
        options: [
          'As breathing without air by its own intrinsic power (*svadhā*), transcending both *sat* (being) and *asat* (non-being)',
          'As a personal anthropomorphic creator sitting outside an already existing primeval ocean (*salilam*)',
          'As sheer absolute nothingness (*tucchya*) out of which existence later erupted by pure chance',
          'As one of the Vedic *devāḥ* (gods) who later divided day and night by breathing air',
        ],
        optionsHi: [
          'बिना हवा के अपनी खुद की ताकत (*svadhā*) से सांस लेते हुए, जो *sat* (होने) और *asat* (न होने) दोनों से परे है',
          'पहले से मौजूद आदिकालीन समुद्र (*salilam*) के बाहर बैठे एक सगुण मानवीय रचयिता के रूप में',
          'बिल्कुल खाली शून्य (*tucchya*) के रूप में, जिसमें से बाद में इत्तेफाक से अस्तित्व फूट पड़ा',
          'उन वैदिक देवताओं (*devāḥ*) में से एक के रूप में जिन्होंने बाद में हवा में सांस लेकर दिन-रात बांटे',
        ],
        correctIndex: 0,
        correctExplanation:
          'Ṛgveda 10.129.1–2 explicitly denies both *asat* and *sat*, death and immortality, and air/sky (*rajas*/*vyoman*), declaring that *Tad Ekam* breathed without wind (*ānīd avātam*) by its own inherent potency (*svadhayā*), with nothing else beyond it.',
        teachingTakeaway:
          'The *Nāsadīya-sūkta* transcends the *sat/asat* binary and locates cosmic origin in the gender-neutral, autonomous *Tad Ekam* operating via *svadhā*.',
        explanationHi:
          'ऋग्वेद 10.129.1–2 साफ कहता है कि शुरुआत में न *asat* था न *sat*, न मृत्यु थी न अमरता और न ही हवा या आकाश था—केवल *Tad Ekam* अपनी भीतरी शक्ति (*svadhayā*) से बिना हवा के सांस ले रहा था (*ānīd avātam*)। मुख्य बात यह है कि यह सूक्त *sat/asat* के द्वंद्व से ऊपर उठकर निर्गुण और स्वायत्त मूल तत्व को सामने रखता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Theistic Anthropomorphism',
            whyTempting:
              'Verse 7 mentions an overseer (*adhyakṣa*) in the highest heaven, tempting readers to treat *Tad Ekam* in v. 2 as a personal craftsman standing beside pre-existing ocean water.',
            refutation:
              'In v. 2 *Tad Ekam* is strictly neuter and nothing exists beyond it (*tasmād dhānyan na paraḥ kiṃ canāsa*), and *salilam* in v. 3 is itself described as indistinguishable potential (*apraketa*), not an independent substance.',
          },
          2: {
            trapName: 'Ex Nihilo / Void Reduction',
            whyTempting:
              'Verse 3 uses the word *tucchyena* ("by void/emptiness"), which can mislead students into thinking the hymn teaches creation out of absolute *asat*.',
            refutation:
              'Verse 1 explicitly opens with *nāsad āsīt* ("there was NOT non-being"), blocking *asadvāda*; *tucchya* merely veils latent becoming (*ābhu*), which is born through *tapas*.',
          },
          3: {
            trapName: 'Deva Priority Confusion',
            whyTempting:
              'Later Vedic hymns celebrate gods like Indra or Viśvakarman as creators of heaven and earth.',
            refutation:
              'Verse 6 of the *Nāsadīya-sūkta* explicitly states that the gods (*devāḥ*) came *after* this creation (*arvāg asya visarjanena*), so no *deva* could pre-exist *Tad Ekam*.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Nāsadīya-sūkta: Kāma, Sages, and Closing Aporia',
        sourceAnchor: 'Ṛgveda 10.129.4–7; Bręgiel-Pant (2021, pp. 17–36)',
        stem: 'Which sequence accurately reflects the philosophical movement from verse 4 to verse 7 of the *Nāsadīya-sūkta* (Ṛgveda 10.129)?',
        stemHi: '*Nāsadīya-sūkta* (Ṛgveda 10.129) के मंत्र 4 से मंत्र 7 तक के दार्शनिक क्रम को कौन-सा विकल्प सही दिखाता है?',
        options: [
          'Gods create *tapas* → *Kāma* creates *Tad Ekam* → Sages refute *svadhā* → Overseer issues certain dogma',
          '*Kāma* (primal seed of mind) arises upon That → Sages discover the bond of *sat* in *asat* in their heart → Gods arrive after creation → Even the highest *adhyakṣa* may not know',
          'Sages measure space from outside → *Asat* swallows *sat* → *Devāḥ* reveal the hymn to the overseer → *Tad Ekam* ceases to breathe',
          '*Kāma* is rejected as illusion → *Vācārambhaṇa* replaces *svadhā* → Overseer confirms creation *ex nihilo*',
        ],
        optionsHi: [
          'देवता *tapas* रचते हैं → *Kāma* से *Tad Ekam* बनता है → ऋषि *svadhā* को नकारते हैं → अध्यक्ष पक्का सिद्धांत सुनाता है',
          'उस पर *Kāma* (मन का पहला बीज) जागता है → ऋषि अपने दिल में *asat* में *sat* का बंधन खोजते हैं → देवता सृष्टि के बाद आते हैं → शायद सबसे ऊंचा *adhyakṣa* भी न जानता हो',
          'ऋषि बाहर से आकाश मापते हैं → *Asat* निगल जाता है *sat* को → *Devāḥ* अध्यक्ष को सूक्त सुनाते हैं → *Tad Ekam* सांस लेना बंद कर देता है',
          '*Kāma* को भ्रम मानकर छोड़ा जाता है → *svadhā* की जगह *Vācārambhaṇa* आता है → अध्यक्ष शून्य से सृष्टि की पुष्टि करता है',
        ],
        correctIndex: 1,
        correctExplanation:
          'In 10.129.4, Desire (*kāma*, *manaso retaḥ prathamam*) arises upon That, and sages searching in their heart find the bond of being in non-being (*sato bandhum asati*); vv. 6–7 point out that the gods are subsequent (*arvāg*) and conclude with the famous epistemic question: the overseer in highest heaven knows—"or perhaps even he does not know" (*yadi vā na veda*).',
        teachingTakeaway:
          'The hymn pivots from contemplative discovery (*hṛdi pratīṣyā*) to reflective humility about the limits of objectifying cosmogonic knowledge.',
        explanationHi:
          'मंत्र 10.129.4 में उस एक तत्व पर सबसे पहले *Kāma* (मन का आदिम बीज, *manaso retaḥ prathamam*) उत्पन्न होता है और ऋषि अपने हृदय में चिंतन कर *asat* में *sat* का सूत्र ढूंढते हैं; फिर मंत्र 6–7 बताते हैं कि देवता बाद में आए (*arvāg*) और अंत में यह प्रश्न उठता है कि शायद ऊपर बैठा *adhyakṣa* भी जानता है या नहीं। यह सूक्त गहरे आत्म-चिंतन से निकलकर ज्ञान की सीमाओं पर विनम्र विस्मय के साथ खत्म होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Causal Inversion',
            whyTempting:
              'Students recall *tapas*, *kāma*, *svadhā*, and *adhyakṣa* from the hymn and scramble their chronological order.',
            refutation:
              '*Tapas* appears in v. 3 before *kāma* (v. 4), *devāḥ* appear *after* creation (v. 6), and v. 7 ends in deliberate questioning (*yadi vā na veda*), not dogma.',
          },
          2: {
            trapName: 'Dualistic Reification',
            whyTempting:
              'Verse 5 mentions a measuring cord (*raśmi*) stretched across above and below, sounding like external surveying.',
            refutation:
              'The hymn never claims *asat* destroys *sat* or that the gods taught the overseer; rather, *devāḥ* have no epistemic priority over origin.',
          },
          3: {
            trapName: 'Upaniṣadic Anachronism',
            whyTempting:
              '*Vācārambhaṇa* and illusion belong to Unit 1’s next text (*Chāndogya Upaniṣad* 6 with Śaṃkara).',
            refutation:
              '*Vācārambhaṇa* is Uddālaka’s formula in *Chāndogya* 6.1.4, NOT in Ṛgveda 10.129, and the hymn affirms *kāma* as cosmic seed rather than dismissing it as illusion.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Sad-vidyā and Refutation of Asadvāda',
        sourceAnchor: 'Chāndogya Upaniṣad 6.2.1–4 & Śaṃkara-bhāṣya',
        stem: 'Consider the following statements regarding *Sad-vidyā* in *Chāndogya Upaniṣad* 6.2 and Śaṃkara’s commentary:\nI. Uddālaka rejects the view that Being emerged from absolute Non-being by asking *"katham asataḥ saj jāyeta?"* (How could Being arise from Non-being?).\nII. The phrase *ekam evādvitīyam* implies that *Sat* required an independent inert *pradhāna* alongside itself as a co-material cause.\nIII. *Sat* reflects/wills (*tad aikṣata*) *"May I be many,"* sequentially manifesting *tejas* (fire), *āpaḥ* (water), and *annam* (food/earth).\nWhich of the above statements are correct?',
        stemHi: '*Chāndogya Upaniṣad* 6.2 की *Sad-vidyā* और Śaṃkara के भाष्य के बारे में इन कथनों पर विचार करें:\nI. Uddālaka यह पूछकर शून्य से सृष्टि होने के मत को खारिज करते हैं—*“katham asataḥ saj jāyeta?”* (असत् से सत् कैसे पैदा हो सकता है?)।\nII. *Ekam evādvitīyam* का मतलब है कि *Sat* को अपने साथ सहयोगी कारण के रूप में एक अलग जड़ *pradhāna* की ज़रूरत थी।\nIII. *Sat* ने संकल्प किया (*tad aikṣata*) ‘मैं अनेक हो जाऊं’, और क्रम से *tejas* (अग्नि), *āpaḥ* (जल) और *annam* (अन्न/पृथ्वी) को प्रकट किया।\nइनमें से कौन-से कथन सही हैं?',
        options: ['I and II only', 'II and III only', 'I and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II और III सभी',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements I and III accurately reproduce *Chāndogya* 6.2.1–4: Uddālaka rejects *asadvāda* ("How could Being be born from Non-being?") and teaches *tad aikṣata* emanating *tejas → āpaḥ → annam*. Statement II is false: *ekam evādvitīyam* explicitly rules out any second material or efficient cause (and Śaṃkara uses *īkṣaṇa* to refute Sāṃkhya’s insentient *pradhāna*).',
        teachingTakeaway:
          '*Sad-vidyā* defends intelligent, non-dual Being (*Sat*) as both material and efficient ground while dismissing *asadvāda*.',
        explanationHi:
          'कथन I और III सीधे *Chāndogya* 6.2.1–4 से मेल खाते हैं जहां Uddālaka *asadvāda* को नकारकर *tad aikṣata* के ज़रिए *tejas → āpaḥ → annam* की उत्पत्ति बताते हैं। कथन II गलत है क्योंकि *ekam evādvitīyam* किसी दूसरे स्वतंत्र कारण (जैसे Sāṃkhya के जड़ *pradhāna*) की मौजूदगी को पूरी तरह खारिज करता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Sāṃkhya Co-Cause Conflation',
            whyTempting:
              'Sāṃkhya-influenced students sometimes insert *pradhāna*/*prakṛti* as the material partner of conscious *puruṣa* when reading Upaniṣadic creation.',
            refutation:
              'Śaṃkara’s *Bhāṣya* on *Chāndogya* 6.2.1–3 specifically uses *ekam evādvitīyam* and *īkṣaṇa* (willing) to *refute* Sāṃkhya’s dualism and insentient *pradhāna*.',
          },
          1: {
            trapName: 'Omission of Anti-Asadvāda Core',
            whyTempting:
              'If a student accepts II mistakenly and recognizes III, they might pick II and III.',
            refutation:
              'Statement I directly quotes *Chāndogya* 6.2.2 (*katham asataḥ saj jāyeta*), whereas II directly contradicts *advitīyam* ("without a second").',
          },
          3: {
            trapName: 'Uncritical Inclusion',
            whyTempting:
              'All three statements invoke genuine Sanskrit terms from the unit (*asataḥ saj jāyeta*, *ekam evādvitīyam*, *tad aikṣata*).',
            refutation:
              'Statement II reverses the meaning of *advitīyam*, which negates any co-material or auxiliary cause.',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Vācārambhaṇa and Śaṃkara’s Critique of Pariṇāma',
        sourceAnchor: 'Chāndogya Upaniṣad 6.1.4–6 & Śaṃkara-bhāṣya',
        stem: '**Assertion [A]:** In Śaṃkara’s *Chāndogya-bhāṣya* on 6.1.4, the formula *vācārambhaṇaṃ vikāro nāmadheyam* establishes that finite modifications (*vikāra*) possess no independent substantial reality apart from *Sat*.\n**Reason [R]:** According to Śaṃkara, *Sat* undergoes a real intrinsic self-transformation (*pariṇāma*) in which clay ceases to exist whenever a pot is formed.',
        stemHi: '**Assertion [A]:** *Chāndogya-bhāṣya* (6.1.4) में Śaṃkara कहते हैं कि *vācārambhaṇaṃ vikāro nāmadheyam* यह साबित करता है कि घड़े जैसे बदलावों (*vikāra*) का *Sat* से अलग कोई स्वतंत्र अस्तित्व नहीं है।\n**Reason [R]:** Śaṃkara के अनुसार *Sat* का सचमुच अंदरूनी रूपांतरण (*pariṇāma*) होता है, जिसमें घड़ा बनने पर मिट्टी खत्म हो जाती है।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is false, but [R] is true',
          '[A] is true, but [R] is false',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] गलत है, पर [R] सही है',
          '[A] सही है, पर [R] गलत है',
        ],
        correctIndex: 3,
        correctExplanation:
          '[A] is true: Śaṃkara reads *vācārambhaṇa* (6.1.4) as proving that *vikāras* have no substantial reality (*vastvantaratva*) separate from their substrate *Sat*. [R] is false: Śaṃkara rejects real *pariṇāma* of *Sat* (and clay obviously does *not* cease to exist when molded into a pot—rather *mṛttikety eva satyam*, clay alone remains the truth!).',
        teachingTakeaway:
          'For Śaṃkara, *vācārambhaṇa* grounds *vivarta* (dependent name-and-form appearance on unchanged *Sat*), never real mutation (*pariṇāma*) that destroys the cause.',
        explanationHi:
          '[A] बिल्कुल सही है क्योंकि Śaṃkara 6.1.4 में *vācārambhaṇa* से यही सिद्ध करते हैं कि बदलाव (*vikāras*) अपने आधार *Sat* से अलग कोई ठोस चीज़ नहीं हैं। लेकिन [R] गलत है क्योंकि Śaṃkara *Sat* के असली बदलाव (*pariṇāma*) को नहीं मानते और न ही घड़ा बनने से मिट्टी नष्ट होती है—उनके लिए यह *vivarta* (नाम-रूप का आभास) है।',
        distractorAnalysis: {
          0: {
            trapName: 'Pariṇāmavāda Confusion',
            whyTempting:
              'Because milk turning into curd is a common *Satkāryavāda* example in Sāṃkhya, students conflate Advaita’s *vācārambhaṇa* with *pariṇāma*.',
            refutation:
              'In *Chāndogya* 6.1.4 clay persists as clay (*mṛttikety eva satyam*) rather than turning into a completely transformed substance like curd, and Śaṃkara explicitly rejects real *pariṇāma* of immutable *Sat*.',
          },
          1: {
            trapName: 'Partial Realist Compromise',
            whyTempting:
              'Students recognizing [A] as clearly true sometimes hesitate to mark [R] false when [R] uses familiar causal language (*pariṇāma*).',
            refutation:
              '[R] makes two factual errors: Śaṃkara denies *pariṇāma* of *Sat*, and Uddālaka’s clay analogy explicitly shows clay *remains* real rather than ceasing when a pot appears.',
          },
          2: {
            trapName: 'Asatkāryavāda Inversion',
            whyTempting:
              'A Nyāya *Asatkāryavādin* believes a pot is a brand-new substance (*ārambhavāda*) distinct from clay.',
            refutation:
              '[A] accurately states Śaṃkara’s reading of *Chāndogya* 6.1.4, whereas Nyāya’s view is the exact *pūrvapakṣa* Uddālaka and Śaṃkara reject.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Trivṛtkaraṇa and the Chāndogya Illustrations (Dṛṣṭāntas)',
        sourceAnchor: 'Chāndogya Upaniṣad 6.3–6.14 (Radhakrishnan pp. 450–465)',
        stem: 'Which pairing accurately links a teaching in *Chāndogya Upaniṣad* Chapter 6 with its exact doctrinal point?',
        stemHi: '*Chāndogya Upaniṣad* के छठे अध्याय के किस दृष्टांत का उसके सही दार्शनिक अर्थ से सटीक मेल बैठता है?',
        options: [
          '*Salt dissolved in water* (6.13) — illustrates that *Sat* is imperceptible to gross senses yet uniformly pervades every empirical aspect',
          '*Trivṛtkaraṇa* (6.3–6.5) — teaches the fivefold combination (*pañcīkaraṇa*) of *ākāśa, vāyu, tejas, āpaḥ,* and *pṛthivī*',
          '*Rivers flowing into the ocean* (6.10) — proves that unenlightened souls permanently attain *mokṣa* upon death',
          '*Blindfolded traveler from Gandhāra* (6.14) — illustrates that self-study without any *ācārya* suffices to reach Brahman',
        ],
        optionsHi: [
          '*पानी में घुला नमक* (6.13) — दिखाता है कि *Sat* मोटी इंद्रियों को नहीं दिखता, फिर भी हर चीज़ में एक जैसा समाया रहता है',
          '*Trivṛtkaraṇa* (6.3–6.5) — *ākāśa, vāyu, tejas, āpaḥ* और *pṛthivī* के पांच हिस्सों में मिलने (*pañcīkaraṇa*) को सिखाता है',
          '*समुद्र में मिलती नदियां* (6.10) — साबित करता है कि अज्ञानी जीव भी मृत्यु के बाद पक्का *mokṣa* पा लेते हैं',
          '*गंधार का आंखों पर पट्टी बंधा मुसाफिर* (6.14) — बताता है कि बिना किसी *ācārya* के भी सिर्फ स्वाध्याय से *Brahman* मिल जाता है',
        ],
        correctIndex: 0,
        correctExplanation:
          'In *Chāndogya* 6.13, salt dissolved in water can neither be seen nor touched by hand, yet tasting from any surface or depth proves it pervades the whole—modeling how subtle *Sat* (*aṇiman*) pervades all reality despite escaping gross sense-perception.',
        teachingTakeaway:
          'Each *Chāndogya* 6 *dṛṣṭānta* carries a precise philosophical function: salt = invisible universal pervasion; banyan seed = subtle root; honey/rivers = unconscious merger; Gandhāra = necessity of an *ācārya*.',
        explanationHi:
          '*Chāndogya* 6.13 में पानी में घुला नमक न आंखों से दिखता है न हाथ से पकड़ा जाता है, पर ऊपर-नीचे कहीं से भी चखो तो नमकीन लगता है—यही बताता है कि सूक्ष्म *Sat* (*aṇiman*) न दिखते हुए भी हर कण में मौजूद है। बाकी विकल्प गलत हैं क्योंकि *trivṛtkaraṇa* 3 तत्वों का है, नदियों का उदाहरण गहरी नींद में अज्ञान-लय दिखाता है, और गंधार का मुसाफिर गुरु (*ācārya*) की ज़रूरत साबित करता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Pañcīkaraṇa Retrojection',
            whyTempting:
              'Later Advaita primers (*Vedāntasāra*, *Pañcadaśī*) focus heavily on fivefold *pañcīkaraṇa*.',
            refutation:
              '*Chāndogya* 6.3–6.5 explicitly teaches **trivṛtkaraṇa** (tripartition of *tejas*, *āpaḥ*, and *annam* alone—red, white, and black), NOT fivefold *pañcīkaraṇa*.',
          },
          2: {
            trapName: 'Unawakened-Merger Misreading',
            whyTempting:
              'Rivers losing individual names in the ocean sounds like final Advaitic liberation.',
            refutation:
              'Uddālaka explicitly contrasts 6.9–6.10: just as creatures merge into *Sat* in sleep or death *without knowing "I am Sat,"* they return again to become tiger, lion, or worm until awakened by *Tat Tvam Asi*.',
          },
          3: {
            trapName: 'Guru-Erasure Trap',
            whyTempting:
              'Students sometimes over-emphasize immediate intuition and overlook the Upaniṣad’s pedagogical conditions.',
            refutation:
              'Chāndogya 6.14.2 explicitly draws the moral: *ācāryavān puruṣo veda* ("only one who has a teacher knows")—just as the blindfolded traveler needed a knowledgeable guide to remove the bandage.',
          },
        },
      },
      {
        id: 'u1_q6',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Śaṃkara on Tat Tvam Asi and Sāmānādhikaraṇya',
        sourceAnchor: 'Chāndogya Upaniṣad 6.8.7 & Śaṃkara-bhāṣya',
        stem: 'How does Śaṃkara’s *Chāndogya-bhāṣya* interpret the predication *Tat Tvam Asi* ("That Thou Art") so that it avoids attributing finite suffering to Brahman while preserving non-duality?',
        stemHi: 'Śaṃkara अपने *Chāndogya-bhāṣya* में *Tat Tvam Asi* (‘वह तुम हो’) की व्याख्या कैसे करते हैं ताकि सीमित जीव के दुख *Brahman* पर न थोपे जाएं और अद्वैत भी बना रहे?',
        options: [
          'As a figurative ritual injunction (*upāsanā-vidhi*) telling Śvetaketu to pretend he is *Sat* during meditation',
          'As a *bhedābheda* union where Śvetaketu remains an eternally distinct dependent part inside a composite *Sat*',
          'Via co-referentiality (*sāmānādhikaraṇya*) that sublates the contradictory limiting adjuncts (*upādhis* such as *saṃsāritva*) to reveal the pure witness (*pratyagātman*) as non-different from *Sat*',
          'As establishing that physical food (*annam*) and mind (*manas*) are identical to ultimate *Tad Ekam*',
        ],
        optionsHi: [
          'ध्यान के एक रूपक नियम (*upāsanā-vidhi*) के रूप में, जो Śvetaketu से कहता है कि वह खुद को *Sat* मानने का अभ्यास करे',
          'एक *bhedābheda* मिलन के रूप में, जिसमें Śvetaketu हमेशा के लिए *Sat* का एक अलग आश्रित हिस्सा बना रहता है',
          'सह-निर्देश (*sāmānādhikaraṇya*) के ज़रिए, जो *saṃsāritva* जैसी विरोधी उपाधियों (*upādhis*) को हटाकर शुद्ध साक्षी (*pratyagātman*) को *Sat* से अभिन्न दिखाता है',
          'यह साबित करके कि स्थूल अन्न (*annam*) और मन (*manas*) ही सीधे अंतिम *Tad Ekam* हैं',
        ],
        correctIndex: 2,
        correctExplanation:
          'In his *Chāndogya-bhāṣya* on 6.8.7ff., Śaṃkara explains *Tat Tvam Asi* via *sāmānādhikaraṇya* (co-referentiality canceling opposing qualifiers): negating Śvetaketu’s superimposed *saṃsāritva* (sorrowful finite agency) and Brahman’s external creator-adjunct reveals their identical non-dual essence—the inner witness (*pratyagātman*) = *Sat*.',
        teachingTakeaway:
          '*Tat Tvam Asi* asserts real ontological identity by stripping incompatible *upādhis* (*apavāda*), NOT metaphorical meditation or part–whole composition.',
        explanationHi:
          '*Chāndogya-bhāṣya* (6.8.7 आदि) में Śaṃkara *Tat Tvam Asi* को *sāmānādhikaraṇya* से समझाते हैं, जो *Tvam* पर लगे दुखी सीमित कर्तापन (*saṃsāritva*) और *Tat* पर लगे बाहरी दूरी के भ्रम (*upādhis*) को काटकर (*apavāda*) दोनों के मूल चैतन्य की वास्तविक एकता प्रकट करता है। यह कोई काल्पनिक ध्यान (*upāsanā*) या हिस्सा-कुल का रिश्ता नहीं है।',
        distractorAnalysis: {
          0: {
            trapName: 'Mīmāṃsā Upāsanā Reduction',
            whyTempting:
              'Pūrva Mīmāṃsā routinely tries to convert Upaniṣadic *mahāvākyas* into injunctions to meditate (*upāsanā-vidhi*) because it thinks *siddhārtha* statements lack independent force.',
            refutation:
              'Śaṃkara fiercely rejects *upāsanā* here: pretending "I am Brahman" cannot cure real ignorance or remove sorrow, whereas direct factual knowledge (*vastutantra jñāna*) of identity destroys *avidyā*.',
          },
          1: {
            trapName: 'Viśiṣṭādvaita / Bhedābheda Shift',
            whyTempting:
              'Later schools like Rāmānuja’s *Viśiṣṭādvaita* interpret *Tat Tvam Asi* as soul-as-body/mode of Brahman rather than strict identity.',
            refutation:
              'Śaṃkara explicitly excludes *bheda* and part–whole composition in *ekam evādvitīyam* and *vācārambhaṇa*, defending pure *advaita* identity.',
          },
          3: {
            trapName: 'Subtle-Material Confabulation',
            whyTempting:
              'Chāndogya 6.5.4 states *annamayaṃ hi somya manaḥ* ("mind is made of food"), which is part of the same chapter.',
            refutation:
              'In *Chāndogya* 6.5–6.15, *manas*, *prāṇa*, and *vāk* belong to perishable *trivṛtkṛta* elements that merge back into *Sat* at death; *Tvam* ultimately points beyond *manas* to *Sat/Ātman*.',
          },
        },
      },

      // --- UNIT 2 (Keys: 1, 3, 0, 2, 1, 3) ---
      {
        id: 'u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Meaning of Syāt in Syādvāda',
        sourceAnchor: 'Syādvādamañjarī, Ch. 21–30 (Thomas 1960, pp. 129–165)',
        stem: 'In Malliṣeṇa’s *Syādvādamañjarī*, what is the exact grammatical and philosophical force of the particle *syāt* in propositions like *syād asti*?',
        stemHi: 'Malliṣeṇa की *Syādvādamañjarī* में *syād asti* जैसे वाक्यों में आए *syāt* शब्द का सटीक व्याकरणिक और दार्शनिक अर्थ क्या है?',
        options: [
          'It expresses tentative probability ("perhaps it exists"), warning that human reason can never attain certainty',
          'It is an indeclinable (*nipāta*) meaning *kathaṃcit* ("in a certain respect / conditionally"), indicating definite truth relative to a specified standpoint',
          'It expresses total illusion (*mithyātva*), showing all worldly statements are ultimately false',
          'It functions as an optative wish ("would that it existed!"), transforming metaphysics into ethical prayer',
        ],
        optionsHi: [
          'यह अनिश्चित संभावना (‘शायद यह है’) दिखाता है, जिससे पता चलता है कि इंसान की बुद्धि कभी पक्के सच तक नहीं पहुंच सकती',
          'यह *kathaṃcit* (‘किसी खास पहलू या शर्त से’) के अर्थ में एक अव्यय (*nipāta*) है, जो तय दृष्टिकोण से पक्का सच बताता है',
          'यह पूरे भ्रम (*mithyātva*) को दिखाता है, यानी दुनिया के सारे बयान आखिरकार झूठे हैं',
          'यह एक इच्छा सूचक प्रार्थना (‘काश ऐसा होता!’) की तरह काम करता है',
        ],
        correctIndex: 1,
        correctExplanation:
          'Malliṣeṇa explicitly clarifies that in *Syādvāda*, *syāt* is an indeclinable (*avyaya/nipāta*) synonymous with *kathaṃcit* ("in some respect," *quodammodo* in F. W. Thomas’s title), conveying **definite, certain truth** bounded by specific parameters (*svacatuṣṭaya* vs. *paracatuṣṭaya*), NOT doubt (*saṃśaya*).',
        teachingTakeaway:
          '*Syādvāda* is conditional epistemic precision, never skeptical agnosticism.',
        explanationHi:
          'Malliṣeṇa साफ करते हैं कि *Syādvāda* में *syāt* संदेह दिखाने वाली क्रिया नहीं बल्कि *kathaṃcit* (‘किसी खास नज़रिए से’) के अर्थ वाला एक अव्यय (*nipāta/avyaya*) है। इससे यह पक्का और निश्चित सच सामने आता है कि तय शर्तों (*svacatuṣṭaya*) में वस्तु वैसी ही है—इसलिए यह संदेहवाद या सापेक्षवाद बिल्कुल नहीं है।',
        distractorAnalysis: {
          0: {
            trapName: 'Saṃśayavāda (Skepticism) Trap',
            whyTempting:
              'In ordinary Sanskrit grammar, *syāt* is the third-person singular optative of *as* ("it may be / perhaps"), making English "maybe-ism" a notorious misreading.',
            refutation:
              'Malliṣeṇa directly refutes *saṃśaya* (doubt): *syāt* here is an indeclinable expressing *anekānta* qualification (*kathaṃcit*), so "the pot *syād asti*" is completely certain regarding its clay-nature.',
          },
          2: {
            trapName: 'Māyāvāda Projection',
            whyTempting:
              'Students equate multi-perspectival limits with Advaita’s dismissal of empirical claims as *mithyā*.',
            refutation:
              'Jainism is staunchly realist: external objects genuinely possess real attributes (*vastudharma*), and each qualified predicate truthfully reflects an objective facet.',
          },
          3: {
            trapName: 'Optative Mood Literalism',
            whyTempting:
              'Optative forms in Sanskrit express wish (*vidhi/liṅ*), tempting a purely grammatical guess.',
            refutation:
              'Jaina logicians explicitly reclassify *syāt* inside *Syādvāda* as a semantic particle (*avyaya*) marking respect (*prakāra*), not an optative wish.',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Anekāntavāda: Utpāda–Vyaya–Dhrauvya and Dravya–Paryāya',
        sourceAnchor: 'Syādvādamañjarī, Ch. 21–30 (Thomas 1960, pp. 129–165)',
        stem: 'According to *Anekāntavāda* as defended in *Syādvādamañjarī* (Ch. 21–30), how does a single real entity (*vastu*) combine permanence and change without contradiction?',
        stemHi: '*Syādvādamañjarī* (अध्याय 21–30) में समझाए गए *Anekāntavāda* के अनुसार, एक ही असली वस्तु (*vastu*) में स्थिरता और बदलाव बिना विरोधाभास के साथ कैसे रहते हैं?',
        options: [
          'Permanence belongs strictly to conventional illusion (*saṃvṛti*), while change belongs to ultimate reality (*paramārtha*)',
          'Half of the entity’s atoms remain frozen forever while the other half continually vanish',
          'Substance (*dravya*) changes into nothingness at every moment while modes (*paryāyas*) persist eternally',
          'As substance (*dravya*) it persists (*dhrauvya*), while through its sequential modes (*paryāya*) it undergoes origination (*utpāda*) and cessation (*vyaya*)',
        ],
        optionsHi: [
          'स्थिरता सिर्फ कामचलाऊ भ्रम (*saṃvṛti*) की चीज़ है, जबकि बदलाव अंतिम सच्चाई (*paramārtha*) है',
          'वस्तु के आधे परमाणु हमेशा जमे रहते हैं और बाकी आधे लगातार गायब होते रहते हैं',
          'मूल द्रव्य (*dravya*) हर पल शून्य में बदल जाता है, जबकि अवस्थाएं (*paryāyas*) हमेशा टिकी रहती हैं',
          'मूल द्रव्य (*dravya*) के रूप में वह टिकाऊ (*dhrauvya*) रहती है, और अपनी बदलती अवस्थाओं (*paryāya*) के ज़रिए उसमें उत्पत्ति (*utpāda*) और नाश (*vyaya*) होता है',
        ],
        correctIndex: 3,
        correctExplanation:
          'Following *Tattvārthasūtra* (*utpāda-vyaya-dhrauvya-yuktaṃ sat*), Malliṣeṇa demonstrates that every real entity integrates persisting substance (*dravya* = *dhrauvya*) with arising and perishing modes (*paryāya* = *utpāda* and *vyaya*), reconciling permanence and flux as inseparable aspects of one reality.',
        teachingTakeaway:
          '*Sat* in Jainism is triadic: origination (*utpāda*), cessation (*vyaya*), and persistence (*dhrauvya*) unified in *dravya–paryāya*.',
        explanationHi:
          '*Tattvārthasūtra* के सूत्र *utpāda-vyaya-dhrauvya-yuktaṃ sat* के आधार पर Malliṣeṇa दिखाते हैं कि हर असली वस्तु में मूल द्रव्य की स्थिरता (*dhrauvya*) और अवस्थाओं (*paryāya*) का आना-जाना (*utpāda-vyaya*) एक साथ रहता है। जैन दर्शन में *Sat* का मतलब ही इन तीनों का मेल है।',
        distractorAnalysis: {
          0: {
            trapName: 'Madhyamaka Two-Truths Borrowing',
            whyTempting:
              '*Saṃvṛti* and *paramārtha* are studied in Unit 3 right next to Unit 2.',
            refutation:
              'Jainism rejects the Buddhist reduction of permanence to *saṃvṛti*; both *dravya* and *paryāya* are mind-independent ontological realities.',
          },
          1: {
            trapName: 'Spatial Partition Fallacy',
            whyTempting:
              'Students imagine avoiding contradiction by splitting an object spatially into "permanent halves" and "changing halves."',
            refutation:
              'The gold in a melted ring is *wholly* permanent as gold-*dravya* and *wholly* modified in ring/necklace-*paryāya*; *dravya* and *paryāya* are aspectually inseparable, not spatially halved.',
          },
          2: {
            trapName: 'Dravya–Paryāya Reversal',
            whyTempting:
              'Contains the exact right Sanskrit terms (*dravya* and *paryāya*) with their predicates swapped.',
            refutation:
              'In Jaina metaphysics, *dravya* is the abiding substrate (*dhrauvya*), whereas *paryāya* denotes the arising and passing modal modifications (*utpāda-vyaya*).',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Saptabhaṅgī: Kramārpaṇa vs. Sahārpaṇa',
        sourceAnchor: 'Syādvādamañjarī, Ch. 21–30 (Thomas 1960, pp. 129–165)',
        stem: 'Examine the following statements regarding the sevenfold predication (*Saptabhaṅgī*) in Malliṣeṇa’s *Syādvādamañjarī*:\nI. The third predicate (*syād asti ca nāsti ca*) asserts existence and non-existence **successively** (*kramārpaṇa*).\nII. The fourth predicate (*syād avaktavyaḥ*) declares the object **inexpressible** because **simultaneous** presentation (*sahārpaṇa*) of affirmation and negation exceeds a single linguistic term.\nIII. *Avaktavya* means the object is completely unknowable by *pramāṇa* and falls outside all human cognition.\nWhich statements are correct?',
        stemHi: 'Malliṣeṇa की *Syādvādamañjarī* में सात-पक्षीय कथन (*Saptabhaṅgī*) के बारे में इन कथनों की जांच करें:\nI. तीसरा वाक्य (*syād asti ca nāsti ca*) होने और न होने को **बारी-बारी** (*kramārpaṇa*) बताता है।\nII. चौथा वाक्य (*syād avaktavyaḥ*) वस्तु को **अकथनीय** कहता है क्योंकि एक साथ (*sahārpaṇa*) ‘है’ और ‘नहीं है’ दोनों को एक ही शब्द से बोल पाना मुमकिन नहीं है।\nIII. *Avaktavya* का मतलब है कि वस्तु को किसी भी *pramāṇa* से जाना ही नहीं जा सकता और वह इंसानी समझ से बिल्कुल बाहर है।\nकौन-से कथन सही हैं?',
        options: ['I and II only', 'II and III only', 'I and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II और III सभी',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements I and II accurately explain the key structural distinction preventing Bhaṅga 3 and Bhaṅga 4 from being redundant: *kramārpaṇa* (successive focus → *asti ca nāsti ca*) vs. *sahārpaṇa* (simultaneous intent → *avaktavya*). Statement III is false: Malliṣeṇa explicitly insists *avaktavya* means *not expressible in a single simultaneous word*, NOT unknowable (*aprameya*)—every facet remains fully cognizable by *pramāṇa*!',
        teachingTakeaway:
          'Bhaṅga 3 = *kramārpaṇa*; Bhaṅga 4 = *sahārpaṇa*; and *avaktavya* is a limit of linear speech, never agnosticism.',
        explanationHi:
          'कथन I और II बिल्कुल सही हैं और यही तीसरे *bhaṅga* (*kramārpaṇa*, क्रम से कहना) और चौथे *bhaṅga* (*sahārpaṇa*, एक साथ इरादा करना) के बीच का फर्क समझाते हैं ताकि दोनों एक जैसे न लगें। कथन III गलत है क्योंकि *avaktavya* केवल भाषा की सीधी एक-रेखीय सीमा दिखाता है, अज्ञेयवाद (*agnosticism*) नहीं।',
        distractorAnalysis: {
          1: {
            trapName: 'Ineffability Mysticism Trap',
            whyTempting:
              '"Inexpressible" (*avaktavya*) often sounds like Advaita’s *anirvacanīya* or mystical unknowability.',
            refutation:
              'Malliṣeṇa rejects absolute ineffability (*sarvathā avaktavya*): if it were literally unknowable/unspeakable, you couldn’t even state the fourth *bhaṅga*! It is specifically *simultaneous* expression that fails.',
          },
          2: {
            trapName: 'Missing Sahārpaṇa Mechanism',
            whyTempting:
              'Accepting I while misreading *avaktavya* as absolute unknowability leads to selecting I and III.',
            refutation:
              'Statement II supplies the exact canonical mechanism (*sahārpaṇa*) generating *avaktavya*, whereas III contradicts Jaina realism.',
          },
          3: {
            trapName: 'All-True Default Bias',
            whyTempting:
              'Both I and II look clearly scholarly, tempting students to assume III follows from *avaktavya*.',
            refutation:
              'In Jaina epistemology, *pramāṇa* grasps reality *directly*; speech alone falters when forced to fuse affirmative and negative intentions into one simultaneous word.',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Refutation of Virodha via Svacatuṣṭaya and Paracatuṣṭaya',
        sourceAnchor: 'Syādvādamañjarī, Ch. 21–30 (Thomas 1960, pp. 129–165)',
        stem: '**Assertion [A]:** Malliṣeṇa maintains that affirming both *syād asti* and *syān nāsti* of the same pot does not violate the Law of Non-Contradiction (*avirodha*).\n**Reason [R]:** Existence (*asti*) is predicated strictly with reference to the pot’s *svacatuṣṭaya* (own substance, place, time, and nature), whereas non-existence (*nāsti*) is predicated strictly with reference to *paracatuṣṭaya* (other substance, place, time, and nature).',
        stemHi: '**Assertion [A]:** Malliṣeṇa का मानना है कि एक ही घड़े के बारे में *syād asti* और *syān nāsti* दोनों कहने से विरोधाभास का नियम (*avirodha*) नहीं टूटता।\n**Reason [R]:** होना (*asti*) घड़े के अपने *svacatuṣṭaya* (अपना द्रव्य, जगह, समय, स्वभाव) के हिसाब से कहा जाता है, जबकि न होना (*nāsti*) दूसरे के *paracatuṣṭaya* (दूसरा द्रव्य, जगह, समय, स्वभाव) के हिसाब से कहा जाता है।',
        options: [
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is true, but [R] is false',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          '[A] is false, but [R] is true',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] सही है, पर [R] गलत है',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] गलत है, पर [R] सही है',
        ],
        correctIndex: 2,
        correctExplanation:
          'Both [A] and [R] are true, and [R] gives the exact logical reason why *Syādvāda* avoids *virodha*: contradiction requires affirming and denying the same predicate in the *identical respect*, whereas *syād asti* holds under *svacatuṣṭaya* (e.g., clay-substance, present locus/time, pot-form) and *syān nāsti* holds under *paracatuṣṭaya* (e.g., gold, elsewhere, cloth-form).',
        teachingTakeaway:
          'Distinct respects (*svacatuṣṭaya* vs. *paracatuṣṭaya*) dissolve the *virodha* objection against *Saptabhaṅgī*.',
        explanationHi:
          'दोनों कथन सही हैं और [R] ठीक-ठीक बताता है कि *Syādvāda* में *virodha* क्यों नहीं होता: विरोधाभास तब होता जब एक ही पहलू से हाँ और ना कहा जाए, जबकि यहां हाँ *svacatuṣṭaya* के लिए और ना *paracatuṣṭaya* के लिए है। अलग-अलग पहलुओं की वजह से *Saptabhaṅgī* पूरी तरह तर्कसंगत बनी रहती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Explanatory Disconnect Error',
            whyTempting:
              'Students sometimes assume *avirodha* depends purely on chronological change rather than the fourfold respect-matrix.',
            refutation:
              'Even at a *single instant*, a pot *is* via *svacatuṣṭaya* and *is not* via *paracatuṣṭaya*—so [R] directly explains [A].',
          },
          1: {
            trapName: 'Catuṣṭaya Denial',
            whyTempting:
              'Students may confuse *svacatuṣṭaya* with Madhyamaka *catuṣkoṭi* and doubt whether Jainism uses it.',
            refutation:
              'The fourfold determinant (*dravya, kṣetra, kāla, bhāva*) divided into *sva-* and *para-catuṣṭaya* is the classic Jaina explanation of *bhaṅgas* 1 and 2.',
          },
          3: {
            trapName: 'Dialetheist Misreading',
            whyTempting:
              'Modern paraconsistent interpreters sometimes treat *Saptabhaṅgī* as accepting true contradictions.',
            refutation:
              'Malliṣeṇa explicitly insists *Syādvāda* is *free of contradiction* (*avirodha*) precisely by disambiguating respects via *svacatuṣṭaya* and *paracatuṣṭaya*.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Nayavāda, Pramāṇa, and Diagnosis of Ekāntavāda',
        sourceAnchor: 'Syādvādamañjarī, Ch. 21–30 (Thomas 1960, pp. 129–165)',
        stem: 'In Jaina *Nayavāda* as discussed by Malliṣeṇa, how do Advaita Vedānta’s pure-Being monism and Buddhist momentariness (*kṣaṇikatva*) arise as philosophical errors?',
        stemHi: 'Malliṣeṇa के *Nayavāda* के अनुसार, Advaita Vedānta का शुद्ध-सत्ता एकत्ववाद और बौद्धों का क्षणिकवाद (*kṣaṇikatva*) दार्शनिक गलती के रूप में कैसे पैदा होते हैं?',
        options: [
          'They rely entirely on sensory hallucinations that capture zero real features of the universe',
          'They absolutize valid partial standpoints—*Saṃgraha / Dravyārthika-naya* (Advaita) and *Ṛjusūtra / Paryāyārthika-naya* (Buddhism)—into exclusive dogmas (*ekāntavāda / nayābhāsa*)',
          'They mistake *pramāṇa* (complete knowledge) for *saptabhaṅgī* by adding too many conditions',
          'They confuse *jīva* with *pudgala* while completely rejecting all epistemic standpoints',
        ],
        optionsHi: [
          'वे पूरी तरह इंद्रियों के धोखे पर टिके हैं जिनमें दुनिया की कोई भी सच्ची बात पकड़ में नहीं आती',
          'वे सही आंशिक दृष्टिकोणों—*Saṃgraha / Dravyārthika-naya* (Advaita) और *Ṛjusūtra / Paryāyārthika-naya* (बौद्ध धर्म)—को ही एकमात्र पूरा सच (*ekāntavāda / nayābhāsa*) मान लेते हैं',
          'वे बहुत ज़्यादा शर्तें जोड़कर *pramāṇa* (पूरे ज्ञान) को ही *saptabhaṅgī* समझ बैठते हैं',
          'वे *jīva* और *pudgala* में गड़बड़ी करके सभी ज्ञान-दृष्टिकोणों को खारिज कर देते हैं',
        ],
        correctIndex: 1,
        correctExplanation:
          'Jainism diagnoses rival systems sympathetically yet firmly: each captures a partial truth (*naya*). Advaita inflates *Dravyārthika / Saṃgraha-naya* (focusing exclusively on pure universal Being) into *Saṃgraha-nayābhāsa*, while Buddhism inflates *Paryāyārthika / Ṛjusūtra-naya* (focusing solely on the fleeting present mode) into *Ṛjusūtra-nayābhāsa*.',
        teachingTakeaway:
          'A valid *naya* becomes a *nayābhāsa* the moment it excludes all complementary standpoints (*ekāntavāda*).',
        explanationHi:
          'जैन दर्शन विरोधी मतों को पूरी तरह झूठा कहने के बजाय बताता है कि हर मत एक आंशिक सच (*naya*) को पकड़ता है: Advaita केवल टिकाऊ सत्ता वाले *Dravyārthika / Saṃgraha-naya* को और बौद्ध मत केवल बदलती अवस्था वाले *Paryāyārthika / Ṛjusūtra-naya* को पूरा सच मान बैठता है, जिससे वे *nayābhāsa* (एकतरफा भ्रम) बन जाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Total Dismissal Fallacy',
            whyTempting:
              'Polemical debates often dismiss rivals as 100% blind.',
            refutation:
              'Jaina *Nayavāda* is famous precisely for acknowledging that rival *darśanas* reflect real partial aspects (*ekadeśa*), erring only through exclusivity ("only this").',
          },
          2: {
            trapName: 'Excess-Condition Reversal',
            whyTempting:
              'Uses the authentic contrast between *pramāṇa* and *saptabhaṅgī*.',
            refutation:
              'Advaita and Buddhism err by dropping *syāt* (unconditional *ekāntavāda*), NOT by adding too many conditions.',
          },
          3: {
            trapName: 'Materialism Conflation',
            whyTempting:
              'Confusing *jīva* with *pudgala* describes Cārvāka materialism (*dehātmavāda*).',
            refutation:
              'Neither Advaita nor Madhyamaka/Buddhism identifies *jīva* with *pudgala* matter; their error in Jaina diagnosis is absolutizing *dravyārthika* vs. *paryāyārthika* standpoints.',
          },
        },
      },
      {
        id: 'u2_q6',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Primary-Text',
        topic: 'Jaina Theory of Jīva: Upayoga and Svadehaparimāṇa',
        sourceAnchor: 'Syādvādamañjarī, Ch. 21–30 (Thomas 1960, pp. 129–165)',
        stem: 'How does the Jaina concept of *Jīva* defend *svadehaparimāṇa* (coextensiveness with the physical body) against the Vedāntic/Nyāya objection that anything varying in size must be perishable (*anitya*)?',
        stemHi: 'जैन दर्शन का *Jīva* सिद्धांत *svadehaparimāṇa* (शरीर के आकार के बराबर होने) को इस Advaita/Nyāya आपत्ति से कैसे बचाता है कि जिसका आकार घटता-बढ़ता है वह नाशवान (*anitya*) होना चाहिए?',
        options: [
          'By asserting that the *Jīva* is actually a subtle physical lump of *pudgala* (matter) destroyed and recreated at each rebirth',
          'By retreating to Nyāya’s view that the soul is all-pervading (*vibhu*) and only seems body-sized due to *manas*',
          'By denying that *Jīva* ever experiences karma or occupies space in any mode whatsoever',
          'By distinguishing *dravya* from *paryāya*: contraction and expansion (*saṃkoca-vikāsa*) of immaterial *pradeśas* (like lamplight filling different rooms) are modal changes preserving an indestructible, inherently conscious (*upayoga*) substance (*pariṇāmi-nitya*)',
        ],
        optionsHi: [
          'यह मानकर कि *Jīva* असल में *pudgala* (जड़ पदार्थ) का एक सूक्ष्म गोला है जो हर जन्म में टूटकर दोबारा बनता है',
          'Nyāya के इस मत पर लौटकर कि आत्मा सर्वव्यापी (*vibhu*) है और केवल *manas* की वजह से शरीर जितनी दिखती है',
          'इस बात से इनकार करके कि *Jīva* कभी कर्म भोगता है या किसी भी रूप में कोई स्थान घेरता है',
          '*dravya* और *paryāya* में फर्क करके: अभौतिक *pradeśas* का सिकुड़ना-फैलना (*saṃkoca-vikāsa*, जैसे दीये की रोशनी का कमरे भर में फैलना) केवल अवस्था का बदलाव है, जिससे चेतन (*upayoga*) और टिकाऊ (*pariṇāmi-nitya*) मूल आत्मा अटूट रहती है',
        ],
        correctIndex: 3,
        correctExplanation:
          'Malliṣeṇa answers the *anitya* objection via *pariṇāmi-nityatva* and the lamp analogy (*pradīpavat*): the *jīva* is immaterial (*amūrta*) and inherently conscious (*upayoga*), possessing *asaṃkhyeya-pradeśas* whose contraction and expansion across bodies (ant to elephant) alter only its modal arrangement (*paryāya*), without adding, splitting, or destroying its soul-substance (*dravya*).',
        teachingTakeaway:
          'Jaina *Jīva* is *amūrta*, *upayoga*-defined, *pariṇāmi-nitya*, and *svadehaparimāṇa*—neither Cārvāka body-matter nor Nyāya *vibhu*.',
        explanationHi:
          'Malliṣeṇa *pariṇāmi-nityatva* और दीये के उदाहरण (*pradīpavat*) से जवाब देते हैं कि *Jīva* अभौतिक (*amūrta*) और चेतन (*upayoga*) है, और उसके अनगिनत *pradeśas* बिना आत्मा को तोड़े कमरे में फैली रोशनी की तरह छोटे या बड़े शरीर में ढल जाते हैं। इसलिए वह न Cārvāka के शरीर-पदार्थ जैसा है और न Nyāya के सर्वव्यापी *vibhu* जैसा।',
        distractorAnalysis: {
          0: {
            trapName: 'Cārvāka Materialism Confusion',
            whyTempting:
              'Being "body-sized" makes students assume *jīva* is made of bodily matter (*pudgala*).',
            refutation:
              'Jainism categorizes *jīva* sharply against *ajīva* (*pudgala*); *jīva* is an eternal *amūrta* conscious substance that merely *co-extends* with its karmic body without turning into matter.',
          },
          1: {
            trapName: 'Nyāya-Vaiśeṣika Capitulation',
            whyTempting:
              'Nyāya explains localized experience via *manas* inside an all-pervading (*vibhu*) soul.',
            refutation:
              'Jainism explicitly rejects *vibhu* souls because an omnipresent soul would be entangled everywhere at once and could not explain genuine bodily action and movement.',
          },
          2: {
            trapName: 'Sāṃkhya Puruṣa Assimilation',
            whyTempting:
              'Sāṃkhya’s *puruṣa* is non-spatial and untouched by karma/activity.',
            refutation:
              'Unlike Sāṃkhya’s inactive witness, the Jaina *jīva* is genuinely *kartā* (agent) and *bhoktā* (experiencer) attracting and shedding real karmic *pudgala*.',
          },
        },
      },

      // --- UNIT 3 (Keys: 2, 0, 1, 3, 0, 1) ---
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Madhyamaka Meaning of Śūnyatā and Niḥsvabhāvatā',
        sourceAnchor: 'MMK Ch. 1 & Prasannapadā (Sprung 1979, pp. 32–44)',
        stem: 'In Nāgārjuna’s *Mūlamadhyamakakārikā* and Candrakīrti’s *Prasannapadā* (Ch. 1), what does *śūnyatā* ("emptiness") fundamentally signify?',
        stemHi: 'Nāgārjuna की *Mūlamadhyamakakārikā* और Candrakīrti की *Prasannapadā* (अध्याय 1) में *śūnyatā* (‘शून्यता’) का असली मतलब क्या है?',
        options: [
          'Absolute nihilism (*ucchedavāda*): nothing exists at all, and moral karma or empirical causes are illusions',
          'A hidden transcendent cosmic substrate underlying appearances, equivalent to Upaniṣadic *Sat*',
          'Universal *niḥsvabhāvatā*—the complete absence of intrinsic, independent essence (*svabhāva*) in all entities precisely because they arise dependently (*pratītyasamutpāda*)',
          'Pure subjective idealism holding that external tables exist solely inside an eternal creator mind',
        ],
        optionsHi: [
          'पूर्ण नास्तिवाद (*ucchedavāda*): कुछ भी अस्तित्व में नहीं है, और कर्म या सांसारिक कारण सब धोखा हैं',
          'दिखावे के पीछे छिपा एक परम ब्रह्मांडीय आधार, जो उपनिषदों के *Sat* के बराबर है',
          'सभी चीज़ों में अपने स्वतंत्र, अनबने स्वभाव (*svabhāva*) का पूरी तरह अभाव (*niḥsvabhāvatā*), ठीक इसलिए क्योंकि हर चीज़ शर्तों पर निर्भर होकर पैदा होती है (*pratītyasamutpāda*)',
          'शुद्ध आत्मनिष्ठ विज्ञानवाद, जो मानता है कि बाहरी मेज़ें सिर्फ किसी नित्य सृष्टिकर्ता मन के अंदर मौजूद हैं',
        ],
        correctIndex: 2,
        correctExplanation:
          'For Nāgārjuna and Candrakīrti, *śūnyatā* means **niḥsvabhāvatā** (lack of intrinsic, uncreated, independent essence *svabhāva*), which is *identical in import* to *pratītyasamutpāda*. Far from destroying everyday reality (nihilism), emptiness of *svabhāva* is the *necessary condition* for conventional causality, change, and liberation.',
        teachingTakeaway:
          '*Śūnyatā* = *Niḥsvabhāvatā* = *Pratītyasamutpāda* (never nihilism and never a secret cosmic Absolute).',
        explanationHi:
          'Nāgārjuna और Candrakīrti के लिए *śūnyatā* का अर्थ **niḥsvabhāvatā** (स्वतंत्र *svabhāva* से खाली होना) है, जो असल में *pratītyasamutpāda* का ही दूसरा नाम है। यह रोज़मर्रा के संसार या नैतिकता को खत्म करने वाला नास्तिवाद नहीं है, बल्कि इसी खालीपन की वजह से कारण-कार्य और बदलाव मुमकिन हो पाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Nihilist (*Ucchedavāda*) Misreading',
            whyTempting:
              'Essentialist *pūrvapakṣins* inside *Prasannapadā* routinely accuse Nāgārjuna of denying existence altogether.',
            refutation:
              'Candrakīrti refutes this repeatedly: *śūnyatā* denies *svabhāva* (intrinsic essence), NOT conventional existence (*saṃvṛti-satya*), causal efficacy, or moral practice.',
          },
          1: {
            trapName: 'Vedāntic Absolutization Trap',
            whyTempting:
              'Because *Nāsadīya-sūkta* and *Chāndogya* are in Unit 1, students sometimes read *śūnyatā* as just another name for *Brahman/Tad Ekam*.',
            refutation:
              'Candrakīrti explicitly guards against reifying emptiness into a hidden essence or Absolute substratum; emptiness itself is empty of *svabhāva*.',
          },
          3: {
            trapName: 'Yogācāra Conflation',
            whyTempting:
              'Yogācāra Buddhism (*Vijñānavāda*) critiques external realism by centering *citta/vijñāna*.',
            refutation:
              'Madhyamaka denies *svabhāva* equally to external objects *and* internal mind/consciousness (*vijñāna*), refusing mind-only essentialism.',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Maṅgalācaraṇa: Eight Negations and Prapañcopaśama',
        sourceAnchor: 'MMK Dedicatory Verses & Prasannapadā Ch. 1 (Sprung pp. 32–44)',
        stem: 'Which pair accurately characterizes the **Eight Negations (*aṣṭa-niṣedha*)** qualifying *pratītyasamutpāda* at the opening of the *Mūlamadhyamakakārikā* as explained in *Prasannapadā* Ch. 1?',
        stemHi: '*Prasannapadā* अध्याय 1 में बताए गए *Mūlamadhyamakakārikā* के शुरुआती **आठ निषेधों (*aṣṭa-niṣedha*)** का सही जोड़ा कौन-सा है जो *pratītyasamutpāda* की विशेषता बताते हैं?',
        options: [
          '*Anirodham anutpādam* (no cessation, no arising), *anucchedam aśāśvatam* (no annihilation, no permanence), *anekārtham anānārtham* (no unity, no plurality), *anāgamam anirgamam* (no coming, no going)',
          'No perception, no inference, no comparison, no testimony, no postulation, no non-apprehension, no memory, no doubt',
          'No *jīva*, no *ajīva*, no *āsrava*, no *bandha*, no *saṃvara*, no *nirjarā*, no *mokṣa*, no *pudgala*',
          'No *sat*, no *asat*, no *tejas*, no *āpaḥ*, no *annam*, no *manas*, no *prāṇa*, no *vāk*',
        ],
        optionsHi: [
          '*Anirodham anutpādam* (न नाश, न उत्पत्ति), *anucchedam aśāśvatam* (न पूर्ण समाप्ति, न नित्यता), *anekārtham anānārtham* (न एकता, न अनेकता), *anāgamam anirgamam* (न आना, न जाना)',
          'न प्रत्यक्ष, न अनुमान, न उपमान, न शब्द, न अर्थापत्ति, न अनुपलब्धि, न स्मृति, न संशय',
          'न *jīva*, न *ajīva*, न *āsrava*, न *bandha*, न *saṃvara*, न *nirjarā*, न *mokṣa*, न *pudgala*',
          'न *sat*, न *asat*, न *tejas*, न *āpaḥ*, न *annam*, न *manas*, न *prāṇa*, न *vāk*',
        ],
        correctIndex: 0,
        correctExplanation:
          'The two opening *Maṅgalācaraṇa* verses of MMK explicitly define *pratītyasamutpāda*—revered as the stilling of conceptual proliferation (*prapañcopaśama*)—through four paired negations: *anirodham anutpādam, anucchedam aśāśvatam, anekārtham anānārtham, anāgamam anirgamam*.',
        teachingTakeaway:
          'The Eight Negations dismantle every essentialist extreme (change/stasis, annihilation/eternity, monism/pluralism, motion of essences) in one stroke.',
        explanationHi:
          'MMK के शुरुआती मंगलाचरण श्लोकों में *pratītyasamutpāda* को *prapañcopaśama* (मानसिक प्रपंच को शांत करने वाला) कहते हुए इन्हीं चार जोड़ों—निरोध/उत्पाद, उच्छेद/शाश्वत, एकार्थ/नानार्थ, आगमन/निर्गमन—के निषेध से समझाया गया है। ये आठ निषेध एक झटके में सत्तावाद और नास्तिवाद के हर अतिवादी दावे को तोड़ देते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Mīmāṃsā Pramāṇa Substitution',
            whyTempting:
              'Bhāṭṭa Mīmāṃsā accepts six *pramāṇas*, making an epistemic list look classical.',
            refutation:
              'Those are epistemological means of knowledge from Bhāṭṭa Mīmāṃsā/Advaita, not Nāgārjuna’s Eight Negations of *pratītyasamutpāda*.',
          },
          2: {
            trapName: 'Jaina Tattva List Swap',
            whyTempting:
              'Lists authentic Sanskrit categories (*jīva, ajīva, āsrava, bandha...*) studied in Unit 2.',
            refutation:
              'Those are Jaina ontological/soteriological categories (*tattvas*), completely unrelated to the opening verses of MMK.',
          },
          3: {
            trapName: 'Chāndogya Cosmology Mix-Up',
            whyTempting:
              'Borrows authentic elements (*tejas, āpaḥ, annam, manas...*) from Unit 1.',
            refutation:
              'Those belong to *Chāndogya Upaniṣad* 6.2–6.5, not Nāgārjuna’s *Maṅgalācaraṇa*.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Catuṣkoṭi of Causation in MMK 1.1',
        sourceAnchor: 'MMK 1.1 & Prasannapadā Ch. 1 (Sprung pp. 44–58)',
        stem: 'Consider the following statements on Nāgārjuna’s refutation of causal origination in **MMK 1.1** (*na svato nāpi parato na dvābhyāṃ nāpy ahetutaḥ*):\nI. Self-origination (*svataḥ*) is rejected against Sāṃkhya because an already existing effect would have no need to arise again and would invite infinite regress.\nII. Other-origination (*parataḥ*) is rejected because if intrinsic "otherness" (*parabhāva*) sufficed for causation, anything (even darkness from a lamp) could arise from anything.\nIII. Acausal origination (*ahetutaḥ*) is praised by Candrakīrti as the true ultimate meaning of *śūnyatā*.\nWhich statements are correct?',
        stemHi: '**MMK 1.1** (*na svato nāpi parato na dvābhyāṃ nāpy ahetutaḥ*) में Nāgārjuna के कारण-खंडन पर इन कथनों की जांच करें:\nI. Sāṃkhya के खिलाफ खुद से उत्पत्ति (*svataḥ*) को नकारा गया क्योंकि जो फल पहले से है, उसका फिर से पैदा होना बेकार है और अनंत सिलसिला (*anavasthā*) लाएगा।\nII. दूसरे से उत्पत्ति (*parataḥ*) को इसलिए नकारा गया क्योंकि अगर सिर्फ ‘दूसरापन’ (*parabhāva*) काफी होता, तो किसी भी चीज़ (जैसे दीये से अंधेरा) से कुछ भी निकल आता।\nIII. Candrakīrti बिना कारण के उत्पत्ति (*ahetutaḥ*) को *śūnyatā* के असली परम अर्थ के रूप में सराहते हैं।\nकौन-से कथन सही हैं?',
        options: ['I only', 'I and II only', 'II and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I',
          'केवल I और II',
          'केवल II और III',
          'I, II और III सभी',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements I and II faithfully reconstruct *Prasannapadā*’s arguments against *svataḥ* (Sāṃkhya *satkāryavāda*) and *parataḥ* (Nyāya/Abhidharma *parabhāva*). Statement III is false: MMK 1.1 explicitly **refutes** *ahetutaḥ* ("nor without a cause") because acausalism destroys empirical order and effort; *śūnyatā* is *dependent origination* (*pratītyasamutpāda*), the opposite of acausalism!',
        teachingTakeaway:
          'Refuting essentialist causes (*svataḥ/parataḥ*) never endorses acausalism (*ahetutaḥ*)—all four corners of *catuṣkoṭi* are negated.',
        explanationHi:
          'कथन I और II *Prasannapadā* में Sāṃkhya (*satkāryavāda*) और Nyāya/Abhidharma (*parabhāva*) के खिलाफ दिए गए असली तर्कों को दिखाते हैं। कथन III बिल्कुल गलत है क्योंकि MMK 1.1 साफ तौर पर *ahetutaḥ* (‘और न ही बिना कारण के’) को भी खारिज करता है—यानी *catuṣkoṭi* के चारों कोने नकारे जाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Under-Selection of Parataḥ Critique',
            whyTempting:
              'Students may worry that rejecting *parataḥ* violates everyday observation of seeds producing sprouts.',
            refutation:
              'Candrakīrti explicitly shows *parataḥ* fails *precisely under essentialism* (where seed and sprout are intrinsically alien *parabhāvas*), leaving conventional dependence untouched.',
          },
          2: {
            trapName: 'Acausalism = Emptiness Confusion',
            whyTempting:
              'Hearing that Nāgārjuna denies causal essences can tempt students to think things happen "without causes" (*ahetutaḥ*).',
            refutation:
              'The fourth horn of MMK 1.1 (*nāpy ahetutaḥ*) explicitly rejects uncaused arising; Madhyamaka champions conventional conditionality (*idampratyayatā*).',
          },
          3: {
            trapName: 'Missing the Fourth Koṭi',
            whyTempting:
              'Students see "ahetutaḥ" and assume any anti-essentialist accepts no-cause.',
            refutation:
              'All four positions (*svataḥ, parataḥ, dvābhyām, ahetutaḥ*) are equally negated in MMK 1.1.',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'MMK 1.3 and 1.6: Svabhāva, Parabhāva, and Conditionality',
        sourceAnchor: 'MMK 1.3, 1.6 & Prasannapadā Ch. 1 (Sprung pp. 58–66)',
        stem: 'In **MMK 1.3** and **MMK 1.6**, how does Nāgārjuna dismantle the Ābhidharmika claim that entities arise dependent on external conditions (*pratyayas*)?',
        stemHi: '**MMK 1.3** और **MMK 1.6** में Nāgārjuna Ābhidharmikas के इस दावे को कैसे तोड़ते हैं कि चीज़ें बाहरी शर्तों (*pratyayas*) के सहारे पैदा होती हैं?',
        options: [
          'He concedes that entities lack *svabhāva* only so he can prove they possess *parabhāva* (intrinsic other-nature)',
          'He argues that *pratyayas* produce effects only through an eternal invisible potency called *apūrva*',
          'He maintains that only non-existent (*asat*) effects can receive causal assistance, whereas existent (*sat*) ones cannot',
          'He demonstrates (1.3) that because no *svabhāva* exists in conditions, *parabhāva* cannot exist either, and (1.6) that neither an existent nor a non-existent entity can coherently take a condition',
        ],
        optionsHi: [
          'वे सिर्फ इसलिए *svabhāva* को नकारते हैं ताकि साबित कर सकें कि चीज़ों में *parabhāva* (दूसरा स्वतंत्र स्वभाव) होता है',
          'वे तर्क देते हैं कि *pratyayas* केवल *apūrva* नाम की एक नित्य अदृश्य शक्ति के ज़रिए फल देते हैं',
          'वे मानते हैं कि केवल गैर-मौजूद (*asat*) फल ही कारण की मदद ले सकते हैं, मौजूद (*sat*) नहीं',
          'वे दिखाते हैं (1.3) कि शर्तों के अंदर *svabhāva* न होने से *parabhāva* भी नहीं टिक सकता, और (1.6) कि न तो पहले से मौजूद (*sat*) और न ही बिल्कुल न मौजूद (*asat*) फल किसी शर्त को अपना सकता है',
        ],
        correctIndex: 3,
        correctExplanation:
          'MMK 1.3 states: *na hi svabhāvo bhāvānāṃ pratyayādiṣu vidyate | avidyamāne svabhāve parabhāvo na vidyate* (without *svabhāva*, *parabhāva* itself vanishes, since *parabhāva* is simply the *svabhāva* of an "other"). MMK 1.6 adds: *naivāsato naiva sataḥ pratyayo ’rthasya yujyate*—an existent entity needs no condition, while a non-existent entity has nothing for a condition to belong to.',
        teachingTakeaway:
          'Denying *svabhāva* automatically collapses *parabhāva* (MMK 1.3), and neither *sat* nor *asat* can enter an essence-bearing causal relation (MMK 1.6).',
        explanationHi:
          'MMK 1.3 कहता है कि शर्तों के भीतर किसी चीज़ का *svabhāva* नहीं दिखता, और बिना *svabhāva* के *parabhāva* (जो आखिर दूसरे का ही *svabhāva* है) भी नहीं हो सकता। आगे MMK 1.6 दिखाता है कि अगर फल पहले से *sat* है तो उसे शर्त क्यों चाहिए, और *asat* है तो वह किसका सहारा लेगा—इस तरह दोनों स्थितियां गिर जाती हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Parabhāva Survival Trap',
            whyTempting:
              'Students misread "not *svabhāva*" as leaving "dependent *parabhāva*" intact as a positive category.',
            refutation:
              'MMK 1.3’s second half literally refutes this: *avidyamāne svabhāve parabhāvo na vidyate*—when own-essence is absent, other-essence does not exist either!',
          },
          1: {
            trapName: 'Cross-Unit Term Intrusion',
            whyTempting:
              '*Apūrva* solves causal time-gaps in Unit 4 (Mīmāṃsā).',
            refutation:
              '*Apūrva* is a Mīmāṃsā category bridging Vedic ritual to future fruit, never a Madhyamaka explanation of *pratyayas*.',
          },
          2: {
            trapName: 'Asatkāryavāda Half-Concession',
            whyTempting:
              'Nyāya *Asatkāryavāda* argues conditions act precisely to bring a non-existent effect into being.',
            refutation:
              'MMK 1.6 explicitly rejects *both* alternatives (*naivāsato naiva sataḥ*): if the effect is *asat*, "whose condition is it?" (*kasya pratyayaḥ*)—a non-entity cannot be helped!',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Critique of the Four Pratyayas (MMK 1.2, 1.7–1.14)',
        sourceAnchor: 'MMK 1.2, 1.7–1.14 & Prasannapadā Ch. 1 (Sprung pp. 58–75)',
        stem: '**Assertion [A]:** In MMK 1.7–1.14, Nāgārjuna concludes that conditions (*hetu, ālambana, samanantara, adhipati*) are ultimately indistinguishable from non-conditions (*apratyayāḥ*) as far as producing essence-bearing effects (*phala*) goes.\n**Reason [R]:** Because the effect exists neither inside any single condition nor inside all conditions combined, and neither an un-ceased nor a ceased state can exercise essence-bearing causal power (*kriyā*).',
        stemHi: '**Assertion [A]:** MMK 1.7–1.14 में Nāgārjuna निष्कर्ष निकालते हैं कि अगर *svabhāva* वाला फल (*phala*) पैदा करने की बात हो, तो चारों शर्तें (*hetu, ālambana, samanantara, adhipati*) और गैर-शर्तें (*apratyayāḥ*) आखिर में एक जैसी बेकार साबित होती हैं।\n**Reason [R]:** क्योंकि फल न तो किसी एक शर्त के भीतर है और न ही सभी शर्तों के जोड़ में, और न ही बिना रुकी या रुक चुकी कोई अवस्था *svabhāva* वाली क्रिया (*kriyā*) कर सकती है।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          '[A] is true, but [R] is false',
          '[A] is false, but [R] is true',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] सही है, पर [R] गलत है',
          '[A] गलत है, पर [R] सही है',
        ],
        correctIndex: 0,
        correctExplanation:
          'Both [A] and [R] are true, and [R] accurately tracks MMK 1.4 and 1.7–1.14: Nāgārjuna rules out *kriyā* (1.4), examines *hetu, ālambana, samanantara* (e.g. a ceased dharma cannot act as immediate antecedent, 1.9), and shows in 1.11–14 that *phala* lies neither in individual nor collective conditions, leaving essence-bearing conditions indistinguishable from *apratyayāḥ*.',
        teachingTakeaway:
          'If *phala* resides neither inside conditions singly nor jointly, essentialist *pratyayas* collapse into non-conditions (*apratyayāḥ*).',
        explanationHi:
          'दोनों [A] और [R] सही हैं और [R] ठीक MMK 1.4 व 1.7–1.14 के तर्क को पकड़ता है: *kriyā* (क्रिया) का खंडन और चारों *pratyayas* की एक-एक करके जांच दिखाती है कि जब फल शर्तों के अंदर न अकेले मिलता है न मिलकर, तो ठोस *pratyayas* भी गैर-शर्तों (*apratyayāḥ*) में बदल जाते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Causal Reasoning Disconnect',
            whyTempting:
              'Students may recognize MMK 1.14’s conclusion in [A] without realizing [R] summarizes 1.4 and 1.9–1.13.',
            refutation:
              'The non-residence of *phala* in conditions singly/collectively (MMK 1.11–12) and the failure of ceased/un-arisen *samanantara* (1.9) and *kriyā* (1.4) are the exact premises supporting [A].',
          },
          2: {
            trapName: 'Collective-Emergence Rescue Trap',
            whyTempting:
              'A realist might protest that while no single condition holds the effect, the *collection* (*sāmagrī*) produces it.',
            refutation:
              'MMK 1.11 explicitly blocks this: if the effect is in none of the conditions individually (*vyasteṣu*), how can it suddenly emerge from them collectively (*samasteṣu*)—just as zero oil per sand-grain yields zero oil from a pile of sand?',
          },
          3: {
            trapName: 'Abhidharma Essentialist Reading',
            whyTempting:
              'Since Buddhism affirms the four *pratyayas* in Abhidharma, students hesitate to accept [A].',
            refutation:
              'MMK 1.14 explicitly concludes *phalābhāvād apratyayāḥ pratyayāḥ kutaḥ*—refuting essentialist *pratyayas*, while sparing conventional interdependence.',
          },
        },
      },
      {
        id: 'u3_q6',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Candrakīrti vs. Bhāviveka: Prasaṅga, Prasajya-pratiṣedha, and Two Truths',
        sourceAnchor: 'Prasannapadā Ch. 1 on MMK 1.1 (Sprung pp. 44–56)',
        stem: 'Why does Candrakīrti defend Buddhapālita’s *prasaṅga* method against Bhāviveka’s demand for an autonomous syllogism (*svatantra-anumāna*) in *Prasannapadā* Ch. 1?',
        stemHi: '*Prasannapadā* अध्याय 1 में Candrakīrti, Bhāviveka की स्वतंत्र अनुमान (*svatantra-anumāna*) की मांग के खिलाफ Buddhapālita के *prasaṅga* तरीके का बचाव क्यों करते हैं?',
        options: [
          'Because Candrakīrti accepts *svabhāva* at the conventional level (*saṃvṛti*) and thinks inference works only conventionally',
          'Because a *svatantra* syllogism presupposes a shared *svabhāva*-characterized subject and reason (*hetu*) accepted by both debaters, whereas a Mādhyamika uses *prasaṅga* and non-implicative negation (*prasajya-pratiṣedha*) to expose contradictions in the opponent’s own commitments without asserting a *svabhāva*-thesis',
          'Because Candrakīrti adopts *paryudāsa-pratiṣedha* so that negating *svataḥ* automatically proves *parataḥ*',
          'Because Candrakīrti rejects the Two Truths (*saṃvṛti* and *paramārtha*) and relies solely on Vedic *codanā*',
        ],
        optionsHi: [
          'क्योंकि Candrakīrti रोज़मर्रा के स्तर (*saṃvṛti*) पर *svabhāva* को मान लेते हैं',
          'क्योंकि *svatantra* अनुमान के लिए दोनों पक्षों को *svabhāva* से सिद्ध एक जैसा विषय और हेतु (*hetu*) मानना पड़ता है, जबकि Mādhyamika *prasaṅga* और बिना दूसरी बात थोपने वाले निषेध (*prasajya-pratiṣedha*) से बिना कोई *svabhāva*-पक्ष बनाए विरोधी की ही मान्यताओं में विरोधाभास दिखा देता है',
          'क्योंकि Candrakīrti *paryudāsa-pratiṣedha* अपनाते हैं जिससे *svataḥ* नकारते ही *parataḥ* साबित हो जाए',
          'क्योंकि Candrakīrti दोनों सत्यों (*saṃvṛti* और *paramārtha*) को छोड़कर केवल वैदिक *codanā* मानते हैं',
        ],
        correctIndex: 1,
        correctExplanation:
          'In *Prasannapadā* Ch. 1, Candrakīrti rejects Bhāviveka’s *svatantra* requirement because an essentialist opponent and a Mādhyamika do not share a common *svabhāva*-established *pakṣa* or *hetu*. Instead, Buddhapālita’s *prasaṅga* operates strictly through *prasajya-pratiṣedha* (non-implicative negation)—dissolving *na svataḥ* without endorsing *parataḥ* or any autonomous thesis.',
        teachingTakeaway:
          '*Prāsaṅgika* = *prasaṅga* + *prasajya-pratiṣedha* + zero *svabhāva* even conventionally.',
        explanationHi:
          '*Prasannapadā* अध्याय 1 में Candrakīrti समझाते हैं कि एक *svabhāva*-वादी और Mādhyamika के बीच स्वतंत्र अनुमान चलाने के लिए कोई साझा *svabhāva*-युक्त *pakṣa* या *hetu* हो ही नहीं सकता। इसलिए *Prāsaṅgika* तरीका *prasajya-pratiṣedha* के ज़रिए सिर्फ सामने वाले के ही दावों की अंदरूनी काट दिखाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Svātantrika Attribution Error',
            whyTempting:
              'Students confuse Bhāviveka’s view with Candrakīrti’s because both belong to Indian Madhyamaka.',
            refutation:
              'Accepting *svabhāva*/*svalakṣaṇa* conventionally is **Bhāviveka’s** (*Svātantrika*) move, which Candrakīrti explicitly dismantles.',
          },
          2: {
            trapName: 'Paryudāsa vs. Prasajya Reversal',
            whyTempting:
              'Both Sanskrit negation terms appear directly in this exact section of *Prasannapadā* Ch. 1.',
            refutation:
              'Bhāviveka accused Buddhapālita of slipping into *paryudāsa* (implicative negation); Candrakīrti replies that *na svataḥ* is strictly **prasajya-pratiṣedha** (bare cancellation leaving zero counter-position).',
          },
          3: {
            trapName: 'Total Category Mismatch',
            whyTempting:
              'Uses canonical syllabus terms (*Two Truths*, *codanā*) in a clean negative claim.',
            refutation:
              'Candrakīrti staunchly upholds the Two Truths (*saṃvṛti* and *paramārtha*) and rejects Vedic *codanā* as an essentialist authority.',
          },
        },
      },

      // --- UNIT 4 (Keys: 3, 2, 0, 1, 3, 2) ---
      {
        id: 'u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Jaimini’s Dharmajijñāsā and Codanā (MS 1.1.1–2)',
        sourceAnchor: 'Mīmāṃsā-sūtra 1.1.1–2; Ślokavārttika Sūtras I–II (Jha 1909)',
        stem: 'In *Mīmāṃsā-sūtra* 1.1.2 (*codanālakṣaṇo ’rtho dharmaḥ*), why does Jaimini characterize Dharma as an *artha* whose sole *lakṣaṇa* (means/indicator) is *codanā*?',
        stemHi: '*Mīmāṃsā-sūtra* 1.1.2 (*codanālakṣaṇo ’rtho dharmaḥ*) में Jaimini *Dharma* को एक ऐसा *artha* क्यों कहते हैं जिसका एकमात्र लक्षण या साधन (*lakṣaṇa*) *codanā* है?',
        options: [
          'Because Dharma is a perceptible physical substance observed directly by yogic eyes',
          'Because Dharma includes harmful black-magic rites like *śyena* so long as a priest commands them',
          'Because *codanā* means rational inference (*anumāna*) independent of all Vedic sentences',
          'Because Dharma is a beneficial, non-injurious end (*artha*) pertaining to future/unseen duty (*bhaviṣyat*) that can only be known through authorless Vedic injunction (*codanā*)',
        ],
        optionsHi: [
          'क्योंकि *Dharma* एक भौतिक चीज़ है जिसे सीधे योगियों की आंखों से देखा जा सकता है',
          'क्योंकि *Dharma* में *śyena* जैसे नुकसानदेह जादू-टोने भी शामिल हैं बशर्ते कोई पुजारी उनका आदेश दे',
          'क्योंकि *codanā* का मतलब वेदों से बिल्कुल आज़ाद तार्किक अनुमान (*anumāna*) है',
          'क्योंकि *Dharma* भविष्य में होने वाला एक अनदेखा और कल्याणकारी कर्तव्य (*artha / bhaviṣyat*) है जिसे केवल अपौरुषेय वैदिक आदेश (*codanā*) से ही जाना जा सकता है',
        ],
        correctIndex: 3,
        correctExplanation:
          'MS 1.1.2 defines Dharma via two crucial terms: *codanā* (Vedic injunctive statement, the *only* epistemic indicator of unseen duty) and *artha* (genuine human good/beneficial end, distinguishing true Dharma like *jyotiṣṭoma* from harmful *abhicāra* rites like *śyena*, which produce harm/*anartha*).',
        teachingTakeaway:
          '*Codanā* supplies epistemic access; *artha* restricts Dharma to beneficial, non-destructive injunctions.',
        explanationHi:
          'MS 1.1.2 में *Dharma* की परिभाषा दो अहम शब्दों पर टिकी है: *codanā* (वैदिक आदेश, जो इस अनदेखे कर्तव्य को जानने का एकमात्र साधन है) और *artha* (असली भलाई/कल्याणकारी लक्ष्य, जो *jyotiṣṭoma* जैसे सही धर्म को *śyena* जैसे हानिकारक अभिचार कर्मों से अलग करता है)।',
        distractorAnalysis: {
          0: {
            trapName: 'Yogic Perception Trap',
            whyTempting:
              'Nyāya and Yoga grant yogic intuition access to subtle moral realities.',
            refutation:
              'Kumārila explicitly rejects *yogipratyakṣa* as a source of Dharma in *Ślokavārttika* Sūtra IV (*Pratyakṣa-sūtra*), insisting only Vedic *codanā* reveals Dharma.',
          },
          1: {
            trapName: 'Śyena Inclusion Trap',
            whyTempting:
              'The *śyena* sacrifice actually appears in Vedic injunctions ("One wishing to kill an enemy should offer *śyena*").',
            refutation:
              'Śabara and Kumārila explicitly point out that Jaimini added the word **artha** in 1.1.2 precisely to *exclude* harmful rites like *śyena*, which constitute *anartha*/*adharma* despite injunctive form.',
          },
          2: {
            trapName: 'Rationalist Reversal',
            whyTempting:
              'Students equate "means of knowledge" with reason/inference.',
            refutation:
              'MS 1.1.3–4 show inference depends on perception and therefore fails to reveal Dharma; *codanā* strictly denotes Vedic injunctive *śabda*.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Exclusion of Perception from Dharma (MS 1.1.4 & Ślokavārttika IV)',
        sourceAnchor: 'Mīmāṃsā-sūtra 1.1.4; Ślokavārttika Sūtra IV (Jha 1909, pp. 77–112)',
        stem: 'What dual philosophical work does *Mīmāṃsā-sūtra* 1.1.4 (*sat-saṃprayoge puruṣasyendriyāṇāṃ buddhi-janma tat pratyakṣam animittaṃ vidyamānopalambhanatvāt*) perform in Kumārila’s *Ślokavārttika* Sūtra IV?',
        stemHi: 'Kumārila के *Ślokavārttika* सूत्र IV में *Mīmāṃsā-sūtra* 1.1.4 (*sat-saṃprayoge... vidyamānopalambhanatvāt*) कौन-सा दोहरा दार्शनिक काम करता है?',
        options: [
          'It denies external objects altogether, agreeing with Buddhist *śūnyavāda* that perception is illusory',
          'It declares that perception is the highest *pramāṇa* for Dharma while Vedic *codanā* is secondary',
          'It affirms realist external existence via sense-contact with an existent object (*sat-saṃprayoga*), yet disqualifies perception from revealing Dharma because perception grasps only presently existing entities (*vidyamānopalambhanatvāt*)',
          'It argues that only *nirvikalpaka* perception is valid while *savikalpaka* perception falsifies reality',
        ],
        optionsHi: [
          'यह बौद्ध *śūnyavāda* से सहमत होकर बाहरी चीज़ों को पूरी तरह भ्रम घोषित कर देता है',
          'यह *Dharma* के लिए प्रत्यक्ष को सबसे बड़ा *pramāṇa* मानकर वैदिक *codanā* को छोटा बना देता है',
          'यह मौजूद वस्तु से इंद्रिय-संयोग (*sat-saṃprayoga*) मानकर बाहरी जगत के यथार्थवाद की रक्षा करता है, पर प्रत्यक्ष को अभी मौजूद चीज़ों (*vidyamānopalambhanatvāt*) तक सीमित करके *Dharma* के मामले में उसे अयोग्य ठहरा देता है',
          'यह कहता है कि केवल *nirvikalpaka* प्रत्यक्ष सच है जबकि *savikalpaka* प्रत्यक्ष दुनिया को झूठा दिखाता है',
        ],
        correctIndex: 2,
        correctExplanation:
          'MS 1.1.4 performs a brilliant two-sided move: **(1)** by defining *pratyakṣa* as born of contact with an *existent object* (*sat-saṃprayoga*), it locks in anti-idealist realism; **(2)** by adding *vidyamānopalambhanatvāt* ("because it apprehends only what is currently present"), it bars perception from judging or contradicting unseen, future *dharma* revealed by *codanā*.',
        teachingTakeaway:
          'MS 1.1.4 affirms empirical realism (*sat-saṃprayoga*) while fencing perception out of Dharma (*vidyamānopalambhanatvāt*).',
        explanationHi:
          'MS 1.1.4 की यही खूबसूरती है: पहले *sat-saṃprayoga* कहकर यह विज्ञानवाद के खिलाफ बाहरी वस्तुओं की असली मौजूदगी पक्की करता है, और फिर *vidyamānopalambhanatvāt* जोड़कर साफ कर देता है कि इंद्रियां केवल अभी सामने रखी चीज़ पकड़ती हैं—इसलिए भविष्य के अनदेखे *Dharma* को केवल *codanā* ही बता सकती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Realist Confusion',
            whyTempting:
              'Seeing *animittam* ("not a means") can fool students into thinking Mīmāṃsā distrusts sense-perception generally.',
            refutation:
              '*Pratyakṣa* is *animittam* ONLY regarding *Dharma*; for empirical objects, *sat-saṃprayoga* makes perception completely reliable.',
          },
          1: {
            trapName: 'Empiricist Inversion',
            whyTempting:
              'Cārvāka treats *pratyakṣa* as supreme.',
            refutation:
              'MS 1.1.4 directly says *tat pratyakṣam animittam* ("that perception is NOT the means [for Dharma]").',
          },
          3: {
            trapName: 'Dignāga / Buddhist Epistemology Intrusion',
            whyTempting:
              'Dignāga and Dharmakīrti treat *nirvikalpaka* (non-conceptual grasp of *svalakṣaṇa*) as alone valid and *savikalpaka* as conceptual error.',
            refutation:
              'Kumārila’s *Ślokavārttika* Sūtra IV explicitly *defends* **both** *nirvikalpaka* and *savikalpaka* perception as fully valid cognitions of real universals and particulars!',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Svataḥ-prāmāṇya vs. Parataḥ-aprāmāṇya in Ślokavārttika II',
        sourceAnchor: 'Ślokavārttika, Sūtra II Codanā-sūtra (Jha 1909, pp. 27–88)',
        stem: 'Consider the following statements regarding Kumārila Bhaṭṭa’s *Svataḥ-prāmāṇya* theory in *Ślokavārttika* Sūtra II:\nI. Both the origination (*utpatti*) and ascertainment (*jñapti*) of cognitive validity (*prāmāṇya*) are intrinsic (*svataḥ*) to the cognition itself.\nII. Making validity extrinsic (*parataḥ*) generates an infinite regress (*anavasthā*) of validating cognitions.\nIII. Invalidity (*aprāmāṇya*) is also intrinsic (*svataḥ*) whenever a cognition occurs without defects.\nWhich statements are correct?',
        stemHi: '*Ślokavārttika* सूत्र II में Kumārila Bhaṭṭa के *Svataḥ-prāmāṇya* सिद्धांत के बारे में इन कथनों पर विचार करें:\nI. ज्ञान की सच्चाई (*prāmāṇya*) की उत्पत्ति (*utpatti*) और उसकी जानकारी (*jñapti*) दोनों अपने आप (*svataḥ*) होती हैं।\nII. सच्चाई को बाहरी सबूतों पर छोड़ने (*parataḥ*) से जांच करने वाले ज्ञानों का कभी न रुकने वाला सिलसिला (*anavasthā*) शुरू हो जाता है।\nIII. बिना किसी दोष के भी ज्ञान का झूठा होना (*aprāmāṇya*) अपने आप (*svataḥ*) ही होता है।\nकौन-से कथन सही हैं?',
        options: ['I and II only', 'II and III only', 'I and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II और III सभी',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements I and II state Kumārila’s exact thesis and his anti-Nyāya regress proof: validity arises and is known *svataḥ*, stopping *anavasthā* and shielding the *apauruṣeya* Veda. Statement III is false: Kumārila explicitly holds that **aprāmāṇya (invalidity) is extrinsic (*parataḥ*)**, caused by *kāraṇa-doṣa* (causal defects) and discovered via a *bādhaka-pratyaya* (sublating cognition).',
        teachingTakeaway:
          'Kumārila’s symmetry-breaker: *prāmāṇya* = *svataḥ* (utpatti & jñapti); *aprāmāṇya* = *parataḥ* (doṣa & bādhaka).',
        explanationHi:
          'कथन I और II Kumārila के मुख्य सिद्धांत और Nyāya के खिलाफ उनके *anavasthā* तर्क को सही-सही बताते हैं, जिससे *apauruṣeya* वेद की रक्षा होती है। कथन III गलत है क्योंकि Kumārila साफ कहते हैं कि *prāmāṇya* तो *svataḥ* है, पर गलती या असत्यता (*aprāmāṇya*) हमेशा बाहरी दोष (*doṣa*) और बाधक ज्ञान (*bādhaka*) से यानी *parataḥ* आती है।',
        distractorAnalysis: {
          1: {
            trapName: 'Buddhist Asymmetry Swap',
            whyTempting:
              'Classical Indian epistemology contrasts Mīmāṃsā (*prāmāṇya svataḥ, aprāmāṇya parataḥ*) with Buddhism (*aprāmāṇya svataḥ, prāmāṇya parataḥ*).',
            refutation:
              'Holding invalidity intrinsic (*svataḥ*) is the rival *Buddhist* position in standard doxographies—the exact opposite of Kumārila!',
          },
          2: {
            trapName: 'Sāṃkhya Both-Svataḥ Confusion',
            whyTempting:
              'Sāṃkhya is sometimes classified as accepting both *svataḥ*.',
            refutation:
              'Kumārila insists error requires positive extrinsic defects (*kāraṇa-doṣa*), so *aprāmāṇya* is strictly *parataḥ*.',
          },
          3: {
            trapName: 'Over-Generalization of Svataḥ',
            whyTempting:
              'Seeing "svataḥ" twice makes students assume everything about cognition is *svataḥ*.',
            refutation:
              'Statement III explicitly contradicts Kumārila’s foundational *parataḥ-aprāmāṇya* doctrine.',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Autpattika Word–Meaning Relation and Apauruṣeyatva (MS 1.1.5)',
        sourceAnchor: 'Mīmāṃsā-sūtra 1.1.5; Śabara-bhāṣya (Jha 1933, pp. 1–48)',
        stem: '**Assertion [A]:** According to Jaimini (*MS* 1.1.5) and Śabara, the relation between word (*śabda*) and meaning (*artha*) is eternal and uncreated (*autpattika / nitya*), not established by human or divine convention (*saṃketa*).\n**Reason [R]:** If linguistic meaning depended on an original convention-maker (human or *Īśvara*), establishing that convention would already presuppose an earlier language, triggering infinite regress (*anavasthā*) and making Vedic authority *pauruṣeya* (speaker-dependent).',
        stemHi: '**Assertion [A]:** Jaimini (*MS* 1.1.5) और Śabara के अनुसार शब्द (*śabda*) और अर्थ (*artha*) का संबंध नित्य और अनबना (*autpattika / nitya*) है, न कि किसी इंसान या ईश्वर की बनाई परंपरा (*saṃketa*)।\n**Reason [R]:** अगर शब्दों का अर्थ किसी पहले संकेत बनाने वाले (इंसान या *Īśvara*) पर निर्भर होता, तो वह संकेत तय करने के लिए भी पहले से एक भाषा की ज़रूरत पड़ती—जिससे *anavasthā* पैदा होती और वेदों की प्रमाणिकता किसी वक्ता (*pauruṣeya*) पर निर्भर हो जाती।',
        options: [
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A]',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A]',
          '[A] is true, but [R] is false',
          '[A] is false, but [R] is true',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, पर [R], [A] की सही व्याख्या नहीं है',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है',
          '[A] सही है, पर [R] गलत है',
          '[A] गलत है, पर [R] सही है',
        ],
        correctIndex: 1,
        correctExplanation:
          'Both [A] and [R] are true, and [R] gives Mīmāṃsā’s exact argument against Nyāya’s *saṃketavāda* (conventionalism): an original convention cannot be made without already using intelligible speech (regress), and admitting a personal *Īśvara* as author reduces the Veda to *pauruṣeya* testimony subject to verification and circularity.',
        teachingTakeaway:
          '*Autpattika* (*nitya* relation) + *Apauruṣeyatva* + *Svataḥ-prāmāṇya* form a single airtight triad protecting Vedic *codanā*.',
        explanationHi:
          'दोनों [A] और [R] सही हैं, और [R] ठीक वह तर्क है जिससे Mīmāṃsā Nyāya के *saṃketavāda* को काटती है: बिना पुरानी भाषा के कोई पहला शब्द-अर्थ समझौता हो ही नहीं सकता, और ईश्वर को वक्ता मानने पर वेदों की *apauruṣeyatva* खत्म हो जाएगी। *Autpattika*, *Apauruṣeyatva* और *Svataḥ-prāmāṇya* मिलकर वेदों की रक्षा करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missing the Regress Link',
            whyTempting:
              'Students may view *autpattika* merely as scriptural dogma without seeing its philosophical regress defense.',
            refutation:
              'Śabara and Kumārila explicitly use the impossibility of witnessing an original convention-maker (*anavasthā*) and freedom from *pauruṣeya* fallibility to justify [A].',
          },
          2: {
            trapName: 'Nyāya Īśvara-Saṃketa Projection',
            whyTempting:
              'Nyāya holds that God (*Īśvara*) creates *saṃketa* (word–meaning conventions) at cosmic dawn without human regress.',
            refutation:
              'Mīmāṃsā explicitly *rejects* *Īśvara*’s authorship and divine *saṃketa* in MS Ch. 1, proving [R] accurately reflects Mīmāṃsā’s own reason.',
          },
          3: {
            trapName: 'Conventionalist Misreading of MS 1.1.5',
            whyTempting:
              'Modern linguistics assumes words are arbitrary conventions.',
            refutation:
              'MS 1.1.5 literally says *autpattikas tu śabdasyārthena saṃbandhaḥ*, which Śabara defines as *nitya* (innate/eternal), directly confirming [A].',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Conceptual',
        topic: 'Kumārila vs. Prabhākara: Arthatantra, Śābdabodha, and Khyāti',
        sourceAnchor: 'Mīmāṃsā-sūtra Ch. 1; Ślokavārttika; Ramulu (1990)',
        stem: 'Which option accurately pairs **Kumārila Bhaṭṭa’s (Bhāṭṭa)** positions against **Prabhākara Miśra’s (Prābhākara)** positions in their Mīmāṃsā Ch. 1 debate?',
        stemHi: 'Mīmāṃsā अध्याय 1 की बहस में **Kumārila Bhaṭṭa (Bhāṭṭa)** के मुकाबले **Prabhākara Miśra (Prābhākara)** के सिद्धांतों की सही जोड़ी कौन-सी है?',
        options: [
          'Kumārila: *Anvitābhidhānavāda*, *Akhyāti*, *Triputī-pratyakṣa* | Prabhākara: *Abhihitānvayavāda*, *Viparītakhyāti*, *Jñātatā*',
          'Kumārila: *Parataḥ-prāmāṇya*, *Sphoṭavāda*, *Īśvara-saṃketa* | Prabhākara: *Svataḥ-prāmāṇya*, *Varṇavāda*, *Autpattika*',
          'Kumārila: *Prasaṅga*, *Śūnyatā*, *Saṃvṛti* | Prabhākara: *Svatantra*, *Parabhāva*, *Paramārtha*',
          'Kumārila: *Abhihitānvayavāda*, *Viparītakhyāti*, *Jñātatā* (inferred cognition), and *Bhāvanā* / *Siddhārtha* realism | Prabhākara: *Anvitābhidhānavāda*, *Akhyāti*, *Triputī* (self-luminous cognition), and strict *Kārya / Niyoga* priority',
        ],
        optionsHi: [
          'Kumārila का पक्ष: *Anvitābhidhānavāda*, *Akhyāti*, *Triputī-pratyakṣa* | Prabhākara का पक्ष: *Abhihitānvayavāda*, *Viparītakhyāti*, *Jñātatā*',
          'Kumārila का पक्ष: *Parataḥ-prāmāṇya*, *Sphoṭavāda*, *Īśvara-saṃketa* | Prabhākara का पक्ष: *Svataḥ-prāmāṇya*, *Varṇavāda*, *Autpattika*',
          'Kumārila का पक्ष: *Prasaṅga*, *Śūnyatā*, *Saṃvṛti* | Prabhākara का पक्ष: *Svatantra*, *Parabhāva*, *Paramārtha*',
          'Kumārila: *Abhihitānvayavāda*, *Viparītakhyāti*, *Jñātatā* (अनुमान से जाना गया ज्ञान), और *Bhāvanā* / *Siddhārtha* यथार्थवाद | Prabhākara: *Anvitābhidhānavāda*, *Akhyāti*, *Triputī* (स्वयं-प्रकाश ज्ञान), और सख्त *Kārya / Niyoga* प्राथमिकता',
        ],
        correctIndex: 3,
        correctExplanation:
          'Option D captures the exact canonical division between the two Mīmāṃsā masters: Kumārila defends *Abhihitānvaya*, *Viparītakhyāti*, inferred *jñātatā*, and independent objective *artha/bhāvanā* (*siddhārtha* validity); Prabhākara defends *Anvitābhidhāna*, *Akhyāti* (non-apprehension of difference *bhedāgraha*), *Triputī-saṃvit*, and *kārya/niyoga*-exclusivity.',
        teachingTakeaway:
          'Memorize the fourfold Bhāṭṭa vs. Prābhākara axis: *Abhihitānvaya / Viparītakhyāti / Jñātatā / Bhāvanā* vs. *Anvitābhidhāna / Akhyāti / Triputī / Niyoga*.',
        explanationHi:
          'विकल्प D दोनों Mīmāṃsā आचार्यों के बीच के सटीक विभाजन को दिखाता है: Kumārila अलग-अलग शब्दों से अर्थ जोड़ने (*Abhihitānvaya*), भ्रम को उलटा दिखना (*Viparītakhyāti*), *jñātatā* से ज्ञान के अनुमान और *siddhārtha* तथ्य-वाक्यों की रक्षा करते हैं; जबकि Prabhākara *Anvitābhidhāna*, *Akhyāti*, *Triputī* और केवल कर्म (*kārya/niyoga*) को प्रमुख मानते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'School Inversion Trap',
            whyTempting:
              'Every technical term in Option A is 100% genuine Mīmāṃsā, simply flipped between the two founders.',
            refutation:
              '*Abhihitānvaya*, *Viparītakhyāti*, and *Jñātatā* belong to **Kumārila**; *Anvitābhidhāna*, *Akhyāti*, and *Triputī* belong to **Prabhākara**.',
          },
          1: {
            trapName: 'Nyāya / Grammarian Attribution',
            whyTempting:
              'Pairs real Indian philosophical doctrines while falsely saddling Kumārila with rival schools.',
            refutation:
              'Kumārila fiercely *refutes* *parataḥ-prāmāṇya* (Nyāya), *sphoṭavāda* (Bhartṛhari), and *Īśvara-saṃketa* (Nyāya).',
          },
          2: {
            trapName: 'Unit 3 Madhyamaka Intrusion',
            whyTempting:
              'Uses exact Madhyamaka debate terms (*Prasaṅga* vs. *Svatantra*).',
            refutation:
              'That contrast belongs to Candrakīrti vs. Bhāviveka in Unit 3, not Kumārila vs. Prabhākara.',
          },
        },
      },
      {
        id: 'u4_q6',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Bhāṭṭa vs. Prābhākara on Arthatantra, Siddhārtha, and Cognitive Error',
        sourceAnchor: 'Mīmāṃsā-sūtra Ch. 1; Ślokavārttika Sūtras II–IV; Ramulu (1990)',
        stem: 'Analyze the deeper philosophical clash between Kumārila and Prabhākara over **Arthatantra** and cognitive infallibility:\nI. Because Prabhākara insists every experience (*anubhūti*) is strictly determined by a real object (*arthatantra*), he adopts *Akhyāti*, holding that error is merely a failure to distinguish two real cognitions (*bhedāgraha*) rather than a false positive judgment.\nII. Prabhākara maintains that declarative Vedic sentences expressing pre-existing facts (*siddhārtha*) possess independent *prāmāṇya* completely unrelated to any imperative action (*kārya*).\nIII. Kumārila allows genuine positive misapprehension (*viparītakhyāti* caused by extrinsic *kāraṇa-doṣa*) while still affirming that objective *artha* and goal-oriented *bhāvanā* govern meaningful discourse (including *siddhārtha* assertions).\nWhich statements are correct?',
        stemHi: '**Arthatantra** और ज्ञान की अचूकता पर Kumārila और Prabhākara के गहरे दार्शनिक टकराव का विश्लेषण करें:\nI. चूंकि Prabhākara मानते हैं कि हर अनुभव (*anubhūti*) असली विषय (*arthatantra*) से बंधा होता है, इसलिए वे *Akhyāti* अपनाते हैं—कि भ्रम कोई गलत फैसला नहीं बल्कि दो सच्चे ज्ञानों के बीच फर्क न कर पाना (*bhedāgraha*) है।\nII. Prabhākara मानते हैं कि पहले से मौजूद तथ्यों को बताने वाले वैदिक वाक्य (*siddhārtha*) बिना किसी कर्म के आदेश (*kārya*) के भी अपने आप में *prāmāṇya* रखते हैं।\nIII. Kumārila बाहरी दोष (*kāraṇa-doṣa*) से होने वाले उलटे भ्रम (*viparītakhyāti*) को मानते हैं, लेकिन *siddhārtha* कथनों समेत सार्थक भाषा को असली *artha* और *bhāvanā* से जोड़कर देखते हैं।\nकौन-से कथन सही हैं?',
        options: ['I and II only', 'II and III only', 'I and III only', 'I, II, and III'],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II और III सभी',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements I and III accurately capture the deepest symmetry and divergence in Bhāṭṭa–Prābhākara epistemology: Prabhākara’s *Akhyāti* protects *every* awareness as true to its real *artha* (*sarvaṃ jñānaṃ pramāṇam* via *bhedāgraha*), while Kumārila accepts positive error (*viparītakhyāti*) yet champions *siddhārtha* validity and *bhāvanā*. Statement II reverses Prabhākara’s famous *kārya-para* dogma: it is **Kumārila** (and later Advaita!) who defends *siddhārtha* sentences, whereas **Prabhākara** insists *only* imperatives (*kārya/niyoga*) carry independent Vedic meaning!',
        teachingTakeaway:
          'Prabhākara makes *cognition* infallible (*Akhyāti*) while restricting *Vedic meaning* to *kārya*; Kumārila allows *error* (*Viparītakhyāti*) while broadening *meaning* to *siddhārtha* & *bhāvanā*.',
        explanationHi:
          'कथन I और III दोनों गुरुओं के फर्क को बिल्कुल साफ पकड़ते हैं: Prabhākara *Akhyāti* से हर अनुभव को सच बचा लेते हैं, पर वैदिक अर्थ को केवल *kārya/niyoga* तक सीमित कर देते हैं (इसलिए कथन II गलत है); जबकि Kumārila ज्ञान में *viparītakhyāti* की गलती मानकर भी *siddhārtha* वाक्यों की सत्यता बचाते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Siddhārtha School Swap',
            whyTempting:
              'Students knowing Prabhākara is hyper-realist assume he also validates purely factual *siddhārtha* sentences independently.',
            refutation:
              'Prabhākara’s *Anvitābhidhāna* theory explicitly denies independent Vedic validity to *siddhārtha* statements unless connected to an imperative *kārya/niyoga*!',
          },
          1: {
            trapName: 'Missing Akhyāti–Arthatantra Link',
            whyTempting:
              'Mistakenly pairing II and III attributes Kumārila’s *siddhārtha* thesis to Prabhākara.',
            refutation:
              'Statement I is one of Prabhākara’s signature doctrines, whereas Statement II contradicts *Anvitābhidhānavāda*.',
          },
          3: {
            trapName: 'Syncretic Conflation',
            whyTempting:
              'All three statements sound sophisticated and sympathetic to Mīmāṃsā realism.',
            refutation:
              'Statement II directly assigns Kumārila’s (*and Advaita’s*) *siddhārtha* defense to Prabhākara, erasing the single sharpest hermeneutic rift between the two schools.',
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
        title: 'Unit 1 Match: Vedic Cosmogenesis & Chāndogya Non-Dualism',
        instruction:
          'Match each Vedic/Upaniṣadic concept or illustration in List I with its exact canonical role in List II.',
        instructionHi:
          'List I की हर वैदिक या उपनिषदिक अवधारणा और दृष्टांत को List II में उसकी सही दार्शनिक भूमिका से मिलाएं।',
        columnAHeader: 'Vedic / Upaniṣadic Term',
        columnBHeader: 'Canonical Philosophical Function',
        pairs: [
          {
            id: 'u1_m1_p1',
            left: '*Tad Ekam* (Ṛgveda 10.129.2)',
            right: 'Breathing windlessly by svadhā prior to sat and asat',
            rationale:
              'In *Nāsadīya-sūkta* 10.129.2, *Tad Ekam* breathes without air (*ānīd avātam*) through its own autonomous potency (*svadhā*) before cosmic categories emerge.',
            rationaleHi:
              '*Nāsadīya-sūkta* 10.129.2 में *Tad Ekam* किसी भी सृष्टि-भेद से पहले अपनी ही स्वतंत्र शक्ति (*svadhā*) से बिना हवा के सांस लेता है (*ānīd avātam*)।',
          },
          {
            id: 'u1_m1_p2',
            left: '*Kāma* (Ṛgveda 10.129.4)',
            right: 'Primal seed of mind linking being and non-being',
            rationale:
              'Verse 4 identifies Desire (*kāma*) as *manaso retaḥ prathamam* (first seed of mind), where sages found the bond of *sat* in *asat*.',
            rationaleHi:
              'मंत्र 4 में *Kāma* को मन का पहला बीज (*manaso retaḥ prathamam*) बताया गया है, जहां ऋषियों ने *asat* में *sat* का जुड़ाव पाया।',
          },
          {
            id: 'u1_m1_p3',
            left: '*Vācārambhaṇa* (Chāndogya 6.1.4)',
            right: 'Modifications as mere verbal designations on real Sat',
            rationale:
              'Uddālaka’s clay, gold, and iron examples establish that *vikāras* (pots, ornaments) are *vācārambhaṇaṃ nāmadheyam*, while the substrate alone is true (*satyam*).',
            rationaleHi:
              'Uddālaka मिट्टी, सोने और लोहे के उदाहरणों से दिखाते हैं कि सारे बदलाव (*vikāra*) केवल वाणी के नाम हैं, जबकि मूल तत्व ही सच (*satyam*) है।',
          },
          {
            id: 'u1_m1_p4',
            left: '*Trivṛtkaraṇa* (Chāndogya 6.3–6.5)',
            right: 'Tripartition of fire, water, and earth in every compound',
            rationale:
              '*Sat* enters *tejas, āpaḥ,* and *annam* as *jīva* and makes each threefold, leaving red (*tejas*), white (*āpaḥ*), and black (*annam*) as all that constitutes empirical objects.',
            rationaleHi:
              '*Sat* जीव के रूप में *tejas, āpaḥ* और *annam* में प्रवेश कर हर चीज़ में इन तीनों को मिलाता है, जिससे दुनिया के सारे रूप इन्हीं तीन से बनते हैं।',
          },
          {
            id: 'u1_m1_p5',
            left: '*Nyagrodha-phala* (Chāndogya 6.12)',
            right: 'Giant banyan tree arising from an invisible subtle essence',
            rationale:
              'Splitting the tiny banyan seed reveals "nothing" to gross sight, demonstrating how the imperceptible *aṇiman* (*Sat*) sustains the vast visible cosmos (*Tat Tvam Asi*).',
            rationaleHi:
              'बरगद के छोटे बीज को तोड़ने पर आंखों को कुछ नहीं दिखता, फिर भी उसी सूक्ष्म *Sat* (*aṇiman*) से विशाल पेड़ खड़ा होता है (*Tat Tvam Asi*)।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Advanced',
        title: 'Unit 2 Match: Syādvādamañjarī — Saptabhaṅgī, Nayavāda & Jīva',
        instruction:
          'Match each Jaina logical or ontological category in List I with its precise technical definition in List II.',
        instructionHi:
          'List I की हर जैन तार्किक या सत्तामीमांसीय अवधारणा को List II में उसकी सटीक परिभाषा से मिलाएं।',
        columnAHeader: 'Jaina Technical Term',
        columnBHeader: 'Precise Philosophical Definition',
        pairs: [
          {
            id: 'u2_m1_p1',
            left: '*Syād asti* (First *bhaṅga*)',
            right: 'Affirmation conditioned by svacatuṣṭaya (own substance, locus, time, nature)',
            rationale:
              'Bhaṅga 1 affirms definite existence strictly under the entity’s own fourfold determinants (*svadravya, svakṣetra, svakāla, svabhāva*), avoiding false absolutism.',
            rationaleHi:
              'पहला *bhaṅga* किसी वस्तु के निश्चित अस्तित्व को उसी के चार पहलुओं (*svadravya, svakṣetra, svakāla, svabhāva*) के भीतर तय करता है।',
          },
          {
            id: 'u2_m1_p2',
            left: '*Syād avaktavyaḥ* (Fourth *bhaṅga*)',
            right: 'Inexpressibility under simultaneous assertion of existence and non-existence (sahārpaṇa)',
            rationale:
              'Distinct from Bhaṅga 3 (*kramārpaṇa*), Bhaṅga 4 reflects *sahārpaṇa*: linear speech cannot jointly articulate both *asti* and *nāsti* in a single simultaneous term.',
            rationaleHi:
              'तीसरे *bhaṅga* (*kramārpaṇa*) से अलग, चौथा *bhaṅga* (*sahārpaṇa*) दिखाता है कि भाषा एक ही पल में *asti* और *nāsti* दोनों को एक शब्द में नहीं बोल सकती।',
          },
          {
            id: 'u2_m1_p3',
            left: '*Dravyārthika-naya*',
            right: 'Standpoint privileging persisting substance over changing modes',
            rationale:
              'The substantival standpoint grasps enduring unity (*dhrauvya*); absolutized into *nayābhāsa*, it produces Advaita’s pure-Being *ekānta*.',
            rationaleHi:
              '*Dravyārthika-naya* टिकाऊ मूल द्रव्य (*dhrauvya*) को पकड़ता है; जब इसी को एकमात्र सच (*nayābhāsa*) मान लिया जाए तो Advaita का शुद्ध सत्तावाद बनता है।',
          },
          {
            id: 'u2_m1_p4',
            left: '*Paryāyārthika-naya*',
            right: 'Standpoint privileging fleeting modes and origination-cessation',
            rationale:
              'The modal standpoint grasps dynamic change (*utpāda-vyaya*); absolutized into *nayābhāsa*, it yields Buddhist momentariness (*kṣaṇabhanga*).',
            rationaleHi:
              '*Paryāyārthika-naya* बदलती अवस्थाओं (*utpāda-vyaya*) पर नज़र रखता है; इसे एकतरफा बनाने पर बौद्धों का क्षणभंगवाद निकलता है।',
          },
          {
            id: 'u2_m1_p5',
            left: '*Upayoga* & *Svadehaparimāṇa*',
            right: 'Essential cognitive awareness of a soul coextensive with its body',
            rationale:
              'Jaina *Jīva* is defined intrinsically by *upayoga* (*jñāna/darśana*) and modally expands/contracts its *pradeśas* like lamplight to fill whichever body it occupies.',
            rationaleHi:
              'जैन *Jīva* का असली स्वभाव ज्ञान-दर्शन (*upayoga*) है और वह दीये की रोशनी की तरह अपने *pradeśas* फैला-सिकोड़कर शरीर जितना आकार लेता है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3 Match: Madhyamaka Critique of Causation & Pratyayas (MMK Ch. 1)',
        instruction:
          'Match each Madhyamaka category or refuted thesis from *MMK* Ch. 1 and *Prasannapadā* in List I with its exact analysis in List II.',
        instructionHi:
          '*MMK* अध्याय 1 और *Prasannapadā* की List I वाली हर Madhyamaka श्रेणी या खंडित मत को List II में उसके सही विश्लेषण से मिलाएं।',
        columnAHeader: 'Madhyamaka Term / Thesis',
        columnBHeader: 'Prasannapadā Analysis',
        pairs: [
          {
            id: 'u3_m1_p1',
            left: '*Svataḥ utpāda* (MMK 1.1)',
            right: 'Self-production thesis (Sāṃkhya) refuted as pointless duplication and regress',
            rationale:
              'If the effect already exists in its cause, arising again accomplishes nothing (*vyartha*) and entails *anavasthā*.',
            rationaleHi:
              'अगर फल कारण में पहले से मौजूद है, तो उसका दोबारा पैदा होना बेकार (*vyartha*) होगा और *anavasthā* (infinite regress) में फंसेगा।',
          },
          {
            id: 'u3_m1_p2',
            left: '*Parataḥ utpāda* (MMK 1.1)',
            right: 'Other-production thesis refuted because everything could arise from anything',
            rationale:
              'If cause and effect are intrinsically separate (*parabhāva*), bare otherness holds between darkness and light just as between seed and sprout.',
            rationaleHi:
              'अगर कारण और फल अपने स्वभाव से बिल्कुल अलग (*parabhāva*) हों, तो फिर बीज-अंकुर की तरह अंधेरे से रोशनी भी पैदा हो सकेगी।',
          },
          {
            id: 'u3_m1_p3',
            left: '*Ālambana-pratyaya* (MMK 1.2, 1.8)',
            right: 'Objective support condition refuted for lacking locus prior to cognition',
            rationale:
              'An existent mental state needs no external object-support, while an un-arisen mental state offers nothing to be supported (*MMK 1.8*).',
            rationaleHi:
              'जो मानसिक स्थिति पहले से है उसे आलंबन की ज़रूरत नहीं, और जो अभी पैदा ही नहीं हुई उसका कोई आलंबन (*ālambana*) कैसे होगा (*MMK 1.8*)।',
          },
          {
            id: 'u3_m1_p4',
            left: '*Samanantara-pratyaya* (MMK 1.2, 1.9)',
            right: 'Immediately preceding condition refuted once prior dharmas have ceased',
            rationale:
              'Before entities arise, cessation (*nirodha*) makes no sense; once ceased, a destroyed condition lacks present causal capacity (*MMK 1.9*).',
            rationaleHi:
              'चीज़ों के बनने से पहले नाश (*nirodha*) संभव नहीं और नाश होने के बाद बीती हुई शर्त वर्तमान फल पैदा नहीं कर सकती (*MMK 1.9*)।',
          },
          {
            id: 'u3_m1_p5',
            left: '*Prasaṅga* & *Prasajya-pratiṣedha*',
            right: 'Reductio method exposing self-contradiction without endorsing a svatantra thesis',
            rationale:
              'Candrakīrti defends Buddhapālita against Bhāviveka by using bare non-implicative negation on the opponent’s own essentialist commitments.',
            rationaleHi:
              'Candrakīrti, Bhāviveka के खिलाफ Buddhapālita का बचाव करते हैं कि *prasaṅga* बिना अपना कोई *svabhāva*-पक्ष बनाए सिर्फ विरोधी का अंतर्विरोध दिखाता है।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Expert',
        title: 'Unit 4 Match: Mīmāṃsā Hermeneutics & Kumārila–Prabhākara Contrasts',
        instruction:
          'Match each Mīmāṃsā principle from *Mīmāṃsā-sūtra* Ch. 1 and *Ślokavārttika* Sūtras I–IV in List I with its exact doctrinal position in List II.',
        instructionHi:
          '*Mīmāṃsā-sūtra* अध्याय 1 और *Ślokavārttika* से जुड़े List I के हर सिद्धांत को List II में उसकी सही स्थिति से मिलाएं।',
        columnAHeader: 'Mīmāṃsā Principle / School Stance',
        columnBHeader: 'Doctrinal Specification',
        pairs: [
          {
            id: 'u4_m1_p1',
            left: '*Codanālakṣaṇo ’rthaḥ* (MS 1.1.2)',
            right: 'Dharma defined as a desirable good known exclusively via Vedic injunction',
            rationale:
              'Links *codanā* as sole epistemic indicator with *artha* (beneficial end) to exclude destructive black-magic acts like *śyena*.',
            rationaleHi:
              'MS 1.1.2 *codanā* (एकमात्र साधन) को *artha* (कल्याणकारी लक्ष्य) से जोड़कर *śyena* जैसे हानिकारक टोने-टोटकों को *Dharma* से बाहर रखता है।',
          },
          {
            id: 'u4_m1_p2',
            left: '*Vidyamānopalambhanatvāt* (MS 1.1.4)',
            right: 'Reason perception cannot reveal Dharma: it grasps only present existents',
            rationale:
              'While *sat-saṃprayoga* affirms external realism, perception’s limitation to presently existing things (*vidyamāna*) leaves unseen future Dharma to *codanā*.',
            rationaleHi:
              '*Sat-saṃprayoga* बाहरी दुनिया की सच्चाई मानता है, पर प्रत्यक्ष केवल अभी मौजूद चीज़ें (*vidyamāna*) देख पाता है—इसलिए अदृश्य भविष्य का *Dharma* *codanā* से ही मिलता है।',
          },
          {
            id: 'u4_m1_p3',
            left: '*Svataḥ-prāmāṇya* (*Ślokavārttika* II)',
            right: 'Validity is intrinsic in origination and ascertainment; error is extrinsic',
            rationale:
              'Breaks *anavasthā* (infinite regress of truth-tests) and secures the uncreated, authorless (*apauruṣeya*) Veda.',
            rationaleHi:
              'यह सिद्धांत *anavasthā* को रोकता है और किसी मानवीय लेखक से रहित (*apauruṣeya*) वेद की अचूक सच्चाई की रक्षा करता है।',
          },
          {
            id: 'u4_m1_p4',
            left: '*Abhihitānvaya* & *Bhāvanā* (Kumārila)',
            right: 'Words first signify separate meanings, then unite in goal-directed productive impetus',
            rationale:
              'Kumārila preserves independent validity for factual *siddhārtha* assertions and grounds Vedic action in agent-directed *bhāvanā* aiming at *phala*.',
            rationaleHi:
              'Kumārila पहले शब्दों के अलग-अलग अर्थ और फिर उनके जुड़ने की बात मानकर तथ्य-कथनों (*siddhārtha*) और लक्ष्य-प्रेरक *bhāvanā* दोनों को बचाते हैं।',
          },
          {
            id: 'u4_m1_p5',
            left: '*Anvitābhidhāna* & *Niyoga* (Prabhākara)',
            right: 'Words convey meaning solely as syntactically linked to an imperative duty',
            rationale:
              'Prabhākara derives all meaning from command-learning (*vṛddhavyavahāra*), subordinating factual Vedic prose to *kārya / niyoga*.',
            rationaleHi:
              'Prabhākara बच्चों के भाषा सीखने (*vṛddhavyavahāra*) के आधार पर मानते हैं कि शब्द हमेशा किसी करने योग्य आज्ञा (*kārya / niyoga*) से जुड़कर ही अर्थ देते हैं।',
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
          'Explain the philosophical significance of *Tad Ekam* ("That One") and the closing epistemic puzzlement in the *Nāsadīya-sūkta* (Ṛgveda 10.129).',
        questionHi:
          '*Nāsadīya-sūkta* (Ṛgveda 10.129) में *Tad Ekam* (‘वह एक’) और सूक्त के अंत में आए ज्ञान-संबंधी विस्मय (*epistemic puzzlement*) के दार्शनिक महत्व को समझाएं।',
        keyTermsToInclude: ['Tad Ekam', 'Svadhā', 'Sat / Asat', 'Kāma', 'Adhyakṣa'],
        answerOutline: [
          'Double negation in 10.129.1–2 transcending the *sat* / *asat* binary.',
          'Autonomy of *Tad Ekam* breathing windlessly (*ānīd avātam*) by *svadhā*, followed by *tapas* and *kāma* (*manaso retaḥ*).',
          'Epistemic humility in 10.129.6–7: posteriority of the *devāḥ* and the aporetic question on the *adhyakṣa* (*yadi vā na veda*).',
        ],
        modelAnswer:
          'The *Nāsadīya-sūkta* (Ṛgveda 10.129) marks the dawn of critical *Tattva Mīmāṃsā* by refusing simplistic creation myths. In verses 1–2, the seer deploys a rigorous apophatic negation: before cosmic differentiation, there was neither non-being (*asat*) nor being (*sat*), neither death nor immortality, nor day and night. Into this pre-categorical ground, the hymn introduces **Tad Ekam** ("That One")—strictly neuter, ungendered, and self-sufficient, breathing without air (*ānīd avātam*) solely by its intrinsic potency (**svadhā**). Nothing stood external to it (*tasmād dhānyan na paraḥ kiṃ canāsa*). Only subsequently do generative ardor (**tapas**, v. 3) and primal desire (**kāma**, v. 4—the "first seed of mind") bridge latent potential (*ābhu*) into manifested plurality.\n\nCrucially, verses 6–7 convert cosmology into epistemic self-reflection. Because the Vedic gods (**devāḥ**) emerged *after* cosmic origination (*arvāg asya visarjanena*), divine revelation cannot stand outside creation as an eyewitness report. Even the supreme cosmic overseer (**adhyakṣa**) in highest heaven "knows—or perhaps even he does not know (*yadi vā na veda*)." Far from shallow skepticism, Panikkar and Bręgiel-Pant highlight this "edifying puzzlement" as profound anti-objectivism: ultimate reality precedes the subject–object split, so no finite observer—not even a personalized overseer—can objectify *Tad Ekam* from outside.',
        simpleAnswerHi:
          '1. **दोहरा निषेध (*nāsad āsīn no sad āsīt*):** सूक्त की शुरुआत ही आम सृष्टि-कथाओं से हटकर होती है—न असत् था, न सत् था, न मृत्यु थी, न अमरता। इसका मकसद हर तरह के मानवीय या द्वंद्वात्मक लेबल को हटाकर मूल तत्व को समझना है।\n2. ***Tad Ekam* और *Svadhā*:** इस सबके पार केवल ‘वह एक’ (*Tad Ekam*, किसी सगुण व्यक्तिगत ईश्वर से अलग निर्गुण और नपुंसकलिंग तत्व) बिना हवा के अपनी ही भीतरी ताकत (*svadhā*) से सांस ले रहा था (*ānīd avātam*)—जिसके बाद *tapas* और *kāma* (*manaso retaḥ*) से सृष्टि का क्रम शुरू होता है।\n3. **अंतिम विनम्रता और विस्मय (*yadi vā na veda*):** छठे-सातवें मंत्र बताते हैं कि देवता तो सृष्टि के बाद आए, इसलिए शायद सबसे ऊपर बैठा अध्यक्ष (*adhyakṣa*) ही जानता हो—या शायद वह भी न जानता हो। परीक्षा में ठीक इन्हीं संस्कृत पंक्तियों का हवाला दें और ध्यान रखें कि *Tad Ekam* को किसी व्यक्तिगत सृष्टिकर्ता भगवान से न मिलाएं।',
        examinerNote:
          'Reward exact citation of *nāsad āsīn no sad āsīt*, *ānīd avātaṃ svadhayā tad ekam*, and *yadi vā na veda*; penalize conflating *Tad Ekam* with a personal creator god.',
        sourceAnchor: 'Ṛgveda 10.129.1–7; Panikkar (1977, pp. 54–59); Bręgiel-Pant (2021, pp. 17–36)',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze Uddālaka Āruṇi’s *Sad-vidyā* in *Chāndogya Upaniṣad* 6.1–6.5, focusing on his refutation of *Asadvāda* and Śaṃkara’s reading of the *vācārambhaṇa* analogies.',
        questionHi:
          '*Chāndogya Upaniṣad* 6.1–6.5 में Uddālaka Āruṇi की *Sad-vidyā* का विश्लेषण करें—खासकर *Asadvāda* के उनके खंडन और *vācārambhaṇa* दृष्टांतों पर Śaṃkara की व्याख्या को सामने रखते हुए।',
        keyTermsToInclude: [
          'Sad-vidyā',
          'Ekam evādvitīyam',
          'Katham asataḥ saj jāyeta',
          'Vācārambhaṇa',
          'Trivṛtkaraṇa',
        ],
        answerOutline: [
          'Context: Uddālaka’s challenge to proud Śvetaketu (*ekavijñānena sarvavijñāna*—knowing everything by knowing one).',
          'The clay, gold, and iron *dṛṣṭāntas* (6.1.4–6) and the *vācārambhaṇa* formula.',
          'Statement of *Sad-vidyā* and logical refutation of *Asadvāda* (6.2.1–2).',
          '*Tad aikṣata*, emanation of *tejas–āpaḥ–annam*, and *trivṛtkaraṇa* (6.2.3–6.5).',
          'Śaṃkara’s Advaita interpretation (*vivarta* vs. *pariṇāma*).',
        ],
        modelAnswer:
          '**1. Pedagogical Context (*Ekavijñānena Sarvavijñāna*):** In *Chāndogya Upaniṣad* 6.1, Śvetaketu returns home after twelve years of Vedic study conceited and proud (*mahāmanā anūcānamānī stabdhaḥ*). His father, Uddālaka Āruṇi, tests him with a radical philosophical question: did he ask for that supreme instruction (*ādeśa*) by which the unheard becomes heard, the unthought becomes thought, and the unknown becomes known? When Śvetaketu admits ignorance of how knowing *one* reality yields knowledge of *everything*, Uddālaka introduces three material-cause analogies—a lump of clay (*mṛtpiṇḍa*), a nugget of gold (*lohamani*), and a pair of iron nail-scissors (*nakha-nikṛntana*). Knowing clay reveals every clay pot and jar, because every modification (*vikāra*) is **"merely a verbal handle, a name originating in speech (*vācārambhaṇaṃ vikāro nāmadheyam*), while clay alone is the truth (*mṛttikety eva satyam*)."**\n\n**2. *Sad-vidyā* and Refutation of *Asadvāda* (6.2.1–2):** Uddālaka grounds this insight in *Sad-vidyā*: *"In the beginning, my dear, this was Being (Sat) alone, one only without a second (ekam evādvitīyam)."* Directly confronting *Asadvādins* who claim that *Asat* (non-being) existed first and generated *Sat*, Uddālaka challenges their very coherence: **katham asataḥ saj jāyeta?** ("How could Being be born from Non-being?"). Because absolute non-being lacks essence, power, or causal eligibility, *ex nihilo* origination would permit anything to arise from anything, destroying rational explanation. In his *Bhāṣya*, Śaṃkara explains that *ekam* negates internal parts or rival entities of the same class, while *advitīyam* negates any external efficient helper (such as a potter distinct from clay), establishing *Sat* as *abhinna-nimittopādāna-kāraṇa* (non-different efficient and material cause). Where other Upaniṣads mention *asat* before creation, Śaṃkara notes, the word signifies *unmanifested name-and-form* (*avyākṛta-nāmarūpa*), never sheer void.\n\n**3. Intelligent Emanation and *Trivṛtkaraṇa* (6.2.3–6.5):** Because *Sat* "reflected/willed" (*tad aikṣata*)—"May I be many, may I grow forth"—*Sat* is conscious reality, refuting Sāṃkhya’s insentient *pradhāna* as the primary cosmic root. From *Sat* emanates *tejas* (fire/heat); *tejas* wills and emanates *āpaḥ* (water); *āpaḥ* wills and emanates *annam* (food/earth). Entering these three as the living self (*jīvena ātmanā*), *Sat* differentiates names and forms through **trivṛtkaraṇa** (tripartition of only these three root elements, distinct from later fivefold *pañcīkaraṇa*). Every empirical phenomenon—fire, sun, moon, lightning—resolves into red *tejas*, white *āpaḥ*, and black *annam*; once these three real components are recognized, "fireness" or "sunness" vanishes as nominal *vācārambhaṇa*. In 6.5–6.6, food, water, and fire divide into gross, medium, and subtle tiers, yielding mind (*manas* from subtle food—*annamayaṃ hi somya manaḥ*), breath (*prāṇa* from subtle water), and speech (*vāk* from subtle fire).\n\n**4. Śaṃkara’s *Vivarta* Synthesis:** Crucially, Śaṃkara leverages *vācārambhaṇa* against *Pariṇāmavāda* (real transformation). Unlike milk turning irreversibly into curd, clay never ceases to be clay when molded into a pot. Finite effects possess empirical practicality (*vyāvahārika* utility), yet hold zero independent *svabhāva* apart from immutable *Sat*.',
        simpleAnswerHi:
          '1. **संदर्भ और *Vācārambhaṇa* (6.1):** बारह साल पढ़कर घमंड में लौटे Śvetaketu से पिता Uddālaka पूछते हैं कि क्या उसने वह एक शिक्षा (*ekavijñānena sarvavijñāna*) ली है जिससे एक को जानकर सब जान लिया जाता है। मिट्टी, सोने और लोहे के उदाहरणों से वे सिखाते हैं कि घड़े या गहने जैसे बदलाव केवल बोलचाल के नाम (*vācārambhaṇaṃ vikāro nāmadheyam*) हैं, असली सच तो सिर्फ मूल तत्व है।\n2. ***Asadvāda* का खंडन और *Trivṛtkaraṇa* (6.2–6.5):** Uddālaka तर्क देते हैं कि असत् (शून्य) से सत् कभी पैदा नहीं हो सकता (*katham asataḥ saj jāyeta?*), इसलिए शुरुआत में केवल एक अद्वैत *Sat* था। उस *Sat* ने संकल्प कर (*tad aikṣata*) *tejas*, *āpaḥ* और *annam* को पैदा किया और तीन तत्वों को मिलाकर (*trivṛtkaraṇa*—जिसे बाद के पांच तत्वों वाले *pañcīkaraṇa* से अलग रखें) पूरा संसार बनाया।\n3. **Śaṃkara की व्याख्या:** Śaṃkara इसे असली बदलाव (*pariṇāma*) के बजाय *vivarta* (अपरिवर्तित *Sat* पर नाम-रूप का आभास) मानते हैं, ताकि *Sat* की अद्वैत शुद्धता बनी रहे।',
        examinerNote:
          'Ensure *trivṛtkaraṇa* (3 elements) is NOT confused with later *pañcīkaraṇa* (5 elements), and explicitly contrast Śaṃkara’s reading of *vācārambhaṇa* with real *pariṇāma*.',
        sourceAnchor: 'Chāndogya Upaniṣad 6.1–6.5 & Śaṃkara-bhāṣya (Gupta 2001; Radhakrishnan 1974, pp. 446–454)',
      },
      {
        id: 'u1_w3',
        unitNumber: 1,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate Śaṃkara’s non-dual interpretation of *Tat Tvam Asi* (*Chāndogya Upaniṣad* 6.8–6.16) together with its ninefold illustrations (*dṛṣṭāntas*), examining how *sāmānādhikaraṇya* resolves the tension between infinite *Sat* and the finite *jīva*.',
        questionHi:
          '*Chāndogya Upaniṣad* 6.8–6.16 में *Tat Tvam Asi* और उसके नौ दृष्टांतों (*dṛṣṭāntas*) पर Śaṃkara के अद्वैत भाष्य का आलोचनात्मक मूल्यांकन करें—यह समझाते हुए कि *sāmānādhikaraṇya* अनंत *Sat* और सीमित *jīva* के बीच के तनाव को कैसे सुलझाता है।',
        keyTermsToInclude: [
          'Tat Tvam Asi',
          'Sāmānādhikaraṇya',
          'Upādhi / Saṃsāritva',
          'Aṇiman',
          'Ācāryavān puruṣo veda',
          'Apavāda',
        ],
        answerOutline: [
          'Introduction: Transition from macro-cosmology (6.1–6.5) to micro-soteriology (*Tat Tvam Asi*, 6.8–6.16).',
          'Systematic exposition of the nine *dṛṣṭāntas* and methods to attain Brahman (6.8–6.16).',
          'The grammatical and metaphysical paradox of *Tat Tvam Asi* (omniscient *Sat* vs. finite Śvetaketu).',
          'Śaṃkara’s solution via *sāmānādhikaraṇya* and sublation (*apavāda*) of *upādhis* (contrasted with *bhāga-tyāga-lakṣaṇā* in later Advaita).',
          'Critique from Mīmāṃsā (*upāsanā-vidhi*) and qualified non-dualism (*bhedābheda* / *viśiṣṭādvaita*), followed by Advaita’s rebuttal.',
        ],
        modelAnswer:
          '**1. The Philosophical Problem of *Tat Tvam Asi*:** Having declared *Sat* to be the sole secondless source of the cosmos (*ekam evādvitīyam*, 6.2) and all finite modifications to be verbal handles (*vācārambhaṇa*, 6.1.4), Uddālaka Āruṇi confronts the deepest existential barrier in *Chāndogya Upaniṣad* 6.8–6.16: **alienation**. An intellectual student may grant that an infinite *Sat* underlies nature, yet still experience himself as a finite, anxious individual separated from *Sat*. Uddālaka bridges this chasm through the ninefold refrain repeated across sections 6.8 to 6.16: *"That which is the subtle essence (aṇiman)—all this has That as its Self. That is the Real. That is the Self. **Tat Tvam Asi** (That Thou Art), Śvetaketu."* Across these sections, Śaṃkara’s *Bhāṣya* (Som Raj Gupta, Vol. 4) shows why *Tat Tvam Asi* states strict non-dual ontological identity rather than mere similarity, ritual meditation, or part–whole relation.\n\n**2. The Pedagogical Ladder of the Nine *Dṛṣṭāntas* and Methods to Attain Brahman (6.8–6.16):** Each illustration systematically dismantles a distinct epistemic obstacle and articulates the method of self-realization: **(a) Sleep (*svapiti*, 6.8):** When a person enters deep dreamless sleep, mind and senses dissolve into their own source (*svam apīto bhavati*), proving that all creatures have *Sat* as root, abode, and resting place (*sanmūlāḥ... sadāyatanāḥ satpratiṣṭhāḥ*). Hunger and thirst are traced up the chain of water, heat, and *Sat* so Śvetaketu can grasp his immediate dependence on Being. **(b) Bees/Honey and Rivers/Ocean (6.9–6.10):** Just as nectars gathered from diverse trees blend into one honey (*madhu*) without preserving "I am the juice of this tree," and eastern and western rivers lose their separate names upon merging into the ocean (*samudra*), beings merge into *Sat* daily in sleep and at death. Yet Uddālaka adds a critical warning: because unenlightened creatures merge *without awakening to "I am Sat,"* they resume individual rebirth as tiger, lion, or worm. Unconscious absorption is therefore not *mokṣa*; only awakened *vidyā* liberates. **(c) Living Tree (6.11):** Pervaded by the living self (*jīva*), a great tree exudes sap when struck; if *jīva* withdraws, the whole tree withers. This refutes materialism by showing life-sentience does not reduce to dead matter, while clarifying that *jīva* itself never dies when the body drops. **(d) Banyan Seed (*Nyagrodha-phala*, 6.12):** When Śvetaketu splits a tiny banyan fruit and then splits an atomic seed within it, he sees "nothing whatsoever (*na kiñcana*)." Uddālaka immediately turns this empiricist failure into revelation: from that very invisible subtle essence (*aṇiman*) stands the giant banyan tree! Sense-empiricism mistakes invisibility for non-being; reasoned trust (*śraddhatsva*) opens the eye to *Sat*. **(e) Salt in Water (6.13):** Salt dissolved in a bowl disappears from sight and touch, yet sipping from top, middle, or bottom yields the exact same saltiness—modeling how subtle *Sat* permeates every corner of embodied existence uniformly without becoming a localized object. **(f) Blindfolded Traveler from Gandhāra (6.14):** A man bound, blindfolded, and abandoned in a wild forest cries out in confusion until a compassionate guide removes the bandage (*abhinahanam*) and points toward Gandhāra; following village by village, he reaches home. This establishes the indispensable Upaniṣadic method: *ācāryavān puruṣo veda* ("only one who has a qualified teacher knows," 6.14.2). Solitary ego-effort remains trapped in blindness; liberation requires *śravaṇa* from a teacher rooted in *śruti*, followed by *manana* (reflective questioning like Śvetaketu’s repeated *"bhagavān mā bhūya eva vijñāpayatu"*) and *nididhyāsana*. **(g) Dying Merger & Heated Axe Ordeal (6.15–6.16):** At death, speech merges into mind, mind into breath, breath into heat, and heat into *parā devatā* (*Sat*), yet only the knower escapes return; finally, the heated axe (*paraśuṃ taptam*, 6.16) illustrates that truth (*satya*) shields while attachment to untruth burns, culminating in Śvetaketu’s awakening (*tadd hāsya vijajñau*, 6.16.3).\n\n**3. Śaṃkara’s Exegetical Mechanism: *Sāmānādhikaraṇya* and *Apavāda*:** A formidable logical paradox threatens *Tat Tvam Asi*: *Tat* ("That") denotes *Sat*, the omniscient, sorrowless cause of the cosmos, whereas *Tvam* ("Thou") denotes Śvetaketu, an ignorant, finite, suffering boy. Equating them directly seems as absurd as saying "Fire is cold" or "Mount Meru is a mustard seed." In his *Chāndogya-bhāṣya* (6.8.7ff.), Śaṃkara resolves this through **sāmānādhikaraṇya** (grammatical co-referentiality pointing to a single identical substrate) operating via **apavāda** (sublation of false limiting adjuncts, **upādhis**). In the everyday recognition sentence *"This is that Devadatta" (so ’yaṃ devadattaḥ)*, "this" qualifies Devadatta as seen *here and now*, while "that" qualifies him as seen *there and then*. Since one person cannot simultaneously possess contradictory spatial-temporal qualifiers, the mind drops the incompatible determinations to grasp the single identical Devadatta. Likewise, in *Tat Tvam Asi*, *sāmānādhikaraṇya* cancels Śvetaketu’s superimposed agency and suffering (*saṃsāritva*) alongside *Sat*’s extrinsic creator-adjunct, revealing their identical pure essence: non-dual Witness-Consciousness (*pratyagātman = Sat*). Later Advaita primers such as *Vedāntasāra* codify this semantic operation as *bhāga-tyāga-lakṣaṇā* (*jahad-ajahal-lakṣaṇā*), discarding contradictory modifiers while preserving the shared conscious ground.\n\n**4. Rival Critiques (*Pūrvapakṣa*) and Advaita’s Rebuttal:** Two classic objections challenge Śaṃkara’s non-dual reading. First, **Pūrva Mīmāṃsā** (exemplified by Prabhākara’s *kārya-tantra* hermeneutics) contends that sentences stating pre-existing facts (*siddhārtha*) lack independent scriptural authority; hence *Tat Tvam Asi* must be construed as an *upāsanā-vidhi* (an injunction telling Śvetaketu to *meditate* on himself as *Sat*) or mere eulogy (*arthavāda*). Śaṃkara counters decisively: imaginary superimposition (*sampad* / *āropa*—like meditating on a king’s minister as the king) cannot annihilate existential ignorance or real sorrow (*śoka*), whereas *Chāndogya* 6.16.3 explicitly records that Uddālaka’s ninefold teaching produced direct liberating knowledge (*vijajñau*). Liberation follows *vastutantra jñāna* (knowledge governed by reality itself), never *puruṣatantra* mental rituals. Second, **Bhedābheda and Viśiṣṭādvaita critics** argue that canceling *jīva*’s distinctness destroys moral individuality and makes the river/honey metaphors futile. Śaṃkara replies via *vācārambhaṇa* (6.1.4): just as an ornament’s separate identity vanishes into gold without destroying anything substantial, sublating *saṃsāritva* removes *only* illusory *avidyā*. Thus Unit 1 achieves a seamless philosophical arc: the transcendent *Tad Ekam* of the *Nāsadīya-sūkta* is disclosed not as an alien cosmic object, but as the luminous non-dual Self within.',
        simpleAnswerHi:
          '1. **नौ दृष्टांतों का ढांचा (6.8–6.16):** सृष्टि-चर्चा के बाद Uddālaka नौ जीवंत उदाहरणों (नींद/प्राण, मधुमक्खी का शहद, समुद्र में नदियां, पेड़ का जीवन, बरगद का सूक्ष्म बीज, पानी में घुला नमक, गंधार का भटका मुसाफिर, मरते इंसान की वाणी का विलय, और तप्त परशु परीक्षा) से दिखाते हैं कि दिखने वाला हर भेद एक ही सूक्ष्म *Sat* से जुड़ा है और बार-बार *Tat Tvam Asi* दोहराते हैं।\n2. ***Sāmānādhikaraṇya* और *Apavāda* से समाधान:** ऊपर से देखने पर सर्वज्ञ *Sat* (*Tat*) और दुखी सीमित जीव Śvetaketu (*Tvam*) में सीधा विरोधाभास दिखता है। Śaṃkara सह-निर्देश (*sāmānādhikaraṇya*) के ज़रिए दोनों शब्दों पर चिपकी विरोधी उपाधियों (*upādhis*—जैसे जीव का *saṃsāritva* और *Sat* का बाहरी परोक्षपन) को काटकर (*apavāda* / *bhāga-tyāga-lakṣaṇā*) शुद्ध चेतन की वास्तविक अभिन्नता दिखाते हैं।\n3. **आलोचना और बचाव:** Mīmāṃsā इसे सिर्फ ध्यान का नियम (*upāsanā-vidhi*) कहती है और *Bhedābheda / Viśiṣṭādvaita* भेद-सहित एकता मानता है, पर Śaṃkara दिखाते हैं कि *Sat* की अद्वैतता और मोक्ष केवल वास्तविक ज्ञान से ही सिद्ध होते हैं। अच्छे नंबर के लिए नौ दृष्टांतों और *sāmānādhikaraṇya* दोनों को जोड़कर लिखें।',
        examinerNote:
          'Top marks require systematically integrating *both* the 9 *dṛṣṭāntas* (methods to attain Brahman) *and* Śaṃkara’s *sāmānādhikaraṇya / apavāda* mechanics alongside the Mīmāṃsā *upāsanā* objection.',
        sourceAnchor: 'Chāndogya Upaniṣad 6.8–6.16 & Śaṃkara-bhāṣya (Gupta 2001, Vol. 4; Radhakrishnan 1974, pp. 455–467)',
      },

      // --- UNIT 2 WRITTEN Q&As ---
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Why is *Syādvāda* in Malliṣeṇa’s *Syādvādamañjarī* (Ch. 21–30) NOT skepticism or agnostic relativism? Clarify the exact role of the particle *syāt*.',
        questionHi:
          'Malliṣeṇa की *Syādvādamañjarī* (अध्याय 21–30) में *Syādvāda* संदेहवाद या अज्ञेय सापेक्षवाद क्यों नहीं है? *syāt* शब्द की सटीक भूमिका स्पष्ट करें।',
        keyTermsToInclude: ['Syāt', 'Kathaṃcit', 'Saṃśaya', 'Svacatuṣṭaya', 'Anekāntavāda'],
        answerOutline: [
          'Distinguish the optative verb *syāt* ("perhaps") from the Jaina indeclinable (*nipāta*) meaning *kathaṃcit* ("in a certain respect").',
          'Show how *syāt* expresses definite, objective truth grounded in *svacatuṣṭaya* vs. *paracatuṣṭaya*.',
          'Contrast Jaina conditional realism with skepticism (*saṃśayavāda*) and subjective relativism.',
        ],
        modelAnswer:
          'Critics frequently mistranslate *Syādvāda* as "the doctrine of maybe," accusing Jainism of paralyzing skepticism (*saṃśayavāda*) or subjective relativism ("anything is true from someone’s viewpoint"). In *Syādvādamañjarī* (Ch. 21–30; F. W. Thomas trans., pp. 129–165), Malliṣeṇa refutes this misreading at its grammatical and logical root. Although *syāt* in ordinary Sanskrit looks like the optative verb "might be / perhaps," inside Jaina logic it functions as a fixed indeclinable particle (**avyaya / nipāta**) synonymous with **kathaṃcit** (Latin *quodammodo*: "in a specific respect" or "under determinate conditions").\n\nFar from expressing doubt (*saṃśaya*), qualifying a statement with *syāt* replaces vague absolutism with **strict precision**. Saying "A clay pot *syād asti* (exists in a certain respect)" affirms with complete certainty that the pot exists with respect to its **svacatuṣṭaya**—its own clay substance (*svadravya*), spatial location (*svakṣetra*), present time (*svakāla*), and pot-mode (*svabhāva*). Saying it *syān nāsti* affirms with equal certainty that it does not exist as gold, elsewhere, or as cloth (**paracatuṣṭaya**). Thus *Syādvāda* is not skeptical hesitation; it is the exact linguistic instrument required to articulate an objective, multifaceted (**anekānta**) reality without falling into false unconditional dogmas.',
        simpleAnswerHi:
          '1. **व्याकरणिक फर्क (क्रिया बनाम *Nipāta*):** आलोचक अक्सर *syāt* को साधारण संस्कृत की इच्छावाचक क्रिया समझकर उसका अनुवाद ‘शायद’ कर देते हैं और जैन दर्शन पर संदेहवाद (*saṃśayavāda*) का आरोप लगाते हैं। Malliṣeṇa साफ करते हैं कि यहां *syāt* एक अव्यय (*nipāta / avyaya*) है जिसका सीधा अर्थ *kathaṃcit* (‘किसी खास शर्त या पहलू से’) होता है।\n2. ***Svacatuṣṭaya* में निश्चित सच्चाई:** *syād asti* यह नहीं कहता कि घड़ा शायद मौजूद है, बल्कि यह पक्का दावा करता है कि अपने द्रव्य, जगह, समय और स्वभाव (*svacatuṣṭaya*) के हिसाब से घड़ा बिल्कुल निश्चित रूप से है; और दूसरे के पहलू (*paracatuṣṭaya*) से वह निश्चित रूप से नहीं है।\n3. **सापेक्षवाद से बचाव:** यह ‘हर किसी का अपना सच’ वाला मनमाना सापेक्षवाद नहीं है, बल्कि वस्तु के अनंत वास्तविक गुणों को बिना एकतरफा जिद किए सटीक शर्तों के साथ बयान करने वाला वस्तुनिष्ठ यथार्थवाद है।',
        examinerNote:
          'Insist on the distinction between *optative verb ("perhaps")* and *nipāta/avyaya ("kathaṃcit")*, anchored directly in *svacatuṣṭaya / paracatuṣṭaya*.',
        sourceAnchor: 'Syādvādamañjarī of Malliṣeṇa, Ch. 21–30 (Thomas 1960, pp. 129–165)',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Expound the Jaina doctrines of *Anekāntavāda* and *Nayavāda*, showing how Jainism diagnoses Advaita Vedānta and Buddhism as rival forms of *Ekāntavāda* (*Nayābhāsa*).',
        questionHi:
          '*Anekāntavāda* और *Nayavāda* के जैन सिद्धांतों का विस्तार से वर्णन करें और दिखाएं कि जैन दर्शन Advaita Vedānta और बौद्ध दर्शन को *Ekāntavāda* (*Nayābhāsa*) के विरोधी रूपों के रूप में कैसे पहचानता है।',
        keyTermsToInclude: [
          'Anekāntavāda',
          'Utpāda-vyaya-dhrauvya',
          'Dravyārthika-naya',
          'Paryāyārthika-naya',
          'Nayābhāsa / Ekāntavāda',
        ],
        answerOutline: [
          'Define *Anekāntavāda*: reality (*sat*) as *utpāda-vyaya-dhrauvya* combining *dravya* and *paryāya*.',
          'Distinguish *pramāṇa* (*sakalādeśa*) from *naya* (*vikalādeśa*), outlining *dravyārthika* vs. *paryāyārthika* and the seven *nayas*.',
          'Explain how *ekāntavāda* (*nayābhāsa*) arises when a partial *naya* claims exclusive validity.',
          'Diagnose Advaita (*Saṃgraha / Dravyārthika-nayābhāsa*) and Buddhism (*Ṛjusūtra / Paryāyārthika-nayābhāsa*).',
        ],
        modelAnswer:
          '**1. Ontology of *Anekāntavāda*:** In Malliṣeṇa’s *Syādvādamañjarī* (Ch. 21–30; F. W. Thomas trans., pp. 129–165), **Anekāntavāda** (doctrine of non-one-sidedness) advances a robust pluralistic realism: every real entity (*sat / vastu*) is infinitely multifaceted (*anantadharmātmaka*). Invoking Umāsvāti’s canonical formula (*utpāda-vyaya-dhrauvya-yuktaṃ sat*), Jainism refuses to sever permanence from change or identity from difference. Just as gold persists across the melting of a ring and the casting of a necklace, every concrete entity integrates an enduring substance (**dravya**, exhibiting persistence/*dhrauvya* and intrinsic qualities/*guṇas*) with sequential modal states (**paryāya**, exhibiting origination/*utpāda* and cessation/*vyaya*). Neither bare unchanging Being without modes nor bare perishing flux without an abiding substrate can explain recognition, causation, language, or karmic responsibility.\n\n**2. Epistemology of *Nayavāda* vs. *Pramāṇa*:** To track a multifaceted reality without falling into dogmatic oversimplification, Jaina epistemology distinguishes **pramāṇa** (integral valid cognition comprehending an object in its full manifoldness, *sakalādeśa*) from a **naya** (a legitimate partial standpoint apprehending one genuine facet without excluding the rest, *vikalādeśa*). *Nayas* bifurcate along two master axes: the **dravyārthika-naya** (substantival standpoint emphasizing permanence, unity, and universality) and the **paryāyārthika-naya** (modal standpoint emphasizing change, plurality, and particularity). Classical *Syādvādamañjarī* exposition further differentiates seven canonical *nayas*: four **artha-nayas** dealing with objective reality (*naigama* non-distinguished/teleological, *saṃgraha* synthetic/universal, *vyavahāra* practical/empirical, and *ṛjusūtra* strictly present-instant) and three **śabda-nayas** dealing with linguistic nuance (*śabda*, *samabhirūḍha*, and *evaṃbhūta*).\n\n**3. From *Sunaya* to *Nayābhāsa* (*Ekāntavāda*):** Every *naya* yields genuine partial truth (*sunaya*) so long as it remains aware of its own limits under *Syādvāda*. The moment a school takes its partial aspect and inserts the exclusive quantifier *"alone"* (*ekānta*), denying all complementary standpoints, that valid perspective degenerates into a pseudo-standpoint (**nayābhāsa** or *durnaya*), much like the blindfolded observers who mistook one leg or ear for the whole elephant.\n\n**4. Diagnostic Critique of Advaita and Buddhism:** Through *Nayavāda*, Malliṣeṇa diagnoses why India’s great *darśanas* remain locked in fruitless contradiction. **Advaita Vedānta** grasps a genuine *dravyārthika / saṃgraha-naya* insight—that universal Being (*Sat*) persists as unified substrate across diverse appearances—yet turns that insight into *Saṃgraha-nayābhāsa* by declaring permanence *alone* real and dismissing all modal origination and change (*vikāra*) as illusory. Conversely, **Buddhism** (*kṣaṇabhanga*) grasps the genuine *paryāyārthika / ṛjusūtra-naya* insight—that empirical states continually arise and vanish at each present moment—yet turns it into *Ṛjusūtra-nayābhāsa* by absolutizing momentariness and dissolving every abiding substance and continuous *jīva*. Nyāya-Vaiśeṣika likewise slips into *Naigama-nayābhāsa* by reifying substance, quality, and universal as totally separate bricks. Only *Anekāntavāda* preserves all valid insights simultaneously as partial facets of an *anekānta* whole.',
        simpleAnswerHi:
          '1. ***Anekāntavāda* की सत्तामीमांसा:** Malliṣeṇa के अनुसार हर असली वस्तु (*vastu*) अनंत गुणों वाली है और उसमें टिकाऊ मूल द्रव्य (*dravya = dhrauvya*) तथा बदलती अवस्थाएं (*paryāya = utpāda-vyaya*) एक साथ रहती हैं।\n2. ***Pramāṇa* बनाम *Naya*:** पूरे ज्ञान (*pramāṇa / sakalādeśa*) के उलट *naya* (*vikalādeśa*) किसी एक पहलू को देखता है—मुख्य रूप से द्रव्य देखने वाला *Dravyārthika-naya* और अवस्था देखने वाला *Paryāyārthika-naya* (कुल सात *nayas*)।\n3. **Advaita और बौद्ध मत की पहचान (*Nayābhāsa*):** कोई आंशिक नज़रिया तब तक सही है जब तक वह बाकी पहलुओं को नकारे नहीं। Advaita केवल शुद्ध सत्ता वाले *Saṃgraha / Dravyārthika-naya* को अंतिम मानकर *Saṃgraha-nayābhāsa* में फंस जाता है, जबकि बौद्ध दर्शन केवल पल-पल बदलती अवस्था वाले *Ṛjusūtra / Paryāyārthika-naya* को पकड़कर *Ekāntavāda* का शिकार हो जाता है।',
        examinerNote:
          'Good essays explicitly connect the ontological binary (*dravya / paryāya*) with the epistemic binary (*dravyārthika / paryāyārthika*) and map *Saṃgraha* → Advaita and *Ṛjusūtra* → Buddhism.',
        sourceAnchor: 'Syādvādamañjarī of Malliṣeṇa, Ch. 21–30 (Dhruva 1933; Thomas 1960, pp. 129–165)',
      },
      {
        id: 'u2_w3',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Reconstruct Malliṣeṇa’s sevenfold predication (*Saptabhaṅgī*) in *Syādvādamañjarī* (Ch. 21–30) and his defense against the charge of contradiction (*virodha*), integrating the Jaina conception of *Jīva* as *upayoga*, *pariṇāmi-nitya*, and *svadehaparimāṇa*.',
        questionHi:
          '*Syādvādamañjarī* (अध्याय 21–30) में Malliṣeṇa के सात-पक्षीय कथन (*Saptabhaṅgī*) और *virodha* (विरोधाभास) के आरोप के खिलाफ उनके बचाव का निर्माण करें, और इसे *upayoga*, *pariṇāmi-nitya* तथा *svadehaparimāṇa* वाले जैन *Jīva* सिद्धांत से जोड़ें।',
        keyTermsToInclude: [
          'Saptabhaṅgī',
          'Kramārpaṇa / Sahārpaṇa',
          'Avaktavya',
          'Virodha',
          'Upayoga',
          'Pariṇāmi-nitya',
          'Svadehaparimāṇa',
        ],
        answerOutline: [
          'Introduction: Why *Anekāntavāda* demands *Saptabhaṅgī* as its logical-linguistic expression.',
          'Complete derivation and exposition of all seven *bhaṅgas* from *asti*, *nāsti*, and *avaktavya* (*kramārpaṇa* vs. *sahārpaṇa*).',
          'Malliṣeṇa’s systematic refutation of *virodha* (contradiction), *saṃśaya* (doubt), and redundancy objections via *svacatuṣṭaya* vs. *paracatuṣṭaya*.',
          'Application to the Jaina *Theory of Soul (Jīva)*: *upayoga*, genuine karmic agency (*kartṛtva/bhoktṛtva*), *pariṇāmi-nitya*, and *svadehaparimāṇa* (lamp analogy).',
          'Critical synthesis: Jaina middle path between Advaita staticism, Nyāya unconscious *vibhu* soul, and Buddhist *anātman*.',
        ],
        modelAnswer:
          '**1. From *Anekānta* Ontology to Conditional Predication:** If every real entity (*vastu*) in the universe genuinely combines persistence and flux, unity and plurality, existence and non-existence, then ordinary unconditional predication ("X exists *absolutely*" or "X does not exist *absolutely*") systematically falsifies concrete reality. In *Syādvādamañjarī* (Ch. 21–30; A. B. Dhruva ed. / F. W. Thomas trans., pp. 129–165), Malliṣeṇa defends **Syādvāda** and its formal matrix **Saptabhaṅgī** (the sevenfold conditional predication) as the sole logical-linguistic method adequate to reality, before anchoring this dynamic realism in the Jaina ontology of the conscious soul (**Jīva**).\n\n**2. Exhaustive Structure of the Seven *Bhaṅgas*:** Every Jaina proposition is qualified by the indeclinable **syāt** (*nipāta/avyaya*), meaning **kathaṃcit** (*quodammodo*—"in a specific respect," never skeptical "perhaps"). Taking three basic predicates—**asti** (is), **nāsti** (is not), and **avaktavya** (inexpressible)—across all non-empty logical combinations yields exactly seven non-redundant modes (2³ - 1 = 7): **(1) Syād asti:** In a certain respect, an entity *is*—specifically with reference to its **svacatuṣṭaya**, namely its own substance (*svadravya*, e.g., clay), own place (*svakṣetra*), own time (*svakāla*), and own mode (*svabhāva*). **(2) Syān nāsti:** In a certain respect, it *is not*—specifically with reference to **paracatuṣṭaya**, namely another substance (*paradravya*, e.g., gold), other place, other time, and other mode (cloth). **(3) Syād asti ca nāsti ca:** In a certain respect, it both *is* and *is not* **successively (*kramārpaṇa*)**—affirming *svacatuṣṭaya* in one verbal moment and negating *paracatuṣṭaya* in the next. **(4) Syād avaktavyaḥ:** In a certain respect, it is **inexpressible**, arising when speaker and mind intend existence and non-existence **simultaneously (*sahārpaṇa*)** in one indivisible presentation, since linear speech possesses no single unitary word capable of articulating both determinations at once. **(5) Syād asti cāvaktavyaḥ:** Affirming *svacatuṣṭaya* together with the simultaneous inexpressibility of both facets. **(6) Syān nāsti cāvaktavyaḥ:** Negating *paracatuṣṭaya* together with simultaneous inexpressibility. **(7) Syād asti ca nāsti cāvaktavyaḥ:** Combining successive affirmation-and-negation (*kramārpaṇa*) with simultaneous inexpressibility (*sahārpaṇa*).\n\n**3. Malliṣeṇa’s Refutation of *Virodha* and Logical Objections:** Rival schools (*Nyāya, Advaita, Buddhism*) accuse *Saptabhaṅgī* of severe logical defects (*doṣas*), each dismantled in *Syādvādamañjarī* Ch. 21–30: **(a) Contradiction (*virodha*):** Opponents argue that predicating both *asti* and *nāsti* of one subject violates the Law of Non-Contradiction. Malliṣeṇa replies that genuine contradiction occurs *only* when existence and non-existence are affirmed of the same thing *at the same time and in the identical respect* (*ekasmin aṃśe*). Because *syād asti* operates strictly via *svacatuṣṭaya* and *syān nāsti* via *paracatuṣṭaya*, their respects never collide; indeed, determinate identity *requires* both what a thing is and what it excludes. **(b) Skepticism / Doubt (*saṃśaya*):** Opponents interpret *syāt* as the optative "maybe." Malliṣeṇa clarifies that *syāt* here is an indeclinable expressing conditional precision (*kathaṃcit*), so every *bhaṅga* yields **definite, certain knowledge**, not indecisive hesitation. **(c) Redundancy of Bhaṅga 4 (*avaktavya*) and Charge of Agnosticism:** Critics demand why *avaktavya* adds anything beyond *asti ca nāsti ca*. Malliṣeṇa draws the razor-sharp boundary between **kramārpaṇa** (sequential predication, Bhaṅga 3) and **sahārpaṇa** (simultaneous focus, Bhaṅga 4). Furthermore, *avaktavya* does *not* signify mystical unknowability (*sarvathā avaktavya* would contradict *Saptabhaṅgī* itself!): every facet remains fully cognizable by *pramāṇa*, even where linear utterance reaches its expressive limit.\n\n**4. The *Anekānta* Theory of Soul (*Jīva* vs. *Ajīva*):** *Anekāntavāda* directly governs the Jaina dualism of **Jīva** (conscious living souls) and **Ajīva** (five non-conscious substances: *pudgala* matter, *dharma* medium of motion, *adharma* medium of rest, *ākāśa* space, and *kāla* time). First, against Nyāya-Vaiśeṣika (which treats *ātman* as intrinsically unconscious until contacted by *manas*) and Cārvāka (which reduces consciousness to perishable physical elements), Jainism defines *Jīva* as **svabhāva-cetana**, inherently characterized by **upayoga** (active conscious awareness manifesting as *jñāna* knowledge and *darśana* intuition). In bondage, karmic matter obscures *upayoga*; in liberation (*mokṣa*), the pure *siddha* soul shines with infinite knowledge, perception, bliss, and energy (*ananta-catuṣṭaya*). Second, against Sāṃkhya’s inactive *puruṣa* and Advaita’s non-agent *Ātman*, the Jaina *jīva* is a real moral **kartā** (agent) and **bhoktā** (enjoyer/experiencer) who incurs subtle material karma (*āsrava* → *bandha*), arrests influx (*saṃvara*), and purges karmic residue (*nirjarā*).\n\n**5. *Pariṇāmi-Nitya* and *Svadehaparimāṇa* (Refuting Eternalism and Flux):** How can an immortal soul undergo bondage, moral growth, and rebirth across bodies as tiny as an ant or as massive as an elephant? By *Anekāntavāda*, *Jīva* is **pariṇāmi-nitya**—eternal and unchanging in its substantial quantity (*dravya*), yet genuinely modifiable in its experiential and spatial states (*paryāya*). Thus the soul is **svadehaparimāṇa** (coextensive with whatever body it occupies) through contraction and expansion (*saṃkoca-vikāsa*) of its non-material spatial points (*asaṃkhyeya-pradeśas*). When Advaita and Nyāya object that anything changing size must have physical parts (*sāvayava*), be mutable (*vikārin*), and therefore perish (*anitya*) like a jar, Malliṣeṇa answers with the classic **lamp analogy (*pradīpavat*)** and folded-cloth analogy: a single lamp’s light contracts to fill a small pot or expands to illuminate an entire hall without dividing or altering its substantial essence. Crucially, *svadehaparimāṇa* never collapses into Cārvāka materialism (*dehātmavāda*): the soul remains an immaterial (*amūrta*), plural substance wholly distinct from *pudgala*, steering a coherent middle path between Nyāya’s all-pervading (*vibhu*) unconscious soul, Advaita’s static monism, and Buddhism’s agentless stream.',
        simpleAnswerHi:
          '1. **सात *Bhaṅgas* और *Kramārpaṇa / Sahārpaṇa*:** *Anekānta* यथार्थ को कहने के लिए *asti*, *nāsti* और *avaktavya* से सात वाक्य बनते हैं—1. *syād asti*, 2. *syān nāsti*, 3. *syād asti ca nāsti ca* (क्रम से यानी *kramārpaṇa*), 4. *syād avaktavyaḥ* (एक साथ यानी *sahārpaṇa* जब एक शब्द में दोनों न समाएं), और 5–7 इन तीनों के संयोजन से बनते हैं।\n2. ***Virodha* और *Saṃśaya* का खंडन:** Malliṣeṇa *svacatuṣṭaya* (अपना रूप) और *paracatuṣṭaya* (दूसरा रूप) के फर्क से दिखाते हैं कि अलग-अलग पहलुओं से *asti* और *nāsti* कहने में कोई विरोधाभास (*virodha*) नहीं होता, और *syāt = kathaṃcit* होने से कोई संदेह भी नहीं बचता।\n3. ***Jīva* का सिद्धांत और मध्य-मार्ग:** यही तर्क *Jīva* पर लागू होता है, जो चेतना (*upayoga*) वाला, मूल रूप से टिकाऊ पर अवस्था में बदलने वाला (*pariṇāmi-nitya*) और दीये की रोशनी की तरह *pradeśas* के संकोच-विस्तार से शरीर जितना आकार लेने वाला (*svadehaparimāṇa*) है—इस तरह जैन दर्शन Advaita की अचल आत्मा, Nyāya की अचेतन *vibhu* आत्मा और बौद्ध *anātman* तीनों के बीच संतुलित रास्ता बनाता है।',
        examinerNote:
          'Must clearly state all 7 *bhaṅgas*, explicitly distinguish *kramārpaṇa* vs. *sahārpaṇa*, refute *virodha* via *svacatuṣṭaya/paracatuṣṭaya*, and defend *svadehaparimāṇa* via *pariṇāmi-nityatva* without sliding into Cārvāka materialism.',
        sourceAnchor: 'Syādvādamañjarī of Malliṣeṇa, Ch. 21–30 (Dhruva 1933; Thomas 1960, pp. 129–165)',
      },

      // --- UNIT 3 WRITTEN Q&As ---
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish Nāgārjuna’s *śūnyatā* (*niḥsvabhāvatā*) from nihilism (*ucchedavāda*) using the opening of *Prasannapadā* Ch. 1 and the Two Truths (*saṃvṛti* and *paramārtha*).',
        questionHi:
          '*Prasannapadā* अध्याय 1 की शुरुआत और दो सत्यों (*saṃvṛti* तथा *paramārtha*) के सहारे Nāgārjuna की *śūnyatā* (*niḥsvabhāvatā*) को नास्तिवाद (*ucchedavāda*) से अलग करके समझाएं।',
        keyTermsToInclude: [
          'Śūnyatā',
          'Niḥsvabhāvatā',
          'Pratītyasamutpāda',
          'Ucchedavāda',
          'Saṃvṛti / Paramārtha',
        ],
        answerOutline: [
          'Define *śūnyatā* precisely as *niḥsvabhāvatā* (emptiness of intrinsic essence *svabhāva*), not non-existence.',
          'Show why *svabhāva* itself—not *śūnyatā*—would destroy change, causality, and *pratītyasamutpāda*.',
          'Explain how the Two Truths (*saṃvṛti-satya* and *paramārtha-satya*) preserve everyday phenomena and ethics.',
        ],
        modelAnswer:
          'Essentialist opponents (*svabhāvavādins*) frequently mistake Nāgārjuna’s *śūnyatā* for **ucchedavāda** (nihilism)—the destructive claim that nothing exists and that karma, causality, the Four Noble Truths, and liberation are void illusions. In *Prasannapadā* Ch. 1 (Vaidya ed.; Mervyn Sprung trans., pp. 32–44), Candrakīrti dismantles this charge at its foundation by defining **śūnyatā** strictly as **niḥsvabhāvatā**: phenomena are empty *specifically of svabhāva* (an uncreated, self-sufficient, immutable essence—*akṛtrimaḥ nirapekṣaḥ*), NOT empty of dependent existence or empirical efficacy. Indeed, Nāgārjuna’s opening *Maṅgalācaraṇa* salutes **pratītyasamutpāda** (dependent origination) itself as the Middle Way marked by the Eight Negations (*anirodham anutpādam...*) and the pacification of conceptual proliferation (*prapañcopaśama*).\n\nFar from entailing nihilism, emptiness is the indispensable condition for all change and causality: if things possessed rigid, independent *svabhāva*, nothing could ever arise, interact, or transform. Under the **Two Truths (*Satya-dvaya*)**, **saṃvṛti-satya** (conventional truth) preserves everyday cause-and-effect, linguistic meaning, and ethical discipline as dependently co-arisen appearances (*tathya-saṃvṛti*), while **paramārtha-satya** (ultimate truth) reveals that none of these dependent phenomena harbor intrinsic *svabhāva*—nor is *śūnyatā* itself a second hidden Absolute standing behind appearances. Thus Madhyamaka navigates cleanly between eternalism (*śāśvatavāda*) and nihilism (*ucchedavāda*).',
        simpleAnswerHi:
          '1. ***Śūnyatā* का सही अर्थ:** *Svabhāvavādin* विरोधी समझते हैं कि *śūnyatā* का मतलब ‘कुछ भी नहीं होना’ (*ucchedavāda*) है जिससे कर्म और संसार सब खत्म हो जाएंगे। Candrakīrti साफ करते हैं कि *śūnyatā* केवल स्वतंत्र और अनबने स्वभाव (*svabhāva*) के अभाव (*niḥsvabhāvatā*) का नाम है, संसार के दिखने का निषेध नहीं।\n2. ***Svabhāva* ही बदलाव को रोकता है:** उल्टे अगर चीज़ों में न बदलने वाला *svabhāva* मान लें, तो न कुछ पैदा होगा न खत्म होगा—yani *pratītyasamutpāda* और पूरा संसार ही असंभव हो जाएगा।\n3. **दो सत्य (*Saṃvṛti* और *Paramārtha*):** रोज़मर्रा के स्तर (*saṃvṛti-satya*) पर कारण-कार्य, भाषा और नैतिकता पूरी तरह काम करते हैं, जबकि परमार्थ (*paramārtha-satya*) में उनका *niḥsvabhāva* होना ही *pratītyasamutpāda* है।',
        examinerNote:
          'Must make explicit that *śūnyatā* denies *svabhāva*, NOT conventional phenomena, and show that *śūnyatā* = *pratītyasamutpāda*.',
        sourceAnchor: 'MMK Maṅgalācaraṇa & Prasannapadā Ch. 1 (Vaidya 1960; Sprung 1979, pp. 32–44)',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Reconstruct Nāgārjuna’s *catuṣkoṭi* critique of causation in *Mūlamadhyamakakārikā* 1.1 (*na svato nāpi parato na dvābhyāṃ nāpy ahetutaḥ*) and Candrakīrti’s *Prasannapadā* commentary against Sāṃkhya and Ābhidharmika causation.',
        questionHi:
          '*Mūlamadhyamakakārikā* 1.1 (*na svato nāpi parato na dvābhyāṃ nāpy ahetutaḥ*) में Nāgārjuna की *catuṣkoṭi* कारण-समीक्षा और Sāṃkhya तथा Ābhidharmika कारणवाद के खिलाफ Candrakīrti की *Prasannapadā* व्याख्या का पुनर्निर्माण करें।',
        keyTermsToInclude: [
          'Catuṣkoṭi',
          'Svataḥ (Sāṃkhya)',
          'Parataḥ (Parabhāva)',
          'Dvābhyām',
          'Ahetutaḥ',
          'Prasajya-pratiṣedha',
        ],
        answerOutline: [
          'Textual statement of MMK 1.1 and scope of the refutation (*svabhāva*-bearing origination).',
          'Corner 1 (*Na svataḥ*): critique of Sāṃkhya *satkāryavāda* (redundancy & *anavasthā*).',
          'Corner 2 (*Nāpi parataḥ*): critique of Abhidharma/Nyāya *parabhāva* (*sarvaṃ sarvataḥ* absurdity).',
          'Corners 3 & 4 (*Na dvābhyām* and *Nāpy ahetutaḥ*): compound failure and acausal chaos.',
          'Candrakīrti’s methodological reminder: negation via *prasajya-pratiṣedha* preserves *saṃvṛti*.',
        ],
        modelAnswer:
          '**1. The Tetralemma of MMK 1.1:** Opening *Pratyaya-parīkṣā* ("Examination of Conditions"), Nāgārjuna delivers his celebrated four-cornered negation (**catuṣkoṭi**) against essentialist production: *"Not from self (na svataḥ), not from other (nāpi parataḥ), not from both (na dvābhyām), nor without a cause (nāpy ahetutaḥ)—do any entities (bhāvāḥ) ever arise anywhere."* In *Prasannapadā* Ch. 1 (Vaidya 1960; Mervyn Sprung trans., pp. 44–58), Candrakīrti demonstrates that these four alternatives exhaust every logically conceivable account of *svabhāva*-bearing origination, so refuting all four leaves zero room for intrinsic essence (*svabhāva*) in causal production.\n\n**2. Corner 1 — *Na Svataḥ* (Refuting Sāṃkhya *Satkāryavāda*):** Sāṃkhya maintains that an effect already pre-exists identically inside its material cause (oil inside sesame seeds, curds inside milk) and merely becomes manifest. Defending Buddhapālita’s *prasaṅga* critique, Candrakīrti exposes a two-pronged absurdity: first, if the effect already exists in its own nature (*svātman*), producing it again is completely **pointless (*vyartha*)**; second, if an already-existent entity could "arise," it would have to keep re-arising infinitely (**anavasthā**), obliterating any real distinction between producer and product. Nor can Sāṃkhya plead that only the "manifest form" arises, for if that form is distinct and newly arisen, *svataḥ* fails; if pre-existent, the same redundancy repeats.\n\n**3. Corner 2 — *Nāpi Parataḥ* (Refuting Ābhidharmika & Nyāya *Parabhāva*):** Ābhidharmikas and Naiyāyikas contend that causes produce *intrinsically distinct* effects (*parataḥ*). Candrakīrti reveals the lethal consequence of treating cause and effect as two **intrinsically independent essences (*parabhāva*)**: if sheer intrinsic "otherness" (*paratva*) were the causal relation linking cause and effect, then since darkness is just as "other" from a lamp as light is, and a pebble is just as "other" from a sprout as a seed is, **anything could arise from anything (*sarvaṃ sarvataḥ sambhavet*)**! Intrinsic essential separation between cause and effect severs causal specificity (*pratiniyama*).\n\n**4. Corners 3 & 4 — *Na Dvābhyām* and *Nāpy Ahetutaḥ*:** A hybrid position claiming effects arise partly from self and partly from other (*dvābhyām*, as proposed by dualist or Jaina syntheses) merely inherits *both* defects—the pointlessness of *svataḥ* and the chaos of *parataḥ*. Finally, abandoning causes altogether (*ahetutaḥ*, Cārvāka acausalism) destroys empirical regularity and renders all purposeful effort (*ārambha*) futile: if effects occurred without conditions, everything would arise everywhere at once, and oil could be pressed from sand.\n\n**5. Preserving Conventionality via *Prasajya-pratiṣedha*:** Candrakīrti emphasizes that Nāgārjuna negates each horn via non-implicative negation (*prasajya-pratiṣedha*), refusing to infer *parataḥ* from *na svataḥ* or endorse any counter-thesis. While intrinsic origination collapses under ultimate analysis, ordinary dependent arising of sprouts from seeds stands untouched as conventional truth (*saṃvṛti*).',
        simpleAnswerHi:
          '1. **MMK 1.1 की *Catuṣkoṭi*:** *Pratyaya-parīkṣā* की शुरुआत में Nāgārjuna *svabhāva* वाली उत्पत्ति के चारों संभावित रास्तों—खुद से (*svataḥ*), दूसरे से (*parataḥ*), दोनों से (*dvābhyām*) और बिना कारण के (*ahetutaḥ*)—को एक साथ खारिज करते हैं।\n2. **चारों कोनों का खंडन:** पहला कोना (*na svataḥ*) Sāṃkhya के *satkāryavāda* को तोड़ता है क्योंकि जो पहले से है उसका फिर से पैदा होना बेकार (*vyartha*) है और *anavasthā* लाता है; दूसरा (*nāpi parataḥ*) Abhidharma/Nyāya के *parabhāva* पर प्रहार करता है कि सिर्फ अलग होने से तो दीये से अंधेरा भी निकल आएगा (*sarvaṃ sarvataḥ*); तीसरा दोनों की गलतियां जोड़ता है और चौथा (*ahetutaḥ*) पूरे कारण-नियम और कर्म को नष्ट कर देता है।\n3. **पद्धतिगत स्पष्टता:** Candrakīrti याद दिलाते हैं कि यह खंडन *prasajya-pratiṣedha* (बिना कोई दूसरा *svabhāva* माने किया गया निषेध) है, जो *saṃvṛti* में बीज से अंकुर उगने को पूरी तरह स्वीकार करता है।',
        examinerNote:
          'Must accurately match Sāṃkhya to *svataḥ* and Abhidharma/Nyāya to *parataḥ*, explaining *vyartha/anavasthā* and *sarvaṃ sarvataḥ* precisely.',
        sourceAnchor: 'MMK 1.1 & Prasannapadā Ch. 1 (Vaidya 1960; Sprung 1979, pp. 44–58)',
      },
      {
        id: 'u3_w3',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically analyze Nāgārjuna’s examination of the four *pratyayas* (*MMK* 1.2–1.14) and Candrakīrti’s methodological defense of *prasaṅga* against Bhāviveka’s *svatantra* inference in *Prasannapadā* Ch. 1, assessing the broader clash between *svabhāvavādins* and *niḥsvabhāvavādins*.',
        questionHi:
          'चार *pratyayas* (*MMK* 1.2–1.14) पर Nāgārjuna के विश्लेषण और *Prasannapadā* अध्याय 1 में Bhāviveka के *svatantra* अनुमान के खिलाफ Candrakīrti के *prasaṅga* बचाव का आलोचनात्मक विश्लेषण करें, साथ ही *svabhāvavādins* और *niḥsvabhāvavādins* के बड़े टकराव का मूल्यांकन करें।',
        keyTermsToInclude: [
          'Catvāraḥ Pratyayāḥ',
          'Svabhāva / Parabhāva (MMK 1.3)',
          'Kriyā',
          'Prasaṅga vs. Svatantra',
          'Prasajya-pratiṣedha',
          'Niḥsvabhāvavāda',
        ],
        answerOutline: [
          'Introduction: Turning from general origination (1.1) to Buddhist Abhidharma’s four *pratyayas* (1.2–1.14).',
          'Textual critique of *svabhāva/parabhāva* (1.3), *kriyā* (1.4–1.5), *sat/asat* recipients (1.6), and each *pratyaya* individually (1.7–1.10) plus *phala* location (1.11–1.14).',
          'Candrakīrti vs. Bhāviveka in *Prasannapadā* Ch. 1: why *svatantra* logic compromises *niḥsvabhāvavāda* and why *prasaṅga* + *prasajya-pratiṣedha* succeeds.',
          'Comparative assessment across DSC 1: *niḥsvabhāvavāda* vs. Vedic/Upaniṣadic *Sat*, Jaina *svacatuṣṭaya*, and realist *pramāṇa*.',
        ],
        modelAnswer:
          '**1. From General Causation to Abhidharma’s Technical Conditions:** Having dismantled the four general theories of origination in *Mūlamadhyamakakārikā* (MMK) 1.1, Nāgārjuna confronts the sophisticated Buddhist essentialist (*Svabhāvavādin* Abhidharma). The Ābhidharmika concedes that no permanent *ātman* or Vedic *Sat* creates things, yet insists that real momentary *dharmas* possessing intrinsic nature (*svabhāva*) genuinely arise through **four causal conditions (*catvāraḥ pratyayāḥ*, MMK 1.2)**: (1) *hetu-pratyaya* (root generating cause), (2) *ālambana-pratyaya* (objective cognitive support), (3) *samanantara-pratyaya* (immediately preceding condition), and (4) *adhipati-pratyaya* (dominant/governing condition), declaring there is no fifth. Across **MMK 1.3–1.14** (*Prasannapadā* Ch. 1; Vaidya ed., Sprung trans., pp. 58–75), Nāgārjuna proves that essentialism collapses even inside Buddhist technical taxonomy.\n\n**2. Ontological Collapse of *Svabhāva* and *Parabhāva* (MMK 1.3–1.6):** Nāgārjuna strikes first at the root in **MMK 1.3**: *"No intrinsic nature (svabhāva) of entities exists in the conditions etc.; when svabhāva does not exist, parabhāva (intrinsic other-nature) does not exist either."* Essentialists imagine that if a sprout lacks its own *svabhāva*, it can still depend on the *parabhāva* of seed, soil, and water. Nāgārjuna exposes the hidden dependency: *parabhāva* simply means *another entity’s own svabhāva*. Once *svabhāva* is absent everywhere, *parabhāva* vanishes with it! Next, **MMK 1.4** dismantles causal activity (*kriyā*): activity cannot possess conditions (otherwise infinite regress of further conditions), nor lack conditions (or activity would not be conditioned)—and without activity, conditions cannot act. **MMK 1.5** highlights circularity: conditions are called "conditions" only *insofar as* an effect arises dependent on them; before the effect arises, how are they non-conditions (*apratyayāḥ*)? Above all, **MMK 1.6** springs an inescapable dilemma: *"Neither for a non-existent (asat) nor for an existent (sat) entity is a condition coherent."* An already existent (*sat*) entity needs no condition to bring it into being; a non-existent (*asat*) entity is nothing at all, so whose condition could it possibly be (*kasya pratyayaḥ*)?\n\n**3. Dismantling Each of the Four *Pratyayas* and the Locus of *Phala* (MMK 1.7–1.14):** Armed with this logic, Nāgārjuna examines each condition in sequence: **(a) *Hetu-pratyaya* (1.7):** If a *dharma* arises neither as existent, non-existent, nor both, how can there be a "producing root cause" (*nirvartako hetuḥ*)? **(b) *Ālambana-pratyaya* (1.8):** If a mental event already exists prior to its object-support, *ālambana* is redundant; if it does not yet exist, what mental state is the object supporting? **(c) *Samanantara-pratyaya* (1.9):** Before *dharmas* have arisen, cessation (*nirodha*) cannot occur; once the preceding moment has actually ceased, a vanished non-entity lacks causal potency to serve as an immediate condition! **(d) *Adhipati-pratyaya* (1.10):** Essentialists invoke the Buddha’s famous formula *"this existing, that arises" (asmin satīdaṃ bhavati)* as *adhipati*, yet since entities lack *svabhāva*, that formula states mere conventional interdependence (*idampratyayatā*), never essential production. Finally, **MMK 1.11–1.14** ask where the effect (*phala*) resides prior to arising: it exists neither inside the conditions individually (like oil lacking in a single sand-grain), nor in their aggregate (*sāmagrī*, since summing zeros never produces oil), nor anywhere outside them. If *phala* has no essential residence in conditions, conditions become indistinguishable from non-conditions (*apratyayāḥ pratyayāḥ kutaḥ*, 1.14).\n\n**4. Candrakīrti vs. Bhāviveka in *Prasannapadā* Ch. 1 (*Prasaṅga* vs. *Svatantra*):** Directly within his commentary on MMK 1.1 (Sprung pp. 44–56), Candrakīrti adjudicates a profound methodological schism between **Buddhapālita** (whom Candrakīrti champions, inaugurating **Prāsaṅgika**) and **Bhāviveka** (founder of **Svātantrika**). Bhāviveka rebuked Buddhapālita for merely exposing absurd consequences (*prasaṅga*) of Sāṃkhya’s *svataḥ* thesis without formulating an autonomous Nyāya-style syllogism (*svatantra-anumāna*) equipped with a mutually established subject (*pakṣa*), probative reason (*hetu*), and example (*dṛṣṭānta*). Bhāviveka further feared that negating *svataḥ* without an independent proof slips into implicative negation (**paryudāsa-pratiṣedha**), inadvertently committing the Mādhyamika to *parataḥ*!\n\nCandrakīrti’s reply establishes the hallmark of Prāsaṅgika dialectic: **(i)** An autonomous *svatantra* inference requires both debaters to agree on a commonly verified *pakṣa* and *hetu* grounded in *pramāṇa*. Yet an essentialist conceives every subject and reason as bearing *svabhāva* (even conventionally, as Bhāviveka conceded for *svalakṣaṇas*), whereas a Mādhyamika sees them as empty; hence *no neutral essentialist datum exists* to anchor a *svatantra* syllogism! **(ii)** Buddhapālita’s negation is not *paryudāsa* (which affirms an opposite residue) but **prasajya-pratiṣedha** (bare, non-implicative denial that cancels *svataḥ* without affirming *parataḥ* or any counter-thesis *pratijñā*). **(iii)** By using *prasaṅga* exclusively on the opponent’s own accepted premises (*paraprasiddha*), Candrakīrti avoids falling into *vitaṇḍā* (aimless cavil) while still refusing to reify *svabhāva* even under conventional truth (*saṃvṛti-satya*).\n\n**5. Broader Assessment in *Tattva Mīmāṃsā* (*Svabhāvavāda* vs. *Niḥsvabhāvavāda*):** Across Units 1–4, Nāgārjuna and Candrakīrti mount the decisive anti-essentialist challenge. Whether ultimate essence is cast as non-dual Upaniṣadic *Sat* (Unit 1), *svacatuṣṭaya* Jaina *dravyas* (Unit 2), Ābhidharmika *dharmas*, or Mīmāṃsā’s *autpattika* universals (Unit 4), any self-contained *svabhāva* renders relational change incoherent. Realists like Kumārila protest that total *niḥsvabhāvavāda* erodes objective truth and Vedic duty (*codanā*). Yet Candrakīrti’s Two Truths (*saṃvṛti* and *paramārtha*) demonstrate that abandoning *svabhāva* leaves everyday causality, speech, and compassion intact—stripping away only the metaphysical obsession with autonomous self-existence.',
        simpleAnswerHi:
          '1. **चार *Pratyayas* की चीर-फाड़ (MMK 1.2–1.14):** सामान्य उत्पत्ति (1.1) के बाद Nāgārjuna Abhidharma की चारों शर्तों (*hetu, ālambana, samanantara, adhipati*) की जांच करते हैं। वे दिखाते हैं कि शर्तों में *svabhāva* न होने से *parabhāva* भी नहीं बचता (1.3), कोई *kriyā* (क्रिया) शर्तों से युक्त नहीं हो सकती (1.4–5), न मौजूद (*sat*) और न गैर-मौजूद (*asat*) फल शर्त पकड़ सकता है (1.6), और फिर एक-एक शर्त (*ālambana* 1.8, *nirodha/samanantara* 1.9, *idampratyayatā* 1.10) और फल की मौजूदगी (1.11–14) को नकारकर साबित करते हैं कि शर्तें और गैर-शर्तें (*apratyayāḥ*) बराबर हो जाती हैं।\n2. **Candrakīrti बनाम Bhāviveka:** *Prasannapadā* अध्याय 1 में Candrakīrti Buddhapālita का बचाव करते हैं कि Bhāviveka का स्वतंत्र अनुमान (*svatantra-anumāna*) दोनों पक्षों के लिए एक साझा *svabhāva*-युक्त विषय मांगता है, जो शून्यवाद की जड़ काट देगा—जबकि *prasaṅga* और *prasajya-pratiṣedha* बिना किसी अपने *svabhāva*-पक्ष के विरोधी की ही बात काटते हैं।\n3. **DSC 1 की व्यापक तुलना:** इस तरह *niḥsvabhāvavāda* उपनिषदों के अचल *Sat*, जैनों के *svacatuṣṭaya* और बाद की यथार्थवादी परंपराओं के सामने सबसे तीखी चुनौती खड़ी करता है।',
        examinerNote:
          'This flagship essay must cover both the text-accurate walkthrough of MMK 1.2–1.14 (including 1.3, 1.6, 1.7–10, 1.11–14) AND the *Prasannapadā* Buddhapālita–Bhāviveka–Candrakīrti controversy (*svatantra* vs. *prasaṅga*, *paryudāsa* vs. *prasajya-pratiṣedha*).',
        sourceAnchor: 'MMK 1.1–1.14 & Prasannapadā Ch. 1 (Vaidya 1960; Sprung 1979, pp. 44–75)',
      },

      // --- UNIT 4 WRITTEN Q&As ---
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Explain why Jaimini (*Mīmāṃsā-sūtra* 1.1.2, 1.1.4) and Kumārila (*Ślokavārttika* Sūtra IV) exclude perception (*pratyakṣa*) as a means of knowing Dharma while still affirming external realism.',
        questionHi:
          'समझाएं कि Jaimini (*Mīmāṃsā-sūtra* 1.1.2, 1.1.4) और Kumārila (*Ślokavārttika* सूत्र IV) बाहरी जगत के यथार्थवाद को मानते हुए भी *Dharma* जानने के साधन के रूप में प्रत्यक्ष (*pratyakṣa*) को क्यों बाहर करते हैं।',
        keyTermsToInclude: [
          'Codanālakṣaṇo ’rtho dharmaḥ',
          'Sat-saṃprayoga',
          'Vidyamānopalambhanatvāt',
          'Bhaviṣyat',
          'Ślokavārttika Sūtra IV',
        ],
        answerOutline: [
          'Define Dharma via *codanā* (MS 1.1.2) as future/unseen beneficial duty (*bhaviṣyat artha*).',
          'Analyze MS 1.1.4: *sat-saṃprayoga* affirms external objects (anti-idealist realism), yet *vidyamānopalambhanatvāt* restricts perception to presently existing things.',
          'Note how *Ślokavārttika* Sūtra IV validates both *nirvikalpaka* and *savikalpaka* perception empirically while fencing them off from Dharma.',
        ],
        modelAnswer:
          'In *Mīmāṃsā-sūtra* 1.1.2, Jaimini defines Dharma as *"that desirable good (artha) whose sole indicator is Vedic injunction (codanā)."* Dharma is not a pre-existing physical entity; it is **bhaviṣyat**—an unseen moral *ought* and future ritual efficacy (*apūrva*) to be brought into being by action. Consequently, in *MS* 1.1.3–4, Jaimini investigates whether empirical perception can ground Dharma and rules: *"Perception is the birth of cognition when a person’s senses come into contact with an existent object (**sat-saṃprayoga**); it is NOT a means of knowing Dharma because it apprehends only what is currently present (**vidyamānopalambhanatvāt**)."*\n\nIn *Ślokavārttika* Sūtra IV (*Pratyakṣa-sūtra*, Jha pp. 77–112), Kumārila Bhaṭṭa highlights the genius of this two-part definition. First, **sat-saṃprayoga** anchors uncompromising realism against Buddhist *śūnyavāda* and *vijñānavāda*: both *nirvikalpaka* and *savikalpaka* perception grasp real external objects and universals (*jāti*). Second, **vidyamānopalambhanatvāt** sets a strict domain boundary: senses register only present material facts, and inference (*anumāna*) depends on prior perception. Therefore, perception neither reveals Dharma nor can it contradict Vedic *codanā*.',
        simpleAnswerHi:
          '1. **MS 1.1.2 में *Dharma* का स्वरूप:** Jaimini *Dharma* को ऐसा कल्याणकारी कर्तव्य (*artha*) बताते हैं जिसका एकमात्र सूचक वैदिक आदेश (*codanā*) है। *Dharma* कोई अभी सामने पड़ी भौतिक वस्तु नहीं बल्कि भविष्य में कर्म से फलने वाला अनदेखा कर्तव्य (*bhaviṣyat*) है।\n2. **MS 1.1.4 की दोहरी धार:** सूत्र 1.1.4 प्रत्यक्ष को इंद्रियों और *मौजूद वस्तु* के संपर्क (*sat-saṃprayoga*) से जन्मा बताकर बौद्ध विज्ञानवाद के खिलाफ बाहरी दुनिया की वास्तविकता पक्की करता है; लेकिन साथ ही *vidyamānopalambhanatvāt* जोड़कर यह भी तय कर देता है कि प्रत्यक्ष केवल अभी मौजूद चीज़ें ही पकड़ सकता है।\n3. ***Ślokavārttika* सूत्र IV का निष्कर्ष:** Kumārila सांसारिक अनुभव में *nirvikalpaka* और *savikalpaka* दोनों प्रत्यक्षों को सच्चा मानते हैं, पर चूंकि *Dharma* अभी मौजूद नहीं है, इसलिए उसे जानने की सीमा प्रत्यक्ष से बाहर रखकर केवल *codanā* को सौंपी जाती है।',
        examinerNote:
          'Emphasize the *dual* force of MS 1.1.4: defending external objects (*sat-saṃprayoga*) while excluding Dharma (*vidyamānopalambhanatvāt*).',
        sourceAnchor: 'Mīmāṃsā-sūtra 1.1.2–4; Ślokavārttika Sūtra IV (Jha 1909, pp. 77–112)',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Expound Kumārila Bhaṭṭa’s doctrine of *Svataḥ-prāmāṇya* in *Ślokavārttika* Sūtra II (*Codanā-sūtra*), showing why intrinsic validity is essential to defend *apauruṣeya* Vedic authority and refute Nyāya’s infinite regress.',
        questionHi:
          '*Ślokavārttika* सूत्र II (*Codanā-sūtra*) में Kumārila Bhaṭṭa के *Svataḥ-prāmāṇya* सिद्धांत को समझाएं और दिखाएं कि यह अपौरुषेय (*apauruṣeya*) वेद की प्रामाणिकता बचाने तथा Nyāya के *anavasthā* को काटने के लिए क्यों ज़रूरी है।',
        keyTermsToInclude: [
          'Svataḥ-prāmāṇya',
          'Utpattau svataḥ / Jñaptau svataḥ',
          'Parataḥ-aprāmāṇya',
          'Anavasthā',
          'Kāraṇa-doṣa / Bādhaka',
          'Apauruṣeyatva',
        ],
        answerOutline: [
          'State Kumārila’s core asymmetry: *prāmāṇya* is *svataḥ* (both *utpatti* and *jñapti*), while *aprāmāṇya* is *parataḥ*.',
          'Reconstruct the anti-Nyāya regress (*anavasthā*) argument against *parataḥ-prāmāṇya*.',
          'Explain how *kāraṇa-doṣa* and *bādhaka* account for illusions without undermining intrinsic validity.',
          'Show the direct theological/epistemic payoff: defending the authorless (*apauruṣeya*) Veda.',
        ],
        modelAnswer:
          '**1. The Thesis (*Prāmāṇyaṃ Svataḥ, Aprāmāṇyaṃ Parataḥ*):** In *Ślokavārttika* Sūtra II (*Codanā-sūtra*, Ganganatha Jha trans. 1909, pp. 27–88), Kumārila Bhaṭṭa constructs one of Indian epistemology’s landmark theories: **Svataḥ-prāmāṇya** (intrinsic validity of cognition). Classical Indian schools divide cleanly over how truth and falsity arise (*utpatti*) and become known (*jñapti*). Nyāya treats *both* validity and invalidity as extrinsic (*parataḥ*); Buddhism often treats invalidity as intrinsic and validity as extrinsic (*parataḥ* via practical success); Sāṃkhya is schematized as taking both as intrinsic. Kumārila champions an exact asymmetry: a cognition’s **validity arises intrinsically (*utpattau svataḥ*)** from the normal generative conditions of cognition itself (needing no extra positive virtue *guṇa*, simply absence of defects) and is **ascertained intrinsically (*jñaptau svataḥ*)** the very moment cognition manifests its object, inspiring immediate confidence (*niścaya*) and action.\n\n**2. The Infinite Regress Proof Against Nyāya (*Anavasthā*):** Suppose, with Nyāya, that cognition C₁ ("Here is water") is neither generated valid nor known to be true until an external test cognition C₂ confirms practical fulfillment (*pravṛtti-sāmarthya*—drinking and quenching thirst), or until verbal testimony is verified by checking the speaker’s reliability (*āptatva*). How do we know C₂ is itself true? Under *parataḥ-prāmāṇya*, C₂ would require a third validating test C₃, and C₃ a fourth, precipitating an unstoppable **infinite regress (*anavasthā*)** where no cognition could ever achieve justification! Kumārila clarifies that when we double-check distant shimmering water, that test merely *removes an occasional subjective doubt* (*saṃśaya-nirāsa*) by checking that no defect interfered; once we taste water, that taste-cognition’s own validity must still be accepted *svataḥ*.\n\n**3. Explaining Error Extrinsically (*Parataḥ-aprāmāṇya*):** Critics ask how illusions (mistaking mother-of-pearl for silver, or a rope for a snake) arise if cognitions are inherently self-validating. Kumārila assigns **invalidity (*aprāmāṇya*) strictly to extrinsic causes (*parataḥ*)**: positive causal defects (**kāraṇa-doṣa**, such as dim dusk light, jaundiced bile, distance, or a human speaker’s delusion/deceit) distort cognition. Falsity is subsequently discovered not through lack of an extra truth-certificate, but via a positive **bādhaka-pratyaya** (sublating cognition: *"This is shell, not silver"*) or explicit discovery of the defect.\n\n**4. Securing *Apauruṣeya* Vedic *Codanā*:** The decisive strategic goal of *Codanā-sūtra* is protecting Vedic *dharma*. Because the Veda is **apauruṣeya** (authorless, resting on the *autpattika* word–meaning relation of MS 1.1.5), there is *no* human or divine speaker whose moral reliability (*āptatva*) could ever be tested externally under Nyāya’s *parataḥ-prāmāṇya*. By establishing *svataḥ-prāmāṇya*, Kumārila demonstrates that the Veda enjoys **total absence of speaker-defects (*vaktṛ-doṣābhāva*)**; and since perception grasps only present facts (*vidyamānopalambhanatvāt*, MS 1.1.4), no empirical *bādhaka* can contradict unseen *dharma*. Thus Vedic *codanā* stands infallibly self-validated.',
        simpleAnswerHi:
          '1. **मूल सिद्धांत (*Prāmāṇyaṃ Svataḥ, Aprāmāṇyaṃ Parataḥ*):** Kumārila के अनुसार हर ज्ञान अपनी उत्पत्ति (*utpatti*) और अपने जाने जाने (*jñapti*) दोनों में अपने आप (*svataḥ*) ही सच्चा होता है—उसे सच साबित करने के लिए किसी बाहर की मुहर की ज़रूरत नहीं। केवल असत्यता (*aprāmāṇya*) बाहरी दोष (*kāraṇa-doṣa*) या बाद में काटने वाले ज्ञान (*bādhaka*) से यानी *parataḥ* आती है।\n2. **Nyāya के खिलाफ *Anavasthā* तर्क:** अगर Nyāya की तरह ज्ञान C₁ की सच्चाई जांचने के लिए दूसरा ज्ञान C₂ (जैसे फल मिलने की जांच) चाहिए, तो C₂ को परखने के लिए C₃ चाहिए होगा और यह अनंत सिलसिला (*anavasthā*) कभी नहीं रुकेगा।\n3. ***Apauruṣeya* वेद की रक्षा:** क्योंकि वेद किसी इंसान या ईश्वर के बनाए नहीं हैं (*apauruṣeya*), उनमें किसी वक्ता का दोष (*vaktṛ-doṣa*) हो ही नहीं सकता—इसलिए *svataḥ-prāmāṇya* ही वेदों को अपने आप में अचूक प्रमाण साबित करता है।',
        examinerNote:
          'Must explicitly distinguish *utpattau svataḥ* from *jñaptau svataḥ*, state the *anavasthā* regress against Nyāya, and tie *vaktṛ-doṣābhāva* directly to the *apauruṣeya* Veda.',
        sourceAnchor: 'Ślokavārttika of Kumārila Bhaṭṭa, Sūtra II Codanā-sūtra (Jha 1909, pp. 27–88)',
      },
      {
        id: 'u4_w3',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Compare and critically evaluate the debate between Kumārila Bhaṭṭa and Prabhākara Miśra on *Arthatantra*, *śābdabodha* (*abhihitānvaya* vs. *anvitābhidhāna*), *khyāti*, and the nature of Vedic *codanā*, showing how Mīmāṃsā completes *Tattva Mīmāṃsā* against anti-essentialism.',
        questionHi:
          '*Arthatantra*, *śābdabodha* (*abhihitānvaya* बनाम *anvitābhidhāna*), *khyāti* और वैदिक *codanā* के स्वरूप पर Kumārila Bhaṭṭa और Prabhākara Miśra की बहस की तुलना व आलोचनात्मक मूल्यांकन करें—यह दिखाते हुए कि Mīmāṃsā *niḥsvabhāvavāda* के खिलाफ *Tattva Mīmāṃsā* को कैसे पूरा करती है।',
        keyTermsToInclude: [
          'Arthatantra',
          'Bhāvanā vs. Niyoga / Kārya',
          'Abhihitānvaya vs. Anvitābhidhāna',
          'Viparītakhyāti vs. Akhyāti',
          'Jñātatā vs. Triputī',
          'Autpattika / Apūrva',
        ],
        answerOutline: [
          'Introduction: Shared Mīmāṃsā realism (*svataḥ-prāmāṇya*, *autpattika*, external world) vs. internal split over *Arthatantra* in *Mīmāṃsā-sūtra* Ch. 1.',
          'Axis 1: *Arthatantra*, *Siddhārtha* meaningfulness, and *Bhāvanā* (Kumārila) vs. *Kārya / Niyoga* (Prabhākara).',
          'Axis 2: *Śābdabodha* (*Abhihitānvayavāda* vs. *Anvitābhidhānavāda*) and *Apūrva* location.',
          'Axis 3: Epistemology & Error (*Viparītakhyāti* + inferred *Jñātatā* vs. *Akhyāti* + *Triputī-saṃvit*).',
          'Synthesis: How Mīmāṃsā closes the *svabhāva* vs. *niḥsvabhāva* dialectic of Units 1–4.',
        ],
        modelAnswer:
          '**1. Shared Realist Front vs. Internal Mīmāṃsā Rift:** After Nāgārjuna and Candrakīrti’s devastating *niḥsvabhāvavāda* critique (Unit 3), Pūrva Mīmāṃsā mounts classical Indian philosophy’s most rigorous linguistic and realist counter-defense. Grounded in Jaimini’s *Mīmāṃsā-sūtra* Chapter 1, *Śabara-bhāṣya* (Ganganatha Jha 1933, pp. 1–48), and Kumārila Bhaṭṭa’s *Ślokavārttika*, Sūtras I–IV (Jha 1909, pp. 1–112), both **Kumārila Bhaṭṭa** (*Bhāṭṭa* school) and **Prabhākara Miśra** (*Prābhākara / Guru* school, authoring *Bṛhatī* on Śabara) unite against Buddhist idealism and *śūnyavāda*. Together they uphold external reality via *sat-saṃprayoga* (MS 1.1.4), intrinsic cognitive validity (*svataḥ-prāmāṇya*), the eternal uncreated bond between word and meaning (*autpattika*, MS 1.1.5—defending eternal *varṇas* and real universals *jāti* against Buddhist *apoha* and grammatical *sphoṭa*), unseen ritual potency (*apūrva*), and authorless Vedic authority (*apauruṣeyatva*, rejecting a creator *Īśvara*). Yet within *Mīmāṃsā-sūtra* Chapter 1, Kumārila and Prabhākara fracture sharply over **Arthatantra**—whether meaning, reality, and Vedic *codanā* are governed primarily by objective things and beneficial ends (*artha / siddhārtha / bhāvanā*) or exclusively by imperative action (*kārya / niyoga*).\n\n**2. *Arthatantra* and *Siddhārtha* vs. *Kārya / Niyoga*:** For **Kumārila**, language and cognition are *arthatantra* in a broad objective-realist sense: words independently denote real objective entities (*jāti/artha*, *MS* 1.1.5), and cognition tracks external facts (*vastu*). Consequently, purely declarative sentences describing existent states of affairs (**siddhārtha**, e.g., *"A son is born to you"* or Upaniṣadic affirmations of Brahman) possess independent meaningfulness and *prāmāṇya* without needing to be reduced to commands. Inside Vedic ritual injunctions (*codanā*), what actually drives the human agent is **bhāvanā** (literally "bringing into being"—the productive impetus connecting an enjoined rite to a desired beneficial fruit **phala**, such as *svargakāmo yajeta*). **Prabhākara**, by contrast, enforces a strict **kārya-tantra** hermeneutic: observing how children first acquire language solely by watching elders utter commands and execute actions (*vṛddha-vyavahāra*—"Bring the cow!" "Tie the cow!"), he insists that sentences primarily convey **kārya** (what ought to be done). Non-injunctive Vedic passages (*siddhārtha* or *arthavāda*) enjoy *no* independent authority; they remain valid *only* as subordinate auxiliaries (*śeṣa*) praising or specifying an injunction (*vidhi*). Above all, Prabhākara grounds Vedic duty not in self-interested desire for *phala*, but in unconditional **niyoga**—a categorical moral imperative directly signified by the injunctive suffix that generates its own binding force (identical with *apūrva*), whereas Kumārila treats *apūrva* as an unseen potency deposited inside the agent’s soul (*ātma-niṣṭha*) bridging transient ritual performance to future *svarga*.\n\n**3. *Śābdabodha*: *Abhihitānvayavāda* vs. *Anvitābhidhānavāda*:** This clash over *artha* versus *kārya* generates two rival theories of sentence comprehension (*śābdabodha*). Kumārila champions **Abhihitānvayavāda** ("relation of the already-expressed"): individual words first express their own isolated, context-free meanings (*padārtha*) via their innate *autpattika* potency, and those expressed meanings *subsequently* synthesize into sentence-meaning (*vākyārtha*) through syntactic expectancy (*ākāṅkṣā*), semantic compatibility (*yogyatā*), and spatial-temporal proximity (*sannidhi*). Prabhākara champions **Anvitābhidhānavāda** ("expression of the already-related"): words *never* convey isolated bare meanings in abstraction; every word expresses its meaning *only as already syntactically bound* to an action (*kāryānvita*). Kumārila’s *Bhāṭṭa* critics press Prabhākara sharply: if every word already conveyed the entire related sentence, subsequent words would be redundant; moreover, how can humans immediately understand purely factual news or poetry containing zero command? Prabhākara retorts that words signify only *anvita* (their *capacity* to link with a *kārya* without dragging the full meanings of other words inside them), preserving practical learning via *vṛddha-vyavahāra*—a dispute whose echoes reach straight into Advaita Vedānta’s defense of *Tat Tvam Asi* (which adopts Kumārila’s *Abhihitānvaya* to safeguard *siddhārtha* sentences against Prabhākara’s *vidhi*-reductionism!).\n\n**4. Epistemology of Error (*Khyāti*) and Self-Awareness (*Jñātatā* vs. *Triputī*):** Ironically, Prabhākara pushes object-dependence (*arthatantra* in awareness) even further inside perception itself. Affirming literally that *every direct awareness (*anubhūti*) is faithful to real *artha* (*sarvaṃ jñānaṃ pramāṇam*)*, Prabhākara defends **Akhyātivāda** (theory of non-apprehension): in a shell–silver illusion, there is *zero* positive error! One genuinely perceives *"thisness"* (real shell-brightness) and genuinely remembers *"silver"*, merely failing to apprehend the distinction between them (*bhedāgraha*) because memory loses its "pastness-tag" (*smṛti-pramoṣa*). Furthermore, through **Triputī-pratyakṣavāda**, every cognition simultaneously self-illuminates (*svaprakāśa*) three components in one flash: knower (*pramātā*), object (*prameya*), and cognition (*pramā*). **Kumārila** rejects both claims: under **Viparītakhyāti**, extrinsic causal defects (*kāraṇa-doṣa* like dim light) produce a genuine positive misjudgment (apprehending shell *as* silver—necessary, Kumārila argues, to explain why someone actively runs to pick up the shell rather than standing paralyzed by mere omission!). And against *Triputī*, Kumārila insists cognition itself is *never* directly perceived—it is inferred (*anumeya*) solely from **jñātatā** (*prākaṭya*, "knownness"), a real relational property produced inside the external object, reinforcing Mīmāṃsā’s uncompromising external realism.\n\n**5. Concluding Evaluation in *Tattva Mīmāṃsā*:** Seen across the full arc of DSC 1, the Bhāṭṭa–Prābhākara dialogue completes the monumental confrontation between *svabhāvavādins* and *niḥsvabhāvavādins*. Where Nāgārjuna and Candrakīrti dissolve every intrinsic essence, permanent universal, and uncreated word–meaning nexus under *catuṣkoṭi* and *prasaṅga*, Mīmāṃsā stands as the staunch defender of realist order—anchoring sense-perception in *sat-saṃprayoga*, cognition in *svataḥ-prāmāṇya*, language in *autpattika* universals, and moral causality in *codanā* and *apūrva*. Their internal clash over *artha/bhāvanā* versus *kārya/niyoga* sharpens the core question of *Tattva Mīmāṃsā*: whether ultimate reality is discovered through objective contemplation of *what is* (Upaniṣadic *Sat* and Kumārila’s *siddhārtha*) or enacted through unconditional moral *praxis* (Prabhākara’s *kārya*).</p>',
        simpleAnswerHi:
          '1. **साझा मोर्चा और भीतरी दरार:** Nāgārjuna के *niḥsvabhāvavāda* के बाद Pūrva Mīmāṃsā *svataḥ-prāmāṇya*, *autpattika* शब्द-अर्थ संबंध और बाहरी यथार्थवाद के सहारे मजबूत बचाव करती है, पर *Arthatantra* के सवाल पर Kumārila (Bhāṭṭa) और Prabhākara (Prābhākara) दो राहों पर बंट जाते हैं।\n2. **चार मुख्य टकराव के बिंदु:** (a) **अर्थ और कर्म:** Prabhākara केवल करने योग्य आज्ञा (*kārya / niyoga*) में ही वैदिक वाक्यों का अर्थ मानते हैं और तथ्य-वाक्यों (*siddhārtha*) को गौण रखते हैं, जबकि Kumārila *bhāvanā* के साथ-साथ स्वतंत्र *siddhārtha* तथ्यों की सच्चाई बचाते हैं। (b) **वाक्यार्थ (*Śābdabodha*):** Kumārila का *Abhihitānvayavāda* (पहले शब्दों के अलग अर्थ, फिर वाक्य में मेल) बनाम Prabhākara का *Anvitābhidhānavāda* (शब्द केवल वाक्य/आज्ञा में जुड़े रूप में ही अर्थ देते हैं), साथ ही *apūrva* का स्थान। (c) **भ्रम और ज्ञान:** Kumārila का *Viparītakhyāti* + अनुमान से जाना गया ज्ञान (*jñātatā*) बनाम Prabhākara का *Akhyāti* (*bhedāgraha*, हर अनुभव अपने आप में सच) + स्वयं-प्रकाश *Triputī-saṃvit*।\n3. **समापन संश्लेषण:** इन दोनों धड़ों के ज़रिए Mīmāṃsā भाषा और यथार्थ के ठोस आधार पर *svabhāva* बनाम *niḥsvabhāva* के पूरे विमर्श को तार्किक परिणति तक पहुंचाती है।',
        examinerNote:
          'Reward essays that seamlessly map the fourfold contrast (*Abhihitānvaya/Anvitābhidhāna*, *Viparītakhyāti/Akhyāti*, *Jñātatā/Triputī*, *Bhāvanā/Niyoga*) back to *Arthatantra*, *Autpattika*, *Apūrva*, and Mīmāṃsā’s anti-Madhyamaka realism.',
        sourceAnchor: 'Mīmāṃsā-sūtra Ch. 1; Śabara-bhāṣya (Jha 1933); Ślokavārttika Sūtras I–IV (Jha 1909); Ramulu (1990)',
      },
    ],
  },
};

export default suite;
