import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem4_dse_66',
  code: 'DSE 66',
  semester: 4,
  title: 'Philosophy of Music',
  guideWords: 'From Nāda & Sound-Structures to Musical Expression and Value',
  orientation: {
    simpleOverview:
      'Why do we call Beethoven’s Fifth Symphony "music," while a car alarm or the roar of traffic is just noise? And where exactly does a symphony "live"—is it the paper score, one concert performance, or an timeless blueprint waiting in Platonic heaven to be discovered? Even stranger: instrumental music has no words and no feelings of its own, yet a solo cello can sound deeply sad and bring listeners to tears! This course guides you through four central mysteries of music philosophy, blending Western aesthetics with classical Indian thinking on nada (sacred resonant sound), raga, and rasa (savored emotional essence): what counts as music, what kind of thing a musical work is, how pure sound carries emotion, and why music matters deeply to a good human life.',
    simpleOverviewHi:
      'हम Beethoven की Fifth Symphony को "संगीत" (music) क्यों कहते हैं, जबकि car alarm या ट्रैफिक के शोर को सिर्फ noise मानते हैं? और आखिर एक symphony "रहती" कहां है—क्या वह कागज़ के score में है, किसी एक concert में, या गणित की संख्याओं जैसी किसी timeless दुनिया में जिसकी खोज की जाती है? इससे भी हैरान करने वाली बात: बिना शब्दों के instrumental संगीत के पास खुद का कोई दिल या दिमाग नहीं होता, फिर भी एक अकेला cello इतना उदास सुनाई देता है कि सुनने वाले की आंखें नम हो जाती हैं! यह course आपको Western aesthetics और भारतीय परंपरा (nāda, rāga, और rasa) को मिलाकर संगीत दर्शन के चार बड़े रहस्यों से जोड़ता है: संगीत क्या है, musical work किस तरह की चीज़ है, शुद्ध आवाज़ भावनाएं कैसे जगाती है, और इंसान की अच्छी ज़िंदगी के लिए संगीत इतना ज़रूरी क्यों है।',
    whatIsIt:
      'Philosophy of Music investigates what makes organized sound into music, what kind of entity a musical work is, how pure instrumental sound can embody or move us to emotion, and why musical engagement occupies such a central place in human flourishing. Bridging analytic aesthetics and classical Indian musicology (saṅgīta-śāstra), this course moves from foundational definitions and the Sanskrit rasa–nāda tradition to metaphysical debates over Platonist sound-structures, the enigma of musical expressiveness, and pluralist versus praxial accounts of musical value.',
    whyItMatters:
      'Music is among the most pervasive yet philosophically puzzling human practices: unlike painting or sculpture, a symphony cannot be locked in a vault; unlike literature, pure “absolute” music states no propositions; and unlike mere tools, music is prized both for its own sake and for social, spiritual, and educational transformation. Studying the philosophy of music sharpens metaphysical reasoning (abstract types vs. concrete tokens), philosophy of mind and emotion (affective perception vs. belief-based emotion), and value theory (intrinsic vs. instrumental worth), while illuminating India’s ancient synthesis of sonic craft, cosmology, and aesthetic savouring.',
    unitArc:
      'The four units unfold as a continuous dialectical progression. Unit 1 establishes the foundational questions of what counts as music (Andrew Kania) alongside early Indian aesthetic frameworks of nāda, śruti, rāga, tāla, and rasa (Jonathan Katz). Unit 2 tackles the ontological puzzle raised by Unit 1: if music is a trans-performative cultural practice, do musical works exist as eternal Platonic types (Peter Kivy) or historically situated, humanly created entities (Stefano Predelli)? Unit 3 shifts from ontology to phenomenology and mind: how do those musical structures—now understood ontologically—produce emotional effects, and are emotions located in the listener, composer, or the music itself (Paul Boghossian, Saam Trivedi)? Unit 4 asks the culminating axiological question: given what music is and how it moves us, what makes music valuable—both intrinsically as an experiential art (Jerrold Levinson) and praxially within education and communal life (Thomas A. Regelski)?',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Foundational distinctions between sound and music, abstract and concrete, arousal and expression, and intrinsic versus instrumental value.',
        competency:
          'Define core Western and Indian terms (organized sound, type/token, expressiveness vs. arousal, nāda, śruti, rāga, rasa) and identify the central question of each unit.',
        diagnosticCheck:
          'Can you explain why a symphony is neither identical to its printed score nor to a single performance, and contrast āhata with anāhata nāda?'
      },
      {
        tier: 'Intermediate',
        focus: 'Textual mastery of Kania, Katz, Kivy, Predelli, Boghossian, Trivedi, Levinson, and Regelski.',
        competency:
          'Reconstruct the positive arguments of Musical Platonism, response-dependent/property theories of expressiveness, experiential pluralism, and praxialism in music education.',
        diagnosticCheck:
          'Can you trace Kivy’s defense of discovery over creation and distinguish Katz’s account of early Indian śāstra–rasa integration from pure formalism?'
      },
      {
        tier: 'Advanced',
        focus: 'Dialectical critique, counterexamples, and cross-tradition synthesis across ontology, mind, and axiology.',
        competency:
          'Evaluate Predelli’s modal and historical objections to Kivy, compare Trivedi’s animated/property model with arousalism and contour theories, and test Boghossian’s explanation of musical motion.',
        diagnosticCheck:
          'Can you demonstrate formally why two sonically identical compositions from different centuries challenge pure sound-structure Platonism?'
      },
      {
        tier: 'Expert',
        focus: 'Methodological meta-aesthetics, subtle conceptual boundaries, and comparative research synthesis.',
        competency:
          'Critique descriptivist vs. revisionary musical ontology, resolve the paradox of negative emotion via Levinson and rasa theory, and integrate Regelski’s Aristotelian praxis with Levinsonian experientialism.',
        diagnosticCheck:
          'Can you diagnose the exact gap between “music expressing E” and “music being expressive of E” while contrasting aesthetic autonomy with praxial flourishing?'
      }
    ]
  },
  unitsContent: [
    {
      unitNumber: 1,
      unitTitle: 'Introduction',
      whatThisUnitCovers:
        'Surveys the core conceptual agenda of analytic philosophy of music—defining music, distinguishing sound from tone, and mapping ontology, expression, understanding, and value (Andrew Kania 2013)—alongside early Indian musical aesthetics in Bharata’s Nāṭyaśāstra and Śārṅgadeva’s Saṅgītaratnākara, covering saṅgīta, nāda, śruti, rāga, tāla, and rasa (Jonathan Katz 1996).',
      simpleIntro:
        'Close your eyes and listen to rain drumming on a tin roof, birds singing at dawn, and John Cage sitting silently at a piano for four minutes and thirty-three seconds. Which of those count as music, and why? Defining music turns out to be surprisingly hard—if it’s just "organized sound," speech and ticking clocks qualify; if it requires melody and rhythm, avant-garde sound art gets left out! This unit introduces the core puzzles of Western music philosophy alongside early Indian traditions, where sangita unites song, instruments, and dance, and thinkers trace music from primal cosmic vibration (nada) down to fine microtonal intervals (sruti) and emotional flavor (rasa).',
      simpleIntroHi:
        'आंखें बंद करके टिन की छत पर बारिश की आवाज़, सुबह चिड़ियों की चहचहाहट, और John Cage को चार मिनट तैंतीस सेकंड तक piano के सामने चुपचाप बैठे हुए सुनिए—इनमें से किसे आप "music" कहेंगे और क्यों? संगीत को परिभाषित करना बड़ा टेढ़ा काम है: अगर यह सिर्फ "organized sound" है तो बोलचाल और टिक-टिक करती घड़ी भी संगीत बन जाएगी, और अगर इसमें melody व rhythm जरूरी मानें तो आधुनिक avant-garde sound art बाहर हो जाएगा! इस unit में आप Western music philosophy के बुनियादी सवालों के साथ शुरुआती भारतीय परंपरा (saṅgīta) को जानेंगे, जहां गीत, वाद्य और नृत्य एक साथ चलते हैं और विचारक ब्रह्मांड की मूल ध्वनि nāda से लेकर 22 śrutis और भावनाओं के रस (rasa) तक संगीत को जोड़ते हैं।',
      readingGuides: [
        {
          citation: 'Kania, A. (2013). Music (The Routledge Companion to Aesthetics).',
          simpleTakeaway:
            'Andrew Kania maps the big questions every philosophy of music asks, starting with the hardest one: what separates music from ordinary noise? Comparing definitions based on sound, human intention, and listening for beauty, he shows why music sits at the crossroads of craft, performance, emotion, and cultural tradition.',
          deepInsight:
            'Kania critically examines two-tier definitions of music (e.g., intentionally organized sounds/silences intended to be heard aesthetically or having musical features like pitch/rhythm) and previews key ontological, expressive, and value debates, exposing edge cases like John Cage’s 4′33″ and soundscapes.',
          simpleTakeawayHi:
            'Andrew Kania संगीत के दर्शन के सबसे बड़े सवालों का नक्शा खींचते हैं, और शुरुआत सबसे मुश्किल सवाल से होती है: संगीत को आम शोर से अलग क्या चीज़ करती है? आवाज़, इंसान की नीयत (intention) और सुंदरता के लिए सुनने (aesthetic listening) की परिभाषाओं की तुलना करके वे दिखाते हैं कि संगीत कला, प्रदर्शन, भावना और संस्कृति के चौराहे पर खड़ा है।',
          deepInsightHi:
            'Kania संगीत की two-tier परिभाषाओं (जैसे जानबूझकर व्यवस्थित ध्वनियां या मौन जिन्हें aesthetic ढंग से सुनने के लिए बनाया गया हो, या जिनमें pitch/rhythm जैसे musical features हों) की बारीक जांच करते हैं, और John Cage के 4′33″ व soundscapes जैसे edge cases के ज़रिए ontology, expression और value की बहसों की भूमिका बांधते हैं।',
        },
        {
          citation: 'Katz, J. (1996). Music and Aesthetics: An Early Indian Perspective.',
          simpleTakeaway:
            'Long before modern Western musicology, Indian treatises treated music (sangita) as an art uniting melody, rhythm, and movement—and even spiritual liberation. Jonathan Katz traces how early thinkers connected tiny musical pitch steps (srutis) and melodic frameworks (ragas) to Bharata’s famous rasa theory of refined emotional tasting.',
          deepInsight:
            'Katz analyzes early Sanskrit sangita-sastra (Bharata’s Natyasastra, Matanga, Sarngadeva), showing how cosmological concepts of nada-brahman (the Absolute as primordial sound) and technical classifications of sruti, svara, raga, and tala intersect with rasa aesthetics originally forged for Sanskrit drama.',
          simpleTakeawayHi:
            'आधुनिक Western musicology से बहुत पहले, भारतीय शास्त्रों ने संगीत (saṅgīta) को ऐसी कला माना जो सुर, ताल और नृत्य को जोड़ती है—और यहां तक कि आध्यात्मिक मुक्ति से भी जुड़ी है। Jonathan Katz बताते हैं कि कैसे शुरुआती भारतीय विचारकों ने सूक्ष्म सुरों (śrutis) और रागों (rāgas) के ढांचे को भरत मुनि के प्रसिद्ध rasa सिद्धांत से जोड़ा।',
          deepInsightHi:
            'Katz प्रारंभिक संस्कृत saṅgīta-śāstra (भरत का Nāṭyaśāstra, मतंग, शार्ङ्गदेव) का विश्लेषण करते हुए दिखाते हैं कि किस तरह nāda-brahman (आदि ध्वनि के रूप में परम सत्ता) की दार्शनिक धारणा और śruti, svara, rāga व tāla का तकनीकी वर्गीकरण संस्कृत नाटक से निकले rasa सौंदर्यशास्त्र के साथ जुड़ता है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'Defining Music: Intentionally Organized Sound & Basic Aesthetic Themes',
          tier: 'Basic',
          simpleBasicsHi:
            'Analytic aesthetics में Andrew Kania (2013) के मुताबिक "music" मोटे तौर पर वे आवाज़ें (या जानबूझकर रखे गए मौन) हैं जिन्हें किसी ने खास तरह से सजाया या रचा हो, ताकि लोग उनकी सुंदरता, बनावट या कला के लिए उन्हें ध्यान से सुनें। उदाहरण के लिए, अगर किसी ट्रेन के ब्रेक की चीख और एक आधुनिक percussion piece की आवाज़ एक जैसी हो, तब भी दोनों में फर्क बनाने वाली चीज़ इंसान का intention और aesthetic ढंग से सुनने का तरीका है।',
          simpleDeepHi:
            'Kania (2013) संगीत की परिभाषा के लिए तीन कसौटियां परखते हैं: sonic medium (आवाज़ या फ्रेम किया गया मौन—जैसे John Cage का 4′33″), intentional organization (जो चिड़ियों की चहचहाहट को अलग करती है), और aesthetic listening या pitch/rhythm जैसे features। इसके बाद वे संगीत दर्शन की चार बड़ी समस्याओं—Ontology, Expression, Understanding और Value—का पूरा ढांचा खड़ा करते हैं।',
          layer1_whatIsIt:
            'In analytic aesthetics, as surveyed by Andrew Kania (2013), “music” is broadly characterized as sounds intentionally produced or organized to be listened to for their intrinsic sonic, structural, or aesthetic features—though edge cases like John Cage’s 4’33” test whether pitch, rhythm, or even audible sound itself is strictly necessary.',
          layer2_whyItMattersAndAnalogy:
            'Think of the difference between a squeaking subway brake and an avant-garde percussion piece using identical brake recordings: acoustically they match, yet only one functions as music. Without a principled account of what separates music from ambient noise or ordinary speech, debates about musical ontology, expression, and value lack a shared target.',
          layer3_deepMechanism:
            'Kania (2013) builds the conceptual map of philosophy of music in three stages. First, he examines candidate necessary conditions for music: (1) sonic medium (sounds, or intentionally framed silences), (2) intentional organization (contrasting birdsong or wind-chimes with human compositional/performative agency), and (3) basic musical features such as pitch and rhythm (noting non-pitched percussion and noise music as counterexamples to strict pitch-requirements). Second, he distinguishes “basic aesthetic features” of music (pitch, timbre, rhythm, melody, harmony) from emergent artistic properties. Third, he organizes the discipline into four interlocking problems—ontology (what works are), emotional expressiveness and arousal, musical understanding (listening with comprehension vs. mere acoustic hearing), and musical value.',
          layer4_dialecticalObjections:
            'A strict formalist or pitch-based definition (like Roger Scruton’s focus on acousmatic “tones” moving in metaphorical space) excludes unpitched percussion traditions and experimental sound art. Conversely, an overly permissive “any intentionally framed sound” definition struggles to distinguish poetry recitations, radio plays, or curated soundscapes from music proper. Kania notes that borderline cases (chant, Cage’s 4’33”, electronic noise) push philosophers toward disjunctive or cluster definitions combining intentional sound-organization with musical-historical context.',
          layer5_expertFrontierAndTrap:
            'Advanced students often conflate “definition of art” with “definition of music”: not every musical event is high fine art (consider utilitarian lullabies or military marches, a point later echoed by Regelski), nor is every sonic artwork music (consider conceptual sound installations). Another exam trap is assuming Kania endorses a single essentialist definition; in fact, Kania (2013) carefully diagnoses why standard necessary-and-sufficient definitions face counterexamples from global and contemporary musical practices.',
          primarySource: 'Andrew Kania (2013), “Music”, in The Routledge Companion to Aesthetics, pp. 639–648.',
          recallAnchor: 'Kania’s 3-Part Filter: Sound/Silence + Intentional Organization + Aesthetic Listening ↔ 4 Problems (Ontology, Expression, Understanding, Value).'
        },
        {
          id: 'u1_c2',
          name: 'Saṅgīta, Nāda, and Śruti in Early Indian Musical Aesthetics',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Jonathan Katz (1996) दिखाते हैं कि शास्त्रीय भारतीय परंपरा में संगीत केवल अकेले बजते instruments तक सीमित नहीं था, बल्कि saṅgīta के रूप में गायन (gīta), वादन (vādya) और नृत्य (nṛtya) का मिला-जुला संगम था। इसकी जड़ nāda (कंपन या ध्वनि) में मानी गई है, और आवाज़ की बारीकी को बाईस śrutis (microtones) में बांटकर सात मुख्य svaras (सा, रे, ग, म, प, ध, नि) बनाए गए।',
          simpleDeepHi:
            'भरत के Nāṭyaśāstra और शार्ङ्गदेव के Saṅgītaratnākara में तकनीकी संगीतशास्त्र और ब्रह्मांड दर्शन एक साथ चलते हैं। शार्ङ्गदेव nāda को दो हिस्सों में बांटते हैं: āhata nāda (जो किसी चीज़ के टकराने से पैदा होने वाली भौतिक ध्वनि है, जिससे संगीत बनता है) और anāhata nāda (बिना टकराहट की सूक्ष्म, ध्यान व योग से जुड़ी ध्वनि), जो nāda-brahman से जोड़ती है।',
          layer1_whatIsIt:
            'In classical Indian aesthetics analyzed by Jonathan Katz (1996), music is conceptualized not as isolated instrumental “absolute” sound, but within saṅgīta—an integrated triad of vocal music (gīta), instrumental music (vādya), and dance/movement (nṛtya)—grounded metaphysically in nāda (vibrational sound) and measured acoustically through twenty-two śrutis (microtonal intervals).',
          layer2_whyItMattersAndAnalogy:
            'If Western concert aesthetics often isolates pure instrumental listening in a darkened hall, early Indian theory treats melody, rhythm, poetic text, bodily gesture, and cosmic resonance as aspects of a single expressive continuum—like facets of one prism. Understanding nāda and śruti prevents misreading Indian music as merely an exotic variant of Western twelve-tone harmony.',
          layer3_deepMechanism:
            'Katz (1996) traces how early Indian treatises (especially Bharata’s Nāṭyaśāstra and later Śārṅgadeva’s Saṅgītaratnākara) unite technical musicology (śāstra) with aesthetic and cosmological theory. First, sound is classified as nāda, which Śārṅgadeva divides into āhata nāda (struck, empirically audible sound produced by physical contact and breath) and anāhata nāda (unstruck, subtle inner/cosmic resonance accessible to yogic contemplation). Second, within audible music, pitch space is articulated through twenty-two śrutis (“that which is heard”)—microtonal intervals from which the seven svaras (ṣaḍja, ṛṣabha, gāndhāra, madhyama, pañcama, dhaivata, niṣāda) are derived and organized into grāmas (parent scales) and mūrchanās. Third, rather than viewing music as detached from meaning, early dramaturgical texts situate saṅgīta as an essential vehicle supporting theatrical emotion and aesthetic immersion.',
          layer4_dialecticalObjections:
            'Modern musicologists and analytic aestheticians sometimes object that linking music to anāhata nāda or cosmological liberation (mokṣa) blurs empirical aesthetics with theology, or that Bharata’s Nāṭyaśāstra subordinates music to drama rather than treating music as an autonomous art. Katz (1996) counters that precisely this non-dual integration of technical precision (śruti/grāma) with affective and contemplative depth reveals an alternative aesthetic paradigm where acoustic craft and spiritual/emotional realization reinforce rather than contradict one another.',
          layer5_expertFrontierAndTrap:
            'Do not equate śruti with “twenty-two equal quarter-tones” or with fixed Western pitches like C, D, E: śrutis are relational intervalic measures within a tonal continuum, and svaras represent expressive pitch regions rather than rigid equal-tempered frequencies. Likewise, distinguish Bharata’s predominantly dramaturgical context (Nāṭyaśāstra) from Śārṅgadeva’s full-blown cosmic-philosophical elaboration of nādabrahman in the thirteenth-century Saṅgītaratnākara.',
          primarySource: 'Jonathan Katz (1996), “Music and Aesthetics: An Early Indian Perspective”, Early Music 24(3): 407–420.',
          recallAnchor: 'Saṅgīta = Gīta + Vādya + Nṛtya | Nāda = Āhata (struck) vs. Anāhata (unstruck) | 22 Śrutis → 7 Svaras.'
        },
        {
          id: 'u1_c3',
          name: 'Rāga, Tāla, and the Adaptation of Rasa Theory to Music',
          tier: 'Advanced',
          simpleBasicsHi:
            'Rāga (जिसका शाब्दिक अर्थ है "जो मन को रंग दे") सिर्फ कोई पक्की धुन या मनमानी तान नहीं, बल्कि सुरों के चढ़ने-उतरने, खास पकड़ और भावों का एक जीता-जागता व्याकरण है—जबकि tāla समय के घूमते हुए चक्र का हिसाब रखता है। भारतीय विचारकों ने बताया कि संगीत हमारे दिल को कैसे छूता है: यह सुनने वाले (sahṛdaya) के भीतर rasa यानी भाव का परिष्कृत स्वाद जगाता है।',
          simpleDeepHi:
            'Katz (1996) समझाते हैं कि भरत मुनि के नाटक वाले rasa सिद्धांत (vibhāvas, anubhāvas, vyabhicāribhāvas के मेल से स्थायिभाव का śṛṅgāra, karuṇa, vīra या śānta जैसे rasas में बदलना) को संगीत में कैसे ढाला गया। चूंकि शुद्ध संगीत में नाटक जैसे पात्र या कहानी नहीं होते, इसलिए rāga के स्वर, अलंकार और tāla की गति खुद ही वातावरण और भावों को जगाकर व्यक्तिगत दुख-सुख को सार्वभौमिक आनंदमय rasa में बदल देते हैं।',
          layer1_whatIsIt:
            'Rāga (literally “that which colours” the mind) is a melodic grammar of tonal motifs, ornamentations, and ascent–descent rules, while tāla is a cyclical temporal metric; early Indian aesthetics explains their emotional power through rasa (aesthetic savouring), adapted from Sanskrit dramaturgy to sonic art.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a jazz standard or a botanical species: a rāga is neither a fixed note-for-note composition nor an unstructured improvisation—it is a living melodic personality with signature gestures, seasonal/temporal affinities, and an affective climate. Just as an actor evokes rasa on stage without literally grieving, a musician distills basic human emotions (bhāvas) into contemplative musical delight (rasa).',
          layer3_deepMechanism:
            'Katz (1996) explains how the classical rasa framework (originating in Bharata’s Nāṭyaśāstra) maps onto music. In drama, rasas (such as śṛṅgāra, karuṇa, vīra, śānta) arise from the conjunction of determinants (vibhāvas), consequents (anubhāvas), and transitory states (vyabhicāribhāvas) nourishing a latent stable emotion (sthāyibhāva). When adapted to music—where visual characters and plot may be absent—particular svaras, śruti inflections, melodic patterns (rāga), and rhythmic cycles (tāla) serve as sonic correlates that awaken and universalize emotional states without binding the listener to personal egoistic distress. Thus, later Indian theorists (such as Matanga in Bṛhaddeśī and Śārṅgadeva) systematize rāgas not as bare scale-sets, but as expressive tonal entities capable of colouring consciousness (rañjayati iti rāgaḥ) and cultivating aesthetic detachment.',
          layer4_dialecticalObjections:
            'Skeptics within both Indian poetics (such as orthodox commentators questioning whether pure instrumental sound without dramatic plot can yield full rasa) and Western formalism argue that pairing specific svaras or rāgas with fixed rasas (e.g., linking madhyama/pañcama to hāsya or śṛṅgāra) appears arbitrary or culturally conventional. Yet Katz (1996) and later scholars (such as Clarke & Kini 2011; Palchoudhuri 2023) show that within a shared cultural-attentional practice, structural features like microtonal tension, tempo (laya), and rāga-time associations genuinely anchor intersubjective aesthetic resonance.',
          layer5_expertFrontierAndTrap:
            'A major exam trap is collapsing bhāva into rasa: bhāva refers to raw or represented psychological emotion (including personal, everyday emotion), whereas rasa is the transpersonal, aestheticized savouring of that state achieved by a sensitive listener (rasika / sahṛdaya). Also note that a rāga is ontologically distinct from a Western “work” (Unit 2): a rāga is a generative modal framework instantiated across countless unique performances (bandiśas and ālāpas), not a single closed score-token type.',
          primarySource: 'Jonathan Katz (1996), “Music and Aesthetics: An Early Indian Perspective”, Early Music 24(3): 407–420; Bharata’s Nāṭyaśāstra.',
          recallAnchor: 'Bhāva (raw emotive state) → Musical/Rāga-Tāla mediation → Rasa (universalized aesthetic savouring by the sahṛdaya).'
        }
      ],
      argumentReconstructions: [
        {
          id: 'u1_arg1',
          title: 'The Intentional-Organization Criterion Against Bare Acoustic Definitions of Music',
          proponent: 'Andrew Kania',
          sourceWork: '“Music” (2013), The Routledge Companion to Aesthetics',
          premises: [
            'P1: Any purely acoustic definition of music (e.g., identifying music solely with pitched or rhythmic sound waves) either excludes accepted musical practices (such as unpitched percussion or John Cage’s 4’33”) or falsely includes natural sounds (such as wind, rainfall, or birdsong).',
            'P2: What distinguishes Cage’s 4’33” or unpitched avant-garde percussion from accidental environmental noise is that the former are intentionally produced or framed to be listened to for their sonic/aesthetic qualities.',
            'P3: Conversely, natural acoustic events lacking intentional sonic organization or artistic framing do not count as music in the primary artistic sense (except derivatively or metaphorically).'
          ],
          bridgeRule: 'If purely acoustic criteria fail both necessity and sufficiency, and intentional organization/aesthetic framing explains the borderline cases, then intentionality is essential to a philosophical account of music.',
          conclusion: 'Therefore, music must be understood not merely as physical sound, but as sound (or framed silence) intentionally organized or presented for aesthetic listening.',
          classicObjection:
            'A naturalist might object that birdsong or whale song exhibits complex pitch and rhythmic organization and gives listeners genuine musical pleasure, so requiring human intentionality is anthropocentric.',
          counterReply:
            'Kania notes that while animal vocalizations resemble music structurally, they are typically produced for biological signaling (mating, territory) rather than intentional aesthetic listening; calling them “music” is either an honorific extension or highlights the need to distinguish natural sonic beauty from intentional musical art.'
        },
        {
          id: 'u1_arg2',
          title: 'The Early Indian Śāstra–Rasa Integration Argument',
          proponent: 'Jonathan Katz (interpreting Bharata & Śārṅgadeva)',
          sourceWork: '“Music and Aesthetics: An Early Indian Perspective” (1996), Early Music',
          premises: [
            'P1: In early Indian music theory (Nāṭyaśāstra and Saṅgītaratnākara), musical elements—śrutis, svaras, grāmas, rāgas, and tālas—are systematically analyzed through rigorous empirical and mathematical rules (śāstra).',
            'P2: Simultaneously, these same sonic structures are defined teleologically by their capacity to “colour” the listener’s mind (rañjayati) and evoke transpersonal aesthetic savouring (rasa) within the unified practice of saṅgīta.',
            'P3: Neither dry technical grammar without affective efficacy nor emotional mysticism without disciplined structural form constitutes authentic classical music in this tradition.'
          ],
          bridgeRule: 'When a tradition treats formal sonic taxonomy and affective/contemplative realization as mutually constitutive rather than opposed, its aesthetic philosophy bridges formalism and expressionism.',
          conclusion: 'Therefore, early Indian aesthetics rejects a sharp dichotomy between technical musical form and emotional/spiritual meaning, uniting śāstra and rasa in saṅgīta.',
          classicObjection:
            'A Western formalist (like Hanslick or pure sonic structuralists) might object that associating fixed tonal intervals or rāgas with specific rasas imposes extra-musical literary or dramatic categories onto pure sound.',
          counterReply:
            'Katz shows that Indian theory does not reduce music to verbal narrative; rather, tonal inflection, microtonal spacing (śruti), and temporal pacing (tāla) act directly on psychosomatic attention to produce rasa as a distinctly aesthetic, non-discursive mode of consciousness.'
        }
      ],
      technicalLexicon: [
        {
          term: 'Saṅgīta',
          transliteration: 'saṅgīta (सङ्गीत)',
          tradition: 'Classical Indian Aesthetics',
          literalMeaning: '“Sung together” or harmonious confluence',
          technicalMeaning: 'The classical triad uniting vocal music (gīta), instrumental music (vādya), and dance/expressive movement (nṛtya) into a single performative art.',
          contrastTerm: 'Absolute / Pure Instrumental Music',
          sourceAnchor: 'Jonathan Katz (1996); Śārṅgadeva, Saṅgītaratnākara'
        },
        {
          term: 'Nāda (Āhata / Anāhata)',
          transliteration: 'nāda: āhata / anāhata',
          tradition: 'Indian Musicology & Metaphysics',
          literalMeaning: 'Resonant sound; struck (āhata) vs. unstruck (anāhata)',
          technicalMeaning: 'The foundational vibrational principle of music: āhata nāda is physical sound produced by striking or breath, while anāhata nāda is subtle cosmic/yogic sound not caused by physical impact.',
          contrastTerm: 'Unorganized acoustic noise (dhvani without musical order)',
          sourceAnchor: 'Jonathan Katz (1996), Early Music'
        },
        {
          term: 'Śruti',
          transliteration: 'śruti (श्रुति)',
          tradition: 'Indian Music Theory',
          literalMeaning: '“That which is heard”',
          technicalMeaning: 'The smallest perceptible microtonal pitch interval in classical Indian musicology, classically enumerated as twenty-two śrutis within an octave from which the seven svaras are constituted.',
          contrastTerm: 'Svara (established musical note/tone)',
          sourceAnchor: 'Jonathan Katz (1996); Bharata, Nāṭyaśāstra'
        },
        {
          term: 'Rāga & Rasa',
          transliteration: 'rāga (राग) / rasa (रस)',
          tradition: 'Indian Aesthetics',
          literalMeaning: 'Colouring / passion (rāga); juice, essence, flavour (rasa)',
          technicalMeaning: 'Rāga is a prescriptive melodic framework (“that which colours the mind”) capable of generating rasa—distilled, non-egoistic aesthetic savouring in the receptive listener (sahṛdaya).',
          contrastTerm: 'Bhāva (ordinary personal emotion) / Western fixed musical work',
          sourceAnchor: 'Jonathan Katz (1996); Bharata, Nāṭyaśāstra'
        }
      ]
    },
    {
      unitNumber: 2,
      unitTitle: 'Ontology of Music',
      whatThisUnitCovers:
        'Examines what kind of entity a musical work is and how it exists across scores and performances, focusing on the debate between abstract and concrete categories: Peter Kivy’s (1987) defense of Musical Platonism (works as eternal sound-structures discovered by composers) and Stefano Predelli’s (1995) critique of Musical Platonism from creativity, historicity, and contextual individuation.',
      simpleIntro:
        'Suppose a tornado destroys every printed sheet music and recording of Mozart’s Jupiter Symphony, yet the musicians who memorized it perform it again next year. The symphony clearly wasn’t destroyed! Wait—then what IS Mozart’s symphony, if it isn’t any single concert (token) or piece of paper? Some philosophers, called Musical Platonists, make a bold claim: just like the number 7, musical works are eternal abstract patterns that composers "discover" rather than invent! In this unit, Peter Kivy passionately defends musical Platonism, while Stefano Predelli hits back: if Mozart only "found" an eternal pattern, why do the instruments, date, and culture of 1788 matter to what the work actually is?',
      simpleIntroHi:
        'मान लीजिए एक तूफान में Mozart की Jupiter Symphony के सारे छपे हुए scores और recordings नष्ट हो जाते हैं, लेकिन जिन संगीतकारों को वह ज़बानी याद है वे अगले साल उसे फिर बजा देते हैं—तो साफ है कि वह symphony नष्ट नहीं हुई! फिर सवाल यह है कि असल में Mozart की symphony है क्या, अगर वह न कोई एक concert (token) है और न कागज़ का पन्ना? Musical Platonists नाम के दार्शनिक एक अनोखा दावा करते हैं: संख्या 7 की तरह, संगीत की रचनाएं भी शाश्वत abstract patterns हैं जिन्हें composers बनाते नहीं बल्कि "खोजते" (discover) हैं! इस unit में Peter Kivy musical Platonism का जोरदार बचाव करते हैं, जबकि Stefano Predelli पलटकर पूछते हैं कि अगर Mozart ने सिर्फ एक शाश्वत pattern खोजा था, तो 1788 का दौर, वाद्ययंत्र और इतिहास उस रचना की पहचान के लिए इतने ज़रूरी क्यों हैं?',
      readingGuides: [
        {
          citation: 'Kivy, P. (1987). Platonism in Music: Another Kind of Defense.',
          simpleTakeaway:
            'When a composer writes a melody, does she invent something out of thin air like building a chair, or discover an eternal sound-pattern already waiting like a mathematician finding a prime number? Peter Kivy defends Platonism: treating symphonies as timeless abstract types explains cleanly how two different concerts can be performances of the exact same work.',
          deepInsight:
            'Kivy defends Type-Token Musical Platonism by showing that musical works behave like abstract, non-physical sound structures independent of any particular score or performance. He addresses the intuitive "creation objection" by arguing that "discovery" of eternal sound-patterns still honors composers’ creative genius in selecting and framing structures.',
          simpleTakeawayHi:
            'जब कोई संगीतकार एक नई धुन लिखती है, तो क्या वह बढ़ई की तरह बिल्कुल नई चीज़ गढ़ती है, या गणितज्ञ द्वारा किसी prime number को खोजने की तरह पहले से मौजूद एक शाश्वत सुर-ढांचे को खोज निकालती है? Peter Kivy Platonism का पक्ष लेते हैं: संगीत रचनाओं को timeless abstract types मानने से साफ समझ आता है कि दो अलग-अलग concerts एक ही work के प्रदर्शन कैसे हो सकते हैं।',
          deepInsightHi:
            'Kivy Type-Token Musical Platonism का बचाव करते हुए दिखाते हैं कि संगीत की रचनाएं किसी खास score या performance से स्वतंत्र abstract sound-structures की तरह व्यवहार करती हैं। वे प्रसिद्ध "creation objection" का जवाब देते हुए तर्क देते हैं कि शाश्वत ध्वनि-ढांचों को खोजने और चुनने में भी संगीतकार की रचनात्मक प्रतिभा और श्रेय कम नहीं होते।',
        },
        {
          citation: 'Predelli, S. (1995). Against Musical Platonism.',
          simpleTakeaway:
            'Stefano Predelli thinks timeless Platonism misses what makes music human and historical. If two composers centuries apart happened to write the exact same notes—one for baroque harpsichord, one as a modern parody—would they be the exact same musical work? Predelli says no! Instruments, history, and context belong inside the work itself.',
          deepInsight:
            'Predelli attacks pure sonic Platonism (such as Kivy’s view) through Levinson-style contextualist counterexamples: identical note-sequences composed in different musico-historical contexts yield distinct works with different aesthetic properties, proving musical works are historically indexed, humanly initiated types rather than eternal Platonic universals.',
          simpleTakeawayHi:
            'Stefano Predelli को लगता है कि समय से परे Platonism संगीत के मानवीय और ऐतिहासिक पहलुओं को नज़रअंदाज़ कर देता है। अगर सदियों के फर्क से दो संगीतकारों ने संयोग से बिल्कुल एक जैसे notes लिख दिए—एक ने baroque harpsichord के लिए और दूसरे ने आधुनिक parody के तौर पर—तो क्या वे दोनों एक ही musical work होंगे? Predelli कहते हैं बिल्कुल नहीं, क्योंकि वाद्य, दौर और संदर्भ रचना के अंदर ही बसे होते हैं।',
          deepInsightHi:
            'Predelli Levinson-शैली के contextualist counterexamples के जरिए शुद्ध sonic Platonism (जैसे Kivy का मत) पर हमला करते हैं: अलग-अलग musico-historical contexts में रची गई एक जैसी ध्वनि-श्रृंखलाओं के अलग aesthetic गुण होते हैं, जो साबित करता है कि musical works शाश्वत Platonic universals नहीं बल्कि ऐतिहासिक रूप से जुड़े और इंसान द्वारा शुरू किए गए types हैं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'The Type–Token Framework & Existence of Musical Works',
          tier: 'Basic',
          simpleBasicsHi:
            'किसी painting को आप एक वक्त में एक ही दीवार पर टांग सकते हैं, लेकिन Beethoven की Fifth Symphony एक ही समय में दिल्ली और वियना दोनों जगह बजाई जा सकती है! दार्शनिक इसे Type–Token फर्क से समझाते हैं: जैसे बोर्ड पर दस बार लिखा शब्द "philosophy" दस ink-tokens हैं पर शब्द (Type) एक ही है, वैसे ही असली musical work एक abstract और दोहराया जा सकने वाला Type है, और हर live concert उसका एक concrete Token है।',
          simpleDeepHi:
            'Musical ontology तीन कमजोर विकल्पों को खारिज करके आगे बढ़ती है: रचना न तो भौतिक score है (क्योंकि सारे कागज़ जल जाने पर भी रचना ज़िंदा रह सकती है), न कोई एक performance, और न ही सभी performances का जोड़ (वरना बिना बजाई गई रचना मौजूद ही नहीं होती)। इसलिए Type–Token मॉडल इस repeatability को तो समझाता है, पर बहस यह बचती है कि यह Type शाश्वत (Platonic) है या इतिहास में रचा गया (created)।',
          layer1_whatIsIt:
            'Musical works like Beethoven’s Fifth Symphony are repeatable entities: unlike a physical painting (which exists at one spatial location), a symphony can be performed simultaneously in Delhi and Vienna without splitting in two. Philosophers capture this by treating the work as an abstract Type and its individual performances as concrete Tokens.',
          layer2_whyItMattersAndAnalogy:
            'Think of the English word “philosophy” written ten times on a chalkboard: there are ten concrete ink-tokens, yet only one abstract word-type. If you erase all ten chalk marks, you have not destroyed the word itself. Similarly, identifying a musical work with any single score, recording, or performance leads to absurdities—burning a score does not annihilate the symphony—so ontology must explain how a work relates to its concrete manifestations.',
          layer3_deepMechanism:
            'Musical ontology begins by eliminating naive concrete candidates: (1) A musical work ≠ a physical score, because a score is a set of notational instructions and destroying all copies does not logically entail the work ceased to exist (unless we hold extreme nominalism), nor do you “hear” ink on paper. (2) A musical work ≠ a single performance, because performances vary in tempo, wrong notes, and instrumentation while remaining performances *of the same work*. (3) A musical work ≠ the mereological sum (aggregate) of all actual performances, because the work could have had more or fewer performances (modal resilience) and unperformed works still exist. Hence, realists classify musical works as abstract types (universals or kinds) instantiated by concrete, spatiotemporal sonic events (tokens).',
          layer4_dialecticalObjections:
            'Nominalists (like Nelson Goodman’s strict score-compliance nominalism or eliminativists) deny that abstract types exist at all, arguing that talk of “the work” is merely convenient shorthand for sets of compliant performances. Type-realists respond that nominalism struggles with unperformed works, counterfactual performances (“the symphony could have been played differently”), and our deeply entrenched critical practice of judging performances *against* the work itself.',
          layer5_expertFrontierAndTrap:
            'Beware a classic exam trap: agreeing that a musical work is an *abstract type* does NOT automatically commit you to *Platonism*! Platonists (like Kivy 1987) hold that musical types are *eternal, uncreated, and discovered*, whereas anti-Platonist realists (like Jerrold Levinson 1980/2011) hold that musical works are *created/initiated abstract types* bound to a specific composer and musico-historical context.',
          primarySource: 'Peter Kivy (1987), “Platonism in Music: Another Kind of Defense”; Andrew Kania (2008), “The Methodology of Musical Ontology”.',
          recallAnchor: 'Work ≠ Score, ≠ Single Performance, ≠ Sum of Performances → Type (abstract, repeatable) vs. Token (concrete, spatiotemporal).'
        },
        {
          id: 'u2_c2',
          name: 'Musical Platonism & Kivy’s Defense of Discovery Over Creation',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Peter Kivy (1987) Musical Platonism का बचाव करते हुए कहते हैं कि संगीत की रचनाएं समय और स्थान से बाहर मौजूद शाश्वत, अटल sound-structures हैं। जैसे किसी गणितज्ञ के लिए कोई theorem पहले से सच होता है और वह उसे खोज निकालता है, वैसे ही Kivy के मुताबिक composer इन अनंत संभावनाओं में से एक सुंदर sound-structure को "discover" करके हमारे सामने लाता है।',
          simpleDeepHi:
            'Kivy "creation objection" (कि खोज मानने से संगीतकार का श्रेय छिन जाता है) का तीन तरह से जवाब देते हैं: (1) कला में भी खोज महान रचनात्मकता का काम हो सकती है; (2) एक ऐतिहासिक दौर में जो संगीत के नियम और वाद्य मौजूद होते हैं, वही तय करते हैं कि कौन सी संरचना उस समय "historically accessible" है; और (3) हम संगीत की बातें ऐसे करते हैं जैसे वे किसी एक खास घटना के साथ खत्म न होती हों।',
          layer1_whatIsIt:
            'Musical Platonism—defended by Peter Kivy (1987)—holds that musical works are eternal, immutable, abstract sound-structures existing outside space and time; composers do not literally create these structures from nothing, but rather discover and select them.',
          layer2_whyItMattersAndAnalogy:
            'Consider how mathematicians speak of “discovering” a theorem like the Pythagorean relation or a prime number: nobody thinks Euclid invented the truth of geometry out of thin air, yet his genius is universally celebrated. Kivy argues that composing a fugue or symphony is just as impressive when understood as exploring and uncovering timeless sonic patterns.',
          layer3_deepMechanism:
            'In “Platonism in Music: Another Kind of Defense” (1987), Kivy responds to the strongest objection against Platonism—that it robs composers of genuine creativity by turning composition into mere discovery. Kivy’s defense proceeds in three steps: (1) He argues that “discovery” is neither trivial nor passive; finding a sublime, structurally coherent sound-structure within an infinite space of possible sonic combinations requires immense imagination, craft, and musical intelligence. (2) He addresses the worry of historical anachronism (could a medieval composer have discovered Stravinsky’s Rite of Spring?): Kivy suggests that while the sound-structure exists eternally, it is only epistemically and stylistically *accessible* within specific historical-musical practices, much as non-Euclidean geometry was timelessly true yet discoverable only after certain mathematical developments. (3) Kivy contends that Platonism best preserves the intuitive permanence, identity-conditions, and universal repeatability of pure musical works without inflating ontology with mysterious “created abstracta”.',
          layer4_dialecticalObjections:
            'Critics (notably Jerrold Levinson and Stefano Predelli) charge that Kivy’s analogy with mathematical discovery fails because aesthetic predicates like “original”, “parodic”, “influenced by Beethoven”, or “dated” apply essentially to musical works, whereas mathematical theorems do not gain their identity from who proved them or when. Moreover, if two composers independently hit upon the exact same note-sequence centuries apart, Platonism implies they composed the *numerically same* work—which violently conflicts with musical practice.',
          layer5_expertFrontierAndTrap:
            'Notice Kivy’s subtle concession and distinction: Kivy (1987) is primarily defending *pure sound-structure Platonism* against the “creativity objection”, and he even considers whether instrumentation or historical context might qualify how we access types. Do not confuse Kivy’s 1987 Platonist defense with Wolterstorff’s *norm-kind* theory or Levinson’s *indicated-structure* theory: Kivy rejects “created abstract objects” as a metaphysical contradiction in terms, insisting that if works are abstract types, they must be eternal.',
          primarySource: 'Peter Kivy (1987), “Platonism in Music: Another Kind of Defense”, American Philosophical Quarterly 24(3): 245–252.',
          recallAnchor: 'Kivy (1987): Works = Eternal Sound-Types → Composition = Creative Discovery (mathematical analogy) + Historical Accessibility.'
        },
        {
          id: 'u2_c3',
          name: 'Predelli’s Critique: Against Musical Platonism, Historicity & Contextualism',
          tier: 'Expert',
          simpleBasicsHi:
            'Stefano Predelli (1995) "Against Musical Platonism" में Kivy के शाश्वत सिद्धांत को कड़ी चुनौती देते हैं। मान लीजिए दो अलग सदियों में दो लेखकों ने संयोग से एक ही वाक्य लिख दिया, या आधुनिक कलाकार ने Mozart जैसी हूबहू धुन व्यंग्य (parody) के लिए लिखी—Predelli कहते हैं कि इन दोनों का कलात्मक मतलब और गुण बिल्कुल अलग होंगे, इसलिए कोई रचना सिर्फ खाली notes का शाश्वत ढांचा नहीं हो सकती।',
          simpleDeepHi:
            'Predelli Leibniz’s Law के जरिए साबित करते हैं कि अगर X (Mozart का 1788 का work) और Y (आधुनिक हूबहू copy या Platonic structure) के ऐतिहासिक, वाद्य-संबंधी (instrumentation) या aesthetic गुण अलग हैं—जैसे एक "innovative" है और दूसरा "retro parody"—तो वे एक नहीं हो सकते। इस तरह वे दिखाते हैं कि musical works वाकई इतिहास में create होते हैं, पहले से कहीं टंगे नहीं रहते।',
          layer1_whatIsIt:
            'In “Against Musical Platonism” (1995), Stefano Predelli dismantles the Platonist view that musical works are eternal, ahistorical sound-structures, arguing that Platonism cannot account for genuine artistic creation, historical/contextual individuation, or the essential role of performative means and intentionality.',
          layer2_whyItMattersAndAnalogy:
            'Suppose two authors, separated by three centuries, write the exact same sentence “To be or not to be” by coincidence—or suppose a twenty-first-century composer writes a note-for-note duplicate of Mozart’s Symphony No. 40 as a postmodern commentary on classicism. Even if the sounds are identical, their artistic meanings, originality, and historical identities differ completely—just as two identical signatures have different legal force depending on who signed and when.',
          layer3_deepMechanism:
            'Predelli (1995) attacks Musical Platonism on converging ontological and aesthetic fronts. First, the **Creation/Origination Problem**: ordinary musical discourse and critical appreciation presuppose that composers genuinely *bring works into existence* (if Beethoven had died in infancy, the Ninth Symphony would never have existed—not merely “remained undiscovered”). Second, the **Modal & Historical Individuation Problem**: following and sharpening contextualist insights (such as Levinson’s), Predelli argues that a musical work has *historical and intentional properties essentially*—for example, being composed in 1824, responding to classical sonata traditions, or employing specific instrumentation. An eternal, context-free sound-structure lacks these historical properties essentially; therefore, by Leibniz’s Law (Indiscernibility of Identicals), the musical work cannot be identical to the eternal sound-structure. Third, the **Performative-Means & Aesthetic-Property Problem**: properties like “being witty”, “being daring for its harmonic era”, or “being written for piano rather than harpsichord” depend on historical context and performative norms, which pure sonic Platonism strips away or relegates to mere “discovery circumstances”.',
          layer4_dialecticalObjections:
            'A hardened Platonist (like Kivy 1987 or later Julian Dodd) replies by distinguishing *the work itself* (the pure eternal sound-structure) from *the composer’s act of discovery/indication*—claiming that “originality” or “being composed in 1824” attaches to the composer’s *act*, not to the timeless type, or that aesthetic properties are relational to a historical reception context. Predelli counters that this artificial surgery detaches the artwork from the very features we critically evaluate when we call *the Ninth Symphony* revolutionary.',
          layer5_expertFrontierAndTrap:
            'Students often misread Predelli (1995) as denying that music has any abstract or repeatable structure (i.e., reducing him to a crude concrete-only nominalist). In fact, Predelli’s primary target is *Platonism*—specifically the thesis that works are *eternal, uncreated, ahistorical* sound-types. His critique opens the door to historicized, contextualist, or practice-based ontologies (compare Levinson’s *indicated structures* and Kania’s 2006/2008 descriptivist methodology).',
          primarySource: 'Stefano Predelli (1995), “Against Musical Platonism”, British Journal of Aesthetics 35(4): 338–350.',
          recallAnchor: 'Predelli vs. Kivy: Creation ≠ Discovery; Historical/Aesthetic Properties (Leibniz’s Law) ⇒ Work ≠ Eternal Sound-Structure.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'u2_arg1',
          title: 'Kivy’s Epistemic-Accessibility Defense of Musical Platonism',
          proponent: 'Peter Kivy',
          sourceWork: '“Platonism in Music: Another Kind of Defense” (1987)',
          premises: [
            'P1: Musical works are repeatable across infinitely many concrete performances and persist independently of any particular score or performance; hence, they are abstract types (sound-structures).',
            'P2: Abstract types exist eternally and cannot be literally created ex nihilo in time; therefore, composing a musical work is discovering a pre-existing abstract sound-structure.',
            'P3: Discovery of eternal structures—like discovering deep mathematical theorems—requires exceptional creative intellect, and historical style determines which timeless structures are epistemically accessible to a composer at a given era.'
          ],
          bridgeRule: 'If abstract types must be eternal, and discovery neither trivializes artistic genius nor permits arbitrary historical anachronisms once epistemic accessibility is factored in, then the main objections to Musical Platonism fail.',
          conclusion: 'Therefore, Musical Platonism remains a viable and metaphysically parsimonious ontology of musical works.',
          classicObjection:
            'If Beethoven only discovered an eternal sound-structure, then had Beethoven never been born, the Ninth Symphony would still have existed—contradicting the deeply held intuition that Beethoven brought a new artwork into being.',
          counterReply:
            'Kivy replies that we should distinguish the eternal existence of the sound-structure from its historical *realization* in human musical culture: had Beethoven never lived, the work would never have entered human musical history or been heard, which preserves the practical value of Beethoven’s achievement without inventing impossible “created abstracta”.'
        },
        {
          id: 'u2_arg2',
          title: 'Predelli’s Leibniz’s Law Argument Against Pure Sound-Structure Platonism',
          proponent: 'Stefano Predelli',
          sourceWork: '“Against Musical Platonism” (1995), British Journal of Aesthetics',
          premises: [
            'P1: Musical works essentially possess musico-historical, intentional, and stylistic properties (e.g., being created at a certain historical moment, belonging to a composer’s oeuvre, or being aesthetically daring relative to prior norms).',
            'P2: Eternal, ahistorical sound-structures (Platonic types) exist outside time and lack any particular historical origin or intentional stylistic relation essentially.',
            'P3: By Leibniz’s Law (Indiscernibility of Identicals), if entity X has a property essentially that entity Y lacks, then X ≠ Y.'
          ],
          bridgeRule: 'P1 + P2 + P3 (Leibniz’s Law) directly entail non-identity between musical works and Platonic sound-structures.',
          conclusion: 'Therefore, musical works cannot be identical to eternal, ahistorical Platonic sound-structures.',
          classicObjection:
            'A Platonist may claim that predicates like “daring” or “19th-century” modify the composer’s *act of selection* or *performance practice*, not the abstract sound-structure itself.',
          counterReply:
            'Predelli argues that relocating aesthetic and historical predicates away from the work onto the composer’s act strips the artwork itself of the very artistic qualities (originality, allusion, expressive weight) that ground musical criticism and appreciation.'
        }
      ],
      technicalLexicon: [
        {
          term: 'Musical Platonism',
          tradition: 'Analytic Philosophy of Music',
          literalMeaning: 'Platonist realism applied to musical works',
          technicalMeaning: 'The ontological thesis that musical works are eternal, immutable, uncreated abstract types (sound-structures) that composers discover rather than bring into existence.',
          contrastTerm: 'Contextualism / Created-Type Theory / Nominalism',
          sourceAnchor: 'Peter Kivy (1987); Stefano Predelli (1995)'
        },
        {
          term: 'Type vs. Token',
          tradition: 'Metaphysics / Peirce–Wollheim–Kivy',
          literalMeaning: 'General kind (type) vs. particular instance (token)',
          technicalMeaning: 'An ontological distinction separating a repeatable abstract entity (the musical work as a type) from its concrete, spatiotemporal acoustic realizations (performances or recordings as tokens).',
          contrastTerm: 'Particular / Concrete Individual',
          sourceAnchor: 'Peter Kivy (1987); Andrew Kania (2013)'
        },
        {
          term: 'Sound-Structure (Sonicism)',
          tradition: 'Musical Ontology',
          literalMeaning: 'Pure pattern of sonic properties (pitch, rhythm, duration)',
          technicalMeaning: 'The view—associated with strict Platonism—that a musical work’s identity is exhausted by its abstract acoustic/sonic pattern, independent of historical context or even specific instrumentation (in pure sonicism).',
          contrastTerm: 'Contextualism / Instrumentalism (requiring specified performance means)',
          sourceAnchor: 'Peter Kivy (1987); Stefano Predelli (1995); Jerrold Levinson (1980)'
        },
        {
          term: 'Indicated / Initiated Structure',
          tradition: 'Contextualist Ontology of Music',
          literalMeaning: 'A structure pointed out/initiated at a historical juncture',
          technicalMeaning: 'Jerrold Levinson’s alternative to pure Platonism (referenced in debates with Kivy and Predelli): a work is an abstract sound-plus-performance-means structure as *indicated by* a specific composer at a specific musico-historical time, making works creatable and historically individuated.',
          contrastTerm: 'Eternal Platonic Type',
          sourceAnchor: 'Jerrold Levinson (1980, 2011); Stefano Predelli (1995)'
        }
      ]
    },
    {
      unitNumber: 3,
      unitTitle: 'Emotions in Music',
      whatThisUnitCovers:
        'Investigates the paradox of emotionality in pure (“absolute”) music by asking two core questions: what is the affective/experiential effect of music on listeners (Paul Boghossian 2007), and where is emotional expressiveness located—in the composer, the listener, or as a genuine property of the music itself (Saam Trivedi 2001)?',
      simpleIntro:
        'A violin cannot feel lonely, and a piano has no heart to break. Yet we effortlessly call a slow minor adagio "grief-stricken" or a brass fanfare "triumphant." Where is the sadness located? Maybe the composer poured her tears into the notes (Expressionism)—no, cheerful composers write sad pieces all the time! Maybe it’s just that the music makes listeners cry (Arousalism)—no, you can recognize a joyful march even when you’re in a foul mood! This unit explores two rich answers: Saam Trivedi explains how we hear music as resembling human posture and gesture through imaginative perception, while Paul Boghossian shows how musical motion and tension grab our feelings directly.',
      simpleIntroHi:
        'एक violin अकेलापन महसूस नहीं कर सकता, और piano के पास टूटने के लिए कोई दिल नहीं होता। फिर भी हम बड़े आराम से किसी धीमे minor adagio को "दर्द से भरा" और किसी brass fanfare को "विजयी" कह देते हैं। आखिर यह उदासी है कहां? शायद संगीतकार ने अपने आंसू notes में उंडेल दिए (Expressionism)—पर खुशमिज़ाज संगीतकार भी तो उदास धुनें बनाते हैं! शायद बात बस इतनी है कि वह धुन सुनने वालों को रुला देती है (Arousalism)—पर आप खराब मूड में रहते हुए भी एक खुशहाल march को पहचान सकते हैं! इस unit में दो गहरे जवाब मिलते हैं: Saam Trivedi बताते हैं कि हमारी कल्पना संगीत की चाल को इंसान के हाव-भाव जैसा सुनती है, जबकि Paul Boghossian दिखाते हैं कि सुरों की गति और तनाव सीधे हमारी भावनाओं को कैसे पकड़ते हैं।',
      readingGuides: [
        {
          citation: 'Boghossian, P. (2007). Explaining Musical Experience.',
          simpleTakeaway:
            'Why does pure wordless music feel like it is "rising," "yearning," or "coming home" when sound waves don’t actually travel up staircases? Paul Boghossian explores how our brains hear musical tension, thwarted expectations, and resolution as living motion, giving us vivid emotional journeys even without lyrics or plot.',
          deepInsight:
            'Boghossian probes the phenomenology of musical understanding—specifically how non-representational pitch-and-rhythm patterns elicit deep affective and spatial metaphors (height, motion, tension, and release)—contrasting strict formalist accounts with cognitive-expectation and imaginative-hearing models that explain why purely instrumental sound feels emotionally intelligible.',
          simpleTakeawayHi:
            'जब ध्वनि की तरंगें असल में किसी सीढ़ी पर नहीं चढ़तीं, तो बिना शब्दों का संगीत "ऊपर उठता हुआ," "तड़पता हुआ" या "घर लौटता हुआ" क्यों लगता है? Paul Boghossian बताते हैं कि हमारा दिमाग संगीत में तनाव, अधूरी उम्मीदों और फिर उनके सुलझने को जीवित गति की तरह सुनता है, जिससे बिना किसी कहानी के भी एक गहरी भावनात्मक यात्रा बनती है।',
          deepInsightHi:
            'Boghossian संगीत के अनुभव की phenomenology परखते हैं—खासकर कि कैसे गैर-चित्रणात्मक pitch और rhythm पैटर्न ऊंचाई, गति, तनाव और राहत के रूपक पैदा करते हैं। वे कठोर formalism की तुलना cognitive-expectation और imaginative-hearing मॉडलों से करके समझाते हैं कि शुद्ध instrumental ध्वनि भावनात्मक रूप से इतनी समझ में आने वाली क्यों लगती है।',
        },
        {
          citation: 'Trivedi, S. (2001). Expressiveness as a Property of the Music Itself.',
          simpleTakeaway:
            'Notice we call a willow tree "sad" even though a tree has no feelings! Saam Trivedi argues sadness in music is a real feature we hear in the music itself—not just in the composer or our tears—because slow, drooping melodies resemble how sad people move and speak, and our imagination animates the sound.',
          deepInsight:
            'Trivedi critiques strict Expressionism and Arousalism, defending an appearance/imagination account of musical expressiveness: listeners perceptually and imaginatively animate sonic contours (via resemblance to human vocal/bodily expression), locating expressiveness as a response-dependent property of the music itself.',
          simpleTakeawayHi:
            'ध्यान दें कि हम एक झुके हुए willow tree को भी "उदास" कह देते हैं, जबकि पेड़ को कोई दुख नहीं होता! Saam Trivedi तर्क देते हैं कि संगीत की उदासी न सिर्फ संगीतकार में है और न हमारे आंसुओं में, बल्कि संगीत के अंदर ही एक असली गुण है—क्योंकि धीमी, गिरती हुई धुनें दुखी इंसान की आवाज़ और चाल से मिलती-जुलती हैं और हमारी कल्पना उसमें जान फूंक देती है।',
          deepInsightHi:
            'Trivedi कठोर Expressionism और Arousalism दोनों की आलोचना करते हुए musical expressiveness का appearance/imagination सिद्धांत देते हैं: श्रोता मानव आवाज़ व शारीरिक हाव-भाव से समानता के आधार पर ध्वनि की आकृतियों को कल्पना में सजीव देखते हैं, जिससे expressiveness खुद संगीत का एक response-dependent गुण साबित होता है।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'The Location Debate: Expressionism, Arousalism, and Expressiveness in the Music Itself',
          tier: 'Basic',
          simpleBasicsHi:
            'जब हम किसी धुन को "उदास" कहते हैं, तो वह उदासी कहां रहती है? Saam Trivedi (2001) तीन जवाबों को तोलते हैं: Expressionism (यह संगीतकार की अपनी भावना है), Arousalism (यह सुनने वाले के मन में जगी भावना है), या खुद संगीत का गुण। जैसे हम किसी basset hound कुत्ते के चेहरे को बिना खुद दुखी हुए "उदास" कहते हैं, वैसे ही Trivedi साबित करते हैं कि उदासी संगीत का अपना ही गुण है।',
          simpleDeepHi:
            'Trivedi (2001) दो प्रसिद्ध सिद्धांतों को खारिज करते हैं: biographical Expressionism इसलिए फेल होता है क्योंकि खुश संगीतकार भी दुखद राग या रचना रच सकते हैं ("expressive of E" और "expressing E" अलग हैं); और Arousalism इसलिए फेल होता है क्योंकि हम बिना खुद रोए भी किसी टुकड़े की उदासी पहचान सकते हैं। इससे expressiveness को संगीत के भीतर खोजने का रास्ता साफ होता है।',
          layer1_whatIsIt:
            'When we call Barber’s Adagio for Strings “sad”, where does that sadness live? Saam Trivedi (2001) maps three competing locations—the composer (expressionism), the listener (arousalism), and the music itself—and defends treating expressiveness as a genuine property of the music itself.',
          layer2_whyItMattersAndAnalogy:
            'Imagine looking at a weeping willow tree or a basset hound’s face: we call them “sad” even though neither the tree nor the dog feels grief, and we need not feel depressed ourselves to see the sadness. Similarly, pure instrumental music has no mind, beliefs, or tears—yet hearing it as melancholic or jubilant is central to understanding it.',
          layer3_deepMechanism:
            'Trivedi (2001) systematically tests the possible “locations” of musical emotion. First, **Expression Theory** (biographical expressionism: music is sad iff it vents the composer’s felt sadness) fails because composers frequently write joyful music during personal sorrow or tragic music in calm craft, and listeners can recognize musical sadness without knowing anything about the composer’s biography. Second, **Simple Arousal Theory** (music is sad iff it causes sadness in listeners) fails because an upbeat or emotionally detached listener still accurately hears a funeral march as sad without becoming depressed, and conversely, a joyous song might make a homesick listener cry without making the song “sad”. Third, **Expressiveness as a Property of the Music Itself**: Trivedi argues we must distinguish *expressing* an emotion (which requires a sentient subject actually feeling that emotion) from *being expressive of* an emotion (a perceptual/aesthetic property attributed to the music itself, grounded in sonic features and imaginative/animated perception).',
          layer4_dialecticalObjections:
            'Hard-nosed physicalists or formalists (following Eduard Hanslick) object that since inanimate sound waves have no psychological states, calling music “sad” must be either a loose figure of speech or a projection of listener feelings (making expressiveness “in the head”, not “in the music”). Trivedi replies that many real properties—like colours or dispositional/response-dependent features—depend on human perceptual capacities while still belonging genuinely to the external object, and that musical expressiveness is anchored intersubjectively in the music’s tonal, rhythmic, and dynamic organization.',
          layer5_expertFrontierAndTrap:
            'The sharpest exam trap in Unit 3 is conflating **expression** with **expressiveness**: a person *expresses* grief by crying; a piece of pure instrumental music cannot literally *express* its own felt emotion (since it is insentient), yet it *is expressive of* grief. Also remember that Trivedi (2001) engages and refines contour/resemblance theories (like Kivy’s and Davies’s) rather than reverting to naive arousalism.',
          primarySource: 'Saam Trivedi (2001), “Expressiveness as a Property of the Music Itself”, Journal of Aesthetics and Art Criticism 59(4): 411–420.',
          recallAnchor: 'Not Composer (Expressionism) ≠ Not Mere Listener Mood (Arousalism) → Property of the Music Itself (Expressive of E ≠ Expressing E).'
        },
        {
          id: 'u3_c2',
          name: 'Trivedi’s Account of Musical Expressiveness: Resemblance, Animation & Imaginative Perception',
          tier: 'Advanced',
          simpleBasicsHi:
            'बेजान संगीत खुद में उदासी जैसा गुण कैसे रख सकता है? Saam Trivedi (2001) बताते हैं कि जैसे कागज़ पर नीचे की ओर झुकी दो रेखाएं हमें तुरंत किसी उदास चेहरे जैसी दिखती हैं, वैसे ही धीमी, भारी और नीचे उतरती धुनें किसी दुखी इंसान की आवाज़ और चाल से मिलती-जुलती (resemblance/contour) हैं। हमारी कल्पना (imaginative perception) इस ध्वनि में जान डाल देती है और हम उसमें भावना सुनने लगते हैं।',
          simpleDeepHi:
            'Trivedi Stephen Davies और Peter Kivy के contour/resemblance सिद्धांतों की समीक्षा करते हुए अपना कदम आगे बढ़ाते हैं: सिर्फ बाहरी समानता (जैसे किसी पीली चीज़ का बीमार चेहरे जैसा दिखना) काफी नहीं, बल्कि संगीत को सुनते समय श्रोता उसमें एक कल्पित चेतना या सजीव उपस्थिति का अनुभव (animation) करता है। इसी कारण expressiveness संगीत का एक response-dependent property बनता है।',
          layer1_whatIsIt:
            'To explain *how* insentient music can possess expressiveness as its own property, Saam Trivedi (2001) evaluates resemblance/contour theories (music resembles sad human voice/posture) and develops an account highlighting our imaginative perception of music as animated or expressive of mental states.',
          layer2_whyItMattersAndAnalogy:
            'Suppose two lines on a canvas curve downward: one looks like a drooping mouth, and we spontaneously see it as “melancholy”, not by running a geometric calculation, but through immediate animated perception. In music, slow descending minor lines and hushed dynamics invite us to hear the sonic flow as gesturing, sighing, or striving—bridging bare acoustics and human feeling.',
          layer3_deepMechanism:
            'Trivedi (2001) examines Stephen Davies’s and Peter Kivy’s *contour/resemblance* theories: music exhibits dynamic movement, tension, and vocal-like contours isomorphic with human expressive behaviour (e.g., slow, heavy, low-pitched, halting motion resembles a grieving person’s gait and sighs). However, Trivedi argues that bare acoustic resemblance is insufficient on its own—many things resemble human contours without seeming expressive—so it must be paired with the listener’s *imaginative animation* (hearing the music as if it were an expressive agent or psyche, or imaginatively identifying with it), while still insisting that expressiveness is a **property of the music itself** (a relational/response-dependent aesthetic property supervening on musical structure), not merely an arbitrary subjective whim.',
          layer4_dialecticalObjections:
            'Strict *hypothetical emotionalists* or *persona theorists* (like Jerrold Levinson or Jenefer Robinson) argue that hearing music as expressive *always* requires imagining a determinate fictional persona undergoing emotions. Conversely, strict *appearance emotionalists* (like Stephen Davies) argue that we do not need an imagined persona—appearance-resemblance in the music alone suffices. Trivedi navigates between these poles, showing how imaginative engagement explains why resemblance feels *emotionally alive* without reducing expressiveness to literal belief in a ghost inside the score.',
          layer5_expertFrontierAndTrap:
            'Watch out for a subtle distinction: if expressiveness is a *response-dependent* or *perceptually grounded* property of the music itself (like colour or beauty for qualified listeners), does that collapse back into arousalism? No! Arousalism claims the music *must actually cause emotion E* in the listener; Trivedi’s property view holds that qualified listeners *perceive/experience* the music as expressive of E without needing to *feel* E themselves.',
          primarySource: 'Saam Trivedi (2001), “Expressiveness as a Property of the Music Itself”, JAAC 59(4): 411–420; Stephen Davies (2005).',
          recallAnchor: 'Sonic Contour/Resemblance + Imaginative Animation → Expressiveness as a Response-Dependent Property of the Music Itself.'
        },
        {
          id: 'u3_c3',
          name: 'Boghossian on Explaining Musical Experience: Motion, Expectation, and Affect',
          tier: 'Expert',
          simpleBasicsHi:
            'Paul Boghossian (2007) पूछते हैं कि जब violin C के बाद G बजाता है, तो हवा में असल में कोई चीज़ ऊपर नहीं जाती—बस frequency बढ़ती है, फिर भी हम साफ तौर पर एक "ऊंची छलांग" सुनते हैं! यही नहीं, जब कोई धुन घर के सुर (tonic) पर लौटने में देर करती है तो हमारे भीतर बेचैनी और राहत क्यों उठती है? Boghossian इसी मानसिक अनुभव का रहस्य खोलते हैं।',
          simpleDeepHi:
            'Boghossian (2007) Roger Scruton के "metaphorical space में musical movement" के विचार से जुड़ते हुए perceptual phenomenology को cognitive psychology से मिलाते हैं। वे दिखाते हैं कि संगीत की संरचना (structural expectations, tension और resolution) हमारे भीतर सुनने की एक गतिशील समझ बनाती है, जो सीधे affective और emotional असर पैदा करती है।',
          layer1_whatIsIt:
            'In “Explaining Musical Experience” (2007), Paul Boghossian investigates what actually happens in a listener’s mind when experiencing pure music—particularly why we perceive illusory spatial motion (melodies “rising”, “falling”, and “resolving”) and how structural perception triggers intense affective effects.',
          layer2_whyItMattersAndAnalogy:
            'When a violin plays C followed by G, nothing physically travels upward through the concert hall; only air-pressure frequencies increase from ~261 Hz to ~392 Hz. Yet we irresistibly *hear* an upward leap. Explaining that leap—and why a delayed resolution makes our chest tighten—is the core mystery of musical experience.',
          layer3_deepMechanism:
            'Boghossian (2007) probes the architecture of musical experience by connecting perceptual phenomenology with cognitive-psychological explanation. First, he addresses the puzzle of **musical movement** (engaging Roger Scruton’s thesis that hearing tones as moving in metaphorical space is essential to music, rather than hearing bare physical pitch sequences). Boghossian asks whether musical motion is genuinely metaphorical/irreducible or grounded in deeper cross-modal perceptual mechanisms that map pitch height and temporal succession onto bodily motion. Second, he examines **expectation and tension/resolution** (drawing on cognitive music theory traditions like Leonard Meyer’s): trained or enculturated listeners implicitly track tonal hierarchies, harmonic cadences, and metric pulses; when music delays, frustrates, or fulfills these internalized expectations, it generates real affective arousal (suspense, surprise, relief) without requiring propositional beliefs about real-world dangers. Third, he evaluates how purely formal/structural understanding relates to emotional effect, arguing that a satisfying philosophical explanation must unite phenomenological accuracy with plausible cognitive psychology.',
          layer4_dialecticalObjections:
            'Pure *acousmatic/metaphorical* theorists (Scruton) resist naturalistic cognitive reductions, arguing that “musical space” is an intentional/aesthetic phenomenon absent from bare acoustic causality. Conversely, strict *arousalists* or *cognitivist emotion theorists* argue that mere syntactic expectation-surprise (like waiting for a missing note) explains *startle* or *tension*, not deep tragic emotions like grief or yearning—suggesting that expectation-mechanics must be supplemented by expressive perception (Trivedi/Davies) or empathetic imagination (Levinson).',
          layer5_expertFrontierAndTrap:
            'Notice how Boghossian (2007) bridges Topics 1 and 2 of Unit 3: the *effect* of music (affective arousal, tension, emotional movingness) depends crucially on *how* we hear musical structure—specifically, hearing pitch changes as dynamic *movement* and *expectation-fulfillment*. Do not confuse *literal acoustic frequency shift* with *phenomenological musical motion*; the philosophical problem exists precisely because frequencies do not move from place A to place B.',
          primarySource: 'Paul Boghossian (2007), “Explaining Musical Experience”, in Kathleen Stock (ed.), Philosophers on Music, pp. 117–130.',
          recallAnchor: 'Boghossian (2007): Physical Frequency ≠ Perceived Musical Motion; Structural Expectations + Dynamic Hearing → Affective Effect.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'u3_arg1',
          title: 'Trivedi’s Refutation of Simple Arousalism & Expressionism',
          proponent: 'Saam Trivedi',
          sourceWork: '“Expressiveness as a Property of the Music Itself” (2001), JAAC',
          premises: [
            'P1 (Against Expressionism): A musical piece M can accurately be judged expressive of sadness even when its composer felt joyful or calm while writing M, and listeners reliably perceive M’s expressiveness without knowing the composer’s inner biography.',
            'P2 (Against Simple Arousalism): A qualified, attentive listener can accurately perceive M as expressive of sadness while feeling cheerful or emotionally calm (i.e., without sadness being aroused in the listener), and conversely, cheerful music can arouse sadness in a bereaved listener.',
            'P3: Therefore, neither the composer’s actual emotion nor the listener’s actually aroused emotion is necessary or sufficient for M’s being expressive of emotion E.'
          ],
          bridgeRule: 'By elimination of purely composer-located and purely listener-located accounts, expressiveness must be grounded in features of the musical work as perceived by qualified listeners.',
          conclusion: 'Therefore, musical expressiveness is best understood as a property of the music itself (involving sonic structure and imaginative/animated perception), distinct from both composer expression and listener arousal.',
          classicObjection:
            'A sophisticated dispositional arousaIist might modify the view: M is expressive of E iff M is *disposed* to arouse E in standard listeners under ideal conditions.',
          counterReply:
            'Trivedi notes that even under ideal listening conditions, discerning sad music does not require actually *feeling* sad—an ideal critic often perceives the tragic character of a Mahler adagio through empathetic or perceptual recognition rather than undergoing literal clinical grief.'
        },
        {
          id: 'u3_arg2',
          title: 'Boghossian’s Argument from Perceptual Motion & Expectation to Musical Affect',
          proponent: 'Paul Boghossian',
          sourceWork: '“Explaining Musical Experience” (2007), in Philosophers on Music',
          premises: [
            'P1: Ordinary human emotions (like fear or grief) typically require intentional objects and propositional beliefs (e.g., believing a threat exists), yet pure instrumental music has no propositional content or real-world intentional object.',
            'P2: Nevertheless, listeners vividly experience music as moving dynamically through musical space and generating visceral tension, anticipation, surprise, and release.',
            'P3: These experiences arise because enculturated auditory perception hears pitch-relations as quasi-spatial motion and forms implicit, sub-personal predictions about tonal and rhythmic continuation.'
          ],
          bridgeRule: 'When perceptual motion and syntactic expectation-violation reliably trigger autonomic and affective states without needing real-world beliefs, they explain how non-propositional sound produces genuine emotional effects.',
          conclusion: 'Therefore, explaining musical experience requires integrating phenomenological accounts of perceived musical motion with cognitive mechanisms of expectation and affective response.',
          classicObjection:
            'Expectation and surprise explain generic arousal (excitement, suspense, relief), yet they seem unable to distinguish *specific* emotions like melancholy, tenderness, or heroic triumph.',
          counterReply:
            'Boghossian acknowledges that syntactic expectation is only part of the explanatory story and must work alongside expressive contour, dynamic timbre, and empathetic engagement to account for specific emotional colourings.'
        }
      ],
      technicalLexicon: [
        {
          term: 'Expressing vs. Being Expressive Of',
          tradition: 'Analytic Philosophy of Music',
          literalMeaning: 'Active psychological venting vs. exhibiting an expressive character',
          technicalMeaning: '“Expressing E” requires a sentient subject actually undergoing emotion E and manifesting it; “being expressive of E” is a property of inanimate music whereby its sonic features afford perception of E-character.',
          contrastTerm: 'Biographical Expressionism',
          sourceAnchor: 'Saam Trivedi (2001); Stephen Davies (2005)'
        },
        {
          term: 'Arousalism (Arousal Theory)',
          tradition: 'Philosophy of Music',
          literalMeaning: 'Theory locating musical emotion in listener arousal',
          technicalMeaning: 'The thesis that “music M is sad” means M actually arouses (or is disposed to arouse) sadness in listeners—critiqued by Trivedi because recognition of musical expressiveness need not match the listener’s felt mood.',
          contrastTerm: 'Appearance / Property Theory of Expressiveness',
          sourceAnchor: 'Saam Trivedi (2001), JAAC'
        },
        {
          term: 'Contour / Resemblance Theory',
          tradition: 'Cognitivist Aesthetics (Kivy / Davies)',
          literalMeaning: 'Structural likeness between sound and bodily gesture',
          technicalMeaning: 'The account holding that music is expressive of emotion E because its dynamic sonic contours (tempo, pitch, volume, articulation) resemble human vocalizations, posture, and movement characteristic of E.',
          contrastTerm: 'Hypothetical Persona Theory / Pure Formalism',
          sourceAnchor: 'Saam Trivedi (2001); Stephen Davies (2005); Peter Kivy (2002)'
        },
        {
          term: 'Musical Motion (Acousmatic Space)',
          tradition: 'Phenomenology & Cognitive Philosophy of Music',
          literalMeaning: 'Perceived upward/downward movement in non-spatial sound',
          technicalMeaning: 'The central experiential phenomenon—examined by Boghossian (2007) in dialogue with Scruton—wherein listeners hear sequential pitches not as discrete static frequencies, but as a single line rising, falling, and striving toward resolution.',
          contrastTerm: 'Bare Acoustic Frequency Succession',
          sourceAnchor: 'Paul Boghossian (2007), “Explaining Musical Experience”'
        }
      ]
    },
    {
      unitNumber: 4,
      unitTitle: 'Value of Music',
      whatThisUnitCovers:
        'Examines why music matters and how to distinguish absolute/intrinsic from instrumental value: Jerrold Levinson’s (2015) pluralist experiential taxonomy of the artistic and extra-artistic values of music, and Thomas A. Regelski’s (2002) praxial critique of narrow aestheticism and utilitarianism in the philosophy of music education.',
      simpleIntro:
        'Humans spend billions of hours listening to, singing, and studying music—even sad music that makes us ache! Why is music worth so much to us? If you only praise music for calming stress or boosting math scores, you treat a symphony like vitamin pills (purely instrumental value). Yet calling music "art for art’s sake" can ignore how deeply it shapes human communities and ethical life. In this closing unit, Jerrold Levinson sorts out what makes music valuable both on its own terms and for enriching human empathy—including why we willingly enjoy heartbreaking tragedies in song—while Thomas Regelski urges music education to focus on active "praxial" music-making in everyday life.',
      simpleIntroHi:
        'इंसान हर साल अरबों घंटे संगीत सुनने, गाने और सीखने में बिताते हैं—यहां तक कि ऐसा उदास संगीत सुनने में भी जो दिल को दर्द दे जाता है! आखिर संगीत हमारे लिए इतना कीमती क्यों है? अगर आप इसकी तारीफ सिर्फ इसलिए करते हैं कि यह stress कम करता है या math के नंबर बढ़ाता है, तो आप एक symphony को vitamin की गोली (purely instrumental value) बना देते हैं। वहीं सिर्फ "art for art’s sake" कहने से यह छूट जाता है कि संगीत समाज और इंसानियत को कैसे गढ़ता है। इस आखिरी unit में Jerrold Levinson संगीत के अपने अंदरूनी मूल्य और इस बात को सुलझाते हैं कि हम दुख भरे गीतों का आनंद क्यों लेते हैं, जबकि Thomas Regelski स्कूल की शिक्षा में रोज़मर्रा के सक्रिय संगीत-सृजन (praxialism) पर जोर देते हैं।',
      readingGuides: [
        {
          citation: 'Levinson, J. (2015). Values of Music (Musical Concerns).',
          simpleTakeaway:
            'Jerrold Levinson separates the direct joy of listening closely to music from side-benefits like relaxing after work. Even when music evokes sorrow, it gives us safe empathy, emotional clarity, and a feeling of deep human connection—turning painful feelings into something strangely rewarding and life-affirming.',
          deepInsight:
            'Levinson distinguishes intrinsic artistic/aesthetic values (rewarding attentive engagement with musical structure and expression) from extrinsic/instrumental uses, offering a nuanced resolution to the Paradox of Negative Emotion: music allows safe, non-practical savoring of grief alongside expressive communion and self-understanding.',
          simpleTakeawayHi:
            'Jerrold Levinson संगीत को ध्यान से सुनने में मिलने वाले सीधे आनंद को काम के बाद आराम करने जैसे बाहरी फायदों से अलग करते हैं। जब संगीत गहरा दुख भी जगाता है, तब भी वह हमें सुरक्षित सहानुभूति, भावनात्मक स्पष्टता और इंसानी जुड़ाव का अहसास देता है—जिससे दर्द भरी भावना भी जीवन को गहरा करने वाली बन जाती है।',
          deepInsightHi:
            'Levinson संगीत के intrinsic artistic/aesthetic मूल्यों (संरचना और अभिव्यक्ति के साथ जागरूक जुड़ाव का आनंद) को extrinsic/instrumental उपयोगों से अलग करते हैं। वे Paradox of Negative Emotion का सूक्ष्म समाधान देते हैं: संगीत वास्तविक खतरे से मुक्त रहकर दुख के स्वाद (savoring), expressive communion और आत्म-समझ का अवसर देता है।',
        },
        {
          citation: 'Regelski, T. A. (2002). Musical Values and the Value of Music Education.',
          simpleTakeaway:
            'Why teach music in schools? Not just to train future concert soloists or boost test scores! Thomas Regelski argues music is something real people DO together (praxialism)—at weddings, protests, worship, and family gatherings—so education should empower everyone to make and live through music rather than worshiping museum-piece masterworks.',
          deepInsight:
            'Regelski opposes both elite "aestheticism" (reducing music to passive contemplation of autonomous works) and narrow utilitarianism, championing a praxial philosophy of music education grounded in Aristotle’s praxis: musical value lies in situated, socially meaningful musical action that enhances everyday human flourishing.',
          simpleTakeawayHi:
            'स्कूलों में संगीत क्यों पढ़ाया जाए? सिर्फ concert soloists तैयार करने या परीक्षा के अंक बढ़ाने के लिए नहीं! Thomas Regelski कहते हैं कि संगीत कोई संग्रहालय में रखी चीज़ नहीं बल्कि एक काम है जिसे लोग शादी, विरोध, प्रार्थना और परिवार में साथ मिलकर करते हैं (praxialism)—इसलिए शिक्षा को हर किसी को संगीत जीने और बनाने की ताकत देनी चाहिए।',
          deepInsightHi:
            'Regelski अभिजात्य "aestheticism" (जो संगीत को स्वायत्त कलाकृतियों के निष्क्रिय चिंतन तक सीमित रखता है) और संकीर्ण utilitarianism दोनों का विरोध करते हैं। Aristotle के praxis पर आधारित उनकी praxial philosophy मानती है कि संगीत का मूल्य संदर्भात्मक और सामाजिक रूप से सार्थक मानवीय क्रिया (musicking) में है जो जीवन की समृद्धि (eudaimonia) बढ़ाती है।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Levinson on Intrinsic (Artistic) vs. Instrumental Values of Music',
          tier: 'Basic',
          simpleBasicsHi:
            'Jerrold Levinson (2015) बताते हैं कि संगीत को दो तरह से कीमती माना जा सकता है। पहला है instrumental value—जैसे तनाव भगाने या workout की रफ्तार बनाए रखने के लिए संगीत बजाना, मानो वह सिर्फ पेट भरने के लिए खाया गया खाना हो। दूसरा है उसका अपना artistic या intrinsic value—जहां हम किसी पकवान के मसालों और कारीगरी की तरह संगीत की ध्वनि, बनावट और भाव का अनुभव खुद उसी के लिए करते हैं।',
          simpleDeepHi:
            'Levinson (2015) के मुताबिक बाहरी फायदे तो दूसरी चीजों से भी मिल सकते हैं, लेकिन संगीत का असली कलात्मक मूल्य उसके sensuous, formal, expressive और performative पहलुओं से सजग जुड़ाव में निहित है। वह किसी बाहरी मकसद का मोहताज नहीं होता, बल्कि श्रोता के अनुभव को अपने आप में सार्थक और समृद्ध बनाता है।',
          layer1_whatIsIt:
            'In “Values of Music” (2015), Jerrold Levinson distinguishes between valuing music *instrumentally* (as a mere means to external ends like stress relief, workout pacing, or commercial sales) and valuing music *artistically / intrinsically* (for the rewarding experiential engagement it provides through attentive, understanding listening).',
          layer2_whyItMattersAndAnalogy:
            'Compare eating a gourmet meal solely to avoid starvation (instrumental value) versus savouring its layered spices, textures, and culinary craft for the experience itself (intrinsic/final experiential value). If we valued music only as sonic wallpaper or mood-medicine, a pill or white-noise app producing the same calm would make Mozart obsolete.',
          layer3_deepMechanism:
            'Levinson (2015) maps the plural values of music systematically. First, **Instrumental/Extrinsic Values**: music aids psychological mood-regulation, social solidarity, ritual cohesion, physical coordination, and economic/educational spin-offs. While genuine, these do not capture what makes music valuable *as music*. Second, **Artistic / Intrinsic-Experiential Values**: Levinson rejects extreme *strict formalism* (which claims music’s sole artistic value lies in abstract structural patterns) while insisting that musical value is anchored in *experience*. Music’s distinctive artistic value arises from the integrated rewards of **understanding listening**: (a) sensuous beauty of timbre and harmony, (b) structural-formal coherence, anticipation, and surprise, (c) emotional expressiveness and imaginative empathy (even with negative emotions, as Levinson 1982 argues), (d) admiration of performative skill/agency, and (e) historical-cultural resonance. Because this value is realized *in and through* engaging with the musical work for its own sake, it cannot be replaced by any non-musical substitute.',
          layer4_dialecticalObjections:
            'Two opposite camps challenge Levinson: (1) Pure *musical formalists* (echoing Peter Kivy’s “enhanced formalism”) complain that grounding musical value in emotional resonance or cultural/humanistic associations dilutes music’s autonomous purity; (2) *Praxialists* (like Thomas Regelski) warn that centering musical value on contemplative “listening to works for their own sake” risks elitist museum-aestheticism that undervalues participatory, everyday communal musicking.',
          layer5_expertFrontierAndTrap:
            'Clarify a subtle axiological distinction in Levinson (2015): when philosophers say music has “intrinsic value”, do they mean *non-relational value* (existing even in a lifeless universe) or *final/experiential value* (valued for the sake of the experience of engaging with it)? Levinson defends an *experientialist* account of artistic value—a work’s artistic value is its capacity to afford intrinsically rewarding experiences when properly understood, rather than a mystical property detached from human listening.',
          primarySource: 'Jerrold Levinson (2015), “Values of Music”, in Musical Concerns: Essays in Philosophy of Music, pp. 67–87.',
          recallAnchor: 'Levinson (2015): Instrumental (replaceable means) vs. Artistic/Experiential Value (Sensuous + Formal + Expressive + Performative).'
        },
        {
          id: 'u4_c2',
          name: 'The Paradox of Negative Emotion & Humanistic Value of Music',
          tier: 'Intermediate',
          simpleBasicsHi:
            'असल ज़िंदगी में हम दुख और गम से दूर भागते हैं, तो फिर लाखों लोग रुला देने वाली धुनें, blues या करुण रस के राग चाव से क्यों सुनते हैं? Levinson (2015) और भारतीय rasa परंपरा दोनों कहते हैं कि जैसे नाटकघर में सुरक्षित बैठकर हम किसी त्रासदी से डर और करुणा के बजाय अंतर्दृष्टि व राहत पाते हैं, वैसे ही उदास संगीत असल जीवन के खतरे के बिना हमें भावनात्मक गहराई और जुड़ाव देता है।',
          simpleDeepHi:
            'Paradox of negative emotion तीन बातों के टकराव से बनता है: उदास संगीत अक्सर सचमुच उदासी जगाता है, उदासी आमतौर पर अप्रिय होती है, फिर भी हम उसे सुनना चाहते हैं। Levinson दिखाते हैं कि वास्तविक life-threat से कट जाने (uncoupling) के कारण वह भावना catharsis, emotional understanding, साथी मनुष्यों से जुड़ाव (communion) और सुंदर संरचना के आनंद में बदल जाती है।',
          layer1_whatIsIt:
            'Why do listeners actively seek out and prize deeply sad, tragic, or anguished music—when in real life we avoid grief and pain? Both Levinson’s value framework (2015; 1982) and Indian rasa aesthetics answer that artistic engagement transforms painful emotion into cognitive, empathetic, and restorative value.',
          layer2_whyItMattersAndAnalogy:
            'Nobody pays to experience an unexpected personal tragedy, yet millions cherish tragic symphonies, blues laments, or karuṇa-rasa rāgas. Like watching a great tragedy from the safety of the theatre—where fear and sorrow become insight and catharsis—sad music gives us emotional depth and solidarity without real-world harm.',
          layer3_deepMechanism:
            'Drawing on Levinson’s classic analysis (1982, integrated into his 2015 account of musical values), the “paradox of negative emotion” rests on three seemingly incompatible claims: (1) Sad music frequently makes empathetic listeners feel genuinely sad feelings; (2) Sadness is intrinsically unpleasant/negative; (3) Listeners rationally seek out and highly value sad music. Levinson resolves the paradox by showing that in aesthetic listening, the negative affect is **detached from real-world belief and practical threat** (no actual loss has occurred) while yielding immense positive rewards: **cathartic release**, **savouring** rich feeling safely, **emotional understanding and self-assurance** (feeling one’s capacity for deep emotion), **imaginative communion** with the expressive music or implied persona, and **aesthetic coherence** (witnessing sorrow structured into sonic beauty).',
          layer4_dialecticalObjections:
            'Strict *cognitivists/appearance theorists* (like Kivy) deny there is any paradox at all, claiming sad music does not actually *make* normal listeners feel sad—we admire the *representation* of sadness much like admiring a tragic painting without grieving. Levinson replies that denying felt affective resonance impoverishes actual listening experience; millions report genuinely being moved to tears by Mahler or Barber, so an adequate value theory must explain why *feeling* along with sad music is prized.',
          layer5_expertFrontierAndTrap:
            'Do not confuse “sad music has value *because* suffering is good” with Levinson’s true thesis: negative-emotion music is valuable because *contextualized, non-practical* engagement with sad expressiveness unlocks cognitive, empathetic, and aesthetic goods that outweigh—and qualitatively transform—the raw discomfort. Compare this directly with Unit 1’s Indian *karuṇa rasa* (aesthetic delight in pathos)!',
          primarySource: 'Jerrold Levinson (2015), “Values of Music”, pp. 67–87; Jerrold Levinson (1982), “Music and Negative Emotion”.',
          recallAnchor: 'Paradox of Negative Emotion → Uncoupling from Real-World Threat → Catharsis + Savouring + Communion + Structural Beauty.'
        },
        {
          id: 'u4_c3',
          name: 'Regelski’s Praxialism: Musical Values vs. Aestheticism & Utilitarianism in Education',
          tier: 'Advanced',
          simpleBasicsHi:
            'Thomas A. Regelski (2002) स्कूल में संगीत पढ़ाने के दो प्रचलित तरीकों को गलत ठहराते हैं: न तो संगीत को किसी संग्रहालय की मूर्ति की तरह सिर्फ elite चर्चा (aestheticism) बनाना ठीक है, और न ही उसे सिर्फ इसलिए पढ़ाना कि वह गणित या memory बढ़ाता है (utilitarianism)। इसके बजाय वे praxialism देते हैं—जैसे व्याकरण रटने के बजाय दोस्तों के साथ जीती-जागती भाषा बोलना, मनाना और जीना।',
          simpleDeepHi:
            'Regelski Aristotle के तीन भेदों—theoria (चिंतन), techne (कौशल-निर्माण) और praxis (मानवीय भलाई eudaimonia के लिए की गई सामाजिक-नैतिक क्रिया)—में से praxis को चुनते हैं। उनके लिए संगीत का मूल्य समाज में किए जाने वाले जीवंत "musicking" और उससे मिलने वाले "right results" में है, न कि केवल अमूर्त कला-चिंतन में।',
          layer1_whatIsIt:
            'In “Musical Values and the Value of Music Education” (2002), Thomas A. Regelski rejects both “aestheticism” (treating music solely as autonomous art objects for contemplative elite listening) and crude “utilitarianism” (justifying music education only because it boosts math or test scores), defending a *praxial* view of music as lived human action (*praxis*).',
          layer2_whyItMattersAndAnalogy:
            'Think of the difference between studying grammar rules on a museum plaque versus actually speaking a living language with friends, celebrating, mourning, and building community. Regelski argues that school music fails when it treats music as a dead museum artifact or as a brain-training vitamin, instead of empowering students to use music actively for a flourishing life.',
          layer3_deepMechanism:
            'Regelski (2002) grounds his philosophy in Aristotle’s distinction between *theoria* (disinterested theoretical contemplation), *techne* (mechanical making), and *praxis* (ethically and socially situated human action aimed at “right results” for human flourishing, *eudaimonia*). His argument unfolds in three moves: (1) **Critique of Aestheticism**: Eighteenth-century Western “fine art” aesthetics elevated “art for art’s sake” and passive, silent listening to “masterworks” as the only “absolute” musical value—marginalizing folk, ritual, popular, celebratory, and participatory musicking as inferior “functional” noise. (2) **Critique of Instrumental/Extrinsic Advocacy**: Defending music in schools via non-musical spin-offs (“Mozart makes you smarter at math”) degrades music into a dispensable tool that could be replaced by better math software. (3) **Praxial Value Synthesis**: Music’s genuine value is *intrinsic to lived musical practices*—singing, playing, dancing, worshipping, grieving, celebrating, and creating “good time” (*kairos*)—where musical sound and human social agency are inseparable. Thus, music education’s value lies in cultivating lifelong musical competence (*musicking*) that enriches ordinary human life.',
          layer4_dialecticalObjections:
            'An analytic defender of autonomous art (like Levinson or Kivy) objects that Regelski’s praxialism risks collapsing the unique, contemplative depth of great instrumental masterworks into everyday sociology or entertainment, losing standards of intrinsic artistic excellence. Regelski replies that praxialism does not abolish standards of quality; rather, it judges musical excellence *contextually* relative to what a musical practice aims to achieve (“good time” and authentic human flourishing), embracing concert works alongside sacred, folk, and popular practices without reducing any of them to mere non-musical utility.',
          layer5_expertFrontierAndTrap:
            'A frequent exam trap is classifying Regelski (2002) as a proponent of “instrumental value” simply because he talks about music’s role in social life and education! In fact, Regelski *explicitly attacks* extrinsic instrumental advocacy (“music raises SAT scores”) while *also rejecting* disembodied formalist “absolute value”. His *praxial* model transcends the rigid binary by locating value *within* participatory musical action as a constituent of human flourishing.',
          primarySource: 'Thomas A. Regelski (2002), “Musical Values and the Value of Music Education”, Philosophy of Music Education Review 10(1): 49–55.',
          recallAnchor: 'Regelski (2002): Neither Disembodied Aestheticism (Art-for-Art’s-Sake) nor Extrinsic Utilitarianism (Math-Boost) → Aristotelian Praxis (Eudaimonia via Musicking).'
        }
      ],
      argumentReconstructions: [
        {
          id: 'u4_arg1',
          title: 'Levinson’s Anti-Reductionist Argument for Experiential Artistic Value',
          proponent: 'Jerrold Levinson',
          sourceWork: '“Values of Music” (2015), Musical Concerns',
          premises: [
            'P1: If music’s value were purely instrumental (e.g., mood elevation, relaxation, or social cohesion), then any non-musical stimulus (such as a drug or visual display) yielding the same external outcome equally efficiently would render music dispensable.',
            'P2: Yet attentive listeners prize specific musical works for irreplaceable experiential qualities—sensuous beauty, structural progression, expressive depth, and performative mastery—realized only through engaging with those works for their own sake.',
            'P3: Furthermore, narrow formalism fails to capture the full artistic value of music because expressive, empathetic, and humanistic resonances are integral to informed musical listening.'
          ],
          bridgeRule: 'Any account of musical value must explain both music’s non-replaceability (against instrumentalism) and its multi-layered emotional/humanistic depth (against strict formalism).',
          conclusion: 'Therefore, music possesses pluralistic, non-replaceable artistic value grounded in the intrinsic experiential rewards of understanding listening.',
          classicObjection:
            'A strict formalist (e.g., Hanslick or pure Kivy) argues that emotional associations are extra-musical crutches and only structural-sonic craftsmanship counts as genuine artistic value.',
          counterReply:
            'Levinson replies that expressive properties are demonstrably audible in the music itself (linking back to Unit 3) and that excluding expressive depth arbitrarily truncates the very experiences that explain why human beings devote lifetimes to music.'
        },
        {
          id: 'u4_arg2',
          title: 'Regelski’s Praxial Dilemma Against Aestheticism and Utilitarianism',
          proponent: 'Thomas A. Regelski',
          sourceWork: '“Musical Values and the Value of Music Education” (2002)',
          premises: [
            'P1: Traditional “aesthetic education” treats music solely as autonomous art objects for disinterested contemplation, thereby alienating ordinary students and dismissing participatory, communal, and functional musical traditions.',
            'P2: Conversely, utilitarian advocacy defends music education merely as a means to non-musical cognitive gains (e.g., spatial reasoning or test scores), rendering music vulnerable whenever cheaper non-musical means appear.',
            'P3: Music is fundamentally a human praxis—an embodied, socially situated form of action that directly constitutes human flourishing, identity, and meaningful lived time.'
          ],
          bridgeRule: 'Where both disembodied aestheticism and extrinsic utilitarianism distort the nature of musical practice, philosophy of music education should adopt an Aristotelian praxial foundation.',
          conclusion: 'Therefore, the value of music—and of music education—lies in empowering active, lifelong participation in diverse musical practices that enrich lived human flourishing.',
          classicObjection:
            'An aestheticist critic objects that if every communal or recreational song counts as valuable praxis, rigorous aesthetic discrimination between masterpieces and trivial jingles disappears.',
          counterReply:
            'Regelski counters that praxialism retains rigorous standards of “fitness for purpose” and craft: bad music education or manipulative commercial jingles fail praxial criteria of authentic human flourishing, whereas both concert masterpieces and rich folk/ritual traditions succeed within their respective lived contexts.'
        }
      ],
      technicalLexicon: [
        {
          term: 'Intrinsic / Final vs. Instrumental Value',
          tradition: 'Axiology & Philosophy of Music',
          literalMeaning: 'Valued for its own sake vs. valued as a means to another end',
          technicalMeaning: 'In Levinson (2015), music has instrumental value when used as a replaceable tool (therapy, background focus) and intrinsic/artistic value when engaged with for the irreplaceable experiential rewards of understanding listening.',
          contrastTerm: 'Utilitarian / Extrinsic Value',
          sourceAnchor: 'Jerrold Levinson (2015), “Values of Music”'
        },
        {
          term: 'Experientialism (in Musical Value)',
          tradition: 'Analytic Aesthetics',
          literalMeaning: 'Value grounded in rewarding conscious engagement',
          technicalMeaning: 'Levinson’s view that a musical work’s artistic value is determined by the worth of the experience it affords to a qualified, attentive listener—integrating form, sensuousness, expression, and performative insight.',
          contrastTerm: 'Pure Formalism / Value Objectivism detached from experience',
          sourceAnchor: 'Jerrold Levinson (2015), Musical Concerns'
        },
        {
          term: 'Praxis & Praxialism',
          tradition: 'Aristotelian / Philosophy of Music Education',
          literalMeaning: 'Situated, ethically guided human action (contrasted with theoria)',
          technicalMeaning: 'Regelski’s framework (2002) viewing music not as an abstract museum object (“aestheticism”) nor a mere external tool, but as a lived, communal human practice aimed at “right results” and human flourishing (eudaimonia).',
          contrastTerm: 'Disembodied Aestheticism (“Art for Art’s Sake”)',
          sourceAnchor: 'Thomas A. Regelski (2002), PMER'
        },
        {
          term: 'Paradox of Negative Emotion',
          tradition: 'Philosophy of Music & Emotion',
          literalMeaning: 'Enjoying painful feelings in art',
          technicalMeaning: 'The puzzle—addressed by Levinson (1982, 2015)—of why rational listeners seek out and prize music expressive of sadness or grief despite avoiding sadness in ordinary life, resolved via non-practical safety, savouring, catharsis, and communal empathy.',
          contrastTerm: 'Simple Hedonism (avoiding all negative affect)',
          sourceAnchor: 'Jerrold Levinson (1982, 2015)'
        }
      ]
    }
  ],
  assessments: {
    mcqs: [
      {
        id: 'dse66_u1_q1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Defining Music & Basic Themes',
        sourceAnchor: 'Andrew Kania (2013), “Music”, pp. 639–648',
        stem: 'According to Andrew Kania’s survey of basic themes in the philosophy of music, why do purely acoustic definitions (such as “music is pitched and rhythmic sound”) fail to capture the concept of music adequately?',
        options: [
          'They exclude accepted unpitched or silent musical works (like percussion music or John Cage’s 4’33”) while failing to separate music from non-musical natural sounds like birdsong.',
          'They confuse the physical medium of sound waves with the printed musical score.',
          'They assume that all music must be composed in Western twelve-tone equal temperament.',
          'They deny that instrumental music can ever arouse emotional states in listeners.'
        ],
        correctIndex: 0,
        correctExplanation:
          'Kania (2013) shows that pitched-and-rhythmic acoustic criteria are neither necessary (since unpitched percussion, noise music, and Cage’s 4’33” count as music) nor sufficient (since birdsong or mechanical hums have pitch/rhythm without being musical art), pointing instead toward intentional organization or framing for aesthetic listening.',
        teachingTakeaway:
          'Always test a candidate definition of music against both unpitched/silent counterexamples and natural non-intentional sounds.',
        distractorAnalysis: {
          1: {
            trapName: 'Ontology–Definition Conflation',
            whyTempting: 'Score-versus-sound is indeed a real problem in Unit 2, so students confuse musical ontology with defining “music”.',
            refutation: 'Kania’s objection to bare acoustic definitions targets counterexamples like unpitched percussion and natural sounds, not confusion with sheet music.'
          },
          2: {
            trapName: 'Parochial Tuning Distractor',
            whyTempting: 'Twelve-tone tuning is often contrasted with Indian śrutis, making it sound plausibly relevant.',
            refutation: 'Even a definition appealing to “pitch” generally (not specifically equal temperament) fails against unpitched percussion and natural pitch patterns.'
          },
          3: {
            trapName: 'Unit 3 Cross-Bleed',
            whyTempting: 'Formalists sometimes deny emotional expression, which is discussed later in Unit 3.',
            refutation: 'Acoustic definitions of music fail on extensional counterexamples (too narrow and too broad), not because they take a stance on emotional arousal.'
          }
        }
      },
      {
        id: 'dse66_u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Indian Aesthetics & Saṅgīta',
        sourceAnchor: 'Jonathan Katz (1996), “Music and Aesthetics: An Early Indian Perspective”',
        stem: 'In Jonathan Katz’s account of early Indian musical aesthetics (drawing on Bharata’s Nāṭyaśāstra and Śārṅgadeva’s Saṅgītaratnākara), what does the foundational term saṅgīta encompass?',
        options: [
          'Exclusively solo instrumental music separated from poetry and theatre.',
          'The integrated triad of vocal music (gīta), instrumental music (vādya), and dance or expressive movement (nṛtya).',
          'Only unstruck cosmic resonance (anāhata nāda) heard in silent meditation.',
          'The mathematical calculation of Western harmonic overtones without reference to emotion.'
        ],
        correctIndex: 1,
        correctExplanation:
          'Katz (1996) highlights that classical Indian musicology defines saṅgīta as the threefold synthesis of gīta (vocal song), vādya (instruments), and nṛtya (dance/bodily expression), situating music within a holistic performative and dramaturgical framework rather than isolated “absolute” concert sound.',
        teachingTakeaway:
          'Early Indian musical aesthetics treats vocalization, instrumentation, and bodily gesture as an integrated triad (saṅgīta).',
        distractorAnalysis: {
          0: {
            trapName: 'Western “Absolute Music” Projection',
            whyTempting: 'Eighteenth-century European aesthetics privileged pure instrumental music as the paradigm.',
            refutation: 'Early Indian śāstra treats vocal song and dramatic/dance context as central to saṅgīta, directly opposite to isolated instrumentalism.'
          },
          2: {
            trapName: 'Nāda–Saṅgīta Collapse',
            whyTempting: 'Anāhata nāda is a major concept in Śārṅgadeva’s ontology of sound.',
            refutation: 'Saṅgīta is an empirical, performative art combining gīta, vādya, and nṛtya—rooted in āhata (struck/audible) sound, not exclusively silent anāhata meditation.'
          },
          3: {
            trapName: 'Formalist Distortion',
            whyTempting: 'Indian treatises do contain rigorous acoustic math (22 śrutis), which can mislead formalist readers.',
            refutation: 'Katz emphasizes that early Indian musicology unites technical śāstra with rasa aesthetics, never stripping emotion from sound.'
          }
        }
      },
      {
        id: 'dse66_u1_q3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Nāda and Śruti in Indian Musicology',
        sourceAnchor: 'Jonathan Katz (1996), Early Music 24(3): 407–420',
        stem: 'Consider the following Assertion [A] and Reason [R]:\n[A] Classical Indian music theory distinguishes between āhata nāda and anāhata nāda, grounding audible musical scales in twenty-two microtonal śrutis.\n[R] Śrutis function as fixed, equal-tempered Western semitones that prevent microtonal ornamentation (gamaka) in rāga performance.',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.'
        ],
        correctIndex: 2,
        correctExplanation:
          'Assertion [A] accurately reports Śārṅgadeva’s division of nāda (struck audible vs. unstruck subtle sound) and the twenty-two śruti system. Reason [R] is false: śrutis are subtle microtonal intervals supporting expressive inflection and ornamentation, the very opposite of rigid twelve-tone equal-tempered semitones.',
        teachingTakeaway:
          'Never equate Indian śrutis with rigid equal-tempered chromatic steps; śrutis measure fine microtonal shading within an expressive tonal continuum.',
        distractorAnalysis: {
          0: {
            trapName: 'False Equivalence Trap',
            whyTempting: 'Both systems divide the octave numerically (22 śrutis vs. 12 semitones), tempting quick equation.',
            refutation: '[R] falsely claims śrutis are equal-tempered semitones that prevent ornamentation, contradicting Indian melodic practice.'
          },
          1: {
            trapName: 'Partial-Truth Over-Credit',
            whyTempting: 'Students recognize “22 śrutis” in [A] and assume [R] states a benign technical detail.',
            refutation: '[R] explicitly makes two false claims: equating śrutis with Western semitones and denying gamaka ornamentation.'
          },
          3: {
            trapName: 'Inversion Error',
            whyTempting: 'Reversing [A] and [R] happens if one confuses āhata/anāhata terminology.',
            refutation: '[A] is textbook Katz (1996) / Śārṅgadeva, whereas [R] mischaracterizes śruti completely.'
          }
        }
      },
      {
        id: 'dse66_u1_q4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Rāga, Bhāva, and Rasa Aesthetics',
        sourceAnchor: 'Jonathan Katz (1996); Bharata’s Nāṭyaśāstra',
        stem: 'Which of the following statements accurately characterize the adaptation of rasa theory to early Indian music?\nI. A rāga is etymologically and functionally defined as a tonal framework that “colours” the listener’s consciousness (rañjayati iti rāgaḥ).\nII. Bhāva and rasa are strictly identical terms for raw, egoistic grief felt during real-life bereavement.\nIII. Early Indian musical aesthetics integrates technical rules of śruti, svara, and tāla with affective aesthetic savouring (rasa) rather than separating form from feeling.\nIV. In classical theory, rasa arises solely when listeners ignore pitch and rhythm and read a printed drama script silently.',
        options: [
          'I and II only',
          'II and IV only',
          'I, II, and III only',
          'I and III only'
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements I and III are true: rāga “colours” the mind through structured melodic motifs, and early Indian aesthetics unites technical musicology (śāstra) with rasa realization. Statement II is false because rasa is universalized aesthetic savouring, distinct from raw personal bhāva; Statement IV is false because sonic structure (svara, śruti, tāla) actively mediates musical rasa.',
        teachingTakeaway:
          'Distinguish ordinary psychological bhāva from aestheticized rasa, and remember that technical grammar (śāstra) enables rather than opposes rasa.',
        distractorAnalysis: {
          0: {
            trapName: 'Bhāva–Rasa Collapse',
            whyTempting: 'Because rasas correspond to sthāyibhāvas, students often treat bhāva and rasa as synonyms.',
            refutation: 'Rasa is distilled, contemplative aesthetic savouring—never raw personal grief—so Statement II is false.'
          },
          1: {
            trapName: 'Anti-Sonic Reduction',
            whyTempting: 'Rasa originated in dramaturgy (Nāṭyaśāstra), tempting the idea that only scripts carry rasa.',
            refutation: 'Katz (1996) demonstrates how music itself harnesses svaras, rāgas, and tālas to generate rasa.'
          },
          2: {
            trapName: 'Over-Inclusion of II',
            whyTempting: 'Includes both true statements (I and III) while slipping in the tempting conflation II.',
            refutation: 'Statement II misidentifies rasa as raw egoistic emotion; aesthetic distance distinguishes rasa from everyday emotion.'
          }
        }
      },
      {
        id: 'dse66_u1_q5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Necessary vs. Sufficient Conditions for Music',
        sourceAnchor: 'Andrew Kania (2013), “Music”, pp. 639–648',
        stem: 'Let M(x) mean “x is music”, P(x) mean “x involves pitched and rhythmic sound”, and I(x) mean “x is intentionally produced or framed for aesthetic listening”. Which formal critique best captures Andrew Kania’s (2013) rejection of the biconditional thesis ∀x (M(x) ↔ P(x))?',
        options: [
          '∃x (M(x) ∧ ¬P(x)) [e.g., Cage’s 4’33” or unpitched percussion] ∧ ∃y (P(y) ∧ ¬M(y)) [e.g., pitched birdsong or rhythmic machinery].',
          '∀x (P(x) → I(x)) ∧ ∀x (I(x) → ¬M(x)), proving that intentional framing destroys musical status.',
          '∀x (M(x) → ¬P(x)), proving that genuine music can never contain pitch or rhythm.',
          '∃x (M(x) ∧ I(x)) → ∀y (P(y) ↔ M(y)), proving that intentional music validates acoustic essentialism.'
        ],
        correctIndex: 0,
        correctExplanation:
          'To refute a universal biconditional ∀x (M(x) ↔ P(x)), one needs a counterexample to necessity—∃x (M(x) ∧ ¬P(x)), such as unpitched percussion or 4’33”—and/or a counterexample to sufficiency—∃y (P(y) ∧ ¬M(y)), such as pitched birdsong or accidental rhythmic hums. Kania (2013) deploys both kinds of counterexamples.',
        teachingTakeaway:
          'Refuting a biconditional definition requires showing failures of necessity (M without P) and/or sufficiency (P without M).',
        distractorAnalysis: {
          1: {
            trapName: 'Intentionality Inversion',
            whyTempting: 'Uses universal quantifiers and symbols I(x) and M(x) that look formal and strict.',
            refutation: 'Claiming I(x) → ¬M(x) asserts that intentional aesthetic framing disqualifies something from being music—the exact opposite of Kania’s thesis.'
          },
          2: {
            trapName: 'Universal Denial Fallacy',
            whyTempting: 'Confuses “pitch is not *necessary* for all music” with “no music has pitch”.',
            refutation: 'Most music does have pitch and rhythm; ¬∀x (M(x) → P(x)) is equivalent to ∃x (M(x) ∧ ¬P(x)), NOT ∀x (M(x) → ¬P(x)).'
          },
          3: {
            trapName: 'Self-Refuting Consequent',
            whyTempting: 'Combines M(x) and I(x) in the antecedent to look sympathetic to Kania.',
            refutation: 'The consequent ∀y (P(y) ↔ M(y)) restores the very acoustic biconditional Kania rejects.'
          }
        }
      },
      {
        id: 'dse66_u2_q1',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Existence of Music: Type vs. Token',
        sourceAnchor: 'Peter Kivy (1987), “Platonism in Music: Another Kind of Defense”',
        stem: 'In contemporary musical ontology (Unit 2), why can a musical work such as Beethoven’s Fifth Symphony NOT be identical to any particular performance or physical score?',
        options: [
          'Because musical works are purely private mental hallucinations inside the composer’s brain.',
          'Because a musical work is a repeatable abstract type that survives the destruction of individual scores and is instantiated across multiple spatiotemporal performance tokens.',
          'Because scores only exist in Platonic heaven while performances exist only in literary texts.',
          'Because every performance containing a single wrong note destroys the original symphony and creates a new work.'
        ],
        correctIndex: 1,
        correctExplanation:
          'Both Platonists (like Kivy 1987) and anti-Platonist realists recognize that musical works are repeatable across many performances and do not perish when a printed score burns or a concert ends; hence works are modeled as abstract types rather than single concrete particulars (tokens).',
        teachingTakeaway:
          'Separating the repeatable work-type from concrete performance-tokens and score-tokens is the entry point to musical ontology.',
        distractorAnalysis: {
          0: {
            trapName: 'Subjectivist Psychologism',
            whyTempting: 'Idealists like Croce/Collingwood are sometimes associated with mental artwork theories.',
            refutation: 'If the symphony were merely inside Beethoven’s private mind, no audience could ever hear or share the same public work.'
          },
          2: {
            trapName: 'Concrete/Abstract Swap',
            whyTempting: 'Uses familiar Unit 2 vocabulary (“Platonic”, “scores”, “performances”) in a scrambled pairing.',
            refutation: 'Physical printed scores are concrete spatiotemporal artifacts, not Platonic abstracta, and performances are acoustic events, not literary texts.'
          },
          3: {
            trapName: 'Hyper-Strict Compliance Misreading',
            whyTempting: 'Nelson Goodman famously worried about wrong notes under strict notation compliance.',
            refutation: 'Wrong notes do not annihilate the symphony; rather, performances instantiate the work imperfectly while remaining tokens of it.'
          }
        }
      },
      {
        id: 'dse66_u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Kivy’s Defense of Musical Platonism',
        sourceAnchor: 'Peter Kivy (1987), “Platonism in Music: Another Kind of Defense”, APQ 24(3)',
        stem: 'How does Peter Kivy (1987) defend Musical Platonism against the objection that calling composition “discovery” demeans the composer’s creative genius?',
        options: [
          'He concedes that composers are merely passive stenographers with no genuine musical skill.',
          'He abandons abstract sound-structures and identifies musical works with concrete vinyl recordings.',
          'He compares musical composition to discovering profound mathematical theorems—arguing that uncovering an intricate, coherent structure within an infinite space of possibilities demands extraordinary creative intellect, constrained by historical accessibility.',
          'He argues that composers create abstract objects ex nihilo by altering the laws of acoustics.'
        ],
        correctIndex: 2,
        correctExplanation:
          'In Kivy (1987), the mathematical analogy is pivotal: mathematicians discover eternal truths rather than inventing them, yet their achievement is universally revered as creative genius. Likewise, discovering a sublime sound-structure—epistemically accessible only within a historical musical practice—fully honors compositional artistry.',
        teachingTakeaway:
          'Kivy (1987) preserves compositional greatness under Platonism by distinguishing “non-creation of eternal types” from “trivial or passive finding”.',
        distractorAnalysis: {
          0: {
            trapName: 'Strawman Concession',
            whyTempting: 'Critics accuse Platonists of reducing composers to passive finders.',
            refutation: 'Kivy explicitly rejects this characterization, arguing discovery in music and mathematics is deeply creative.'
          },
          1: {
            trapName: 'Recording-Nominalism Confusion',
            whyTempting: 'Recording ontology appears in Kania (2006) on rock music.',
            refutation: 'Kivy (1987) defends Platonism about abstract sound-structures, the exact opposite of concrete recording nominalism.'
          },
          3: {
            trapName: 'Levinsonian Hybrid Trap',
            whyTempting: '“Created abstract objects” is Jerrold Levinson’s rival view (indicated structures).',
            refutation: 'Kivy rejects created abstracta; for Kivy, abstract types are eternal and discovered, not brought into existence ex nihilo.'
          }
        }
      },
      {
        id: 'dse66_u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Predelli’s Modal & Historical Critique of Platonism',
        sourceAnchor: 'Stefano Predelli (1995), “Against Musical Platonism”, BJA 35(4)',
        stem: 'Stefano Predelli’s (1995) anti-Platonist argument uses Leibniz’s Law (Indiscernibility of Identicals) to show that a musical work W cannot be identical to an eternal Platonic sound-structure S. Which formal schema validly captures this objection?',
        options: [
          '∀x (Concrete(x) → Eternal(x)), hence W is concrete and eternal.',
          '◇(W exists ∧ S does not exist) because sound-structures are destroyed when scores burn.',
          'H(S) ∧ ¬H(W) ⊢ W = S, because historical properties ensure identity across centuries.',
          'H(W) [W essentially possesses historical/intentional origination properties] ∧ ¬H(S) [eternal S lacks historical origination essentially]; ∀x ∀y ((x = y) → (H(x) ↔ H(y))) ⊢ W ≠ S.'
        ],
        correctIndex: 3,
        correctExplanation:
          'If musical work W essentially bears historical/intentional properties H (such as being created in 1824 or referencing earlier style) whereas an eternal, ahistorical Platonic sound-structure S lacks H, Leibniz’s Law—(x = y) → (H(x) ↔ H(y))—validly entails W ≠ S.',
        teachingTakeaway:
          'Leibniz’s Law is the master key in musical ontology: any essential property (historical origin, instrumentation, aesthetic originality) possessed by W but lacked by S proves W ≠ S.',
        distractorAnalysis: {
          0: {
            trapName: 'Category Collapse',
            whyTempting: 'Mixes “concrete” and “eternal” from the Unit 2 subtopic “Abstract and Concrete”.',
            refutation: 'Concrete objects are spatiotemporal and perishable, not eternal, and this schema does not even address W vs. S.'
          },
          1: {
            trapName: 'Physicalist Score Error',
            whyTempting: 'Sounds like a modal claim about existence.',
            refutation: 'Abstract sound-structures S do not perish when physical scores burn, and Predelli attacks S’s eternality/ahistoricity, not score-fragility.'
          },
          2: {
            trapName: 'Validity & Premise Inversion',
            whyTempting: 'Mentions H(S) and H(W), mimicking the notation of Leibniz’s Law.',
            refutation: 'Eternal Platonic structures S are ahistorical (¬H(S)), and differing in H proves non-identity (W ≠ S), never identity (W = S).'
          }
        }
      },
      {
        id: 'dse66_u2_q4',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Sonicism vs. Contextual Individuation',
        sourceAnchor: 'Stefano Predelli (1995), “Against Musical Platonism”; Kivy (1987)',
        stem: 'Consider the following Assertion [A] and Reason [R]:\n[A] According to anti-Platonist contextualists like Stefano Predelli (1995), two composers in different centuries who independently produce identical sequences of pitches and rhythms compose two distinct musical works.\n[R] Because aesthetic and intentional properties—such as originality, parody, stylistic allusion, and specified performance means—partially individuate a musical work beyond its bare sonic profile.',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.'
        ],
        correctIndex: 0,
        correctExplanation:
          'Both [A] and [R] are true, and [R] directly explains [A]: if musical works are individuated not solely by ahistorical sound-structures (contra pure sonicism/Platonism) but also by historical context, intentionality, and performative traditions, then sonically identical structures authored in different contexts constitute distinct works.',
        teachingTakeaway:
          'Indiscernible sounds in distinct musico-historical contexts yield distinct works whenever historical/intentional properties are essential.',
        distractorAnalysis: {
          1: {
            trapName: 'Explanatory Disconnect Error',
            whyTempting: 'Cautious students sometimes pick “not the correct explanation” when both statements look sophisticated.',
            refutation: '[R] supplies the exact ground (contextual/intentional individuation) that makes [A] follow against pure sonic Platonism.'
          },
          2: {
            trapName: 'Platonist Premise Substitution',
            whyTempting: 'A pure Platonist denies [R], which could tempt one to mark [R] false.',
            refutation: '[A] explicitly frames the claim “According to anti-Platonist contextualists like Stefano Predelli”, for whom [R] is foundational.'
          },
          3: {
            trapName: 'Twin-Work Confusion',
            whyTempting: 'Students recalling Borges’s Pierre Menard or musical “twin” thought experiments sometimes misremember whether they are judged one work or two.',
            refutation: 'Contextualists (Predelli, Levinson) argue twin sonic structures in different contexts are *two distinct works*, making [A] true.'
          }
        }
      },
      {
        id: 'dse66_u2_q5',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Abstract vs. Concrete & Ontological Alternatives',
        sourceAnchor: 'Kivy (1987); Predelli (1995); Kania (2008)',
        stem: 'Evaluate the following claims regarding the “Abstract and Concrete” debate in musical ontology:\nI. Under Musical Platonism, abstract sound-types lack spatial location and causal efficacy, whereas concrete performances are dated, localized acoustic events.\nII. Rejecting Musical Platonism (as Predelli 1995 does) logically forces one to identify every musical work with a single physical sheet of paper.\nIII. A major objection to pure Platonism is that if works are eternal, then a 15th-century composer could in principle have written a late-20th-century work, unless the Platonist adds an epistemic “accessibility” qualification.\nIV. Contextualist “initiated type” accounts (like Levinson’s) treat musical works as abstract yet historically created entities.',
        options: [
          'I and II only',
          'I, III, and IV only',
          'II, III, and IV only',
          'I and IV only'
        ],
        correctIndex: 1,
        correctExplanation:
          'I, III, and IV are accurate: Platonism contrasts causally inert abstract types with concrete performances (I); Kivy (1987) uses historical accessibility to block anachronism objections (III); and Levinsonian contextualism treats works as creatable/initiated abstract types (IV). Statement II is false because rejecting eternal Platonism leaves open historicized/initiated types or practice-based ontologies rather than crude paper-score reduction.',
        teachingTakeaway:
          'Anti-Platonism ≠ crude concrete-score nominalism; one can reject eternal ahistorical Platonism while still distinguishing works from physical scores.',
        distractorAnalysis: {
          0: {
            trapName: 'False Dichotomy (Platonism vs. Paper-Nominalism)',
            whyTempting: 'Students often divide ontology crudely into “Platonic heaven” vs. “ink on paper”.',
            refutation: 'Predelli (1995) and Levinson reject eternal Platonism without reducing a symphony to a physical piece of paper.'
          },
          2: {
            trapName: 'Over-Inclusion of II',
            whyTempting: 'Captures III and IV accurately while sneaking in the caricature II.',
            refutation: 'Statement II commits a false dilemma by ignoring contextualist/historicized ontologies.'
          },
          3: {
            trapName: 'Omission of Kivy’s Accessibility Move',
            whyTempting: 'I and IV are clearly true, while III sounds tricky.',
            refutation: 'Statement III accurately states the anachronism objection and Kivy’s (1987) exact epistemic-accessibility reply.'
          }
        }
      },
      {
        id: 'dse66_u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'The Location of Emotion in Music',
        sourceAnchor: 'Saam Trivedi (2001), “Expressiveness as a Property of the Music Itself”',
        stem: 'When Saam Trivedi (2001) argues that expressiveness is a “property of the music itself”, what critical distinction does he maintain between pure instrumental music and a sentient person?',
        options: [
          'A person literally owns a physical score, whereas music has no tempo.',
          'A music critic must always burst into tears before judging a piece sad.',
          'Music cannot literally feel or “express” its own psychological emotions, yet it can genuinely “be expressive of” emotions as an audible property.',
          'Expressiveness resides solely in the composer’s diary notes and never in sonic structure.'
        ],
        correctIndex: 2,
        correctExplanation:
          'Trivedi (2001) emphasizes the crucial distinction between *expressing* an emotion (which requires a conscious subject experiencing that emotion) and *being expressive of* an emotion (a genuine property of insentient music itself, grounded in its sonic structure and perceived through animated/imaginative listening).',
        teachingTakeaway:
          'Insentient music cannot *express* felt grief, yet it can *be expressive of* grief.',
        distractorAnalysis: {
          0: {
            trapName: 'Irrelevant Ontological Fact',
            whyTempting: 'Mentions “physical score” and “tempo” from musical vocabulary.',
            refutation: 'Ownership of scores has nothing to do with the Unit 3 debate over where emotional expressiveness is located.'
          },
          1: {
            trapName: 'Simple Arousalist Trap',
            whyTempting: 'Confuses the music’s expressiveness with an emotional contagion requirement in the listener.',
            refutation: 'Trivedi explicitly refutes arousalism by noting that cheerful or detached listeners can accurately hear sad music as sad.'
          },
          3: {
            trapName: 'Biographical Expressionism Trap',
            whyTempting: 'Locates emotion in the composer (classical Romantic expression theory).',
            refutation: 'Trivedi rejects composer-expressionism because composers can write sad works while happy and listeners judge expressiveness without biographical knowledge.'
          }
        }
      },
      {
        id: 'dse66_u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Critique of Arousal & Expression Theories',
        sourceAnchor: 'Saam Trivedi (2001), JAAC 59(4): 411–420',
        stem: 'Consider the following Assertion [A] and Reason [R]:\n[A] Simple arousal theory fails to explain what makes a musical passage expressive of sadness.\n[R] Because a listener can accurately recognize a musical passage as sad without feeling sad, and a passage expressive of joy might trigger sadness in a listener due to personal memories.',
        options: [
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].'
        ],
        correctIndex: 3,
        correctExplanation:
          'Assertion [A] is true, and Reason [R] supplies the classic two-part counterexample against simple arousalism (arousal is neither necessary—recognition without felt sadness—nor sufficient—idiosyncratic personal sadness triggered by cheerful music).',
        teachingTakeaway:
          'Simple arousalism fails both necessity (sad music heard without feeling sad) and sufficiency (joyous music triggering personal sorrow).',
        distractorAnalysis: {
          0: {
            trapName: 'Explanation-Denial Trap',
            whyTempting: 'Students occasionally doubt whether listener counterexamples suffice against sophisticated dispositional arousalism.',
            refutation: '[A] specifically names *simple* arousal theory, which [R] refutes directly and completely.'
          },
          1: {
            trapName: 'Emotional Contagion Dogma',
            whyTempting: 'Assumes we can only identify sadness in music by catching it emotionally.',
            refutation: 'Just as we recognize a sad face or weeping willow without feeling depressed, listeners discern musical sadness perceptually.'
          },
          2: {
            trapName: 'Arousalist Sympathy Error',
            whyTempting: 'Music obviously moves us emotionally, making arousalism feel intuitively true.',
            refutation: 'Emotional effect (Topic 1) does not entail that expressiveness *is defined by* listener arousal (Topic 2).'
          }
        }
      },
      {
        id: 'dse66_u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Boghossian on Musical Experience & Motion',
        sourceAnchor: 'Paul Boghossian (2007), “Explaining Musical Experience”',
        stem: 'Which of the following claims accurately reflect Paul Boghossian’s (2007) analysis of explaining musical experience?\nI. When listeners hear a melody “rising” from C to G, physical acoustic waves literally travel upward in concert-hall space.\nII. Explaining musical experience involves accounting for why listeners hear pitch sequences as dynamic movement through musical space rather than isolated static frequencies.\nIII. Implicit tonal and metric expectations—and their tension, delay, and resolution—play an important role in explaining the affective pull of pure music.\nIV. Pure instrumental music cannot produce genuine affective responses because it lacks propositional sentences.',
        options: [
          'II and III only',
          'I and IV only',
          'I, II, and III only',
          'II, III, and IV only'
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements II and III accurately describe Boghossian’s (2007) twin explanatory concerns: perceived musical motion (engaging Scruton’s acousmatic puzzle) and structural expectation/resolution mechanics driving affective experience. Statement I is false (frequencies change without literal spatial locomotion), and Statement IV is false (Boghossian seeks to explain *how*, not deny that, pure music moves listeners).',
        teachingTakeaway:
          'Musical motion is a perceptual-phenomenological reality without physical spatial locomotion, working alongside structural expectation to generate affect.',
        distractorAnalysis: {
          1: {
            trapName: 'Physicalist & Cognitivist-Skeptic Pair',
            whyTempting: 'Sounds superficially “scientific” (spatial waves) and “analytic” (propositional content).',
            refutation: 'Pitch rise is a frequency increase, not spatial upward movement (I is false), and non-propositional music plainly moves listeners (IV is false).'
          },
          2: {
            trapName: 'Literal-Motion Slip',
            whyTempting: 'Includes true II and III while misreading “rising melody” in I as literal spatial travel.',
            refutation: 'The philosophical puzzle of musical motion exists precisely because *nothing physically moves from low to high space*.'
          },
          3: {
            trapName: 'Propositional-Emotion Dogma',
            whyTempting: 'Correctly includes II and III, while borrowing the extreme cognitivist claim IV.',
            refutation: 'Boghossian (2007) explicitly investigates *how* non-propositional musical experience generates affect, rejecting IV.'
          }
        }
      },
      {
        id: 'dse66_u3_q4',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Trivedi’s Synthesis of Contour & Imagination',
        sourceAnchor: 'Saam Trivedi (2001), JAAC 59(4): 411–420',
        stem: 'Why does Saam Trivedi (2001) argue that bare structural resemblance (contour theory) needs supplementation by the listener’s imaginative animation to explain expressiveness as a property of the music itself?',
        options: [
          'Because music has no rhythmic or melodic contours at all, only random noise.',
          'Because mere acoustic similarity to human posture or speech does not explain why we experience music as emotionally alive, yet imaginative perception still anchors expressiveness as an intersubjective property of the music.',
          'Because listeners must invent a fictional murder plot to understand any classical symphony.',
          'Because only composers who sign a written affidavit of grief produce sad music.'
        ],
        correctIndex: 1,
        correctExplanation:
          'Trivedi (2001) shows that while contour/resemblance theories (Kivy, Davies) rightly locate musical cues in dynamic similarity to human vocal/bodily expression, bare resemblance cannot explain the felt *animateness* of expressive music; pairing sonic cues with listeners’ imaginative perception accounts for expressiveness while keeping it a genuine response-dependent property of the music itself.',
        teachingTakeaway:
          'Trivedi bridges contour resemblance and imaginative perception without sliding into arbitrary subjectivity.',
        distractorAnalysis: {
          0: {
            trapName: 'Nihilistic Premise',
            whyTempting: 'Negates contour theory wholesale.',
            refutation: 'Trivedi accepts that music has rich dynamic contours resembling human expressive behaviour.'
          },
          2: {
            trapName: 'Literary-Program Reduction',
            whyTempting: 'Exaggerates “imaginative animation” into inventing literal narrative plots.',
            refutation: 'Imaginative animation in Trivedi concerns hearing sound *as animated/expressive*, not fabricating programmatic stories.'
          },
          3: {
            trapName: 'Biographical Verificationism',
            whyTempting: 'Echoes naive expressionism.',
            refutation: 'Trivedi explicitly rejects biographical composer-intent as the determinant of musical expressiveness.'
          }
        }
      },
      {
        id: 'dse66_u3_q5',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Distinguishing Expressing from Being Expressive Of',
        sourceAnchor: 'Saam Trivedi (2001); Stephen Davies (2005)',
        stem: 'Let E(x, e) mean “x literally expresses felt emotion e”, S(x) mean “x is a sentient subject capable of feeling emotion”, and X(x, e) mean “x is expressive of emotion e”. Which formalization best captures the logical architecture defended by Trivedi (2001) regarding pure music m?',
        options: [
          '∀x ∀e (X(x, e) → E(x, e)) ∧ E(m, sadness), proving music feels literal grief.',
          '∀x ∀e (E(x, e) ↔ X(x, e)) ∧ ¬S(m) ⊢ ¬X(m, sadness), proving music cannot be expressive.',
          '∀x ∀e (E(x, e) → S(x)) ∧ ¬S(m) ⊢ ¬E(m, e); yet ◇X(m, e) holds because X(m, e) does not entail S(m).',
          '∀x ∀e (X(x, e) → ∀y (Listener(y) → Feels(y, e))), reducing expressiveness to universal arousal.'
        ],
        correctIndex: 2,
        correctExplanation:
          'Literal expression E(x, e) presupposes sentience S(x), so insentient pure music m cannot literally express its own felt emotions (¬E(m, e)). However, being expressive of e—X(m, e)—does NOT entail S(m), allowing music m to genuinely possess expressiveness as its own property.',
        teachingTakeaway:
          'E(x, e) entails S(x), whereas X(x, e) does not—this single modal-logical asymmetry dissolves the paradox of insentient expressive music.',
        distractorAnalysis: {
          0: {
            trapName: 'Animistic Literalism',
            whyTempting: 'Reverses the implication from X to E.',
            refutation: 'Claiming E(m, sadness) treats an inanimate symphony as literally undergoing psychological grief.'
          },
          1: {
            trapName: 'Formalist Eliminativism (Hanslick Trap)',
            whyTempting: 'Uses valid modus tollens once E ↔ X is assumed—representing strict formalism’s argument.',
            refutation: 'Trivedi denies the biconditional E(x, e) ↔ X(x, e); separating the two predicates saves musical expressiveness.'
          },
          3: {
            trapName: 'Arousalist Entailment',
            whyTempting: 'Links X(x, e) to listener emotion via universal quantification.',
            refutation: 'Expressiveness X(m, e) does not entail that every—or any—listener must literally *feel* emotion e.'
          }
        }
      },
      {
        id: 'dse66_u4_q1',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'Levinson on Absolute/Artistic vs. Instrumental Value',
        sourceAnchor: 'Jerrold Levinson (2015), “Values of Music”, pp. 67–87',
        stem: 'In “Values of Music” (2015), how does Jerrold Levinson distinguish music’s core artistic (intrinsic-experiential) value from its purely instrumental values?',
        options: [
          'Artistic value lies solely in boosting students’ arithmetic test scores.',
          'Instrumental value belongs only to classical symphonies, while popular music has no value.',
          'Artistic value exists even if no conscious listener ever hears or experiences the music.',
          'Instrumental values (such as mood regulation or exercise pacing) are replaceable means to non-musical ends, whereas artistic value lies in the irreplaceable rewarding experience of attentive, understanding listening.'
        ],
        correctIndex: 3,
        correctExplanation:
          'Levinson (2015) contrasts external, replaceable instrumental uses of music (therapy, relaxation, retail ambiance) with music’s core artistic value: the multi-faceted, non-replaceable experiential rewards gained through understanding engagement with a work’s sensuous, formal, expressive, and performative dimensions.',
        teachingTakeaway:
          'If a pill or white-noise machine could replace music without loss, the value in question was merely instrumental, not artistic.',
        distractorAnalysis: {
          0: {
            trapName: 'Utilitarian Education Confusion',
            whyTempting: 'Echoes the extrinsic advocacy arguments critiqued by Regelski (2002).',
            refutation: 'Raising math scores is a textbook *instrumental/extrinsic* spin-off, not Levinson’s intrinsic artistic value.'
          },
          1: {
            trapName: 'High-Art Elitism Misattribution',
            whyTempting: 'Students assume analytic aestheticians restrict artistic value to Western classical works.',
            refutation: 'Levinson is an experiential pluralist; any genre rewarding attentive listening can realize artistic value.'
          },
          2: {
            trapName: 'Non-Experiential Objectivism',
            whyTempting: 'Confuses “intrinsic” with “independent of any conscious experiencer”.',
            refutation: 'Levinson explicitly defends an *experiential* conception of artistic value grounded in qualified listening.'
          }
        }
      },
      {
        id: 'dse66_u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Regelski’s Praxial Philosophy of Music Education',
        sourceAnchor: 'Thomas A. Regelski (2002), “Musical Values and the Value of Music Education”',
        stem: 'What are the twin philosophical targets that Thomas A. Regelski (2002) critiques in order to establish his Aristotelian “praxial” account of musical value?',
        options: [
          'Disembodied “aestheticism” (treating music solely as autonomous art-objects for passive contemplation) and extrinsic “utilitarianism” (reducing music education to non-musical spin-offs like higher test scores).',
          'Musical Platonism and Indian śruti microtonality.',
          'All forms of communal singing and all instrumental performance.',
          'Arousal theory in psychology and score-printing technology.'
        ],
        correctIndex: 0,
        correctExplanation:
          'Regelski (2002) carves a praxial middle path between (1) museum-style “aestheticism” (“art for art’s sake” divorced from lived social practice) and (2) utilitarian justifications that value music only for non-musical academic or economic side-effects—arguing instead for music as *praxis* constitutive of human flourishing (*eudaimonia*).',
        teachingTakeaway:
          'Regelski opposes BOTH “art-for-art’s-sake aestheticism” and “music-as-academic-vitamin utilitarianism”.',
        distractorAnalysis: {
          1: {
            trapName: 'Cross-Unit Topic Drift',
            whyTempting: 'Mixes authentic syllabus terms from Units 1 and 2.',
            refutation: 'Regelski (2002) targets philosophies of musical value and music education, not Platonism or Indian microtonality.'
          },
          2: {
            trapName: 'Anti-Praxial Inversion',
            whyTempting: 'Mentions communal singing and performance.',
            refutation: 'Regelski *champions* communal singing and participatory musicking as core expressions of praxis!'
          },
          3: {
            trapName: 'Unit 3/2 Mismatch',
            whyTempting: 'Combines an emotion term with a score term.',
            refutation: 'Neither arousalism nor printing technology is Regelski’s target in his 2002 PMER essay.'
          }
        }
      },
      {
        id: 'dse66_u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'The Paradox of Negative Emotion in Music',
        sourceAnchor: 'Jerrold Levinson (2015), “Values of Music”; Levinson (1982)',
        stem: 'Levinson’s “paradox of negative emotion” highlights an apparent inconsistency among three intuitive propositions about tragic music M:\n(1) M often arouses genuine sadness-feelings in empathetic listeners.\n(2) Sadness-feelings are intrinsically unpleasant/disvalued.\n(3) Rational listeners actively seek out and highly value M.\nWhich resolution aligns with Levinson’s value theory?',
        options: [
          'Reject (1) entirely by claiming normal listeners never experience any emotional response to tragic music.',
          'Qualify (2) and (3): while real-world sadness is tied to painful beliefs and practical harm, aesthetic sadness in M is detached from real-life threat and yields overriding positive experiential values (catharsis, savouring, emotional self-understanding, and empathetic communion).',
          'Reject (3) by concluding that everyone who enjoys Barber’s Adagio or karuṇa-rasa rāgas is irrational.',
          'Accept (1) and (2) while arguing music only has value as background noise during sleep.'
        ],
        correctIndex: 1,
        correctExplanation:
          'Levinson preserves all three intuitions in refined form: aesthetic listening uncouples affective sadness from belief in actual personal loss, enabling listeners to savour emotional depth safely, experience catharsis and communal empathy, and appreciate expressive-formal mastery—so total experiential value is strongly positive.',
        teachingTakeaway:
          'Aesthetic detachment removes practical harm while retaining affective richness, turning negative emotion into positive experiential value.',
        distractorAnalysis: {
          0: {
            trapName: 'Hardline Kivyian Denial',
            whyTempting: 'Kivy actually takes a route close to rejecting (1) for full felt sadness.',
            refutation: 'The question asks specifically for *Levinson’s* resolution, and Levinson explicitly preserves felt affective resonance against Kivy’s dry cognitivism.'
          },
          2: {
            trapName: 'Irrationalist Surrender',
            whyTempting: 'Logically restores consistency by sacrificing (3).',
            refutation: 'Levinson defends the rationality and deep human value of engaging with tragic music.'
          },
          3: {
            trapName: 'Trivialization Escape',
            whyTempting: 'Avoids negative affect by ignoring attentive listening.',
            refutation: 'Background sleep-noise is an instrumental use that misses the artistic engagement central to the paradox.'
          }
        }
      },
      {
        id: 'dse66_u4_q4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Levinson’s Pluralism vs. Pure Musical Formalism',
        sourceAnchor: 'Jerrold Levinson (2015), “Values of Music”, pp. 67–87',
        stem: 'Consider the following Assertion [A] and Reason [R]:\n[A] Jerrold Levinson (2015) rejects pure musical formalism as an incomplete account of the artistic value of music.\n[R] Because although formal structure and sonic beauty are vital, an attentive listener’s artistic reward also legitimately integrates emotional expressiveness, performative virtuosity, and humanistic/historical resonance.',
        options: [
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          '[A] is false, but [R] is true.'
        ],
        correctIndex: 2,
        correctExplanation:
          'Levinson (2015) defends a rich pluralism about musical value: he honours formalist insights about sonic structure without confining artistic value to bare form, showing that expressive depth, performative agency, and cultural resonance are internal to rewarding musical understanding.',
        teachingTakeaway:
          'Levinson = Experiential Pluralism (Form + Sensuousness + Expression + Performance + Humanistic Depth).',
        distractorAnalysis: {
          0: {
            trapName: 'False Neutrality Trap',
            whyTempting: 'When both statements sound reasonable, students sometimes hesitate to link them causally.',
            refutation: '[R] states the exact pluralistic dimensions whose inclusion explains why Levinson finds pure formalism incomplete ([A]).'
          },
          1: {
            trapName: 'Strict Formalist Misreading',
            whyTempting: 'Hanslick/Kivy hold that emotion and historical context are outside pure formal value.',
            refutation: 'In Levinson’s value theory, expressive and humanistic resonances are genuinely part of artistic value.'
          },
          3: {
            trapName: 'Formalist Misattribution to Levinson',
            whyTempting: 'Confuses Levinson with Peter Kivy’s “enhanced formalism”.',
            refutation: 'Levinson explicitly argues against pure formalism in “Values of Music” (2015), making [A] unambiguously true.'
          }
        }
      },
      {
        id: 'dse66_u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Synthesizing Absolute, Instrumental, and Praxial Value',
        sourceAnchor: 'Levinson (2015); Regelski (2002)',
        stem: 'Which of the following statements accurately compare Jerrold Levinson (2015) and Thomas A. Regelski (2002) on the value of music?\nI. Both thinkers reject reducing music’s deepest worth to mere extrinsic, replaceable utility (such as raising academic test scores or selling commercial goods).\nII. Levinson focuses primarily on the multifaceted experiential rewards of understanding musical works, whereas Regelski emphasizes Aristotelian praxis—music as embodied, socially situated action enabling human flourishing.\nIII. Regelski’s praxialism implies that classical symphonies and concert traditions possess zero value.\nIV. Both thinkers treat “absolute” value as requiring music to be completely disconnected from human consciousness, society, and emotion.',
        options: [
          'I and III only',
          'II and IV only',
          'I, II, and III only',
          'I and II only'
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements I and II accurately synthesize Levinson (2015) and Regelski (2002): both oppose crude extrinsic instrumentalism, while Levinson develops experiential work-listening pluralism and Regelski develops Aristotelian praxialism. Statement III is false (Regelski critiques *elitist exclusivity* of aestheticism, not concert music itself), and Statement IV is false (both connect musical value deeply to human consciousness, emotion, and life).',
        teachingTakeaway:
          'Levinson’s experiential humanism and Regelski’s praxialism converge against utilitarian reductionism while differing in emphasis (work-listening vs. participatory praxis).',
        distractorAnalysis: {
          0: {
            trapName: 'Praxial-Hostility Caricature',
            whyTempting: 'Regelski sharply criticizes *aestheticism*, tempting readers to think he bans concert halls.',
            refutation: 'Regelski explicitly allows concert musicking as one valid praxis among many, condemning only its imperialist monopoly over value.'
          },
          1: {
            trapName: 'Non-Relational “Absolute” Trap',
            whyTempting: 'The syllabus subtopic “Absolute value and instrumental value” can mislead students into thinking “absolute” means “anti-human”.',
            refutation: 'Neither Levinson nor Regelski divorces musical value from human listening or human flourishing.'
          },
          2: {
            trapName: 'Over-Inclusion of III',
            whyTempting: 'Captures I and II accurately while slipping in the anti-classical exaggeration III.',
            refutation: 'Statement III misrepresents Regelski’s pluralistic inclusion of all authentic musical practices.'
          }
        }
      }
    ],
    matchingColumns: [
      {
        id: 'dse66_match_u1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1: Foundational Themes & Early Indian Musical Aesthetics',
        instruction: 'Match each foundational concept or thinker in Column A with its precise philosophical characterization in Column B.',
        columnAHeader: 'Concept / Thinker',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'm1_p1',
            left: 'Andrew Kania (2013)',
            right: 'Maps philosophy of music via intentional sound organization, ontology, expression, understanding, and value',
            rationale: 'Kania’s Routledge Companion entry surveys basic definitions (including borderline cases like 4’33”) and the four core problems of the field.'
          },
          {
            id: 'm1_p2',
            left: 'Saṅgīta',
            right: 'Classical triad uniting gīta (vocal), vādya (instrumental), and nṛtya (dance)',
            rationale: 'Jonathan Katz (1996) emphasizes that early Indian aesthetics conceives music holistically within this threefold performative synthesis.'
          },
          {
            id: 'm1_p3',
            left: 'Āhata vs. Anāhata Nāda',
            right: 'Struck, physically audible musical sound vs. unstruck subtle/cosmic resonance',
            rationale: 'Śārṅgadeva’s Saṅgītaratnākara grounds empirical music in āhata nāda while linking sound metaphysically to contemplative anāhata nāda.'
          },
          {
            id: 'm1_p4',
            left: 'Śruti',
            right: 'Twenty-two microtonal intervals underlying the seven svaras',
            rationale: 'Literally “that which is heard”, śrutis articulate subtle pitch gradations in early Indian śāstra (Nāṭyaśāstra).'
          },
          {
            id: 'm1_p5',
            left: 'Rāga & Rasa',
            right: 'Melodic grammar that “colours” consciousness to evoke universalized aesthetic savouring',
            rationale: 'Unlike raw personal bhāva, musical rasa arises through structured tonal/rhythmic mediation (rāga and tāla) for the receptive sahṛdaya.'
          }
        ]
      },
      {
        id: 'dse66_match_u2',
        unitNumber: 2,
        tier: 'Advanced',
        title: 'Unit 2: Musical Ontology — Abstract Types, Concrete Tokens & Critique',
        instruction: 'Match each ontological position or distinction in Column A with its accurate theoretical role in Column B.',
        columnAHeader: 'Ontological Concept / Debate',
        columnBHeader: 'Theoretical Specification',
        pairs: [
          {
            id: 'm2_p1',
            left: 'Musical Platonism (Kivy 1987)',
            right: 'Works are eternal, immutable abstract sound-structures discovered rather than created',
            rationale: 'Kivy defends pure Platonism by likening composition to creative mathematical discovery within historical epistemic accessibility.'
          },
          {
            id: 'm2_p2',
            left: 'Anti-Platonist Critique (Predelli 1995)',
            right: 'Eternal sound-types fail to capture genuine creation, historicity, and contextual individuation',
            rationale: 'Predelli argues via Leibniz’s Law and artistic practice that historical/intentional properties belong essentially to musical works.'
          },
          {
            id: 'm2_p3',
            left: 'Type vs. Token',
            right: 'Repeatable abstract musical work vs. concrete spatiotemporal performances and scores',
            rationale: 'Distinguishes what survives the destruction of a printed score or end of a concert (the type) from individual physical events (tokens).'
          },
          {
            id: 'm2_p4',
            left: 'Epistemic Accessibility',
            right: 'Kivy’s explanation for why Beethoven could not have “discovered” 20th-century serialism in 1800',
            rationale: 'Allows eternal types to remain timeless while explaining why historical musical style constrains what composers can discover.'
          },
          {
            id: 'm2_p5',
            left: 'Indicated / Initiated Type (Levinson)',
            right: 'Created abstract structure bound to a specific composer, time, and performance means',
            rationale: 'Demonstrates that rejecting eternal Platonism does not force crude nominalism—abstract types can be historically initiated.'
          }
        ]
      },
      {
        id: 'dse66_match_u3',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3: Emotions in Music — Effect & Location Debates',
        instruction: 'Match each theory or phenomenon in Column A with its core claim or critique in Column B.',
        columnAHeader: 'Theory / Concept',
        columnBHeader: 'Explanatory Claim / Status',
        pairs: [
          {
            id: 'm3_p1',
            left: 'Biographical Expressionism',
            right: 'Locates musical emotion in the composer’s actual felt state—refuted by cheerful composers writing sad works',
            rationale: 'Trivedi (2001) shows we reliably judge musical sadness without knowing or matching the composer’s inner biography.'
          },
          {
            id: 'm3_p2',
            left: 'Simple Arousalism',
            right: 'Equates sad music with music that makes listeners sad—refuted by detached recognition of sad pieces',
            rationale: 'Listeners hear sadness in a funeral march even when feeling calm or cheerful, showing arousal is unnecessary.'
          },
          {
            id: 'm3_p3',
            left: 'Expressiveness as a Property of the Music (Trivedi 2001)',
            right: 'Distinguishes insentient “being expressive of E” from “expressing E” via sonic contour and animated perception',
            rationale: 'Locates expressiveness in the music itself as an audible, response-dependent aesthetic property.'
          },
          {
            id: 'm3_p4',
            left: 'Musical Motion (Boghossian 2007)',
            right: 'Hearing sequential frequencies as rising/falling through metaphorical or perceptual musical space',
            rationale: 'Explains why pitch change feels like dynamic movement despite zero physical spatial locomotion.'
          },
          {
            id: 'm3_p5',
            left: 'Expectation & Resolution Mechanics',
            right: 'Implicit predictions of tonal/metric continuation generating tension, surprise, and affective release',
            rationale: 'Boghossian (2007) links cognitive syntactic anticipation to genuine emotional effects in non-propositional music.'
          }
        ]
      },
      {
        id: 'dse66_match_u4',
        unitNumber: 4,
        tier: 'Intermediate',
        title: 'Unit 4: Values of Music — Experiential Pluralism & Praxialism',
        instruction: 'Match each value-theoretic concept in Column A with its corresponding definition in Column B.',
        columnAHeader: 'Axiological Concept',
        columnBHeader: 'Philosophical Meaning',
        pairs: [
          {
            id: 'm4_p1',
            left: 'Instrumental Value of Music',
            right: 'Using music as a replaceable tool for non-musical ends (sleep aid, workout pace, test-score boost)',
            rationale: 'Both Levinson and Regelski note that purely instrumental justifications render music dispensable if non-musical tools work better.'
          },
          {
            id: 'm4_p2',
            left: 'Experiential Artistic Value (Levinson 2015)',
            right: 'Non-replaceable rewards of attentive listening integrating form, sensuousness, expression, and skill',
            rationale: 'Levinson grounds intrinsic musical value in the multi-dimensional experience afforded by understanding engagement.'
          },
          {
            id: 'm4_p3',
            left: 'Paradox of Negative Emotion',
            right: 'Valuing tragic music despite avoiding real grief, resolved via threat-free savouring and catharsis',
            rationale: 'Levinson shows aesthetic context strips away practical harm while preserving empathetic and structural rewards.'
          },
          {
            id: 'm4_p4',
            left: 'Praxialism (Regelski 2002)',
            right: 'Treating music as ethically situated human action (praxis) realizing flourishing (eudaimonia) in lived life',
            rationale: 'Regelski draws on Aristotle to transcend both museum-style aestheticism and extrinsic educational utilitarianism.'
          },
          {
            id: 'm4_p5',
            left: 'Critique of Disembodied Aestheticism',
            right: 'Rejecting the view that only passive contemplation of canonical “fine art” works holds musical value',
            rationale: 'Regelski argues narrow aestheticism marginalizes folk, ritual, celebratory, and participatory musicking.'
          }
        ]
      }
    ],
    writtenQAs: [
      {
        id: 'dse66_u1_qa_short',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Explain why pure acoustic definitions of music fail according to Andrew Kania (2013), and state how intentional organization addresses borderline cases.',
        keyTermsToInclude: [
          'Pitch and rhythm',
          'Necessary and sufficient conditions',
          'John Cage’s 4’33”',
          'Unpitched percussion / birdsong',
          'Intentional organization for aesthetic listening'
        ],
        answerOutline: [
          'Direct thesis: Acoustic definitions fail both necessity and sufficiency.',
          'Failure of necessity: Unpitched percussion, noise music, and Cage’s 4’33”.',
          'Failure of sufficiency: Birdsong, wind, and mechanical hums.',
          'Kania’s shift toward intentional production/framing for aesthetic listening.'
        ],
        modelAnswer:
          'In “Music” (2013), Andrew Kania demonstrates that defining music purely in terms of physical acoustic properties—such as “pitched and rhythmic sound”—fails as both a necessary and a sufficient condition. First, pitch and rhythm are not *necessary*: unpitched percussion traditions, electronic noise compositions, and most famously John Cage’s *4’33”* (which frames ambient silence rather than composer-generated pitches) are widely recognized as musical works despite lacking traditional tonal structure. Second, acoustic organization is not *sufficient*: natural phenomena such as birdsong, dripping water, or rhythmic railway clatter exhibit pitch intervals and regular pulses without constituting musical artworks in the primary sense. To resolve these counterexamples, Kania highlights the central role of *intentionality*: music consists of sounds (or intentionally framed silences) produced or organized by agents to be attended to for their sonic, structural, or aesthetic qualities. While edge cases like non-human vocalizations or sound installations continue to prompt cluster or disjunctive refinements, shifting from bare acoustics to intentional sonic framing establishes the coherent subject matter required for musical ontology, expression, and value.',
        examinerNote: 'Check for explicit mention of both necessity failures (4’33” / unpitched percussion) and sufficiency failures (birdsong / natural sounds) grounded in Kania (2013).',
        sourceAnchor: 'Andrew Kania (2013), “Music”, pp. 639–648'
      },
      {
        id: 'dse66_u1_qa_medium',
        unitNumber: 1,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question: 'Discuss Jonathan Katz’s (1996) analysis of early Indian musical aesthetics with reference to saṅgīta, nāda, śruti, rāga, and rasa.',
        keyTermsToInclude: [
          'Saṅgīta (gīta, vādya, nṛtya)',
          'Āhata and anāhata nāda',
          'Twenty-two śrutis and seven svaras',
          'Rāga (rañjayati iti rāgaḥ) and tāla',
          'Bhāva vs. rasa (sahṛdaya)',
          'Śāstra–rasa integration'
        ],
        answerOutline: [
          'Contextualize Katz (1996): early Indian texts (Nāṭyaśāstra, Saṅgītaratnākara) versus Western “absolute music”.',
          'Explain saṅgīta as a triad (gīta, vādya, nṛtya) and nāda (āhata vs. anāhata).',
          'Analyze acoustic precision: 22 śrutis, 7 svaras, rāga, and tāla.',
          'Explain the adaptation of dramaturgical rasa theory to sonic art (distinguishing bhāva from rasa).',
          'Synthesize how technical śāstra and affective/contemplative realization unite.'
        ],
        modelAnswer:
          'In “Music and Aesthetics: An Early Indian Perspective” (1996), Jonathan Katz illuminates a sophisticated aesthetic tradition—anchored in Bharata’s *Nāṭyaśāstra* and Śārṅgadeva’s *Saṅgītaratnākara*—that resists the modern Western tendency to isolate pure instrumental sound from poetry, movement, and spiritual meaning. Early Indian musicology conceptualizes music within **saṅgīta**, an integrated performative triad uniting vocal song (*gīta*), instrumental playing (*vādya*), and expressive dance (*nṛtya*). Rather than treating music as mere acoustic entertainment, classical treatises root it metaphysically in **nāda** (primordial resonant sound). Śārṅgadeva famously distinguishes *āhata nāda* (struck, physically audible vibration generated by instruments or human breath) from *anāhata nāda* (unstruck, subtle inner resonance accessed through yogic and contemplative discipline), thereby bridging empirical music-making with soteriological cosmology (*nādabrahman*).\n\nWithin the empirical domain of *āhata nāda*, early Indian theorists combine contemplative vision with remarkable musicological precision (*śāstra*). Pitch space is mapped through twenty-two **śrutis** (“that which is heard”)—subtle microtonal intervals rather than rigid equal-tempered steps—from which the seven *svaras* (*ṣaḍja*, *ṛṣabha*, *gāndhāra*, *madhyama*, *pañcama*, *dhaivata*, and *niṣāda*) are derived and organized into modal parent scales (*grāmas* and *mūrchanās*). Temporal flow is similarly governed by **tāla**, a cyclical metric architecture that organizes rhythmic tension and return, while melodic identity crystallizes in **rāga**. Defined etymologically as “that which colours” the mind (*rañjayati iti rāgaḥ*), a rāga is neither a fixed note-for-note Western score nor unguided improvisation, but a prescriptive tonal grammar of characteristic phrases, microtonal ornamentations, ascent–descent paths, and expressive tendencies.\n\nCrucially, Katz shows how early Indian thinkers adapted **rasa** theory—originally formulated for Sanskrit drama in the *Nāṭyaśāstra*—to explain music’s emotional and aesthetic power. Whereas *bhāva* denotes ordinary or latent psychological emotion (*sthāyibhāva* alongside transitory *vyabhicāribhāvas*), *rasa* signifies the universalized, non-egoistic aesthetic “savouring” experienced by a cultivated listener (*sahṛdaya* or *rasika*). In drama, plot and character (*vibhāvas* and *anubhāvas*) evoke *rasa*; in music, specific *svara* combinations, microtonal *śruti* inflections, *rāga* contours, and *tāla* pacing serve as sonic vehicles that distill personal emotion into serene aesthetic contemplation. For instance, pathos does not leave the listener trapped in private grief, but transforms into the luminous savouring of *karuṇa rasa*. Even where orthodox poeticists debated whether pure sound without dramatic narrative can yield complete *rasa*, musical treatises insist on tonal art’s distinctive expressive efficacy, noting how sustained vocalization (*gīta*) and instrumental nuance (*vādya*) cultivate focused absorption in the attentive listener. Thus, Katz’s survey reveals an enduring philosophical lesson: in early Indian aesthetics, rigorous structural grammar (*śāstra*) and affective-spiritual transformation (*rasa*) are not opposites—they are mutually reinforcing dimensions of *saṅgīta*.',
        examinerNote: 'Reward accurate Sanskrit IAST terminology, clear differentiation of āhata/anāhata nāda and bhāva/rasa, and explicit engagement with Katz (1996).',
        sourceAnchor: 'Jonathan Katz (1996), “Music and Aesthetics: An Early Indian Perspective”'
      },
      {
        id: 'dse66_u2_qa_short',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Distinguish between abstract types and concrete tokens in musical ontology, and explain why a musical work cannot be identical to its score or a single performance.',
        keyTermsToInclude: [
          'Abstract Type vs. Concrete Token',
          'Spatiotemporal localization',
          'Modal resilience',
          'Score vs. Work',
          'Performance imperfection'
        ],
        answerOutline: [
          'Define type (abstract, repeatable) vs. token (concrete, spatiotemporal).',
          'Eliminate physical score (burning copies does not destroy the work; scores are notation, not sound).',
          'Eliminate single performance or aggregate of performances (simultaneous performances; wrong notes; unperformed works).',
          'Note that type-realism still leaves open Platonism vs. contextualism.'
        ],
        modelAnswer:
          'In the ontology of music, the **type–token** distinction separates a repeatable abstract kind (the **type**) from its individual physical occurrences (**tokens**). Concrete tokens—such as a specific concert performance in a hall or a printed copy of sheet music—are localized in space and time, possess causal physical properties, and can be destroyed. By contrast, a musical work like Beethoven’s Fifth Symphony behaves as an abstract type capable of simultaneous instantiation in multiple cities.\n\nConsequently, a musical work cannot be identified with its physical score: a score is a visual set of prescriptive symbols rather than an audible work, and burning every printed copy does not logically annihilate the symphony (and unnotated improvised traditions lack scores altogether). Nor can the work be identical to a single performance, since performances vary in tempo, contain occasional wrong notes, and end after an hour while the work persists. Even identifying the work with the mere sum of all actual performances fails modally: an unperformed work still exists, and Beethoven’s Fifth could have had one fewer performance without becoming a different work. Establishing that works are abstract types rather than concrete particulars sets the stage for the debate between Kivy’s eternal Platonism and Predelli’s historical anti-Platonism.',
        examinerNote: 'Strong answers highlight modal arguments (the work could have had different performances) alongside spatial/perishability contrasts.',
        sourceAnchor: 'Peter Kivy (1987); Andrew Kania (2013)'
      },
      {
        id: 'dse66_u2_qa_long',
        unitNumber: 2,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200 words',
        question: 'Critically evaluate Peter Kivy’s (1987) defense of Musical Platonism in light of Stefano Predelli’s (1995) “Against Musical Platonism”. Can an abstract-type ontology survive Predelli’s historical and creativity objections?',
        keyTermsToInclude: [
          'Musical Platonism (eternal sound-structures)',
          'Discovery vs. Creation',
          'Mathematical analogy & epistemic accessibility',
          'Leibniz’s Law (Indiscernibility of Identicals)',
          'Historical/intentional individuation',
          'Performance means & aesthetic properties',
          'Indicated/initiated types (Levinson)'
        ],
        answerOutline: [
          'Introduction: The ontological puzzle of musical works and the Abstract/Concrete divide.',
          'Exposition of Kivy (1987): Pure sound-structure Platonism, mathematical discovery analogy, and historical epistemic accessibility.',
          'Predelli’s (1995) Critique: Creativity/origination problem, Leibniz’s Law modal/historical argument, twin-structure thought experiments, and performative means.',
          'Dialectical Evaluation: Platonist counter-moves (relocating predicates to the act of selection) vs. Predelli’s rejoinder.',
          'Conclusion: Why strict eternal Platonism falters while historicized/initiated abstract-type models (Levinson) preserve repeatability without ahistoricity.'
        ],
        modelAnswer:
          '### 1. The Ontological Problem of Musical Works\nAt the heart of Unit 2 lies a striking metaphysical puzzle: musical works such as Bach’s *Goldberg Variations* or Beethoven’s Ninth Symphony are unmistakably real objects of critical praise, copyright, and performance, yet they do not occupy a single physical location like a marble statue. Because a work is neither a printed score nor a single perishable concert, realists standardly classify musical works as **abstract types** instantiated by **concrete performance tokens**. However, classifying works as abstract types immediately divides philosophers over a deeper question: are those types *eternal, uncreated Platonic forms* discovered by composers, or *historically situated entities* brought into being through human creative action? In “Platonism in Music: Another Kind of Defense” (1987), Peter Kivy mounts an ingenious defense of eternal Musical Platonism, which Stefano Predelli systematically attacks in “Against Musical Platonism” (1995).\n\n### 2. Kivy’s (1987) Defense of Musical Platonism\nMusical Platonism holds that musical works are timeless, immutable, abstract sound-structures existing independently of human minds, scores, or performances. Against this thesis, anti-Platonists raise two intuitive objections: first, Platonism appears to strip composers of genuine *creativity* by reducing composition to mere “discovery”; second, if all sound-structures exist eternally, Platonism seems to permit absurd *historical anachronisms* (implying Schoenberg’s twelve-tone structures already existed in 1400).\n\nKivy (1987) answers both worries without abandoning eternal types. First, invoking a **mathematical analogy**, Kivy argues that “discovery” does not demean genius. Mathematicians do not create the Pythagorean theorem or prime-number relations ex nihilo; they discover timeless truths, yet humanity rightly celebrates Euclid, Euler, and Ramanujan as towering creative minds. Discovering an intricate, emotionally compelling sound-structure within the infinite ocean of possible pitch-and-rhythm combinations demands extraordinary musical imagination and craft. Second, Kivy introduces **historical epistemic accessibility** to neutralize anachronism: while every sound-structure exists timelessly, a composer in 1400 cannot *access* or intelligibly select a late-Romantic symphonic structure because tonal concepts, harmonic vocabulary, and instrumental practices act as epistemic filters. Third, Kivy contends that Platonism is metaphysically cleaner than rival theories proposing “created abstract objects” (such as Jerrold Levinson’s), because creating an abstract, non-physical object out of nothing looks metaphysically mysterious.\n\n### 3. Predelli’s (1995) Critique: Against Musical Platonism\nIn “Against Musical Platonism” (1995), Stefano Predelli challenges Kivy’s framework as fundamentally incompatible with our understanding of music as a historical, human art.\n\nFirst, Predelli presses the **creativity and origination problem**. Our critical and ordinary practices distinguish sharply between discovering a natural law and authoring an artwork: if Beethoven had never lived, his Ninth Symphony would *not have existed*, whereas the Pythagorean ratio would still hold regardless of Euclid. Kivy’s mathematical analogy breaks down because scientific or mathematical discoveries aim at mind-independent truths, whereas musical composition produces intentional cultural artifacts whose very existence depends on human agency.\n\nSecond, Predelli deploys a **Leibniz’s Law (Indiscernibility of Identicals) argument** rooted in historical and contextual individuation. Musical works essentially possess musico-historical, intentional, and stylistic properties: Beethoven’s Ninth is essentially an early-nineteenth-century symphony, shaped by Haydn and Mozart, and revolutionary relative to Classical norms. By contrast, an eternal, ahistorical Platonic sound-structure exists outside time and lacks any essential historical origin or stylistic relation. By Leibniz’s Law—if *W* has an essential property that *S* lacks, then *W ≠ S*—the musical work cannot be identical to the eternal sound-structure.\n\nThird, this non-identity is reinforced by **sonic-twin thought experiments**. Suppose two composers in wildly different eras (say, 1780 and 1995) independently write the exact same note-for-note sequence—one as an earnest Classical minuet, the other as an ironic postmodern collage. Pure sound-structure Platonism must collapse them into one and the same eternal work, since their abstract acoustic profiles are identical. Yet critically and aesthetically they are distinct works: one is genuinely classical and unremarkable, while the other is parodic, derivative, or conceptually bold. Moreover, Predelli points out that **performance means** (whether a piece is written for harpsichord, modern piano, or synthesizer) and notational conventions enter into a work’s identity in ways that pure ahistorical sonicism strips away.\n\n### 4. Dialectical Evaluation: Can an Abstract-Type Ontology Survive?\nHow might a hardened Platonist reply to Predelli? A Kivyian Platonist can attempt **predicate-relocation**: admitting that predicates like “original”, “parodic”, or “composed in 1824” genuinely hold, while claiming they describe *the composer’s historical act of discovery/indication* rather than the eternal sound-structure itself. Yet Predelli’s rejoinder exposes the steep cost of such surgery: we praise *the Ninth Symphony itself*—not merely Beethoven’s biography—for its daring structural innovation and expressive gravity. Stripping historical and aesthetic properties from the work leaves behind a sterile acoustic skeleton unrecognizable to music criticism.\n\nDoes Predelli’s victory against Platonism force us to abandon abstract types altogether and collapse into nominalism (identifying works with physical scores or concrete concerts)? Crucially, **no**. What Predelli refutes is *Platonism*—specifically the thesis that works are *eternal, uncreated, ahistorical* sound-structures. A historicized abstract-type ontology—paradigmatically **Jerrold Levinson’s “indicated” or “initiated” type theory**—can preserve type–token repeatability while meeting Predelli’s demands. On such a contextualist model, a musical work is a *sound-plus-performance-means structure as indicated by a specific composer at a specific musico-historical juncture*. Because it is initiated in time, it is genuinely created, historically individuated, and distinct from any sonic twin composed centuries later—while still remaining a repeatable abstract type instantiated by multiple concrete performances.\n\n### 5. Conclusion\nPeter Kivy (1987) offers the strongest available apology for Musical Platonism by defending creative discovery and historical accessibility. Nevertheless, Stefano Predelli (1995) demonstrates decisively that pure eternal sound-structures cannot bear the historical, intentional, and aesthetic properties essential to musical works. Consequently, while the abstract/concrete distinction remains indispensable for explaining repeatability, pure Platonism must yield to a contextualized, historically grounded ontology of musical works.',
        examinerNote: 'Top marks require clear reconstruction of Kivy’s mathematical analogy + accessibility defense, Predelli’s Leibniz’s Law + twin-work critique, Platonist predicate-relocation vs. Predelli’s reply, and the distinction between *eternal Platonism* and *initiated abstract types*.',
        sourceAnchor: 'Peter Kivy (1987); Stefano Predelli (1995); Jerrold Levinson (1980, 2011)'
      },
      {
        id: 'dse66_u3_qa_short',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Why does Saam Trivedi (2001) reject both biographical expressionism and simple arousalism, and what distinction allows him to locate expressiveness in the music itself?',
        keyTermsToInclude: [
          'Biographical expressionism',
          'Simple arousalism',
          'Expressing vs. being expressive of',
          'Contour resemblance',
          'Imaginative animation / response-dependent property'
        ],
        answerOutline: [
          'Refutation of biographical expressionism (composer mood independence).',
          'Refutation of simple arousalism (recognition without felt emotion; idiosyncratic mood triggers).',
          'Key distinction: “expressing E” (sentient) vs. “being expressive of E” (property of the music).',
          'Role of sonic contour + imaginative perception in keeping expressiveness in the music itself.'
        ],
        modelAnswer:
          'In “Expressiveness as a Property of the Music Itself” (2001), Saam Trivedi rejects both composer-located **biographical expressionism** and listener-located **simple arousalism** through decisive counterexamples. Expressionism fails because composers routinely write tragic music while feeling calm or joyful—and listeners accurately discern a work’s expressive character without knowing anything about the composer’s private biography. Simple arousalism fails because an emotionally serene or cheerful listener can clearly hear a funeral march as sad without becoming depressed, while conversely a nostalgic listener might weep during an upbeat dance tune.\n\nTo locate expressiveness genuinely *in the music itself* without implausibly attributing consciousness to sound waves, Trivedi draws a foundational distinction between **expressing** an emotion and **being expressive of** an emotion. Only a sentient being can literally *express* felt grief; insentient music cannot feel anything. Yet music *is expressive of* sadness as an audible, response-dependent property grounded in its dynamic sonic contours (resembling human vocalizations and posture) as experienced through the listener’s imaginative animation.',
        examinerNote: 'Ensure the candidate explicitly contrasts “expressing E” with “being expressive of E” and supplies counterexamples to both expressionism and arousalism.',
        sourceAnchor: 'Saam Trivedi (2001), “Expressiveness as a Property of the Music Itself”, JAAC 59(4): 411–420'
      },
      {
        id: 'dse66_u3_qa_medium',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question: 'Analyze how Paul Boghossian (2007) explains musical experience, focusing on the puzzle of perceived musical motion and the role of structural expectation in generating affective effects.',
        keyTermsToInclude: [
          'Perceived musical motion vs. physical frequency',
          'Acousmatic / metaphorical space (Scruton)',
          'Non-propositional music vs. cognitive emotions',
          'Expectation, tension, delay, and resolution',
          'Phenomenology and cognitive psychology'
        ],
        answerOutline: [
          'State the dual Unit 3 puzzle: how non-propositional sound produces vivid motion and emotional effect.',
          'Examine the puzzle of musical motion: C-to-G involves frequency shift without spatial locomotion.',
          'Analyze Boghossian’s engagement with metaphorical vs. perceptual-cognitive accounts of musical space.',
          'Explain structural expectation (tonal/metric prediction, tension, surprise, resolution) as a driver of affect.',
          'Evaluate limits of pure syntactic expectation and need for integration with expressive features.'
        ],
        modelAnswer:
          'In “Explaining Musical Experience” (2007), Paul Boghossian confronts a central mystery of pure (“absolute”) instrumental music: unlike novels or real-world events, wordless melodies express no propositions and present no real-world dangers or losses, yet listeners experience them as vividly moving and deeply affecting. Boghossian shows that explaining this **effect of music** requires examining the perceptual and cognitive architecture of listening itself—specifically, how we hear **musical motion** and experience **structural expectation**.\n\nThe first puzzle concerns **musical movement**. When a cello plays an ascending scale from C to G, nothing physical travels upward through the concert hall; only acoustic frequencies increase in cycles per second. Yet an enculturated listener does not merely hear a static succession of discrete pitches—we hear a single melodic line *rising*, *leaping*, *striving*, and *coming to rest*. Engaging Roger Scruton’s influential thesis that hearing tones in “acousmatic” or metaphorical space is constitutive of musical hearing, Boghossian probes whether this spatial phenomenology is irreducibly metaphorical (a form of imaginative double-aspect perception) or grounded in cross-modal perceptual mechanisms that map pitch height and temporal continuity onto embodied kinematics. Either way, perceiving dynamic movement in stationary frequencies transforms bare acoustic events into an intentional musical world.\n\nThe second pillar of Boghossian’s explanation connects form to affect through **expectation, tension, and resolution**. Drawing on cognitive music-theoretic models, Boghossian notes that attentive listeners internalize tonal hierarchies, harmonic grammar, and metric pulse through enculturation. As music unfolds, the mind continuously generates implicit, sub-personal predictions about where a phrase is heading. When a composer delays a tonic cadence, introduces a deceptive chord, or syncopates a beat, those expectations are suspended or violated—triggering genuine autonomic arousal, suspense, surprise, and eventual relief upon resolution. Crucially, this cognitive mechanism explains how music produces real visceral *effects* without requiring real-world beliefs or propositional objects.\n\nAt the same time, Boghossian recognizes the philosophical limits of relying on expectation alone: pure syntactic surprise explains generic tension, excitement, or startle, yet struggles by itself to differentiate specific emotional qualities such as tender nostalgia versus heroic triumph, or why familiar works remain moving on repeated hearings even after surprises are known. Consequently, a complete explanation of musical experience must synthesize cognitive expectation-mechanics and perceived musical motion with expressive tonal properties and imaginative engagement (as analyzed by Trivedi and Davies). By bridging phenomenology and cognitive psychology, Boghossian (2007) demonstrates that music’s emotional power is neither blind acoustic magic nor literary storytelling, but an emergent product of how embodied minds actively hear moving sonic structure.',
        examinerNote: 'Look for a clear contrast between physical frequency change and phenomenological motion, plus an accurate link between tonal expectation and non-propositional affect.',
        sourceAnchor: 'Paul Boghossian (2007), “Explaining Musical Experience”, pp. 117–130'
      },
      {
        id: 'dse66_u4_qa_short',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'How does Jerrold Levinson (2015) resolve the “paradox of negative emotion” in explaining why listeners value sad or tragic music?',
        keyTermsToInclude: [
          'Paradox of negative emotion',
          'Uncoupling from real-world belief / practical threat',
          'Savouring and catharsis',
          'Emotional self-understanding / communion',
          'Experiential artistic value'
        ],
        answerOutline: [
          'State the paradox (sadness is unpleasant, yet sad music is prized).',
          'Explain detachment from real-world loss/beliefs.',
          'List Levinson’s positive experiential rewards (savouring, catharsis, understanding, communion).',
          'Conclude why total experiential value is positive.'
        ],
        modelAnswer:
          'The **paradox of negative emotion** arises because sad or tragic music frequently induces genuine feelings of sadness—which are ordinarily unpleasant and avoided—yet rational listeners actively seek out and highly prize such works. In “Values of Music” (2015), building on his classic 1982 essay, Jerrold Levinson resolves this paradox without denying (as strict formalists do) that listeners feel real emotional resonance.\n\nLevinson argues that in aesthetic listening, negative affect is **detached from real-world beliefs and practical consequences**: a listener moved by Barber’s *Adagio* or a *karuṇa-rasa* *rāga* suffers no actual bereavement, danger, or obligation to act. Freed from life’s paralysis and cognitive distress, the listener reaps overriding positive experiential values: **cathartic release**, the rare ability to **savour** profound feeling safely, heightened **emotional self-understanding** and vitality, **imaginative communion** with the expressive music or implied persona, and **aesthetic admiration** of how sorrow is sculpted into coherent beauty. Thus, tragic music transforms raw discomfort into deep, irreplaceable experiential value.',
        examinerNote: 'Verify that the student clearly states the three-part paradox and identifies threat-free aesthetic detachment plus specific positive rewards.',
        sourceAnchor: 'Jerrold Levinson (2015), “Values of Music”; Levinson (1982), “Music and Negative Emotion”'
      },
      {
        id: 'dse66_u4_qa_long',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200 words',
        question: 'Compare Jerrold Levinson’s (2015) experiential pluralism and Thomas A. Regelski’s (2002) praxialism on the “Value of Music”. How do both thinkers move beyond the crude dichotomy of “absolute value” versus “instrumental value”?',
        keyTermsToInclude: [
          'Absolute/intrinsic vs. instrumental value',
          'Experiential pluralism (Levinson 2015)',
          'Understanding listening vs. pure formalism',
          'Aristotelian praxis vs. theoria and techne',
          'Critique of disembodied aestheticism & utilitarianism (Regelski 2002)',
          'Eudaimonia and lifelong musicking'
        ],
        answerOutline: [
          'Introduction: The axiological debate between “absolute” (art-for-art’s-sake) and “instrumental” (extrinsic utility) values of music.',
          'Levinson (2015): Critique of pure instrumentalism and narrow formalism; defense of experiential artistic value.',
          'Regelski (2002): Critique of museum-aestheticism and extrinsic educational utilitarianism; defense of Aristotelian praxis.',
          'Comparative Synthesis: Shared rejection of replaceability/utilitarianism vs. contrasting emphasis (individual work-listening vs. communal situated action).',
          'Conclusion: Moving beyond the binary toward a humanistic, life-integrated axiology of music.'
        ],
        modelAnswer:
          '### 1. Beyond the Dichotomy of “Absolute” and “Instrumental” Value\nDebates over the value of music frequently trap thinkers inside a sterile binary. On one side stands **disembodied absolutism** (or strict formalism): music’s sole legitimate worth resides in autonomous structural perfection contemplated by disinterested connoisseurs, wholly severed from emotion, society, and daily life. On the other side stands **crude instrumentalism**: music is merely a convenient means to non-musical ends—relaxation, mood management, retail persuasion, or boosting students’ mathematics scores. Taken together, Jerrold Levinson’s “Values of Music” (2015) and Thomas A. Regelski’s “Musical Values and the Value of Music Education” (2002) dismantle this false dichotomy from complementary philosophical angles, illuminating how artistic depth and lived human flourishing reinforce each other.\n\n### 2. Jerrold Levinson’s (2015) Experiential Pluralism\nLevinson (2015) begins by carefully separating music’s **instrumental/extrinsic values** from its core **artistic (intrinsic-experiential) value**. While acknowledging that music reliably serves useful practical functions—soothing anxiety, synchronizing physical labour, aiding ritual memory, or fostering group solidarity—Levinson demonstrates that such instrumental effects cannot explain why we prize *particular* musical works *as music*. If a piece of music mattered solely as a stress-reduction device or cognitive stimulant, a pharmacological pill or algorithmically generated white noise achieving equal relaxation would render Mozart’s late quartets or Hindustani *dhrupad* completely dispensable.\n\nTo secure music’s non-replaceability without retreating into bloodless formalism, Levinson defends **experiential pluralism**. A musical work’s artistic value is grounded in the quality and depth of the conscious experience it affords through attentive, *understanding listening*. Crucially, Levinson rejects pure musical formalism (which restricts artistic value to abstract pitch-and-rhythm architecture). Instead, genuine artistic reward integrates five interlocking dimensions: (1) sensuous beauty of timbre, harmony, and sonority; (2) structural coherence, anticipation, and formal surprise; (3) emotional expressiveness and imaginative empathy—including the transformation of tragic feeling in the **paradox of negative emotion**, where threat-free aesthetic distance turns sorrow into catharsis and self-understanding; (4) admiration of compositional and performative virtuosity; and (5) humanistic, moral, and historical resonance. Thus, Levinson’s “intrinsic” value is neither detached from human consciousness nor purely formal: it is *experientially relational*—valued for its own sake precisely because it enriches conscious human life from within.\n\n### 3. Thomas A. Regelski’s (2002) Praxial Philosophy\nWhereas Levinson writes within analytic aesthetics of the musical work, Thomas A. Regelski (2002) approaches value through the philosophy of music education, exposing two symmetrical failures in modern policy and pedagogy.\n\nFirst, Regelski attacks **utilitarian/extrinsic advocacy**—justifying school music programmes on the grounds that musical training improves spatial reasoning, reading, or standardized test scores. Like Levinson, Regelski sees that reducing music to an academic vitamin makes music vulnerable the moment a cheaper cognitive intervention appears. Second, however, Regelski equally condemns **traditional “aestheticism”** (the eighteenth-century fine-art ideology of “art for art’s sake”): by elevating silent, passive contemplation of canonical masterworks as the *only* “absolute” musical value, aestheticism alienates ordinary learners and demeans participatory, ritual, folk, and popular musicking as culturally inferior.\n\nIn place of both errors, Regelski revives Aristotle’s distinction between *theoria* (disinterested theoretical contemplation), *techne* (mere technical craft), and **praxis** (ethically and socially situated human action aimed at “right results” for human flourishing, *eudaimonia*). On Regelski’s **praxialism**, music is not primarily a museum object to be stared at, nor a hammer for driving non-musical nails; it is a fundamental mode of embodied human action—singing, playing, dancing, mourning, celebrating, and creating meaningful “good time” (*kairos*). Musical values are therefore *intrinsic to lived musical practices*: the value of music education lies in empowering students to become lifelong, competent musical agents across diverse cultural contexts rather than passive consumers or museum spectators.\n\n### 4. Comparative Convergence and Productive Tension\nComparing Levinson (2015) and Regelski (2002) reveals both striking convergence and a subtle philosophical tension.\n- **Shared Anti-Reductionism:** Both philosophers decisively reject extrinsic instrumentalism. Neither allows music’s worth to be measured solely by non-musical spin-offs, insisting that genuine musical value is internally tied to musical engagement itself.\n- **Rejection of Narrow Formalism:** Both reject sterile “pure form” absolutism. Levinson broadens artistic value to include emotion and humanistic resonance; Regelski broadens musical value to include social ritual, identity, and embodied action.\n- **Point of Tension (Work-Listening vs. Participatory Praxis):** Their difference lies in paradigmatic focus. Levinson centers the *attentive listener’s cognitive-emotional encounter with structured works*, which risks privileging concert-hall reception over everyday participatory music-making, community celebration, and improvisatory traditions. Conversely, Regelski centers *situated social action and pragmatic “fitness for purpose”*, which critics warn could blur rigorous distinctions between transcendent artistic masterworks and pleasant recreational jingles unless praxial standards of craft, authenticity, and critical discrimination are carefully maintained. Bridging these emphases shows that contemplative listening is itself a cultivated *praxis*, while participatory musicking succeeds best when it honours expressive and formal care.\n\n### 5. Conclusion: Toward an Integrated Humanistic Axiology\nTaken together, Levinson and Regelski show that the “absolute vs. instrumental” dilemma rests on a false premise—namely, that to be *intrinsically* valuable, music must be severed from human flourishing, or that to serve human life, music must be an external replaceable tool. Levinson proves that deep, attentive listening offers irreplaceable experiential richness grounded in form, emotion, and humanistic depth; Regelski proves that active, lifelong musicking constitutes a vital dimension of *eudaimonia*. Together—echoing Unit 1’s Indian synthesis of disciplined *śāstra* and lived *rasa*—they establish that music’s highest value lies in how sonic artistry and human flourishing interpenetrate.',
        examinerNote: 'Evaluate clarity in contrasting Levinson’s experiential pluralism against narrow formalism AND Regelski’s Aristotelian praxis against both museum-aestheticism and utilitarian advocacy.',
        sourceAnchor: 'Jerrold Levinson (2015), “Values of Music”; Thomas A. Regelski (2002), “Musical Values and the Value of Music Education”'
      }
    ]
  }
};

export default suite;
