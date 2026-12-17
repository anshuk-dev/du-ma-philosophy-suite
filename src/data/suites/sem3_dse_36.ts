import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem3_dse_36',
  code: 'DSE 36',
  semester: 3,
  title: 'Virtue Epistemology',
  guideWords: 'ABILITY — RISK — RESPONSIBILITY — AGENCY',
  orientation: {
    simpleOverview:
      'Imagine an archer shooting at a target: if a sudden gust of wind blows a sloppy shot straight into the bullseye, that wasn’t real skill—it was pure luck. Traditional theories of knowledge asked mainly about rules and evidence for isolated beliefs. Virtue epistemology flips the spotlight onto the thinker. Just like skilled archery, real knowledge happens when you hit the truth because of your own reliable mental abilities or good intellectual habits—like curiosity, open-mindedness, and careful judgment—rather than lucky guesses. Across four units, we compare skill-based and character-based views of knowledge, test them against luck and trusting other people’s word, and explore how knowing works in social communities.',
    simpleOverviewHi:
      'कल्पना कीजिए एक तीरंदाज निशाना लगाता है: उसका निशाना बिल्कुल बेकार था, लेकिन अचानक हवा का एक तेज़ झोंका तीर को ठीक बीच में ले जाकर गाड़ देता है। क्या हम कहेंगे कि उसने अपने हुनर से निशाना लगाया? बिल्कुल नहीं—वह तो सिर्फ किस्मत थी! पारंपरिक **epistemology** सिर्फ विश्वास के सबूत और नियमों पर ध्यान देती थी, लेकिन **Virtue Epistemology** सारा फोकस जानने वाले इंसान (**the thinker**) पर ले आती है। चार units में हम तीरंदाज़ी जैसे मानसिक हुनर (**ability-based**), किस्मत और दूसरों की गवाही (**luck, risk & testimony**), सच्चाई से प्यार और ईमानदारी जैसे चरित्र-गुण (**virtue responsibilism**), और टीम या तकनीक के साथ मिलकर जानने (**socializing virtue epistemology**) को समझते हैं।',
    whatIsIt:
      '**Virtue Epistemology (`DU DSE 36 / CBCS PHIL 321`, 4 Credits)** shifts the center of gravity in epistemology away from impersonal propositions and rules (`“when is belief p justified?”`) toward the **epistemic agent**—asking what it means for truth to arise **through cognitive abilities, intellectual character virtues, and responsible epistemic agency**. Spanning both **Virtue Reliabilism** (*John Greco, Ernest Sosa, Duncan Pritchard*) and **Virtue Responsibilism** (*Linda Zagzebski, Berit Brogaard, Jason Baehr, Kurt Sylvan*), alongside cutting-edge critiques from **testimonial epistemology (`Jennifer Lackey`)**, **explanatory salience (`Georgi Gardiner`)**, **internalist intelligibility (`Jonathan L. Kvanvig`)**, and **socialized virtue theory (`D. Jarczewski & W. D. Riggs 2025`)**, DSE 36 stages the richest contemporary debate on what makes knowledge genuinely valuable.',
    whyItMatters:
      'Why does **Virtue Epistemology** transform four foundational puzzles of modern philosophy? *(1) The Credit & Performance Turn:* If an archer’s arrow hits the bullseye only because a freak gust of wind blew it back on target, she does not deserve credit for a skillful shot—and **Ernest Sosa (`AAA structure`)** and **John Greco (`success from ability`)** argue knowledge works the exact same way! *(2) Luck, Risk & Testimony:* Can pure cognitive credit survive **Gettier intervening luck, Fake Barn environmental luck (`Duncan Pritchard 2016`)**, or passive **testimonial knowledge (`Jennifer Lackey’s 2009 Chicago Visitor & Creationist Teacher`)**? *(3) The Value Problem (`Meno`):* Why is knowledge worth more than an equally reliable true belief (`Linda Zagzebski’s 2000 Espresso Machine Swamping Argument`)—and does **epistemic responsibility (`Berit Brogaard 2023`)** compel externalists to care about truth-motivation? *(4) Agency, Understanding & Social Epistemology:* Can virtue theory move beyond hyper-individualism (**Jarczewski & Riggs 2025**), ground character traits in **reasons (`Sylvan 2020`)**, and explain **reflective agency (`Baehr 2015`)** and **intelligibility (`Kvanvig 2020`)**?',
    unitArc:
      '**Unit 1 (*Ability and Knowledge*)** launches **Virtue Reliabilism** with **John Greco (`2012`)** (*success because of ability*), **Georgi Gardiner’s (`2018`)** critique of *explanatory salience*, and **Ernest Sosa’s (`2012`)** *AAA* normativity (*Accuracy, Adroitness, Aptness; Animal vs. Reflective Knowledge & Meta-Aptness*). **Unit 2 (*Luck, Risk, and Testimony*)** pressure-tests ability accounts against **Duncan Pritchard (`2016`)** (*epistemic luck vs. modal epistemic risk; intervening vs. environmental luck*) and **Jennifer Lackey (`2009`)** (*Chicago Visitor & Creationist Teacher defeating strong credit conditions in testimony*). **Unit 3 (*Responsibilist Approach to Virtue Epistemology*)** pivots to **Linda Zagzebski’s (`2000`)** *Value / Swamping Problem* and character-based *Virtue Responsibilism*, followed by **Berit Brogaard (`2023`)** on *epistemic responsibility* under externalist scrutiny. **Unit 4 (*Alternative Approaches to Virtue Epistemology*)** charts contemporary horizons via **Jason Baehr (`2015`)** (*character virtues & epistemic agency*), **Jonathan L. Kvanvig (`2020`)** (*two internalisms & the intelligibility problem*), **D. Jarczewski & W. D. Riggs (`2025`)** (*socializing virtue epistemology against three individualisms*), and **Kurt Sylvan (`2020`)** (*responsibilism within reason*).',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Reliabilist & Responsibilist Foundations',
        competency:
          'Define **success from cognitive ability (`Greco`)**, reconstruct **Sosa’s AAA structure (`Accuracy, Adroitness, Aptness`)**, distinguish **epistemic luck vs. epistemic risk (`Pritchard`)**, and explain **Zagzebski’s Espresso Swamping Problem**.',
        diagnosticCheck:
          'Using **Sosa’s Archer analogy**, what separates an *accurate* and *adroit* shot that is still **not apt** from a genuinely **apt** shot?',
      },
      {
        tier: 'Intermediate',
        focus: 'Salience, Animal vs. Reflective Knowledge, Testimony & Character Motivation',
        competency:
          'Distinguish **Animal Knowledge (`apt belief`)** from **Reflective Knowledge (`apt belief aptly noted / meta-aptness`)** (`Sosa 2012`); evaluate **Gardiner’s (`2018`)** critique of Greco’s explanatory salience; reconstruct **Lackey’s (`2009`) Chicago Visitor & Creationist Teacher**; contrast **faculty virtues** with **Zagzebski’s (`2000`) motivated character virtues**.',
        diagnosticCheck:
          'Why does **Morris (`Chicago Visitor`)** intuitively *know* where the Sears Tower is even though almost all cognitive credit for the true answer seems to belong to the stranger (`passerby`) rather than Morris?',
      },
      {
        tier: 'Advanced',
        focus: 'Modal Risk, Externalist Responsibility, Agency & Intelligibility',
        competency:
          'Contrast **modal closeness** vs. **probabilistic frequency** in **Pritchard’s (`2016`) Epistemic Risk**; evaluate **Brogaard’s (`2023`)** claim that reliabilists cannot avoid **epistemic responsibility** and truth-motivation; integrate **Baehr (`2015`)** on agency, **Sylvan (`2020`)** on reason-responsiveness, and **Kvanvig (`2020`)** on accessibilism vs. mentalism.',
        diagnosticCheck:
          'Why does **Pritchard (`2016`)** insist that an event with very low statistical probability can still be **high-risk** modally (`and vice versa`)?',
      },
      {
        tier: 'Expert',
        focus: 'Socializing Virtue Theory & Subtle Textual Traps',
        competency:
          'Analyze **Jarczewski & Riggs’s (`2025`) three-fold taxonomy of individualism (`Subject, Trait/Faculty, Value Individualism`)**, **epistemic outsourcing**, and **other-regarding virtues**; distinguish **Kvanvig’s Intelligibility Problem** from generic anti-externalism; keep **intervening luck** (`Gettier`) sharply distinct from **environmental luck** (`Fake Barns`) in credit and safety debates.',
        diagnosticCheck:
          'How do **Jarczewski & Riggs (`2025`)** distinguish *epistemic outsourcing* (`Trait/Faculty Individualism` tension) from the value of *other-regarding intellectual virtues* (`Value Individualism` tension)?',
      },
    ],
  },

  unitsContent: [
    // =========================================================================
    // UNIT 1: ABILITY AND KNOWLEDGE
    // =========================================================================
    {
      unitNumber: 1,
      unitTitle: 'Ability and Knowledge',
      whatThisUnitCovers:
        'Establishes the **Virtue Reliabilist** framework grounding knowledge in cognitive ability and performance normativity through **John Greco (`2012`)** (*“The Nature of Knowledge”*, pp. 97–115), **Georgi Gardiner (`2018`)** (*“Virtue Epistemology and Explanatory Salience”*, pp. 296–308), and **Ernest Sosa (`2012`)** (*Selections from “A Virtue Epistemology: Apt Belief and Reflective Knowledge”, Vol. 1*, pp. 73–96 & *“Knowing Full Well: The Normativity of Beliefs as Performances”*, pp. 171–184).',
      simpleIntro:
        'Suppose you look at a working clock and rightly believe it is 3:00 PM—but what if the clock had actually stopped twelve hours earlier at 3:00 AM? You hold a true belief with good evidence, yet something feels fake about calling it knowledge. This unit introduces the core idea of ’ability-based’ virtue epistemology. Thinkers like Ernest Sosa and John Greco compare beliefs to performances like archery: a belief counts as real knowledge only when its accuracy comes from your own skill—it is accurate because it is well-aimed, not because luck stepped in.',
      simpleIntroHi:
        'मान लीजिए आप दीवार पर टंगी घड़ी देखकर सही-सही मान लेते हैं कि दोपहर के 3 बजे हैं—लेकिन असल में वह घड़ी बारह घंटे पहले सुबह 3 बजे ही बंद हो चुकी थी! आपके पास सच्चा विश्वास और ठीक वजह दोनों थे, फिर भी इसे ज्ञान (**knowledge**) कहना अजीब लगता है। यह unit **ability-based virtue epistemology** की शुरुआत करती है। **John Greco** और **Ernest Sosa** ज्ञान को तीरंदाज़ी या खेल के प्रदर्शन से जोड़ते हैं: आपका सही होना सिर्फ तुक्का नहीं होना चाहिए, बल्कि आपकी अपनी काबिलियत (**skill/competence**) की वजह से होना चाहिए।',
      readingGuides: [
        {
          citation: 'Greco (2012); Gardiner (2018); Sosa (2012, two selections)',
          simpleTakeaway:
            'Greco says you deserve credit for knowing something only when your own mental skill best explains why you got it right. Sosa uses archery’s AAA rule: a belief should be Accurate (true), Adroit (skillful), and Apt (true because of your skill)—distinguishing quick ’animal’ knowing from reflective knowing. Gardiner asks why ’credit’ sometimes feels tricky to pin down.',
          deepInsight:
            'Greco’s explanatory-salience credit view grounds knowledge in cognitive ability, facing Gardiner’s challenge over whether causal salience is metaphysical or contextually pragmatic. Sosa articulates his AAA performance-normativity framework, separating aptness (animal knowledge) from meta-aptness—knowing full well through second-order reflection on the reliability of one’s cognitive competence.',
          simpleTakeawayHi:
            '**Greco (2012)** कहते हैं कि आपको ज्ञान का श्रेय तभी मिलता है जब आपका सही जवाब आपकी अपनी दिमागी काबिलियत की सबसे बड़ी देन हो। **Sosa (2012)** तीरंदाज़ी का **AAA** नियम देते हैं: विश्वास **Accurate** (सही), **Adroit** (हुनरमंद), और **Apt** (हुनर की वजह से सही) होना चाहिए—और वे सहज **animal knowledge** को सोच-विचार वाले **reflective knowledge** से अलग करते हैं। वहीं **Gardiner (2018)** पूछती हैं कि ’किस कारण को सबसे मुख्य माना जाए’, यह तय करना इतना आसान नहीं।',
          deepInsightHi:
            '**Greco** के **explanatory-salience credit view** में ज्ञान को **cognitive ability** से मिलने वाली सफलता माना गया है, जिस पर **Gardiner** यह सवाल उठाती हैं कि क्या **explanatory salience** वास्तविक है या केवल बातचीत के संदर्भ (**pragmatic**) पर निर्भर। दूसरी ओर **Sosa** अपना **AAA performance-normativity** ढांचा देते हैं, जो पहले स्तर की **aptness (animal knowledge)** और दूसरे स्तर की **meta-aptness (knowing full well)** के बीच साफ अंतर करता है।',
        },
      ],
      concepts: [
        {
          id: 'u1_c1',
          name: 'John Greco (2012): Knowledge as Success from Cognitive Ability & Credit Attribution',
          tier: 'Basic',
          simpleBasicsHi:
            'एक अनुभवी बास्केटबॉल खिलाड़ी का साफ थ्री-पॉइंटर और किसी अनाड़ी का आंख बंद करके फेंका गया शॉट जो अचानक हवा से रिंग में चला जाए—दोनों में बॉल अंदर गई (**true belief**), पर श्रेय (**credit**) सिर्फ पहले खिलाड़ी को मिलता है! **John Greco (2012)** यही **Virtue Reliabilism** का सिद्धांत रखते हैं: ज्ञान का मतलब है आपकी अपनी स्थिर दिमागी काबिलियत (**cognitive ability**, जैसे आंख, याददाश्त या तर्क) की वजह से सच तक पहुंचना।',
          simpleDeepHi:
            '**Greco (2012, pp. 97–115)** इस ’because of’ को **causal-explanatory salience** से जोड़ते हैं: व्यक्ति S को p का ज्ञान तभी है जब S का सच पर पहुंचना मुख्य रूप से S की **reliable cognitive disposition** से समझाया जा सके—न कि किसी बाहरी संयोग से। यही कारण है कि **Gettier** जैसी घटनाओं में जहां किस्मत सच का असली कारण बन जाती है, वहां कर्ता को **intellectual credit** नहीं मिलता और वह ज्ञान नहीं गिना जाता।',
          layer1_whatIsIt:
            'In *“The Nature of Knowledge”* (`2012, pp. 97–115`), **John Greco** defends a flagship **Virtue Reliabilist** thesis: **knowledge is a kind of success from ability**. Specifically, a subject *S* knows proposition *p* if and only if *S*’s believing the truth (`epistemic success`) occurs **because of** *S*’s exercise of stable cognitive abilities (`perception, memory, deduction`)—making *S* genuinely **creditable** for getting things right.',
          layer2_whyItMattersAndAnalogy:
            'Think of a veteran basketball player shooting a clean three-pointer versus a clumsy novice throwing the ball blindly over her head while a sudden stadium draft carries it through the hoop! Both balls go in (`true belief`), and even a reliable shooter can get hijacked mid-air by a freak gust (`Gettier double luck`). Only when the shot goes in **because of the shooter’s skill** do we award athletic credit. Greco solves the Gettier puzzle with that exact distinction: Gettier victims hold true and competently formed beliefs, **yet their reaching truth is explained by luck rather than their cognitive ability**.',
          layer3_deepMechanism:
            'Trace **Greco’s (`2012`) three-step explanatory mechanism**:\n**(1) Cognitive Ability as Reliable Disposition:** An intellectual ability is a stable, seated disposition to reach truth reliably across relevant normal conditions (`relative to environment E`).\n**(2) The Causal-Explanatory “Because” Relation (`Explanatory Salience`):** Saying *S* believes truly **because of** ability *A* means *S*’s cognitive ability figures as a **salient, central part of the causal explanation** of why *S* ended up holding a true belief rather than error.\n**(3) Knowledge as Intellectual Credit:** Just as moral and athletic achievements merit credit when success manifests agency, epistemic **credit** (`knowledge`) attaches iff cognitive ability explains the true belief rather than freak coincidence (`blocking Gettier traps`) or pure external rescue.',
          layer4_dialecticalObjections:
            'Two sharp *pūrvapakṣa* objections press Greco immediately: *(a)* **Fake Barn Environmental Luck (`Pritchard / Unit 2`)**—when Henry spots the sole real barn among 99 facades, his visual ability causally explains his belief cleanly (`no intervening demon or wind!`), yet he intuitively lacks knowledge! *(b)* **Testimonial Knowledge (`Lackey 2009 / Unit 2`)**—if you ask a stranger for directions, the stranger’s competence explains your true belief far more than your modest ability to listen, seemingly stealing credit! Greco replies via **contextual/pragmatic explanatory salience** (`saying environment or hearer ability shifts salience`)—provoking **Gardiner’s (`2018`)** critique right next.',
          layer5_expertFrontierAndTrap:
            '**Exam Trap Shield (`“Reliably Formed” ≠ “Because of Ability”`):** Do NOT collapse Greco into generic **Process Reliabilism**! In standard Gettier cases, the belief *is* formed by a reliable process AND is true—yet fails Greco’s condition because the **explanatory nexus** (`“because of”`) connecting ability to truth is broken by intervening luck!',
          primarySource: 'John Greco (2012), “The Nature of Knowledge”, in Virtue Epistemology: Contemporary Readings, pp. 97–115',
          recallAnchor: '**Greco (2012):** Knowledge = **Success (`true belief`) *because of* Cognitive Ability** (`explanatory salience + intellectual credit`).',
        },
        {
          id: 'u1_c2',
          name: 'Georgi Gardiner (2018): Explanatory Salience & Pragmatic vs. Metaphysical Challenges',
          tier: 'Intermediate',
          simpleBasicsHi:
            'सोचिए बरसात में किसी चौराहे पर कार दुर्घटना हो जाए। आप पूछें ’हादसा क्यों हुआ?’, तो इंजीनियर कहेगा ’गीली सड़क की वजह से’, मैकेनिक कहेगा ’खराब ब्रेक की वजह से’, और ट्रैफिक पुलिस कहेगी ’तेज़ रफ्तार की वजह से’! **Georgi Gardiner (2018)** **Greco** के सिद्धांत की इसी कमज़ोरी को पकड़ती हैं: जब ’मुख्य कारण’ (**explanatory salience**) इस बात से बदलता है कि सवाल कौन और क्यों पूछ रहा है, तो क्या ज्ञान की परिभाषा ऐसी डगमगाती चीज़ पर टिक सकती है?',
          simpleDeepHi:
            '**Gardiner (2018, pp. 296–308)** **Greco** के सामने दोहरा संकट खड़ा करती हैं: कारणों में से किसी एक को **salient** चुनना अक्सर व्यावहारिक और बातचीत के संदर्भ (**pragmatic, interest-relative**) पर निर्भर होता है, जबकि ज्ञान स्थिर होना चाहिए। अगर **Greco** संदर्भ बदलते ही ज्ञान को बदलने दें तो **epistemic invariance** टूटती है; और अगर वे इसे सख्त बनाएं, तो **Fake Barn** या **Testimony** जैसे मामलों में जहां माहौल या बोलने वाला असली काम करता है, उनका सिद्धांत अटक जाता है।',
          layer1_whatIsIt:
            'In *“Virtue Epistemology and Explanatory Salience”* (`2018, pp. 296–308`), **Georgi Gardiner** scrutinizes the crucial linchpin of **Greco’s (`2012`)** definition: **explanatory salience** (`what counts as the “salient” causal explanation of a true belief`). Gardiner exposes a deep tension between **pragmatic, context-relative conversational salience** and the **objective, metaphysical nature of knowledge**.',
          layer2_whyItMattersAndAnalogy:
            'Imagine a car crash at a rainy intersection. Asked *“Why did the crash happen?”*, a civil engineer cites the **slick asphalt**, a mechanic cites **worn brake pads**, and a traffic cop cites **speeding**! Notice how causal “salience” shifts dramatically depending on **who is asking, their practical interests, and what contrasts feel surprising**! Gardiner asks Greco a devastating question: *If “S’s ability explains S’s true belief” depends on shifting conversational interests and pragmatic salience, doesn’t knowledge itself become oddly unstable, interest-relative, or hostage to arbitrary storytelling?!*',
          layer3_deepMechanism:
            'Map **Gardiner’s (`2018, pp. 296–308`) three diagnostic pressures on Greco’s Explanatory Salience**:\n**(1) Pragmatic Relativity vs. Epistemic Invariance:** Causal explanations notoriously pick out *abnormal* or *interest-relevant* factors (`e.g., striking a match vs. ambient oxygen`). If knowledge tracks explanatory salience, **mere changes in audience interests** could make an agent’s cognitive ability cease to be “salient” without changing anything epistemic!\n**(2) The Environmental Luck Dilemma (`Fake Barns`):** Why should barn facades in the neighboring field alter whether Henry’s eyes are the *salient* explanation of his seeing *this* real barn? If facades lower ability’s salience, critics ask *why*; if they don’t, Greco predicts Henry knows!\n**(3) The Testimony & Background-Condition Tension:** In everyday testimony (`Lackey`), the **speaker’s competence** is overwhelmingly more salient than the **hearer’s minimal gullibility-check**—forcing Greco to artificially inflate hearer-ability salience simply to rescue testimonial knowledge.',
          layer4_dialecticalObjections:
            'Defenders of Greco (**Greco 2012; Sosa 2012**) answer that epistemic explanatory salience isn’t purely whimsical conversational pragmatics—it tracks **normative, stable epistemic interests** (`evaluating reliable informants across a community of inquiry`) or **manifestation of competence** (`Sosa’s metaphysical disposition-manifestation rather than mere causal salience`). Yet Gardiner (`2018`) counters that once Greco leans on *purely metaphysical manifestation* instead of *pragmatic salience*, he surrenders his most flexible tool against Fake Barns and Testimony!',
          layer5_expertFrontierAndTrap:
            '**Primary-Text Precision (`Gardiner 2018`):** Never describe Gardiner as merely complaining that Greco is “vague.” Pinpoint her exact structural dilemma: **Pragmatic explanatory salience is interest-relative and unstable for defining knowledge; yet non-pragmatic causal parity cannot keep environmental luck (`Fake Barns`) out or testimonial credit in!**',
          primarySource: 'Georgi Gardiner (2018), “Virtue Epistemology and Explanatory Salience”, in The Routledge Handbook of Virtue Epistemology, pp. 296–308',
          recallAnchor: '**Gardiner (2018):** Causal **Explanatory Salience** is **pragmatic/interest-relative**—creating a dilemma for Greco between unstable pragmatism and failing Fake Barns / Testimony.',
        },
        {
          id: 'u1_c3',
          name: 'Ernest Sosa (2012): AAA Performance Normativity, Animal vs. Reflective Knowledge & Meta-Aptness',
          tier: 'Advanced',
          simpleBasicsHi:
            '**Ernest Sosa (2012)** हमारे सोचने की तुलना तीरंदाज़ के निशाने से करते हैं और **AAA** के तीन नियम देते हैं: **Accuracy** (तीर निशाने पर लगा यानी बात सच है), **Adroitness** (निशाना हुनर से चलाया गया), और **Aptness** (तीर हुनर की *वजह* से ही निशाने पर लगा, हवा के तुक्के से नहीं)। जब आपकी नज़र बिना सोचे सही पकड़ लेती है तो वह **Animal Knowledge** है, और जब आप ऊपर से जांचते हैं कि ’क्या अभी रोशनी और हालात ठीक हैं?’, तो वह **Reflective Knowledge** बनता है।',
          simpleDeepHi:
            '**Sosa** हर **cognitive competence** को **SSS** में बांटते हैं: **Seat** (अंदरूनी दिमागी क्षमता), **Shape** (जगा हुआ और होश में होना), और **Situation** (साफ रोशनी और बिना धोखे का माहौल)। बिना गहराई से सोचे **apt belief** से **Animal Knowledge** मिलता है, जबकि जब कर्ता दूसरी मंज़िल पर यह भी भांप ले कि परिस्थिति भरोसेमंद है (**meta-aptness**), तो वह **Knowing Full Well** यानी **Reflective Knowledge** हासिल करता है।',
          layer1_whatIsIt:
            'Across *A Virtue Epistemology* (`Vol. 1 selections, pp. 73–96`) and *“Knowing Full Well”* (`2012, pp. 171–184`), **Ernest Sosa** analyzes belief as a **cognitive performance** governed by the **AAA structure**: **Accuracy** (`truth`), **Adroitness** (`competence`), and **Aptness** (`accurate *because* adroit`). Sosa then bifurcates knowledge into **Animal Knowledge** (`apt belief`) and **Reflective Knowledge** (`apt belief aptly noted`—requiring second-order **meta-aptness** to know *full well*).',
          layer2_whyItMattersAndAnalogy:
            'Picture Sosa’s immortal **Archer** shooting at a target:\n- **Accuracy:** Does the arrow hit the bullseye? (`True belief`)\n- **Adroitness:** Did the archer shoot with genuine skill? (`Manifesting cognitive competence`)\n- **Aptness:** Did the arrow hit the bullseye **because of** that skill (`not because a freak side-wind blew a wild shot back—and not because an invisible trickster merely declined to push a button`)?\nNow add **Reflective Knowledge (`Meta-Aptness`)**: suppose an experienced hunter decides **whether to take the shot at all** in treacherous crosswinds! A novice who shoots blindly in erratic winds and luckily succeeds may pull off a first-order apt shot, yet lacks **meta-aptness** (`knowing full well`): she failed to competently gauge that the **circumstances (`S-S-S`: Seat, Shape, Situation)** were safe for shooting!',
          layer3_deepMechanism:
            'Master **Sosa’s (`2012`) complete architecture**:\n**(1) Competence (`SSS` Structure):** Every cognitive competence breaks into **Seat** (`inner neuro-cognitive skill`), **Shape** (`awake, sober, unimpaired`), and **Situation** (`normal lighting, non-deceptive environment`).\n**(2) Animal Knowledge (`Apt Belief`):** First-order epistemic performance hitting truth **because of** competence (`available even to unreflective perceivers or infants`).\n**(3) Reflective Knowledge & Meta-Aptness (*Knowing Full Well*, pp. 171–184):** Reflective knowledge isn’t merely holding a second-order belief that you are reliable! It demands **aptly taking one’s first-order performance to be apt** (`meta-aptness`): the subject’s endorsement of her belief manifests a second-order competence tracking **adequate conditions (`Shape + Situation`)**, giving epistemic **perspective** that resists Cartesian skepticism (`defeating dreaming/deception worries without circularity`).',
          layer4_dialecticalObjections:
            'Critics (**Duncan Pritchard, Jennifer Lackey, Jason Baehr**) raise two sharp challenges: *(a)* **Safety vs. Aptness (`Fake Barns`)**: Sosa concedes Henry *does* possess **Animal Knowledge** in Fake Barn County (`his first-order perceptual shot hit the real barn apt-ly!`), claiming Henry lacks only **Reflective Knowledge / Meta-Aptness** (`because Henry cannot competently tell his Situation isn’t rigged with facades`)—yet many epistemologists insist Henry lacks knowledge *simpliciter*! *(b)* **Intellectualism / Character Deficit (`Baehr 2015, Unit 4`)**: Does Sosa’s sub-personal “competence monitoring” capture rich agential **character virtues** like intellectual courage, or reduce reflection to mechanical risk-detection?',
          layer5_expertFrontierAndTrap:
            '**Critical Sosa Nuance (`“Knowing Full Well”`):** NEVER define **Reflective Knowledge** in Sosa (2012) as simply *“apt belief + any true second-order belief that p is apt.”* A lucky or poorly grounded meta-belief fails! **Knowing full well requires *meta-aptness*: the first-order belief’s aptness is itself *aptly* noted (`aptness all the way up`)!**',
          primarySource: 'Ernest Sosa (2012), A Virtue Epistemology Vol. 1 (pp. 73–96) & “Knowing Full Well” (pp. 171–184)',
          recallAnchor: '**Sosa (2012):** **AAA** (`Accuracy + Adroitness + Aptness`); **Animal Knowledge** (`apt belief`) vs. **Reflective Knowledge / Knowing Full Well** (`meta-aptness: aptly assessing Situation & aptness`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u1_a1',
          title: 'John Greco’s Success-from-Ability Credit Account of Knowledge',
          proponent: 'John Greco (2012)',
          sourceWork: '“The Nature of Knowledge”, in Virtue Epistemology: Contemporary Readings, pp. 97–115',
          premises: [
            'P1 (Normative Achievement Model): Knowledge is a species of cognitive achievement, and genuine achievements require that success (`truth`) be properly attributable to the agent’s own abilities (`meriting intellectual credit`).',
            'P2 (Explanatory Salience Condition): S’s true belief that p is attributable to S’s ability iff S’s exercise of reliable cognitive ability figures centrally in the causal explanation (`explanatory salience`) of why S holds a true belief.',
            'P3 (Gettier Diagnosis): In Gettier cases (`e.g., stopped clock, hidden sheep`), S’s cognitive ability does NOT saliently explain why S hits the truth—freak luck does (`breaking the “because of” link`).',
          ],
          bridgeRule:
            'Since knowledge requires cognitive credit grounded in ability-explaining-truth (`P1 + P2`), true beliefs explained primarily by luck fail knowledge (`P3`), while genuine ability-driven truths qualify.',
          conclusion:
            'Therefore, S knows p iff S believes the truth because S’s belief is produced by S’s intellectual ability (`knowledge as creditable success from ability`).',
          classicObjection:
            '**Georgi Gardiner (`2018`) & Jennifer Lackey (`2009`)**: Causal “explanatory salience” is pragmatic and audience-relative (`Gardiner`), failing to cleanly rule out **Fake Barn environmental luck** or handle **testimonial knowledge (`Chicago Visitor`)** where the speaker—not the hearer—deserves salient credit.',
          counterReply:
            'Greco replies that epistemic evaluation fixes stable, non-arbitrary normative standards for salience (`relevant to communities of information-sharers`), and in testimony the hearer’s reliable **reception/monitoring ability** remains an indispensable explanatory contributor.',
          simpleSummaryHi:
            'John Greco कहते हैं कि ज्ञान एक बौद्धिक उपलब्धि (cognitive achievement) है, जिसमें सच्चा विश्वास संयोग से नहीं बल्कि खुद जानने वाले की क्षमता के मुख्य कारण (**explanatory salience**) से बनता है। इसी वजह से Gettier मामलों में (जैसे रुकी हुई घड़ी देखकर सही समय बताना) व्यक्ति के पास क्षमता और सच दोनों होने पर भी ज्ञान नहीं होता, क्योंकि सच क्षमता के कारण नहीं मिला। जब Georgi Gardiner और Jennifer Lackey कहती हैं कि "explanatory salience" सुनने वाले के हिसाब से बदलती है, तो Greco जवाब देते हैं कि जानकारी बांटने वाले समुदायों के पास इसके लिए स्थिर मानक होते हैं।',
        },
        {
          id: 'u1_a2',
          title: 'Ernest Sosa’s AAA Performance Argument for Animal & Reflective Knowledge',
          proponent: 'Ernest Sosa (2012)',
          sourceWork: 'A Virtue Epistemology Vol. 1 (pp. 73–96) & “Knowing Full Well” (pp. 171–184)',
          premises: [
            'P1 (Belief as Performance): Every belief is an intentional or functional cognitive performance aiming at truth (`Accuracy`), assessable for skill (`Adroitness`) and success-through-skill (`Aptness`).',
            'P2 (Sufficiency of Aptness for Animal Knowledge): When a belief is accurate because it manifests competence (`SSS: Seat, Shape, Situation`) rather than lucky accident, it achieves **Animal Knowledge** (`apt belief`).',
            'P3 (Meta-Aptness for Knowing Full Well): Full human epistemic flourishing—**Reflective Knowledge**—requires not merely apt first-order belief, nor mere lucky second-order endorsement, but **meta-aptness**: competently assessing that one’s Situation is suitable so the first-order aptness is itself *aptly* noted.',
          ],
          bridgeRule:
            'Combining first-order performance normativity (`P1 + P2`) with second-order epistemic perspective (`P3`) yields a unified two-tier account resolving Gettier cases (`inapt`) and Cartesian doubts (`meta-aptness`).',
          conclusion:
            'Therefore, Animal Knowledge is **apt belief**, whereas Reflective Knowledge (*knowing full well*) is **apt belief aptly noted (`meta-aptness`)**.',
          classicObjection:
            '**Environmental Luck Critique (`Pritchard`)**: In Fake Barn County, Sosa admits Henry’s first-order visual shot hits the real barn *aptly* (`granting Animal Knowledge!`), whereas standard epistemology judges Henry lacks knowledge outright due to high nearby error risk.',
          counterReply:
            'Sosa bites the bullet strategically: distinguishing **Animal** from **Reflective** knowledge captures *both* intuitions cleanly—Henry possesses genuine first-order perceptual aptness (`Animal`) while lacking second-order Situation-competence (`Reflective / knowing full well`).',
          simpleSummaryHi:
            'Ernest Sosa हर विश्वास को एक performance मानते हैं जिसे **AAA** (Accuracy = सच, Adroitness = कौशल, Aptness = कौशल *के कारण* सच) से परखा जाता है। जब कोई विश्वास पहले स्तर पर अपनी **SSS** (Seat, Shape, Situation) क्षमता से सच होता है, तो वह **Animal Knowledge** (apt belief) है; लेकिन पूर्ण मानवीय ज्ञान यानी **Reflective Knowledge** (*knowing full well*) के लिए दूसरे स्तर की **meta-aptness** (अपनी स्थिति और क्षमता का सही आकलन) जरूरी है। Fake Barn County में Henry को Animal Knowledge तो मिलती है, लेकिन meta-aptness न होने से Reflective Knowledge नहीं मिलती।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Success from Ability (`Credit Theory`)',
          tradition: 'Virtue Reliabilism (John Greco 2012)',
          literalMeaning: 'Truth achieved through one’s own cognitive skill.',
          technicalMeaning: 'The thesis that S knows p iff S’s believing the truth is explained saliently by S’s reliable cognitive abilities, thereby earning S epistemic credit.',
          simpleMeaningHi:
            '**Success from Ability (Credit Theory)** (Greco) वह सिद्धांत है कि S को p का ज्ञान तभी है जब S का सच विश्वास मुख्य रूप से S की अपनी बौद्धिक क्षमता के कारण बना हो, जिससे S को उसका श्रेय (credit) मिले।',
          contrastTerm: 'Pure Process Reliabilism / Lucky True Belief',
          sourceAnchor: 'John Greco (2012), pp. 97–115',
        },
        {
          term: 'Explanatory Salience',
          tradition: 'Virtue Epistemology & Causation (Greco 2012; Gardiner 2018)',
          literalMeaning: 'Prominence of a factor inside an explanation.',
          technicalMeaning: 'The causal-explanatory condition determining whether cognitive ability (`rather than luck or another agent`) counts as the decisive explanation of a true belief—challenged by Gardiner as overly pragmatic.',
          simpleMeaningHi:
            '**Explanatory Salience** वह कारणात्मक शर्त है जो तय करती है कि किसी सच विश्वास की मुख्य वजह संयोग या दूसरा व्यक्ति नहीं, बल्कि खुद व्यक्ति की अपनी क्षमता है (जिसे Gardiner संदर्भ-सापेक्ष मानती हैं)।',
          contrastTerm: 'Bare Causal Sufficiency',
          sourceAnchor: 'Georgi Gardiner (2018), pp. 296–308',
        },
        {
          term: 'AAA Structure (`Accuracy, Adroitness, Aptness`)',
          tradition: 'Performance-Normative Epistemology (Ernest Sosa 2012)',
          literalMeaning: 'Three standards evaluating any goal-directed performance.',
          technicalMeaning: 'Framework evaluating belief by truth (`Accuracy`), competence manifestation (`Adroitness`), and truth *because of* competence (`Aptness`).',
          simpleMeaningHi:
            'Sosa का **AAA Structure** हर विश्वास को तीन पैमानों पर परखता है: **Accuracy** (सही होना), **Adroitness** (कौशल दिखाना), और **Aptness** (कौशल *के कारण* सही होना)।',
          contrastTerm: 'Justified True Belief (JTB)',
          sourceAnchor: 'Ernest Sosa (2012), pp. 73–96',
        },
        {
          term: 'Meta-Aptness (`Reflective Knowledge / Knowing Full Well`)',
          tradition: 'Bi-level Virtue Epistemology (Ernest Sosa 2012)',
          literalMeaning: 'Skillful second-order tracking of one’s own first-order skill.',
          technicalMeaning: 'The higher-order competence of assessing whether one’s cognitive Seat, Shape, and Situation permit apt belief, distinguishing Reflective Knowledge from unreflective Animal Knowledge.',
          simpleMeaningHi:
            '**Meta-Aptness** दूसरे स्तर की वह कुशलता है जिससे व्यक्ति यह भांप लेता है कि उसकी अपनी क्षमता (Seat, Shape, Situation) इस समय सच पकड़ने के लायक है या नहीं—यही **Reflective Knowledge** (*knowing full well*) बनाती है।',
          contrastTerm: 'Animal Knowledge (`First-Order Apt Belief`)',
          sourceAnchor: 'Ernest Sosa (2012), pp. 171–184',
        },
      ],
    },

    // =========================================================================
    // UNIT 2: LUCK, RISK, AND TESTIMONY
    // =========================================================================
    {
      unitNumber: 2,
      unitTitle: 'Luck, Risk, and Testimony',
      whatThisUnitCovers:
        'Examines the structural limits of pure ability-based epistemology through **Duncan Pritchard (`2016`)** (*“Epistemic Risk”*, *Journal of Philosophy* 113(11): 550–571 — distinguishing epistemic luck from modal epistemic risk, and intervening vs. environmental luck) and **Jennifer Lackey (`2009`)** (*“Knowledge and Credit”*, *Philosophical Studies* 142(1): 27–42 — Chicago Visitor & Creationist Teacher testimonial challenges).',
      simpleIntro:
        'Think of two everyday cases. First, you drive past a countryside full of fake painted barns, happening to glance at the one real barn and thinking, ’That’s a barn.’ Second, a stranger in a new city gives you accurate directions to the train station. In the first case, skill got you right—yet you almost got fooled! In the second, you relied on a stranger’s honesty more than your own eyesight. This unit probes how skill theories handle epistemic luck, real-world risk, and testimony—where getting the truth seems to belong more to the speaker than to the listener.',
      simpleIntroHi:
        'दो रोज़मर्रा के हालात सोचिए। पहला, आप नकली कागज़ी बखारों (fake barns) से भरे गांव में गुज़रते हुए संयोग से एकमात्र असली बखार को देखकर कहते हैं, ’वह बखार है।’ दूसरा, नए शहर में कोई अनजान राहगीर आपको रेलवे स्टेशन का बिल्कुल सही रास्ता बता देता है। पहले में आपकी आंखों ने सही काम किया पर धोखा बहुत करीब था; दूसरे में सच्चाई तक पहुंचने का सारा काम दूसरे इंसान ने किया। यह unit दिखाती है कि **luck**, **epistemic risk**, और **testimony** कैसे काबिलियत पर आधारित सिद्धांतों की कड़ी परीक्षा लेते हैं।',
      readingGuides: [
        {
          citation: 'Pritchard (2016); Lackey (2009)',
          simpleTakeaway:
            'Pritchard separates lucky flukes from dangerous risks: even if a belief is true right now, high risk of error—like walking near a cliff edge—can ruin knowledge. Lackey asks about trusting a stranger’s directions: since the speaker did almost all the work, credit-based theories struggle to explain why the listener still genuinely knows the way.',
          deepInsight:
            'Pritchard refines anti-luck virtue epistemology by distinguishing modal closeness (luck) from probabilistic epistemic risk, contrasting intervening and environmental Gettier luck. Lackey’s Chicago-visitor testimony puzzle targets Greco-style credit attribution, arguing that testimonial knowledge requires neither primary credit going to the hearer nor strict reduction to personal cognitive ability.',
          simpleTakeawayHi:
            '**Pritchard (2016)** एक संयोग वाले तुक्के (**luck**) और पास मंडराते खतरे (**risk**) में फर्क करते हैं: भले ही आपका विश्वास अभी सही हो, अगर गलती होने का खतरा बिल्कुल बगल में खड़ा है—जैसे खाई के किनारे चलना—तो वह ज्ञान नहीं बनता। **Lackey (2009)** अनजान व्यक्ति से रास्ता पूछने का उदाहरण लेकर दिखाती हैं कि जब जानकारी बोलने वाले की मेहनत से मिलती है, तो सुनने वाले को सारा श्रेय देने वाले सिद्धांत जवाब दे जाते हैं।',
          deepInsightHi:
            '**Pritchard** अपने **anti-luck virtue epistemology** को और पैना करते हुए **modal closeness** (आसपास के संभावित संसार) को महज़ गणितीय **probability** से अलग करते हैं, और **intervening** बनाम **environmental Gettier luck** को स्पष्ट करते हैं। वहीं **Lackey** का **Chicago Visitor (Morris)** और **Creationist Teacher (Stella)** वाला प्रयोग **Greco-style credit attribution** पर सीधा वार करता है कि गवाही से मिला ज्ञान सुनने वाले के मुख्य श्रेय का मोहताज नहीं।',
        },
      ],
      concepts: [
        {
          id: 'u2_c1',
          name: 'Duncan Pritchard (2016): Epistemic Luck vs. Epistemic Risk (Modal Closeness vs. Probability)',
          tier: 'Basic',
          simpleBasicsHi:
            'दो स्थितियों की तुलना कीजिए: (1) एक इलेक्ट्रॉनिक बंदूक से Russian Roulette खेलना, जिसमें गोली चलने का चांस आंकड़ों में दस लाख में एक है, पर उसका ट्रिगर बाल भर की दूरी पर अटका है; (2) एक करोड़ में एक जीतने वाला लॉटरी टिकट खरीदना। पहले में खतरा (**risk**) भयानक लगता है क्योंकि अनहोनी की दुनिया बिल्कुल पास है! **Duncan Pritchard (2016)** यही बताते हैं कि **epistemic risk** सिर्फ प्रतिशत की गिनती (**probability**) नहीं, बल्कि यह है कि गलती की संभावना कितनी पास (**modal closeness**) बैठी है।',
          simpleDeepHi:
            '**Pritchard** (*Epistemic Risk*, 2016, pp. 550–571) दिखाते हैं कि अगर आप सिर्फ **probability** को पैमाना मानें, तो लॉटरी टिकट के हारने का पूरा यकीन होने पर भी आपको ज्ञान मिल जाना चाहिए। इसके बजाय **modal account of risk** कहता है कि जोखिम तब ज़्यादा होता है जब हमारे जैसे ही किसी करीबी संभावित संसार (**nearby possible world**) में गलत विश्वास बन जाए—इसी से **Anti-Risk** और **Anti-Luck Safety** की शर्त आपस में जुड़ती हैं।',
          layer1_whatIsIt:
            'In *“Epistemic Risk”* (`Journal of Philosophy 2016, pp. 550–571`), **Duncan Pritchard** argues that contemporary epistemology has leaned heavily on **anti-luck conditions (`Safety`)** while neglecting the closely allied—yet conceptually richer—notion of **epistemic risk**. Crucially, Pritchard proves that epistemic risk is fundamentally **modal (`how close error worlds lie`) rather than purely probabilistic (`statistical odds`)**.',
          layer2_whyItMattersAndAnalogy:
            'Compare two scenarios: *(1) Russian Roulette with a 1-in-1,000,000 electronic gun (`tiny statistical probability, yet if the trigger mechanism sits a hair-width from firing across nearby worlds, risk feels real!`)* versus *(2) Buying a lottery ticket with 1-in-10,000,000 odds of winning (`why don’t you “know” your ticket lost before the draw, even though 99.99999% odds favor losing?`)*. In **Lottery cases**, the probabilistic odds of winning are tiny, **yet a world where those exact six balls drop is modally right next door (`one tiny tweak of the tumbler`)!** Probability misleads; **modal closeness** captures why epistemic risk remains fatal to knowledge even when probability looks sky-high!',
          layer3_deepMechanism:
            'Master **Pritchard’s (`2016, pp. 550–571`) modal account of Epistemic Risk**:\n**(1) Probability vs. Modal Account of Risk:** The standard *probabilistic account* equates risk solely with statistical likelihood of a bad outcome (`false belief`). Pritchard demonstrates counterexamples running both ways (`low-probability yet modally close error = high epistemic risk`, as in **Lotteries** and **Fake Barns**; vs. `modally distant contingencies`).\n**(2) Defining Epistemic Risk Modally:** An epistemic event (`believing falsely`) poses **high epistemic risk** iff there exists a **close possible world** where, using the same basis/method, the subject believes falsely (`mirroring the modal Anti-Risk / Safety condition`).\n**(3) Luck vs. Risk Divergence:** **Luck** typically evaluates *actual* chancy successes or failures (`e.g., an event actually happened that could easily have failed`); **Epistemic Risk**, by contrast, diagnoses **vulnerability to error (`possible falsity in nearby worlds`)** even before deciding whether an actual success was “lucky” (`connecting risk directly to normative epistemic safety and cognitive responsibility`).',
          layer4_dialecticalObjections:
            'Probabilists (`Bayesian epistemologists`) object that “modal closeness” lacks crisp mathematical metric, whereas objective chance/credence provides rigorous decision-theoretic precision—and ask how modal risk handles **necessary truths (`2+2=4` guessed blindly by coin flip)**! Pritchard responds that **basis-indexed safety/risk** (`asking whether *forming the belief via that coin-flip basis* easily yields falsehood across close worlds`) handles necessary truths cleanly and matches our anti-lottery and Fake Barn intuitions far better than bare probability.',
          layer5_expertFrontierAndTrap:
            '**Exam Distinction (`Anti-Luck vs. Anti-Risk`):** Never say Pritchard (2016) *rejects* modal safety in favor of statistical probability! His core thesis is the exact opposite: **Probability fails to capture epistemic risk; epistemic risk must itself be analyzed modally (`closeness of error worlds`), deepening and unifying the Anti-Luck intuition!**',
          primarySource: 'Duncan Pritchard (2016), “Epistemic Risk”, Journal of Philosophy 113(11): 550–571',
          recallAnchor: '**Pritchard (2016):** **Epistemic Risk ≠ Bare Probability** (`Lottery paradox!`); risk tracks **modal closeness of error worlds** (`unifying Anti-Risk and Anti-Luck Safety`).',
        },
        {
          id: 'u2_c2',
          name: 'Intervening vs. Environmental Luck & Anti-Luck Virtue Epistemology',
          tier: 'Intermediate',
          simpleBasicsHi:
            'एक तीरंदाज़ दो तरह से संयोग का शिकार हो सकता है। पहला (**Intervening Luck**): निशाना चूक रहा था, पर एक चमत्कारी हवा ने तीर मोड़कर निशाने पर लगा दिया—यहां काबिलियत ने काम नहीं किया। दूसरा (**Environmental Luck**): आपने बिल्कुल सटीक निशाना लगाया और लग भी गया, पर बगल वाले सारे निशाने जादुई रूप से हिल रहे थे (**Fake Barn County**)। **Pritchard** कहते हैं कि दूसरी स्थिति में आपका हुनर सही काम करता है, फिर भी माहौल के भारी खतरे की वजह से ज्ञान नहीं बन पाता।',
          simpleDeepHi:
            '**Pritchard** दिखाते हैं कि **Greco** और **Sosa** का शुद्ध **Virtue Reliabilism** **Intervening Luck (Gettier)** को तो पकड़ लेता है क्योंकि वहां **ability** से **truth** की कड़ी टूटती है, लेकिन **Environmental Luck** में फंस जाता है। नकली बखारों के बीच असली बखार देखने वाले हेनरी की आंख तो बिल्कुल ठीक चली (उसमें **aptness** थी), पर आसपास गलती बेहद करीब थी (**unsafe**)—इसलिए ज्ञान के लिए काबिलियत के साथ एक **anti-luck/safety** शर्त भी चाहिए।',
          layer1_whatIsIt:
            'Pritchard draws a landmark divide between two species of knowledge-destroying epistemic luck (`& risk`): **Intervening Epistemic Luck** (`classic Gettier cases where something *intervenes* between ability and truth`) and **Environmental Epistemic Luck** (`Fake Barn cases where nothing disrupts the perception itself, yet a treacherous environment places error right next door`).',
          layer2_whyItMattersAndAnalogy:
            'Compare two archers (`building directly on Sosa & Greco from Unit 1!`): *(1) Intervening Luck:* Your aim is terrible (`or a wild gust blows your arrow off course`), and a second miracle gust blows it back onto the bullseye—**your skill never actually drove the hit!** *(2) Environmental Luck:* You are an Olympic marksman shooting in perfect dead-calm air and you nail the genuine target dead-center—**except unbeknownst to you, 99 targets around it are hidden holograms that force-field away arrows!** Nothing interfered with *this* arrow, **yet you could trivially have hit a hologram instead (`unsafe / high epistemic risk`)!**',
          layer3_deepMechanism:
            'Trace **why Environmental Luck breaks Pure Virtue Reliabilism (`Greco / Sosa`)**:\n**(1) Pure / Robust Virtue Epistemology Fails on Environmental Luck:** In Fake Barn County (`Goldman/Ginet`), Henry looks at the sole genuine barn in ideal daylight. **Nothing intervenes** between his keen eyesight and the barn (`his belief is accurate because adroit, and his vision causally explains it!`). Thus pure ability/aptness predicts Henry **knows**—clashing sharply with the standard intuition that Henry **lacks knowledge**!\n**(2) Pritchard’s Diagnosis:** Environmental luck leaves **aptness/credit** intact yet violates the **Anti-Luck / Anti-Risk Safety Condition** (`in very close worlds where Henry glances one yard left, he believes “that’s a barn” falsely!`).\n**(3) Anti-Luck Virtue Epistemology (`ALVE`):** Pritchard concludes knowledge needs **both** independent pillars: **Cognitive Ability** (`handling bare non-lucky truths / explanatory grounding`) **+** **Modal Anti-Risk / Safety** (`eliminating both intervening and environmental luck`).',
          layer4_dialecticalObjections:
            'Strong Virtue Reliabilists fight back: **Ernest Sosa (`2012`)** replies that Fake Barn Henry *does* have **Animal Knowledge** (`apt belief`) and lacks only **Reflective Knowledge** (`meta-aptness`), while **John Greco (`2012`)** tries to expand “ability relative to environment” so Henry lacks reliable ability *in Fake Barn County*! Pritchard answers that Greco’s *environment-narrowing* risks ad hoc gerrymandering (`how wide is the “environment”—this barn, this county, this state?`), whereas **modal closeness** captures Fake Barn risk cleanly.',
          layer5_expertFrontierAndTrap:
            '**Precision Check:** Always match the case to the luck type cleanly:\n- **Stopped Clock / Sheep-in-Field (`Gettier`)** = **Intervening Luck** (`blocks BOTH Aptness/Credit AND Safety`).\n- **Fake Barn County** = **Environmental Luck** (`leaves first-order Aptness intact, yet destroys Safety / creates High Epistemic Risk!`).',
          primarySource: 'Duncan Pritchard (2016), “Epistemic Risk”, Journal of Philosophy 113(11): 550–571',
          recallAnchor: '**Intervening Luck (`Gettier`)** disrupts ability-to-truth; **Environmental Luck (`Fake Barns`)** preserves first-order ability yet leaves **high modal epistemic risk (`unsafe`)**.',
        },
        {
          id: 'u2_c3',
          name: 'Jennifer Lackey (2009): Knowledge, Credit & The Problem of Testimony',
          tier: 'Advanced',
          simpleBasicsHi:
            'आप शिकागो स्टेशन से बाहर निकलते हैं और पहले दिखने वाले राहगीर से **Sears Tower** का रास्ता पूछते हैं; वह सचमुच जानकार निकलती है और आपको सही पता मिल जाता है। क्या इस जानकारी का सबसे बड़ा श्रेय (**credit**) आपकी अपनी दिमागी काबिलियत को मिलना चाहिए? बिल्कुल नहीं—सारा काम तो रास्ता बताने वाली ने किया! **Jennifer Lackey (2009)** इसी **Chicago Visitor** उदाहरण से **credit thesis** को चुनौती देती हैं।',
          simpleDeepHi:
            '**Lackey** (2009, pp. 27–42) दो मशहूर उदाहरणों से वार करती हैं: **Chicago Visitor (Morris)** साबित करता है कि **testimonial knowledge** के लिए सुनने वाले को मुख्य **hearer-credit** मिलना जरूरी नहीं। और **Creationist Teacher (Stella)**—जो खुद evolution पर भरोसा न करते हुए भी विज्ञान की भरोसेमंद किताब से बच्चों को सही पढ़ाती है—दिखाती है कि गवाही में ज्ञान वक्ता के अपने विश्वास से नहीं, बल्कि उसके भरोसेमंद **statement** से भी आगे बढ़ सकता है।',
          layer1_whatIsIt:
            'In *“Knowledge and Credit”* (`Philosophical Studies 2009, pp. 27–42`), **Jennifer Lackey** delivers a devastating blow to **Virtue Reliabilism’s Credit Thesis (`Greco, Sosa, Zagzebski`)** using two iconic testimonial thought experiments: the **Chicago Visitor** (`Morris`) and the **Creationist Teacher** (`Stella`). Lackey proves one can **acquire testimonial knowledge even when primary epistemic credit belongs to the speaker, not the believer (`Chicago Visitor`)**, AND **transmit knowledge even without personally believing or earning credit for the truth (`Creationist Teacher`)**.',
          layer2_whyItMattersAndAnalogy:
            'Suppose you step off the train in Chicago and ask the **first random passerby** (`who happens to be a lifelong, deeply reliable local`) for directions to the **Sears Tower** (`Chicago Visitor`). You believe her and clearly **come to know** where the Sears Tower is! Now pause and ask: **Who deserves the intellectual credit for your true belief?** Almost *100% of the epistemic work* was done by the knowledgeable stranger (`you merely trusted the first person you saw, or exercised trivial comprehension!`)! If Greco requires your true belief to be **primarily creditable to your own cognitive ability**, then **nobody could ever know anything by ordinary trusting testimony**!',
          layer3_deepMechanism:
            'Examine **Lackey’s (`2009, pp. 27–42`) dual refutation of the Credit View**:\n**(1) Chicago Visitor (`Morris`) — Refuting Sufficiency of Hearer-Credit:** Morris asks the first passerby at the train station for directions to Sears Tower. The passerby is genuinely reliable (`not a liar`), and Morris exercises minimal basic testimonial receptivity (`no insane gullibility, no defeaters`), gaining **knowledge**. Yet attributing **primary credit** to *Morris’s* ability distorts explanatory reality (`the passerby deserves the credit!`); hence **Creditable-to-S (`Strong Credit`)** is **NOT necessary** for knowledge!\n**(2) Creationist Teacher (`Stella`) — Challenging Belief-Dependent Virtue Transmission:** Stella is a devout creationist biology teacher who personally **rejects** evolution, yet dutifully studies rigorous science textbooks and teaches evolutionary theory accurately to her students. Her students clearly gain **knowledge** of evolution via Stella’s reliable testimony—even though Stella herself neither believes nor manifests truth-apt belief in evolution!\n**(3) Lackey’s Positive Alternative (`Statement-Based Testimony`):** Testimonial knowledge transmits via the reliability of the **speaker’s statement (`not the speaker’s personal belief or the hearer’s solo credit`)**, forcing virtue epistemologists to soften strong individualism (`weakening Greco’s “because of S’s ability” or socializing virtue theory — directly setting up Jarczewski & Riggs 2025 in Unit 4!`).',
          layer4_dialecticalObjections:
            '**Greco (`2012`)** & **Sosa (`2012`)** push back hard: *(a)* **Sosa** distinguishes *partial* credit from *sole* credit (`just as a soccer striker gets partial credit even when a teammate gave a brilliant pass—Morris’s testimonial filter manifests real cognitive competence in screening out obvious lunatics!`); *(b)* **Greco** appeals to **joint agency / social division of epistemic labor** (`Morris participates in a reliable speaker-hearer joint system`). **Lackey (`2009`)** replies sharply: weakening “creditable to S” until *any* non-stupid passive listener counts as “earning credit” trivializes the Credit Theory so badly it can no longer explain **why** knowledge has the special **value** virtue epistemologists boasted about!',
          layer5_expertFrontierAndTrap:
            '**Exam Trap Shield (`Chicago Visitor vs. Creationist Teacher`):** Keep Lackey’s two 2009 targets crystal clear! **Chicago Visitor (`Morris`)** targets **hearer-credit necessity** (`Morris knows without deserving primary credit`). **Creationist Teacher (`Stella`)** targets the **speaker-belief / speaker-virtue transmission assumption** (`students learn knowledge from a speaker who doesn’t even believe p!`).',
          primarySource: 'Jennifer Lackey (2009), “Knowledge and Credit”, Philosophical Studies 142(1): 27–42',
          recallAnchor: '**Lackey (2009):** **Chicago Visitor (`Morris`)** defeats strong *hearer-credit* necessity; **Creationist Teacher (`Stella`)** shows testimony transmits knowledge via reliable *statements* without speaker belief.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u2_a1',
          title: 'Duncan Pritchard’s Modal Anti-Risk Argument Against Probabilistic Risk',
          proponent: 'Duncan Pritchard (2016)',
          sourceWork: '“Epistemic Risk”, Journal of Philosophy 113(11): 550–571',
          premises: [
            'P1 (Failure of Probabilistic Equivalence): Two events can carry drastically different statistical probabilities of falsity (`e.g., 1-in-10,000,000 lottery ticket vs. rigged coin`) while sharing identical epistemic vulnerability, or share low statistical probability while differing sharply in epistemic risk.',
            'P2 (Modal Closeness Criterion): An agent’s belief is subject to high **epistemic risk** iff there is a **modally close possible world** in which the agent forms a false belief via the same basis/method (`Safety violation`).',
            'P3 (Intervening vs. Environmental Unification): Modal risk cleanly captures **both** intervening Gettier luck (`nearby world where stopped clock gives wrong time`) **and** environmental Fake Barn luck (`nearby world where Henry looks at an adjacent facade`).',
          ],
          bridgeRule:
            'Because probabilistic metrics misfire on Lotteries and environmental luck (`P1`), while modal closeness tracks epistemic vulnerability uniformly (`P2 + P3`), epistemic risk must be defined modally rather than probabilistically.',
          conclusion:
            'Therefore, **epistemic risk is a modal (`world-closeness`) phenomenon**, requiring virtue epistemology to incorporate an explicit modal **Anti-Risk / Safety condition** alongside cognitive ability.',
          classicObjection:
            '**Bayesian Probabilists & Pure Virtue Reliabilists**: Modal “closeness of worlds” seems intuitively unquantifiable compared to Bayesian probability, and Greco claims explanatory salience already excludes environmental luck without a separate modal safety condition.',
          counterReply:
            'Pritchard replies that modal closeness tracks standard counterfactual similarity metrics robustly (`explaining Lotteries where probability fails`), and pure explanatory salience struggles with Fake Barns without covertly smuggling modal safety into “normal environment.”',
          simpleSummaryHi:
            'Duncan Pritchard का तर्क है कि **epistemic risk** को केवल सांख्यिकीय संभावना (probability) से नहीं नापा जा सकता, क्योंकि 1 करोड़ में से 1 जीतने वाली लॉटरी में हारने की संभावना 99.99999% होने पर भी जीत की दुनिया बहुत पास (modally close) होती है। इसलिए जोखिम और सुरक्षा एक **modal (world-closeness)** मामला है, जो Gettier की intervening luck और Fake Barns की environmental luck दोनों को साफ पकड़ता है। Probabilists के इस डर पर कि modal closeness को नापना मुश्किल है, Pritchard कहते हैं कि यह counterfactual similarity से साफ दिखती है और लॉटरी जैसी पहेलियों को सुलझाती है।',
        },
        {
          id: 'u2_a2',
          title: 'Jennifer Lackey’s Chicago Visitor Argument Against the Credit View of Knowledge',
          proponent: 'Jennifer Lackey (2009)',
          sourceWork: '“Knowledge and Credit”, Philosophical Studies 142(1): 27–42',
          premises: [
            'P1 (Credit Requirement of Virtue Reliabilism): On strong credit theories (`Greco, Sosa, Zagzebski`), S knows p only if S’s true belief is primarily creditable to S’s own cognitive abilities (`S’s ability saliently explains the success`).',
            'P2 (The Chicago Visitor Case): Morris arrives at a Chicago station and asks the first passerby (`a reliable local`) for directions to the Sears Tower, immediately coming to **know** where the Sears Tower is.',
            'P3 (Asymmetry of Credit): Almost all substantive cognitive labor explaining Morris’s true belief belongs to the **testifying passerby**, not to Morris’s minimal passive reception (`listening without defeaters`).',
          ],
          bridgeRule:
            'Since Morris genuinely acquires testimonial knowledge (`P2`) despite lacking primary cognitive credit (`P3`), the Credit View’s necessity claim (`P1`) produces a false negative across ordinary testimonial knowledge.',
          conclusion:
            'Therefore, **being primarily creditable to the believer’s own cognitive abilities is NOT a necessary condition for knowledge** (`requiring revision or socialized epistemic credit`).',
          classicObjection:
            '**Partial-Credit / Joint-Agency Reply (`Greco 2012; Sosa 2012`)**: Morris exercises real cognitive competence in selecting a sane-looking informant and monitoring for falsehoods (`earning partial/joint credit just like a football receiver catching a great pass!`).',
          counterReply:
            'Lackey retorts with a dilemma: **strong credit** (`primary explanation`) falsely denies Morris knowledge; **weak credit** (`any tiny passive listener contribution suffices`) collapses into triviality and fails to explain why knowledge holds superior value (`undermining Unit 3’s Value Problem advantage!`).',
          simpleSummaryHi:
            'मजबूत Credit Theories (Greco, Sosa) कहती हैं कि ज्ञान के लिए सच का मुख्य श्रेय जानने वाले की अपनी क्षमता को मिलना चाहिए। लेकिन Jennifer Lackey के **Chicago Visitor (Morris)** मामले में Morris ट्रेन से उतरकर एक अनजान राहगीर से रास्ता पूछता है और सही जानकारी (ज्ञान) पाता है, जबकि लगभग सारी बौद्धिक मेहनत उस राहगीर की थी, Morris की नहीं। अगर Greco और Sosa कहें कि राहगीर को चुनने में Morris की भी थोड़ी क्षमता थी, तो Lackey दोराहे (dilemma) में फंसाती हैं: मजबूत श्रेय मानने पर Morris को ज्ञान नहीं मिलेगा, और मामूली सा श्रेय मानने पर ज्ञान की कीमत ही खत्म हो जाएगी।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Epistemic Risk (`Modal Account`)',
          tradition: 'Anti-Risk Virtue Epistemology (Duncan Pritchard 2016)',
          literalMeaning: 'Exposure to the danger of believing falsely.',
          technicalMeaning: 'A modal measure of how *close* a possible world is in which an agent forms a false belief on the same basis (`distinct from bare statistical probability`).',
          simpleMeaningHi:
            'Pritchard का **Modal Epistemic Risk** सांख्यिकीय संभावना से अलग यह देखता है कि वह संभावित दुनिया कितनी *करीब* है जहां उसी तरीके से हमारा विश्वास गलत साबित हो जाए।',
          contrastTerm: 'Probabilistic Epistemic Risk',
          sourceAnchor: 'Duncan Pritchard (2016), pp. 550–571',
        },
        {
          term: 'Intervening vs. Environmental Luck',
          tradition: 'Post-Gettier Modal Epistemology (Duncan Pritchard 2016)',
          literalMeaning: 'Disruptive coincidence inside a process vs. hostile surroundings around an intact process.',
          technicalMeaning: 'Intervening luck (`Gettier`) breaks the link between ability and truth; Environmental luck (`Fake Barns`) leaves perception intact yet places false-belief worlds right next door.',
          simpleMeaningHi:
            '**Intervening Luck** (Gettier) क्षमता और सच के बीच के रिश्ते को तोड़ती है, जबकि **Environmental Luck** (Fake Barns) में दृष्टि ठीक काम करती है पर गलत विश्वास वाली दुनिया ठीक बगल में खड़ी होती है।',
          contrastTerm: 'Benign / Evidential Luck',
          sourceAnchor: 'Duncan Pritchard (2016), pp. 550–571',
        },
        {
          term: 'Chicago Visitor Case (`Morris`)',
          tradition: 'Social & Testimonial Epistemology (Jennifer Lackey 2009)',
          literalMeaning: 'A tourist asking a stranger for directions.',
          technicalMeaning: 'Thought experiment demonstrating testimonial knowledge without primary hearer-credit, refuting strong individualist credit requirements.',
          simpleMeaningHi:
            '**Chicago Visitor Case (Morris)** (Lackey 2009) वह उदाहरण है जहां एक यात्री अनजान राहगीर से पूछकर ज्ञान पाता है, जो साबित करता है कि ज्ञान के लिए श्रोता को मुख्य श्रेय मिलना जरूरी नहीं।',
          contrastTerm: 'Self-Reliant Perceptual Achievement',
          sourceAnchor: 'Jennifer Lackey (2009), pp. 27–42',
        },
        {
          term: 'Creationist Teacher Case (`Stella`)',
          tradition: 'Testimonial Transmission Critique (Jennifer Lackey 2009)',
          literalMeaning: 'A teacher reliably instructing material she privately disbelieves.',
          technicalMeaning: 'Case proving a speaker can transmit testimonial knowledge via reliable *statements* (`Statement View`) even without personal belief or cognitive aptness in p.',
          simpleMeaningHi:
            '**Creationist Teacher Case (Stella)** (Lackey 2009) दिखाता है कि एक शिक्षिका जिस विकासवाद पर खुद विश्वास नहीं करती, वह भी सही बयानों के जरिए छात्रों को उसका ज्ञान दे सकती है।',
          contrastTerm: 'Belief-Dependent Transmission View',
          sourceAnchor: 'Jennifer Lackey (2009), pp. 27–42',
        },
      ],
    },

    // =========================================================================
    // UNIT 3: RESPONSIBILIST APPROACH TO VIRTUE EPISTEMOLOGY
    // =========================================================================
    {
      unitNumber: 3,
      unitTitle: 'Responsibilist Approach to Virtue Epistemology',
      whatThisUnitCovers:
        'Pivots from sub-personal cognitive faculties (`Reliabilism`) to **character-based intellectual virtues and agent accountability (`Responsibilism`)** through **Linda Zagzebski (`2000`)** (*“From Reliabilism to Virtue Epistemology”*, pp. 141–151 — *Meno*/Swamping Value Problem & Truth-Motivated Character Virtues) and **Berit Brogaard (`2023`)** (*“Virtue Epistemology and Epistemic Responsibility”*, pp. 213–246 — arguing externalist virtue accounts cannot dispense with motivational responsibility).',
      simpleIntro:
        'Is being a good knower just like having sharp eyesight or fast memory—an automatic talent—or is it more like being courageous, fair-minded, and patient? Suppose two detectives have equally sharp eyes, yet one cares deeply about truth while the other rushes to blame the easiest suspect. This unit explores ’virtue responsibilism,’ led by Linda Zagzebski. Inspired by Aristotle’s ethics, responsibilists put moral-style intellectual virtues—like curiosity, humility, and perseverance—at the center of knowledge, asking why true knowledge feels so much more valuable than a lucky guess.',
      simpleIntroHi:
        'क्या एक अच्छा जानकार होने का मतलब सिर्फ तेज़ आंखें या अच्छी याददाश्त होना है—कोई जन्मजात मशीन की तरह—या इसमें हिम्मत, ईमानदारी, धैर्य और खुले दिमाग जैसे गुण भी शामिल हैं? मान लीजिए दो जासूसों की नज़र एक जैसी तेज़ है, पर एक सच जानने की तड़प रखता है और दूसरा जल्दबाज़ी में सबसे कमज़ोर संदिग्ध को दोषी ठहरा देता है। यह unit **Linda Zagzebski** के **Virtue Responsibilism** पर केंद्रित है, जो **Aristotle** के चरित्र-गुणों को ज्ञान के केंद्र में लाता है और पूछता है कि ज्ञान किसी लकी गेस से ज़्यादा कीमती क्यों है।',
      readingGuides: [
        {
          citation: 'Zagzebski (2000); Brogaard (2023)',
          simpleTakeaway:
            'Zagzebski asks an ancient puzzle from Plato’s Meno: why is knowing the road worth more than merely guessing right—just as a great cup of coffee beats the exact same liquid poured by a lucky machine? She answers that knowledge requires genuine love of truth plus reliable skill. Brogaard tests how responsible effort interacts with external reliability.',
          deepInsight:
            'Zagzebski formulates the ’swamping problem’ against pure process reliabilism—showing external reliability adds no extra value once truth is already achieved—and constructs character-based virtue responsibilism uniting truth-motivation with reliable success. Brogaard bridges internalist epistemic responsibility with externalist knowledge constraints, evaluating hybrid virtue requirements.',
          simpleTakeawayHi:
            '**Zagzebski (2000)** प्लेटो के *Meno* का पुराना सवाल उठाती हैं: सही रास्ता जानने की कीमत बस सही तुक्का लग जाने से ज़्यादा क्यों होती है—जैसे बढ़िया मशीन से बनी शानदार कॉफी और संयोग से वैसे ही स्वाद वाली कॉफी? वे जवाब देती हैं कि ज्ञान में सच से सच्चा लगाव और भरोसेमंद हुनर दोनों जुड़ते हैं। **Brogaard (2023)** जांचती हैं कि हमारी अंदरूनी ज़िम्मेदारी और बाहरी भरोसेमंद नतीजे साथ कैसे चलते हैं।',
          deepInsightHi:
            '**Zagzebski** ने शुद्ध **process reliabilism** के खिलाफ **swamping problem** खड़ा किया—दिखाया कि एक बार सच मिल जाए तो अकेली **instrumental reliability** उसमें कोई अतिरिक्त मूल्य नहीं जोड़ती—और **truth-motivation** व **reliable success** को मिलाकर चरित्र-आधारित **virtue responsibilism** रचा। **Brogaard** **internalist epistemic responsibility** और **externalist** शर्तों के बीच पुल बनाते हुए बताती हैं कि जिम्मेदार जांच के बिना बाहरी काबिलियत अधूरी है।',
        },
      ],
      concepts: [
        {
          id: 'u3_c1',
          name: 'Linda Zagzebski (2000): The Meno / Swamping Value Problem Against Pure Reliabilism',
          tier: 'Basic',
          simpleBasicsHi:
            'मान लीजिए एक कैफे के काउंटर पर एस्प्रेसो कॉफी के दो कप रखे हैं—स्वाद, खुशबू और गरमाहट दोनों में बिल्कुल एक जैसे! कप A एक बेहतरीन भरोसेमंद इटैलियन मशीन से निकला है, और कप B एक टूटी-फूटी मशीन से सिर्फ इत्तेफाक से बढ़िया बन गया। एक बार शानदार कॉफी हाथ में आ जाए, तो कोई भी दोनों कप की बराबर कीमत देगा! **Linda Zagzebski (2000)** इसी **Swamping Argument** से कहती हैं कि अगर भरोसेमंद प्रक्रिया की कीमत सिर्फ सच दिलाने तक है, तो वह यह नहीं समझा सकती कि ज्ञान, महज़ **true belief** से ज़्यादा कीमती क्यों है (**Plato’s Meno Value Problem**)।',
          simpleDeepHi:
            '**Zagzebski** (2000, pp. 141–151) के **Swamping Argument** का तार्किक ढांचा साफ है: (1) ज्ञान, महज़ सच्चे विश्वास से अधिक मूल्यवान है; (2) शुद्ध **reliabilism** में किसी प्रक्रिया की विश्वसनीयता की कीमत सिर्फ **instrumental** होती है (अच्छी कॉफी जैसी); (3) इसलिए जब सच रूपी अंतिम फल मिल जाता है, तो प्रक्रिया का मूल्य उस फल के मूल्य में डूब (**swamp**) जाता है—जिसका हल सिर्फ कर्ता की अपनी गुणकारी प्रेरणा और कोशिश से ही हो सकता है।',
          layer1_whatIsIt:
            'In *“From Reliabilism to Virtue Epistemology”* (`2000, pp. 141–151`), **Linda Zagzebski** revives **Plato’s *Meno* Value Problem** (*why is knowledge more valuable than mere true belief?*) as a lethal weapon against **Pure Process Reliabilism**. Her **Swamping Argument** proves that if the value of a cognitive process is purely *instrumental* (`valuable only as a means to true belief`), then once a belief is *already true*, being produced by a reliable process adds **zero extra value**!',
          layer2_whyItMattersAndAnalogy:
            'Look at Zagzebski’s unforgettable **Espresso Machine Analogy**! Suppose two identical cups of espresso sit on a café counter—**Cup A** and **Cup B** taste identically delicious, hot, and aromatic. Cup A was brewed by an ultra-reliable €5,000 Italian espresso machine (`99% reliable`), whereas Cup B was brewed by a broken rusty dripper that miraculously produced a great shot once (`1% reliable`). Ask yourself honestly: **Once the delicious coffee is already in your cup, is Cup A worth paying more for than Cup B?** NO! The intrinsic value of the good espresso **swamps** the merely instrumental value of the reliable machine! By parity, **if reliability has value solely because it tends to produce truth, then Reliable True Belief (`Reliabilism`) cannot be more valuable than Mere True Belief!**',
          layer3_deepMechanism:
            'Formalize **Zagzebski’s (`2000, pp. 141–151`) Swamping Argument**:\n**(1) Premise 1 (`Value Assumption of Knowledge`):** Knowledge is genuinely **more valuable** than mere true belief (`Meno` intuition).\n**(2) Premise 2 (`Purely Instrumental Value of Reliability`):** On pure reliabilism (`Goldman`), a belief-forming process’s epistemic value derives entirely from being an *effective means* toward truth (`the external goal`).\n**(3) Premise 3 (`The Swamping Principle`):** Whenever property X (`reliability`) possesses *purely instrumental* value relative to outcome Y (`truth`), the value of `X + Y` never exceeds the value of `Y` alone once Y is achieved.\n**(4) Conclusion:** Therefore, **Pure Reliabilism cannot explain why knowledge (`Reliable True Belief`) is superior to Mere True Belief!** Only when the *state of the agent* contributes **non-instrumental, intrinsic moral-epistemic worth (`virtuous motivation`)** does knowledge gain surplus value over mere true belief!',
          layer4_dialecticalObjections:
            'Reliabilists (`Goldman, Olsson, Sosa, Greco`) mount two classic counter-attacks: *(a)* **Credit / Performance Value (`Sosa, Greco`):** Shooting a bullseye *through skill* has genuine **achievement value** exceeding a lucky bullseye—even without neo-Aristotelian character motivation! *(b)* **Second-Order / Practical Value (`Goldman & Olsson`):** A reliable espresso machine makes you expect *future* great espressos (`conditional probability` of more true beliefs), so reliability isn’t swamped across an inquirer’s life! **Zagzebski** replies that *single-instance knowledge* (`knowing p right now`) is still valued over mere true belief even if you never form another belief—so future reliability misses the *Meno* target!',
          layer5_expertFrontierAndTrap:
            '**Exam Trap Shield (`Swamping ≠ “Reliability Is Worthless”`):** Never write that Zagzebski thinks reliable espresso machines are useless *before* brewing! Her exact point is **post-outcome swamping**: *conditional on already possessing a true belief (`a delicious cup`)*, the purely instrumental value of the reliable source adds **zero additional value** to that individual belief!',
          primarySource: 'Linda Zagzebski (2000), “From Reliabilism to Virtue Epistemology”, in Epistemic Values, pp. 141–151',
          recallAnchor: '**Zagzebski (2000) Swamping Argument:** Purely instrumental **reliability** (`Espresso Machine`) adds zero value once **truth** (`great coffee`) is achieved—leaving **Reliabilism** unable to solve the **Meno Value Problem**.',
        },
        {
          id: 'u3_c2',
          name: 'Zagzebski’s (2000) Character-Based Virtue Responsibilism (Truth-Motivation + Reliable Success)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'किसी की आंखें 20/20 हैं, इसके लिए आप उसे शाबाशी नहीं देते—वह तो जन्म से मिली **faculty** है। लेकिन कोई खोजी पत्रकार धमकियों के बावजूद सच्चाई के लिए डटा रहे और दोनों पक्षों की बात खुले मन से सुने, तो यह **intellectual courage** और **open-mindedness** जैसा अर्जित गुण है! **Zagzebski (2000)** इसी को **Virtue Responsibilism** कहती हैं, जहां ज्ञान का आधार सिर्फ दिमाग के पुर्ज़े नहीं, बल्कि चरित्र के गुण हैं।',
          simpleDeepHi:
            '**Zagzebski** के मॉडल में हर **intellectual virtue** दो हिस्सों से बनती है: (i) **Motivational Component**—हकीकत से जुड़ने और सच जानने की पक्की चाहत (**love of cognitive contact with reality**), और (ii) **Success Component**—उस चाहत के चलते लगातार सही नतीजों तक पहुंचने की विश्वसनीय क्षमता। इस तरह कर्ता की अपनी नेक कोशिश और सफलता मिलकर ज्ञान को सिर्फ किस्मत या मशीनी भरोसे से कहीं अधिक कीमती बनाती हैं।',
          layer1_whatIsIt:
            'Having exposed Pure Reliabilism’s value vacuum, **Linda Zagzebski (`2000`)** champions **Virtue Responsibilism**: modeling intellectual virtues not on sub-personal faculties (`eyesight, memory`), but on acquired **Aristotelian character traits**—such as **intellectual courage, open-mindedness, thoroughness, fairness, and epistemic conscientiousness**. Every intellectual virtue fuses **two essential components**: an internal **motivation (`love of truth / cognitive contact with reality`)** and an external **reliable success component**.',
          layer2_whyItMattersAndAnalogy:
            'Think of the difference between **having 20/20 eyesight (`Faculty`)** and **being an intellectually courageous, fair-minded investigator (`Character Virtue`)**! You don’t earn moral or intellectual praise merely because your retina works well (`you were born with it!`); you *do* earn profound admiration when you resist peer pressure, check counter-evidence honestly, and pursue truth out of **genuine love for reality**! Because **truth-motivated virtuous agency** is **intrinsically admirable** (`not merely an espresso tool`), reaching truth **through an act of intellectual virtue** adds genuine non-swamped value—solving the *Meno* problem cleanly!',
          layer3_deepMechanism:
            'Trace **Zagzebski’s (`2000`) hybrid architecture of Virtue Responsibilism**:\n**(1) Dual Component Structure of Virtue:** An intellectual virtue *V* requires *(i) Motivational Component*: an enduring disposition to desire **cognitive contact with reality** (`seeking truth and avoiding error for its own sake`), AND *(ii) Success Component*: reliable competence in actually achieving that end (`not merely well-meaning incompetence!`).\n**(2) Defining “Acts of Intellectual Virtue” & Knowledge:** An agent performs an **act of intellectual virtue** when she acts *as a person with virtue V would act*, motivated by truth, and actually achieves truth **because of** those virtuous processes/motives.\n**(3) Solving Both Gettier & Value Together:** Because knowledge is **belief arising from an act of intellectual virtue**, Gettier luck fails the “because of” clause, while **admirable truth-motivation** confers intrinsic value above mere true belief!',
          layer4_dialecticalObjections:
            'Virtue Reliabilists (**Sosa, Greco**) hit back sharply with the **“High-Bar / Infants & Perceptual Knowledge” Objection**: *Wait—when I glance at a red coffee mug and immediately know “there’s a mug,” or when a two-year-old knows “Mom is home,” neither of us exercised deep character courage or conscious Aristotelian reflection!* **Zagzebski** replies that *"acting as a virtuously motivated person would act"* doesn’t require grand heroic feats on every perception (`everyday epistemic conscientiousness suffices`), though critics (**Baehr, Brogaard**) continue debating whether perception truly demands character virtues.',
          layer5_expertFrontierAndTrap:
            '**Key Conceptual Separation (`Responsibilism vs. Reliabilism`):**\n- **Virtue Reliabilism (`Sosa, Greco`):** Focuses on innate/trained **cognitive faculties** (`vision, memory, deduction`); low-bar, easily explains animals/infants.\n- **Virtue Responsibilism (`Zagzebski, Code, Montmarquet`):** Focuses on **acquired character traits** (`open-mindedness, courage, humility`) uniting **truth-motivation + reliable success**!',
          primarySource: 'Linda Zagzebski (2000), “From Reliabilism to Virtue Epistemology”, pp. 141–151',
          recallAnchor: '**Zagzebski (2000) Virtue Responsibilism:** Character traits (`courage, open-mindedness`) uniting **Truth-Motivation** (`love of cognitive contact with reality`) + **Reliable Success**.',
        },
        {
          id: 'u3_c3',
          name: 'Berit Brogaard (2023): Epistemic Responsibility & Externalist Constraints',
          tier: 'Advanced',
          simpleBasicsHi:
            'सोचिए एक वैज्ञानिक के दिमाग में कोई एकदम सटीक संकेत देने वाला तंत्र हो, मगर वह खुद बहुत आलसी हो, गलत सबूतों को अनदेखा कर दे और सच के बजाय सिर्फ ग्रांट के पैसों के पीछे भागे—संयोग से उसकी बात आज सच निकल आई। क्या आप इसे बेहतरीन ज्ञान कहेंगे? **Berit Brogaard (2023)** यही सवाल उठाकर कहती हैं कि बाहरी भरोसेमंदी (**externalist reliabilism**) वाले भी **epistemic responsibility** और सच जानने की नीयत को नजरअंदाज नहीं कर सकते।',
          simpleDeepHi:
            '**Brogaard** (2023, pp. 213–246) बताती हैं कि **Greco** और **Sosa** जैसे **externalist virtue reliabilists** ज्ञान को सिर्फ दिमागी सटीकता पर समेटना चाहते हैं, पर जहां कर्ता **defeaters** (विरोधी सबूतों) की लापरवाही से अनदेखी करे या सच के प्रति गैर-जिम्मेदार रहे, वहां ज्ञान की धारणा कमजोर पड़ती है। इसलिए बाहरी विश्वसनीयता के साथ एक हद तक **truth-motivation** और **accountability** जरूरी बनी रहती है।',
          layer1_whatIsIt:
            'In *“Virtue Epistemology and Epistemic Responsibility”* (`in L. R. G. Oliveira ed., Externalism about Knowledge, 2023, pp. 213–246`), **Berit Brogaard** investigates the lingering fault line between **externalist virtue reliabilists (`Greco, Sosa`)** and **virtue responsibilists (`Zagzebski`)**. Brogaard argues powerfully that **reliabilists cannot seal knowledge inside purely causal, non-motivational faculty reliability**: even externalist virtue accounts are forced to recognize **truth-motivational components** and a substantive standard of **epistemic responsibility**!',
          layer2_whyItMattersAndAnalogy:
            'Suppose a scientist happens to hold a rock-solid reliable neurological detector in her brain, yet she conducts research lazily, ignores red flags, and cares zero about truth (`she only wants grant money—truth just happens to align today`). Or consider a listener who swallows wild rumors purely out of partisan malice that accidentally matches reality! **Greco & Sosa** wanted “cognitive ability” to do all the heavy lifting without messy moral-style accountability. **Brogaard (`2023`)** exposes why that purge fails: once you strip away **epistemic responsibility** (`whether the agent ought to have checked further or holds a truth-directed orientation`), causal ability alone collapses back into **Norman the Clairvoyant-style blind luck**!',
          layer3_deepMechanism:
            'Reconstruct **Brogaard’s (`2023, pp. 213–246`) bridge between Externalism and Epistemic Responsibility**:\n**(1) Diagnosing the Reliabilist Purge:** Standard externalist reliabilism (`Greco, Sosa`) attempts to define knowledge via bare cognitive reliability or aptness (`keeping internal access and character motivation optional`).\n**(2) Why Truth-Motivation Creeps Back In:** Brogaard demonstrates that distinguishing genuine **intellectual virtues** from mere mechanical skills or brute causal processes requires an **epistemic motivational orientation toward truth** (`aligning with Zagzebski’s motivational insight without collapsing into pure internalism`).\n**(3) Epistemic Responsibility Beyond Causal Attribution:** Even on externalist grounds, attributing credit (`Greco`) or meta-aptness (`Sosa`) implicitly presupposes **agent-level epistemic responsibility**—managing evidence, respecting defeaters, and avoiding reckless negligence (`showing externalism and responsibilist accountability are complementary constraints rather than warring camps!`).',
          layer4_dialecticalObjections:
            'Hard-line externalists object that demanding *responsible character reflection* for basic perceptual knowledge excludes young children and creates an overly moralized *"doxastic voluntarism"* (`assuming we freely choose our beliefs like actions!`). Brogaard (`2023`) replies carefully: **epistemic responsibility** doesn’t require deliberate voluntary control over single beliefs (`like deciding to believe the sky is green`), nor philosophical sophistication—it tracks **normative sensitivity to defeaters, cognitive care, and truth-directed dispositions** compatible with modest externalism!',
          layer5_expertFrontierAndTrap:
            '**Syllabus Focus (`Brogaard 2023`):** Notice the anthology title (*Externalism about Knowledge*)! Brogaard isn’t writing an old-fashioned pure internalist manifesto—she works **inside the externalism debate** to prove that **reliabilist externalists (`Greco/Sosa`) still need motivational and epistemic-responsibility conditions**!',
          primarySource: 'Berit Brogaard (2023), “Virtue Epistemology and Epistemic Responsibility”, in Externalism about Knowledge, pp. 213–246',
          recallAnchor: '**Brogaard (2023):** Even **externalist virtue reliabilists (`Greco/Sosa`)** cannot eliminate **truth-motivation** and **epistemic responsibility** (`defeater-care & accountability`).',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u3_a1',
          title: 'Linda Zagzebski’s Espresso-Machine Swamping Argument Against Reliabilism',
          proponent: 'Linda Zagzebski (2000)',
          sourceWork: '“From Reliabilism to Virtue Epistemology”, in Epistemic Values, pp. 141–151',
          premises: [
            'P1 (Meno Value Datum): Knowledge possesses strictly greater epistemic value than mere true belief.',
            'P2 (Instrumental Value of Reliability): Under pure process reliabilism, a reliable cognitive mechanism possesses value *solely* as a reliable means for generating true beliefs (`like a reliable espresso machine valued solely for producing good espresso`).',
            'P3 (Swamping Principle): If X’s value derives exclusively from producing Y, then once Y is already present (`true belief / great espresso`), adding X adds zero surplus value to Y (`true belief + reliable origin = value of true belief alone`).',
          ],
          bridgeRule:
            'Since pure reliabilism makes the extra ingredient in knowledge purely instrumental (`P2`), the Swamping Principle (`P3`) prevents reliable true belief from outvaluing mere true belief (`contradicting P1`).',
          conclusion:
            'Therefore, **Pure Reliabilism fails the Meno Value Problem**, necessitating **Virtue Responsibilism** (`where intrinsically admirable truth-motivated character virtues add non-instrumental value to truth`).',
          classicObjection:
            '**Reliabilist & Performance Reply (`Sosa 2012; Greco 2012; Goldman`)**: Skillful performance (`hitting a target because of ability`) carries genuine **achievement value** exceeding accidental hits—you don’t need neo-Aristotelian character motivation to avoid swamping!',
          counterReply:
            'Zagzebski argues that mechanical sub-personal faculty firing (`retina working automatically`) lacks genuine agential merit unless embedded in conscientious, truth-motivated character agency.',
          simpleSummaryHi:
            'Linda Zagzebski **Espresso Machine** के उदाहरण से **Pure Process Reliabilism** पर हमला करती हैं: अगर एक विश्वसनीय मशीन की कीमत सिर्फ बढ़िया कॉफी बनाने का जरिया (instrumental value) है, तो एक बार बढ़िया कॉफी कप में आ जाने के बाद मशीन के विश्वसनीय होने से कॉफी की कीमत नहीं बढ़ती (**Swamping Principle**)। इसी तरह, अगर विश्वसनीयता केवल सच पाने का जरिया है, तो केवल सच की तुलना में ज्ञान ज्यादा कीमती नहीं हो सकता (जो Plato के *Meno* सवाल के खिलाफ है)। Reliabilists के इस जवाब पर कि कौशल खुद कीमती है, Zagzebski कहती हैं कि बिना सचेत **truth-motivation** के मशीनी इंद्रियों में कोई नैतिक-बौद्धिक गुण नहीं होता।',
        },
        {
          id: 'u3_a2',
          title: 'Berit Brogaard’s Externalist-Constraint Argument for Epistemic Responsibility',
          proponent: 'Berit Brogaard (2023)',
          sourceWork: '“Virtue Epistemology and Epistemic Responsibility”, in Externalism about Knowledge, pp. 213–246',
          premises: [
            'P1 (Reliabilist Minimalism): Virtue reliabilists (`Greco, Sosa`) attempt to explain knowledge solely via causal ability attribution (`credit`) or sub-personal performance aptness (`AAA`), bypassing character motivation.',
            'P2 (Normative Gap in Mere Causal Reliability): An agent can possess reliable faculties or accidentally conform to external reliability while displaying gross cognitive negligence, indifference to truth, or ignored defeaters (`failing genuine intellectual virtue`).',
            'P3 (Presupposition of Accountability): Assigning epistemic credit (`Greco`) or meta-aptness (`Sosa`) implicitly requires a normative standard of **epistemic responsibility** and truth-directed motivation.',
          ],
          bridgeRule:
            'Because pure causal/faculty attribution leaves a normative gap (`P2`) that even reliabilist credit/meta-aptness silently relies upon (`P3`), minimalist reliabilism (`P1`) is incomplete.',
          conclusion:
            'Therefore, **virtue epistemology—even within an externalist framework—requires both truth-motivational components and substantive epistemic responsibility**.',
          classicObjection:
            '**Doxastic Involuntarism & Low-Bar Perception**: Since we cannot choose beliefs at will (`like raising an arm`), holding perceivers “epistemically responsible” risks over-intellectualizing basic animal or infant knowledge.',
          counterReply:
            'Brogaard notes that epistemic responsibility tracks normative **responsiveness to evidence, defeaters, and cognitive care**, rather than voluntary belief-choice or explicit philosophical reflection.',
          simpleSummaryHi:
            'Berit Brogaard (2023) दिखाती हैं कि Greco और Sosa जैसे **externalist virtue reliabilists** केवल क्षमता या मशीनी विश्वसनीयता से ज्ञान को नहीं समझा सकते, क्योंकि एक व्यक्ति विश्वसनीय इंद्रियों के बावजूद लापरवाह या सच के प्रति उदासीन हो सकता है। दरअसल किसी को epistemic credit या meta-aptness देने के पीछे पहले से ही **epistemic responsibility** का मानक छिपा होता है। इस आपत्ति पर कि हम इच्छा से विश्वास नहीं चुन सकते (doxastic involuntarism), Brogaard कहती हैं कि जिम्मेदारी का मतलब इच्छा से विश्वास चुनना नहीं, बल्कि सबूतों और defeaters के प्रति सचेत और संवेदनशील रहना है।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Swamping Problem (`Meno Value Problem`)',
          tradition: 'Virtue Responsibilism (Linda Zagzebski 2000)',
          literalMeaning: 'Outcome value drowning out the instrumental value of its source.',
          technicalMeaning: 'Argument showing that if reliability’s value is merely instrumental to truth, Reliable True Belief cannot be more valuable than Mere True Belief—refuting Pure Reliabilism.',
          simpleMeaningHi:
            '**Swamping Problem** (*Meno* Value Problem) बताती है कि अगर विश्वसनीयता की कीमत सिर्फ सच पाने के साधन जैसी है, तो सच मिल जाने के बाद विश्वसनीय सच्चा विश्वास केवल सच्चे विश्वास से ज्यादा कीमती नहीं रहता।',
          contrastTerm: 'Intrinsic / Achievement Value',
          sourceAnchor: 'Linda Zagzebski (2000), pp. 141–151',
        },
        {
          term: 'Virtue Responsibilism',
          tradition: 'Character-Based Virtue Epistemology (Linda Zagzebski 2000)',
          literalMeaning: 'Epistemology built on responsible intellectual character traits.',
          technicalMeaning: 'Approach modeling epistemic virtues on acquired Aristotelian character dispositions (`courage, open-mindedness, conscientiousness`) combining internal truth-motivation with reliable success.',
          simpleMeaningHi:
            '**Virtue Responsibilism** (Zagzebski) बौद्धिक गुणों को आंखों की रोशनी जैसी क्षमता नहीं, बल्कि अरिस्टोटल के चरित्र-गुणों (जैसे खुला दिमाग, बौद्धिक साहस, सच की लगन) की तरह देखती है।',
          contrastTerm: 'Virtue Reliabilism (`Faculty Virtues`)',
          sourceAnchor: 'Linda Zagzebski (2000), pp. 141–151',
        },
        {
          term: 'Cognitive Contact with Reality (`Truth-Motivation`)',
          tradition: 'Zagzebskian Motivational Epistemology',
          literalMeaning: 'Caring deeply about grasping things as they truly are.',
          technicalMeaning: 'The defining internal motivational component of intellectual virtue—desiring truth and avoiding error for their own sake rather than vanity or utility.',
          simpleMeaningHi:
            '**Cognitive Contact with Reality (Truth-Motivation)** बौद्धिक गुण का वह आंतरिक हिस्सा है जिसमें इंसान दिखावे या फायदे के बजाय खुद सच को जानने और गलती से बचने की सच्ची चाहत रखता है।',
          contrastTerm: 'Purely Instrumental / Sub-Personal Processing',
          sourceAnchor: 'Linda Zagzebski (2000), pp. 141–151',
        },
        {
          term: 'Epistemic Responsibility',
          tradition: 'Responsibilist–Externalist Synthesis (Berit Brogaard 2023)',
          literalMeaning: 'Being normatively accountable for how one forms and maintains beliefs.',
          technicalMeaning: 'Normative standard encompassing cognitive care, defeater sensitivity, and truth-directedness—argued by Brogaard to bind even externalist virtue reliabilists.',
          simpleMeaningHi:
            '**Epistemic Responsibility** विश्वास बनाने में सावधानी, सबूतों और defeaters के प्रति संवेदनशीलता का वह मानक है, जिसे Brogaard externalist reliabilism के लिए भी अनिवार्य बताती हैं।',
          contrastTerm: 'Purely Causal Faculty Attribution',
          sourceAnchor: 'Berit Brogaard (2023), pp. 213–246',
        },
      ],
    },

    // =========================================================================
    // UNIT 4: ALTERNATIVE APPROACHES TO VIRTUE EPISTEMOLOGY
    // =========================================================================
    {
      unitNumber: 4,
      unitTitle: 'Alternative approaches to virtue epistemology',
      whatThisUnitCovers:
        'Explores cutting-edge alternative frameworks expanding virtue epistemology beyond classical reliabilist-vs.-responsibilist binaries through **Jason Baehr (`2015`)** (*“Character Virtues, Epistemic Agency, and Reflective Knowledge”*, pp. 74–87), **Jonathan L. Kvanvig (`2020`)** (*“Virtue Epistemology, Two Kinds of Internalism, and the Intelligibility Problem”*, pp. 147–165), **D. Jarczewski & W. D. Riggs (`2025`)** (*“Socializing Virtue Epistemology”*, *Episteme* pp. 1–19), and **Kurt Sylvan (`2020`)** (*“Responsibilism Within Reason”*, pp. 225–256).',
      simpleIntro:
        'Today we rely on Google Maps, climate scientists, medical tests, and teammates every hour—nobody knows much entirely on their own. Does virtue epistemology still work when knowledge is shared across groups and tools, and how do our inner reasons connect to reliable habits? This final unit examines new directions in virtue epistemology. We look at attempts to blend intellectual character with rational evidence, puzzles about whether our reasons must always be visible inside our minds, and fresh proposals for ’socializing’ virtue epistemology when knowing becomes a team sport.',
      simpleIntroHi:
        'आज हम हर घंटे Google Maps, डॉक्टरों की रिपोर्ट, जलवायु वैज्ञानिकों और अपने साथियों पर भरोसा करते हैं—कोई भी इंसान सब कुछ अकेले अपने दिमाग से नहीं जानता। तो जब ज्ञान एक टीम का खेल बन जाए या तकनीक को सौंप दिया जाए (**outsourcing**), तब क्या **Virtue Epistemology** काम करती है? इस आखिरी unit में हम नए रास्ते देखते हैं: कैसे चरित्र-गुण और ठोस सबूत साथ चलते हैं (**Baehr, Sylvan**), क्या जानने वाले को अपने विश्वास की वजह अंदर से समझ आनी चाहिए (**Kvanvig**), और व्यक्तिगत सोच से आगे बढ़कर सामाजिक ज्ञान (**Jarczewski & Riggs**) कैसा दिखता है।',
      readingGuides: [
        {
          citation: 'Baehr (2015); Kvanvig (2020); Jarczewski & Riggs (2025); Sylvan (2020)',
          simpleTakeaway:
            'Baehr and Sylvan ask how character traits like open-mindedness work hand-in-hand with solid reasons and active judgment. Kvanvig examines whether thinkers must be able to grasp why their own beliefs make sense from the inside. Jarczewski and Riggs explore ’team knowledge’—what happens to personal credit when we outsource thinking to experts and tech.',
          deepInsight:
            'Baehr and Sylvan refine character-virtue responsibilism around epistemic agency, reflective rationality, and normative reasons. Kvanvig distinguishes access and mentalist internalisms via the ’intelligibility problem’ for pure externalism, while Jarczewski and Riggs critique three forms of epistemic individualism, mapping virtue constraints across distributed cognitive outsourcing.',
          simpleTakeawayHi:
            '**Baehr (2015)** और **Sylvan (2020)** दिखाते हैं कि खुले दिमाग और हिम्मत जैसे गुण अलग-थलग आदतें नहीं, बल्कि ठोस सबूतों और सक्रिय निर्णय के साथ मिलकर काम करते हैं। **Kvanvig (2020)** पूछते हैं कि क्या व्यक्ति को खुद अंदर से यह समझ आना चाहिए कि उसका विश्वास क्यों सही है। **Jarczewski और Riggs (2025)** ’टीम के ज्ञान’ को टटोलते हैं—कि जब हम विशेषज्ञों और तकनीक पर निर्भर होते हैं तो श्रेय और गुण कैसे बंटते हैं।',
          deepInsightHi:
            '**Baehr** और **Sylvan** ने चरित्र-आधारित **responsibilism** को **epistemic agency**, **reflective rationality**, और **objective epistemic reasons** के साथ जोड़ा। **Kvanvig** **Accessibilism** और **Mentalism** में फर्क करते हुए शुद्ध externalism के सामने **intelligibility problem** रखते हैं, जबकि **Jarczewski और Riggs** तीन तरह के **epistemic individualism** का विश्लेषण करके **distributed cognitive outsourcing** में गुणों की भूमिका तय करते हैं।',
        },
      ],
      concepts: [
        {
          id: 'u4_c1',
          name: 'Jason Baehr (2015) & Kurt Sylvan (2020): Epistemic Agency, Reflective Knowledge & Responsibilism Within Reason',
          tier: 'Intermediate',
          simpleBasicsHi:
            'कई आलोचक ताना मारते हैं कि ’खुला दिमाग या बौद्धिक हिम्मत जैसे गुण तो मोटिवेशनल किताबों की बातें हैं—इनसे यह कैसे तय होगा कि कौन-सा सबूत मजबूत है?’ **Jason Baehr (2015)** और **Kurt Sylvan (2020)** इसका करारा जवाब देते हैं: बिना इन गुणों के कोई व्यक्ति ध्यान से सबूत खोजता, तौलता और पूर्वाग्रह से लड़ता ही नहीं! यानी चरित्र-गुण हमारी सक्रिय **epistemic agency** और तर्क के बीच का इंजन हैं।',
          simpleDeepHi:
            '**Baehr (2015, pp. 74–87)** **Sosa** की निष्क्रिय **Animal Knowledge** से अलग, सक्रिय पूछताछ (**active inquiry**) पर ज़ोर देते हैं जहां **character virtues** **Reflective Knowledge** में कर्ता की **agency** को दिशा देते हैं। वहीं **Sylvan (2020, pp. 225–256)** **’Responsibilism Within Reason’** प्रस्तावित करते हैं, जो दिखाता है कि बौद्धिक सद्गुण **objective epistemic reasons** की कद्र करने और उनके हिसाब से प्रतिक्रिया देने की संवेदनशीलता पर ही टिके होते हैं।',
          layer1_whatIsIt:
            'Two landmark papers rethink **responsibilism’s place in core epistemology**: **Jason Baehr (`2015, pp. 74–87`)** connects **character virtues** (`intellectual humility, thoroughness, courage`) directly to active **epistemic agency** inside **reflective knowledge** (`bridging Sosa and Zagzebski`); while **Kurt Sylvan (`2020, pp. 225–256`)** pioneers **“Responsibilism Within Reason”**, grounding intellectual character virtues and epistemic responsibility in **sensitivity and responsiveness to objective epistemic reasons**.',
          layer2_whyItMattersAndAnalogy:
            'Critics often sneer that character virtues (`open-mindedness, intellectual courage`) belong in **self-help ethics** rather than rigorous epistemology—because *how does courage tell you what counts as evidence?!* **Baehr (`2015`)** and **Sylvan (`2020`)** answer from complementary angles! **Baehr** shows that reaching higher **reflective knowledge** (`understanding *why* our inquiry holds together across complex debates`) isn’t passive eye-blinking: it requires active **epistemic agency** guided by character virtues! **Sylvan** adds the deeper foundation: true intellectual virtues aren’t subjective warm feelings (`“just try really hard!”`)—they are **dispositions to treat real epistemic reasons *as* reasons (`reason-responsiveness`)**, uniting responsibilist character squarely with evidentialist reason!',
          layer3_deepMechanism:
            'Synthesize **Baehr (`2015`)** and **Sylvan (`2020`)**:\n**(1) Baehr (`2015, pp. 74–87`) — Agency in Reflective Knowledge:** Baehr distinguishes passive, sub-personal faculty firing (`Sosa’s Animal Knowledge`) from **active inquiry** where an agent steers attention, weighs objections, and exercises **epistemic agency**. Character virtues directly constitute excellent epistemic agency, shaping how reflective knowledge is earned (`rather than being an irrelevant moral add-on`).\n**(2) Sylvan (`2020, pp. 225–256`) — Responsibilism Within Reason:** Traditional responsibilism (`Zagzebski`) defines virtues via **love of truth (`consequentialist/teleological aim`)**, inviting clash with **evidentialism** (`what if someone acts “conscientiously” on bad evidence?`). Sylvan’s *Responsibilism Within Reason* re-anchors epistemic virtues in **respect for and responsiveness to objective epistemic reasons** (`non-consequentialist, deontic/reasons-first normativity`): being intellectually virtuous means caring about and responding fittingly to **reasons**!',
          layer4_dialecticalObjections:
            'Pure virtue theorists (`Autonomous Virtue Epistemologists` like Zagzebski) worry that **Sylvan’s Reasons-First Responsibilism** gives away virtue epistemology’s crowning claim—namely, defining justification *in terms of* virtues rather than reducing virtues to mere *tools for tracking independent epistemic reasons*! Meanwhile, reliabilists worry **Baehr’s strong epistemic agency** sets too demanding a reflective bar for everyday knowers. Sylvan counters that grounding virtue in reasons rescues responsibilism from subjectivism (`excusing honest bigotry`), while Baehr notes agency applies specifically to *reflective* epistemic achievements.',
          layer5_expertFrontierAndTrap:
            '**Distinctive Theses (`Baehr 2015` vs. `Sylvan 2020`):**\n- **Baehr (`2015`):** Links **Character Virtues → Epistemic Agency → Reflective Knowledge** (`against confining character virtues solely to ethics/inquiry-guides`).\n- **Sylvan (`2020`):** Reforms responsibilism from *pure truth-teleology* into **Responsibilism Within Reason** (`grounding character virtues in objective epistemic reason-responsiveness`)!',
          primarySource: 'Jason Baehr (2015), pp. 74–87; Kurt Sylvan (2020), pp. 225–256',
          recallAnchor: '**Baehr (2015):** Character virtues drive **Epistemic Agency** in **Reflective Knowledge**; **Sylvan (2020):** **Responsibilism Within Reason** grounds virtues in **objective epistemic reasons**.',
        },
        {
          id: 'u4_c2',
          name: 'Jonathan L. Kvanvig (2020): Two Kinds of Internalism & The Intelligibility Problem',
          tier: 'Advanced',
          simpleBasicsHi:
            'मान लीजिए कोई शुद्ध **externalist** आपसे कहे: ’आपकी बात बिल्कुल सही है क्योंकि आपके दिमाग का एक अनजाना हिस्सा 94% बार सटीक काम करता है—भले आपको खुद पता न हो कि यह विश्वास क्यों भरोसेमंद है!’ अंदर ड्राइवर की सीट से यह बात बड़ी अजीब लगती है। **Jonathan Kvanvig (2020)** इसी को **Intelligibility Problem** कहते हैं: कोई भी अच्छा ज्ञान-सिद्धांत ऐसा होना चाहिए जो खुद जानने वाले को अंदर से समझदारी भरा लगे।',
          simpleDeepHi:
            '**Kvanvig (2020, pp. 147–165)** **Epistemic Internalism** के दो रूपों को अलग करते हैं: **Accessibilism** (जहां सबूतों तक सोच के ज़रिए सीधी पहुंच हो) और **Mentalism** (जहां औचित्य केवल अंदरूनी मानसिक अवस्थाओं पर **supervene** करे, चाहे पहुंचा जाए या नहीं)। वे दिखाते हैं कि अगर कोई **virtue** सिद्धांत व्यक्ति के लिए उसके अपने मानकों को **rationally intelligible** नहीं बना पाता—यानी **understanding** से नहीं जुड़ता—तो वह अधूरा रह जाता है।',
          layer1_whatIsIt:
            'In *“Virtue Epistemology, Two Kinds of Internalism, and the Intelligibility Problem”* (`2020, pp. 147–165`), **Jonathan L. Kvanvig** dissects how virtue epistemology interacts with **two distinct versions of epistemic internalism** (**Accessibilism** vs. **Mentalism**), exposing the **Intelligibility Problem**: how an epistemic theory renders belief-formation and normative status **intelligible from the rational agent’s first-person perspective** (`connecting also to Kvanvig’s broader program prioritizing *understanding* over narrow knowledge-analysis`).',
          layer2_whyItMattersAndAnalogy:
            'Suppose a pure externalist virtue theorist points to your brain’s subconscious visual module and says: *“Your belief is justified purely because that sub-personal circuit hits 94% truth-ratio!”* Now ask from **inside the driver’s seat (`first-person perspective`)**: *Why does that external fact make believing p **intelligible to ME** as a rational thinker?* Notice that “Internalism” actually splits in two! **Accessibilism** asks *“Can I inspect my reasons directly via reflection?”*, whereas **Mentalism** (`Conee & Feldman`) holds *“Justification supervenes strictly on my internal mental states—even if I can’t articulate them explicitly!”* Kvanvig (`2020`) reveals how virtue epistemology handles **both** internalisms awkwardly when it overlooks **first-person rational intelligibility**.',
          layer3_deepMechanism:
            'Trace **Kvanvig’s (`2020, pp. 147–165`) structural diagnosis**:\n**(1) Accessibilism vs. Mentalism:** *Accessibilist Internalism* demands reflective access to justifying grounds; *Mentalist Internalism* requires only supervenience on internal mental states (`whether accessed or not`).\n**(2) Where Virtue Epistemology Splits:** Pure **Virtue Reliabilism** rejects both (`since external reliability isn’t purely mental or accessible`), whereas **Virtue Responsibilism** (`truth-motives, conscientiousness`) flirts with internal mental traits yet still anchors epistemic success externally.\n**(3) The Intelligibility Problem:** Even mentalist or externalist virtue theories face the question of **rational intelligibility**: how can a thinker make sense *from within* of why her virtuous disposition or experience renders a proposition worthy of assent? Kvanvig argues epistemic appraisal requires connecting external reliability or character traits to **cognitive grasp / understanding** rather than blind causal production.',
          layer4_dialecticalObjections:
            'Externalist virtue theorists (**Sosa, Greco**) counter that *first-person intelligibility* over-intellectualizes perception: a child seeing a red ball doesn’t need a meta-explanation of *why* vision works for her knowledge to be rational, and Sosa’s **meta-aptness** already handles adult reflective perspective! Kvanvig responds that **understanding**—grasping explanatory connections cleanly—differs fundamentally from mere low-level *animal* tracking and exposes why knowledge-only analyses miss epistemology’s highest cognitive goal.',
          layer5_expertFrontierAndTrap:
            '**Terminology Precision (`Kvanvig 2020`):** Never lump all “Internalism” together! Keep **Accessibilism (`reflective accessibility of grounds`)** cleanly distinct from **Mentalism (`supervenience on internal mental states`)**, and tie **the Intelligibility Problem** directly to how virtue theories account for **first-person rational grasp / explanation**.',
          primarySource: 'Jonathan L. Kvanvig (2020), “Virtue Epistemology, Two Kinds of Internalism, and the Intelligibility Problem”, pp. 147–165',
          recallAnchor: '**Kvanvig (2020):** Splits **Accessibilism** vs. **Mentalism**, posing the **Intelligibility Problem**—virtue accounts must render epistemic norms **rationally intelligible** to the agent (`linking to *understanding*`).',
        },
        {
          id: 'u4_c3',
          name: 'D. Jarczewski & W. D. Riggs (2025): Socializing Virtue Epistemology (Three Individualisms & Epistemic Outsourcing)',
          tier: 'Expert',
          simpleBasicsHi:
            'हम फोन के GPS, मेडिकल लैब की रिपोर्ट और जानकार शिक्षकों पर निर्भर रहते हैं (**epistemic outsourcing**)—यानी जानना आज एक अकेले व्यक्ति का काम नहीं रहा। **Dominik Jarczewski और Wayne Riggs (2025)** कहते हैं कि पारंपरिक **Virtue Epistemology** बहुत ज़्यादा व्यक्तिवादी रही है। वे इस व्यक्तिवाद को तीन हिस्सों में बांटकर दिखाते हैं कि कैसे समूह, साझा तकनीक और दूसरों का भला सोचने वाले गुण भी ज्ञान का हिस्सा हैं।',
          simpleDeepHi:
            '**Jarczewski & Riggs (2025, pp. 1–19)** तीन व्यक्तिवादों को अलग करते हैं: (1) **Subject Individualism** (सिर्फ अकेला इंसान ही जानकार हो सकता है, कोई रिसर्च टीम या संस्था नहीं); (2) **Trait/Faculty Individualism** (गुण सिर्फ खोपड़ी के अंदर होने चाहिए, बाहर के उपकरणों से **epistemic outsourcing** के साथ नहीं); और (3) **Value Individualism** (मानना कि ज्ञान सिर्फ अपने लिए होता है, जबकि **intellectual generosity** और **testimonial justice** जैसे **other-regarding virtues** पूरे समाज को ज्ञान देते हैं)।',
          layer1_whatIsIt:
            'In *“Socializing Virtue Epistemology”* (`Episteme 2025, pp. 1–19`), **Dominik Jarczewski and Wayne D. Riggs** bring conceptual clarity to the charge that traditional virtue epistemology (`both reliabilist and responsibilist`) is **overly individualistic**. They dismantle “individualism” into a sharp **three-part taxonomy**—**Subject Individualism**, **Trait/Faculty Individualism**, and **Value Individualism**—to evaluate **other-regarding virtues** and **epistemic outsourcing** cleanly.',
          layer2_whyItMattersAndAnalogy:
            'Think about how you know almost everything in modern life: you check GPS satellites, read peer-reviewed medical papers, and trust honest librarians (**epistemic outsourcing**), while good teachers practice **intellectual generosity** and **testimonial justice** (`virtues aimed at helping *others* know, not polishing one’s own solo mind!`). Yet classical virtue epistemology sounded like a lonely Robinson Crusoe polishing his *own* mind to score *individual* truth credit! **Jarczewski & Riggs (`2025`)** show why earlier attempts to “socialize” virtue theory got muddled: scholars weren’t separating **WHO holds the virtue (`Subject`)**, **WHAT the virtue relies on (`Trait/Outsourcing`)**, and **WHOSE epistemic good the virtue aims at (`Value`)**!',
          layer3_deepMechanism:
            'Master **Jarczewski & Riggs’s (`2025, pp. 1–19`) Three-Fold Taxonomy of Individualism**:\n**(1) Subject Individualism:** Assumes only *individual human minds*—never collectives, research labs, or institutions—can possess genuine intellectual virtues or knowledge.\n**(2) Trait / Faculty Individualism:** Assumes a knower’s epistemic virtues and credit depend strictly on her *own internal cognitive traits/faculties*, colliding directly with **Epistemic Outsourcing** (`relying heavily on smartphones, scientific instruments, and expert testimony — echoing Lackey 2009!`).\n**(3) Value Individualism:** Assumes intellectual virtues have value solely because they promote the *agent’s own* true beliefs, struggling to explain **other-regarding intellectual virtues** (`e.g., intellectual generosity, epistemic justice, fair-minded mentoring` whose primary epistemic benefit accrues to **other knowers**!).\n**(4) Asymmetric Impact (`Reliabilism vs. Responsibilism`):** Jarczewski & Riggs map how each individualism stresses Reliabilism (`e.g., extended/outsourced cognitive processes`) differently from Responsibilism (`e.g., other-regarding moral-epistemic motives`), charting a coherent reform agenda for **Social Virtue Epistemology**.',
          layer4_dialecticalObjections:
            'Conservative individualists (`orthodox Sosa/Greco`) warn that stretching “intellectual virtue” to cover **collective teams** or **external institutions** blurs genuine *agential credit* into mere sociology (`summed reliability without a unified mind`), and fear **other-regarding virtues** collapse epistemology back into **general ethics** (`helpful generosity isn’t strictly *epistemic* truth-tracking!`). **Jarczewski & Riggs (`2025`)** respond by showing that loosening *Subject*, *Trait*, and *Value* individualism need not abolish individual virtues—it locates individual epistemic agents realistically inside **shared social testimonial networks and extended cognitive ecosystems**.',
          layer5_expertFrontierAndTrap:
            '**Exam Goldmine (`Jarczewski & Riggs 2025`):** Memorize the exact **three individualisms** and pair each cleanly with its core pressure point:\n- **Subject Individualism** ↔ *Collective / Group Virtues*;\n- **Trait / Faculty Individualism** ↔ *Epistemic Outsourcing (`Lackey/Testimony/Extended Mind`)*;\n- **Value Individualism** ↔ *Other-Regarding Intellectual Virtues (`Intellectual Generosity / Epistemic Justice`)*!',
          primarySource: 'Dominik Jarczewski & Wayne D. Riggs (2025), “Socializing Virtue Epistemology”, Episteme, pp. 1–19',
          recallAnchor: '**Jarczewski & Riggs (2025):** Three individualisms—**Subject** (`group agency`), **Trait/Faculty** (`epistemic outsourcing`), and **Value** (`other-regarding virtues`)—must be separated to socialize virtue epistemology.',
        },
      ],
      argumentReconstructions: [
        {
          id: 'u4_a1',
          title: 'Jonathan L. Kvanvig’s Two-Internalisms & Intelligibility Challenge',
          proponent: 'Jonathan L. Kvanvig (2020)',
          sourceWork: '“Virtue Epistemology, Two Kinds of Internalism, and the Intelligibility Problem”, pp. 147–165',
          premises: [
            'P1 (Bifurcation of Internalism): Epistemic internalism comprises two distinct commitments—**Accessibilism** (`requiring reflective access to grounds`) and **Mentalism** (`requiring supervenience on internal mental states`).',
            'P2 (The Intelligibility Demand): An adequate normative epistemology must explain how an agent’s belief or inquiry is **rationally intelligible from the first-person standpoint** (`why accepting p makes epistemic sense to the knower`).',
            'P3 (Deficit of Purely Sub-Personal Virtue Accounts): Virtue reliabilism (`and even mentalist frameworks lacking explanatory grasp`) struggles to account for first-person rational intelligibility without invoking conscious **understanding** and agential reason-responsiveness (`echoing Baehr 2015 & Sylvan 2020`).',
          ],
          bridgeRule:
            'Distinguishing accessibilist vs. mentalist pressures (`P1`) exposes how virtue theories face the Intelligibility Problem (`P2 + P3`), requiring richer alignment with understanding and rational agency.',
          conclusion:
            'Therefore, **virtue epistemology cannot bypass internalist intelligibility demands cleanly**, pointing beyond knowledge-only analysis toward **understanding** and reason-responsive agency.',
          classicObjection:
            '**Sosa’s Animal/Reflective Split**: First-order Animal Knowledge needs no first-person theoretical intelligibility, while Reflective Knowledge (`meta-aptness`) already answers the adult rational perspective.',
          counterReply:
            'Kvanvig rejoins that *meta-aptness* remains an externalist competence-check on Situation rather than deep first-person **explanatory intelligibility** (`understanding *why* things hang together`).',
          simpleSummaryHi:
            'Jonathan L. Kvanvig (2020) epistemic internalism को दो हिस्सों में बांटते हैं—**Accessibilism** (आधारों तक चिंतनशील पहुंच) और **Mentalism** (आंतरिक मानसिक अवस्थाओं पर निर्भरता)। उनका मुख्य सवाल **Intelligibility Problem** है: ज्ञान का सिद्धांत ऐसा होना चाहिए जिससे जानने वाले को अपने ही नजरिए से यह समझ आए कि उसका विश्वास तार्किक क्यों है, जिसमें शुद्ध sub-personal virtue reliabilism पीछे रह जाती है। Sosa के इस जवाब पर कि Reflective Knowledge में meta-aptness होती है, Kvanvig कहते हैं कि वह भी बाहरी स्थिति की जांच ही है, गहरी पहली-व्यक्ति **understanding** नहीं।',
        },
        {
          id: 'u4_a2',
          title: 'Jarczewski & Riggs’s Deconstruction of Individualism in Social Virtue Epistemology',
          proponent: 'Dominik Jarczewski & Wayne D. Riggs (2025)',
          sourceWork: '“Socializing Virtue Epistemology”, Episteme, pp. 1–19',
          premises: [
            'P1 (Three Distinct Individualisms): “Individualism” in virtue epistemology spans three separable assumptions: **Subject Individualism** (`only individuals have virtues`), **Trait/Faculty Individualism** (`virtues reside strictly inside one’s own solo faculties`), and **Value Individualism** (`virtues aim solely at one’s own epistemic good`).',
            'P2 (Challenge of Epistemic Outsourcing): Modern knowers rely routinely on testimony, division of cognitive labor, and socio-technical tools (`refuting rigid Trait/Faculty Individualism`).',
            'P3 (Challenge of Other-Regarding Virtues): Paradigmatic epistemic virtues like **intellectual generosity** and **epistemic justice** aim primarily at *others’* epistemic flourishing (`refuting rigid Value Individualism`).',
          ],
          bridgeRule:
            'Because earlier critiques lumped all three individualisms together (`P1`), addressing **epistemic outsourcing (`P2`)** and **other-regarding virtues (`P3`)** requires distinct targeted reforms across both Reliabilism and Responsibilism.',
          conclusion:
            'Therefore, **socializing virtue epistemology** requires systematically revising **Subject, Trait/Faculty, and Value Individualism** rather than applying a single blunt collectivist patch.',
          classicObjection:
            '**Hyper-Collectivism & Moral Collapse Worry**: Allowing outsourced tools or other-regarding generosity to count as *epistemic* virtues risks erasing individual epistemic credit and collapsing epistemology into moral altruism.',
          counterReply:
            'Jarczewski & Riggs show that distinguishing the three axes lets us honor **other-regarding epistemic goods** and **outsourced inquiry** cleanly while preserving individual accountability within social networks.',
          simpleSummaryHi:
            'Jarczewski & Riggs (2025) कहते हैं कि virtue epistemology में "individualism" को एक चीज मानने के बजाय तीन अलग हिस्सों में देखना चाहिए: **Subject Individualism** (केवल अकेला व्यक्ति), **Trait/Faculty Individualism** (केवल अंदरूनी गुण), और **Value Individualism** (केवल अपने लिए सच पाना)। चूंकि आज हम **epistemic outsourcing** (गूगल, विशेषज्ञ, उपकरण) और **other-regarding virtues** (जैसे दूसरों को ज्ञान बांटने की बौद्धिक उदारता) पर निर्भर हैं, इसलिए सामाजिकरण के लिए तीनों अक्षों में अलग-अलग सुधार करना होगा। उनके अनुसार इससे निजी जिम्मेदारी और नैतिकता में कोई भ्रम नहीं फैलता।',
        },
      ],
      technicalLexicon: [
        {
          term: 'Epistemic Agency',
          tradition: 'Character-Based Virtue Epistemology (Jason Baehr 2015)',
          literalMeaning: 'Active, self-directed engagement in inquiry.',
          technicalMeaning: 'The knower’s active capacity to guide attention, weigh evidence, and regulate inquiry—linked by Baehr to character virtues inside **reflective knowledge**.',
          simpleMeaningHi:
            '**Epistemic Agency** (Jason Baehr) जांच को दिशा देने, सबूत तौलने और ध्यान केंद्रित करने की वह सक्रिय क्षमता है जो **reflective knowledge** में चरित्र गुणों को जोड़ती है।',
          contrastTerm: 'Passive Sub-Personal Reliability',
          sourceAnchor: 'Jason Baehr (2015), pp. 74–87',
        },
        {
          term: 'Intelligibility Problem (`Accessibilism vs. Mentalism`)',
          tradition: 'Internalist/Understanding Critique (Jonathan L. Kvanvig 2020)',
          literalMeaning: 'Making sense rationally from the agent’s own viewpoint.',
          technicalMeaning: 'The challenge of explaining how virtue-theoretic norms (`amid accessibilist vs. mentalist internalism`) render belief and assent rationally intelligible from the first-person perspective.',
          simpleMeaningHi:
            '**Intelligibility Problem** (Kvanvig) यह चुनौती है कि Accessibilism और Mentalism के बीच virtue epistemology कैसे समझाए कि विश्वास व्यक्ति के अपने नजरिए से तार्किक रूप से समझ में आता है।',
          contrastTerm: 'Blind Externalist Reliability',
          sourceAnchor: 'Jonathan L. Kvanvig (2020), pp. 147–165',
        },
        {
          term: 'Subject, Trait & Value Individualism (`Epistemic Outsourcing`)',
          tradition: 'Social Virtue Epistemology (D. Jarczewski & W. D. Riggs 2025)',
          literalMeaning: 'Three separable ways a theory can privilege the lone individual.',
          technicalMeaning: 'Jarczewski & Riggs’s taxonomy separating solo **Subject** (`vs. group`), solo **Trait/Faculty** (`challenged by epistemic outsourcing`), and solo **Value** (`challenged by other-regarding virtues`).',
          simpleMeaningHi:
            '**Subject, Trait & Value Individualism** (Jarczewski & Riggs 2025) अकेले व्यक्ति पर जोर देने के तीन अलग रूप हैं, जिन्हें **epistemic outsourcing** और **other-regarding virtues** चुनौती देते हैं।',
          contrastTerm: 'Socialized / Collective Virtue Epistemology',
          sourceAnchor: 'Jarczewski & Riggs (2025), pp. 1–19',
        },
        {
          term: 'Responsibilism Within Reason',
          tradition: 'Reasons-First Virtue Responsibilism (Kurt Sylvan 2020)',
          literalMeaning: 'Character responsibility anchored inside objective reasons.',
          technicalMeaning: 'Sylvan’s framework grounding intellectual character virtues and epistemic responsibility in sensitivity and responsiveness to **objective epistemic reasons** rather than pure truth-teleology.',
          simpleMeaningHi:
            '**Responsibilism Within Reason** (Kurt Sylvan 2020) बौद्धिक चरित्र गुणों और जिम्मेदारी को केवल अंधे सच-प्रेम के बजाय **objective epistemic reasons** के प्रति संवेदनशीलता पर खड़ा करता है।',
          contrastTerm: 'Purely Teleological / Consequentialist Responsibilism',
          sourceAnchor: 'Kurt Sylvan (2020), pp. 225–256',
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
        topic: 'Greco (2012): Success from Cognitive Ability',
        sourceAnchor: 'John Greco (2012), “The Nature of Knowledge”, pp. 97–115',
        stem: 'According to **John Greco (`2012`)**, why does a standard Gettier victim (`e.g., forming a true belief via a reliable process hijacked by freak coincidence`) fail to possess knowledge?',
        stemHi: '**John Greco (`2012`)** के अनुसार, एक सामान्य Gettier शिकार (`जैसे संयोग से भटकी हुई विश्वसनीय प्रक्रिया से सच विश्वास बनना`) के पास ज्ञान क्यों नहीं होता?',
        options: [
          'Although the belief is both true and formed by a reliable ability, its **truth is NOT saliently explained by (`“because of”`) the agent’s cognitive ability**.',
          'Because any cognitive process that can ever yield a false belief fails Greco’s strict **Infallibilism** requirement.',
          'Because the Gettier victim lacks **reflective second-order awareness** of how reliable her sensory faculties are.',
          'Because Greco restricts knowledge exclusively to **moral and character virtues** rather than perceptual faculties.',
        ],
        optionsHi: [
          'भले ही विश्वास सच है और विश्वसनीय क्षमता से बना है, लेकिन उसके **सच होने की मुख्य वजह (`“because of”`) व्यक्ति की बौद्धिक क्षमता नहीं होती**।',
          'क्योंकि कोई भी प्रक्रिया जो कभी गलत विश्वास दे सकती हो, Greco के कठोर **Infallibilism** में फेल हो जाती है।',
          'क्योंकि Gettier शिकार को यह **दूसरे स्तर की जागरूकता** नहीं होती कि उसकी इंद्रियां कितनी विश्वसनीय हैं।',
          'क्योंकि Greco ज्ञान को इंद्रिय क्षमताओं के बजाय केवल **नैतिक और चरित्र गुणों** तक सीमित रखते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Greco (`2012`)** defines knowledge as **success from ability**: *S* believes the truth **because of** *S*’s cognitive ability. In Gettier cases, reliability and truth coexist, yet the causal-explanatory nexus (`“because of”`) is snapped by freak luck rather than ability.',
        teachingTakeaway:
          '**Greco (`2012`):** Knowledge ≠ mere `True + Reliable` (`co-occurrence`); it demands **`True BECAUSE OF Ability`** (`explanatory salience`).',
        explanationHi:
          'Greco (`2012`) ज्ञान को **success from ability** मानते हैं: S सच पर विश्वास इसलिए करता है *क्योंकि* उसकी क्षमता ने काम किया। Gettier मामलों में सच और क्षमता दोनों होते हैं, लेकिन उनके बीच का कारणात्मक रिश्ता ("because of") संयोग के कारण टूट जाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Infallibilist Confusion',
            whyTempting:
              'Gettier failures often make students assume Greco raises certainty to 100%.',
            refutation:
              'Greco is a **fallibilist virtue reliabilist**: abilities need high reliability in normal conditions, not infallibility.',
          },
          2: {
            trapName: 'Internalist / Reflective Collapse',
            whyTempting:
              'Confuses Greco’s first-order externalism with Sosa’s second-order Reflective Knowledge.',
            refutation:
              'Greco’s ability-explanation requirement is **externalist** and does not demand second-order reflection.',
          },
          3: {
            trapName: 'Responsibilist Misattribution',
            whyTempting:
              'Assumes “virtue” in Greco means Zagzebskian moral-style character traits.',
            refutation:
              'Greco is a flagship **Virtue Reliabilist** focusing on perceptual, mnemonic, and inferential **cognitive abilities**.',
          },
        },
      },
      {
        id: 'u1_q2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Ernest Sosa (2012): Animal vs. Reflective Knowledge & Meta-Aptness',
        sourceAnchor: 'Ernest Sosa (2012), A Virtue Epistemology Vol. 1 (pp. 73–96) & “Knowing Full Well” (pp. 171–184)',
        stem: 'In **Ernest Sosa’s (`2012`)** performance-normative epistemology (*“Knowing Full Well”*), what exactly elevates **Animal Knowledge** into **Reflective Knowledge (`knowing full well`)**?',
        stemHi: '**Ernest Sosa (`2012`)** की performance-normative epistemology (*“Knowing Full Well”*) में कौन सी चीज **Animal Knowledge** को **Reflective Knowledge (`knowing full well`)** में बदलती है?',
        options: [
          'Simply holding a true belief that happens to be produced by a reliable perceptual module (`Accuracy + Adroitness`).',
          '**Meta-aptness**: the first-order apt belief is itself **aptly noted**, manifesting a second-order competence tracking adequate conditions (`Seat, Shape, Situation`).',
          'Having any true second-order belief—even if formed by wishful thinking or lucky guess—that one’s first-order belief is reliable.',
          'Possessing Cartesian deductive proof ruling out all logically possible dreaming or evil-demon scenarios.',
        ],
        optionsHi: [
          'केवल एक विश्वसनीय इंद्रिय से बना सच विश्वास रखना (`Accuracy + Adroitness`)।',
          '**Meta-aptness**: पहले स्तर का apt विश्वास खुद **aptly noted** हो, जो सही परिस्थितियों (`Seat, Shape, Situation`) को परखने की दूसरे स्तर की क्षमता दिखाए।',
          'कोई भी सच दूसरा विश्वास रखना—भले ही वह तुक्के से बना हो—कि मेरा पहला विश्वास विश्वसनीय है।',
          'हर तरह के सपने या evil-demon संदेह को काटने वाला Cartesian गणितीय सबूत होना।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Sosa (`2012`)** defines **Animal Knowledge** as **apt belief** (`accurate because adroit`), while **Reflective Knowledge (`knowing full well`)** requires **apt belief *aptly* noted**—second-order **meta-aptness** regarding whether one’s Situation and faculties justify taking the epistemic shot.',
        teachingTakeaway:
          '**Sosa (`2012`):** `Apt belief` = Animal Knowledge; `Apt belief APTLY noted (meta-aptness)` = Reflective Knowledge (*knowing full well*).',
        explanationHi:
          'Sosa के अनुसार **Animal Knowledge** केवल **apt belief** है, जबकि **Reflective Knowledge** के लिए **apt belief *aptly* noted** यानी दूसरे स्तर की **meta-aptness** चाहिए—सिर्फ कोई भी तुक्के वाला दूसरा विश्वास काफी नहीं होता।',
        distractorAnalysis: {
          0: {
            trapName: 'Accuracy + Adroitness Without Aptness',
            whyTempting:
              'Uses Sosa’s exact AAA vocabulary cleanly.',
            refutation:
              'Even *Animal Knowledge* requires **Aptness** (`accurate *because* adroit`), not merely Accuracy + Adroitness side-by-side—and Reflective Knowledge adds **meta-aptness**!',
          },
          2: {
            trapName: 'Un-Apt Second-Order Endorsement Trap',
            whyTempting:
              'Remembers Reflective Knowledge involves a second-order perspective on first-order belief.',
            refutation:
              'Sosa explicitly insists a *lucky or inapt* second-order belief fails: the meta-evaluation must itself be **apt (`meta-apt`)**!',
          },
          3: {
            trapName: 'Cartesian Infallibilism',
            whyTempting:
              'Associates “knowing full well” with Cartesian indubitability.',
            refutation:
              'Sosa’s **competence (`SSS`)** is fallibilist performance normativity, not Cartesian deduction.',
          },
        },
      },
      {
        id: 'u1_q3',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Georgi Gardiner (2018): Critique of Explanatory Salience',
        sourceAnchor: 'Georgi Gardiner (2018), “Virtue Epistemology and Explanatory Salience”, pp. 296–308',
        stem: '**Assertion [A]:** According to **Georgi Gardiner (`2018`)**, anchoring knowledge in causal **explanatory salience** (`Greco 2012`) creates a deep tension with treating knowledge as an objective epistemic status.\n**Reason [R]:** Causal explanatory salience varies pragmatically with conversational context, speaker interests, and background contrasts—factors that should not arbitrarily create or erase knowledge.',
        stemHi: '**Assertion [A]:** **Georgi Gardiner (`2018`)** के अनुसार, ज्ञान को कारणात्मक **explanatory salience** (`Greco 2012`) पर टिकाने से ज्ञान की वस्तुनिष्ठ स्थिति (objective status) से गहरा टकराव होता है।\n**Reason [R]:** कारणात्मक explanatory salience बातचीत के संदर्भ, वक्ता की रुचियों और पृष्ठभूमि के हिसाब से बदलती रहती है—जो ज्ञान को मनमाने ढंग से बना या मिटा नहीं सकती।',
        options: [
          '[A] is true, but [R] is false.',
          '[A] is false, and [R] is true.',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, और [R] सही है।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की सही व्याख्या नहीं है।',
        ],
        correctIndex: 2,
        correctExplanation:
          '**Gardiner (`2018`)** systematically exposes how causal **explanatory salience** depends on shifting **pragmatic and conversational interests** (`what feels abnormal or salient to an audience`), threatening the objectivity/stability of knowledge while failing to resolve Fake Barns and Testimony non-arbitrarily.',
        teachingTakeaway:
          '**Gardiner (`2018`):** Pragmatic **explanatory salience** fluctuates with audience interests—destabilizing Greco’s metaphysical definition of knowledge.',
        explanationHi:
          'दोनों कथन सही हैं और आपस में जुड़े हैं। Gardiner (`2018`) दिखाती हैं कि किसी कारण को मुख्य (salient) मानना श्रोता और संदर्भ की व्यावहारिक रुचियों पर निर्भर करता है, जिससे Greco के ज्ञान की परिभाषा अस्थिर और संदर्भ-सापेक्ष हो जाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Missing Pragmatic Diagnosis',
            whyTempting:
              'Recognizes Gardiner critiques Greco yet forgets *why*.',
            refutation:
              '[R] states Gardiner’s exact central premise about pragmatic vs. objective salience.',
          },
          1: {
            trapName: 'Over-Defending Greco’s Salience',
            whyTempting:
              'Assumes Greco’s explanatory salience is purely metaphysical.',
            refutation:
              'Gardiner (`2018`) explicitly documents that causal salience is pragmatically sensitive unless artificially restricted.',
          },
          3: {
            trapName: 'Disconnected Causality Trap',
            whyTempting:
              'Acknowledges both claims yet misses their logical link.',
            refutation:
              '[R] directly explains *why* Greco’s reliance on salience produces the instability asserted in [A].',
          },
        },
      },
      {
        id: 'u1_q4',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Unit 1 Cross-Synthesis (Greco, Gardiner, Sosa)',
        sourceAnchor: 'Greco (2012); Gardiner (2018); Sosa (2012)',
        stem: 'Examine three claims concerning **Unit 1 (`Ability and Knowledge`)**:\n(I) In **Sosa’s (`2012`)** archer analogy, an arrow can be both **Accurate** (`hits bullseye`) and **Adroit** (`shot skillfully`) yet still fail to be **Apt** (`if a freak gust deflected it and a second gust pushed it back`).\n(II) **Sosa (`2012`)** holds that **SSS (`Seat, Shape, Situation`)** constitutes the full profile of a complete cognitive competence.\n(III) **John Greco (`2012`)** rejects **Virtue Reliabilism** completely, arguing only **Zagzebskian moral character virtues** yield knowledge.\nWhich statements are accurate?',
        stemHi: '**Unit 1 (`Ability and Knowledge`)** के बारे में इन तीन दावों की जांच करें:\n(I) **Sosa (`2012`)** के तीरंदाज उदाहरण में, एक तीर **Accurate** (`निशाने पर लगना`) और **Adroit** (`कौशल से चलना`) दोनों होकर भी **Apt** होने से चूक सकता है (`अगर एक हवा उसे भटकाए और दूसरी वापस निशाने पर ला दे`)।\n(II) **Sosa (`2012`)** मानते हैं कि **SSS (`Seat, Shape, Situation`)** एक पूर्ण बौद्धिक क्षमता का पूरा प्रोफाइल है।\n(III) **John Greco (`2012`)** **Virtue Reliabilism** को पूरी तरह नकारते हैं और केवल **Zagzebski के चरित्र गुणों** से ज्ञान मानते हैं।\nइनमें से कौन से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) only',
          '(I), (II), and (III)',
          '(I) and (II) only',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II)',
          '(I), (II), और (III)',
          'केवल (I) और (II)',
        ],
        correctIndex: 3,
        correctExplanation:
          '(I) captures Sosa’s exact Gettier diagnosis (`accurate + adroit without aptness`!), and (II) accurately states Sosa’s **SSS (`Seat, Shape, Situation`)** analysis of complete competence. (III) is false: **Greco (`2012`)** is a leading **Virtue Reliabilist**, not a Zagzebskian responsibilist.',
        teachingTakeaway:
          '**Sosa (`2012`):** `Accurate + Adroit` ≠ `Apt` (`double-gust Gettier`); Competence = **SSS (`Seat, Shape, Situation`)**; **Greco** = Virtue Reliabilist.',
        explanationHi:
          '(I) Sosa के Gettier विश्लेषण (accurate + adroit बिना aptness के) और (II) उनकी **SSS** संरचना को बिल्कुल सही बताता है। (III) गलत है क्योंकि Greco (`2012`) खुद **Virtue Reliabilism** के एक प्रमुख स्तंभ हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed SSS Profile',
            whyTempting:
              'Nailed the archer Gettier trap in (I) yet doubted (II).',
            refutation:
              'Sosa explicitly analyzes full competence across inner **Seat**, current **Shape**, and external **Situation (`SSS`)**.',
          },
          1: {
            trapName: 'Missed Double-Gust Gettier',
            whyTempting:
              'Thought skilled + accurate automatically implied apt.',
            refutation:
              'The double-gust case is Sosa’s textbook proof that `Accuracy + Adroitness` ≠ `Aptness` (`accuracy *because of* adroitness`).',
          },
          2: {
            trapName: 'Misclassified Greco',
            whyTempting:
              'Lumped Greco’s “intellectual virtue” with Zagzebski’s moral-character model.',
            refutation:
              'Greco defends **Virtue Reliabilism** (`cognitive abilities`), contrasting sharply with Zagzebski’s **Virtue Responsibilism**.',
          },
        },
      },
      {
        id: 'u1_q5',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Sosa’s AAA Implication Relations',
        sourceAnchor: 'Ernest Sosa (2012), A Virtue Epistemology Vol. 1, pp. 73–96',
        stem: 'Let `Acc(B)` = Belief `B` is Accurate, `Adr(B)` = `B` is Adroit, and `Apt(B)` = `B` is Apt. Under **Ernest Sosa’s (`2012`) AAA normativity**, which formal entailment schema holds **universally** across all possible cognitive performances?',
        stemHi: 'मान लें `Acc(B)` = विश्वास `B` Accurate है, `Adr(B)` = `B` Adroit है, और `Apt(B)` = `B` Apt है। **Ernest Sosa (`2012`) की AAA normativity** के तहत कौन सा तार्किक संबंध **सार्वभौम रूप से** सही है?',
        options: [
          '`Apt(B) → [Acc(B) ∧ Adr(B)]`, while `[Acc(B) ∧ Adr(B)] ⊬ Apt(B)`',
          '`[Acc(B) ∧ Adr(B)] ↔ Apt(B)`',
          '`Adr(B) → Acc(B)`, while `Apt(B) → ¬Acc(B)`',
          '`Acc(B) → Apt(B)`, while `Adr(B) ⊬ Acc(B)`',
        ],
        optionsHi: [
          '`Apt(B) → [Acc(B) ∧ Adr(B)]`, जबकि `[Acc(B) ∧ Adr(B)] ⊬ Apt(B)`',
          '`[Acc(B) ∧ Adr(B)] ↔ Apt(B)` (दोनों एक-दूसरे के बराबर हैं)',
          '`Adr(B) → Acc(B)`, जबकि `Apt(B) → ¬Acc(B)`',
          '`Acc(B) → Apt(B)`, जबकि `Adr(B) ⊬ Acc(B)`',
        ],
        correctIndex: 0,
        correctExplanation:
          'Aptness (`accuracy *because of* adroitness`) **entails** both Accuracy (`Acc(B)`) and Adroitness (`Adr(B)`). However, merely holding Accuracy and Adroitness together (`Acc(B) ∧ Adr(B)`) does **NOT entail** Aptness (`double-gust Gettier counterexample!`).',
        teachingTakeaway:
          '**AAA Logic:** `Apt ⇒ (Accurate ∧ Adroit)`, NEVER the reverse! (`Gettier = Accurate ∧ Adroit ∧ ¬Apt`).',
        explanationHi:
          'Aptness (कौशल *के कारण* सच होना) का मतलब है कि Accuracy और Adroitness दोनों मौजूद हैं। लेकिन केवल Accuracy और Adroitness का साथ होना Aptness की गारंटी नहीं देता (जैसा दो हवाओं वाले Gettier मामले में दिखता है)।',
        distractorAnalysis: {
          1: {
            trapName: 'Biconditional Collapse',
            whyTempting:
              'Treats Aptness as mere conjunction of Accuracy and Adroitness.',
            refutation:
              'Ignores the causal-explanatory **“because of”** nexus needed to defeat Gettier luck.',
          },
          2: {
            trapName: 'Infallible Adroitness Error',
            whyTempting:
              'Assumes skilled performances never miss.',
            refutation:
              'Even an adroit archer can miss (`Adr ⊬ Acc`), and an apt belief *must* be accurate (`Apt ⇒ Acc`).',
          },
          3: {
            trapName: 'Mere True Belief = Aptness',
            whyTempting:
              'Confuses Accuracy with Aptness.',
            refutation:
              'A lucky guess is Accurate (`Acc`) without being Adroit or Apt.',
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
        topic: 'Duncan Pritchard (2016): Modal Epistemic Risk vs. Probability',
        sourceAnchor: 'Duncan Pritchard (2016), “Epistemic Risk”, Journal of Philosophy 113(11): 550–571',
        stem: 'What is **Duncan Pritchard’s (`2016`)** central thesis in *“Epistemic Risk”* regarding how epistemic risk ought to be understood?',
        stemHi: '*“Epistemic Risk”* में **Duncan Pritchard (`2016`)** का मुख्य सिद्धांत क्या है कि epistemic risk को कैसे समझा जाना चाहिए?',
        options: [
          'Epistemic risk is strictly identical to **subjective Bayesian probability** of error (`high odds = high risk`).',
          'Epistemic risk must be analyzed **modally (`how close error worlds lie`)** rather than purely **probabilistically**, explaining why lottery beliefs (`low odds of winning`) still carry high epistemic risk.',
          'Epistemic risk applies exclusively to **moral actions** and plays no role in analyzing knowledge or safety.',
          'Epistemic risk is eliminated completely once an agent exercises **Zagzebskian truth-motivation**.',
        ],
        optionsHi: [
          'Epistemic risk गलती की **सांख्यिकीय Bayesian संभावना** (`ज्यादा चांस = ज्यादा जोखिम`) के बिल्कुल बराबर है।',
          'Epistemic risk को केवल **सांख्यिकीय** के बजाय **modally (`गलती वाली दुनिया कितनी करीब है`)** समझा जाना चाहिए, जो बताता है कि कम संभावना के बावजूद लॉटरी विश्वासों में भारी जोखिम क्यों है।',
          'Epistemic risk केवल **नैतिक कर्मों** पर लागू होती है और ज्ञान या सुरक्षा में इसकी कोई भूमिका नहीं है।',
          'जब कोई व्यक्ति **Zagzebski की truth-motivation** अपनाता है, तो epistemic risk पूरी तरह खत्म हो जाती है।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Pritchard (`2016`)** proves that probabilistic accounts fail (`e.g., 1-in-10,000,000 Lottery beliefs carry tiny error probability yet remain unsafe/high-risk because a winning world is **modally very close**`). Therefore, **epistemic risk is fundamentally modal**.',
        teachingTakeaway:
          '**Pritchard (`2016`):** **Epistemic Risk = Modal Closeness of Error Worlds**, NOT bare statistical probability.',
        explanationHi:
          'Pritchard (`2016`) लॉटरी के उदाहरण से दिखाते हैं कि 1 करोड़ में से 1 जीतने की सांख्यिकीय संभावना बहुत कम होने पर भी जीत वाली दुनिया **modally बहुत करीब** होती है। इसलिए epistemic risk एक modal घटना है, न कि केवल आंकड़ों का खेल।',
        distractorAnalysis: {
          0: {
            trapName: 'Probabilistic Identification Trap',
            whyTempting:
              'Everyday finance defines risk probabilistically.',
            refutation:
              'Pritchard’s core argument explicitly refutes the **probabilistic account of risk** using modal counterexamples.',
          },
          2: {
            trapName: 'Domain Exclusion Error',
            whyTempting:
              'Assumes “risk” is strictly ethical/practical.',
            refutation:
              'Pritchard (`2016`) develops **epistemic risk** directly inside epistemology to refine **Anti-Luck / Safety**.',
          },
          3: {
            trapName: 'Pure Responsibilist Shortcut',
            whyTempting:
              'Conflates Pritchard’s modal safety with Zagzebski’s motivational virtue.',
            refutation:
              'Even an ideally truth-motivated lottery player cannot eliminate modal error closeness!',
          },
        },
      },
      {
        id: 'u2_q2',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Jennifer Lackey (2009): Chicago Visitor & Creationist Teacher',
        sourceAnchor: 'Jennifer Lackey (2009), “Knowledge and Credit”, Philosophical Studies 142(1): 27–42',
        stem: 'What distinct theoretical challenge does **Jennifer Lackey’s (`2009`)** **Chicago Visitor (`Morris`)** case pose to **Greco’s and Sosa’s Credit Theory** of knowledge?',
        stemHi: '**Jennifer Lackey (`2009`)** का **Chicago Visitor (`Morris`)** मामला **Greco और Sosa की Credit Theory** के सामने कौन सी अलग चुनौती रखता है?',
        options: [
          'It proves that **no one can ever gain knowledge from testimony**, validating skepticism about other minds.',
          'It shows that Morris knows where the Sears Tower is ONLY because Morris independently verified city maps prior to asking.',
          'It demonstrates **testimonial knowledge without primary hearer-credit**: Morris knows where the Sears Tower is, yet almost all cognitive credit belongs to the **reliable passerby**, not Morris.',
          'It proves that Morris’s true belief fails knowledge solely because of **Fake Barn environmental luck**.',
        ],
        optionsHi: [
          'यह साबित करता है कि **कोई भी गवाही (testimony) से कभी ज्ञान नहीं पा सकता**, जो दूसरे मनों पर संदेह को सही ठहराता है।',
          'यह दिखाता है कि Morris को Sears Tower का पता केवल इसलिए पता चलता है क्योंकि उसने पूछने से पहले शहर के नक्शे खुद जांचे थे।',
          'यह **बिना मुख्य श्रोता-श्रेय के testimonial knowledge** दिखाता है: Morris को पता पता चल जाता है, लेकिन लगभग सारा बौद्धिक श्रेय **विश्वसनीय राहगीर** को जाता है, Morris को नहीं।',
          'यह साबित करता है कि Morris का सच विश्वास केवल **Fake Barn environmental luck** के कारण ज्ञान नहीं बन पाता।',
        ],
        correctIndex: 2,
        correctExplanation:
          'In **Lackey (`2009`)**, **Morris (`Chicago Visitor`)** asks the first passerby (`a reliable local`) for Sears Tower directions and gains knowledge—yet attributing primary credit to Morris’s minimal passive reception rather than the passerby distorts explanation, refuting strong **credit necessity**.',
        teachingTakeaway:
          '**Lackey (`2009`):** **Chicago Visitor (`Morris`)** = testimonial knowledge *without* primary hearer-credit; **Creationist Teacher (`Stella`)** = testimonial transmission *without* speaker belief.',
        explanationHi:
          'Lackey (`2009`) के Morris मामले में राहगीर से पूछकर ज्ञान तो मिल जाता है, लेकिन श्रेय की भाषा में लगभग सारा काम राहगीर का होता है। इससे साबित होता है कि ज्ञान के लिए खुद विश्वास करने वाले को मुख्य श्रेय मिलना जरूरी नहीं है।',
        distractorAnalysis: {
          0: {
            trapName: 'Testimonial Skepticism Trap',
            whyTempting:
              'Assumes Lackey rejects testimony.',
            refutation:
              'Lackey *defends* Morris’s testimonial knowledge precisely to show the **Credit View** falsely excludes it!',
          },
          1: {
            trapName: 'Fact-Alteration Trap',
            whyTempting:
              'Tries to rescue Greco by adding map-checking.',
            refutation:
              'Morris specifically trusts the **very first random passerby** without independent map verification.',
          },
          3: {
            trapName: 'Environmental Luck Confusion',
            whyTempting:
              'Mixes Pritchard’s Fake Barns with Lackey’s testimony.',
            refutation:
              'The Chicago Visitor scenario involves zero environmental barn-facade deception—its issue is **credit asymmetry**.',
          },
        },
      },
      {
        id: 'u2_q3',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Intervening vs. Environmental Luck in Virtue Reliabilism',
        sourceAnchor: 'Duncan Pritchard (2016), “Epistemic Risk”, pp. 550–571',
        stem: '**Assertion [A]:** **Environmental epistemic luck (`Fake Barn County`)** poses a uniquely severe problem for pure **Virtue Reliabilism** that **intervening luck (`standard Gettier cases`)** does not.\n**Reason [R]:** In environmental luck cases, nothing disrupts the causal-explanatory connection between the agent’s cognitive ability and the true belief (`first-order aptness remains intact`), yet the belief remains modally unsafe due to nearby false-belief worlds.',
        stemHi: '**Assertion [A]:** **Environmental epistemic luck (`Fake Barn County`)** शुद्ध **Virtue Reliabilism** के लिए एक ऐसी गंभीर समस्या है जो **intervening luck (`सामान्य Gettier मामले`)** में नहीं दिखती।\n**Reason [R]:** Environmental luck में व्यक्ति की क्षमता और सच विश्वास के बीच का कारणात्मक रिश्ता नहीं टूटता (`पहले स्तर की aptness बनी रहती है`), लेकिन पास की गलत-विश्वास वाली दुनियाओं के कारण विश्वास modally असुरक्षित रहता है।',
        options: [
          '[A] is true, but [R] is false.',
          '[A] is false, and [R] is true.',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, और [R] सही है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की सही व्याख्या नहीं है।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Pritchard distinguishes **intervening luck** (`disrupting ability-to-truth—easily handled by Sosa/Greco`) from **environmental luck** (`leaving ability-to-truth intact yet placing error right next door`), proving pure ability accounts need an explicit **modal Anti-Risk / Safety** clause.',
        teachingTakeaway:
          '**Environmental Luck (`Fake Barns`):** Ability hits truth cleanly (`Aptness intact!`), yet **Modal Safety fails** (`high epistemic risk`).',
        explanationHi:
          'दोनों कथन सही हैं और आपस में जुड़े हैं। Intervening luck में क्षमता और सच का रिश्ता टूटता है जिसे Greco/Sosa संभाल लेते हैं; लेकिन Fake Barn जैसे environmental luck में क्षमता बिल्कुल सही काम करती है फिर भी बगल में नकली खलिहान होने से विश्वास सुरक्षित (safe) नहीं रहता।',
        distractorAnalysis: {
          0: {
            trapName: 'Missing Mechanism',
            whyTempting:
              'Agrees Fake Barns challenge reliabilism yet misunderstands why.',
            refutation:
              '[R] states the exact structural reason why ability remains intact while safety fails.',
          },
          1: {
            trapName: 'Over-Trusting Pure Reliabilism',
            whyTempting:
              'Assumes “because of ability” blocks Fake Barns effortlessly.',
            refutation:
              'Pritchard demonstrates Henry’s vision *does* cause his true belief normally—only the surrounding facades create modal risk.',
          },
          2: {
            trapName: 'Disconnected Reasoning',
            whyTempting:
              'Underestimates how directly [R] explains [A].',
            refutation:
              'Intact aptness + violated modal safety (`[R]`) is *precisely* why environmental luck defeats pure ability accounts (`[A]`).',
          },
        },
      },
      {
        id: 'u2_q4',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Creationist Teacher (`Stella`), ALVE & Credit Replies',
        sourceAnchor: 'Lackey (2009), pp. 27–42; Pritchard (2016), pp. 550–571',
        stem: 'Audit three theses from **Unit 2 (`Luck, Risk, and Testimony`)**:\n(I) In **Jennifer Lackey’s (`2009`) Creationist Teacher (`Stella`)** case, students can acquire testimonial **knowledge** of evolution from Stella even though Stella personally **disbelieves** evolution and lacks personal cognitive credit for it.\n(II) **Pritchard’s Anti-Luck Virtue Epistemology (`ALVE`)** combines a **cognitive ability condition** with an independent **modal anti-luck / anti-risk (`safety`) condition**.\n(III) **Jennifer Lackey (`2009`)** agrees with **Greco (`2012`)** that weakening “creditable to S” to allow *partial* passive hearer credit saves the Credit Theory cleanly without trivializing knowledge’s value.\nWhich statements are accurate?',
        stemHi: '**Unit 2 (`Luck, Risk, and Testimony`)** के तीन सिद्धांतों की जांच करें:\n(I) **Jennifer Lackey (`2009`) के Creationist Teacher (`Stella`)** मामले में छात्र Stella से विकासवाद का **ज्ञान** पा सकते हैं, भले ही Stella खुद उस पर **विश्वास न करती हो**।\n(II) **Pritchard की Anti-Luck Virtue Epistemology (`ALVE`)** एक **cognitive ability condition** को एक स्वतंत्र **modal safety condition** के साथ जोड़ती है।\n(III) **Jennifer Lackey (`2009`)** **Greco (`2012`)** से सहमत हैं कि श्रोता को *थोड़ा सा* निष्क्रिय श्रेय देने से Credit Theory बिना किसी नुकसान के बच जाती है।\nकौन से कथन सही हैं?',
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
          '(I) accurately states Lackey’s **Creationist Teacher (`Stella`)** refutation of belief/virtue-transmission models, and (II) captures Pritchard’s two-pillar **ALVE** synthesis. (III) is false: Lackey explicitly argues that diluting “credit” to any trivial listener monitoring **destroys** the Credit View’s explanatory power!',
        teachingTakeaway:
          '**Lackey (`2009`):** Diluting credit to trivial monitoring **trivializes the Credit Theory**; **Pritchard:** **ALVE = Cognitive Ability + Modal Safety/Anti-Risk**.',
        explanationHi:
          '(I) Stella मामले को और (II) Pritchard के ALVE मॉडल को सही दिखाते हैं। (III) गलत है क्योंकि Lackey साफ कहती हैं कि श्रेय को इतना हल्का करना (जैसे सिर्फ ध्यान से सुनने का श्रेय देना) Credit Theory को मामूली और बेमतलब बना देता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Omitted ALVE Synthesis',
            whyTempting:
              'Recognized Stella clearly yet overlooked Pritchard’s positive view.',
            refutation:
              '(II) is Pritchard’s flagship constructive solution combining ability + modal safety.',
          },
          2: {
            trapName: 'Inverted Lackey Dialectical Stance',
            whyTempting:
              'Remembered Greco’s partial-credit defense and attributed agreement to Lackey.',
            refutation:
              'Lackey (`2009`) attacks partial-credit weakening via a sharp dilemma against triviality.',
          },
          3: {
            trapName: 'Over-Inclusive Consensus',
            whyTempting:
              'Mistook Greco’s reply for Lackey’s concession.',
            refutation:
              'Lackey rejects weak credit replies unambiguously.',
          },
        },
      },
      {
        id: 'u2_q5',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Modal Safety / Anti-Risk vs. Probabilistic Error',
        sourceAnchor: 'Duncan Pritchard (2016), “Epistemic Risk”, pp. 550–571',
        stem: 'Let `Safe(B)` mean: *In all modally close possible worlds where S forms belief B on the same basis M, B is true (`¬◇_close (B_M ∧ ¬p)`)*, and let `LowProb(¬p)` mean *the statistical probability of error is < 0.0001*. Under **Pritchard’s (`2016`)** modal analysis of epistemic risk, which logical relation holds?',
        stemHi: 'मान लें `Safe(B)` का मतलब है: *सभी modally करीब दुनियाओं में जहां S उसी आधार M पर विश्वास B बनाता है, B सच होता है (`¬◇_close (B_M ∧ ¬p)`)*, और `LowProb(¬p)` का मतलब है *गलती की सांख्यिकीय संभावना < 0.0001 है*। **Pritchard (`2016`)** के modal जोखिम विश्लेषण के अनुसार कौन सा तार्किक संबंध सही है?',
        options: [
          '`LowProb(¬p) → Safe(B)` universally (`low statistical odds guarantee low modal epistemic risk`).',
          '`LowProb(¬p) ⊬ Safe(B)`, as demonstrated by **Lottery beliefs** (`statistically tiny odds of winning, yet modally close error worlds`).',
          '`Safe(B) → LowProb(¬p)` fails strictly because all safe beliefs have 50% error probability.',
          '`Safe(B)` is identical to **Nozick’s Sensitivity** (`¬p □→ ¬B(p)`) across all worlds.',
        ],
        optionsHi: [
          '`LowProb(¬p) → Safe(B)` सार्वभौम रूप से (`कम आंकड़े कम modal जोखिम की गारंटी देते हैं`)।',
          '`LowProb(¬p) ⊬ Safe(B)`, जैसा कि **लॉटरी विश्वासों** (`जीतने की सांख्यिकीय संभावना बहुत कम, फिर भी गलती की दुनिया बहुत करीब`) से दिखता है।',
          '`Safe(B) → LowProb(¬p)` इसलिए फेल होता है क्योंकि सभी सुरक्षित विश्वासों में 50% गलती की संभावना होती है।',
          '`Safe(B)` सभी दुनियाओं में **Nozick की Sensitivity** (`¬p □→ ¬B(p)`) के बिल्कुल बराबर है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Pritchard (`2016`) uses **Lotteries** (`and Fake Barns / low-probability Russian roulette`) to show **`LowProb(¬p)` does NOT entail `Safe(B)`**: a 1-in-10,000,000 lottery win sits only a tiny modal tweak away, creating **high modal epistemic risk** despite tiny statistical odds!',
        teachingTakeaway:
          '**Modal vs. Probabilistic:** `Low Statistical Probability ⊬ Low Modal Risk / Safety` (**Lottery Paradigm**).',
        explanationHi:
          'Pritchard (`2016`) लॉटरी के उदाहरण से साबित करते हैं कि गलती की सांख्यिकीय संभावना बहुत कम होने (`LowProb(¬p)`) से विश्वास सुरक्षित (`Safe(B)`) नहीं हो जाता, क्योंकि विजेता टिकट वाली दुनिया बस एक छोटे से बदलाव दूर (modally close) होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Probabilist Conflation',
            whyTempting:
              'Assumes 99.9999% odds automatically mean “safe”.',
            refutation:
              'Refuted directly by **Lottery beliefs** in Pritchard (`2016`).',
          },
          2: {
            trapName: 'Absurd Error-Rate Claim',
            whyTempting:
              'Misreads Safety’s direction.',
            refutation:
              'Modally safe beliefs do not carry 50% error probability!',
          },
          3: {
            trapName: 'Safety–Sensitivity Equivocation',
            whyTempting:
              'Lumps modal anti-luck conditions together.',
            refutation:
              '**Safety** (`if you believe p, p holds in close worlds`) differs sharply from **Sensitivity** (`if ¬p, wouldn’t believe p`).',
          },
        },
      },

      // =======================================================================
      // UNIT 3 MCQs (correctIndex: 2, 3, 0, 1, 2)
      // =======================================================================
      {
        id: 'u3_q1',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Linda Zagzebski (2000): The Espresso Machine Swamping Argument',
        sourceAnchor: 'Linda Zagzebski (2000), “From Reliabilism to Virtue Epistemology”, pp. 141–151',
        stem: 'What does **Linda Zagzebski’s (`2000`)** **Espresso Machine analogy** demonstrate against **Pure Process Reliabilism**?',
        stemHi: '**Linda Zagzebski (`2000`)** का **Espresso Machine उदाहरण** **Pure Process Reliabilism** के खिलाफ क्या साबित करता है?',
        options: [
          'Reliable espresso machines produce tastier coffee, proving reliable cognitive faculties are intrinsically virtuous.',
          'Since coffee taste is subjective, knowledge has no objective value above false belief.',
          'Once **truth (`the good cup of espresso`)** is already achieved, the purely instrumental value of a **reliable source** adds **zero surplus value**—so Pure Reliabilism fails Plato’s *Meno* Value Problem.',
          'Truth itself has only instrumental value, whereas cognitive reliability is the sole intrinsic epistemic good.',
        ],
        optionsHi: [
          'विश्वसनीय एस्प्रेसो मशीनें ज्यादा स्वादिष्ट कॉफी बनाती हैं, जो साबित करता है कि विश्वसनीय इंद्रियां अपने आप में सद्गुण हैं।',
          'चूंकि कॉफी का स्वाद व्यक्तिपरक है, इसलिए झूठे विश्वास के ऊपर ज्ञान का कोई वस्तुनिष्ठ मूल्य नहीं है।',
          'एक बार **सच (`बढ़िया एस्प्रेसो का कप`)** मिल जाने के बाद, एक **विश्वसनीय स्रोत** का केवल साधन वाला मूल्य **शून्य अतिरिक्त मूल्य** जोड़ता है—इसलिए Pure Reliabilism Plato की *Meno* Value Problem में फेल हो जाती है।',
          'सच का मूल्य केवल साधन के रूप में है, जबकि बौद्धिक विश्वसनीयता एकमात्र आंतरिक अच्छाई है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'In **Zagzebski (`2000`)**, a reliable espresso machine’s value is purely **instrumental** (`good only for producing good espresso`). Once an equally delicious espresso is already in the cup, its reliable origin adds no extra value (`swamped by truth`), leaving Pure Reliabilism unable to explain why **knowledge outvalues mere true belief**!',
        teachingTakeaway:
          '**Zagzebski (`2000`):** Instrumental **reliability** gets **swamped** once **truth** is already obtained (`Meno Value Problem`).',
        explanationHi:
          'Zagzebski (`2000`) दिखाती हैं कि जैसे बढ़िया कॉफी हाथ में आने के बाद इस बात से कॉफी की कीमत नहीं बढ़ती कि मशीन कितनी विश्वसनीय थी, वैसे ही सच मिल जाने के बाद विश्वसनीयता कोई अतिरिक्त मूल्य नहीं जोड़ती (swamping)—जिससे ज्ञान को केवल सच से बेहतर नहीं बताया जा सकता।',
        distractorAnalysis: {
          0: {
            trapName: 'Reversed Analogy Trap',
            whyTempting:
              'Assumes reliable machines *must* make the final cup more valuable.',
            refutation:
              'Zagzebski explicitly holds Cup A (`reliable machine`) and Cup B (`unreliable machine, identically tasty coffee`) have **equal value**!',
          },
          1: {
            trapName: 'Subjectivist Misreading',
            whyTempting:
              'Projects taste-relativism onto Zagzebski.',
            refutation:
              'Zagzebski upholds objective epistemic value—she uses the analogy to demand **virtuous character motivation**!',
          },
          3: {
            trapName: 'Value Inversion',
            whyTempting:
              'Swaps truth and reliability’s roles.',
            refutation:
              'For Pure Reliabilism, **truth** is the intrinsic goal and **reliability** is purely instrumental—that’s why reliability gets swamped!',
          },
        },
      },
      {
        id: 'u3_q2',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Zagzebski’s (2000) Dual-Component Virtue Responsibilism',
        sourceAnchor: 'Linda Zagzebski (2000), “From Reliabilism to Virtue Epistemology”, pp. 141–151',
        stem: 'According to **Linda Zagzebski (`2000`)**, which **two essential components** must every genuine **intellectual virtue** unite to solve *both* the Value Problem and Gettier cases?',
        stemHi: '**Linda Zagzebski (`2000`)** के अनुसार, Value Problem और Gettier दोनों को हल करने के लिए हर असली **बौद्धिक सद्गुण (intellectual virtue)** में कौन से **दो जरूरी हिस्से** होने चाहिए?',
        options: [
          'Cartesian indubitable certainty **and** Bayesian probabilistic coherence.',
          'Innately wired visual sharpness **and** complete absence of environmental Fake Barns.',
          'Collective institutional consensus **and** pragmatic conversational salience.',
          'An internal **motivational component (`love of truth / cognitive contact with reality`)** **and** an external **reliable success component**.',
        ],
        optionsHi: [
          'Cartesian अचूक निश्चितता **और** Bayesian संभाव्य सुसंगतता।',
          'जन्मजात तेज नजर **और** आसपास Fake Barns की पूरी अनुपस्थिति।',
          'सामूहिक संस्थागत सहमति **और** बातचीत की व्यावहारिक प्रमुखता।',
          'एक आंतरिक **प्रेरणा वाला हिस्सा (`सच से प्रेम / हकीकत से संज्ञानात्मक संपर्क`)** **और** एक बाहरी **विश्वसनीय सफलता वाला हिस्सा**।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Zagzebski (`2000`)** models intellectual virtues as Aristotelian character traits uniting **(1) truth-motivation** (`conferring intrinsic admirable value solving *Meno*`) with **(2) reliable success** (`reaching truth *because of* virtuous agency, defeating Gettier luck`).',
        teachingTakeaway:
          '**Zagzebski’s (`2000`) Formula:** Intellectual Virtue = **Truth-Motivation (`intrinsic value`) + Reliable Success (`truth-tracking`)**.',
        explanationHi:
          'Zagzebski (`2000`) बौद्धिक सद्गुणों को अरिस्टोटल के चरित्र गुणों जैसा मानती हैं जिनमें (1) **truth-motivation** (जो *Meno* के लिए अतिरिक्त आंतरिक मूल्य देती है) और (2) **reliable success** (जो Gettier को रोककर सच तक पहुंचाती है) दोनों शामिल होते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Cartesian–Bayesian Mix',
            whyTempting:
              'Uses classic internalist criteria.',
            refutation:
              'Zagzebski develops a **neo-Aristotelian character virtue** theory, not Cartesian foundationalism or Bayesianism.',
          },
          1: {
            trapName: 'Pure Faculty Reliabilism',
            whyTempting:
              'Describes Greco/Pritchard rather than Zagzebski.',
            refutation:
              'Zagzebski explicitly shifts *from* sub-personal faculties *to* motivated **character traits** (`open-mindedness, courage`).',
          },
          2: {
            trapName: 'Cross-Unit Mashup',
            whyTempting:
              'Combines Unit 1 (`Gardiner`) and Unit 4 (`Jarczewski & Riggs`).',
            refutation:
              'Neither defines Zagzebski’s 2000 dual-component character structure.',
          },
        },
      },
      {
        id: 'u3_q3',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Berit Brogaard (2023): Epistemic Responsibility Inside Externalism',
        sourceAnchor: 'Berit Brogaard (2023), “Virtue Epistemology and Epistemic Responsibility”, pp. 213–246',
        stem: '**Assertion [A]:** **Berit Brogaard (`2023`)** argues that even **externalist virtue reliabilists (`like Greco and Sosa`)** cannot consistently exclude **epistemic responsibility** and truth-motivation from their accounts of knowledge.\n**Reason [R]:** Purely causal faculty attribution cannot distinguish genuinely virtuous epistemic credit from blind cognitive performance (`ignoring defeaters or showing indifference to truth`), silently relying on agent-level responsibility.',
        stemHi: '**Assertion [A]:** **Berit Brogaard (`2023`)** तर्क देती हैं कि **externalist virtue reliabilists (`जैसे Greco और Sosa`)** भी अपने ज्ञान के सिद्धांत से **epistemic responsibility** और truth-motivation को बाहर नहीं रख सकते।\n**Reason [R]:** केवल कारणात्मक इंद्रिय-क्षमता सच्चे बौद्धिक श्रेय को लापरवाह या सच के प्रति उदासीन प्रदर्शन से अलग नहीं कर सकती, और चुपचाप कर्ता के स्तर की जिम्मेदारी पर निर्भर रहती है।',
        options: [
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, and [R] is true.',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है।',
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, और [R] सही है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की सही व्याख्या नहीं है।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Brogaard (`2023`)** examines the residual divide between reliabilists and responsibilists inside *Externalism about Knowledge*, demonstrating that Greco and Sosa are forced to concede **truth-motivational components** and **epistemic responsibility** beyond purely causal faculty attribution.',
        teachingTakeaway:
          '**Brogaard (`2023`):** Pure causal ability attribution leaves a normative gap—even externalist virtue reliabilism needs **epistemic responsibility** and **truth-motivation**.',
        explanationHi:
          'दोनों कथन सही हैं और आपस में जुड़े हैं। Brogaard (`2023`) दिखाती हैं कि अगर कोई व्यक्ति सबूतों या defeaters को अनदेखा करे, तो केवल मशीनी क्षमता उसे ज्ञान का श्रेय नहीं दिला सकती—इसलिए externalism के भीतर भी जिम्मेदारी और सच की प्रेरणा जरूरी है।',
        distractorAnalysis: {
          1: {
            trapName: 'Missed Brogaard’s Diagnosis',
            whyTempting:
              'Remembers Brogaard bridges reliabilism and responsibility yet misses the causal-gap reason.',
            refutation:
              '[R] accurately captures why Brogaard finds pure causal ability attribution insufficient.',
          },
          2: {
            trapName: 'Hard-Line Reliabilist Dogma',
            whyTempting:
              'Assumes Greco/Sosa successfully banished character motivation forever.',
            refutation:
              'Brogaard (`2023`) specifically challenges that reliabilist claim.',
          },
          3: {
            trapName: 'Severed Explanation',
            whyTempting:
              'Treats [A] and [R] as unrelated points.',
            refutation:
              '[R] directly provides the argumentative foundation for [A].',
          },
        },
      },
      {
        id: 'u3_q4',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Reliabilism vs. Responsibilism & Value Debates (Unit 3 Synthesis)',
        sourceAnchor: 'Linda Zagzebski (2000), pp. 141–151; Berit Brogaard (2023), pp. 213–246',
        stem: 'Evaluate three claims regarding **Unit 3 (`Responsibilist Approach to Virtue Epistemology`)**:\n(I) **Zagzebski (`2000`)** argues that **Virtue Responsibilism** treats intellectual virtues as **moral-style acquired character traits** (`e.g., intellectual courage, open-mindedness`), rather than sub-personal faculties like 20/20 vision.\n(II) A classic reliabilist objection against **Zagzebski (`2000`)** warns that demanding character virtues risks setting too high a bar for **simple perceptual or infant knowledge**.\n(III) **Berit Brogaard (`2023`)** concludes that **epistemic responsibility** requires total **doxastic voluntarism** (`freely choosing beliefs at will`) and therefore makes externalism impossible.\nWhich statements hold accurately?',
        stemHi: '**Unit 3 (`Responsibilist Approach to Virtue Epistemology`)** के बारे में तीन दावों का मूल्यांकन करें:\n(I) **Zagzebski (`2000`)** तर्क देती हैं कि **Virtue Responsibilism** बौद्धिक गुणों को 20/20 दृष्टि जैसी शारीरिक क्षमताओं के बजाय **नैतिक-शैली के अर्जित चरित्र गुणों** (`जैसे बौद्धिक साहस, खुला दिमाग`) के रूप में देखती है।\n(II) **Zagzebski (`2000`)** के खिलाफ एक आम reliabilist आपत्ति चेतावनी देती है कि चरित्र गुण मांगने से **सरल इंद्रिय ज्ञान या शिशुओं के ज्ञान** के लिए पैमाना बहुत ऊंचा हो जाएगा।\n(III) **Berit Brogaard (`2023`)** निष्कर्ष निकालती हैं कि **epistemic responsibility** के लिए पूरी **doxastic voluntarism** (`इच्छा से विश्वास चुनना`) जरूरी है और इसलिए externalism असंभव है।\nकौन से कथन सही हैं?',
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
          '(I) accurately summarizes Zagzebski’s shift to character traits, and (II) states the textbook reliabilist objection (`perception/infants`). (III) is false: **Brogaard (`2023`)** integrates **epistemic responsibility** compatibly with **externalist constraints**, without requiring radical doxastic voluntarism.',
        teachingTakeaway:
          '**Unit 3 Nuance:** Zagzebski’s **character virtues** face the *infant/perception bar* objection; Brogaard reconciles **epistemic responsibility** with **externalism** without absurd voluntarism.',
        explanationHi:
          '(I) Zagzebski के चरित्र गुणों और (II) शिशु/इंद्रिय ज्ञान वाली आपत्ति को सही दिखाते हैं। (III) गलत है क्योंकि Brogaard (`2023`) बिना इच्छा से विश्वास चुनने की शर्त रखे ही **epistemic responsibility** को **externalism** के साथ जोड़ देती हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Omitted Infant/Perception Objection',
            whyTempting:
              'Focused on Zagzebski’s positive definition.',
            refutation:
              '(II) is the single most famous reliabilist (`Sosa/Greco`) critique of character responsibilism.',
          },
          2: {
            trapName: 'Misread Brogaard’s Externalism',
            whyTempting:
              'Assumed “responsibility” implies strict voluntary choice and anti-externalism.',
            refutation:
              'Brogaard writes *inside* `Externalism about Knowledge` (`2023`), showing responsibility fits externalist truth-tracking!',
          },
          3: {
            trapName: 'Voluntarist Trap in (III)',
            whyTempting:
              'Conflated epistemic accountability with voluntary action choice.',
            refutation:
              'Responsibility tracks defeater-sensitivity and epistemic care, not choosing beliefs at will.',
          },
        },
      },
      {
        id: 'u3_q5',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Structure of Zagzebski’s Swamping Argument',
        sourceAnchor: 'Linda Zagzebski (2000), pp. 141–151',
        stem: 'Let `V(X)` denote epistemic value, `T` = true belief, `R` = reliable cognitive process, and `M` = intrinsically valuable truth-motivation (`virtuous character`). Which formal premise expresses **Zagzebski’s (`2000`) Swamping Principle** defeating Pure Reliabilism?',
        stemHi: 'मान लें `V(X)` बौद्धिक मूल्य है, `T` = सच विश्वास, `R` = विश्वसनीय प्रक्रिया, और `M` = आंतरिक रूप से मूल्यवान सच की प्रेरणा (`सद्गुणी चरित्र`)। Pure Reliabilism को हराने वाला **Zagzebski (`2000`) का Swamping Principle** किस सूत्र से दिखता है?',
        options: [
          '`V(R ∧ T) > V(T)` whenever `R` is purely instrumental toward `T`.',
          '`V(M ∧ T) = V(T)` because truth always swamps character motivation too.',
          'If `V(R)` is *purely instrumental* toward `T`, then conditional on `T` obtaining, `V(R ∧ T) = V(T)`—whereas adding non-instrumental `M` yields `V(M ∧ R ∧ T) > V(T)`.',
          '`V(R) > V(T)` even when `R` produces a false belief (`¬T`).',
        ],
        optionsHi: [
          '`V(R ∧ T) > V(T)` जब भी `R` केवल `T` के लिए एक साधन हो।',
          '`V(M ∧ T) = V(T)` क्योंकि सच हमेशा चरित्र प्रेरणा को भी दबा देता है।',
          'यदि `V(R)` केवल `T` के लिए *साधन* है, तो `T` मिलने पर `V(R ∧ T) = V(T)`—जबकि गैर-साधन `M` जोड़ने पर `V(M ∧ R ∧ T) > V(T)` होता है।',
          '`V(R) > V(T)` तब भी जब `R` एक गलत विश्वास (`¬T`) पैदा करे।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Purely instrumental reliability `R` adds **zero** value once `T` obtains (`V(R ∧ T) = V(T)` — **Swamping**). Only **intrinsically admirable truth-motivation `M`** (`Zagzebski’s character virtue`) prevents swamping and explains why `V(Knowledge) > V(Mere True Belief)`.',
        teachingTakeaway:
          '**Swamping Logic:** `Instrumental R + T = T` (`no surplus`); `Intrinsic M + R + T > T` (`Meno solved!`).',
        explanationHi:
          'साधन वाली विश्वसनीयता `R` सच `T` मिलने के बाद कोई अतिरिक्त मूल्य नहीं जोड़ती (`V(R ∧ T) = V(T)` — Swamping)। केवल आंतरिक रूप से सराहनीय सच-प्रेरणा `M` ही ज्ञान के मूल्य को केवल सच विश्वास से ऊपर उठाती है।',
        distractorAnalysis: {
          0: {
            trapName: 'Denying Swamping',
            whyTempting:
              'States the naive intuition Zagzebski proves false for pure reliabilism.',
            refutation:
              'Pure instrumental value *cannot* boost the value of an already achieved end-product (`espresso`).',
          },
          1: {
            trapName: 'Swamping Motivation Error',
            whyTempting:
              'Assumes nothing can ever add value to truth.',
            refutation:
              'Truth-motivation `M` has **intrinsic** moral-epistemic worth, so it is **not** swamped by truth!',
          },
          3: {
            trapName: 'Anti-Truth Absurdity',
            whyTempting:
              'Confuses reliability’s value with falsity.',
            refutation:
              'Under reliabilism, reliability’s value is *derived* from truth—it cannot outrank truth itself.',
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
        topic: 'Jason Baehr (2015): Character Virtues, Epistemic Agency & Reflective Knowledge',
        sourceAnchor: 'Jason Baehr (2015), “Character Virtues, Epistemic Agency, and Reflective Knowledge”, pp. 74–87',
        stem: 'What central bridge does **Jason Baehr (`2015`)** establish in *“Character Virtues, Epistemic Agency, and Reflective Knowledge”*?',
        stemHi: '*“Character Virtues, Epistemic Agency, and Reflective Knowledge”* में **Jason Baehr (`2015`)** कौन सा मुख्य पुल बनाते हैं?',
        options: [
          'Character virtues apply solely to moral philanthropy and have zero connection to knowledge of any kind.',
          'Reflective knowledge is identical to passive sub-personal eyesight (`requiring no epistemic agency`).',
          'Epistemic agency undermines reflective knowledge because active deliberation always biases perception.',
          'Character virtues (`open-mindedness, thoroughness, courage`) are central exercises of **epistemic agency** that play a vital role in achieving **reflective knowledge**.',
        ],
        optionsHi: [
          'चरित्र गुण केवल नैतिक परोपकार पर लागू होते हैं और उनका किसी भी तरह के ज्ञान से कोई संबंध नहीं है।',
          'Reflective knowledge निष्क्रिय शारीरिक दृष्टि के बिल्कुल बराबर है (`जिसमें किसी epistemic agency की जरूरत नहीं`)।',
          'Epistemic agency reflective knowledge को कमजोर करती है क्योंकि सक्रिय सोच हमेशा धारणा को पक्षपाती बनाती है।',
          'चरित्र गुण (`खुला दिमाग, गहराई, साहस`) **epistemic agency** के मुख्य प्रयोग हैं जो **reflective knowledge** पाने में अहम भूमिका निभाते हैं।',
        ],
        correctIndex: 3,
        correctExplanation:
          '**Baehr (`2015`)** rejects marginalizing character virtues as mere ethical side-dishes, demonstrating that **epistemic agency** (`actively directing inquiry, weighing evidence, checking defeaters`) integrates **character virtues** directly into the earning of **reflective knowledge**.',
        teachingTakeaway:
          '**Baehr (`2015`):** **Character Virtues** guide active **Epistemic Agency** inside **Reflective Knowledge**.',
        explanationHi:
          'Baehr (`2015`) चरित्र गुणों को ज्ञान से बाहर मानने की सोच को नकारते हैं और दिखाते हैं कि जांच को सक्रिय रूप से चलाने (**epistemic agency**) के जरिए चरित्र गुण सीधे **reflective knowledge** में काम आते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Responsibilist Stereotype',
            whyTempting:
              'Echoes reliabilist dismissal of character virtues.',
            refutation:
              'Baehr (`2015`) explicitly argues *against* isolating character virtues from core epistemology.',
          },
          1: {
            trapName: 'Animal-Reflective Collapse',
            whyTempting:
              'Conflates basic passive perception with reflective knowledge.',
            refutation:
              'Baehr spotlights *active epistemic agency* precisely to distinguish reflective inquiry from passive faculty firing.',
          },
          2: {
            trapName: 'Anti-Agency Paradox',
            whyTempting:
              'Assumes conscious agency introduces bias.',
            refutation:
              'Virtuous agency corrects bias via intellectual humility and fairness.',
          },
        },
      },
      {
        id: 'u4_q2',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Jonathan L. Kvanvig (2020): Two Kinds of Internalism & Intelligibility',
        sourceAnchor: 'Jonathan L. Kvanvig (2020), “Virtue Epistemology, Two Kinds of Internalism, and the Intelligibility Problem”, pp. 147–165',
        stem: 'Which **two distinct forms of epistemic internalism** does **Jonathan L. Kvanvig (`2020`)** separate when posing **the Intelligibility Problem** to virtue epistemology?',
        stemHi: 'Virtue epistemology के सामने **Intelligibility Problem** रखते समय **Jonathan L. Kvanvig (`2020`)** **epistemic internalism के किन दो अलग रूपों** को अलग करते हैं?',
        options: [
          '**Accessibilism** (`requiring reflective access to justifying grounds`) and **Mentalism** (`requiring justification to supervene strictly on internal mental states`).',
          '**Foundationalism** (`basic beliefs`) and **Coherentism** (`web of beliefs`).',
          '**Contextualism** (`pragmatic stakes`) and **Infallibilism** (`Cartesian certainty`).',
          '**Subject Individualism** (`solo minds`) and **Value Individualism** (`solo truth-goals`).',
        ],
        optionsHi: [
          '**Accessibilism** (`सही ठहराने वाले आधारों तक चिंतनशील पहुंच की मांग`) और **Mentalism** (`औचित्य का पूरी तरह आंतरिक मानसिक अवस्थाओं पर टिके रहने की मांग`)।',
          '**Foundationalism** (`बुनियादी विश्वास`) और **Coherentism** (`विश्वासों का जाल`)।',
          '**Contextualism** (`व्यावहारिक दांव`) और **Infallibilism** (`Cartesian निश्चितता`)।',
          '**Subject Individualism** (`अकेला मन`) और **Value Individualism** (`अकेले सच का लक्ष्य`)।',
        ],
        correctIndex: 0,
        correctExplanation:
          '**Kvanvig (`2020`)** carefully distinguishes **Accessibilism** (`first-person reflective access to grounds`) from **Mentalism** (`supervenience on internal mental states, pioneered by Conee & Feldman`), testing how virtue theories satisfy **rational intelligibility** from the agent’s standpoint.',
        teachingTakeaway:
          '**Kvanvig (`2020`):** Two Internalisms = **Accessibilism** vs. **Mentalism**; key challenge = **The Intelligibility Problem**.',
        explanationHi:
          'Kvanvig (`2020`) **Accessibilism** (व्यक्ति का अपने आधारों तक पहुंच पाना) और **Mentalism** (आंतरिक मानसिक अवस्थाओं पर निर्भरता) को अलग करके परखते हैं कि virtue सिद्धांत पहली-व्यक्ति की समझ (**Intelligibility Problem**) को कैसे पूरा करते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Justification-Structure Confusion',
            whyTempting:
              'Cites classic epistemology terms.',
            refutation:
              'Foundationalism/Coherentism concern *structure* of inference, not the internalism distinction (`Accessibilism vs. Mentalism`).',
          },
          2: {
            trapName: 'Skepticism Debate Swap',
            whyTempting:
              'Pulls terms from anti-skepticism debates.',
            refutation:
              'Kvanvig (`2020`) explicitly analyzes **Accessibilism** vs. **Mentalism**.',
          },
          3: {
            trapName: 'Jarczewski & Riggs Swap',
            whyTempting:
              'Pulls Unit 4’s *socialization* taxonomy.',
            refutation:
              'Subject/Value Individualism belongs to **Jarczewski & Riggs (`2025`)**, not Kvanvig (`2020`).',
          },
        },
      },
      {
        id: 'u4_q3',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Kurt Sylvan (2020): Responsibilism Within Reason',
        sourceAnchor: 'Kurt Sylvan (2020), “Responsibilism Within Reason”, pp. 225–256',
        stem: '**Assertion [A]:** **Kurt Sylvan (`2020`)** develops *“Responsibilism Within Reason”* to re-ground character-based virtue epistemology without reducing it to blind subjective conscientiousness.\n**Reason [R]:** Sylvan defines epistemic virtues and responsibility through **sensitivity and responsiveness to objective epistemic reasons**, rather than purely teleological love of truth regardless of evidence.',
        stemHi: '**Assertion [A]:** **Kurt Sylvan (`2020`)** चरित्र-आधारित virtue epistemology को केवल अंधी ईमानदारी बनने से बचाने के लिए *“Responsibilism Within Reason”* विकसित करते हैं।\n**Reason [R]:** Sylvan बौद्धिक गुणों और जिम्मेदारी को बिना सबूत देखे सच के प्रति केवल भावनात्मक प्रेम के बजाय **वस्तुनिष्ठ तार्किक कारणों (objective epistemic reasons) के प्रति संवेदनशीलता और प्रतिक्रिया** से परिभाषित करते हैं।',
        options: [
          '[A] is true, but [R] is false.',
          'Both [A] and [R] are true, and [R] is the correct explanation of [A].',
          '[A] is false, and [R] is true.',
          'Both [A] and [R] are true, but [R] is NOT the correct explanation of [A].',
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है।',
          '[A] गलत है, और [R] सही है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की सही व्याख्या नहीं है।',
        ],
        correctIndex: 1,
        correctExplanation:
          '**Sylvan (`2020`)** anchors virtue responsibilism in **objective epistemic reasons (`reason-responsiveness`)**, avoiding the danger of pure subjective “sincerity” (`feeling conscientious on bad evidence`) and unifying character virtue with normative reasons.',
        teachingTakeaway:
          '**Sylvan (`2020`):** **Responsibilism Within Reason** = virtues rooted in **responsiveness to objective epistemic reasons**.',
        explanationHi:
          'दोनों कथन सही हैं और आपस में जुड़े हैं। Sylvan (`2020`) responsibilism को **reason-responsiveness** पर टिकाते हैं ताकि कोई व्यक्ति खराब सबूतों पर भी खुद को "ईमानदार" मानकर गुमराह न हो, बल्कि वस्तुनिष्ठ कारणों के अनुसार चले।',
        distractorAnalysis: {
          0: {
            trapName: 'Teleological Misattribution',
            whyTempting:
              'Assumes all responsibilists follow Zagzebski’s pure truth-teleology.',
            refutation:
              'Sylvan’s whole innovation is shifting from pure truth-teleology to **reason-responsiveness**!',
          },
          2: {
            trapName: 'Anti-Responsibilist Error',
            whyTempting:
              'Assumes Sylvan rejects responsibilism outright.',
            refutation:
              'Sylvan defends *Responsibilism Within Reason* (`reforming, not abandoning, responsibilism`).',
          },
          3: {
            trapName: 'Missed Causal Link',
            whyTempting:
              'Treats [A] and [R] as separate theses.',
            refutation:
              'Grounding virtue in objective reasons (`[R]`) is *precisely* how Sylvan prevents blind subjectivism (`[A]`).',
          },
        },
      },
      {
        id: 'u4_q4',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'D. Jarczewski & W. D. Riggs (2025): Socializing Virtue Epistemology',
        sourceAnchor: 'Dominik Jarczewski & Wayne D. Riggs (2025), “Socializing Virtue Epistemology”, Episteme, pp. 1–19',
        stem: 'Audit three claims concerning **Jarczewski & Riggs (`2025`)** (*“Socializing Virtue Epistemology”*):\n(I) They dissect hyper-individualism into three distinct dimensions: **Subject Individualism**, **Trait/Faculty Individualism**, and **Value Individualism**.\n(II) **Epistemic outsourcing** (`relying on others, instruments, and social structures`) directly pressures **Trait/Faculty Individualism**, while **other-regarding intellectual virtues** (`e.g., intellectual generosity`) pressure **Value Individualism**.\n(III) Jarczewski & Riggs conclude that **Virtue Reliabilism** and **Virtue Responsibilism** face the exact *identical* individualistic obstacle and require zero distinct reforms.\nWhich statements are accurate?',
        stemHi: '**Jarczewski & Riggs (`2025`)** (*“Socializing Virtue Epistemology”*) के बारे में तीन दावों की जांच करें:\n(I) वे व्यक्तिवाद को तीन अलग हिस्सों में बांटते हैं: **Subject Individualism**, **Trait/Faculty Individualism**, और **Value Individualism**।\n(II) **Epistemic outsourcing** (`दूसरों, उपकरणों और सामाजिक ढांचों पर निर्भर रहना`) सीधे **Trait/Faculty Individualism** पर दबाव डालता है, जबकि **other-regarding बौद्धिक गुण** (`जैसे बौद्धिक उदारता`) **Value Individualism** पर दबाव डालते हैं।\n(III) Jarczewski & Riggs निष्कर्ष निकालते हैं कि **Virtue Reliabilism** और **Virtue Responsibilism** के सामने बिल्कुल *एक जैसी* व्यक्तिवादी बाधा है और किसी अलग सुधार की जरूरत नहीं है।\nकौन से कथन सही हैं?',
        options: [
          '(I) only',
          '(II) only',
          '(I) and (II) only',
          '(I), (II), and (III)',
        ],
        optionsHi: [
          'केवल (I)',
          'केवल (II)',
          'केवल (I) और (II)',
          '(I), (II), और (III)',
        ],
        correctIndex: 2,
        correctExplanation:
          '(I) and (II) accurately state **Jarczewski & Riggs’s (`2025`)** three-part taxonomy and exact pressure points (**epistemic outsourcing** vs. **other-regarding virtues**). (III) is false: they explicitly analyze **how** these three individualisms generate **distinct** challenges for **Reliabilism** versus **Responsibilism**!',
        teachingTakeaway:
          '**Jarczewski & Riggs (`2025`):** **Subject** (`group agency`), **Trait/Faculty** (`epistemic outsourcing`), **Value** (`other-regarding virtues`)—affecting Reliabilism & Responsibilism **asymmetrically**.',
        explanationHi:
          '(I) और (II) Jarczewski & Riggs (`2025`) के तीन-स्तरीय विश्लेषण को बिल्कुल सही रखते हैं। (III) गलत है क्योंकि वे साफ बताते हैं कि ये तीनों व्यक्तिवाद Reliabilism और Responsibilism दोनों को अलग-अलग तरीकों से प्रभावित करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Missed Outsourcing/Value Mapping',
            whyTempting:
              'Memorized the three names without their exact applications.',
            refutation:
              '(II) gives the exact diagnostic mapping from Jarczewski & Riggs (`2025`).',
          },
          1: {
            trapName: 'Missed Full Taxonomy',
            whyTempting:
              'Recognized outsourcing and generosity yet forgot the overarching triad.',
            refutation:
              '(I) names the explicit three-fold taxonomy framing the entire paper.',
          },
          3: {
            trapName: 'False Uniformity Trap',
            whyTempting:
              'Assumed both camps face identical social flaws.',
            refutation:
              'Jarczewski & Riggs explicitly trace **divergent** stresses across Reliabilism (`faculty outsourcing`) and Responsibilism (`other-regarding motives`).',
          },
        },
      },
      {
        id: 'u4_q5',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Complete DSE 36 Cross-Unit Diagnosis (`Units 1–4`)',
        sourceAnchor: 'Full DSE 36 Syllabus (Greco, Sosa, Pritchard, Lackey, Zagzebski, Brogaard, Baehr, Kvanvig, Jarczewski & Riggs, Sylvan)',
        stem: 'Which diagnostic mapping across **all four Units of DSE 36 (`Virtue Epistemology`)** preserves **100% textual and conceptual accuracy**?',
        stemHi: '**DSE 36 (`Virtue Epistemology`) की चारों Units** का कौन सा मिलान **100% सटीक** है?',
        options: [
          'Unit 1 (`Sosa`): `Animal Knowledge = Meta-Aptness` | Unit 2 (`Pritchard`): `Epistemic Risk = Statistical Odds` | Unit 3 (`Zagzebski`): `Swamping defends Pure Reliabilism` | Unit 4 (`Sylvan`): `Virtues ignore Reasons`',
          'Unit 1 (`Greco`): `Explanatory Salience = Pure Internalism` | Unit 2 (`Lackey`): `Morris proves Hearer-Credit Necessity` | Unit 3 (`Brogaard`): `Responsibility refuted` | Unit 4 (`Kvanvig`): `Two Externalisms`',
          'Unit 1 (`Gardiner`): `Salience resolves Fake Barns` | Unit 2 (`Pritchard`): `Intervening Luck = Fake Barns` | Unit 3 (`Zagzebski`): `Faculty Virtues only` | Unit 4 (`Jarczewski & Riggs`): `Defends Solo Subject Individualism`',
          'Unit 1 (`Sosa`): `Reflective Knowledge = Meta-Aptness` | Unit 2 (`Lackey`): `Morris & Stella challenge Solo Credit` | Unit 3 (`Zagzebski`): `Swamping refutes Pure Reliabilism` | Unit 4 (`Jarczewski & Riggs`): `Three Individualisms vs. Social Virtue Theory`',
        ],
        optionsHi: [
          'Unit 1 (`Sosa`): `Animal Knowledge = Meta-Aptness` | Unit 2 (`Pritchard`): `Epistemic Risk = सांख्यिकीय संभावना` | Unit 3 (`Zagzebski`): `Swamping Pure Reliabilism को बचाती है` | Unit 4 (`Sylvan`): `गुण कारणों को नकारते हैं`',
          'Unit 1 (`Greco`): `Explanatory Salience = शुद्ध Internalism` | Unit 2 (`Lackey`): `Morris श्रोता-श्रेय को जरूरी साबित करता है` | Unit 3 (`Brogaard`): `जिम्मेदारी खारिज` | Unit 4 (`Kvanvig`): `दो Externalisms`',
          'Unit 1 (`Gardiner`): `Salience Fake Barns को सुलझाती है` | Unit 2 (`Pritchard`): `Intervening Luck = Fake Barns` | Unit 3 (`Zagzebski`): `केवल इंद्रिय गुण` | Unit 4 (`Jarczewski & Riggs`): `अकेले Subject Individualism का बचाव`',
          'Unit 1 (`Sosa`): `Reflective Knowledge = Meta-Aptness` | Unit 2 (`Lackey`): `Morris & Stella अकेले श्रेय को चुनौती देते हैं` | Unit 3 (`Zagzebski`): `Swamping Pure Reliabilism को हराती है` | Unit 4 (`Jarczewski & Riggs`): `तीन Individualisms बनाम सामाजिक सिद्धांत`',
        ],
        correctIndex: 3,
        correctExplanation:
          'Option D cleanly nails **every single pillar across Units 1–4**: **Sosa (`Meta-Aptness = Reflective Knowledge`)**, **Lackey (`Morris & Stella challenging solo credit`)**, **Zagzebski (`Swamping refuting Pure Reliabilism`)**, and **Jarczewski & Riggs (`Three Individualisms`)**!',
        teachingTakeaway:
          '**DSE 36 Master Map:** `Ability/AAA (U1)` → `Modal Risk & Testimony (U2)` → `Swamping & Responsibility (U3)` → `Agency, Intelligibility, Reason & Socialization (U4)`.',
        explanationHi:
          'विकल्प D चारों Units के हर मुख्य स्तंभ को सटीक पकड़ता है: Sosa (Reflective Knowledge = Meta-Aptness), Lackey (Morris और Stella), Zagzebski (Swamping बनाम Pure Reliabilism), और Jarczewski & Riggs (तीन Individualisms बनाम सामाजिक virtue theory)।',
        distractorAnalysis: {
          0: {
            trapName: 'Four-Way Inversion',
            whyTempting:
              'Drops familiar keywords (`Meta-Aptness, Odds, Swamping`) into false pairings.',
            refutation:
              'Every clause reverses the text: Animal ≠ Meta-Aptness; Risk ≠ Bare Odds; Swamping *refutes* Reliabilism; Sylvan *grounds* virtues in reasons.',
          },
          1: {
            trapName: 'Proponent–Opponent Swap',
            whyTempting:
              'Pairs real names (`Greco, Lackey, Brogaard, Kvanvig`) with inverted theses.',
            refutation:
              'Greco is externalist; Lackey *refutes* Morris hearer-credit; Brogaard *defends* responsibility; Kvanvig splits *Internalism*.',
          },
          2: {
            trapName: 'Concept-Slot Scramble',
            whyTempting:
              'Mixes adjacent unit concepts (`Gardiner, Fake Barns, Faculty Virtues`).',
            refutation:
              'Gardiner *critiques* salience; Fake Barns = *environmental* (not intervening) luck; Zagzebski defends *character* virtues; Jarczewski & Riggs *critique* individualism.',
          },
        },
      },
    ],

    matchingColumns: [
      {
        id: 'u1_m1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Ability, Explanatory Salience & Sosa’s AAA Architecture',
        instruction: 'Match each Unit 1 concept or critique cleanly with its exact philosophical characterization.',
        instructionHi:
          'Unit 1 के प्रत्येक concept या आलोचना को उसके सटीक दार्शनिक विवरण से मिलाएं।',
        columnAHeader: 'Concept / Thinker',
        columnBHeader: 'Philosophical Characterization',
        pairs: [
          {
            id: 'p1',
            left: 'Success from Ability (Greco 2012)',
            right: 'True belief occurs saliently because of the agent’s cognitive ability, earning intellectual credit',
            rationale: 'Explains why Gettier luck (`true + reliable without causal explanation`) fails knowledge.',
            rationaleHi:
              'Greco (2012) बताते हैं कि ज्ञान में सच विश्वास व्यक्ति की अपनी क्षमता के कारण होना चाहिए, जिससे Gettier संयोग बाहर हो जाता है।',
          },
          {
            id: 'p2',
            left: 'Explanatory Salience Critique (Gardiner 2018)',
            right: 'Exposes pragmatic, audience-relative shifts in causal salience threatening objective knowledge status',
            rationale: 'Forces Greco into a dilemma between pragmatic instability and Fake Barn/Testimony failure.',
            rationaleHi:
              'Gardiner (2018) दिखाती हैं कि कारण की प्रमुखता बातचीत के संदर्भ के हिसाब से बदलती है, जो ज्ञान की वस्तुनिष्ठता के लिए खतरा है।',
          },
          {
            id: 'p3',
            left: 'AAA Structure (Sosa 2012)',
            right: 'Evaluates cognitive performances by Accuracy (truth), Adroitness (skill), and Aptness (truth because of skill)',
            rationale: 'Establishes performance normativity as a general framework covering archery and belief alike.',
            rationaleHi:
              'Sosa (2012) तीरंदाजी और विश्वास दोनों को Accuracy, Adroitness और Aptness के AAA ढांचे से परखते हैं।',
          },
          {
            id: 'p4',
            left: 'Animal vs. Reflective Knowledge (Sosa 2012)',
            right: 'Distinguishes first-order apt belief from second-order meta-aptness (knowing full well)',
            rationale: 'Shows reflective knowledge demands aptly assessing Seat, Shape, and Situation, not merely any second-order belief.',
            rationaleHi:
              'Sosa पहले स्तर के apt विश्वास (Animal Knowledge) को दूसरे स्तर की meta-aptness (Reflective Knowledge) से अलग करते हैं।',
          },
          {
            id: 'p5',
            left: 'Competence SSS Profile (Sosa 2012)',
            right: 'Analyzes complete cognitive competence into internal Seat, current Shape, and external Situation',
            rationale: 'Clarifies how impairment (Shape) or rigged lighting (Situation) undercuts complete competence.',
            rationaleHi:
              'Sosa पूर्ण क्षमता को आंतरिक Seat, वर्तमान Shape और बाहरी Situation (SSS) के रूप में समझाते हैं।',
          },
        ],
      },
      {
        id: 'u2_m1',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Epistemic Luck, Modal Risk & Testimonial Credit',
        instruction: 'Match each Unit 2 puzzle or thought experiment accurately with its exact epistemological lesson.',
        instructionHi:
          'Unit 2 की प्रत्येक पहेली या विचार प्रयोग को उसके सटीक epistemological सबक से मिलाएं।',
        columnAHeader: 'Case / Distinction',
        columnBHeader: 'Epistemological Lesson',
        pairs: [
          {
            id: 'p1',
            left: 'Modal vs. Probabilistic Epistemic Risk (Pritchard 2016)',
            right: 'Demonstrates via Lotteries that low error odds still yield high risk when false-belief worlds lie modally close',
            rationale: 'Replaces statistical probability with modal closeness to unify anti-risk and anti-luck safety.',
            rationaleHi:
              'Pritchard (2016) लॉटरी से दिखाते हैं कि कम सांख्यिकीय संभावना होने पर भी अगर गलती की दुनिया करीब हो तो जोखिम ज्यादा रहता है।',
          },
          {
            id: 'p2',
            left: 'Intervening Epistemic Luck',
            right: 'Standard Gettier disruption breaking the causal link between cognitive ability and actual truth',
            rationale: 'Defeats both Aptness/Credit and Modal Safety simultaneously.',
            rationaleHi:
              'Intervening luck सामान्य Gettier रुकावट है जो क्षमता और सच के रिश्ते को तोड़कर Aptness और Safety दोनों को हराती है।',
          },
          {
            id: 'p3',
            left: 'Environmental Epistemic Luck (Fake Barns)',
            right: 'Leaves first-order perception intact while surrounding facades place error worlds right next door',
            rationale: 'Proves pure Virtue Reliabilism needs an explicit Modal Anti-Risk / Safety condition (ALVE).',
            rationaleHi:
              'Environmental luck (Fake Barns) में दृष्टि ठीक रहती है पर नकली खलिहानों के कारण Safety टूट जाती है, जिससे ALVE की जरूरत दिखती है।',
          },
          {
            id: 'p4',
            left: 'Chicago Visitor Case (Lackey 2009)',
            right: 'Morris knows Sears Tower location via a reliable passerby despite lacking primary cognitive credit',
            rationale: 'Refutes strong individualist credit-necessity across ordinary trusting testimony.',
            rationaleHi:
              'Chicago Visitor (Morris) दिखाता है कि राहगीर के भरोसे पर भी ज्ञान मिलता है, जिससे मजबूत व्यक्तिगत श्रेय की शर्त टूटती है।',
          },
          {
            id: 'p5',
            left: 'Creationist Teacher Case (Lackey 2009)',
            right: 'Stella transmits evolutionary knowledge reliably via accurate statements despite disbelieving evolution herself',
            rationale: 'Refutes speaker-belief and speaker-aptness transmission rules in favor of statement reliability.',
            rationaleHi:
              'Creationist Teacher (Stella) दिखाती है कि शिक्षिका के खुद विश्वास न करने पर भी सही बयानों से छात्रों को ज्ञान मिल सकता है।',
          },
        ],
      },
      {
        id: 'u3_m1',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Value Problem, Character Responsibilism & Responsibility',
        instruction: 'Match each Unit 3 thesis cleanly with Zagzebski (2000) or Brogaard (2023).',
        instructionHi:
          'Unit 3 के प्रत्येक सिद्धांत को Zagzebski (2000) या Brogaard (2023) के अनुसार मिलाएं।',
        columnAHeader: 'Concept / Argument',
        columnBHeader: 'Theoretical Role',
        pairs: [
          {
            id: 'p1',
            left: 'Espresso Machine Swamping Argument (Zagzebski 2000)',
            right: 'Shows purely instrumental reliability adds zero value once truth is achieved, failing the Meno problem',
            rationale: 'Refutes Pure Process Reliabilism by parity with an equally tasty espresso from an unreliable brewer.',
            rationaleHi:
              'Espresso Machine तर्क दिखाता है कि सच मिल जाने पर केवल साधन वाली विश्वसनीयता कोई अतिरिक्त मूल्य नहीं जोड़ती।',
          },
          {
            id: 'p2',
            left: 'Dual-Component Intellectual Virtue (Zagzebski 2000)',
            right: 'Unites internal truth-motivation (cognitive contact with reality) with external reliable success',
            rationale: 'Solves both Meno surplus value (intrinsic motive) and Gettier luck (truth via virtuous act).',
            rationaleHi:
              'Zagzebski बौद्धिक गुण में आंतरिक सच-प्रेरणा (Meno के लिए) और बाहरी विश्वसनीय सफलता (Gettier के लिए) दोनों को जोड़ती हैं।',
          },
          {
            id: 'p3',
            left: 'High-Bar Perception Objection',
            right: 'Warns character-based virtues risk excluding unreflective infant or instant perceptual knowledge',
            rationale: 'Central reliabilist counter-strike motivating hybrid and bi-level virtue accounts.',
            rationaleHi:
              'High-Bar Perception Objection चेतावनी देता है कि चरित्र गुण मांगने से शिशुओं और सामान्य दृष्टि का ज्ञान बाहर रह सकता है।',
          },
          {
            id: 'p4',
            left: 'Epistemic Responsibility in Externalism (Brogaard 2023)',
            right: 'Argues reliabilists like Greco and Sosa cannot drop truth-motivation or agent accountability',
            rationale: 'Demonstrates pure causal faculty attribution still leaves a normative defeater-sensitivity gap.',
            rationaleHi:
              'Brogaard (2023) दिखाती हैं कि Greco और Sosa जैसे externalists भी सच की प्रेरणा और कर्ता की जिम्मेदारी को नहीं छोड़ सकते।',
          },
        ],
      },
      {
        id: 'u4_m1',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Agency, Intelligibility, Reason & Social Virtue Theory',
        instruction: 'Match each Unit 4 reading cleanly with its exact philosophical contribution.',
        instructionHi:
          'Unit 4 के प्रत्येक पाठ को उसके सटीक दार्शनिक योगदान से मिलाएं।',
        columnAHeader: 'Thinker / Framework',
        columnBHeader: 'Core Contribution',
        pairs: [
          {
            id: 'p1',
            left: 'Jason Baehr (2015)',
            right: 'Integrates character virtues and active epistemic agency directly into the achievement of reflective knowledge',
            rationale: 'Rescues responsibilist traits from marginalization as mere non-epistemic inquiry habits.',
            rationaleHi:
              'Jason Baehr (2015) चरित्र गुणों और सक्रिय epistemic agency को सीधे reflective knowledge की प्राप्ति से जोड़ते हैं।',
          },
          {
            id: 'p2',
            left: 'Jonathan L. Kvanvig (2020)',
            right: 'Splits Accessibilism vs. Mentalism and presses the first-person Intelligibility Problem against virtue accounts',
            rationale: 'Links internal rational grasp cleanly to epistemology’s broader turn toward understanding.',
            rationaleHi:
              'Kvanvig (2020) Accessibilism और Mentalism को अलग कर virtue सिद्धांतों के सामने पहली-व्यक्ति Intelligibility Problem रखते हैं।',
          },
          {
            id: 'p3',
            left: 'D. Jarczewski & W. D. Riggs (2025)',
            right: 'Separates Subject, Trait/Faculty, and Value Individualism to handle epistemic outsourcing and other-regarding virtues',
            rationale: 'Maps asymmetric reform paths for socializing both Virtue Reliabilism and Virtue Responsibilism.',
            rationaleHi:
              'Jarczewski & Riggs (2025) epistemic outsourcing और other-regarding virtues के लिए तीन तरह के व्यक्तिवाद को अलग-अलग सुधारते हैं।',
          },
          {
            id: 'p4',
            left: 'Kurt Sylvan (2020) — Responsibilism Within Reason',
            right: 'Grounds intellectual character virtues in sensitivity and responsiveness to objective epistemic reasons',
            rationale: 'Prevents character responsibilism from collapsing into subjectivist conscientiousness regardless of evidence.',
            rationaleHi:
              'Kurt Sylvan (2020) चरित्र गुणों को केवल निजी ईमानदारी के बजाय वस्तुनिष्ठ तार्किक कारणों के प्रति संवेदनशीलता पर टिकाते हैं।',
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
          'Explain **Ernest Sosa’s (`2012`)** **AAA performance-normative structure** and distinguish clearly between **Animal Knowledge** and **Reflective Knowledge (`knowing full well`)**.',
        questionHi:
          '**Ernest Sosa (`2012`)** की **AAA performance-normative संरचना** को समझाएं और **Animal Knowledge** व **Reflective Knowledge (`knowing full well`)** के बीच साफ अंतर करें।',
        keyTermsToInclude: [
          'Accuracy, Adroitness, Aptness (AAA)',
          'Archer Analogy (double-gust Gettier)',
          'Seat, Shape, Situation (SSS)',
          'Animal Knowledge (Apt Belief)',
          'Reflective Knowledge / Meta-Aptness (Knowing Full Well)',
        ],
        answerOutline: [
          'Define **Accuracy (`truth`)**, **Adroitness (`manifesting competence`)**, and **Aptness (`accurate *because* adroit`)** using Sosa’s archer analogy.',
          'Define **Animal Knowledge** as first-order **apt belief** (`accurate through SSS competence: Seat, Shape, Situation`), excluding Gettier double-gust luck.',
          'Define **Reflective Knowledge (`knowing full well`)** as **apt belief *aptly* noted**—requiring second-order **meta-aptness** rather than a merely lucky meta-belief.',
        ],
        modelAnswer:
          'In *A Virtue Epistemology* (`pp. 73–96`) and *“Knowing Full Well”* (`2012, pp. 171–184`), **Ernest Sosa** treats belief as a goal-directed cognitive performance governed by the **AAA structure**: **Accuracy** (`hitting truth`), **Adroitness** (`manifesting cognitive competence`), and **Aptness** (`being accurate *because* adroit`). Just as an archer’s arrow can hit the bullseye (`accurate`) from a skilled shot (`adroit`) yet fail **aptness** if one wild gust blew it off target and another gust blew it back, Gettier victims hold accurate, adroit beliefs that are **not apt**.\n\nSosa builds a two-tier epistemology on this normativity:\n1. **Animal Knowledge (`Apt Belief`):** First-order epistemic success manifesting one’s **SSS competence** (**Seat** of skill, **Shape** of agent, **Situation** of environment), available without higher-order philosophical reflection.\n2. **Reflective Knowledge (`Knowing Full Well`):** Requires more than adding *any* true second-order belief that one is reliable. It demands **meta-aptness**—the first-order apt belief must be **aptly noted**, meaning the agent exercises a second-order competence gauging whether her **Shape and Situation** safely warrant taking the epistemic shot (`blocking deceptive or Fake-Barn risk`).',
        simpleAnswerHi:
          'Ernest Sosa (`2012`) विश्वास को एक लक्ष्य-आधारित प्रदर्शन मानते हैं जिसे **AAA** से परखा जाता है: **Accuracy** (सच होना), **Adroitness** (कौशल या **SSS: Seat, Shape, Situation** क्षमता दिखाना), और **Aptness** (कौशल *के कारण* सच होना, जो Gettier संयोग को बाहर करता है)। पहले स्तर पर केवल **apt belief** होना **Animal Knowledge** है। वहीं **Reflective Knowledge (`knowing full well`)** के लिए **apt belief *aptly* noted** होना जरूरी है—यानी दूसरे स्तर की **meta-aptness**, जिससे व्यक्ति यह भांप सके कि उसकी क्षमता और स्थिति सच पकड़ने के अनुकूल है (न कि कोई भी तुक्के वाला दूसरा विश्वास)।',
        examinerNote:
          'Award full marks when **Aptness (`because of`)** is cleanly separated from `Accuracy + Adroitness`, and **meta-aptness** is not confused with *any* lucky second-order belief.',
        sourceAnchor: 'Ernest Sosa (2012), pp. 73–96 & pp. 171–184',
      },
      {
        id: 'u1_w2',
        unitNumber: 1,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate **John Greco’s (`2012`)** thesis that knowledge is **success from cognitive ability** (`explanatory salience and credit`) in light of **Georgi Gardiner’s (`2018`)** critique of explanatory salience and **Ernest Sosa’s (`2012`)** **AAA / Meta-Aptness** alternative.',
        questionHi:
          '**Georgi Gardiner (`2018`)** की explanatory salience की आलोचना और **Ernest Sosa (`2012`)** के **AAA / Meta-Aptness** विकल्प के आलोक में **John Greco (`2012`)** के इस सिद्धांत का आलोचनात्मक मूल्यांकन करें कि ज्ञान **बौद्धिक क्षमता से मिली सफलता** है।',
        keyTermsToInclude: [
          'Success because of Cognitive Ability (Greco 2012)',
          'Explanatory Salience & Credit Attribution',
          'Pragmatic vs. Metaphysical Salience (Gardiner 2018)',
          'Fake Barn Environmental Luck & Testimony Challenges',
          'Sosa’s AAA Structure, SSS Competence & Meta-Aptness',
        ],
        answerOutline: [
          '**Introduction**: Frame Unit 1’s **Virtue Reliabilist Turn**—reversing traditional belief-first epistemology into **agent-centered performance and credit (`Greco, Sosa`)**.',
          '**Part 1 — Greco (`2012`) on Success from Ability**: Reconstruct `S knows p iff S believes truth *because of* S’s cognitive ability`, unpacking **explanatory salience**, **intellectual credit**, and how the causal-explanatory nexus dissolves standard Gettier cases (`stopped clock`).',
          '**Part 2 — Gardiner’s (`2018`) Salience Dilemma**: Analyze how causal **explanatory salience** tracks **pragmatic conversational interests** (`rainy-intersection car crash`), exposing Greco’s dilemma between **unstable context-relativity** and inability to block **Fake Barn environmental luck** or explain **testimonial credit** cleanly.',
          '**Part 3 — Sosa’s (`2012`) AAA & Meta-Aptness Alternative**: Contrast Greco’s *explanatory salience* with Sosa’s *disposition-manifestation* (**Aptness = Accuracy because of Adroitness**), showing how **Animal Knowledge** vs. **Reflective Knowledge (`knowing full well / meta-aptness`)** handles Gettier and Fake Barns via **Situation-assessment**—while noting residual objections from **Pritchard (`Unit 2`)**.',
          '**Conclusion**: Weigh whether performance-aptness (`Sosa`) avoids Gardiner’s pragmatic trap better than causal salience (`Greco`), setting up Unit 2’s modal anti-risk and testimony challenges.',
        ],
        modelAnswer:
          '**1. The Virtue Reliabilist Paradigm Shift:** Classical post-Gettier analysis repeatedly stalled trying to patch *Justified True Belief* with ad hoc fourth conditions. In *“The Nature of Knowledge”* (`2012, pp. 97–115`), **John Greco** proposes a sweeping inversion: **knowledge is an epistemic achievement—specifically, cognitive success (`true belief`) *because of* cognitive ability**. Unlike generic process reliabilism, where a belief can be *both* reliably formed and accidentally true (`Gettier`), Greco insists the agent’s reliable cognitive ability must **saliently explain** *why* she believes the truth rather than error, thereby meriting **intellectual credit**.\n\n**2. Greco’s Mechanism: Explanatory Salience & Credit:** In standard causal life, countless background conditions (`oxygen in the room, gravity`) help produce an event without explaining it. Greco identifies *“S believes truly **because of** S’s ability”* using **explanatory salience**: S’s perceptual, mnemonic, or inferential ability must stand as a **central, salient part of the causal explanation** of her true belief. In classic Gettier cases (`e.g., glancing at a stopped clock that happens to show the exact time`), visual ability operates normally, **yet freak coincidence—not ability—saliently explains why the belief hits truth**, withholding credit and knowledge cleanly.\n\n**3. Georgi Gardiner’s (`2018`) Critique of Explanatory Salience:** In *“Virtue Epistemology and Explanatory Salience”* (`pp. 296–308`), **Georgi Gardiner** strikes directly at Greco’s linchpin. Causal explanations are notoriously **pragmatic and interest-relative**: asked why a car crashed on a wet road, the mechanic cites worn brakes, the engineer cites road drainage, and the police cite speeding! Gardiner forces Greco onto a devastating **fork**:\n- *Horn 1 (`Pragmatic Salience`):* If explanatory salience shifts with audience expectations and practical contrasts, then whether an agent *knows p* fluctuates arbitrarily with irrelevant conversational storytelling—contradicting knowledge’s stable normative status!\n- *Horn 2 (`Metaphysical / Non-Pragmatic Causation`):* If Greco strips away conversational pragmatics to keep salience purely objective, he loses his flexibility against **Fake Barn environmental luck** (`where Henry’s eyes causally explain seeing the real barn perfectly well!`) and **testimony** (`where the speaker’s competence dwarfs the hearer’s causal role`).\n\n**4. Ernest Sosa’s (`2012`) AAA & Meta-Aptness Resolution:** Across *A Virtue Epistemology* (`pp. 73–96`) and *“Knowing Full Well”* (`pp. 171–184`), **Ernest Sosa** bypasses Greco’s pragmatic salience language via **performance normativity (`AAA`)**. Any performance aiming at **Accuracy** (`truth`) can be evaluated for **Adroitness** (`manifesting SSS competence: Seat, Shape, Situation`) and **Aptness** (`accurate *because* adroit—manifesting competence rather than lucky wind`). Crucially, Sosa splits knowledge into two levels: **Animal Knowledge** (`first-order apt belief`) and **Reflective Knowledge (`knowing full well`)**, which demands **meta-aptness**—competently judging that one’s **Shape and Situation** safely permit taking the epistemic shot! Facing Fake Barn County, Sosa avoids Greco’s awkward salience gymnastics: Henry *does* achieve **Animal Knowledge** (`his first-order visual shot manifests competence cleanly`), yet **fails Reflective Knowledge / Meta-Aptness** because he lacks second-order competence to rule out deceptive facade-environments!\n\n**5. Critical Synthesis:** While **Sosa’s AAA / meta-aptness** shields virtue reliabilism from **Gardiner’s (`2018`)** pragmatic-salience instability, critics in **Unit 2 (`Pritchard 2016; Lackey 2009`)** ask whether granting Fake-Barn Henry *even Animal Knowledge* underplays **modal epistemic risk**, and whether *either* Greco’s credit or Sosa’s solo aptness survives **passive testimonial knowledge**.',
        simpleAnswerHi:
          'John Greco (`2012`) ज्ञान को **success from ability** मानते हैं: S का सच विश्वास मुख्य रूप से S की अपनी क्षमता के कारण (**explanatory salience**) होना चाहिए, जिससे S को epistemic credit मिले। लेकिन **Georgi Gardiner (`2018`)** इस पर एक बड़ा संकट खड़ा करती हैं कि किसी कारण को मुख्य (salient) मानना बातचीत के संदर्भ और श्रोता की रुचियों के हिसाब से बदलता है—जिससे ज्ञान की वस्तुनिष्ठता खतरे में पड़ती है। इसके मुकाबले **Ernest Sosa (`2012`)** कारण की प्रमुखता के बजाय **AAA प्रदर्शन संरचना** और **Animal बनाम Reflective Knowledge (`meta-aptness`)** का दो-स्तरीय मॉडल देते हैं, जो बिना संदर्भ-सापेक्ष उलझन के Gettier और Fake Barns दोनों को ज्यादा साफ ढंग से संभालता है।',
        examinerNote:
          'Top-band 20-mark essays weave **Greco (`because of / explanatory salience / credit`)**, **Gardiner’s (`2018`) exact pragmatic-vs.-metaphysical fork**, and **Sosa’s (`2012`) AAA + Animal/Reflective (`meta-aptness`)** into one sustained dialectic.',
        sourceAnchor: 'Greco (2012), pp. 97–115; Gardiner (2018), pp. 296–308; Sosa (2012), pp. 73–96 & 171–184',
      },
      {
        id: 'u2_w1',
        unitNumber: 2,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Distinguish **Intervening Epistemic Luck** from **Environmental Epistemic Luck** in **Duncan Pritchard (`2016`)**, and explain why the latter exposes a gap in pure **Virtue Reliabilism**.',
        questionHi:
          '**Duncan Pritchard (`2016`)** के अनुसार **Intervening Epistemic Luck** और **Environmental Epistemic Luck** में अंतर स्पष्ट करें, और बताएं कि दूसरा प्रकार शुद्ध **Virtue Reliabilism** में कौन सी कमी उजागर करता है।',
        keyTermsToInclude: [
          'Intervening Luck (Gettier)',
          'Environmental Luck (Fake Barn County)',
          'Modal Epistemic Risk / Safety',
          'Aptness vs. Safety Gap',
          'Anti-Luck Virtue Epistemology (ALVE)',
        ],
        answerOutline: [
          'Define **Intervening Luck**: disrupts the link between cognitive ability and truth (`e.g., stopped clock / double-gust`).',
          'Define **Environmental Luck**: leaves cognitive ability and its causal link to truth intact (`Henry sees the sole real barn`), yet surrounds the agent with **modally close error worlds (`barn facades`)**.',
          'Explain Pritchard’s **Anti-Luck Virtue Epistemology (`ALVE`)**: since Environmental Luck preserves first-order aptness/ability while generating high **modal epistemic risk**, ability alone is insufficient and requires an explicit **Safety / Anti-Risk** condition.',
        ],
        modelAnswer:
          'In *“Epistemic Risk”* (`2016, pp. 550–571`), **Duncan Pritchard** sharpens post-Gettier analysis by distinguishing two varieties of knowledge-undermining luck:\n1. **Intervening Epistemic Luck:** Classic Gettier cases where freak interference breaks the explanatory link between ability and truth (`e.g., reading a stopped clock that happens to match the actual time`). Pure Virtue Reliabilism (`Greco, Sosa`) handles intervening luck cleanly because the true belief is **not apt / not because of ability**.\n2. **Environmental Epistemic Luck:** **Fake Barn County** cases where nothing intervenes between Henry’s keen eyesight and the genuine barn in front of him—yet dozens of nearby barn facades place a **false-belief world modally right next door** (`high epistemic risk`).\n\nThis exposes the exact flaw in pure **Robust Virtue Reliabilism**: Henry’s first-order visual performance is **apt** and causally explained by his ability, yet he intuitively **lacks knowledge** because his belief is **modally unsafe**. Pritchard therefore defends **Anti-Luck Virtue Epistemology (`ALVE`)**, pairing **cognitive ability** with an explicit **modal Anti-Risk / Safety** requirement.',
        simpleAnswerHi:
          'Duncan Pritchard (`2016`) ज्ञान को नष्ट करने वाले दो तरह के संयोग (luck) में फर्क करते हैं। **Intervening Epistemic Luck** (सामान्य Gettier मामले, जैसे रुकी हुई घड़ी) में कोई अजीब घटना क्षमता और सच के बीच के कारणात्मक रिश्ते को तोड़ देती है—जिसे Greco और Sosa आसानी से बाहर कर देते हैं। लेकिन **Environmental Epistemic Luck** (जैसे Fake Barn County) में देखने वाले की क्षमता बिल्कुल ठीक काम करती है और वह असली खलिहान ही देखता है (पहला स्तर `Aptness` सुरक्षित है), फिर भी आसपास नकली खलिहानों के कारण गलत विश्वास वाली दुनिया बहुत करीब होने से विश्वास सुरक्षित नहीं रहता। यही कमी दिखाती है कि शुद्ध Virtue Reliabilism को **Anti-Luck Virtue Epistemology (`ALVE`)** में एक अलग **modal safety** शर्त जोड़नी होगी।',
        examinerNote:
          'Ensure crystal separation between **disrupted ability-to-truth (`intervening`)** and **intact ability + nearby modal error (`environmental`)**.',
        sourceAnchor: 'Duncan Pritchard (2016), “Epistemic Risk”, pp. 550–571',
      },
      {
        id: 'u2_w2',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Analyze **Jennifer Lackey’s (`2009`)** **Chicago Visitor (`Morris`)** and **Creationist Teacher (`Stella`)** thought experiments, assessing how severely they damage **Greco’s and Sosa’s** credit accounts of testimonial knowledge.',
        questionHi:
          '**Jennifer Lackey (`2009`)** के **Chicago Visitor (`Morris`)** और **Creationist Teacher (`Stella`)** विचार प्रयोगों का विश्लेषण करें, और आकलन करें कि वे **Greco और Sosa** के testimonial knowledge के श्रेय सिद्धांतों को कितना नुकसान पहुंचाते हैं।',
        keyTermsToInclude: [
          'Credit View of Knowledge (Greco / Sosa)',
          'Chicago Visitor (Morris) — Hearer-Credit Asymmetry',
          'Creationist Teacher (Stella) — Non-Belief Transmission',
          'Statement-Based Testimony',
          'Partial-Credit / Joint-Agency Dilemma',
        ],
        answerOutline: [
          'State the **Credit Thesis** under attack: S knows p only if S’s true belief is primarily creditable to S’s own cognitive ability (`Greco, Sosa`).',
          'Reconstruct **Chicago Visitor (`Morris`)**: Morris gains testimonial knowledge of Sears Tower from the first reliable passerby despite the passerby performing nearly all epistemic labor (`refuting primary hearer-credit necessity`).',
          'Reconstruct **Creationist Teacher (`Stella`)**: Stella transmits knowledge of evolution reliably via textbooks/statements while personally disbelieving evolution (`challenging speaker-belief / speaker-virtue transmission`).',
          'Evaluate **Greco/Sosa’s partial-credit / joint-agency replies** against **Lackey’s trivialization dilemma**.',
        ],
        modelAnswer:
          'In *“Knowledge and Credit”* (`2009, pp. 27–42`), **Jennifer Lackey** launches a two-pronged assault on **Virtue Epistemology’s Credit View** (`S knows p only if S deserves primary epistemic credit for believing truly`).\n\n**1. Chicago Visitor (`Morris`) — Defeating Hearer-Credit Necessity:** Stepping off a train in Chicago, Morris asks the first random passerby (`who happens to be a reliable local`) for directions to the Sears Tower and immediately forms a true belief. Clearly, Morris acquires **testimonial knowledge**. Yet who deserves the **intellectual credit** for Morris getting it right? Nearly all cognitive skill explaining the true belief belongs to the knowledgeable stranger, whereas Morris merely exercised minimal everyday receptivity (`not trusting an obvious lunatic`). If strong Credit Theory demands Morris’s own cognitive abilities *saliently explain* his true belief, it falsely denies ordinary testimonial knowledge.\n\n**2. Creationist Teacher (`Stella`) — Challenging Speaker-Virtue Transmission:** Even worse for standard virtue transmission, Stella is a devout creationist biology teacher who personally **rejects** evolutionary theory, yet diligently teaches reliable, textbook-grounded science lessons to her students. Her students acquire genuine **knowledge** of evolution through Stella’s **reliable statements**, proving knowledge transmission depends on **reliable testimonial statements** rather than the speaker’s personal belief or aptness.\n\n**3. The Virtue Epistemologist’s Dilemma:** **Greco (`2012`)** and **Sosa (`2012`)** respond that Morris earns *partial* or *joint* credit (`like a receiver catching a well-thrown pass`) via subtle defeater-monitoring. Yet **Lackey (`2009`)** springs a decisive trap: keeping “creditable to S” *strong* excludes **Chicago Visitor**; weakening “credit” until bare gullibility-free listening qualifies **trivializes credit**, leaving virtue theory unable to explain knowledge’s special value—directly motivating **socialized virtue models (`Unit 4`)**!',
        simpleAnswerHi:
          'Jennifer Lackey (`2009`) दो प्रयोगों से Credit Theory (कि ज्ञान का मुख्य श्रेय खुद जानने वाले को मिलना चाहिए) पर हमला करती हैं। **Chicago Visitor (`Morris`)** में यात्री अनजान राहगीर से रास्ता पूछकर ज्ञान पा लेता है, जबकि लगभग सारी बौद्धिक मेहनत राहगीर की थी—जिससे साबित होता है कि श्रोता का मुख्य श्रेय जरूरी नहीं है। **Creationist Teacher (`Stella`)** में एक शिक्षिका जिस विकासवाद को खुद नहीं मानती, उसके सही बयानों से छात्र ज्ञान पा लेते हैं—जो दिखाता है कि वक्ता के खुद के विश्वास या सद्गुण के बजाय बयानों की विश्वसनीयता मायने रखती है। जब Greco और Sosa कहते हैं कि श्रोता ने भी राहगीर चुनने में थोड़ी क्षमता दिखाई, तो Lackey इसे दोराहे से काटती हैं कि या तो श्रेय इतना मजबूत रहे कि Morris फेल हो जाए, या इतना हल्का कि श्रेय का मतलब ही खत्म हो जाए।',
        examinerNote:
          'Credit explicit separation of **Morris (`hearer-credit asymmetry`)** from **Stella (`statement reliability without speaker belief`)**, plus Lackey’s **strong-vs.-trivial dilemma**.',
        sourceAnchor: 'Jennifer Lackey (2009), “Knowledge and Credit”, pp. 27–42',
      },
      {
        id: 'u3_w1',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Reconstruct **Linda Zagzebski’s (`2000`)** **Swamping (`Meno` Value) Problem** against Pure Reliabilism and explain how **character-based Virtue Responsibilism** resolves it.',
        questionHi:
          'Pure Reliabilism के खिलाफ **Linda Zagzebski (`2000`)** की **Swamping (`Meno` Value) Problem** को समझाएं और बताएं कि **चरित्र-आधारित Virtue Responsibilism** इसे कैसे हल करती है।',
        keyTermsToInclude: [
          'Plato’s Meno Value Problem',
          'Espresso Machine Analogy',
          'Purely Instrumental Value vs. Swamping',
          'Character Virtues (Truth-Motivation + Reliable Success)',
          'Non-Instrumental / Intrinsic Value',
        ],
        answerOutline: [
          'State the **Meno datum**: knowledge is more valuable than mere true belief.',
          'Present the **Espresso Machine Swamping Argument**: if reliability has only **instrumental** value (`like a good espresso maker`), once truth (`a great cup of espresso`) is achieved, reliable origin adds **zero surplus value**.',
          'Show Zagzebski’s **Virtue Responsibilist fix**: intellectual virtues unite **truth-motivation (`intrinsically admirable`) + reliable success**, adding non-swamped value to truth.',
        ],
        modelAnswer:
          'In *“From Reliabilism to Virtue Epistemology”* (`2000, pp. 141–151`), **Linda Zagzebski** revives **Plato’s *Meno* problem** (*why does knowledge outvalue mere true belief?*) to refute **Pure Process Reliabilism**. Suppose Cup A (`from a 99%-reliable Italian machine`) and Cup B (`from a broken unreliable dripper`) taste identically delicious. Once the great espresso is in the cup, the reliable machine adds **zero extra value** to Cup A because its worth was **purely instrumental**! Likewise, if reliable cognitive faculties are valued *solely* as truth-producing tools, then once **truth** is achieved, **reliable true belief (`Reliabilism`) is completely swamped by mere true belief**.\n\nZagzebski solves this by shifting **from Reliabilism to Virtue Responsibilism**: intellectual virtues (`open-mindedness, intellectual courage, conscientiousness`) are **acquired character traits** uniting an **internal truth-motivation (`love of cognitive contact with reality`)** with **reliable success**. Because acting out of **virtuous truth-motivation** carries **intrinsic, admirable moral-epistemic worth** (`not merely instrumental utility`), reaching truth *through an act of intellectual virtue* adds genuine non-swamped value above mere true belief.',
        simpleAnswerHi:
          'Linda Zagzebski (`2000`) Plato के *Meno* सवाल (ज्ञान केवल सच विश्वास से ज्यादा कीमती क्यों है?) को उठाकर **Pure Process Reliabilism** को हराती हैं। वे **Espresso Machine** का उदाहरण देती हैं: अगर बढ़िया कॉफी एक बार कप में आ जाए, तो मशीन के विश्वसनीय होने से उस कॉफी की कीमत नहीं बढ़ती क्योंकि मशीन की कीमत केवल एक साधन (instrumental) थी—सच मिल जाने पर विश्वसनीयता का मूल्य **swamp** हो जाता है। इसे हल करने के लिए Zagzebski **Virtue Responsibilism** देती हैं, जहां बौद्धिक गुणों में बाहरी **reliable success** के साथ-साथ आंतरिक **truth-motivation** (सच से प्रेम) भी होती है, जो अपने आप में सराहनीय और कीमती होकर ज्ञान को केवल सच से ऊपर उठाती है।',
        examinerNote:
          'Highlight **conditional-on-truth swamping** (`not saying reliability is useless beforehand!`) and the **dual component (`truth-motivation + reliable success`)**.',
        sourceAnchor: 'Linda Zagzebski (2000), pp. 141–151',
      },
      {
        id: 'u3_w2',
        unitNumber: 3,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600w',
        question:
          'Examine **Berit Brogaard’s (`2023`)** argument in *“Virtue Epistemology and Epistemic Responsibility”*, evaluating why she contends **externalist virtue reliabilists** still require **truth-motivation** and **epistemic responsibility**.',
        questionHi:
          '*“Virtue Epistemology and Epistemic Responsibility”* में **Berit Brogaard (`2023`)** के तर्क की जांच करें कि वे क्यों मानती हैं कि **externalist virtue reliabilists** को भी **truth-motivation** और **epistemic responsibility** की जरूरत है।',
        keyTermsToInclude: [
          'Virtue Reliabilism vs. Virtue Responsibilism',
          'Externalist Constraints (Brogaard 2023)',
          'Truth-Motivational Component',
          'Epistemic Responsibility & Defeater Sensitivity',
          'Doxastic Involuntarism Reply',
        ],
        answerOutline: [
          'Locate **Brogaard (`2023`)** inside the contemporary clash between **reliabilists (`Greco, Sosa`)** and **responsibilists (`Zagzebski`)**.',
          'Show why **bare causal ability / sub-personal reliability** leaves an accountability gap (`negligent or truth-indifferent agents ignoring defeaters`).',
          'Reconstruct Brogaard’s two concessions forced upon reliabilism: **(1) a truth-motivational orientation** and **(2) normative epistemic responsibility** compatible with **externalist constraints** (`answering the doxastic involuntarism worry`).',
        ],
        modelAnswer:
          'In *“Virtue Epistemology and Epistemic Responsibility”* (`in Oliveira ed., Externalism about Knowledge, 2023, pp. 213–246`), **Berit Brogaard** bridges the entrenched divide between **externalist virtue reliabilists (`Greco, Sosa`)** and **character-based virtue responsibilists (`Zagzebski`)**.\n\n**1. The Reliabilist Attempted Purge:** Virtue reliabilists aim to explain knowledge purely via external cognitive ability attribution (`credit`) or sub-personal performance (`AAA`), keeping messy motivational and moral-style character responsibility out of basic epistemic conditions.\n\n**2. Why Causal Ability Alone Falls Short:** Brogaard argues this purge fails on its own terms. Consider an agent whose sub-personal faculty operates reliably, yet who holds beliefs out of reckless carelessness, partisan indifference to truth, or willful blindness to available defeaters. Merely attributing *causal success* (`“the retina worked”`) cannot capture why genuine **intellectual virtue** merits epistemic credit or why Sosa’s **meta-aptness** commands normative respect. Once scrutinized, even Greco’s credit attribution and Sosa’s reflective competence presuppose **two responsibilist elements**: *(a)* a substantive **truth-motivational orientation**, and *(b)* an agent-level standard of **epistemic responsibility**.\n\n**3. Reconciling Responsibility with Externalism:** Critics warn that demanding epistemic responsibility risks presupposing *doxastic voluntarism* (`falsely assuming we choose beliefs at will`) or barring young children from perception. Brogaard answers carefully inside **externalism**: epistemic responsibility does not require voluntary belief-choice or armchair meta-philosophizing—it demands **normative care, defeater-responsiveness, and truth-directedness** operating alongside externalist reliability constraints.',
        simpleAnswerHi:
          'Berit Brogaard (`2023`) externalism के भीतर रहते हुए virtue reliabilists (Greco, Sosa) और responsibilists (Zagzebski) के बीच की खाई पाटती हैं। उनका तर्क है कि केवल मशीनी क्षमता या कारणात्मक विश्वसनीयता ज्ञान और श्रेय को पूरा नहीं समझा सकती, क्योंकि कोई व्यक्ति अच्छी इंद्रियों के बावजूद लापरवाह, सबूतों को अनदेखा करने वाला या सच के प्रति उदासीन हो सकता है। दरअसल Greco का epistemic credit या Sosa की meta-aptness भी चुपचाप कर्ता के स्तर की जिम्मेदारी पर टिके होते हैं। इसलिए Brogaard कहती हैं कि बिना इच्छा से विश्वास चुनने (doxastic voluntarism) की अजीब शर्त माने ही, externalism को **truth-motivation** और सबूतों व defeaters के प्रति **epistemic responsibility** को शामिल करना होगा।',
        examinerNote:
          'Emphasize that Brogaard writes **inside** externalist epistemology (`Oliveira 2023`), reconciling **epistemic responsibility + truth-motivation** with externalist truth-tracking rather than retreating to pure internalism.',
        sourceAnchor: 'Berit Brogaard (2023), pp. 213–246',
      },
      {
        id: 'u4_w1',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250w',
        question:
          'Compare **Jason Baehr (`2015`)** on **epistemic agency in reflective knowledge** with **Kurt Sylvan’s (`2020`)** **“Responsibilism Within Reason”**.',
        questionHi:
          'reflective knowledge में **epistemic agency** पर **Jason Baehr (`2015`)** के विचारों की तुलना **Kurt Sylvan (`2020`)** के **“Responsibilism Within Reason”** से करें।',
        keyTermsToInclude: [
          'Character Virtues & Epistemic Agency (Baehr 2015)',
          'Reflective Knowledge Integration',
          'Responsibilism Within Reason (Sylvan 2020)',
          'Responsiveness to Objective Epistemic Reasons',
          'Teleological Truth-Love vs. Reasons-First Normativity',
        ],
        answerOutline: [
          'State **Baehr (`2015`)**: character virtues (`thoroughness, humility`) constitute **epistemic agency**, playing an active epistemological role inside **reflective knowledge**.',
          'State **Sylvan (`2020`)**: reforms character responsibilism (`against pure truth-teleology`) by anchoring intellectual virtues in **responsiveness to objective epistemic reasons**.',
          'Synthesize how both rescue character responsibilism from being dismissed as non-epistemic moralizing.',
        ],
        modelAnswer:
          'Both **Jason Baehr (`2015`)** and **Kurt Sylvan (`2020`)** rehabilitate **Virtue Responsibilism** against charges that character traits belong merely to ethics rather than core epistemology.\n\nIn *“Character Virtues, Epistemic Agency, and Reflective Knowledge”* (`pp. 74–87`), **Baehr** argues that achieving **reflective knowledge**—unlike passive sub-personal animal perception—depends heavily on active **epistemic agency**: guiding inquiry, weighing counterevidence, and regulating cognitive effort. Character virtues (`open-mindedness, intellectual courage, thoroughness`) directly constitute excellent epistemic agency rather than sitting outside epistemology.\n\n**Sylvan (`2020, pp. 225–256`)** deepens this defense in *“Responsibilism Within Reason”*. Traditional responsibilism (`Zagzebski`) defines virtues teleologically via love of truth—risking awkwardness when conscientious agents follow bad evidence. Sylvan re-grounds character virtues and epistemic responsibility in **respect for and responsiveness to objective epistemic reasons**, unifying responsibilist character agency seamlessly with evidential rationality.',
        simpleAnswerHi:
          'Jason Baehr (`2015`) और Kurt Sylvan (`2020`) दोनों Virtue Responsibilism को इस आरोप से बचाते हैं कि चरित्र गुण केवल नैतिक बातें हैं, ज्ञान का मुख्य हिस्सा नहीं। **Baehr (`2015`)** दिखाते हैं कि खुला दिमाग या गहराई जैसे चरित्र गुण **epistemic agency** के सक्रिय रूप हैं, जो जांच का मार्गदर्शन करके **reflective knowledge** हासिल करने में सीधी भूमिका निभाते हैं। वहीं **Sylvan (`2020`)** चरित्र गुणों को केवल निजी ईमानदारी या अंधे सच-प्रेम पर छोड़ने के बजाय **objective epistemic reasons** के प्रति संवेदनशीलता (**Responsibilism Within Reason**) से जोड़ते हैं, जिससे चरित्र सद्गुण और तार्किक प्रमाण एक साथ जुड़ जाते हैं।',
        examinerNote:
          'Credit clear linkage: **Baehr = Character → Epistemic Agency → Reflective Knowledge**; **Sylvan = Character Virtues grounded in Objective Epistemic Reasons**.',
        sourceAnchor: 'Jason Baehr (2015), pp. 74–87; Kurt Sylvan (2020), pp. 225–256',
      },
      {
        id: 'u4_w2',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200w',
        question:
          'Critically evaluate the contemporary frontiers of **Virtue Epistemology (`Unit 4`)**: examine **Jonathan L. Kvanvig’s (`2020`)** **Two Kinds of Internalism and the Intelligibility Problem** alongside **D. Jarczewski & W. D. Riggs’s (`2025`)** program for **Socializing Virtue Epistemology** (`Three Individualisms, Epistemic Outsourcing, and Other-Regarding Virtues`), connecting both to the course arc (`Units 1–4`).',
        questionHi:
          '**Virtue Epistemology (`Unit 4`)** की समकालीन सीमाओं का आलोचनात्मक मूल्यांकन करें: **Jonathan L. Kvanvig (`2020`)** की **Two Kinds of Internalism और Intelligibility Problem** को **D. Jarczewski & W. D. Riggs (`2025`)** के **Socializing Virtue Epistemology** (`Three Individualisms, Epistemic Outsourcing, और Other-Regarding Virtues`) के साथ जोड़कर Units 1–4 के पूरे सफर से मिलाएं।',
        keyTermsToInclude: [
          'Accessibilism vs. Mentalism (Kvanvig 2020)',
          'The Intelligibility Problem & Understanding',
          'Subject, Trait/Faculty & Value Individualism (Jarczewski & Riggs 2025)',
          'Epistemic Outsourcing & Lackey’s Testimony Bridge',
          'Other-Regarding Intellectual Virtues (Intellectual Generosity / Epistemic Justice)',
        ],
        answerOutline: [
          '**Introduction**: Trace how classical Virtue Reliabilism (`Unit 1: Greco/Sosa`) and Character Responsibilism (`Unit 3: Zagzebski/Brogaard`) collided with **testimonial & luck puzzles (`Unit 2`)**, forcing Unit 4’s structural reinvention.',
          '**Part 1 — Kvanvig (`2020`) on Two Internalisms & Intelligibility**: Unpack **Accessibilism** (`reflective access`) vs. **Mentalism** (`internal mental-state supervenience`), showing how **the Intelligibility Problem** challenges externalist and character accounts to explain first-person rational grasp (`pointing toward *understanding* alongside Baehr’s agency & Sylvan’s reason-responsiveness`).',
          '**Part 2 — Jarczewski & Riggs (`2025`) on Socializing Virtue Theory**: Reconstruct their **Three-Fold Taxonomy (`Subject, Trait/Faculty, Value Individualism`)**, demonstrating how **epistemic outsourcing** breaks *Trait/Faculty Individualism* (`resolving Lackey’s Chicago Visitor!`) while **other-regarding virtues** (`intellectual generosity, epistemic justice`) break *Value Individualism*—and why Reliabilism and Responsibilism require asymmetric reforms.',
          '**Part 3 — Critical Tension & Synthesis**: Weigh conservative individualist worries (`loss of personal credit; collapse of epistemic into moral generosity`) alongside Kvanvig’s internalist critique, showing how a socialized, reason-responsive, and intelligible virtue epistemology completes the DSE 36 arc.',
        ],
        modelAnswer:
          '**1. From Classical Virtue Theory to Unit 4 Reinvention:** Across Units 1–3, **Virtue Epistemology** promised to resolve Gettier luck (`Greco’s ability; Sosa’s AAA`) and Plato’s *Meno* Value Problem (`Zagzebski’s truth-motivated character virtues`) by centering the epistemic agent. Yet two profound pressures emerged: **Unit 2’s testimonial counterexamples (`Lackey 2009`)** exposed rampant hyper-individualism, while **Unit 3’s responsibility debates (`Brogaard 2023`)** exposed tension between sub-personal externalism and rational agency. **Unit 4** confronts these crises directly through **Kvanvig (`2020`)** and **Jarczewski & Riggs (`2025`)**—complemented by **Baehr (`2015`)** and **Sylvan (`2020`)**.\n\n**2. Kvanvig (`2020`): Two Internalisms & The Intelligibility Problem:** In *“Virtue Epistemology, Two Kinds of Internalism, and the Intelligibility Problem”* (`pp. 147–165`), **Jonathan L. Kvanvig** refuses to treat “internalism” as a monolith, distinguishing **Accessibilism** (`requiring reflective access to justifying reasons`) from **Mentalism** (`holding justification supervenes solely on internal mental states`). Standard **Virtue Reliabilism** rejects both, treating external truth-ratios or sub-personal competence as sufficient. Yet Kvanvig presses **the Intelligibility Problem**: how can a belief formed via an opaque external mechanism or unexamined trait remain **rationally intelligible from the knower’s first-person perspective**? Even *Mentalism*, if divorced from explanatory grasp, struggles here. Paired cleanly with **Jason Baehr (`2015`)** (`reflective knowledge via active epistemic agency`) and **Kurt Sylvan (`2020`)** (`grounding character virtues in objective reason-responsiveness`), Kvanvig’s critique shifts epistemology’s horizon beyond bare knowledge-tracking toward **cognitive understanding** and first-person rational intelligibility.\n\n**3. Jarczewski & Riggs (`2025`): Three Individualisms & Socializing Virtue Epistemology:** Simultaneously, **Dominik Jarczewski and Wayne D. Riggs** (*Episteme 2025, pp. 1–19*) dismantle the muddled charge that virtue epistemology is “too individualistic” by isolating **three separable forms of individualism**:\n- **Subject Individualism:** Restricting intellectual virtues and knowledge solely to individual solo minds rather than collective research groups or epistemic communities.\n- **Trait / Faculty Individualism:** Demanding that epistemic credit originate inside an agent’s *own* unassisted faculties—which collapses immediately under **epistemic outsourcing** (`relying on expert testimony, scientific instruments, and Lackey’s Chicago passerby!`).\n- **Value Individualism:** Assuming intellectual virtues exist solely to maximize the *agent’s own* true beliefs—which blinds epistemology to **other-regarding intellectual virtues** (`such as intellectual generosity, fair mentoring, and testimonial epistemic justice`, whose epistemic value benefits *other* knowers).\nCrucially, Jarczewski & Riggs prove that **Virtue Reliabilism** and **Virtue Responsibilism** face **different** stresses across these axes (`e.g., Reliabilism struggles sharply with outsourced extended processes, while Responsibilism struggles to distinguish other-regarding epistemic virtues from purely moral altruism`), charting targeted reforms rather than one crude collectivist slogan.\n\n**4. Critical Assessment & Course Synthesis:** Orthodox individualists (`Sosa, Greco`) caution against dissolving personal epistemic credit into faceless institutions or collapsing epistemic normativity into general ethics (`intellectual generosity vs. truth-tracking`), while externalists reply to Kvanvig that infant perception requires no first-person theoretical intelligibility. Yet integrating **Kvanvig’s intelligibility demand**, **Sylvan’s reason-responsiveness**, **Baehr’s epistemic agency**, and **Jarczewski & Riggs’s socialized triad** yields a far more mature epistemology—one where embodied, socialized human knowers share **outsourced epistemic labor**, honor **other-regarding virtues**, and grasp **intelligible reasons** together.',
        simpleAnswerHi:
          'Units 1–3 में Virtue Epistemology ने Gettier संयोग (Greco, Sosa) और *Meno* मूल्य समस्या (Zagzebski) को व्यक्ति की क्षमता और चरित्र से सुलझाने की कोशिश की, लेकिन Lackey के testimonial उदाहरणों ने अकेले व्यक्ति पर आधारित मॉडल को हिला दिया। Unit 4 में दो नई दिशाएं खुलती हैं: पहला, **Jonathan Kvanvig (`2020`)** internalism को **Accessibilism** और **Mentalism** में बांटकर **Intelligibility Problem** उठाते हैं कि विश्वास जानने वाले को अंदर से तार्किक कैसे लगे—जो हमें केवल ज्ञान से आगे **understanding** की ओर ले जाता है। दूसरा, **Jarczewski & Riggs (`2025`)** व्यक्तिवाद को **Subject, Trait/Faculty, और Value Individualism** में बांटकर दिखाते हैं कि **epistemic outsourcing** (तकनीक और दूसरों पर निर्भरता) तथा **other-regarding virtues** (दूसरों को ज्ञान बांटना) को सम्मान देने के लिए हमें व्यक्तिगत श्रेय खोए बिना virtue epistemology का अलग-अलग अक्षों पर सामाजिकरण करना होगा।',
        examinerNote:
          'Reward essays that articulate **Accessibilism vs. Mentalism (`Kvanvig 2020`)**, **all three individualisms (`Subject, Trait/Faculty, Value — Jarczewski & Riggs 2025`)**, **epistemic outsourcing & other-regarding virtues**, and smooth cross-links back to **Lackey (`Unit 2`)**, **Baehr (`2015`)**, and **Sylvan (`2020`)**.',
        sourceAnchor: 'Kvanvig (2020), pp. 147–165; Jarczewski & Riggs (2025), pp. 1–19; Baehr (2015); Sylvan (2020)',
      },
    ],
  },
};

export default suite;
