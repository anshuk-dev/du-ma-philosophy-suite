import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem4_dse_57',
  code: 'DSE 57',
  semester: 4,
  title: 'Mind, Modularity, and Cognition',
  guideWords: 'Modularity · Encapsulation · Modularization · Developmental Systems · Massive Modularity · Neuroconstructivism · Genotype–Phenotype Mapping',
  orientation: {
    simpleOverview:
      'Inside your skull sits the most complex object we know—yet how is the mind actually organized? Is it like a Swiss Army knife packed with separate, pre-wired mini-tools—one strictly for faces, one for grammar, one for fear—that fire automatically without talking to each other? Or is your brain more like a flexible orchestra that wires itself into specialized sections only through years of living, learning, and growing inside a body and culture? This course guides you through cognitive science’s biggest architectural debate. You start with Jerry Fodor’s famous "modules" versus Annette Karmiloff-Smith’s developmental view. Next, Jesse Prinz and Developmental Systems thinkers challenge rigid innate blueprints. Then, evolutionary psychologists argue for a "massively modular" mind. Finally, neuroconstructivists and philosophers of genetics show why genes never build a mind alone.',
    simpleOverviewHi:
      'आपकी खोपड़ी के भीतर दुनिया की सबसे जटिल चीज़ रखी है — लेकिन हमारा **mind** आखिर बना और सजा कैसे है? क्या यह एक **Swiss Army knife** की तरह है जिसमें जन्म से ही अलग-अलग, बंद छोटे औज़ार फिट हैं — एक सिर्फ चेहरे पहचानने के लिए, एक grammar के लिए, एक खतरे से डरने के लिए — जो आपस में बात किए बिना अपने-आप चलते हैं? या फिर दिमाग एक लचीले orchestra की तरह है जो शरीर और संस्कृति के बीच सालों के अनुभव से खुद को अलग-अलग हिस्सों में ढालता है? यह course आपको cognitive science की सबसे बड़ी बहस से गुज़ारता है: पहले Jerry Fodor के ’modules’ बनाम Annette Karmiloff-Smith का विकासवादी मॉडल, फिर Jesse Prinz और Developmental Systems Theory की चुनौती, आगे evolutionary psychologists की ’massive modularity’, और अंत में neuroconstructivism व genetics का असली रोल।',
    whatIsIt:
      'DSE 57 (CBCS crosswalk: PHIL 415) investigates the fundamental architecture of the human mind: Is cognition built out of specialized, semi-independent, evolutionarily pre-wired “mental organs” called modules, or does specialization emerge dynamically over childhood as a plastic brain interacts with its body, genes, and culture? Moving from Jerry Fodor’s classic distinction between encapsulated peripheral input systems and holistic central thought, the course tests whether modularity applies only to perception and language, extends across the entire mind (Massive Modularity), or dissolves under developmentalist and neuroconstructivist scrutiny.',
    whyItMatters:
      'How we answer the modularity debate reshapes psychology, neuroscience, AI, evolutionary theory, and clinical diagnosis. If the mind consists of innately fixed, isolated modules, neurodevelopmental conditions such as Williams Syndrome or autism get modeled as selective damage to discrete “spare parts,” and evolutionary psychology searches for Stone Age mental organs. Conversely, if specialization is an emergent product of neuroconstructivist development and multi-level gene–brain–environment interactions, then education, therapy, and cognitive science must focus on developmental trajectories rather than static genetic blueprints.',
    unitArc:
      'Unit 1 establishes the foundational polarity between Fodor’s static, innate peripheral modularity (1985) and Karmiloff-Smith & D’Souza’s dynamic developmental “modularization” (2011). Unit 2 mounts the developmentalist counterattack: Jesse Prinz (2006) dismantles Fodor’s criteria for encapsulation and innateness, while Paul Griffiths and Karola Stotz (2000) replace genetic-program nativism with Developmental Systems Theory (DST). Unit 3 stages the evolutionary reply: H. Clark Barrett and Robert Kurzban (2006; listed as 2000 in the DU syllabus PDF) reframe modularity around functional specialization, and Peter Carruthers (2006) argues that computational tractability and evolutionary tinkering require central cognition itself to be massively modular. Unit 4 grounds the entire debate in biological reality: Sylvain Sirois and colleagues (2008) present Neuroconstructivism, while Kathryn Plaisance, Thomas Reydon, and Mehmet Elgin (2012) expose why the popular “gene counting argument” fails to settle the massive modularity dispute.',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Architectural Taxonomy & Key Vocabulary',
        competency:
          'Distinguish transducers, Fodorian input modules, and central systems; define informational encapsulation, domain specificity, modularization, massive modularity, and neuroconstructivism.',
        diagnosticCheck:
          'Can you explain why the Müller-Lyer optical illusion persists even after you measure the lines with a ruler, and how this illustrates informational encapsulation?'
      },
      {
        tier: 'Intermediate',
        focus: 'Textual Arguments & School-by-School Frameworks',
        competency:
          'Trace Fodor’s isotropy/Quinean argument against central modularity, Prinz’s critique of cognitive impenetrability, Griffiths & Stotz’s causal parity thesis, and Carruthers’s tractability argument.',
        diagnosticCheck:
          'Can you contrast Fodor’s peripheral modularity with Barrett & Kurzban’s functional specialization and Carruthers’s narrow-scope encapsulation?'
      },
      {
        tier: 'Advanced',
        focus: 'Cross-Paradigm Polemics & Developmental Counterexamples',
        competency:
          'Evaluate how D’Souza & Karmiloff-Smith critique adult double-dissociation inferences via developmental cascades, and how Sirois et al.’s encellment/embrainment/embodiment challenge pre-wired modules.',
        diagnosticCheck:
          'Why do D’Souza and Karmiloff-Smith reject the “residual normality” assumption when interpreting uneven cognitive profiles in Williams Syndrome?'
      },
      {
        tier: 'Expert',
        focus: 'Philosophy of Biology, Formal Modeling & Subtle Exam Traps',
        competency:
          'Diagnose why Plaisance, Reydon, & Elgin reject the gene-counting argument without endorsing naive genetic determinism, and formalize tractability, parity, and developmental cascade arguments.',
        diagnosticCheck:
          'How can ~20,000 protein-coding genes generate immense phenotypic complexity without validating one-to-one genetic encoding for cognitive modules?'
      }
    ]
  },
  unitsContent: [
    {
      unitNumber: 1,
      unitTitle: 'Modularity Vs Modularization of the Mind',
      whatThisUnitCovers:
        'This unit sets up the central architectural divide of the course. First, we examine Jerry Fodor’s 1985 BBS Précis of The Modularity of Mind, which divides cognition into non-inferential transducers, domain-specific and informationally encapsulated input modules, and unencapsulated, holistic central systems. Second, we examine Dean D’Souza and Annette Karmiloff-Smith’s 2011 developmental neuropsychology paper, which challenges static innate modularity by proposing that specialization (modularization) is an emergent outcome of ontogenetic development—and shows how developmental failures cascade across interacting brain systems.',
      simpleIntro:
        'Think about an optical illusion like the Müller-Lyer lines: even after you take a ruler and prove the two lines are the exact same length, your eyes still see one as longer! Philosopher Jerry Fodor used illusions like this to argue that our senses run on "modules"—fast, automatic, pre-wired mental gadgets sealed off from what our higher mind knows. Unit 1 puts Fodor’s classic Swiss-Army-knife architecture head-to-head against Annette Karmiloff-Smith’s developmental challenge: what if mental "modules" aren’t born ready-made at birth, but slowly emerge as a baby’s brain interacts with the world?',
      simpleIntroHi:
        'Müller-Lyer optical illusion के बारे में सोचिए: स्केल से नापकर आप साबित कर चुके हैं कि दोनों रेखाएं बिल्कुल बराबर हैं, फिर भी आपकी आंखें एक को लंबा ही देखती हैं! दार्शनिक Jerry Fodor ने ऐसे illusions के ज़रिए कहा कि हमारी इंद्रियां ’modules’ पर चलती हैं — तेज़, स्वचालित, जन्मजात मानसिक यंत्र जो हमारे उच्च ज्ञान से बंद रहते हैं। Unit 1 Fodor के इस Swiss-Army-knife ढांचे को Annette Karmiloff-Smith की चुनौती के सामने खड़ा करता है: क्या पता mental modules जन्म से रेडीमेड न हों, बल्कि बच्चे के दुनिया से जुड़ने पर धीरे-धीरे बनते (’modularization’) हों?',
      readingGuides: [
        {
          citation: 'Fodor, J. (1985) — Précis of The Modularity of Mind (BBS, 8, pp. 1–42)',
          simpleTakeaway:
            'Fodor divides the mind into three layers: raw senses (transducers), fast specialized "input systems" (modules) for sight and language, and slow, open-ended "central systems" for general reasoning. Modules are "informationally encapsulated"—meaning they wear blinders and ignore outside beliefs, which explains why optical illusions fool us even when we know better. Meanwhile, big-picture thinking stays too messy and interconnected to model easily!',
          deepInsight:
            'Fodor distinguishes domain-specific, mandatory, fast, and informationally encapsulated input modules from isotropic and Quinean central systems responsible for belief fixation. Crucially, "Fodor’s First Law of the Nonexistence of Cognitive Science" argues that precisely because central cognition is non-modular and globally sensitive, computational cognitive science can rigorously model only peripheral modular processes.',
          simpleTakeawayHi:
            'Fodor मन को तीन परतों में बांटते हैं: कच्ची इंद्रियां (transducers), देखने और भाषा जैसे काम के लिए तेज़ और खास ’input systems’ (modules), और सामान्य सोच-विचार के लिए धीमे, खुले ’central systems’। Modules ’informationally encapsulated’ होते हैं — यानी उन पर आंखों की पट्टी बंधी होती है और वे बाहर की मान्यताओं को अनदेखा करते हैं, तभी तो हमें पता होने के बाद भी illusions धोखा दे देते हैं। उधर बड़ी तस्वीर वाली सोच इतनी उलझी होती है कि उसका कंप्यूटर मॉडल बनाना लगभग नामुमकिन है!',
          deepInsightHi:
            'Fodor domain-specific, अनिवार्य, तेज़ और informationally encapsulated input modules को विश्वास तय करने वाले isotropic और Quinean central systems से अलग करते हैं। खास बात यह है कि ’Fodor’s First Law of the Nonexistence of Cognitive Science’ कहता है कि चूंकि central cognition non-modular और हर तरफ से संवेदनशील है, इसलिए computational cognitive science केवल परिधीय modular प्रक्रियाओं का ही सटीक मॉडल बना सकता है।',
        },
        {
          citation: 'D’Souza, D., & Karmiloff-Smith, A. (2011) — When Modularization Fails to Occur',
          simpleTakeaway:
            'If a child has a genetic condition like Williams syndrome, they might speak fluently yet struggle badly with simple puzzles or math. Some theorists claimed this proves the brain has neat, separate pre-wired modules—one intact, one broken. D’Souza and Karmiloff-Smith show that’s wrong: even the "good" skill works differently underneath! Specialization is a gradual developmental result—"modularization"—not a pre-installed factory setting.',
          deepInsight:
            'Critiquing the adult neuropsychology assumption of "residual normality" in developmental disorders, D’Souza and Karmiloff-Smith advance a neuroconstructivist model of gradual "modularization." Demonstrating that atypical brains exhibit subtle cross-domain cascades rather than isolated spared modules, they argue that domain-specificity emerges dynamically over ontogeny rather than being genetically prespecified at birth.',
          simpleTakeawayHi:
            'अगर किसी बच्चे को Williams syndrome जैसी आनुवंशिक स्थिति हो, तो वह बड़ी आसानी से अच्छी बातें कर सकता है लेकिन आसान पहेलियों या गणित में बहुत जूझता है। कुछ सिद्धांतकारों ने कहा कि इससे साबित होता है कि दिमाग में अलग-अलग जन्मजात modules हैं — एक ठीक और एक टूटा हुआ। D’Souza और Karmiloff-Smith दिखाते हैं कि यह गलत है: जो कौशल ’अच्छा’ दिख रहा है वह भी भीतर से बिल्कुल अलग तरीके से काम कर रहा होता है! विशेषता जन्मजात factory setting नहीं, बल्कि विकास के साथ धीरे-धीरे बनने वाली प्रक्रिया (’modularization’) है।',
          deepInsightHi:
            'विकासात्मक विकारों में वयस्क तंत्रिका-मनोविज्ञान की ’residual normality’ की धारणा की आलोचना करते हुए D’Souza और Karmiloff-Smith धीरे-धीरे होने वाले ’modularization’ का एक neuroconstructivist मॉडल रखते हैं। यह दिखाकर कि असामान्य मस्तिष्कों में अलग-अलग बचे हुए modules के बजाय सूक्ष्म cross-domain असर दिखते हैं, वे तर्क देते हैं कि domain-specificity जन्म से DNA में तय होने के बजाय पूरे विकास के दौरान गतिशील रूप से उभरती है।',
        },
      ],
      concepts: [
        {
          id: 'dse57_u1_c1',
          name: 'Fodorian Cognitive Architecture: Transducers, Input Systems, and Central Systems',
          tier: 'Basic',
          simpleBasicsHi:
            'Jerry Fodor (1985) के मुताबिक मन न तो एक साधारण कंप्यूटर है और न ही पूरी तरह बिखरे टुकड़े, बल्कि इसकी **तीन परतें** हैं: **transducers** (जो रोशनी-आवाज़ को न्यूरॉन संकेतों में बदलते हैं), **input systems / modules** (जैसे airport के X-ray scanner जो सिर्फ बैग की जांच करते हैं, न कि यात्री की खबर पढ़ते हैं), और **central systems** (जो जासूस के briefing room की तरह सब कुछ जोड़कर फैसले लेते हैं)।',
          simpleDeepHi:
            'Fodor के 1985 Précis में मानसिक क्षमताओं को ’horizontal’ (memory, attention — जो हर विषय में काम करें) और ’vertical’ (domain-specific, Franz Joseph Gall से प्रेरित) में बांटा गया है। Input modules कुल 9 लक्षण दिखाते हैं — जैसे तेज़, mandatory, shallow outputs, तय neural architecture और सबसे अहम, **informational encapsulation**।',
          layer1_whatIsIt:
            'Jerry Fodor proposes that the mind is not a single uniform general-purpose computer, nor a collection of completely separate minds. Instead, it has three sequential layers: transducers (which convert physical stimuli like light or sound into neural codes), input systems (specialized “modules” for vision, hearing, and linguistic parsing), and central systems (domain-general reasoning and belief fixation). Only input systems are modular.',
          layer2_whyItMattersAndAnalogy:
            'Think of an airport security checkpoint feeding into a detective’s briefing room. The scanners (input modules) run automatically, rapidly, and blindly on one kind of input—xraying bags without asking who the passenger is or what the news said this morning. The detective (central cognition) then integrates those scanner outputs with background knowledge, memories, and hypotheses to decide what is actually going on. Without fast, specialized input modules, the central mind would drown in raw sensory chaos before it could ever reason.',
          layer3_deepMechanism:
            'In Fodor’s 1985 Précis, cognitive faculties are classified along two axes: “horizontal” faculties (memory, attention, judgment—operating across all content domains) versus “vertical” faculties (domain-specific systems inspired by Franz Joseph Gall). Input systems are vertical computational mechanisms characterized by a cluster of nine diagnostic properties: (1) domain specificity (responding only to restricted stimulus classes such as phonetic features or 3D edge arrays), (2) mandatory operation (you cannot choose not to hear spoken words in a known language as meaningful speech rather than noise), (3) limited central access to intermediate representations, (4) high speed, (5) informational encapsulation, (6) shallow outputs (delivering basic categorizations like “dog” or syntactic parse trees rather than encyclopedic theory), (7) fixed neural architecture, (8) characteristic and specific breakdown patterns, and (9) characteristic ontogenetic pace and sequencing.',
          layer4_dialecticalObjections:
            'Cognitive neuropsychologists and massive modularists object from opposite directions. Connectionists and developmentalists (such as D’Souza & Karmiloff-Smith) argue that fixed neural architecture and characteristic breakdown are exaggerated: early cortical tissue is highly plastic and undergoes reorganization after focal injury. Conversely, evolutionary psychologists (Unit 3) argue that Fodor artificially restricts modularity to peripheral perception and language while leaving central thought mysteriously uncomputational.',
          layer5_expertFrontierAndTrap:
            'Exam Trap: Never equate Fodor’s “transducers” with “input modules.” Transducers (such as retinal rods and cones or cochlear hair cells) perform non-computational energy-to-signal conversion preserving stimulus covariation, whereas input systems are genuine inferential/computational devices that reconstruct distal layouts (e.g., 3D depth from 2D retinal disparity, or syntactic structure from acoustic waves) using tacit constraints. Also avoid saying Fodor claims modules have ALL nine properties to an absolute degree; Fodor treats modularity as a graded cluster concept anchored by informational encapsulation.',
          primarySource: 'Fodor, J. (1985). Précis of The Modularity of Mind. Behavioral and Brain Sciences, 8, 1–42.',
          recallAnchor: '3 Layers (Transducer → Input Module → Central System) + 9 Module Properties (Vertical, Fast, Mandatory, Shallow, Encapsulated).'
        },
        {
          id: 'dse57_u1_c2',
          name: 'Informational Encapsulation, Isotropy, and Fodor’s First Law',
          tier: 'Intermediate',
          simpleBasicsHi:
            '**Informational encapsulation** का मतलब है कि किसी input module के काम करते समय वह हमारे central cognition में रखी बाकी जानकारियों से मदद नहीं ले सकता — जैसे Müller-Lyer रेखाओं को स्केल से बराबर नाप लेने के बाद भी आंख का गहराई वाला module उन्हें अलग ही देखता है। इसके उलट central cognition **isotropic** (कोई भी जानकारी कहीं से भी जुड़ सकती है) और **Quinean** (पूरी व्यवस्था की सुसंगतता देखी जाती है) होता है।',
          simpleDeepHi:
            'Fodor encapsulation को ही ’essence of modularity’ मानते हैं — यानी यह domain specificity से भी बड़ा लक्षण है। चूंकि central सोच पूरी दुनिया के ज्ञान के लिए खुली (isotropic और Quinean) है, इसलिए कोई कंप्यूटर प्रोग्राम उसका मॉडल नहीं बना सकता; इसी को Fodor अपना निराशावादी **First Law of the Nonexistence of Cognitive Science** कहते हैं।',
          layer1_whatIsIt:
            'Informational encapsulation means an input module’s internal processing cannot access the broader database of beliefs, expectations, and desires stored in central cognition. By contrast, central cognition is both isotropic (any belief might become relevant to evaluating any other) and Quinean (beliefs are judged holistically by overall coherence and simplicity). Because central systems lack encapsulation, Fodor concludes that cognitive science can explain input modules computationally, but not central thought.',
          layer2_whyItMattersAndAnalogy:
            'Consider the Müller-Lyer optical illusion: two equal lines look unequal because of inward- and outward-pointing arrowheads. Even after you measure both lines with a ruler and firmly believe they are equal, they still look unequal. Your visual depth-scaling module is “encapsulated” from your conscious geometrical knowledge. Why is that good design? If a tiger lunges from the bushes, you want your visual system to compute shape and motion immediately based on visual cues alone—not pause to consult your philosophical beliefs about optics or mammal taxonomy.',
          layer3_deepMechanism:
            'Fodor elevates informational encapsulation above domain specificity as the “essence of modularity.” Step 1: Distinguish domain specificity (the range of inputs a system processes) from encapsulation (the range of stored information a system can consult while processing). A system could be domain-specific (e.g., chess expertise) yet unencapsulated (drawing on general reasoning). Step 2: Analyze central belief fixation (analogous to scientific confirmation). Central thought is isotropic: facts from botany, optics, or history can unexpectedly confirm a claim in astronomy. Step 3: Central thought is Quinean: confirmation depends on global properties of the entire belief network (simplicity, conservatism, coherence). Step 4: Since computational processes require circumscribed frames of relevant data, holistic unencapsulated central thought resists mechanistic modeling—yielding “Fodor’s First Law of the Nonexistence of Cognitive Science”: the more global a cognitive process is, the less anybody understands it.',
          layer4_dialecticalObjections:
            'Two major counterattacks target this thesis. First, Prinz (Unit 2) cites top-down contextual effects—such as phonemic restoration, perceptual expectation, and attentional modulation—to argue that even early input systems are far less encapsulated than Fodor claims. Second, Carruthers (Unit 3) argues that Fodor’s Quinean picture leads to computational paralysis (combinatorial explosion): real biological brains could never search an unrestricted belief web in real time, proving that central cognition itself must use frugally encapsulated modules.',
          layer5_expertFrontierAndTrap:
            'Subtle Distinction: Distinguish “informational encapsulation” from “inaccessibility” (limited central access). Encapsulation blocks information flowing TOP-DOWN from central beliefs into the module’s internal operations; limited central access blocks central systems from reading the module’s INTERMEDIATE computational steps (you hear the final parsed word, not the intermediate phonetic feature matrices). Also distinguish encapsulation from Pylyshyn’s “cognitive impenetrability”: Fodor’s encapsulation encompasses not just immunity to explicit propositional beliefs, but isolation from all extra-modular databases (though intradomain top-down feedback within a module, such as lexical bias inside language parsing, can remain compatible with encapsulation relative to central beliefs).',
          primarySource: 'Fodor, J. (1985). Précis of The Modularity of Mind. Behavioral and Brain Sciences, 8, 1–42.',
          recallAnchor: 'Encapsulation = Top-Down Shield (Müller-Lyer); Central = Isotropic + Quinean → Fodor’s First Law.'
        },
        {
          id: 'dse57_u1_c3',
          name: 'Developmental Modularization and the Critique of Residual Normality',
          tier: 'Advanced',
          simpleBasicsHi:
            'Dean D’Souza और Annette Karmiloff-Smith (2011) विकास की तस्वीर उलट देते हैं: बच्चे के दिमाग को बने-बनाए Lego bricks का किला मत मानिए जहाँ एक ईंट टूटने पर बाकी ईंटें बिल्कुल पहले जैसी बची रहें, बल्कि एक परतदार केक समझिए जहाँ शुरुआत की एक कमी पूरे स्वाद और बनावट को बदल देती है। Modules जन्म से फिट नहीं होते, बल्कि समय और अनुभव के साथ **modularization** से बनते हैं।',
          simpleDeepHi:
            'वे तीन कदमों में अपनी बात रखते हैं: नवजात शिशु में कड़े domain-specific modules नहीं बल्कि सूक्ष्म **domain-relevant biases** होते हैं; विकासात्मक बदलाव से ये इलाके विशेषज्ञ बनते हैं; और **Williams syndrome** में भाषा अच्छी दिखने के बावजूद भीतर से प्रक्रिया अलग होती है — जो वयस्क मॉडल की **residual normality** धारणा को गलत साबित करती है।',
          layer1_whatIsIt:
            'Dean D’Souza and Annette Karmiloff-Smith (2011) invert Fodor’s picture of development: modules are not pre-packaged biological givens present at birth; rather, modularization is an active, gradual developmental process through which initially plastic, widely interconnected brain circuits specialize over time. When early low-level neurodevelopmental constraints go awry—as in Williams Syndrome—modularization itself fails or unfolds atypically, refuting the nativist claim that disorders leave untouched “intact” innate modules alongside “broken” ones.',
          layer2_whyItMattersAndAnalogy:
            'Imagine baking a layered cake versus assembling Lego bricks. If a Lego castle has a cracked tower while the drawbridge looks fine, you can safely say the drawbridge brick was unaffected. Classic nativist neuropsychology treats the developing child’s brain like Lego bricks: if a person with Williams Syndrome speaks fluently yet struggles to draw a bicycle, nativists conclude the “language module” is intact and the “visuospatial module” is broken. D’Souza and Karmiloff-Smith show the brain is like baking a cake: altering the oven temperature or flour ratio early on changes the chemistry of the entire cake. Even the parts that look superficially normal on the surface have a different internal texture because they compensated throughout development.',
          layer3_deepMechanism:
            'D’Souza and Karmiloff-Smith build their developmental model in three steps. Step 1 (Domain-Relevant vs. Domain-Specific): Neonates do not start with hard-wired, domain-specific modules; they start with subtle, domain-relevant biases (differences in neural firing thresholds, neurotransmitter densities, oscillatory timing, or sensory preferences) that make certain cortical pathways slightly better suited to process fast auditory transitions or slow spatial relations. Step 2 (Modularization via Interaction): Through repeated interaction with structured environmental input, competitive neural selection prunes connections and progressively encapsulates circuits into specialized, automated networks—producing adult-like modularity as a *result* of development, not its starting point. Step 3 (Atypical Cascades & Failure of Modularization): In Williams Syndrome (caused by a microdeletion on chromosome 7q11.23), infants display atypical eye-movement planning (“sticky fixation”) and altered basic perceptual processing. Crucially, even seemingly “spared” abilities like face recognition or vocabulary turn out, under neuroimaging and fine-grained behavioral testing, to rely on atypical feature-by-feature strategies and widespread bilateral brain activation rather than specialized, localized modules.',
          layer4_dialecticalObjections:
            'Nativist defenders reply that some neonatal capacities (such as basic object permanence expectations, numerical subitizing, or face-like preference at birth) emerge too early to be purely learned, and that classic adult double dissociations (e.g., Broca’s vs. Wernicke’s aphasia, prosopagnosia vs. object agnosia) still demonstrate strict modular separation. D’Souza and Karmiloff-Smith answer that adult double dissociations reflect the *end-state* of modularization after years of specialization—extending adult neuropsychological logic backward to infancy commits a serious developmental fallacy.',
          layer5_expertFrontierAndTrap:
            'Expert Trap: Do not confuse Karmiloff-Smith’s “neuroconstructivist modularization” with “blank-slate empiricism.” D’Souza and Karmiloff-Smith explicitly retain innate biological constraints, but relocate them from high-level, domain-specific representational modules to low-level, domain-relevant architectural, computational, and temporal biases. Furthermore, remember the exact name of the nativist assumption they refute: the “residual normality” assumption—the mistaken belief that in a developmental disorder, unimpaired behavioral scores prove the existence of a completely normal, isolated innate module.',
          primarySource: 'D’Souza, D., & Karmiloff-Smith, A. (2011). When modularization fails to occur: A developmental perspective. Cognitive Neuropsychology, 28(3–4), 276–287.',
          recallAnchor: 'Domain-Relevant Biases → Ontogenetic Modularization; Williams Syndrome refutes “Residual Normality.”'
        }
      ],
      argumentReconstructions: [
        {
          id: 'dse57_u1_a1',
          title: 'Fodor’s Non-Modularity of Central Cognition Argument',
          proponent: 'Jerry A. Fodor',
          sourceWork: 'Précis of The Modularity of Mind (1985), BBS 8, 1–42',
          premises: [
            'P1: A cognitive system is genuinely modular only if its internal operations are informationally encapsulated from the rest of the mind’s stored beliefs.',
            'P2: Central cognitive processes—specifically nondemonstrative belief fixation and scientific/everyday abduction—are isotropic (any belief in the total web may bear evidentially on any hypothesis) and Quinean (acceptance depends on global coherence, simplicity, and conservatism of the entire belief system).',
            'P3: Any system whose confirmation procedures are isotropic and Quinean cannot restrict itself to a bounded, pre-specified database of background beliefs.'
          ],
          bridgeRule: 'Modus Tollens on Modularity Requirement (∀x [Modular(x) → Encapsulated(x)], ¬Encapsulated(Central) ⊢ ¬Modular(Central))',
          conclusion: 'Therefore, central cognitive systems cannot be modular; modularity is restricted to peripheral input (and output) systems, leaving central thought largely intractable to current computational cognitive science (Fodor’s First Law).',
          classicObjection:
            'Massive modularists (Carruthers 2006; Barrett & Kurzban 2006) object that P1 relies on an overly strict, “wide-scope” reading of encapsulation, and that P2/P3 describe an idealized epistemic norm rather than a physically realizable brain mechanism, which would suffer combinatorial explosion if it actually checked every belief.',
          counterReply:
            'Fodor acknowledges that real humans use heuristics and shortcuts, yet insists that whenever genuine abduction occurs (seeing unexpected analogies across disparate domains), there is no principled, non-arbitrary boundary marking which background knowledge can be excluded in advance.',
          simpleSummaryHi:
            'Fodor का तर्क है कि कोई भी सिस्टम तभी सचमुच modular होता है जब वह **informationally encapsulated** हो (यानी बाहर की stored beliefs से कटा हो), लेकिन हमारी central cognition — खासकर belief fixation और abduction — **isotropic** और **Quinean** होती है (जहाँ कोई भी जानकारी किसी भी hypothesis के लिए काम आ सकती है)। इसलिए Modus Tollens से सिद्ध होता है कि central systems modular नहीं हो सकते और modularity केवल peripheral input systems तक सीमित है। जब massive modularists (Carruthers, Barrett & Kurzban) कहते हैं कि Fodor का encapsulation पैमाना बहुत सख्त है, तो Fodor जवाब देते हैं कि shortcuts के बावजूद सच्चे scientific या रोज़मर्रा के abduction में global ज्ञान को जोड़ना ही पड़ता है।',
        },
        {
          id: 'dse57_u1_a2',
          title: 'The Developmental Critique of Innate Modularity & Residual Normality',
          proponent: 'Dean D’Souza & Annette Karmiloff-Smith',
          sourceWork: 'When modularization fails to occur: A developmental perspective (2011)',
          premises: [
            'P1: Classical nativist neuropsychology infers from uneven behavioral profiles in developmental disorders (e.g., fluent speech vs. impaired visuospatial skills in Williams Syndrome) that an innate module A is damaged while an innate module B remains intact (“residual normality”).',
            'P2: Empirical developmental tracking shows that atypical micro-level constraints (such as altered eye-movement control, synaptic plasticity, or timing) cascade across interacting brain networks from infancy onward.',
            'P3: Fine-grained cognitive and neuroimaging analyses of seemingly “spared” domains (e.g., face processing and language in Williams Syndrome) reveal atypical underlying processes and diffuse neural recruitment rather than normal adult-like modular specialization.'
          ],
          bridgeRule: 'Refutation by Developmental Counterexample & Inference to Best Explanation',
          conclusion: 'Therefore, apparent domain-level dissociations in developmental disorders reflect failed or altered ontogenetic modularization across an interconnected brain, not intact versus broken innate modules.',
          classicObjection:
            'Nativists argue that if language scores in Williams Syndrome match mental-age or chronological peers on standardized tests, the computational mechanism for syntax must still be functionally intact.',
          counterReply:
            'D’Souza & Karmiloff-Smith demonstrate that identical behavioral accuracy on standardized tests can mask radically different underlying cognitive strategies (e.g., piecemeal, featural face matching instead of configural/holistic processing), proving behavioral equivalence does not entail structural normality.',
          simpleSummaryHi:
            'D’Souza और Karmiloff-Smith का तर्क है कि पारंपरिक nativists developmental disorders (जैसे Williams Syndrome में बोलने की अच्छी क्षमता और visuospatial कमज़ोरी) को देखकर गलत निष्कर्ष निकालते हैं कि जन्म से एक भाषा-module सही है और दूसरा टूटा है। असल विकास की जाँच दिखाती है कि शुरुआती छोटे बदलाव पूरे आपस में जुड़े दिमाग़ पर असर डालते हैं, और "बचे हुए" माने जाने वाले क्षेत्रों में भी व्यक्ति अलग और असामान्य रणनीतियों से काम करता है (यानी **residual normality** गलत है)। जब nativists कहते हैं कि standardized test के नंबर बराबर हैं तो अंदरूनी तंत्र भी सामान्य होगा, तो वे जवाब देते हैं कि एक जैसे test scores के पीछे बिल्कुल अलग cognitive और neural तरीके छिपे हो सकते हैं।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Informational Encapsulation',
          transliteration: 'Latin: in + capsula (in a small box)',
          tradition: 'Fodorian Cognitive Architecture',
          literalMeaning: 'Sealed inside a capsule against outside information.',
          technicalMeaning:
            'The architectural property whereby a module’s internal computational steps have access only to proprietary bottom-up inputs and local intra-modular rules, remaining immune to top-down central beliefs and expectations.',
          simpleMeaningHi:
            'यह किसी module का वह गुण है जिसमें उसकी अंदरूनी गणना केवल अपने तयशुदा bottom-up inputs और स्थानीय नियमों तक सीमित रहती है, और दिमाग़ के बाहरी विश्वासों या उम्मीदों से प्रभावित नहीं होती। इसका विपरीत **isotropy** और **cognitive penetrability** है।',
          contrastTerm: 'Isotropy / Cognitive Penetrability',
          sourceAnchor: 'Fodor (1985), BBS 8, 1–42'
        },
        {
          term: 'Isotropy',
          transliteration: 'Greek: isos (equal) + tropos (direction/turn)',
          tradition: 'Fodorian Philosophy of Cognitive Science',
          literalMeaning: 'Uniform in all directions.',
          technicalMeaning:
            'The epistemic property of central belief fixation whereby facts from any domain of knowledge can, in principle, turn out to be evidentially relevant to confirming or disconfirming any hypothesis.',
          simpleMeaningHi:
            'Central belief fixation का वह गुण जहाँ हमारे पूरे ज्ञान के किसी भी क्षेत्र का कोई भी तथ्य किसी भी hypothesis को सही या गलत साबित करने में प्रासंगिक हो सकता है। इसका विपरीत **domain specificity** और **encapsulation** है।',
          contrastTerm: 'Domain Specificity / Encapsulation',
          sourceAnchor: 'Fodor (1985), BBS 8, 1–42'
        },
        {
          term: 'Quinean Holism',
          tradition: 'Analytic Epistemology / Cognitive Architecture',
          literalMeaning: 'Named after W. V. O. Quine’s confirmation holism.',
          technicalMeaning:
            'The feature of central reasoning whereby the degree of confirmation assigned to a hypothesis depends on global properties (simplicity, conservatism, coherence) of the entire belief web taken as a whole.',
          simpleMeaningHi:
            'Central reasoning की वह विशेषता जिसमें किसी hypothesis की पुष्टि अलग-थलग नहीं बल्कि हमारे पूरे belief web के समग्र गुणों (सरलता, संगति, रूढ़िवादिता) के आधार पर होती है।',
          contrastTerm: 'Local / Frugal Heuristic Evaluation',
          sourceAnchor: 'Fodor (1985), BBS 8, 1–42'
        },
        {
          term: 'Modularization (vs. Innate Modularity)',
          tradition: 'Neuroconstructivist Developmental Neuropsychology',
          literalMeaning: 'The process of becoming modular over time.',
          technicalMeaning:
            'The gradual ontogenetic emergence of specialized, quasi-encapsulated neural circuits from initially plastic, domain-relevant cortical networks interacting with structured environments.',
          simpleMeaningHi:
            'जन्म से बने-बनाए modules के बजाय, विकास (ontogeny) के दौरान लचीले और domain-relevant मस्तिष्क networks का वातावरण के साथ जुड़कर धीरे-धीरे विशेषीकृत (modular) बनते जाना।',
          contrastTerm: 'Pre-specified / Innate Modularity',
          sourceAnchor: 'D’Souza & Karmiloff-Smith (2011), Cognitive Neuropsychology 28'
        }
      ]
    },
    {
      unitNumber: 2,
      unitTitle: 'Developmentalist Perspective on the Mind',
      whatThisUnitCovers:
        'This unit examines two powerful challenges to innate, encapsulated modularity. First, Jesse Prinz (2006) systematically attacks Fodor’s and evolutionary psychology’s modularity criteria—arguing that perception and cognition are heavily permeated by top-down expectations, context, and learned expertise rather than encapsulated innate mechanisms. Second, Paul Griffiths and Karola Stotz (2000) bring Developmental Systems Theory (DST) from philosophy of biology into cognitive science, dismantling the “genetic blueprint” model and showing how human cognition grows through multi-level interactions across genetic, cellular, organismal, and environmental resources.',
      simpleIntro:
        'Do your eyes really wear blinders against what you think and feel, or can top-down beliefs and expertise actually reshape how you perceive? And is it even useful anymore to ask whether a trait is "50% innate genes and 50% learned environment"? Unit 2 pushes back hard against static modularity. Jesse Prinz argues that what looks like rigid innate modules often turns out to be flexible, learned habits and top-down influence. Then Paul Griffiths and Karola Stotz introduce Developmental Systems Theory, showing that genes, cells, parents, and culture build the mind together as equal partners.',
      simpleIntroHi:
        'क्या आपकी आंखें सचमुच आपकी सोच और उम्मीदों से बंद रहती हैं, या फिर आपका ज्ञान और अनुभव सीधे इस बात को बदल सकता है कि आप क्या देखते हैं? और क्या यह पूछना भी अब सही है कि कोई गुण ’50% जन्मजात जीन से आया और 50% माहौल से सीखा गया’? Unit 2 जड़ modularity का कड़ा विरोध करता है। Jesse Prinz बताते हैं कि जो जन्मजात modules दिखते हैं, वे अक्सर लचीली सीखी हुई आदतें और top-down असर होते हैं। फिर Paul Griffiths और Karola Stotz Developmental Systems Theory लाकर दिखाते हैं कि जीन, कोशिकाएं, माता-पिता और संस्कृति बराबर के साझेदार बनकर मन गढ़ते हैं।',
      readingGuides: [
        {
          citation: 'Prinz, J. J. (2006) — Is the Mind Really Modular? (pp. 22–36)',
          simpleTakeaway:
            'Fodor claimed that modules are sealed off, fast, and born ready. Jesse Prinz tests every single item on Fodor’s checklist and finds cracks everywhere. Expert birdwatchers or radiologists train their eyes to see patterns novices miss, and expectations constantly color what we hear or see. Rather than fixed hardware compartments, much of our brain works through flexible, learned specialization.',
          deepInsight:
            'Prinz systematically dismantles Fodor’s nine diagnostic criteria for modularity—especially informational encapsulation, innateness, and domain specificity. Citing evidence of top-down cognitive penetration (how expectations, attention, and concepts modulate early perception) and acquired expertise, Prinz argues that apparent modularity reflects automatized learning and functional specialization rather than hardwired, impenetrable mental organs.',
          simpleTakeawayHi:
            'Fodor का दावा था कि modules बंद, तेज़ और जन्म से तैयार होते हैं। Jesse Prinz Fodor की इस सूची के हर एक बिंदु को परखते हैं और हर जगह दरारें ढूंढ निकालते हैं। माहिर पक्षी-प्रेमी या रेडियोलॉजिस्ट अपनी आंखों को ऐसे पैटर्न देखने की ट्रेनिंग दे लेते हैं जो आम लोग नहीं देख पाते, और हमारी उम्मीदें लगातार तय करती हैं कि हम क्या सुनते या देखते हैं। पक्के हार्डवेयर डिब्बों के बजाय, हमारा दिमाग काफी हद तक लचीली और सीखी हुई विशेषज्ञता से चलता है।',
          deepInsightHi:
            'Prinz Fodor के नौ modularity मानदंडों — खासकर informational encapsulation, innateness और domain specificity — को एक-एक कर ध्वस्त करते हैं। Top-down cognitive penetration (कि उम्मीदें, ध्यान और अवधारणाएं शुरुआती बोध को कैसे बदलती हैं) और अर्जित विशेषज्ञता के प्रमाण देते हुए Prinz तर्क देते हैं कि कथित modularity जन्मजात अभेद्य मानसिक अंगों के बजाय स्वचालित सीखने और कार्यात्मक विशेषज्ञता का नतीजा है।',
        },
        {
          citation: 'Griffiths, P. E., & Stotz, K. (2000) — How the Mind Grows (Synthese, 122, pp. 29–51)',
          simpleTakeaway:
            'Trying to split a person’s mind into "what came from DNA" versus "what came from upbringing" is like asking whether the area of a rectangle comes more from its length or its width! Griffiths and Stotz introduce Developmental Systems Theory: genes do not hold a magic blueprint inside a closed box; a mind grows out of a whole web of DNA, cells, physical bodies, and cultural environments working side by side.',
          deepInsight:
            'Applying Developmental Systems Theory (DST) to cognitive science, Griffiths and Stotz defend the "causal parity thesis" against evolutionary psychology’s gene-centric nativism. Dismantling the classical innate/acquired dichotomy, they conceptualize cognitive development as dynamic epigenetic reconstruction across nested biological, ecological, and sociocultural matrices—where environmental scaffolds are just as evolutionarily inherited as DNA sequences.',
          simpleTakeawayHi:
            'किसी इंसान के मन को ’DNA से क्या आया’ और ’परवरिश से क्या आया’ में बांटने की कोशिश वैसी ही है जैसे पूछना कि किसी आयत का क्षेत्रफल उसकी लंबाई से ज़्यादा आता है या चौड़ाई से! Griffiths और Stotz Developmental Systems Theory (DST) पेश करते हैं: जीन किसी बंद बक्से में रखा जादुई नक्शा नहीं हैं; एक मन DNA, कोशिकाओं, शरीर और सांस्कृतिक माहौल के एक पूरे जाल के साथ मिलकर बढ़ता है।',
          deepInsightHi:
            'Cognitive science पर Developmental Systems Theory (DST) लागू करते हुए Griffiths और Stotz विकासवादी मनोविज्ञान के जीन-केंद्रित nativism के खिलाफ ’causal parity thesis’ का बचाव करते हैं। क्लासिकल innate/acquired विभाजन को तोड़कर वे संज्ञानात्मक विकास को जैविक, पारिस्थितिक और सामाजिक-सांस्कृतिक परतों में गतिशील epigenetic पुनर्निर्माण के रूप में देखते हैं — जहाँ पर्यावरणीय सहारे भी DNA जितना ही पीढ़ी-दर-पीढ़ी विरासत में मिलते हैं।',
        },
      ],
      concepts: [
        {
          id: 'dse57_u2_c1',
          name: 'Prinz’s Anti-Modularity Critique: Top-Down Penetration and Learned Expertise',
          tier: 'Basic',
          simpleBasicsHi:
            'Jesse Prinz (2006) साफ कहते हैं कि हमारा मन असली अर्थ में **modular नहीं है** — न तो उच्च सोच में और न ही शुरुआती इंद्रियों में। मानिए कोई कहे कि आपके फोन में अंग्रेज़ी पढ़ने, रेसिपी पढ़ने और पक्षी पहचानने के लिए तीन बंद हार्डवेयर चिप लगे हैं, जबकि अंदर एक ही लचीला प्रोसेसर है जो software और अभ्यास से अलग-अलग काम सीख लेता है; ऐसे ही **top-down penetration** और अभ्यास हमारी इंद्रियों के काम करने का तरीका बदल देते हैं।',
          simpleDeepHi:
            'Prinz Fodor की कसौटी को सबूतों से काटते हैं: **phonemic restoration** और **McGurk effect** साबित करते हैं कि भाषा व दृष्टि आपस में खुले हैं (no strict encapsulation); **Greeble expertise** जैसे प्रयोग दिखाते हैं कि जन्मजात चेहरा-मॉड्यूल जैसी दिखने वाली चीज़ अभ्यास से बनती है; और पुरानी सोच की तुलना में दिमाग में cross-talk और प्लास्टिसिटी बहुत गहरी है।',
          layer1_whatIsIt:
            'Jesse Prinz argues that the mind is NOT truly modular—not even in peripheral perception, let alone in central thought. When we examine real psychological and neuroscientific data, supposed modules routinely violate Fodor’s key criteria: they are penetrated by top-down beliefs and attention, they are not strictly localized or isolated, and apparent “innate domain-specific modules” (like face recognition) are often products of intensive learned expertise.',
          layer2_whyItMattersAndAnalogy:
            'Suppose someone claims a smartphone has separate, sealed hardware chips for reading English, reading recipes, and recognizing bird photos. Then an engineer opens the phone and finds one shared flexible processor whose behavior shifts depending on which software app and downloaded database are active. Prinz argues the modularity theorist mistakes specialized *tasks* and *habits of expertise* for hardwired, encapsulated *modules*. Even bird-watchers or Greeble-experts recruit the “face area” (Fusiform Face Area) when discriminating novel objects holistically—showing the system specializes for a computational *strategy* acquired through experience, not an innate face module.',
          layer3_deepMechanism:
            'In “Is the Mind Really Modular?” (2006), Prinz inspects Fodor’s criteria one by one against empirical cognitive science. Step 1 (Against Encapsulation): Prinz highlights top-down influences on perception—such as phonemic restoration (hearing a missing phoneme when context predicts the word), cross-modal integration (the McGurk effect, where seeing lip movements alters what syllable you hear), and attentional feedback from frontal/parietal areas modulating early visual cortex (V1/V4). Step 2 (Against Domain Specificity as Innate): Apparent domain-specific neural areas, such as the Fusiform Face Area (FFA), respond strongly to non-face objects (cars, birds, artificial “Greebles”) once subjects acquire subordinate-level expertise, showing domain specificity is often functional expertise rather than innate content restriction. Step 3 (Against Inaccessibility & Mandatory Rigidity): Visual imagery and voluntary attentional shifts reshape perceptual interpretation (e.g., ambiguous figures like the duck-rabbit), undermining strict automaticity and isolation.',
          layer4_dialecticalObjections:
            'Modularists (such as Carruthers and Barrett & Kurzban in Unit 3) respond that Prinz attacks an overly rigid “Fodorian strawman.” They argue that cross-modal effects (like McGurk) simply show two sensory systems sharing a common perceptual interface, not penetration by *central beliefs*, and that top-down attention alters *which inputs* enter a module without rewriting the module’s internal algorithms.',
          layer5_expertFrontierAndTrap:
            'Exam Trap: Prinz does NOT deny that the brain exhibits functional specialization or division of labor! His target is the stronger thesis that cognitive systems are *innate*, *strictly domain-specific*, and *informationally encapsulated* modules. When answering exam questions on Prinz, carefully distinguish *intra-perceptual cross-talk* (e.g., vision influencing audition in the McGurk effect) from *central-to-perceptual cognitive penetration* (beliefs/expectations altering perceptual categorization), and show how Prinz marshals both against Fodorian isolation.',
          primarySource: 'Prinz, J. J. (2006). Is the Mind Really Modular? In R. J. Stainton (Ed.), Contemporary Debates in Cognitive Science (pp. 22–36). Blackwell.',
          recallAnchor: 'Prinz (2006): Top-down penetration + McGurk/Phonemic Restoration + Greeble Expertise ≠ Innate Encapsulated Modules.'
        },
        {
          id: 'dse57_u2_c2',
          name: 'Developmental Systems Theory (DST) and the Causal Parity Thesis',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Paul Griffiths और Karola Stotz (2000) इस मशहूर विचार को नकारते हैं कि जीन मन का एक ’blueprint’ रखते हैं और पर्यावरण बस उसे चालू करता है। सोचिए कोई पूछे कि वायलिन की धुन लकड़ी से आती है, तार से, या बजाने वाले के हाथ से — साफ है कि धुन सबके मेल से बनती है! **Developmental Systems Theory (DST)** इसी को **Causal Parity Thesis** कहती है: मन बनने में DNA और माहौल का बराबरी का कारण-हिस्सा है।',
          simpleDeepHi:
            'DST तीन बड़े कदम उठाती है: पहला **Causal Parity** (जीन बनाम सीखने का बंटवारा असंगत है); दूसरा **Extended Inheritance** (मां के अंडे का रसायन, घोंसला, भाषा और औज़ार भी अगली पीढ़ी को विरासत में मिलते हैं); और तीसरा **Niche Construction** (जीव खुद ऐसा माहौल गढ़ते हैं जो उनके विकास को दिशा देता है)।',
          layer1_whatIsIt:
            'Paul Griffiths and Karola Stotz (2000) reject the widespread idea that genes contain a “program” or “blueprint” for innate mental modules while the environment merely triggers or tweaks them. Instead, under Developmental Systems Theory (DST), cognition grows out of an entire developmental matrix of interacting resources—genetic, cellular, organismal, ecological, and cultural—none of which holds privileged instructional monopoly over the phenotype.',
          layer2_whyItMattersAndAnalogy:
            'Consider asking whether the melody of a violin comes from the wood, the strings, the bow, or the violinist’s muscles. Obviously, it emerges only from the dynamic physical coupling of all of them. Traditional nativism treats DNA like a sheet music score and everything else like a generic speaker playing it back. Griffiths and Stotz point out that DNA is inert without cellular machinery, cytoplasmic gradients, neural firing patterns, maternal physiology, and social learning environments—and those non-genetic resources carry genuine developmental information across generations too.',
          layer3_deepMechanism:
            'Griffiths and Stotz apply DST to the biology of cognition in three core moves. Step 1 (Causal Parity): Any attempt to divide traits into “genetically specified/innate” versus “environmentally learned” fails because genes and non-genetic factors stand on an equal causal footing in explaining how traits develop. Even when genetic differences correlate with behavioral variance in a population (heritability), that statistic measures variance in a *specific* environment, not causal autonomy of genes. Step 2 (Rejection of the Genetic Information/Program Metaphor): While DNA sequence specifies amino-acid order in proteins, it does not contain semantic or architectural representations of adult cognitive modules; phenotypic structure is *constructed epigenetically* during development. Step 3 (Extended Inheritance & Niche Construction): Organisms inherit not just chromosomes, but cellular architecture, gut/neural micro-environments, habitat structures, and cultural artifacts (e.g., language, tool practices) that reliably stabilize cognitive development across generations.',
          layer4_dialecticalObjections:
            'Mainstream evolutionary psychologists object that DST blurs a vital explanatory distinction: genes are uniquely *copied* with high fidelity via DNA replication and serve as the primary target of natural selection, whereas environmental inputs are merely background conditions. Griffiths and Stotz counter that non-genetic developmental resources (such as imprinting stimuli, maternal hormones, or human linguistic environments) are also reliably reconstructed across life cycles and enter directly into evolutionary selection dynamics.',
          layer5_expertFrontierAndTrap:
            'Expert Nuance: Causal Parity does NOT mean “all causes have equal effect size” or “genes don’t matter.” It is a *conceptual* parity thesis: neither genes nor environment possess a special, non-empirical metaphysical status as the sole source of “form,” “design,” or “information.” Furthermore, note how Griffiths & Stotz criticize *both* naive evolutionary psychology (which locates mind-design exclusively in DNA) *and* naive blank-slate social constructivism (which ignores biological constraints in developmental systems).',
          primarySource: 'Griffiths, P. E., & Stotz, K. (2000). How the mind grows: A developmental perspective on the biology of cognition. Synthese, 122, 29–51.',
          recallAnchor: 'DST (Griffiths & Stotz 2000): Causal Parity + Extended Inheritance + Niche Construction → No Genetic Blueprint.'
        },
        {
          id: 'dse57_u2_c3',
          name: 'Dismantling the Innate vs. Acquired Dichotomy via Epigenetic Matrices',
          tier: 'Expert',
          simpleBasicsHi:
            'आम बहस पूछती है कि कोई दिमाग की खूबी **innate** (जन्म से DNA में पक्की) है या **acquired** (अनुभव से सीखी)। पक्षियों के गाने को देखिए: हर पीढ़ी के पक्षी अपनी प्रजाति का गीत ठीक वैसे ही गाते हैं — इसलिए नहीं कि गाना DNA में रिकॉर्ड है, बल्कि इसलिए कि चूजे उसी घोंसले में पैदा होते हैं जहाँ बड़े पक्षी गाते हैं और सुनने के अंग सही समय पर तैयार होते हैं; इस तरह पुरानी द्विभाजन (binary) टूट जाती है।',
          simpleDeepHi:
            'Griffiths और Stotz दिखाते हैं कि evolutionary psychology ’हर सामान्य व्यक्ति में मिलने वाली उपयोगी खूबी’ से सीधे ’जन्मजात जीन मॉड्यूल’ पर छलांग लगा देती है। असल बात यह है कि **phylogenetic recurrence** यानी हर पीढ़ी में दोहराव बिना किसी genetic preformation के भी पूरे developmental matrix के बार-बार मिलने से होता है — जिसे **canalization**, timing और environmental scaffolding चलाते हैं।',
          layer1_whatIsIt:
            'Standard modularity debates ask whether cognitive structures are “innate” (genetically hardwired) or “acquired” (learned from experience). Griffiths and Stotz argue that this binary collapses once we understand epigenesis: traits that reliably reappear across generations in every normal member of a species do so because the whole developmental matrix recurs, not because a module was pre-formed in the genome.',
          layer2_whyItMattersAndAnalogy:
            'Take birdsong or human depth perception. Some songbirds reliably sing their species-typical song every generation—not because the song’s notes are pre-recorded inside DNA, but because chicks reliably hatch in nests where adult conspecifics sing, possess auditory circuitry tuned to certain frequencies, and practice vocalizing while hearing themselves. Remove the environmental feedback, and the “innate” behavior collapses. Reliable recurrence does not prove genetic preformation.',
          layer3_deepMechanism:
            'Griffiths and Stotz dissect how evolutionary psychology leaps from “universal, adaptive species-typical trait” to “innate genetic module.” Step 1: Evolutionary psychologists assume that if natural selection shaped a cognitive capacity in the Environment of Evolutionary Adaptedness (EEA), it must be encoded in the genome as a dedicated module buffered against environmental noise. Step 2: Griffiths and Stotz show that evolution actually selects *life-cycle developmental systems*. Selection routinely relies on reliable environmental regularities (gravity, light, conspecific vocalizations, maternal care) as stable scaffolding rather than redundantly encoding everything inside DNA. Step 3: Consequently, “innateness” splinters into distinct, non-equivalent biological notions—canalization (developmental buffering), presence at birth, phylogenetic antiquity, or lack of learning—none of which uniquely licenses the inference to encapsulated, genetically encoded modules.',
          layer4_dialecticalObjections:
            'Critics argue that without a concept of innateness, developmental psychology loses the ability to explain why human infants develop language while chimpanzees raised in the exact same human household do not. Griffiths and Stotz reply that DST fully explains species differences: humans and chimpanzees bring different *genetic and physiological starting resources* into the developmental system, yielding different developmental trajectories—without needing to posit pre-formed, encapsulated “language modules” sitting inside the human genome.',
          layer5_expertFrontierAndTrap:
            'Expert Trap: Be careful with the term *canalization* (originally Waddington). A highly canalized trait develops reliably across a wide range of environmental perturbations—so students often mistake canalization for “purely genetic.” Griffiths and Stotz emphasize that developmental stability (canalization) is itself a systemic property of the *entire* organism-environment developmental network, not an exclusive property of genes alone.',
          primarySource: 'Griffiths, P. E., & Stotz, K. (2000). How the mind grows: A developmental perspective on the biology of cognition. Synthese, 122, 29–51.',
          recallAnchor: 'Phylogenetic Recurrence ≠ Genetic Preformation; “Innateness” splinters into Canalization, Timing, & Scaffolding.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'dse57_u2_a1',
          title: 'Prinz’s Empirical Argument Against Strict Modularity',
          proponent: 'Jesse J. Prinz',
          sourceWork: 'Is the Mind Really Modular? (2006), in Contemporary Debates in Cognitive Science, pp. 22–36',
          premises: [
            'P1: Under Fodorian modularity, genuine cognitive modules must be informationally encapsulated, domain-specific, fast/mandatory, and typically backed by innate, dedicated neural architecture.',
            'P2: Empirical findings show pervasive top-down modulation and cross-modal interference in perception and language (e.g., phonemic restoration, McGurk effect, attentional modulation of early visual cortex).',
            'P3: Putatively innate, domain-specific neural substrates such as the Fusiform Face Area (FFA) can be recruited for non-face categories (e.g., Greebles, birds, cars) following learned subordinate-level perceptual expertise.'
          ],
          bridgeRule: 'Modus Tollens against Modularity Criteria + Alternative Hypothesis (Learned Expertise)',
          conclusion: 'Therefore, neither peripheral perception nor central cognition satisfies the strict conjunction of Fodorian modularity criteria; apparent modularity reflects acquired computational expertise and flexible division of labor rather than innate encapsulated modules.',
          classicObjection:
            'Barrett & Kurzban (2006) and Carruthers (2006) object that Prinz uses Fodor’s overly demanding 1983/1985 checklist as a strawman, whereas evolutionary modularity only requires functional specialization and proprietary input criteria.',
          counterReply:
            'Prinz rejoins that once encapsulation, innateness, and localized automaticity are watered down to mere “functional specialization,” modularity becomes trivially true of almost any organized cognitive skill (like reading or chess) and loses its theoretical bite.',
          simpleSummaryHi:
            'Prinz का अनुभवात्मक तर्क है कि Fodorian modularity के लिए encapsulation, domain-specificity और जन्मजात neural आधार ज़रूरी हैं, पर असली cognitive science के सबूत (जैसे phonemic restoration, McGurk effect और top-down ध्यान) दिखाते हैं कि perception भी उच्च विश्वासों और दूसरी इंद्रियों से प्रभावित होता है। यहाँ तक कि Fusiform Face Area (FFA) जैसे क्षेत्रों को प्रशिक्षण से Greebles जैसी गैर-चेहरे वाली चीज़ों के लिए भी इस्तेमाल किया जा सकता है, यानी यह जन्मजात module नहीं बल्कि सीखी हुई expertise है। जब Barrett & Kurzban और Carruthers इसे Fodor के पुराने मॉडल पर strawman हमला कहते हैं, तो Prinz जवाब देते हैं कि अगर modularity को ढीला करके सिर्फ़ "functional specialization" बना दिया जाए तो इस अवधारणा की अपनी खास पहचान ही खत्म हो जाती है।',
        },
        {
          id: 'dse57_u2_a2',
          title: 'The Developmental Systems Argument Against Genetic Blueprints for Modules',
          proponent: 'Paul E. Griffiths & Karola Stotz',
          sourceWork: 'How the mind grows: A developmental perspective on the biology of cognition (2000), Synthese 122, 29–51',
          premises: [
            'P1: Evolutionary psychologists frequently infer from the universal, adaptive complexity of a cognitive trait to its pre-specification as an innate, genetically encoded module.',
            'P2: Under Developmental Systems Theory (DST), phenotypes are constructed epigenetically through causal interactions across genetic, cellular, organismal, and environmental/cultural resources (Causal Parity).',
            'P3: Reliable recurrence of an adaptive trait across generations requires only the reliable recurrence of the entire developmental matrix—including stable ecological and social scaffolding—rather than a genetic program encoding the trait.'
          ],
          bridgeRule: 'Elimination of Unwarranted Inference (Underdetermination of Genetic Preformation by Adaptive Recurrence)',
          conclusion: 'Therefore, adaptive universality does not establish that human cognition consists of genetically pre-programmed innate modules; cognition grows via multi-level developmental systems.',
          classicObjection:
            'Defenders of evolutionary psychology argue that DNA is uniquely privileged because only genes carry semantic “information” selected over evolutionary time to construct adaptations.',
          counterReply:
            'Griffiths & Stotz counter that causal covariation (the basis of informational notions) applies symmetrically to environmental and cellular factors, and natural selection acts on recurring life cycles as a whole rather than naked DNA in isolation.',
          simpleSummaryHi:
            'Griffiths और Stotz का Developmental Systems Theory (DST) तर्क है कि evolutionary psychologists किसी गुण की सार्वभौमिकता देखकर झट से मान लेते हैं कि वह DNA में जन्मजात module के रूप में pre-programmed है। लेकिन DST दिखाता है कि हर गुण genes, कोशिकाओं, शरीर, पर्यावरण और संस्कृति की आपसी क्रिया से epigenetically बनता है, और पीढ़ी-दर-पीढ़ी एक जैसा गुण दिखने के लिए बस इस पूरे developmental matrix का दोहराया जाना काफी है। जब evolutionary psychology के समर्थक कहते हैं कि सिर्फ़ DNA में ही चुनी हुई semantic "information" होती है, तो वे जवाब देते हैं कि causal covariation तो पर्यावरणीय और कोशिकीय कारणों पर भी बराबर लागू होता है।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Cognitive Penetrability',
          tradition: 'Philosophy of Perception / Cognitive Science',
          literalMeaning: 'Ability of higher cognition to penetrate perceptual processing.',
          technicalMeaning:
            'The thesis that perceptual processing and experience can be directly altered in content or structure by a perceiver’s background beliefs, desires, expectations, or concepts—directly contradicting strict informational encapsulation.',
          simpleMeaningHi:
            'यह विचार कि हमारे उच्च विश्वास, इच्छाएँ, उम्मीदें या concepts सीधे हमारे perceptual processing और अनुभव को बदल सकते हैं — यह कठोर **informational encapsulation** के ठीक विपरीत है।',
          contrastTerm: 'Informational Encapsulation / Cognitive Impenetrability',
          sourceAnchor: 'Prinz (2006), Contemporary Debates in Cognitive Science, pp. 22–36'
        },
        {
          term: 'Developmental Systems Theory (DST)',
          tradition: 'Philosophy of Biology & Developmental Cognitive Science',
          literalMeaning: 'Theory analyzing development as a coupled system rather than a genetic program.',
          technicalMeaning:
            'A framework holding that organisms and minds develop through dynamic, bidirectional interactions among genetic, cellular, organismal, ecological, and cultural resources inherited as a unified life-cycle matrix.',
          simpleMeaningHi:
            'एक ऐसा ढाँचा जो मानता है कि जीव और मन किसी एक genetic program से नहीं, बल्कि पीढ़ी-दर-पीढ़ी मिलने वाले genetic, कोशिकीय, शारीरिक, पर्यावरणीय और सांस्कृतिक संसाधनों की आपसी क्रिया से विकसित होते हैं।',
          contrastTerm: 'Genetic Determinism / Blueprint Nativism',
          sourceAnchor: 'Griffiths & Stotz (2000), Synthese 122, 29–51'
        },
        {
          term: 'Causal Parity Thesis',
          tradition: 'Developmental Systems Theory (DST)',
          literalMeaning: 'Equal standing among developmental causes.',
          technicalMeaning:
            'The conceptual principle that genetic and non-genetic developmental factors play symmetric, interdependent roles in constructing phenotypes, denying genes a unique metaphysical privilege as sole “programmers” of form.',
          simpleMeaningHi:
            'यह सिद्धांत कि विकास में genetic और non-genetic कारण बराबरी की सैद्धांतिक भूमिका निभाते हैं, और DNA को एकमात्र "programmer" या "blueprint" मानने का कोई विशेषाधिकार नहीं है।',
          contrastTerm: 'Gene-Centric / Preformationist Asymmetry',
          sourceAnchor: 'Griffiths & Stotz (2000), Synthese 122, 29–51'
        },
        {
          term: 'Epigenesis (vs. Preformationism)',
          transliteration: 'Greek: epi (upon/after) + genesis (origin/creation)',
          tradition: 'Developmental Biology & Philosophy of Mind',
          literalMeaning: 'Development emerging sequentially after origin.',
          technicalMeaning:
            'The view that structured anatomical and cognitive organization emerges progressively through recursive interactions during development, rather than existing pre-formed in the fertilized egg or genome.',
          simpleMeaningHi:
            'यह दृष्टिकोण कि शारीरिक और संज्ञानात्मक ढाँचा अंडे या genome में पहले से बना हुआ नहीं रखा होता (**preformationism**), बल्कि विकास के दौरान लगातार आपसी क्रियाओं से क्रमिक रूप से उभरता है।',
          contrastTerm: 'Genetic Preformationism',
          sourceAnchor: 'Griffiths & Stotz (2000), Synthese 122, 29–51'
        }
      ]
    },
    {
      unitNumber: 3,
      unitTitle: 'Making a Case for Massive Modularity',
      whatThisUnitCovers:
        'Unit 3 presents the evolutionary and computational counteroffensive: the Massive Modularity Thesis (MMT). First, H. Clark Barrett and Robert Kurzban (2006; listed as 2000 in the DU syllabus PDF) reframe the entire debate, arguing that modularity must be defined by evolutionary functional specialization and proprietary input criteria rather than Fodor’s rigid peripheral checklist. Second, Peter Carruthers (2006) constructs the philosophical and computational case for why not just perception, but central cognition itself—reasoning, decision-making, social cognition—must consist of hierarchically organized, frugally encapsulated modules.',
      simpleIntro:
        'If a Swiss Army knife only had two blades (vision and language) plus one vague "general thinking" blob, how could early humans ever have survived predators, raised babies, detected cheaters, and navigated tribes quickly enough? Unit 3 presents the bold counter-attack from Evolutionary Psychology: "Massive Modularity." H. Clark Barrett, Robert Kurzban, and Peter Carruthers argue that almost the entire mind—not just the senses, but reasoning, emotions, and social smarts—is made of hundreds of specialized evolutionary adaptations, updated to allow flexible, creative thinking.',
      simpleIntroHi:
        'अगर एक Swiss Army knife में सिर्फ दो ब्लेड (देखना और भाषा) हों और बाकी सब एक धुंधला ’general thinking’ का ढेर हो, तो शुरुआती इंसान शिकारियों से बचते हुए, बच्चों को पालते हुए, धोखेबाज़ों को पहचानते हुए और कबीले में रहते हुए इतनी तेज़ी से कैसे बच पाए? Unit 3 Evolutionary Psychology का दमदार जवाब लेकर आता है: ’Massive Modularity’। H. Clark Barrett, Robert Kurzban और Peter Carruthers तर्क देते हैं कि लगभग पूरा का पूरा दिमाग — सिर्फ इंद्रियां नहीं, बल्कि तर्क, भावनाएं और सामाजिक समझ भी — सैकड़ों खास विकासवादी औज़ारों से बना है, जो मिलकर लचीली और रचनात्मक सोच पैदा करते हैं।',
      readingGuides: [
        {
          citation: 'Barrett, H. C., & Kurzban, R. (2006/2000) — Modularity in Cognition: Framing the Debate',
          simpleTakeaway:
            'Many critics dismissed modularity because they thought a "module" had to be completely deaf to everything outside it, like Fodor’s strict input boxes. Barrett and Kurzban refresh the whole debate: think of modules not as bricked-up caves, but as specialized tools in software—built by evolution to process specific types of information efficiently while still passing useful results to one another.',
          deepInsight:
            'Barrett and Kurzban reframe modularity away from Fodorian strict encapsulation toward "functional specialization" shaped by natural selection. Clarifying that domain specificity concerns the formal properties of inputs a system processes rather than rigid isolation, they dissolve apparent contradictions between evolutionary modularity, developmental plasticity, and cross-system communication.',
          simpleTakeawayHi:
            'कई आलोचकों ने modularity को सिर्फ इसलिए खारिज कर दिया क्योंकि उन्हें लगा ’module’ को Fodor के सख्त बक्सों जैसा होना ज़रूरी है जो बाहर की किसी बात को न सुनें। Barrett और Kurzban पूरी बहस को नया मोड़ देते हैं: modules को बंद गुफाओं जैसा मत समझिए, बल्कि software के खास औज़ारों जैसा सोचिए — जिन्हें evolution ने खास तरह की जानकारी को तेज़ी से संभालने के लिए बनाया है, पर जो आपस में ज़रूरी नतीजे बांट सकते हैं।',
          deepInsightHi:
            'Barrett और Kurzban modularity को Fodorian सख्त encapsulation से हटाकर प्राकृतिक चयन द्वारा गढ़ी गई ’functional specialization’ पर ले आते हैं। यह साफ करते हुए कि domain specificity किसी सिस्टम द्वारा संभाली जाने वाली जानकारी के औपचारिक गुणों से जुड़ी है न कि कठोर अलगाव से, वे evolutionary modularity, विकासवादी लचीलेपन और अंतर-प्रणाली संवाद के बीच के ऊपरी विरोधाभासों को खत्म कर देते हैं।',
        },
        {
          citation: 'Carruthers, P. (2006) — The Case for Massively Modular Models of Mind (pp. 3–21)',
          simpleTakeaway:
            'Why couldn’t the mind just be one big general-purpose computer? Carruthers gives the "tractability argument": a single all-purpose brain trying to check every fact it knows before making a quick decision would freeze up from overload, like a laptop crashing with ten thousand tabs open. Only a mind organized into focused, semi-encapsulated modules can act fast—and even combine ideas creatively through hierarchical teamwork.',
          deepInsight:
            'Carruthers defends massive modularity against Fodorian skepticism through computational tractability (combinatorial explosion forces cognitive systems to use frugal, narrow-scope encapsulation) and evolutionary design constraints. Abandoning Fodor’s rigid central/peripheral divide, he models domain-general flexibility as emerging from hierarchical coordination among specialized modules—plus language acting as an inter-modular workspace.',
          simpleTakeawayHi:
            'दिमाग सिर्फ एक बड़ा general-purpose कंप्यूटर क्यों नहीं हो सकता? Carruthers ’tractability argument’ देते हैं: एक सर्व-कार्य-सक्षम दिमाग जो कोई छोटा फैसला लेने से पहले अपनी हर जानकारी जांचने बैठे, वह overload से जाम हो जाएगा — ठीक वैसे ही जैसे दस हज़ार tabs खुलने पर laptop hang हो जाता है। केवल केंद्रित, कम दायरे में बंद modules में बंटा दिमाग ही तेज़ी से काम कर सकता है और hierarchical तालमेल से रचनात्मक सोच भी बना सकता है।',
          deepInsightHi:
            'Carruthers Fodorian संदेहवाद के खिलाफ computational tractability (combinatorial explosion दिमाग को किफायती, narrow-scope encapsulation अपनाने पर मजबूर करता है) और विकासवादी डिज़ाइन सीमाओं के ज़रिए massive modularity का बचाव करते हैं। Fodor के कठोर केंद्रीय/बाहरी बंटवारे को छोड़कर वे बताते हैं कि domain-general लचीलापन विशेषज्ञ modules के hierarchical समन्वय और एक अंतर-मॉड्यूलर workspace के रूप में भाषा से उभरता है।',
        },
      ],
      concepts: [
        {
          id: 'dse57_u3_c1',
          name: 'Functional Specialization and the Reframing of Modularity',
          tier: 'Basic',
          simpleBasicsHi:
            'H. Clark Barrett और Robert Kurzban (2006) कहते हैं कि massive modularity के आलोचक गलत निशाने पर तीर चला रहे हैं। एक module को न तो पूरी तरह अनसुना होना ज़रूरी है और न ही दिमाग की किसी एक जगह पर बंद होना — उसकी असली पहचान **functional specialization** है। जैसे आपके शरीर में लिवर और किडनी अपने-अपने रासायनिक कामों में विशेषज्ञ होने के बावजूद पूरे खून के बहाव से जुड़े रहते हैं, वैसे ही दिमाग के औज़ार काम करते हैं।',
          simpleDeepHi:
            'Barrett और Kurzban Fodor की नौ बिंदुओं वाली सूची को अलग रखकर दिखाते हैं कि स्वचालित होना, ऊपर-ऊपर के नतीजे देना या पूर्ण अलगाव होना सिर्फ ऊपरी लक्षण हैं। असली बात यह है कि हर module अपने **proprietary input criteria** के आधार पर खास जानकारी को संसाधित करने के लिए बना होता है, जबकि बाकी systems से जानकारी का आदान-प्रदान भी हो सकता है।',
          layer1_whatIsIt:
            'H. Clark Barrett and Robert Kurzban argue that critics of massive modularity are attacking the wrong target. A cognitive module does not need to be reflexively automatic, completely sealed off from all other knowledge, or crammed into one neat anatomical blob of cortex. What makes a system modular is “functional specialization”: it evolved or developed to perform a specific information-processing job using proprietary input criteria and specialized rules.',
          layer2_whyItMattersAndAnalogy:
            'Think of the organs in the human body or specialized apps on an operating system. Your liver and your kidneys are modular functional organs—each has specialized biochemical procedures and responds selectively to specific chemical inputs—even though they are connected through a shared bloodstream and regulated by hormones. Requiring a brain module to be 100% isolated from all other brain signals (strict Fodorian encapsulation) is like claiming the heart isn’t an organ because adrenaline from the adrenal glands speeds it up.',
          layer3_deepMechanism:
            'Barrett and Kurzban (2006; listed as 2000 in DU PDF) reshape the modularity debate in three analytical steps. Step 1 (Decoupling from Fodor’s Checklist): Properties like automaticity, shallow outputs, fixed neural localization, and complete informational isolation are peripheral accidents of Fodor’s 1983/1985 perceptual focus, not necessary conditions for modularity in evolutionary psychology. Step 2 (Input Criteria & Functional Specialization): A module is defined by *what informational cues it accepts* (its proprietary input criteria, distinguishing Dan Sperber’s “proper domain”—what it evolved to track—from its “actual domain”—whatever triggers those cues today) and *how it transforms them* via specialized computational procedures. Step 3 (Selective Permeability & Access): Instead of total encapsulation, massive modularity predicts *selective communication* across interfaces (“bulkheads”): system A passes outputs to system B only through regulated channels without exposing its internal processing or reading arbitrary unrelated databases.',
          layer4_dialecticalObjections:
            'Anti-modularists like Prinz and developmentalists warn that if “modularity” is stretched to mean any functionally specialized mechanism that communicates selectively, the thesis risks becoming vacuous—even a general connectionist network with trained sub-layers might count as “modular.” Barrett and Kurzban reply that the distinction remains empirically sharp because evolutionary functional specialization predicts specific computational design signatures (task-specific rules, domain-specific input filters, and dissociable failure modes) absent from a single uniform general-purpose learner.',
          layer5_expertFrontierAndTrap:
            'Syllabus & Citation Alert: Notice the DU official syllabus PDF lists Barrett & Kurzban with the typo “(2000)” alongside the correct journal/volume “Psychological Review 113, 628–647” (actual publication year: 2006). In exams, always cite them accurately as Barrett & Kurzban (2006; listed as 2000 in syllabus). Conceptually, remember that Barrett & Kurzban explicitly reject “neural localization” as a requirement for modularity: a functionally specialized module can be *neurally distributed* across connected cortical and subcortical regions.',
          primarySource: 'Barrett, H. C., & Kurzban, R. (2006 [listed as 2000 in DU syllabus]). Modularity in cognition: Framing the debate. Psychological Review, 113, 628–647.',
          recallAnchor: 'Barrett & Kurzban: Modularity = Functional Specialization + Proprietary Input Criteria (Not Fodor’s 9-Item Checklist).'
        },
        {
          id: 'dse57_u3_c2',
          name: 'Carruthers’s Tractability Argument & Narrow-Scope Encapsulation',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Peter Carruthers (2006) Fodor की केंद्रीय सोच वाली तस्वीर को उलट देते हैं। सोचिए आपकी रसोई में आग लग जाए और फैसला लेने से पहले आपके दिमाग को अपनी हर मान्यता — प्राचीन रोम के बर्तन, चाय की कीमत, prime numbers — से मिलान करके देखना पड़े कि पानी डालना सही है या नहीं; एक सीमित समय वाले दिमाग के लिए यह **combinatorial explosion** उसे पूरी तरह जाम कर देगा! इसलिए उच्च सोच को भी तेज़ **narrow-scope encapsulation** वाले modules की ज़रूरत होती है।',
          simpleDeepHi:
            'Carruthers तीन चरणों में तर्क रखते हैं: पहला, सीमित संसाधनों वाले मस्तिष्क के सामने **Frame Problem** और combinatorial explosion खड़ा होता है; दूसरा, केवल कम और खास जानकारी पढ़ने वाले **frugal, narrow-scope modules** ही वास्तविक समय में फैसले ले सकते हैं; और तीसरा, विकासवादी चयन ऐसी ही किफायती व्यवस्था को चुनता है।',
          layer1_whatIsIt:
            'Peter Carruthers (2006) turns Fodor’s own picture of central cognition upside down. Fodor claimed central thinking is holistic and Quinean, consulting any belief in the mind. Carruthers replies that a finite biological brain trying to search its entire web of beliefs in real time would freeze from “combinatorial explosion.” Therefore, even central reasoning must rely on frugally encapsulated, task-specific modules.',
          layer2_whyItMattersAndAnalogy:
            'Imagine walking into a burning kitchen and trying to decide what to do. If your brain had to behave like Fodor’s Quinean central system—checking whether your belief about ancient Roman pottery, the price of tea, or prime numbers confirms or disconfirms pouring water on a grease fire—you would burn before computing step one. To act in real time, a mind needs fast, “frugal” search heuristics that look ONLY at a small, pre-filtered slice of relevant information. That is narrow-scope encapsulation.',
          layer3_deepMechanism:
            'Carruthers lays out the computational case for Massive Modularity across three stages. Step 1 (Combinatorial Explosion / The Frame Problem): For a finitary agent operating under real-time constraints, evaluating consistency and relevance across an unrestricted database of N propositions grows exponentially (2^N truth-table complexity) and becomes computationally intractable. Step 2 (Wide-Scope vs. Narrow-Scope Encapsulation): Critics think encapsulation means a system cannot access ANY stored beliefs outside itself (“wide-scope encapsulation”—which clearly fails for central reasoning). Carruthers replaces this with “narrow-scope encapsulation” (or frugality): while processing a problem, a central module accesses only a *restricted subset* of relevant databases using fast, stopping-rule heuristics rather than searching the entire mind. Step 3 (Evolutionary Engineering & Design): Natural selection builds complex architectures incrementally (“tinkering”), adding specialized subsystems for distinct adaptive problems (social exchange/cheater detection, theory of mind, spatial navigation, folk physics, emotion/motivation) because incompatible tasks require incompatible computational algorithms.',
          layer4_dialecticalObjections:
            'Critics raise two sharp objections. First, Fodorians ask: *Who decides which module gets triggered or which subset of beliefs gets searched?* Doesn’t routing an input to the right central module reintroduce an unencapsulated “super-executive” (a relevance homunculus)? Second, developmentalists ask why fast frugal heuristics must be *evolutionarily innate* modules rather than learned procedural habits. Carruthers answers the homunculus worry by proposing a *pandemonium / broadcast* architecture: modules run in parallel looking for proprietary trigger cues (like Sperber’s input filters) without needing a central dispatcher.',
          layer5_expertFrontierAndTrap:
            'Critical Distinction: Master the difference between *wide-scope* and *narrow-scope* encapsulation in Carruthers (2006). Wide-scope: “System M is sealed off from ALL beliefs stored elsewhere in the mind” (true at most of transducers or rigid reflexes). Narrow-scope: “In any given operation, System M consults only a circumscribed, task-relevant fraction of stored information and cannot consult most of the mind’s database” (necessary for tractability in central cognition). Confusing these two leads students to falsely think central modules cannot use memory or beliefs at all.',
          primarySource: 'Carruthers, P. (2006). The Case for Massively Modular Models of Mind. In R. J. Stainton (Ed.), Contemporary Debates in Cognitive Science (pp. 3–21). Blackwell.',
          recallAnchor: 'Finitary Brain + Holistic Search = Combinatorial Explosion → Central Cognition Needs Frugal, Narrow-Scope Modules.'
        },
        {
          id: 'dse57_u3_c3',
          name: 'Hierarchical Modular Organization and Domain-General Flexibility',
          tier: 'Advanced',
          simpleBasicsHi:
            'अगर दिमाग में सिर्फ खास कामों वाले modules हैं, तो इंसान कविता कैसे लिखता है या विज्ञान के नए विचार कैसे जोड़ता है? इसे एक **orchestra** या smartphone के apps जैसा समझिए: कैमरा ऐप रास्ता नहीं बता सकता और बांसुरी ड्रम नहीं बजा सकती, लेकिन जब एक मुख्य प्रणाली उनके तयशुदा नतीजों को जोड़ती है — यानी **hierarchically organized** नेटवर्क में — तो बिल्कुल नई और लचीली सोच पैदा होती है।',
          simpleDeepHi:
            'Barrett & Kurzban और Carruthers दोनों दिखाते हैं कि उच्च स्तरीय modules (जैसे Theory of Mind) निचले स्तर के modules के नतीजों का इस्तेमाल करते हैं (producer/consumer interfaces)। इसके साथ ही **natural language** अलग-अलग modules के विचारों को एक साथ लाकर जोड़ने वाले साझा workspace का काम करती है।',
          layer1_whatIsIt:
            'If the mind consists entirely of specialized modules, how do humans write poetry, invent physics, or combine ideas across completely unrelated domains? Massive modularists answer that the mind is not a flat bag of disconnected tools; it is a *hierarchically organized*, selectively interconnected network of modules whose outputs feed higher-level integrative consumer systems—including natural language.',
          layer2_whyItMattersAndAnalogy:
            'Think of an orchestra or a modern smartphone ecosystem. Every instrument (violin, timpani, flute) or app (GPS, camera, calendar) is specialized—a camera cannot calculate driving routes and a flute cannot play snare drum rhythms. Yet by routing standardized outputs through shared interfaces and hierarchical coordination (the conductor’s score, or an API sharing location tags with photos), the whole system generates flexible, creative, cross-domain performances never programmed into any single instrument alone.',
          layer3_deepMechanism:
            'Both Barrett & Kurzban (2006) and Carruthers (2006) explain cross-domain flexibility inside a massively modular architecture through structural hierarchy. Step 1 (Nested Sub-modules): Higher-level modules (such as Theory of Mind or social decision-making) take inputs from lower-level specialized sub-modules (gaze detection, emotion recognition, intentionality attribution) and integrate them according to higher-order rules. Step 2 (Consumer Modules & Broadcast): Following Ruth Millikan’s and Dan Sperber’s producer–consumer logic, perceptual and conceptual modules act as *producers* that broadcast representations into a shared working workspace consumed selectively by multiple downstream practical-reasoning modules. Step 3 (Language as Cross-Modular Glue): Carruthers highlights natural language (and mental rehearsal in inner speech) as an especially crucial representational format capable of binding concepts from disparate domains—folk biology, folk physics, and social cognition—allowing domain-general flexibility to emerge *from* modular interactions rather than an unmodular central processor.',
          layer4_dialecticalObjections:
            'Developmentalist critics (Griffiths & Stotz; Sirois et al.) counter that once massive modularists posit flexible cross-domain workspaces, hierarchical routing, and language-mediated integration, the architecture begins to resemble Karmiloff-Smith’s *interactive specialization* and *representational redescription*—raising the question of whether these higher-level integrative structures are genuinely pre-specified evolutionary modules or ontogenetically constructed networks.',
          layer5_expertFrontierAndTrap:
            'Expert Nuance: Notice how the DU Unit 3 topic explicitly states: “The mind as hierarchically organized modules, extending beyond peripheral input systems.” Avoid caricaturing Massive Modularity as claiming the mind is a “Swiss Army knife” of isolated, non-communicating blades. Both Barrett & Kurzban and Carruthers explicitly reject isolationism: hierarchical nesting and regulated inter-modular communication are essential to explaining central human intelligence.',
          primarySource: 'Carruthers, P. (2006); Barrett, H. C., & Kurzban, R. (2006 [2000 in DU PDF]).',
          recallAnchor: 'Not Isolated Blades: Hierarchically Nested Modules + Producer/Consumer Interfaces + Language = Flexible Thought.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'dse57_u3_a1',
          title: 'The Computational Tractability Argument for Massive Central Modularity',
          proponent: 'Peter Carruthers',
          sourceWork: 'The Case for Massively Modular Models of Mind (2006), pp. 3–21',
          premises: [
            'P1: Human beings are finitary cognitive agents operating under severe real-time processing constraints.',
            'P2: A holistic, unencapsulated central processor (such as Fodor’s Quinean system) would have to search or evaluate consistency across the entire database of stored beliefs to solve everyday inferential and practical problems.',
            'P3: Searching an unrestricted belief database produces combinatorial explosion, rendering real-time cognition computationally intractable.',
            'P4: Only systems organized into functionally specialized, frugally (narrow-scope) encapsulated heuristics/modules restrict search space enough to remain computationally tractable.'
          ],
          bridgeRule: 'Transcendental / Computational Constraint Argument (Condition for Possible Real-Time Cognition)',
          conclusion: 'Therefore, central cognition itself must be massively modular—composed of frugally encapsulated, task-specific processing systems.',
          classicObjection:
            'Critics argue that tractability only proves the mind uses *some* heuristics or modular shortcuts during fast action, not that *all* central systems are innately specified evolutionary modules (learned expertise or dynamic attention networks could also prune search space).',
          counterReply:
            'Carruthers maintains that while some modules may arise partly through learning, evolutionary engineering and the sheer diversity of incompatible adaptive algorithms (cheater detection, mate preference, spatial orientation) establish that innate, functionally specialized architecture underpins central cognition.',
          simpleSummaryHi:
            'Carruthers का **computational tractability** तर्क कहता है कि इंसान सीमित समय में काम करने वाले जीव हैं, और अगर हमारा central processor Fodor जैसा पूरा Quinean और unencapsulated होता, तो हर छोटे फैसले के लिए पूरे belief database की जाँच करने में **combinatorial explosion** हो जाता। इसलिए वास्तविक समय में सोचने के लिए ज़रूरी है कि central cognition खुद **frugally (narrow-scope) encapsulated** और कार्य-विशिष्ट modules से बना हो। जब आलोचक कहते हैं कि इससे सिर्फ़ कुछ heuristics का होना साबित होता है न कि पूरे दिमाग़ का massively modular होना, तो Carruthers जवाब देते हैं कि विकासवादी engineering और परस्पर विरोधी adaptive समस्याओं की विविधता के कारण बड़ी संख्या में विशिष्ट central modules का होना सबसे स्वाभाविक है।',
        },
        {
          id: 'dse57_u3_a2',
          title: 'The Evolutionary Reframing Argument (Specialization Over Isolation)',
          proponent: 'H. Clark Barrett & Robert Kurzban',
          sourceWork: 'Modularity in cognition: Framing the debate (2006 [listed as 2000 in DU PDF]), Psychological Review 113, 628–647',
          premises: [
            'P1: Critics of massive modularity routinely refute evolutionary psychology by showing that central cognitive processes lack Fodor’s peripheral properties (total informational isolation, reflex-like automaticity, fixed cortical localization).',
            'P2: However, biological and computational selection shapes mechanisms for *functional specialization*—solving specific adaptive information-processing problems via proprietary input criteria—not for hermetically sealing modules from useful inter-system signals.',
            'P3: Functional specialization is fully compatible with selective inter-modular communication, hierarchical organization, and distributed neural implementation.'
          ],
          bridgeRule: 'Refutation of False Equivocation (Decoupling Functional Modularity from Fodorian Peripheral Criteria)',
          conclusion: 'Therefore, empirical evidence of selective cross-talk or distributed neural activity fails to refute massive modularity; cognitive architecture should be evaluated as a hierarchy of functionally specialized systems.',
          classicObjection:
            'Philosophers like Prinz argue that redefining modularity purely as functional specialization drains the concept of distinctiveness, blurring the boundary between genuine modules and domain-general networks.',
          counterReply:
            'Barrett & Kurzban reply that functional specialization remains strongly testable via computational input criteria (proper vs. actual domains) and adaptive design trade-offs, whereas Fodorian encapsulation was never an evolutionary criterion.',
          simpleSummaryHi:
            'Barrett और Kurzban का evolutionary तर्क यह है कि आलोचक central cognition में Fodor के नौ कठोर peripheral लक्षण न मिलने पर गलत ढंग से massive modularity को खारिज कर देते हैं। लेकिन जैविक चयन (natural selection) mechanisms को पूर्ण अलगाव के लिए नहीं बल्कि **functional specialization** — यानी खास जानकारी-प्रसंस्करण की समस्याएँ हल करने — के लिए गढ़ता है, जो चुनिंदा inter-modular संवाद और distributed brain networks के साथ पूरी तरह चल सकता है। जब Prinz कहते हैं कि इस परिभाषा से modularity की धार खत्म हो जाती है, तो वे जवाब देते हैं कि proprietary input criteria (proper बनाम actual domain) के ज़रिए यह सिद्धांत अभी भी पूरी तरह वैज्ञानिक रूप से परखा जा सकता है।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Massive Modularity Thesis (MMT)',
          tradition: 'Evolutionary Psychology & Philosophy of Cognitive Science',
          literalMeaning: 'The thesis that the mind consists predominantly or wholly of modules.',
          technicalMeaning:
            'The architectural hypothesis that not only peripheral perception and language, but also central cognitive systems (reasoning, theory of mind, decision-making, social exchange) are composed of hierarchically organized, functionally specialized, evolved subsystems.',
          simpleMeaningHi:
            'यह सिद्धांत कि केवल बाहरी perception और भाषा ही नहीं, बल्कि central cognition (तर्क, theory of mind, निर्णय लेना, सामाजिक लेन-देन) भी बड़े पैमाने पर विशेषीकृत और पदानुक्रमित modules से बना है।',
          contrastTerm: 'Peripheral / Fodorian Modularity',
          sourceAnchor: 'Carruthers (2006); Barrett & Kurzban (2006 [2000 in DU PDF])'
        },
        {
          term: 'Functional Specialization',
          tradition: 'Evolutionary Cognitive Science',
          literalMeaning: 'Adaptation of a system’s design to a distinct computational function.',
          technicalMeaning:
            'Barrett & Kurzban’s core criterion for modularity: a cognitive mechanism engineered by selection (or development) with proprietary input criteria and specialized processing algorithms tailored to a specific domain problem.',
          simpleMeaningHi:
            'Barrett और Kurzban के अनुसार modularity का मुख्य पैमाना: कोई ऐसा cognitive mechanism जिसमें खास समस्या हल करने के लिए अपने proprietary input criteria और विशेषीकृत processing तरीके हों।',
          contrastTerm: 'Domain-General / Equipotential Processing',
          sourceAnchor: 'Barrett & Kurzban (2006 [2000 in DU PDF]), Psychological Review 113'
        },
        {
          term: 'Combinatorial Explosion (Tractability Problem)',
          tradition: 'Computational Theory of Mind / AI',
          literalMeaning: 'Exponential blow-up in computational steps as variables grow.',
          technicalMeaning:
            'The computational bottleneck whereby checking logical consistency or relevance across an unrestricted web of beliefs grows exponentially (2^N), making unencapsulated Quinean central processing impossible in real time.',
          simpleMeaningHi:
            'वह गणनात्मक बाधा जिसमें एक खुली हुई belief web में हर विश्वास की संगति जाँचने पर संभावित कदम तेज़ी से (2^N) बढ़ जाते हैं, जिससे वास्तविक समय में Quinean central processing असंभव हो जाता है।',
          contrastTerm: 'Frugal / Bounded Search Heuristics',
          sourceAnchor: 'Carruthers (2006), pp. 3–21'
        },
        {
          term: 'Narrow-Scope vs. Wide-Scope Encapsulation',
          tradition: 'Carruthersian Massive Modularity',
          literalMeaning: 'Restricted-access versus zero-access encapsulation.',
          technicalMeaning:
            'Wide-scope encapsulation bars a system from accessing ANY outside beliefs; narrow-scope encapsulation allows a central module to access only a strictly circumscribed, task-relevant subset of stored information via frugal search.',
          simpleMeaningHi:
            '**Wide-scope encapsulation** सिस्टम को *सभी* बाहरी विश्वासों से पूरी तरह बंद कर देती है, जबकि **narrow-scope encapsulation** किसी central module को केवल अपने काम से जुड़े सीमित और चुनिंदा डेटा तक पहुँचने देती है।',
          contrastTerm: 'Global / Unbounded Central Access',
          sourceAnchor: 'Carruthers (2006), pp. 3–21'
        }
      ]
    },
    {
      unitNumber: 4,
      unitTitle: 'The Role of Genetics in Sculpting the Mind',
      whatThisUnitCovers:
        'Unit 4 moves into the biological and genetic core of the modularity controversy. First, Sylvain Sirois and collaborators (2008) synthesize Neuroconstructivism—arguing that cognitive representations are progressively sculpted by experience-dependent neural development constrained by genes, cellular environments, inter-regional brain interactions, embodiment, and social context. Second, Kathryn Plaisance, Thomas Reydon, and Mehmet Elgin (2012) analyze one of the most famous anti-modularity arguments in philosophy of biology—the “gene counting argument”—and show why both sides misunderstand gene concepts and genotype–phenotype mapping.',
      simpleIntro:
        'If you ever heard someone claim "our brains must have hundreds of separate evolutionary modules because we have 20,000 genes," Unit 4 is ready to show why biology is far more subtle—and far more fascinating—than counting DNA beads! Neuroconstructivists like Sylvain Sirois and Mark Johnson trace how neurons talk to each other inside a growing brain, inside a moving body, inside a rich social world. Then, Kathryn Plaisance, Thomas Reydon, and Mehmet Elgin expose why the popular "gene-counting argument" misunderstands what genes actually do.',
      simpleIntroHi:
        'अगर आपने कभी किसी को यह कहते सुना हो कि ’हमारे पास लगभग 20,000 जीन हैं, तो हमारे दिमाग में सैकड़ों अलग विकासवादी modules कैसे बन सकते हैं?’, तो Unit 4 दिखाने के लिए तैयार है कि जीवविज्ञान DNA के मोती गिनने से कहीं ज़्यादा सूक्ष्म और दिलचस्प है! Sylvain Sirois और Mark Johnson जैसे neuroconstructivists बताते हैं कि न्यूरॉन्स एक बढ़ते दिमाग के भीतर, एक चलते शरीर के भीतर और एक सामाजिक दुनिया के भीतर कैसे आपस में बात करते हैं। फिर Kathryn Plaisance, Thomas Reydon और Mehmet Elgin उजागर करते हैं कि मशहूर ’gene-counting argument’ जीन के काम को ही गलत समझता है।',
      readingGuides: [
        {
          citation: 'Sirois, S., et al. (2008) — Précis of Neuroconstructivism (BBS, 31[3], pp. 321–331)',
          simpleTakeaway:
            'Imagine watching a city grow: neighborhoods specialize into markets, harbors, and quiet streets not because a tiny map dictated every brick in advance, but because rivers, roads, and people interact over time. Neuroconstructivism explains brain development the same way—through "encellment" (cells influencing neighbors), "embrainment" (regions shaping regions), "embodiment" (a growing body moving), and "ensocialment" (learning with others).',
          deepInsight:
            'Sirois and colleagues synthesize developmental cognitive neuroscience into "neuroconstructivism," grounded in probabilistic epigenesis and interactive specialization. Rejecting both static nativism and blank-slate empiricism, they formalize how partial, context-dependent representations emerge across nested constraints—encellment, embrainment, embodiment, and ensocialment—demonstrating how cortical specialization is an emergent outcome of activity-dependent competition and cooperation.',
          simpleTakeawayHi:
            'एक शहर को बसते हुए सोचिए: मोहल्ले बाज़ार, बंदरगाह और शांत गलियों में इसलिए नहीं बंटते कि पहले से हर ईंट का नक्शा तय था, बल्कि नदियों, सड़कों और लोगों के समय के साथ लेन-देन से बंटते हैं। Neuroconstructivism दिमाग के विकास को ऐसे ही समझाता है — ’encellment’ (कोशिकाओं का पड़ोसियों पर असर), ’embrainment’ (दिमागी हिस्सों का आपसी असर), ’embodiment’ (बढ़ते शरीर का हिलना-डुलना) और ’ensocialment’ (दूसरों के साथ सीखना)।',
          deepInsightHi:
            'Sirois और उनके साथी विकासात्मक संज्ञानात्मक तंत्रिका-विज्ञान को ’neuroconstructivism’ में ढालते हैं, जो probabilistic epigenesis और interactive specialization पर टिका है। स्थिर nativism और कोरी स्लेट वाले अनुभववाद दोनों को नकारते हुए वे बताते हैं कि आंशिक, संदर्भ-निर्भर प्रतिनिधित्व चार परतों — encellment, embrainment, embodiment और ensocialment — में गतिविधि-आधारित प्रतिस्पर्धा और सहयोग से उभरते हैं।',
        },
        {
          citation: 'Plaisance, K. S., Reydon, T. A. C., & Elgin, M. (2012) — Why the (Gene) Counting Argument Fails',
          simpleTakeaway:
            'Some opponents of massive modularity joked: "Humans only have about 20,000 genes—too few to code for hundreds of brain modules!" Others replied: "Oh, genes combine in trillions of ways, so we have plenty!" Plaisance, Reydon, and Elgin show both sides make the same mistake: genes aren’t little blueprints sitting one-to-one with mental traits; mapping DNA to a mind is vastly more interactive and indirect.',
          deepInsight:
            'Evaluating the "gene counting" debate between critics (like Ehrlich) and defenders (like Marcus) of massive modularity, Plaisance, Reydon, and Elgin expose flawed "blueprint" and one-to-one genotype–phenotype assumptions on both sides. Drawing on contemporary philosophy of biology, they show how pleiotropy, polygeny, and context-sensitive gene concepts render raw gene counts irrelevant to architectural debates about cognitive modularity.',
          simpleTakeawayHi:
            'Massive modularity के कुछ विरोधियों ने चुटकी ली: ’इंसानों में तो सिर्फ 20,000 जीन हैं — सैकड़ों दिमागी modules बनाने के लिए बहुत कम!’ बचाव करने वालों ने कहा: ’अरे, जीन खरबों तरीकों से मिल सकते हैं, तो हमारे पास काफी हैं!’ Plaisance, Reydon और Elgin दिखाते हैं कि दोनों पक्ष एक ही गलती कर रहे हैं: जीन मानसिक गुणों के साथ एक-के-बदले-एक रखे छोटे नक्शे नहीं हैं; DNA से मन बनने का रास्ता कहीं ज़्यादा आपसी और अप्रत्यक्ष है।',
          deepInsightHi:
            'Massive modularity के आलोचकों (जैसे Ehrlich) और समर्थकों (जैसे Marcus) के बीच चल रही ’gene counting’ बहस को परखते हुए Plaisance, Reydon और Elgin दोनों पक्षों की गलत ’blueprint’ और एक-से-एक genotype–phenotype मान्यताओं को उजागर करते हैं। समकालीन जीवविज्ञान-दर्शन के आधार पर वे दिखाते हैं कि pleiotropy, polygeny और संदर्भ-निर्भर जीन अवधारणाएं संज्ञानात्मक modularity की बहस में कच्ची जीन-गिनती को बेकार साबित करती हैं।',
        },
      ],
      concepts: [
        {
          id: 'dse57_u4_c1',
          name: 'Neuroconstructivism and Probabilistic Epigenesis',
          tier: 'Basic',
          simpleBasicsHi:
            'Sylvain Sirois, Mark Johnson और उनके साथियों (2008) का **Neuroconstructivism** कहता है कि दिमाग का विकास पहले से बने कंक्रीट की सुरंग जैसा नहीं है, बल्कि एक नदी द्वारा पहाड़ काटकर घाटी बनाने जैसा है — जो पानी और चट्टान के लगातार मेल से बनता है। बच्चा एक खाली स्लेट भी नहीं है और न ही जन्मजात पक्के modules से भरा डिब्बा; दिमाग अनुभव के साथ खुद को गढ़ता है।',
          simpleDeepHi:
            'इस मॉडल के चार मुख्य स्तंभ हैं: बच्चा **proactive** होता है (आसपास के संकेतों को खुद ढूंढता है), **partial representations** (अधूरे, संदर्भ से जुड़े पैटर्न धीरे-धीरे पक्के होते हैं), दो-तरफा **probabilistic epigenesis**, और **chronotopy** (दिमागी बदलाव का सही समय उतना ही ज़रूरी है जितना उसकी जगह)।',
          layer1_whatIsIt:
            'Neuroconstructivism—synthesized by Sylvain Sirois, Michael Spratling, Michael Thomas, Gert Westermann, Denis Mareschal, and Mark Johnson (2008)—proposes that cognitive development is the progressive construction of mental representations through experience-dependent brain development. Rejecting both blank-slate empiricism and genetically pre-wired innate modules, it relies on “probabilistic epigenesis”: genes do not dictate finished modules; instead, genetic activity, neural firing, behavior, and environment continuously reshape one another.',
          layer2_whyItMattersAndAnalogy:
            'Think of how a river carves a canyon versus assembling a prefabricated concrete tunnel. A prefabricated tunnel (innate modularity) is built to fixed dimensions before water ever arrives. A canyon (neuroconstructivism) emerges dynamically from the interaction between initial rock geology (genetic/biological constraints), rainfall patterns (environmental input), and the flowing water itself (neural activity)—with every curve of the canyon changing how future water flows. Cognitive structures are “sculpted,” not unpacked from DNA.',
          layer3_deepMechanism:
            'Sirois et al. (2008) model cognitive development as a trajectory of constrained, emergent representational change. Step 1 (Proactivity & Partial Representations): Rather than passively recording stimuli or executing innate adult rules, the developing brain is *proactive*—generating spontaneous neural activity and exploratory behavior—and initially constructs *partial representations* sufficient for immediate adaptive needs. Step 2 (Probabilistic Epigenesis): Following Gilbert Gottlieb, information flows bidirectionally across four levels: Genetic Activity ↔ Neural Activity ↔ Behavior ↔ Environment. Environmental signals and neural firing literally switch genes on or off via transcription factors and epigenetic mechanisms. Step 3 (Mechanisms of Change): Cortical specialization arises through *competition* (activity-dependent synaptic pruning and lateral inhibition), *cooperation* (synchronization across networks), and *chronotopy* (developmental timing—different brain systems mature at different rates, causing earlier circuits to scaffold and constrain later ones).',
          layer4_dialecticalObjections:
            'Massive modularists argue that probabilistic epigenesis still cannot explain why wildly different tasks (e.g., face preference, attachment, grammar acquisition) converge so reliably across human populations despite noisy environments, unless natural selection specifically stabilized dedicated cognitive algorithms. Neuroconstructivists answer that reliable convergence emerges naturally when a *conserved species-typical genome*, *conserved body morphology*, and *conserved ecological/social niche* interact over predictable developmental timescales (chronotopy).',
          layer5_expertFrontierAndTrap:
            'Exam Trap: Never describe neuroconstructivism as “anti-genetic” or “purely environmentalist.” Sirois et al. explicitly recognize strong genetic and cellular constraints! What they reject is *predetermined epigenesis* (unidirectional DNA → Brain → Behavior causation) in favor of *probabilistic epigenesis* (bidirectional feedback). Also note the role of *chronotopy* (timing): changing *when* an input arrives or when a cortical area reaches peak plasticity can reorganize cognitive architecture without changing a single protein-coding gene.',
          primarySource: 'Sirois, S., Spratling, M., Thomas, M. S. C., Westermann, G., Mareschal, D., & Johnson, M. H. (2008). Précis of Neuroconstructivism: How the brain constructs cognition. Behavioral and Brain Sciences, 31(3), 321–331.',
          recallAnchor: 'Neuroconstructivism = Proactive Brain + Partial Representations + Bidirectional Probabilistic Epigenesis + Chronotopy.'
        },
        {
          id: 'dse57_u4_c2',
          name: 'Encellment, Embrainment, Embodiment, and Interactive Specialization',
          tier: 'Intermediate',
          simpleBasicsHi:
            'आंखों वाला हिस्सा देखना और कानों वाला हिस्सा सुनना कैसे सीखता है? Nativist सोचता है कि जन्म से ही उन पर ’आंखों के लिए’ का टैग लगा है, जबकि रीवायरिंग के प्रयोग दिखाते हैं कि अगर आंखों के संकेत किसी दूसरे हिस्से में जाएं तो वह भी देखना सीख सकता है! Sirois et al. (2008) इसे चार परतों — **encellment, embrainment, embodiment, ensocialment** — से समझाते हैं।',
          simpleDeepHi:
            'इन चार परतों का क्रम यूं काम करता है: **Encellment** (न्यूरॉन्स का अपने पड़ोसी कोशिकाओं के रसायन से ढलना), **Embrainment** (**interactive specialization** के ज़रिए दिमागी क्षेत्रों का आपसी मुकाबला व तालमेल), **Embodiment** (हाथ-पैर और शरीर की गति का अनुभव बदलना), और **Ensocialment** (माता-पिता, भाषा और समाज का ढांचा जो सीखने को दिशा देता है)।',
          layer1_whatIsIt:
            'Sirois et al. (2008) identify nested levels of biological constraint that sculpt the developing mind: *encellment* (how each neuron develops in response to neighboring cells), *embrainment* (how brain regions co-develop through two-way connections with other brain regions), *embodiment* (how a growing body filters perception and guides action), and *ensocialment* (how physical and social environments shape experience). Together, these produce *interactive specialization* rather than isolated innate modules.',
          layer2_whyItMattersAndAnalogy:
            'Why does the brain’s visual cortex process sight while auditory cortex processes sound? A nativist imagines each patch of cortex comes from the factory labeled “For Eyes Only.” Yet classic neurobiological rewiring experiments (and clinical cases in blind/deaf individuals) show that if visual inputs are rerouted into auditory cortex early in development, auditory cortex develops visual spatial maps! That is *embrainment* and *interactive specialization*: a region’s eventual function depends on what inputs and neighboring brain regions compete with it during development.',
          layer3_deepMechanism:
            'Neuroconstructivism organizes developmental constraints into four nested spheres. (1) *Encellment*: Individual neurons adapt their dendritic branching and axonal connections based on local chemical gradients and activity from immediate cellular neighbors. (2) *Embrainment*: Unlike Fodorian modules developing in isolation, cortical areas develop within an interconnected whole-brain network; early broadly tuned regions compete to handle incoming sensory streams and gradually narrow their tuning (*interactive specialization*), yielding localized adult modules as an *outcome* of development. (3) *Embodiment*: The infant’s body acts as a developmental filter—limited visual acuity at birth prevents information overload while immature motor control progressively expands the sensory horizon as the infant learns to sit, reach, and crawl. (4) *Ensocialment*: Caregivers, language, and cultural niches systematically structure the infant’s attention and statistical input.',
          layer4_dialecticalObjections:
            'Modularists point out that certain primary sensory cortices do exhibit strong genetic regionalization markers (such as morphogen gradients like Emx2 and Pax6 in early embryonic cortex) prior to sensory experience. Neuroconstructivists agree that early proto-maps exist, yet emphasize that these gradients are *broad, domain-general architectural biases* (e.g., density of connections or processing speed), not domain-specific cognitive modules like “theory of mind” or “cheater detection.”',
          layer5_expertFrontierAndTrap:
            'Precision Check: Keep the “Four E’s” of Sirois et al. (2008) distinct in exam answers: *Encellment* (neuron-to-local-cell level), *Embrainment* (region-to-region network level, driving Interactive Specialization), *Embodiment* (brain-in-body sensory-motor loop), and *Ensocialment* (organism-in-physical/social-environment). Do not confuse *interactive specialization* (two-way regional co-development narrowing initial broad tuning) with *maturation* (pre-programmed regions turning on sequentially like clocks).',
          primarySource: 'Sirois, S., Spratling, M., Thomas, M. S. C., Westermann, G., Mareschal, D., & Johnson, M. H. (2008). Précis of Neuroconstructivism. BBS, 31(3), 321–331.',
          recallAnchor: '4 Nested Constraints: Encellment → Embrainment (Interactive Specialization) → Embodiment → Ensocialment.'
        },
        {
          id: 'dse57_u4_c3',
          name: 'Why the Gene Counting Argument Fails: Gene Concepts & Genotype–Phenotype Mapping',
          tier: 'Expert',
          simpleBasicsHi:
            'अक्सर कहा जाता है कि सिर्फ 20,000–25,000 जीन से सैकड़ों मानसिक modules कैसे बनेंगे? Plaisance, Reydon और Elgin (2012) बताते हैं कि यह वैसी ही गलती है जैसे कोई कहे कि 26 अक्षरों से लाखों अलग किताबें नहीं लिखी जा सकतीं या पियानो की 88 चाबियों से अनगिनत धुनें नहीं बज सकतीं! असल में **gene counting argument** दोनों पक्षों (समर्थक और विरोधी) के गलत ’blueprint’ मॉडल की वजह से फेल होता है।',
          simpleDeepHi:
            'वे तीन गंभीर कमियां उजागर करते हैं: पहला, **molecular gene** (DNA का टुकड़ा) और **evolutionary gene** को आपस में मिला देना; दूसरा, **pleiotropy** (एक जीन कई काम करे), **polygeny** (कई जीन मिलकर एक लक्षण बनाएं) और gene regulatory networks (GRNs) के जटिल **many-to-many** रिश्ते को नज़रअंदाज़ करना; और तीसरा, यह समझना कि जीन गिनती फेल होने का मतलब genetic determinism की जीत भी नहीं है।',
          layer1_whatIsIt:
            'Anti-modularists frequently use the “gene counting argument”: humans have only about 20,000–25,000 protein-coding genes, far too few to encode hundreds or thousands of distinct innate cognitive modules, so massive modularity must be biologically impossible. Kathryn Plaisance, Thomas Reydon, and Mehmet Elgin (2012) prove this argument fails completely—not because massive modularity is definitely true, but because the argument relies on a naive one-gene-to-one-trait assumption and conflates distinct biological concepts of the “gene.”',
          layer2_whyItMattersAndAnalogy:
            'Imagine claiming that a 26-letter alphabet cannot possibly produce millions of distinct novels—or that a piano with only 88 keys cannot produce an infinite variety of symphonies—because “there aren’t enough keys for every song.” That mistake ignores *combinatorics*. In biology, a relatively small number of ~20,000 protein-coding sequences interacts through combinatorial gene regulatory networks, alternative splicing, and non-linear epigenetic dynamics to generate astronomical cellular and neural complexity. Counting raw genes tells us almost nothing about how many cognitive modules could or could not develop.',
          layer3_deepMechanism:
            'Plaisance, Reydon, and Elgin (2012) diagnose three fatal flaws in the gene counting (or gene shortage) argument. Step 1 (Conflation of Gene Concepts): Evolutionary psychologists and critics shift ambiguously between the *molecular gene* (a specific DNA sequence coding for an RNA/polypeptide product, of which humans have ~20,000–25,000) and the *evolutionary/Mendelian gene* (a heritable difference-maker associated with phenotypic variation). Counting molecular genes cannot directly constrain evolutionary trait counts. Step 2 (Rejection of 1-to-1 Genotype–Phenotype Mapping): The counting argument implicitly assumes each module needs its own dedicated subset of genes (“genetic encoding”). In reality, genotype–phenotype (G–P) mapping is *many-to-many*: *pleiotropy* (one gene influences multiple distinct traits), *polygeny* (many genes jointly contribute to one trait), *alternative splicing* (one DNA sequence generates multiple protein isoforms), and *combinatorial Gene Regulatory Networks (GRNs)* enable modest gene counts to specify richly differentiated structures. Step 3 (Neutrality on the Underlying Debate): Importantly, Plaisance et al. emphasize that refuting the gene counting argument does *not* vindicate massive modularity or naive genetic determinism; it clears away a bad biological argument so the debate can turn properly to actual developmental genomics, reaction norms, and neural evidence.',
          layer4_dialecticalObjections:
            'Defenders of the gene shortage critique (such as Ehrlich or Lickliter & Honeycutt) might concede pleiotropy and still insist that massive modularity’s evolutionary claim requires *independent evolvability*—that selection can modify module A without ruining module B—which heavy pleiotropy undermines! Plaisance, Reydon, and Elgin acknowledge this deeper point about modularity and evolvability: real biological constraints come from *developmental coupling and G–P network architecture*, not from a simplistic arithmetic shortage of DNA sequences.',
          layer5_expertFrontierAndTrap:
            'Top-Tier Exam Trap: Students often misread Plaisance, Reydon, & Elgin (2012) as *supporting* massive modularity against developmentalism. That is false! Plaisance et al. remain explicitly *agnostic/critical toward both sides* whenever either side uses naive genetic metaphors: anti-modularists are wrong to think 20,000 genes numerically rule out modules, AND massive modularists are wrong if they speak casually of “genes for modules” without specifying non-linear genotype–phenotype pathways and developmental scaffolding.',
          primarySource: 'Plaisance, K. S., Reydon, T. A. C., & Elgin, M. (2012). Why the (gene) counting argument fails in the massive modularity debate: The need for understanding gene concepts and genotype–phenotype relationships. Philosophical Psychology, 25(6), 873–892.',
          recallAnchor: 'Gene Counting Fails: Molecular vs Evolutionary Gene + Pleiotropy/Polygeny/GRNs (Many-to-Many G–P Map) ≠ Vindicating Genetic Determinism.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'dse57_u4_a1',
          title: 'The Neuroconstructivist Argument for Emergent Cognitive Specialization',
          proponent: 'Sirois, Spratling, Thomas, Westermann, Mareschal, & Johnson',
          sourceWork: 'Précis of Neuroconstructivism: How the brain constructs cognition (2008), BBS 31(3), 321–331',
          premises: [
            'P1: Under probabilistic epigenesis, developmental information flows bidirectionally across genetic activity, neural activity, behavior, and environment rather than unidirectionally from DNA to cognitive structure.',
            'P2: Cortical circuits develop under nested constraints of encellment (local cellular interactions), embrainment (inter-regional competition and cooperation), embodiment (sensory-motor filtering), and ensocialment (environmental/cultural structuring).',
            'P3: Neural plasticity and chronotopy allow broadly tuned early circuits to undergo interactive specialization into localized, domain-specific adult networks through experience-dependent activity.'
          ],
          bridgeRule: 'Causal Mechanism & Ontogenetic Emergence Inference',
          conclusion: 'Therefore, specialized cognitive architectures are progressively constructed during ontogeny rather than pre-encoded as innate modules in the genome.',
          classicObjection:
            'Evolutionary psychologists contend that complex adaptive specializations must be genetically specified to avoid developmental failure in unpredictable environments.',
          counterReply:
            'Neuroconstructivists respond that evolutionary reliability is achieved by embedding low-level biological biases inside stable bodily and ecological niches, which is far more robust and metabolically economical than pre-specifying cortical wiring.',
          simpleSummaryHi:
            'Neuroconstructivism (Sirois et al.) का तर्क है कि **probabilistic epigenesis** में genetic activity, neural activity, व्यवहार और पर्यावरण के बीच दो-तरफ़ा संवाद चलता है। दिमाग़ के circuits **encellment** (कोशिकीय पड़ोसियों) और **embrainment** (अन्य मस्तिष्क क्षेत्रों के साथ सहयोग-प्रतिस्पर्धा) की सीमाओं में विकसित होते हैं, और neural plasticity व chronotopy की मदद से शुरू में व्यापक रूप से काम करने वाले हिस्से धीरे-धीरे वयस्क विशेषीकृत networks में ढल जाते हैं। जब evolutionary psychologists कहते हैं कि अनिश्चित माहौल में विश्वसनीयता के लिए genetic blueprint ज़रूरी है, तो neuroconstructivists जवाब देते हैं कि हल्के शुरुआती जैविक झुकाव और स्थिर शारीरिक-सामाजिक वातावरण मिलकर ही पक्का विकास दे देते हैं।',
        },
        {
          id: 'dse57_u4_a2',
          title: 'Refutation of the Gene Counting (Gene Shortage) Argument',
          proponent: 'Kathryn S. Plaisance, Thomas A. C. Reydon, & Mehmet Elgin',
          sourceWork: 'Why the (gene) counting argument fails in the massive modularity debate (2012), Philosophical Psychology 25(6), 873–892',
          premises: [
            'P1 (The Target Argument): Critics argue that because the human genome contains only ~20,000–25,000 protein-coding genes (and shares nearly all of them with other primates), there are too few genes to encode hundreds of innate cognitive modules.',
            'P2: This inference presupposes a simplistic one-to-one (or dedicated additive) mapping between molecular genes and phenotypic cognitive modules.',
            'P3: Biological genotype–phenotype mapping is thoroughly many-to-many and non-linear due to pleiotropy, polygeny, alternative splicing, epigenetic regulation, and combinatorial Gene Regulatory Networks (GRNs).',
            'P4: Furthermore, the argument conflates molecular gene counts (coding sequences) with evolutionary/differential gene concepts relevant to selection.'
          ],
          bridgeRule: 'Refutation by Falsifying Hidden Presupposition (P2) & Conceptual Equivocation (P4)',
          conclusion: 'Therefore, low protein-coding gene counts fail to establish that massive modularity is biologically impossible; evaluating massive modularity requires empirical analysis of genotype–phenotype development rather than gene arithmetic.',
          classicObjection:
            'If genes do not map one-to-one onto modules because of pervasive pleiotropy, doesn’t that very pleiotropy prevent independent evolution of separate modules?',
          counterReply:
            'Plaisance et al. agree that *modular organization within GRNs and developmental pleiotropy* is a substantive empirical issue—confirming their core thesis that the debate must move from naive gene counting to real developmental genetics.',
          simpleSummaryHi:
            'Plaisance, Reydon और Elgin का तर्क है कि "gene counting" (या gene shortage) तर्क — कि इंसान में सिर्फ़ ~20,000–25,000 protein-coding genes हैं इसलिए सैकड़ों innate modules नहीं बन सकते — एक गलत छिपी धारणा पर टिका है कि एक gene से एक ही module बनता है (one-to-one mapping)। असली जीवविज्ञान में **pleiotropy**, **polygeny**, alternative splicing और **Gene Regulatory Networks (GRNs)** के कारण यह संबंध many-to-many और गैर-रेखीय होता है, और यह तर्क molecular व evolutionary gene concepts को भी उलझा देता है। जब पूछा जाता है कि क्या pleiotropy खुद अलग-अलग modules के स्वतंत्र विकास को नहीं रोकती, तो वे सहमति जताते हैं कि GRN modularity एक असली अनुभवात्मक सवाल है — न कि साधारण गिनती से हल होने वाली पहेली।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Probabilistic Epigenesis',
          tradition: 'Neuroconstructivism / Developmental Psychobiology (Gottlieb / Sirois et al.)',
          literalMeaning: 'Emergence of structure via probabilistic multi-level feedback.',
          technicalMeaning:
            'The developmental principle that structure and function emerge from continuous bidirectional interactions among genetic activity, neural activity, behavior, and environment (contra unidirectional predetermined epigenesis).',
          simpleMeaningHi:
            'विकास का यह सिद्धांत कि संरचना और कार्य किसी एक-तरफ़ा genetic script से नहीं, बल्कि genetic activity, neural activity, व्यवहार और पर्यावरण के बीच लगातार दो-तरफ़ा feedback से उभरते हैं।',
          contrastTerm: 'Predetermined Epigenesis / Genetic Blueprint',
          sourceAnchor: 'Sirois et al. (2008), BBS 31(3), 321–331'
        },
        {
          term: 'Encellment & Embrainment',
          tradition: 'Neuroconstructivism',
          literalMeaning: 'Embedding within a cellular milieu and within a whole-brain network.',
          technicalMeaning:
            'Encellment denotes how a neuron’s maturation depends on local cellular neighbors; embrainment denotes how cortical areas co-develop functional roles through reciprocal connectivity and competition with other brain regions (interactive specialization).',
          simpleMeaningHi:
            '**Encellment** का मतलब है हर neuron का अपने पास की कोशिकाओं के साथ मिलकर बढ़ना, और **embrainment** का अर्थ है पूरे दिमाग़ के अलग-अलग क्षेत्रों का आपसी जुड़ाव व प्रतिस्पर्धा से विशेष काम ग्रहण करना।',
          contrastTerm: 'Isolated / Intrinsic Cortical Specification',
          sourceAnchor: 'Sirois et al. (2008), BBS 31(3), 321–331'
        },
        {
          term: 'Gene Counting (Gene Shortage) Argument',
          tradition: 'Philosophy of Biology / Massive Modularity Debate',
          literalMeaning: 'Inferring architectural limits from total gene count.',
          technicalMeaning:
            'The anti-nativist argument claiming that ~20,000–25,000 human protein-coding genes are numerically insufficient to specify hundreds of distinct innate cognitive modules—refuted by Plaisance, Reydon, & Elgin (2012) for ignoring combinatorial G–P mapping.',
          simpleMeaningHi:
            'यह anti-nativist तर्क कि इंसान के ~20,000–25,000 protein-coding genes सैकड़ों जन्मजात cognitive modules बनाने के लिए कम हैं — जिसे Plaisance, Reydon और Elgin (2012) ने गैर-रेखीय GRNs के आधार पर खारिज किया।',
          contrastTerm: 'Combinatorial Gene Regulatory Network (GRN) Mapping',
          sourceAnchor: 'Plaisance, Reydon, & Elgin (2012), Philosophical Psychology 25(6)'
        },
        {
          term: 'Pleiotropy & Gene Regulatory Networks (GRNs)',
          transliteration: 'Greek: pleion (more) + tropos (turn/way)',
          tradition: 'Developmental Genetics & Philosophy of Biology',
          literalMeaning: 'One factor turning toward multiple effects.',
          technicalMeaning:
            'Pleiotropy is the phenomenon where a single gene influences multiple phenotypic traits; GRNs are interactive networks of DNA segments, transcription factors, and signals enabling finite genes to generate combinatorial developmental complexity.',
          simpleMeaningHi:
            '**Pleiotropy** का मतलब एक ही gene का कई गुणों पर असर डालना है, और **GRNs** वे आपस में जुड़े नियंत्रण नेटवर्क हैं जो सीमित genes से अनगिनत जटिल जैविक ढाँचे बनाने की क्षमता देते हैं।',
          contrastTerm: 'One-Gene–One-Trait Mapping',
          sourceAnchor: 'Plaisance, Reydon, & Elgin (2012), Philosophical Psychology 25(6)'
        }
      ]
    }
  ],
  assessments: {
    mcqs: [
      {
        id: 'dse57_mcq_01',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Fodorian Architectural Tripartition',
        sourceAnchor: 'Fodor (1985), BBS 8, 1–42',
        stem: 'In Jerry Fodor’s (1985) cognitive architecture, how do transducers, input systems, and central systems differ in their computational and modular status?',
        stemHi: 'Jerry Fodor (1985) के cognitive architecture में transducers, input systems और central systems अपनी computational और modular स्थिति के मामले में किस तरह अलग हैं?',
        options: [
          'Transducers perform non-inferential energy conversion; input systems are computational, domain-specific modules; central systems are unencapsulated and non-modular.',
          'Transducers and input systems are both non-computational reflexes, whereas central systems are the mind’s highest-level encapsulated modules.',
          'Input systems convert physical energy into neural firing without inference, while central systems perform modular syntactic parsing.',
          'All three layers are equally modular, differing only in whether they process visual, auditory, or propositional stimuli.'
        ],
        optionsHi: [
          'Transducers बिना inference के ऊर्जा बदलते हैं; input systems computational और domain-specific modules हैं; central systems unencapsulated और non-modular हैं।',
          'Transducers और input systems दोनों गैर-computational reflexes हैं, जबकि central systems दिमाग़ के सबसे उच्च स्तर के encapsulated modules हैं।',
          'Input systems बिना किसी inference के भौतिक ऊर्जा को neural firing में बदलते हैं, जबकि central systems modular syntactic parsing करते हैं।',
          'तीनों स्तर बराबर रूप से modular हैं, फर्क केवल इतना है कि वे visual, auditory या propositional संकेतों को संभालते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Fodor divides cognition into non-inferential transducers (preserving physical covariation), computational vertical input modules (vision, language parsing), and horizontal, unencapsulated central systems responsible for belief fixation.',
        teachingTakeaway:
          'Only input systems are modular in Fodor (1985): transducers lack inferential computation, and central systems lack encapsulation.',
        explanationHi:
          'Fodor (1985) दिमाग़ को तीन स्तरों में बाँटते हैं: गैर-तार्किक transducers, computational व modular input systems (जैसे दृष्टि और भाषा parsing), और बिना encapsulation वाले non-modular central systems (belief fixation)। इसलिए पहला विकल्प बिल्कुल सही है।',
        distractorAnalysis: {
          1: {
            trapName: 'Inversion of Input vs. Central Modularity',
            whyTempting: 'Students confuse massive modularity (Unit 3) with Fodor’s original taxonomy or assume central intelligence must be the most “sophisticated module.”',
            refutation: 'Fodor explicitly argues central systems are horizontal, isotropic, Quinean, and NON-modular, whereas input systems are genuine inferential modules.'
          },
          2: {
            trapName: 'Transducer–Input Collapse',
            whyTempting: 'Both transducers and input modules sit at the cognitive periphery and operate involuntarily.',
            refutation: 'Fodor insists input systems are inferential mechanisms computing distal layouts (e.g., 3D form or syntactic trees), unlike non-computational transducers.'
          },
          3: {
            trapName: 'Uniform Modularity Projection',
            whyTempting: 'Sounds like a tidy symmetric architecture.',
            refutation: 'This describes a version of massive modularity, directly contradicting Fodor’s strict division between modular periphery and non-modular center.'
          }
        }
      },
      {
        id: 'dse57_mcq_02',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Essence of Fodorian Modularity',
        sourceAnchor: 'Fodor (1985), BBS 8, 1–42',
        stem: 'Which property does Fodor (1985) identify as the single most fundamental “essence” of modularity—illustrated by the persistence of the Müller-Lyer illusion despite conscious knowledge that the lines are equal?',
        stemHi: 'Fodor (1985) modularity के सबसे बुनियादी "सार" (essence) के रूप में किस गुण को चुनते हैं — जिसे इस बात से दिखाया जाता है कि दोनों रेखाएँ बराबर हैं यह जानने के बाद भी Müller-Lyer illusion बना रहता है?',
        options: [
          'Shallow representational outputs',
          'Informational encapsulation',
          'Fixed cortical localization',
          'Characteristic ontogenetic sequencing'
        ],
        optionsHi: [
          'Shallow representational outputs (सतही प्रतिनिधित्व वाले परिणाम)',
          'Informational encapsulation (सूचनात्मक अलगाव)',
          'Fixed cortical localization (निश्चित मस्तिष्क स्थान)',
          'Characteristic ontogenetic sequencing (विकास का तय क्रम)',
        ],
        correctIndex: 1,
        correctExplanation:
          'While Fodor lists nine diagnostic properties of input modules, he singles out informational encapsulation—insulation from central background beliefs—as the core defining criterion of modularity.',
        teachingTakeaway:
          'The Müller-Lyer illusion persists because visual depth-scaling cannot consult your central belief that the lines measure the same length.',
        explanationHi:
          'भले ही Fodor input modules के नौ लक्षण गिनाते हैं, लेकिन वे **informational encapsulation** — यानी केंद्रीय विश्वासों से कटे रहने — को modularity की असली पहचान मानते हैं। Müller-Lyer illusion इसी कारण नहीं मिटता क्योंकि हमारा visual module हमारी सचेत जानकारी नहीं पढ़ सकता।',
        distractorAnalysis: {
          0: {
            trapName: 'Peripheral Property Mistaken for Core Essence',
            whyTempting: 'Shallow outputs (delivering basic categorizations rather than rich theory) are indeed one of Fodor’s nine module properties.',
            refutation: 'Fodor treats shallow outputs as an empirical correlate of fast modular processing, not the conceptual essence of modularity.'
          },
          2: {
            trapName: 'Gallian Phrenology Reduction',
            whyTempting: 'Fodor borrows the notion of vertical faculties from Franz Joseph Gall, making localization sound central.',
            refutation: 'Fodor notes fixed neural architecture is typical of modules, but insists informational encapsulation is the decisive functional hallmark.'
          },
          3: {
            trapName: 'Developmental Criterion Confusion',
            whyTempting: 'Characteristic pace and sequencing matter heavily in Unit 1’s contrast with Karmiloff-Smith.',
            refutation: 'Developmental pacing is one diagnostic symptom in Fodor’s cluster, whereas encapsulation is the essential property dividing modules from central thought.'
          }
        }
      },
      {
        id: 'dse57_mcq_03',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Isotropy, Quinean Holism, and Fodor’s First Law',
        sourceAnchor: 'Fodor (1985), BBS 8, 1–42',
        stem: 'Consider Assertion [A] and Reason [R] regarding Fodor’s view of central cognition:\n[A] Fodor maintains that central belief fixation is inherently unsuited to current computational cognitive science (Fodor’s First Law).\n[R] Central cognition is both isotropic—allowing any belief to become evidentially relevant to any other—and Quinean—evaluating hypotheses holistically against global properties of the total belief web.',
        stemHi: 'Fodor के central cognition विचार के बारे में Assertion [A] और Reason [R] पर विचार कीजिए:\n[A] Fodor मानते हैं कि central belief fixation वर्तमान computational cognitive science की पकड़ से बाहर है (Fodor’s First Law)।\n[R] Central cognition isotropic भी है — कोई भी विश्वास किसी दूसरे के लिए सबूत बन सकता है — और Quinean भी है — hypotheses का मूल्यांकन पूरे belief web के समग्र गुणों के आधार पर होता है।',
        options: [
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          'Both [A] and [R] are true, and [R] IS the correct explanation of [A].',
          '[A] is false, but [R] is true.'
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या नहीं है।',
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है।',
          '[A] गलत है, लेकिन [R] सही है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Both statements are true, and [R] explains [A] directly: because isotropic and Quinean reasoning has no pre-bounded relevance frame, computational theories (which require encapsulated domains) fail for global central processes.',
        teachingTakeaway:
          'Isotropy + Quinean holism → non-encapsulation → Fodor’s First Law of the Nonexistence of Cognitive Science.',
        explanationHi:
          '[A] और [R] दोनों सही हैं और [R] सीधे [A] की वजह बताता है: चूँकि isotropic और Quinean सोच में प्रासंगिक जानकारी की कोई निश्चित सीमा नहीं होती, इसलिए encapsulated मॉडल पर चलने वाला computational cognitive science इसे हल नहीं कर पाता। यही Fodor’s First Law का आधार है।',
        distractorAnalysis: {
          0: {
            trapName: 'Causal Severance Trap',
            whyTempting: 'Students recognize both terms accurately from Fodor (1985) yet hesitate to link holism directly to computational intractability.',
            refutation: 'Fodor explicitly derives his First Law from the fact that holistic, isotropic confirmation defies local syntactic computation.'
          },
          1: {
            trapName: 'Falsehood-on-Holism Trap',
            whyTempting: 'A reader might think Fodor rejected Quinean holism rather than endorsing it for central thought.',
            refutation: 'Fodor rejects Quinean holism only for input modules; he explicitly endorses it as an accurate characterization of central belief fixation.'
          },
          3: {
            trapName: 'Optimistic Computationalist Projection',
            whyTempting: 'Modern AI readers assume Fodor was optimistic about modeling central reasoning computationally.',
            refutation: 'Fodor (1985) is famously pessimistic about computational models of global central cognition, calling that pessimism his First Law.'
          }
        }
      },
      {
        id: 'dse57_mcq_04',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Modularization vs. Innate Modularity (Williams Syndrome)',
        sourceAnchor: 'D’Souza & Karmiloff-Smith (2011), Cognitive Neuropsychology 28',
        stem: 'Which of the following statements accurately reflect D’Souza and Karmiloff-Smith’s (2011) developmental perspective?\nI. Cortical specialization is an ontogenetic process of modularization emerging from domain-relevant biases rather than pre-wired domain-specific modules.\nII. Uneven behavioral profiles in Williams Syndrome prove that an innate “language module” remains intact while a “visuospatial module” is selectively deleted.\nIII. Apparently “spared” abilities in developmental disorders often rely on atypical compensatory strategies and diffuse neural activity.\nIV. Adult neuropsychological double-dissociation logic cannot be projected straightforwardly onto developing infants.',
        stemHi: 'D’Souza और Karmiloff-Smith (2011) के developmental दृष्टिकोण को इनमें से कौन-से कथन सही ढंग से व्यक्त करते हैं?\nI. Cortical specialization जन्मजात domain-specific modules के बजाय शुरुआती domain-relevant biases से धीरे-धीरे उभरने वाली ontogenetic modularization प्रक्रिया है।\nII. Williams Syndrome में असमान प्रदर्शन यह साबित करता है कि जन्मजात "language module" सुरक्षित है जबकि "visuospatial module" अलग से टूट गया है।\nIII. Developmental disorders में "बची हुई" दिखने वाली क्षमताएँ अक्सर असामान्य वैकल्पिक रणनीतियों और फैली हुई neural activity पर टिकी होती हैं।\nIV. वयस्क neuropsychology के double-dissociation तर्क को सीधे विकसित हो रहे शिशुओं पर लागू नहीं किया जा सकता।',
        options: [
          'I and II only',
          'II and III only',
          'I, II, and IV only',
          'I, III, and IV only'
        ],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I, II, और IV',
          'केवल I, III, और IV',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements I, III, and IV capture D’Souza & Karmiloff-Smith (2011). Statement II represents the “residual normality” assumption of static nativist neuropsychology, which they explicitly refute.',
        teachingTakeaway:
          'D’Souza & Karmiloff-Smith replace innate domain-specific modules with early domain-relevant biases and reject “residual normality” in Williams Syndrome.',
        explanationHi:
          'कथन I, III और IV D’Souza और Karmiloff-Smith (2011) की सही बात रखते हैं। कथन II उस पुराने "residual normality" वाले nativist दावे को दर्शाता है जिसका उन्होंने Williams Syndrome के सबूतों से सीधा खंडन किया है, इसलिए चौथा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Residual Normality Slip',
            whyTempting: 'Statement II accurately describes the famous surface profile of Williams Syndrome (strong language vs. weak spatial construction).',
            refutation: 'While the surface discrepancy exists, D’Souza & Karmiloff-Smith argue it does NOT prove an intact innate language module—even language and face processing are atypically modularized.'
          },
          1: {
            trapName: 'Partial Developmental Capture',
            whyTempting: 'Combines two true empirical observations about Williams Syndrome while ignoring the core theoretical framework.',
            refutation: 'Includes false Statement II and omits foundational Statements I and IV.'
          },
          2: {
            trapName: 'Inconsistent Hybrid Trap',
            whyTempting: 'Looks comprehensive by picking three statements including I and IV.',
            refutation: 'Statement II directly contradicts Statement I and Statement IV; residual normality is precisely the nativist thesis the authors attack.'
          }
        }
      },
      {
        id: 'dse57_mcq_05',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Formalizing the Developmental Critique of Double Dissociation',
        sourceAnchor: 'D’Souza & Karmiloff-Smith (2011), Cognitive Neuropsychology 28',
        stem: 'Let Dissoc(A, B) mean “domain A scores normally on standardized tests while domain B is impaired,” RN mean “domain A’s underlying mechanism is structurally normal (residual normality),” and Mod(A) mean “A is an intact innate module.” Which formal diagnostic best captures D’Souza & Karmiloff-Smith’s (2011) refutation of static nativist neuropsychology?',
        stemHi: 'मान लीजिए Dissoc(A, B) का अर्थ है "domain A में test स्कोर सामान्य है जबकि domain B कमज़ोर है", RN का अर्थ है "domain A का अंदरूनी तंत्र संरचनात्मक रूप से सामान्य है (residual normality)", और Mod(A) का अर्थ है "A एक सुरक्षित जन्मजात module है"। D’Souza और Karmiloff-Smith (2011) द्वारा static nativist neuropsychology के खंडन को कौन-सा तार्किक विकल्प सही दिखाता है?',
        options: [
          'Nativists assume (Dissoc(A, B) → (RN ∧ Mod(A))); developmental tracking shows (Dissoc(A, B) ∧ ¬RN), falsifying the nativist bridge rule via Modus Tollens.',
          'Nativists assert (Mod(A) ↔ ¬Dissoc(A, B)), whereas Karmiloff-Smith defends (¬Mod(A) → ¬Dissoc(A, B)).',
          'Developmentalists prove ∀x (Dissoc(x, y) → ¬Plastic(Brain)), showing modularity is fixed before birth.',
          'Both Fodor and Karmiloff-Smith endorse (Dissoc(A, B) ⊢ InnateModule(A)) for adult and infant brains alike.'
        ],
        optionsHi: [
          'Nativists मानते हैं (Dissoc(A, B) → (RN ∧ Mod(A))); विकास की जाँच दिखाती है (Dissoc(A, B) ∧ ¬RN), जिससे Modus Tollens द्वारा nativist नियम गलत साबित होता है।',
          'Nativists दावा करते हैं (Mod(A) ↔ ¬Dissoc(A, B)), जबकि Karmiloff-Smith (¬Mod(A) → ¬Dissoc(A, B)) का समर्थन करती हैं।',
          'Developmentalists साबित करते हैं ∀x (Dissoc(x, y) → ¬Plastic(Brain)), यानी modularity जन्म से पहले तय हो जाती है।',
          'Fodor और Karmiloff-Smith दोनों वयस्क और शिशु दिमाग़ के लिए (Dissoc(A, B) ⊢ InnateModule(A)) मानते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Nativists bridge behavioral dissociation directly to residual normality and an intact innate module: Dissoc(A, B) → (RN ∧ Mod(A)). Fine-grained neuroimaging and cognitive process testing in Williams Syndrome establish Dissoc(A, B) alongside ¬RN, invalidating the nativist inference.',
        teachingTakeaway:
          'Behavioral equivalence (matching test scores) does not entail structural normality (¬RN), breaking the nativist bridge from dissociation to innate modules.',
        explanationHi:
          'Nativists व्यवहार में अंतर (Dissoc) देखकर सीधे मान लेते हैं कि बचा हुआ हिस्सा अंदर से भी सामान्य है और एक जन्मजात module है। पर Williams Syndrome की बारीक जाँच दिखाती है कि Dissoc होने के बावजूद अंदरूनी प्रक्रिया सामान्य नहीं होती (`¬RN`), जिससे पहला विकल्प बिल्कुल सटीक बैठता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Contrapositive Confusion',
            whyTempting: 'Uses clean logical biconditionals that superficially look like dissociation logic.',
            refutation: 'Nativists use dissociation *as evidence FOR* modularity, not as its negation (¬Dissoc).'
          },
          2: {
            trapName: 'Plasticity Inversion',
            whyTempting: 'Mentions brain plasticity, a key developmentalist keyword.',
            refutation: 'Karmiloff-Smith argues for heightened early plasticity (¬FixedBeforeBirth), not ¬Plastic(Brain).'
          },
          3: {
            trapName: 'False Consensus Trap',
            whyTempting: 'Fodor and Karmiloff-Smith both discuss modularity in Unit 1.',
            refutation: 'Karmiloff-Smith explicitly rejects applying static adult dissociation inferences to developing brains.'
          }
        }
      },
      {
        id: 'dse57_mcq_06',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Prinz’s Rejection of Strict Modularity',
        sourceAnchor: 'Prinz (2006), Contemporary Debates in Cognitive Science, pp. 22–36',
        stem: 'According to Jesse Prinz (2006) in “Is the Mind Really Modular?”, why does the empirical evidence of cognitive science undermine Fodorian modularity even in perceptual systems?',
        stemHi: 'Jesse Prinz (2006) के लेख "Is the Mind Really Modular?" के अनुसार, cognitive science के अनुभवात्मक सबूत perceptual systems में भी Fodorian modularity को क्यों कमज़ोर करते हैं?',
        options: [
          'Because perceptual systems lack any functional specialization and operate solely through conscious deductive logic.',
          'Because putative perceptual modules exhibit pervasive top-down penetration, cross-modal interaction, and learned expertise rather than strict encapsulation and innateness.',
          'Because perception is purely a non-computational transducer process with zero intermediate representations.',
          'Because Fodor himself later recanted the existence of visual and linguistic input systems.'
        ],
        optionsHi: [
          'क्योंकि perceptual systems में कोई भी कार्य-विशेषता नहीं होती और वे केवल सचेत deductive logic से चलते हैं।',
          'क्योंकि जिन्हें perceptual modules माना जाता है उनमें कठोर encapsulation और innateness के बजाय व्यापक top-down प्रभाव, cross-modal मेल और सीखी हुई expertise दिखती है।',
          'क्योंकि perception केवल एक गैर-computational transducer प्रक्रिया है जिसमें कोई मध्यवर्ती representation नहीं होता।',
          'क्योंकि खुद Fodor ने बाद में visual और linguistic input systems के अस्तित्व से इनकार कर दिया था।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Prinz shows that phenomena like phonemic restoration, attentional feedback to V1/V4, the McGurk effect, and learned subordinate-level expertise (Greebles) violate Fodor’s key criteria of encapsulation, isolation, and innate domain specificity.',
        teachingTakeaway:
          'Prinz accepts division of cognitive labor/expertise while rejecting strict Fodorian encapsulation and innate domain-specific modules.',
        explanationHi:
          'Prinz दिखाते हैं कि phonemic restoration, V1/V4 तक जाने वाला attentional feedback, McGurk effect और Greebles जैसी सीखी हुई विशेषज्ञता Fodor के encapsulation और जन्मजात domain specificity के पैमानों को तोड़ देते हैं। इसलिए दूसरा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Radical Anti-Specialization Caricature',
            whyTempting: 'Sounds like a maximal opposite of modularity.',
            refutation: 'Prinz does not claim perception uses conscious deduction or lacks functional organization; he attributes apparent modularity to flexible expertise and interactive networks.'
          },
          2: {
            trapName: 'Behaviorist Transducer Reduction',
            whyTempting: 'Eliminating modules might seem to collapse perception back into simple sensory transduction.',
            refutation: 'Prinz operates within cognitive neuroscience, emphasizing rich top-down and interactive cortical representations, not raw transducers.'
          },
          3: {
            trapName: 'Historical Fabrication Trap',
            whyTempting: 'Fodor wrote critically about *massive* modularity later in his career, which students confuse with recanting peripheral modules.',
            refutation: 'Fodor defended peripheral input modularity against massive modularity; Prinz rejects *both*.'
          }
        }
      },
      {
        id: 'dse57_mcq_07',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Perceptual Expertise vs. Innate Face Module',
        sourceAnchor: 'Prinz (2006), Contemporary Debates in Cognitive Science, pp. 22–36',
        stem: 'How does Jesse Prinz (2006) reinterpret neuroscientific findings showing that the Fusiform Face Area (FFA) responds selectively during face recognition?',
        stemHi: 'Jesse Prinz (2006) उन neuroscientific नतीजों की नई व्याख्या कैसे करते हैं जो दिखाते हैं कि Fusiform Face Area (FFA) चेहरे पहचानते समय विशेष रूप से सक्रिय होता है?',
        options: [
          'As conclusive proof of a genetically hardwired, domain-specific human face module.',
          'As an artifact of fMRI motion noise with no cognitive significance.',
          'As specialization for a learned computational strategy (holistic, subordinate-level individuation) that can equally be recruited for non-face categories like cars, birds, or Greebles after extensive training.',
          'As evidence that central propositional reasoning takes place inside the ventral visual stream.'
        ],
        optionsHi: [
          'जन्म से hardwired और केवल चेहरों के लिए बने domain-specific face module के पक्के सबूत के रूप में।',
          'fMRI में हिलने-डुलने से आए शोर (motion noise) के रूप में जिसका कोई संज्ञानात्मक अर्थ नहीं है।',
          'एक सीखी हुई computational रणनीति (holistic, बारीक अंतर पहचानने की कला) की विशेषज्ञता के रूप में, जिसे लंबे अभ्यास के बाद कारों, पक्षियों या Greebles जैसी गैर-चेहरे वाली चीज़ों के लिए भी इस्तेमाल किया जा सकता है।',
          'इस सबूत के रूप में कि central propositional तर्क ventral visual stream के भीतर होता है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Prinz cites expertise studies (such as Gauthier’s Greebles and bird/car experts) showing FFA activation tracks acquired holistic individuation of visually similar exemplars rather than an innate, face-restricted module.',
        teachingTakeaway:
          'Apparent “domain specificity” in cortex often reflects acquired computational *process expertise* rather than innate *content restriction*.',
        explanationHi:
          'Prinz Gauthier के Greebles और पक्षी-कार विशेषज्ञों के प्रयोगों का हवाला देकर बताते हैं कि FFA किसी जन्मजात चेहरे के module के बजाय एक सीखी हुई holistic पहचान रणनीति (process expertise) के लिए काम करता है। इसलिए तीसरा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Nativist FFA Orthodoxy',
            whyTempting: 'The FFA is the textbook example used by modularists (e.g., Kanwisher) to defend innate domain-specific modules.',
            refutation: 'Prinz introduces the FFA specifically to challenge and reinterpret that nativist reading via expertise data.'
          },
          1: {
            trapName: 'Methodological Cynicism Trap',
            whyTempting: 'Critics sometimes dismiss neuroimaging artifacts.',
            refutation: 'Prinz accepts the FFA localization data as genuine, disputing its *modular/innate interpretation*, not its empirical reality.'
          },
          3: {
            trapName: 'Overstatement of Top-Down Penetration',
            whyTempting: 'Prinz argues for top-down penetration, so putting central reasoning in visual cortex sounds vaguely aligned.',
            refutation: 'Prinz argues visual areas undergo top-down modulation and expertise tuning, not that propositional central reasoning resides in FFA.'
          }
        }
      },
      {
        id: 'dse57_mcq_08',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Developmental Systems Theory & Causal Parity',
        sourceAnchor: 'Griffiths & Stotz (2000), Synthese 122, 29–51',
        stem: 'Consider Assertion [A] and Reason [R] from Griffiths and Stotz (2000):\n[A] Developmental Systems Theory (DST) rejects the dichotomy between “genetically programmed/innate” cognitive modules and “environmentally acquired” traits.\n[R] Under the Causal Parity Thesis, genetic and non-genetic resources (cellular, organismal, ecological, and cultural) act as symmetric, interdependent causal factors in a recurring developmental matrix rather than genes holding a monopoly on developmental information.',
        stemHi: 'Griffiths और Stotz (2000) के अनुसार Assertion [A] और Reason [R] पर विचार कीजिए:\n[A] Developmental Systems Theory (DST) "जन्मजात/genetically programmed" cognitive modules और "वातावरण से सीखे गए" गुणों के कठोर बँटवारे को खारिज करती है।\n[R] Causal Parity Thesis के तहत genetic और non-genetic संसाधन (कोशिकीय, शारीरिक, पर्यावरणीय, सांस्कृतिक) एक दोहराए जाने वाले developmental matrix में बराबर के परस्पर निर्भर कारण होते हैं, न कि केवल genes के पास विकास की पूरी जानकारी का एकाधिकार होता है।',
        options: [
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.',
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          'Both [A] and [R] are true, and [R] IS the correct explanation of [A].'
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या नहीं है।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Both [A] and [R] accurately state Griffiths & Stotz’s position, and Causal Parity ([R]) directly grounds their rejection of the innate/acquired binary ([A]) and the “genetic blueprint” metaphor.',
        teachingTakeaway:
          'Causal Parity denies that DNA alone carries “design information,” collapsing the rigid innate vs. acquired split.',
        explanationHi:
          '[A] और [R] दोनों Griffiths और Stotz (2000) के विचार को ठीक-ठीक रखते हैं, और Causal Parity Thesis ([R]) ही सीधे इस बात का आधार बनता है कि "innate बनाम acquired" का कठोर विभाजन ([A]) टिक नहीं सकता। इसलिए चौथा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Parity Denial Trap',
            whyTempting: 'Students who think “genes obviously come first” hesitate to endorse causal symmetry.',
            refutation: 'Causal parity is the flagship philosophical principle of DST in Griffiths & Stotz (2000).'
          },
          1: {
            trapName: 'Nativist Split Preservation',
            whyTempting: 'Assumes DST keeps the innate/acquired split while simply adding environmental modifiers.',
            refutation: 'Griffiths & Stotz explicitly argue the traditional innate/acquired dichotomy is scientifically untenable and splinters under DST.'
          },
          2: {
            trapName: 'Explanatory Disconnect',
            whyTempting: 'Both claims are true, tempting cautious test-takers to decouple them.',
            refutation: 'It is precisely because genes and non-genetic factors share causal parity in constructing phenotypes ([R]) that traits cannot be partitioned into “genetically innate” vs. “acquired” ([A]).'
          }
        }
      },
      {
        id: 'dse57_mcq_09',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Biology of Cognition & Extended Inheritance',
        sourceAnchor: 'Griffiths & Stotz (2000), Synthese 122, 29–51',
        stem: 'Evaluate the following claims according to Griffiths and Stotz (2000):\nI. Natural selection operates on whole life-cycle developmental systems, not solely on naked DNA sequences.\nII. Reliable cross-generational recurrence of a cognitive trait proves that the trait is encoded in a genetic program buffered against environmental input.\nIII. Cultural scaffolding, ecological niches, and maternal/cellular environments can serve as reliably inherited developmental resources.\nIV. Causal Parity means that every genetic and environmental factor has an identical quantitative effect size on behavior.',
        stemHi: 'Griffiths और Stotz (2000) के अनुसार इन कथनों का मूल्यांकन कीजिए:\nI. Natural selection केवल अकेले DNA पर नहीं, बल्कि पूरे life-cycle developmental systems पर काम करता है।\nII. किसी cognitive गुण का पीढ़ी-दर-पीढ़ी विश्वसनीय रूप से दिखना साबित करता है कि वह पर्यावरणीय प्रभाव से मुक्त किसी genetic program में लिखा है।\nIII. सांस्कृतिक सहारा (scaffolding), पारिस्थितिक माहौल और मातृ/कोशिकीय वातावरण भी विश्वसनीय रूप से विरासत में मिलने वाले विकास संसाधन हो सकते हैं।\nIV. Causal Parity का मतलब है कि हर genetic और पर्यावरणीय कारण का व्यवहार पर संख्यात्मक असर बिल्कुल बराबर होता है।',
        options: [
          'I and III only',
          'I, II, and III only',
          'II and IV only',
          'I, III, and IV only'
        ],
        optionsHi: [
          'केवल I और III',
          'केवल I, II, और III',
          'केवल II और IV',
          'केवल I, III, और IV',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements I and III are central tenets of Griffiths & Stotz (2000). Statement II commits the preformationist fallacy they refute, and Statement IV misconstrues Causal Parity as equal quantitative effect size rather than conceptual causal symmetry.',
        teachingTakeaway:
          'DST pairs extended inheritance (I, III) with a conceptual (not numerical-equality) Causal Parity thesis.',
        explanationHi:
          'कथन I और III DST की मुख्य बातें हैं (extended inheritance और पूरे जीवन-चक्र पर चयन)। कथन II preformationism की भूल करता है और कथन IV Causal Parity को गलत ढंग से बराबर संख्यात्मक असर समझ बैठता है, इसलिए पहला विकल्प सही है।',
        distractorAnalysis: {
          1: {
            trapName: 'Genetic Program Slip',
            whyTempting: 'Statement II sounds like standard textbook evolutionary psychology.',
            refutation: 'Griffiths & Stotz argue the exact opposite: reliable recurrence only requires reliable recurrence of the developmental matrix, not a genetic program.'
          },
          2: {
            trapName: 'Double Misconception Trap',
            whyTempting: 'Picks the two plausible-sounding critiques of DST.',
            refutation: 'Both II and IV are explicitly rejected by Griffiths & Stotz.'
          },
          3: {
            trapName: 'Quantitative Parity Misreading',
            whyTempting: '“Parity” literally sounds like “equal numerical weight.”',
            refutation: 'DST explicitly clarifies that Causal Parity is a conceptual thesis denying genes a special informational privilege—not an absurd claim that every variable has equal statistical variance.'
          }
        }
      },
      {
        id: 'dse57_mcq_10',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Underdetermination of Genetic Preformation by Adaptive Recurrence',
        sourceAnchor: 'Griffiths & Stotz (2000), Synthese 122, 29–51',
        stem: 'Evolutionary nativists often argue: (RecurrentAdaptiveTrait(T) ∧ SpeciesUniversal(T)) → GeneticallyEncodedModule(T). In Griffiths and Stotz’s (2000) DST framework, let StableMatrix(G, C, O, E) denote reliable recurrence across Genetic, Cellular, Organismal, and Environmental resources. Which formal counter-model best diagnoses the nativist fallacy?',
        stemHi: 'Evolutionary nativists अक्सर तर्क देते हैं: (RecurrentAdaptiveTrait(T) ∧ SpeciesUniversal(T)) → GeneticallyEncodedModule(T)। Griffiths और Stotz (2000) के DST ढाँचे में, मान लीजिए StableMatrix(G, C, O, E) का अर्थ है Genetic, Cellular, Organismal और Environmental संसाधनों का स्थिर दोहराव। कौन-सा तार्किक counter-model इस nativist भूल को सबसे सही पकड़ता है?',
        options: [
          'StableMatrix(G, C, O, E) → ¬RecurrentAdaptiveTrait(T), proving adaptive traits cannot stabilize reliably across generations.',
          'RecurrentAdaptiveTrait(T) ∧ SpeciesUniversal(T) is reliably entailed by StableMatrix(G, C, O, E) even when ¬GeneticallyEncodedModule(T), rendering the nativist inference invalid.',
          'GeneticallyEncodedModule(T) ↔ (¬C ∧ ¬O ∧ ¬E), showing modules exist without cells or organisms.',
          'CausalParity → (G = ∅), demonstrating that DNA plays no causal role in cognitive development.'
        ],
        optionsHi: [
          'StableMatrix(G, C, O, E) → ¬RecurrentAdaptiveTrait(T), यानी adaptive गुण पीढ़ियों तक स्थिर नहीं रह सकते।',
          'StableMatrix(G, C, O, E) के कारण RecurrentAdaptiveTrait(T) ∧ SpeciesUniversal(T) तब भी विश्वसनीय रूप से बनता है जब ¬GeneticallyEncodedModule(T) हो, जिससे nativist निष्कर्ष अवैध हो जाता है।',
          'GeneticallyEncodedModule(T) ↔ (¬C ∧ ¬O ∧ ¬E), यानी modules बिना कोशिकाओं और शरीर के मौजूद रहते हैं।',
          'CausalParity → (G = ∅), जो दिखाता है कि संज्ञानात्मक विकास में DNA की कोई भूमिका नहीं होती।',
        ],
        correctIndex: 1,
        correctExplanation:
          'DST provides an explicit counter-model where a species-universal adaptive trait recurs reliably via StableMatrix(G, C, O, E) without any pre-formed genetic module (¬GeneticallyEncodedModule(T)), falsifying the nativist implication.',
        teachingTakeaway:
          'Reliable phylogenetic recurrence is explained by a stable developmental matrix, making the leap to genetically encoded modules a non sequitur.',
        explanationHi:
          'DST एक साफ counter-model देता है: अगर पूरा developmental matrix (`G, C, O, E`) पीढ़ी-दर-पीढ़ी स्थिर रहे, तो कोई प्रजाति-व्यापी adaptive गुण बिना किसी पहले से बने genetic module (`¬GeneticallyEncodedModule`) के भी बार-बार बन सकता है। इसलिए दूसरा विकल्प बिल्कुल सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Anti-Adaptationist Distortion',
            whyTempting: 'Links DST to a skeptical stance on evolutionary adaptations.',
            refutation: 'Griffiths & Stotz accept recurrent adaptive traits; they dispute the inference from adaptation to genetic preformation.'
          },
          2: {
            trapName: 'Strawman Nativism Formula',
            whyTempting: 'Exaggerates genetic determinism into absurdity.',
            refutation: 'No nativist claims modules develop without cells or organisms; DST targets the informational asymmetry claim, not a denial of metabolism.'
          },
          3: {
            trapName: 'Blank-Slate Empiricist Trap',
            whyTempting: 'Critics falsely accuse DST of erasing genetics.',
            refutation: 'DST treats G (genes) as one essential interdependent resource inside StableMatrix(G, C, O, E), never as empty (∅).'
          }
        }
      },
      {
        id: 'dse57_mcq_11',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Reframing Modularity Around Functional Specialization',
        sourceAnchor: 'Barrett & Kurzban (2006 [2000 in DU PDF]), Psychological Review 113, 628–647',
        stem: 'How do H. Clark Barrett and Robert Kurzban (2006; listed as 2000 in the DU syllabus PDF) reframe the definition of a cognitive module so as to defend Massive Modularity against Fodorian and developmentalist critiques?',
        stemHi: 'H. Clark Barrett और Robert Kurzban (2006; DU सिलेबस PDF में 2000 लिखा है) Fodorian और developmentalist आलोचनाओं से Massive Modularity को बचाने के लिए cognitive module की परिभाषा कैसे बदलते हैं?',
        options: [
          'They insist every module must satisfy all nine Fodorian criteria, including complete neural localization and reflex-like speed.',
          'They reject computational processing entirely and equate modules with conscious cultural traditions.',
          'They define modules primarily by evolved functional specialization—possessing proprietary input criteria and specialized processing procedures—while dropping rigid isolation and localization requirements.',
          'They restrict modularity strictly to retinal photoreceptors and spinal reflexes.'
        ],
        optionsHi: [
          'वे जोर देते हैं कि हर module में Fodor के सभी नौ लक्षण होने चाहिए, जिनमें पूर्ण neural localization और reflex जैसी तेज़ी शामिल है।',
          'वे computational processing को पूरी तरह खारिज कर देते हैं और modules को सचेत सांस्कृतिक परंपराओं के बराबर मान लेते हैं।',
          'वे modules को मुख्य रूप से विकसित **functional specialization** — अपने proprietary input criteria और विशेषीकृत processing तरीकों — से परिभाषित करते हैं, और कठोर अलगाव व स्थानिक सीमा की शर्तें हटा देते हैं।',
          'वे modularity को केवल आँख के photoreceptors और spinal reflexes तक सीमित कर देते हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Barrett & Kurzban argue that critics attack a Fodorian strawman when demanding total isolation or fixed cortical blobs; evolutionary modularity rests on functional specialization, proprietary input criteria, and selective communication interfaces.',
        teachingTakeaway:
          'Barrett & Kurzban shift the criterion from Fodorian encapsulation/localization to evolutionary functional specialization.',
        explanationHi:
          'Barrett और Kurzban कहते हैं कि पूर्ण अलगाव या दिमाग़ में एक तय जगह की माँग करना Fodorian strawman पर हमला करना है; evolutionary modularity का असली आधार **functional specialization**, proprietary input criteria और चुनिंदा संवाद है। इसलिए तीसरा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Fodorian Conflation Trap',
            whyTempting: 'Assumes all defenders of modularity defend Fodor’s exact 1985 checklist.',
            refutation: 'Barrett & Kurzban explicitly reject Fodor’s nine-item checklist as non-essential for evolutionary cognitive modules.'
          },
          1: {
            trapName: 'Sociological Reduction Trap',
            whyTempting: 'Mentions non-biological flexibility.',
            refutation: 'Barrett & Kurzban are evolutionary cognitive psychologists committed to computational information-processing mechanisms.'
          },
          3: {
            trapName: 'Ultra-Peripheral Retreat',
            whyTempting: 'Concedes ground to Prinz’s critique.',
            refutation: 'Massive modularity expands modularity *into* central cognition, the exact opposite of retreating to spinal reflexes.'
          }
        }
      },
      {
        id: 'dse57_mcq_12',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Narrow-Scope vs. Wide-Scope Encapsulation',
        sourceAnchor: 'Carruthers (2006), Contemporary Debates in Cognitive Science, pp. 3–21',
        stem: 'In Peter Carruthers’s (2006) defense of Massive Modularity, why does he distinguish “wide-scope encapsulation” from “narrow-scope encapsulation”?',
        stemHi: 'Peter Carruthers (2006) Massive Modularity के बचाव में "wide-scope encapsulation" और "narrow-scope encapsulation" के बीच फर्क क्यों करते हैं?',
        options: [
          'To prove that central reasoning modules cannot read any stored memories or beliefs whatsoever.',
          'To show that wide-scope encapsulation governs central reasoning while narrow-scope encapsulation governs peripheral vision.',
          'To argue that encapsulation is purely an illusion produced by cortical lesions.',
          'To allow central modules to access circumscribed, task-relevant databases via frugal heuristics (narrow-scope) without needing to be isolated from all stored beliefs (wide-scope).'
        ],
        optionsHi: [
          'यह साबित करने के लिए कि central reasoning modules कोई भी जमा यादें या विश्वास बिल्कुल नहीं पढ़ सकते।',
          'यह दिखाने के लिए कि central reasoning में wide-scope और बाहरी दृष्टि में narrow-scope encapsulation चलता है।',
          'यह तर्क देने के लिए कि encapsulation केवल मस्तिष्क की चोट से पैदा होने वाला भ्रम है।',
          'ताकि central modules सभी विश्वासों से पूरी तरह कटे बिना (wide-scope), किफायती heuristics के ज़रिए केवल सीमित और काम से जुड़े डेटाबेस तक पहुँच सकें (narrow-scope)।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Carruthers concedes that central cognition lacks wide-scope encapsulation (total blindness to stored beliefs), yet argues it MUST possess narrow-scope encapsulation (consulting only restricted, task-relevant information) to remain computationally tractable.',
        teachingTakeaway:
          'Central modules are not sealed off from all beliefs (wide-scope); they access only a frugal, relevant subset (narrow-scope).',
        explanationHi:
          'Carruthers मानते हैं कि central सोच में wide-scope encapsulation (हर विश्वास से पूरी तरह कटना) नहीं होता, लेकिन real-time गणना को संभव रखने के लिए **narrow-scope encapsulation** (सिर्फ़ ज़रूरी, सीमित जानकारी तक पहुँच) अनिवार्य है। इसलिए चौथा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Wide-Scope Misreading',
            whyTempting: 'Zero access to stored beliefs is the textbook definition of encapsulation.',
            refutation: 'That is precisely *wide-scope* encapsulation, which Carruthers rejects for central modules in favor of *narrow-scope* encapsulation.'
          },
          1: {
            trapName: 'Scope-Inversion Trap',
            whyTempting: 'Swaps the two technical terms cleanly.',
            refutation: 'Peripheral input systems approximate wide-scope encapsulation (ignoring central beliefs), whereas central modules exhibit narrow-scope encapsulation.'
          },
          2: {
            trapName: 'Anti-Modular Skepticism',
            whyTempting: 'Sounds like a critical neuroscience claim.',
            refutation: 'Carruthers uses narrow-scope encapsulation constructively to *defend* massive modularity, not dismiss encapsulation.'
          }
        }
      },
      {
        id: 'dse57_mcq_13',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Combinatorial Explosion and Tractability',
        sourceAnchor: 'Carruthers (2006), Contemporary Debates in Cognitive Science, pp. 3–21',
        stem: 'Evaluate Assertion [A] and Reason [R] from Carruthers (2006):\n[A] Central cognition itself must consist predominantly of functionally specialized, frugally bounded modules rather than a single holistic Quinean processor.\n[R] For a finitary cognitive agent acting in real time, evaluating relevance and consistency across an unrestricted belief database triggers combinatorial explosion and computational intractability.',
        stemHi: 'Carruthers (2006) के आधार पर Assertion [A] और Reason [R] का मूल्यांकन कीजिए:\n[A] Central cognition खुद मुख्यतः एक समग्र Quinean processor के बजाय कार्य-विशिष्ट, सीमित दायरे वाले modules से बना होना चाहिए।\n[R] वास्तविक समय में काम करने वाले सीमित क्षमता के जीव के लिए असीमित belief database में प्रासंगिकता और संगति जाँचना combinatorial explosion और computational intractability पैदा कर देता है।',
        options: [
          'Both [A] and [R] are true, and [R] IS the correct explanation of [A].',
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          '[A] is true, but [R] is false.',
          '[A] is false, but [R] is true.'
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है।',
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की सही व्याख्या नहीं है।',
          '[A] सही है, लेकिन [R] गलत है।',
          '[A] गलत है, लेकिन [R] सही है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Carruthers’s flagship computational argument derives Massive Modularity ([A]) directly from the combinatorial intractability of unencapsulated Quinean central search ([R]).',
        teachingTakeaway:
          'Fodor’s holistic Quinean central system fails real-time tractability, turning Fodor’s own premise into an argument for Massive Modularity.',
        explanationHi:
          'Carruthers का सबसे बड़ा computational तर्क यही है कि Fodor का असीमित Quinean central सिस्टम वास्तविक समय में intractable हो जाएगा ([R]), और यही सीधे central cognition की Massive Modularity ([A]) को सिद्ध करता है। इसलिए पहला विकल्प सही है।',
        distractorAnalysis: {
          1: {
            trapName: 'Argumentative Decoupling Trap',
            whyTempting: 'Students may remember Carruthers also gives evolutionary arguments and think tractability is unrelated.',
            refutation: 'Computational tractability ([R]) is explicitly one of Carruthers’s primary philosophical arguments for Massive Modularity ([A]).'
          },
          2: {
            trapName: 'Tractability Denial',
            whyTempting: 'Assumes modern computers or parallel brains effortlessly search whole databases.',
            refutation: 'Checking consistency across N propositions grows exponentially (2^N), which remains intractable even for fast parallel hardware.'
          },
          3: {
            trapName: 'Fodorian Conclusion Swap',
            whyTempting: 'Fodor accepts [R]’s premise about difficulty yet denies [A].',
            refutation: 'In Carruthers (2006), [A] is the exact thesis defended throughout the chapter.'
          }
        }
      },
      {
        id: 'dse57_mcq_14',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Multi-Statement',
        topic: 'Hierarchical Modules & Cross-Domain Flexibility',
        sourceAnchor: 'Barrett & Kurzban (2006 [2000 in DU PDF]); Carruthers (2006)',
        stem: 'Which statements accurately characterize how Massive Modularity accounts for hierarchical organization and flexible central thought?\nI. Modules can be hierarchically nested, with higher-level integrative modules consuming outputs from lower-level specialized subsystems.\nII. Massive modularity prohibits all communication between distinct modules (“hermetic bulkhead isolation”).\nIII. Natural language and shared broadcast workspaces help bind outputs from disparate modules to support cross-domain reasoning.\nIV. Distinct adaptive tasks (such as cheater detection, spatial navigation, and mate selection) often require incompatible computational rules best served by specialized algorithms.',
        stemHi: 'Massive Modularity किस तरह पदानुक्रमित व्यवस्था (hierarchical organization) और लचीली central सोच को समझाती है? इनमें से कौन-से कथन सही हैं?\nI. Modules पदानुक्रम में जुड़े हो सकते हैं, जहाँ उच्च स्तर के integrative modules निचले विशेषीकृत subsystems के outputs लेते हैं।\nII. Massive modularity अलग-अलग modules के बीच किसी भी तरह के संवाद पर पूरी रोक लगाती है ("hermetic bulkhead isolation")।\nIII. प्राकृतिक भाषा और साझा broadcast workspaces अलग-अलग modules के परिणामों को जोड़कर cross-domain तर्क को संभव बनाते हैं।\nIV. अलग-अलग adaptive कार्यों (जैसे cheater detection, दिशा-निर्धारण, साथी का चुनाव) के लिए अक्सर परस्पर विरोधी computational नियम चाहिए, जिन्हें विशेषीकृत algorithms बेहतर संभालते हैं।',
        options: [
          'I and II only',
          'I, III, and IV only',
          'II, III, and IV only',
          'I, II, III, and IV'
        ],
        optionsHi: [
          'केवल I और II',
          'केवल I, III, और IV',
          'केवल II, III, और IV',
          'I, II, III, और IV सभी',
        ],
        correctIndex: 1,
        correctExplanation:
          'Statements I, III, and IV accurately express Barrett & Kurzban (2006) and Carruthers (2006). Statement II is false: massive modularists explicitly allow selective inter-modular communication across structured interfaces.',
        teachingTakeaway:
          'Hierarchical nesting, selective interfaces, and language-mediated integration reconcile massive modularity with human cognitive flexibility.',
        explanationHi:
          'Barrett & Kurzban (2006) और Carruthers (2006) कथन I (hierarchical nesting), III (प्राकृतिक भाषा और shared workspace द्वारा जोड़ना) और IV (अलग adaptive कार्यों के लिए अलग algorithms) का समर्थन करते हैं। कथन II गलत है क्योंकि massive modularists चुनिंदा inter-modular संवाद को साफ स्वीकार करते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Swiss-Army-Knife Isolation Caricature',
            whyTempting: '“Bulkheads” is a term used in Barrett & Kurzban, tempting students to think Statement II is true.',
            refutation: 'Barrett & Kurzban discuss bulkheads/interfaces to explain *selective* and *regulated* communication—not total prohibition of all inter-modular signaling.'
          },
          2: {
            trapName: 'Hierarchy Omission + Isolation Error',
            whyTempting: 'Includes evolutionary specialization (IV) and language (III).',
            refutation: 'Mistakenly accepts II while dropping I (explicitly named in Unit 3’s syllabus topic).'
          },
          3: {
            trapName: 'All-True Indiscriminate Selection',
            whyTempting: 'Sounds uniformly aligned with Unit 3.',
            refutation: 'Statement II contradicts Statement I and Statement III: hierarchical consumers and language workspaces require inter-modular communication.'
          }
        }
      },
      {
        id: 'dse57_mcq_15',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Formalizing Proper vs. Actual Domains & Tractability',
        sourceAnchor: 'Barrett & Kurzban (2006 [2000 in DU PDF]); Carruthers (2006)',
        stem: 'In massive modularity, let InputCrit(M, x) mean “stimulus x satisfies module M’s proprietary input criteria,” ProperDom(M) be the evolutionary domain M was selected to process, and Tractable(S) mean “S completes within real-time biological bounds.” Which formal pair correctly captures Barrett & Kurzban’s domain model alongside Carruthers’s tractability constraint?',
        stemHi: 'Massive modularity में, मान लीजिए InputCrit(M, x) का अर्थ है "उद्दीपक x module M के proprietary input criteria पूरे करता है", ProperDom(M) वह evolutionary क्षेत्र है जिसके लिए M बना, और Tractable(S) का अर्थ है "S वास्तविक जैविक समय में काम पूरा करता है"। Barrett & Kurzban के domain मॉडल और Carruthers की tractability शर्त को कौन-सा जोड़ा सही दर्शाता है?',
        options: [
          '(InputCrit(M, x) → x ∈ ProperDom(M)) ∧ (UnboundedSearch(S) → Tractable(S))',
          '(∀x Process(M, x)) ∧ (WideEncapsulated(M) ↔ Tractable(M))',
          '(x ∈ ActualDom(M) ↔ InputCrit(M, x)) ∧ (Tractable(Central) → NarrowEncapsulated(Central))',
          '(ProperDom(M) = ActualDom(M)) ∧ (Quinean(Central) → Modular(Central))'
        ],
        optionsHi: [
          '(InputCrit(M, x) → x ∈ ProperDom(M)) ∧ (UnboundedSearch(S) → Tractable(S)) (गलत शर्त)',
          '(∀x Process(M, x)) ∧ (WideEncapsulated(M) ↔ Tractable(M)) (गलत दायरा)',
          '(x ∈ ActualDom(M) ↔ InputCrit(M, x)) ∧ (Tractable(Central) → NarrowEncapsulated(Central)) (सटीक जोड़ा)',
          '(ProperDom(M) = ActualDom(M)) ∧ (Quinean(Central) → Modular(Central)) (विपरीत मेल)',
        ],
        correctIndex: 2,
        correctExplanation:
          'A module’s *actual domain* consists of whatever triggers its proprietary input criteria (which can diverge from its evolutionary *proper domain*, e.g., cartoon faces triggering face-recognition cues), and real-time tractability of central cognition requires narrow-scope encapsulation.',
        teachingTakeaway:
          'Actual domain = everything satisfying input criteria (proper domain + evolutionary mismatches); central tractability requires narrow-scope encapsulation.',
        explanationHi:
          'किसी module का *actual domain* हर वह चीज़ है जो उसके input criteria पूरे करती है (जैसे कार्टून चेहरा भी face cues को ट्रिगर कर दे, भले वह proper domain न हो), और central सिस्टम को tractable होने के लिए narrow-scope encapsulated होना ज़रूरी है। इसलिए तीसरा विकल्प बिल्कुल सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Actual/Proper Domain Collapse + Tractability Inversion',
            whyTempting: 'Looks intuitively right that input cues belong to the proper domain.',
            refutation: 'Mismatches (e.g., masks or photographs) satisfy InputCrit(M, x) without belonging to ProperDom(M), and UnboundedSearch is *intractable*.'
          },
          1: {
            trapName: 'Domain-General + Wide-Scope Trap',
            whyTempting: 'Links tractability to wide-scope encapsulation.',
            refutation: 'Modules do NOT process ∀x (they have proprietary input criteria), and central modules use narrow-scope, not wide-scope, encapsulation.'
          },
          3: {
            trapName: 'Quinean Modularity Contradiction',
            whyTempting: 'Pairs domain equality with a positive conditional for modularity.',
            refutation: 'Actual domain routinely exceeds proper domain, and Quinean holism is the *non-modular* rival to massive modularity.'
          }
        }
      },
      {
        id: 'dse57_mcq_16',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Core Tenets of Neuroconstructivism',
        sourceAnchor: 'Sirois et al. (2008), BBS 31(3), 321–331',
        stem: 'What is the central thesis of Neuroconstructivism as articulated by Sylvain Sirois and colleagues (2008)?',
        stemHi: 'Sylvain Sirois और उनके साथियों (2008) द्वारा प्रस्तुत **Neuroconstructivism** का केंद्रीय सिद्धांत क्या है?',
        options: [
          'Cognitive modules are fully pre-formed in fetal DNA and unfold passively on a fixed maturational timetable.',
          'The human brain begins as an unconstrained, blank neural slate with zero biological biases or architectural constraints.',
          'All cognitive differences reduce strictly to single-gene mutations without environmental interaction.',
          'Cognitive development is the progressive, experience-dependent construction of partial mental representations shaped by multi-level biological, bodily, and social constraints.'
        ],
        optionsHi: [
          'Cognitive modules भ्रूण के DNA में पहले से पूरी तरह बने होते हैं और एक तय समय-सारणी से अपने आप खुलते हैं।',
          'इंसान का दिमाग़ बिना किसी जैविक झुकाव या संरचनात्मक सीमा के एक पूरी तरह खाली स्लेट की तरह शुरू होता है।',
          'सभी संज्ञानात्मक अंतर बिना पर्यावरणीय संपर्क के केवल एक-एक gene के mutation तक सीमित होते हैं।',
          'संज्ञानात्मक विकास बहु-स्तरीय जैविक, शारीरिक और सामाजिक सीमाओं के भीतर अनुभव पर आधारित आंशिक मानसिक representations के क्रमिक निर्माण की प्रक्रिया है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Sirois et al. (2008) define neuroconstructivism as experience-dependent construction of partial, progressively specialized representations under nested constraints from genes, cells, brain networks, body, and environment.',
        teachingTakeaway:
          'Neuroconstructivism steers a middle course between genetic preformationism and blank-slate empiricism.',
        explanationHi:
          'Sirois et al. (2008) neuroconstructivism को न तो genetic preformationism मानते हैं और न खाली स्लेट — बल्कि इसे genes, कोशिकाओं, दिमाग़ी networks, शरीर और पर्यावरण की सीमाओं में अनुभव के साथ धीरे-धीरे बनते representations के रूप में परिभाषित करते हैं। इसलिए चौथा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Predetermined Maturation Trap',
            whyTempting: 'Recognizes biological structure in development.',
            refutation: 'Sirois et al. explicitly contrast neuroconstructivism against predetermined maturational unfolding of pre-wired modules.'
          },
          1: {
            trapName: 'Tabula Rasa Caricature',
            whyTempting: 'Anti-nativist theories are often falsely caricatured as denying all innate constraints.',
            refutation: 'Neuroconstructivism emphasizes strong low-level biological, cellular, and temporal (chronotopic) constraints.'
          },
          2: {
            trapName: 'Genetic Reductionist Trap',
            whyTempting: 'Unit 4’s title mentions “The Role of Genetics in Sculpting the Mind.”',
            refutation: 'Neuroconstructivism champions probabilistic epigenesis (bidirectional feedback), rejecting one-way single-gene determinism.'
          }
        }
      },
      {
        id: 'dse57_mcq_17',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Encellment, Embrainment, Embodiment, and Interactive Specialization',
        sourceAnchor: 'Sirois et al. (2008), BBS 31(3), 321–331',
        stem: 'In Sirois et al.’s (2008) neuroconstructivist framework, what does the constraint of “embrainment” specifically signify?',
        stemHi: 'Sirois et al. (2008) के neuroconstructivist ढाँचे में **"embrainment"** की सीमा (constraint) का विशेष रूप से क्या अर्थ है?',
        options: [
          'That individual brain regions do not develop in isolation; they co-develop functional specialization through reciprocal connectivity, competition, and cooperation with other brain regions.',
          'That the mind can be uploaded into disembodied silicon hardware without losing developmental dynamics.',
          'That genes alone determine the exact synaptic wiring of each cortical column prior to birth.',
          'That human cognition is exclusively shaped by caregiver speech and cultural tools.'
        ],
        optionsHi: [
          'दिमाग़ के अलग-अलग हिस्से अकेले विकसित नहीं होते; वे अन्य मस्तिष्क क्षेत्रों के साथ दो-तरफ़ा जुड़ाव, प्रतिस्पर्धा और सहयोग के ज़रिए अपनी विशेष भूमिका मिलकर बनाते हैं।',
          'विकास की गतिशीलता खोए बिना मन को शरीर से अलग सिलिकॉन हार्डवेयर में अपलोड किया जा सकता है।',
          'जन्म से पहले ही केवल genes हर cortical column की सटीक synaptic wiring तय कर देते हैं।',
          'मानव संज्ञान पूरी तरह केवल देखभाल करने वालों की बोली और सांस्कृतिक औज़ारों से आकार लेता है।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Embrainment captures the brain-network level of constraint: cortical regions acquire specialized functions interactively through two-way connectivity and competition with other brain regions (interactive specialization).',
        teachingTakeaway:
          'Encellment = local cellular neighbors; Embrainment = whole-brain inter-regional co-development; Embodiment = brain-in-body; Ensocialment = social environment.',
        explanationHi:
          'Embrainment पूरे मस्तिष्क नेटवर्क के स्तर की सीमा है: इसमें cortical क्षेत्र एक-दूसरे से जुड़े रहकर आपसी सहयोग और प्रतिस्पर्धा के ज़रिए विशेषीकृत होते हैं (interactive specialization)। Encellment कोशिकीय स्तर है और embodiment शारीरिक स्तर, इसलिए पहला विकल्प सही है।',
        distractorAnalysis: {
          1: {
            trapName: 'Computational Functionalism Diversion',
            whyTempting: '“Embrainment” sounds vaguely like placing a mind into a brain.',
            refutation: 'In Sirois et al. (2008), embrainment sits between encellment and embodiment to highlight *inter-regional cortical co-development*.'
          },
          2: {
            trapName: 'Pre-specified Intrinsic Specification',
            whyTempting: 'Focuses on cortical columns inside the brain.',
            refutation: 'Embrainment rejects isolated intrinsic specification in favor of interactive specialization across regions.'
          },
          3: {
            trapName: 'Ensocialment Substitution',
            whyTempting: 'Correctly names another of Sirois et al.’s constraints.',
            refutation: 'Caregiver and cultural shaping corresponds to *ensocialment*, whereas *embrainment* refers to inter-regional neural network co-development.'
          }
        }
      },
      {
        id: 'dse57_mcq_18',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Critique of the Gene Counting Argument',
        sourceAnchor: 'Plaisance, Reydon, & Elgin (2012), Philosophical Psychology 25(6), 873–892',
        stem: 'Consider Assertion [A] and Reason [R] from Plaisance, Reydon, and Elgin (2012):\n[A] The “gene counting argument”—which claims humans have too few genes (~20,000–25,000) to encode hundreds of cognitive modules—fails to refute Massive Modularity.\n[R] The argument conflates molecular gene counts with evolutionary gene concepts and falsely presupposes a simple one-to-one mapping from genes to phenotypic modules, ignoring pleiotropy, alternative splicing, and combinatorial gene regulatory networks.',
        stemHi: 'Plaisance, Reydon और Elgin (2012) के आधार पर Assertion [A] और Reason [R] पर विचार कीजिए:\n[A] "Gene counting argument" — जो दावा करता है कि सैकड़ों cognitive modules बनाने के लिए इंसान के ~20,000–25,000 genes बहुत कम हैं — Massive Modularity को गलत साबित करने में विफल रहता है।\n[R] यह तर्क molecular gene counts को evolutionary gene concepts के साथ उलझा देता है और pleiotropy, alternative splicing तथा combinatorial gene regulatory networks की अनदेखी करके एक सरल one-to-one mapping मान लेता है।',
        options: [
          'Both [A] and [R] are true, and [R] is NOT the correct explanation of [A].',
          'Both [A] and [R] are true, and [R] IS the correct explanation of [A].',
          '[A] is false, but [R] is true.',
          '[A] is true, but [R] is false.'
        ],
        optionsHi: [
          '[A] और [R] दोनों सही हैं, लेकिन [R], [A] की सही व्याख्या नहीं है।',
          '[A] और [R] दोनों सही हैं, और [R], [A] की सही व्याख्या है।',
          '[A] गलत है, लेकिन [R] सही है।',
          '[A] सही है, लेकिन [R] गलत है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Plaisance, Reydon, & Elgin (2012) show precisely that the gene shortage argument fails ([A]) because it relies on conflated gene concepts and an outdated 1-to-1 genotype–phenotype assumption rather than combinatorial GRNs and pleiotropy ([R]).',
        teachingTakeaway:
          'Gene count arithmetic fails because genotype–phenotype mapping is combinatorial and many-to-many.',
        explanationHi:
          '[A] और [R] दोनों पूरी तरह सही हैं और [R] ठीक वजह बताता है कि gene shortage तर्क क्यों फेल होता है: जैविक genotype–phenotype संबंध एक-से-एक नहीं बल्कि combinatorial और many-to-many होता है। इसलिए दूसरा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Explanatory Separation Error',
            whyTempting: 'Caution about strong Assertion–Reason links.',
            refutation: '[R] states the exact twin diagnosis—gene-concept confusion plus non-linear G–P mapping—offered in the title and body of Plaisance et al. (2012).'
          },
          2: {
            trapName: 'Anti-Modularist Orthodoxy Trap',
            whyTempting: 'The gene-counting argument is widely repeated as an easy knock-down against evolutionary psychology.',
            refutation: 'Plaisance et al. (2012) are dedicated specifically to proving why that popular objection fails.'
          },
          3: {
            trapName: 'One-Gene–One-Trait Presumption',
            whyTempting: 'Assumes the argument fails for empirical psychological reasons rather than genetics.',
            refutation: '[R] accurately summarizes the core philosophy-of-biology critique in Plaisance, Reydon, & Elgin (2012).'
          }
        }
      },
      {
        id: 'dse57_mcq_19',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Scope & Implications of Plaisance, Reydon, & Elgin (2012)',
        sourceAnchor: 'Plaisance, Reydon, & Elgin (2012), Philosophical Psychology 25(6), 873–892',
        stem: 'Which of the following conclusions follow from Plaisance, Reydon, and Elgin’s (2012) analysis of gene concepts and genotype–phenotype relationships?\nI. Because the gene counting argument fails, Massive Modularity is proven to be genetically pre-wired and biologically true.\nII. Pleiotropy, polygeny, alternative splicing, and gene regulatory networks allow a modest number of protein-coding sequences to contribute to vast phenotypic differentiation.\nIII. Molecular genes (coding DNA sequences) and evolutionary/differential genes (heritable difference-makers) are non-identical concepts that cannot be equated in counting arguments.\nIV. Both proponents and critics of Massive Modularity must replace naive “genes-for-modules” talk with empirical accounts of developmental genotype–phenotype pathways.',
        stemHi: 'Gene concepts और genotype–phenotype संबंधों पर Plaisance, Reydon और Elgin (2012) के विश्लेषण से इनमें से कौन-से निष्कर्ष निकलते हैं?\nI. चूँकि gene counting argument फेल हो गया, इसलिए Massive Modularity जैविक रूप से सच और जन्मजात सिद्ध हो जाती है।\nII. Pleiotropy, polygeny, alternative splicing और gene regulatory networks कम संख्या में protein-coding sequences से भी भारी phenotypic विविधता पैदा करने देते हैं।\nIII. Molecular genes (coding DNA sequences) और evolutionary/differential genes (वंशानुगत अंतर पैदा करने वाले कारक) एक ही अवधारणा नहीं हैं और गिनती के तर्कों में इन्हें बराबर नहीं रखा जा सकता।\nIV. Massive Modularity के समर्थकों और आलोचकों दोनों को सरल "genes-for-modules" की बात छोड़कर वास्तविक developmental genotype–phenotype रास्तों का अनुभवात्मक अध्ययन करना होगा।',
        options: [
          'I and II only',
          'I, II, and III only',
          'II, III, and IV only',
          'III and IV only'
        ],
        optionsHi: [
          'केवल I और II',
          'केवल I, II, और III',
          'केवल II, III, और IV',
          'केवल III और IV',
        ],
        correctIndex: 2,
        correctExplanation:
          'Statements II, III, and IV capture Plaisance et al.’s exact nuanced stance. Statement I is a critical exam trap: refuting one bad anti-modularity argument does NOT prove massive modularity or naive genetic determinism true.',
        teachingTakeaway:
          'Clearing away the flawed gene-counting objection leaves Massive Modularity neither proven nor disproven—both sides must engage real developmental genomics.',
        explanationHi:
          'कथन II, III और IV Plaisance et al. का सटीक और संतुलित पक्ष रखते हैं। कथन I एक बड़ा exam trap है: किसी एक कमज़ोर anti-modularity तर्क का फेल होना Massive Modularity को सच साबित नहीं कर देता। इसलिए तीसरा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'False Vindication Trap',
            whyTempting: 'Students naturally assume that if an argument *against* X fails, X must be true.',
            refutation: 'That commits the fallacy of argument from refutation of one objection; Plaisance et al. explicitly deny that refuting gene counting establishes massive modularity.'
          },
          1: {
            trapName: 'Partial Insight + Vindication Error',
            whyTempting: 'Gets II and III right while slipping on I.',
            refutation: 'Statement I contradicts Statement IV and misrepresents Plaisance, Reydon, & Elgin’s neutral, philosophy-of-biology corrective.'
          },
          3: {
            trapName: 'Mechanism Omission',
            whyTempting: 'Both III and IV are true.',
            refutation: 'Omits Statement II, which explains *how* genotype–phenotype mapping breaks the 1-to-1 counting assumption.'
          }
        }
      },
      {
        id: 'dse57_mcq_20',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Formal-Logic',
        topic: 'Exposing the Hidden Premise in the Gene Counting Argument',
        sourceAnchor: 'Plaisance, Reydon, & Elgin (2012), Philosophical Psychology 25(6), 873–892',
        stem: 'Let |G| be the number of human protein-coding molecular genes (~20,000–25,000), |M| be the number of evolved cognitive modules posited by MMT, and OneToOne(G, M) represent an injective/dedicated genetic encoding premise. Which formal diagnosis explains why the Gene Counting Argument (|G| ≪ Threshold ∧ OneToOne(G, M) ⊢ ¬MMT) is unsound?',
        stemHi: 'मान लीजिए |G| मानव protein-coding molecular genes की संख्या (~20,000–25,000) है, |M| MMT द्वारा माने गए evolved cognitive modules की संख्या है, और OneToOne(G, M) एक-से-एक समर्पित genetic encoding की धारणा है। कौन-सा निदान बताता है कि Gene Counting Argument (|G| ≪ Threshold ∧ OneToOne(G, M) ⊢ ¬MMT) unsound क्यों है?',
        options: [
          '|G| is actually infinite in humans, making the first conjunct false.',
          'The argument is formally invalid even if both premises are true.',
          'MMT explicitly asserts that |M| = 1, so |G| always exceeds |M|.',
          'Although |G| is ~20,000–25,000, combinatorial GRNs, pleiotropy, and alternative splicing entail ¬OneToOne(G, M), falsifying the essential bridge premise.'
        ],
        optionsHi: [
          'इंसानों में |G| असल में अनंत है, जिससे पहला कथन गलत हो जाता है।',
          'दोनों premises सच होने पर भी यह तर्क तार्किक रूप से अमान्य (invalid) है।',
          'MMT साफ कहता है कि |M| = 1 है, इसलिए |G| हमेशा |M| से बड़ा होता है।',
          'भले ही |G| ~20,000–25,000 है, लेकिन combinatorial GRNs, pleiotropy और alternative splicing से ¬OneToOne(G, M) सिद्ध होता है, जिससे इसका अनिवार्य bridge premise गलत हो जाता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'The Gene Counting Argument is valid *only* if paired with a bridge premise like OneToOne(G, M) (each module requires a dedicated set of unshared molecular genes). Because biological G–P mapping is combinatorial and pleiotropic (¬OneToOne(G, M)), the argument is unsound.',
        teachingTakeaway:
          'The Gene Counting Argument fails by unsoundness: its hidden linear genotype–phenotype bridge premise is biologically false.',
        explanationHi:
          'Gene Counting Argument तभी आगे बढ़ पाता है जब हर module के लिए अलग अन-साझा genes की शर्त (`OneToOne(G, M)`) मान ली जाए। पर जीवविज्ञान में GRNs, pleiotropy और splicing इस bridge premise को ही गलत साबित कर देते हैं, इसलिए तर्क unsound है और चौथा विकल्प सही है।',
        distractorAnalysis: {
          0: {
            trapName: 'Empirical Count Denial',
            whyTempting: 'Tries to defeat the argument by denying the ~20,000–25,000 gene figure.',
            refutation: 'Plaisance et al. accept the post-Human-Genome-Project protein-coding count; they attack the *inference* drawn from it.'
          },
          1: {
            trapName: 'Validity vs. Soundness Confusion',
            whyTempting: 'Students often call every bad argument “invalid.”',
            refutation: 'With OneToOne(G, M) explicitly supplied as a premise, the deduction is formally valid—its flaw is *unsoundness* because ¬OneToOne(G, M).'
          },
          2: {
            trapName: 'MMT Cardinality Inversion',
            whyTempting: 'Suggests an arithmetic escape.',
            refutation: 'Massive Modularity posits hundreds or thousands of specialized cognitive mechanisms, never a single module (|M| = 1).'
          }
        }
      }
    ],
    matchingColumns: [
      {
        id: 'dse57_match_u1',
        unitNumber: 1,
        tier: 'Basic',
        title: 'Unit 1: Fodorian Properties vs. Developmental Modularization',
        instruction: 'Match each foundational concept from Unit 1 with its exact theoretical characterization.',
        instructionHi:
          'Unit 1 के हर बुनियादी concept को उसके सटीक सैद्धांतिक विवरण से मिलाइए।',
        columnAHeader: 'Concept / Author',
        columnBHeader: 'Theoretical Characterization',
        pairs: [
          {
            id: 'u1_p1',
            left: 'Informational Encapsulation (Fodor 1985)',
            right: 'Insulates input processing from top-down central beliefs (e.g., Müller-Lyer illusion)',
            rationale: 'Fodor identifies encapsulation as the core criterion separating peripheral modules from central cognition.',
            rationaleHi:
              'Fodor (1985) के अनुसार **informational encapsulation** ही वह मुख्य पैमाना है जो peripheral modules को central विश्वासों से अलग रखता है, जिसका सबसे प्रसिद्ध उदाहरण Müller-Lyer illusion है।',
          },
          {
            id: 'u1_p2',
            left: 'Isotropy & Quinean Holism (Fodor 1985)',
            right: 'Allows any belief in the web to confirm any hypothesis globally, blocking modular modeling',
            rationale: 'These two epistemic properties explain why central belief fixation obeys Fodor’s First Law.',
            rationaleHi:
              '**Isotropy** और **Quinean holism** मिलकर समझाते हैं कि central belief fixation क्यों किसी बंद सीमा में नहीं बँधता और Fodor’s First Law का कारण बनता है।',
          },
          {
            id: 'u1_p3',
            left: 'Transducers (Fodor 1985)',
            right: 'Non-inferential receptors converting physical stimuli into neural signals',
            rationale: 'Unlike input modules, transducers preserve physical covariation without performing computational inference.',
            rationaleHi:
              'Input modules के उलट **transducers** बिना कोई computational inference किए केवल भौतिक ऊर्जा को neural संकेतों में बदलते हैं।',
          },
          {
            id: 'u1_p4',
            left: 'Modularization (D’Souza & Karmiloff-Smith 2011)',
            right: 'Gradual ontogenetic specialization emerging from early domain-relevant biases',
            rationale: 'Inverts Fodorian nativism by treating modularity as an emergent developmental product rather than an innate given.',
            rationaleHi:
              'D’Souza और Karmiloff-Smith (2011) Fodor के जन्मजात modules के बजाय **modularization** को शुरुआती domain-relevant biases से धीरे-धीरे उभरने वाली विकास प्रक्रिया मानते हैं।',
          },
          {
            id: 'u1_p5',
            left: 'Critique of Residual Normality (Williams Syndrome)',
            right: 'Apparently “spared” abilities rely on atypical compensatory processes rather than intact innate modules',
            rationale: 'Early micro-level atypicalities cascade across interacting cortical systems during development.',
            rationaleHi:
              'Williams Syndrome पर **residual normality** की आलोचना दिखाती है कि ऊपर से "बची हुई" दिखने वाली क्षमताएँ भी असामान्य वैकल्पिक तरीकों से चलती हैं, न कि सुरक्षित जन्मजात modules से।',
          }
        ]
      },
      {
        id: 'dse57_match_u2',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Developmentalist Critiques & DST Mechanics',
        instruction: 'Match each Unit 2 thesis or empirical case with its philosophical role in Prinz (2006) and Griffiths & Stotz (2000).',
        instructionHi:
          'Unit 2 के हर सिद्धांत या अनुभवात्मक उदाहरण को Prinz (2006) और Griffiths & Stotz (2000) में उसकी दार्शनिक भूमिका से मिलाइए।',
        columnAHeader: 'Term / Case Study',
        columnBHeader: 'Argumentative Role',
        pairs: [
          {
            id: 'u2_p1',
            left: 'Phonemic Restoration & McGurk Effect (Prinz 2006)',
            right: 'Demonstrate contextual and cross-modal penetration contradicting strict encapsulation',
            rationale: 'Prinz uses these findings to show even speech and perception are not sealed off from top-down or cross-modal signals.',
            rationaleHi:
              'Prinz (2006) phonemic restoration और McGurk effect के ज़रिए दिखाते हैं कि भाषा और perception भी संदर्भ व दूसरी इंद्रियों से प्रभावित होते हैं, यानी कठोर encapsulation नहीं टिकता।',
          },
          {
            id: 'u2_p2',
            left: 'FFA Recruitment for “Greebles” (Prinz 2006)',
            right: 'Reinterprets apparent domain-specific modules as learned holistic perceptual expertise',
            rationale: 'Shows cortical specialization can track acquired computational strategies rather than innate content categories.',
            rationaleHi:
              'Greebles के लिए FFA की सक्रियता का इस्तेमाल करके Prinz बताते हैं कि cortical specialization जन्मजात विषय-सीमा नहीं बल्कि सीखी हुई holistic expertise को दर्शाती है।',
          },
          {
            id: 'u2_p3',
            left: 'Causal Parity Thesis (Griffiths & Stotz 2000)',
            right: 'Denies DNA an exclusive informational monopoly over phenotype construction',
            rationale: 'Places genetic, cellular, organismal, and environmental resources on a symmetric explanatory footing.',
            rationaleHi:
              'Griffiths और Stotz (2000) का **Causal Parity Thesis** DNA के एकाधिकार को नकारता है और genetic व non-genetic कारणों को बराबर की व्याख्यात्मक स्थिति देता है।',
          },
          {
            id: 'u2_p4',
            left: 'Extended Inheritance & Niche Construction',
            right: 'Explains species-typical recurrence via stable developmental matrices without genetic blueprints',
            rationale: 'Reliable cultural, ecological, and maternal scaffolding recur alongside DNA across life cycles.',
            rationaleHi:
              '**Extended inheritance** और **niche construction** समझाते हैं कि बिना genetic blueprint के भी स्थिर सांस्कृतिक, पर्यावरणीय और मातृ संसाधनों के साथ गुण पीढ़ी-दर-पीढ़ी कैसे दोहराए जाते हैं।',
          },
          {
            id: 'u2_p5',
            left: 'Epigenesis vs. Preformationism',
            right: 'Cognitive structure emerges recursively during ontogeny rather than sitting pre-encoded in the genome',
            rationale: 'Dissolves the traditional innate vs. acquired binary.',
            rationaleHi:
              '**Epigenesis** बनाम **preformationism** दिखाता है कि संज्ञानात्मक ढाँचा genome में पहले से रखा नहीं होता बल्कि विकास के दौरान उभरता है, जिससे innate/acquired का कठोर भेद टूटता है।',
          }
        ]
      },
      {
        id: 'dse57_match_u3',
        unitNumber: 3,
        tier: 'Intermediate',
        title: 'Unit 3: Architectures of Massive Modularity',
        instruction: 'Match each Massive Modularity construct with its precise explanatory function.',
        instructionHi:
          'Massive Modularity के हर concept को उसके सटीक व्याख्यात्मक कार्य से मिलाइए।',
        columnAHeader: 'Massive Modularity Construct',
        columnBHeader: 'Explanatory Function',
        pairs: [
          {
            id: 'u3_p1',
            left: 'Functional Specialization (Barrett & Kurzban)',
            right: 'Redefines modularity via evolved task-specific computation rather than Fodor’s nine-item checklist',
            rationale: 'Decouples evolutionary modularity from reflex-like rigidity and strict cortical localization.',
            rationaleHi:
              'Barrett और Kurzban Fodor के नौ सख्त लक्षणों के बजाय विकसित **functional specialization** को modularity का असली पैमाना बनाते हैं।',
          },
          {
            id: 'u3_p2',
            left: 'Proprietary Input Criteria (Proper vs. Actual Domain)',
            right: 'Filters which informational cues activate a module without needing global isolation',
            rationale: 'Distinguishes what a module evolved to track from whatever modern stimulus satisfies its input trigger.',
            rationaleHi:
              '**Proprietary input criteria** (proper बनाम actual domain) तय करते हैं कि कौन-सा संकेत module को सक्रिय करेगा, बिना किसी पूर्ण अलगाव की ज़रूरत के।',
          },
          {
            id: 'u3_p3',
            left: 'Combinatorial Explosion (Carruthers 2006)',
            right: 'Shows unencapsulated Quinean belief search is computationally intractable in real time',
            rationale: 'Turns Fodor’s own characterization of central thought into an argument for central modularity.',
            rationaleHi:
              'Carruthers (2006) **combinatorial explosion** का इस्तेमाल करके दिखाते हैं कि Fodor का unencapsulated Quinean सिस्टम वास्तविक समय में काम नहीं कर सकता।',
          },
          {
            id: 'u3_p4',
            left: 'Narrow-Scope Encapsulation',
            right: 'Restricts central modules to frugal, task-relevant databases during active processing',
            rationale: 'Reconciles central access to stored beliefs with real-time computational tractability.',
            rationaleHi:
              '**Narrow-scope encapsulation** central modules को केवल सीमित और काम के डेटाबेस तक पहुँच देकर वास्तविक समय की गणना को संभव बनाती है।',
          },
          {
            id: 'u3_p5',
            left: 'Hierarchical Consumer Networks & Language',
            right: 'Integrates outputs across specialized modules to produce flexible cross-domain reasoning',
            rationale: 'Answers how a massively modular mind avoids being a rigid bag of isolated tools.',
            rationaleHi:
              '**Hierarchical consumer networks** और प्राकृतिक भाषा अलग-अलग विशेषीकृत modules के नतीजों को जोड़कर लचीली cross-domain सोच संभव बनाते हैं।',
          }
        ]
      },
      {
        id: 'dse57_match_u4',
        unitNumber: 4,
        tier: 'Advanced',
        title: 'Unit 4: Neuroconstructivism & Philosophy of Genetics',
        instruction: 'Match each biological constraint or genetic concept from Unit 4 with its exact definition.',
        instructionHi:
          'Unit 4 की हर जैविक सीमा या genetic concept को उसकी सटीक परिभाषा से मिलाइए।',
        columnAHeader: 'Biological / Genetic Concept',
        columnBHeader: 'Exact Definition',
        pairs: [
          {
            id: 'u4_p1',
            left: 'Probabilistic Epigenesis (Sirois et al. 2008)',
            right: 'Bidirectional causal feedback across genetic activity, neural firing, behavior, and environment',
            rationale: 'Replaces unidirectional DNA-to-behavior blueprints with reciprocal developmental causation.',
            rationaleHi:
              'Sirois et al. (2008) का **probabilistic epigenesis** एक-तरफ़ा DNA blueprint के बजाय genetic, neural, व्यवहार और पर्यावरण के बीच दो-तरफ़ा feedback को रखता है।',
          },
          {
            id: 'u4_p2',
            left: 'Embrainment & Interactive Specialization',
            right: 'Cortical areas narrow broad initial tuning through reciprocal competition and cooperation',
            rationale: 'Explains adult functional localization as an emergent network outcome.',
            rationaleHi:
              '**Embrainment** और **interactive specialization** दिखाते हैं कि मस्तिष्क के क्षेत्र आपसी सहयोग और प्रतिस्पर्धा से अपने शुरुआती व्यापक दायरे को संकीर्ण करके विशेषीकृत बनते हैं।',
          },
          {
            id: 'u4_p3',
            left: 'Chronotopy (Sirois et al. 2008)',
            right: 'Differential developmental timing whereby earlier-maturing circuits scaffold later ones',
            rationale: 'Shows how timing constraints reshape cognitive architecture without altering gene sequences.',
            rationaleHi:
              '**Chronotopy** का अर्थ विकास के समय का अंतर है, जहाँ पहले परिपक्व होने वाले circuits बाद वाले circuits की दिशा तय करते हैं।',
          },
          {
            id: 'u4_p4',
            left: 'Molecular vs. Evolutionary Gene Concepts',
            right: 'Distinguishes DNA coding sequences from heritable difference-makers in selection',
            rationale: 'Plaisance, Reydon, & Elgin (2012) show the gene counting argument conflates these two concepts.',
            rationaleHi:
              'Plaisance, Reydon और Elgin (2012) दिखाते हैं कि gene counting तर्क DNA coding sequences (molecular gene) को चयन के कारक (evolutionary gene) से उलझा देता है।',
          },
          {
            id: 'u4_p5',
            left: 'Pleiotropy & Gene Regulatory Networks (GRNs)',
            right: 'Enable ~20,000 genes to generate vast non-linear, many-to-many phenotypic complexity',
            rationale: 'Falsifies the naive 1-gene-to-1-module presupposition of the gene shortage argument.',
            rationaleHi:
              '**Pleiotropy** और **GRNs** यह साबित करते हैं कि ~20,000 genes भी गैर-रेखीय many-to-many तरीके से अपार जटिलता पैदा कर सकते हैं, जिससे 1-gene-1-module धारणा टूट जाती है।',
          }
        ]
      }
    ],
    writtenQAs: [
      {
        id: 'dse57_qa_u1_short',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Distinguish between “innate modularity” (Fodor) and “developmental modularization” (D’Souza & Karmiloff-Smith). Why do D’Souza and Karmiloff-Smith reject the “residual normality” assumption?',
        questionHi:
          '"Innate modularity" (Fodor) और "developmental modularization" (D’Souza & Karmiloff-Smith) के बीच अंतर स्पष्ट कीजिए। D’Souza और Karmiloff-Smith "residual normality" की धारणा को क्यों खारिज करते हैं?',
        keyTermsToInclude: [
          'Informational encapsulation',
          'Domain-relevant vs. domain-specific',
          'Developmental cascades',
          'Residual normality',
          'Williams Syndrome'
        ],
        answerOutline: [
          'Define Fodorian innate modularity as pre-specified, informationally encapsulated peripheral input systems.',
          'Contrast with D’Souza & Karmiloff-Smith’s modularization as an emergent ontogenetic outcome from domain-relevant biases.',
          'Explain why Williams Syndrome refutes residual normality via early micro-level cascades and compensatory processing.'
        ],
        modelAnswer:
          'In Jerry Fodor’s (1985) framework, cognitive modules are biologically given, vertical input systems characterized by fast, mandatory, domain-specific processing and, crucially, informational encapsulation—immunity from top-down central beliefs. While Fodor restricts modularity to peripheral perception and language, classical nativist neuropsychology treats modules as pre-specified architectural components present from infancy. By contrast, Dean D’Souza and Annette Karmiloff-Smith (2011) propose *modularization*: the mind does not begin with encapsulated, domain-specific modules, but with plastic, interconnected neural circuits shaped by subtle, low-level *domain-relevant* biases (differences in firing thresholds, synaptic timing, or attentional orientation). Through sustained interaction with structured environmental input, circuits progressively specialize and become quasi-modular over ontogeny. This dynamic view leads them to reject the nativist “residual normality” assumption—the inference that uneven behavioral profiles in neurodevelopmental disorders (such as fluent vocabulary alongside impaired visuospatial construction in Williams Syndrome) prove one innate module is broken while another remains untouched. Instead, altered early micro-level constraints cascade across developing networks. Fine-grained behavioral and neuroimaging studies reveal that seemingly “spared” abilities in Williams Syndrome (such as face recognition or syntax) actually rely on atypical, less specialized compensatory strategies rather than an intact innate module.',
        simpleAnswerHi:
          'इस 5-अंक के उत्तर में पहले **Fodor (1985)** की **innate modularity** को परिभाषित कीजिए: ये जन्म से तय, तेज़, अनिवार्य और **informationally encapsulated** peripheral input systems हैं जो बाहरी विश्वासों से प्रभावित नहीं होते। इसके विपरीत **D’Souza और Karmiloff-Smith (2011)** की **developmental modularization** बताती है कि शिशु में जन्म से तैयार domain-specific modules नहीं होते, बल्कि हल्के **domain-relevant biases** होते हैं जो वातावरण के साथ मिलकर धीरे-धीरे विशेषीकृत होते हैं। अंत में **Williams Syndrome** का उदाहरण देकर **residual normality** का खंडन कीजिए: शुरुआती सूक्ष्म बदलाव पूरे जुड़े हुए मस्तिष्क पर असर डालते हैं, इसलिए जो क्षमताएँ (जैसे भाषा) test स्कोर में सामान्य दिखती हैं वे भी अंदर से असामान्य वैकल्पिक रणनीतियों पर चलती हैं।',
        examinerNote: 'Award full marks when the candidate sharply separates domain-relevant biases from domain-specific modules and explicitly names Williams Syndrome and residual normality.',
        sourceAnchor: 'Fodor (1985), BBS 8; D’Souza & Karmiloff-Smith (2011), Cognitive Neuropsychology 28'
      },
      {
        id: 'dse57_qa_u1_long',
        unitNumber: 1,
        tier: 'Advanced',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200 words',
        question: 'Critically examine Jerry Fodor’s (1985) modularity of mind thesis, focusing on the architectural boundary between input systems and central cognition. How does the developmental perspective of D’Souza and Karmiloff-Smith (2011) challenge Fodor’s account of the origins of modular structure?',
        questionHi:
          'Jerry Fodor (1985) के modularity of mind सिद्धांत का आलोचनात्मक परीक्षण कीजिए, विशेष रूप से input systems और central cognition की सीमा पर ध्यान केंद्रित करते हुए। D’Souza और Karmiloff-Smith (2011) का developmental दृष्टिकोण modular संरचना की उत्पत्ति पर Fodor के विचार को कैसे चुनौती देता है?',
        keyTermsToInclude: [
          'Transducers vs. Input Systems',
          'Informational encapsulation',
          'Isotropy and Quinean holism',
          'Fodor’s First Law',
          'Modularization vs. Modularity',
          'Domain-relevant biases',
          'Residual normality & Williams Syndrome'
        ],
        answerOutline: [
          'Introduction: The architecture problem—vertical faculties vs. horizontal cognition.',
          'Fodor’s Tripartition: Transducers, modular input systems (nine properties, centered on encapsulation), and non-modular central cognition.',
          'Fodor’s Negative Thesis: Isotropy, Quinean holism, and Fodor’s First Law of the Nonexistence of Cognitive Science.',
          'The Developmental Challenge (D’Souza & Karmiloff-Smith 2011): Inverting static nativism into ontogenetic modularization.',
          'Critical Synthesis: Strengths and limits of both static encapsulation and dynamic developmental cascades.'
        ],
        modelAnswer:
          '**Introduction & The Architectural Question**\nIn *Précis of The Modularity of Mind* (1985), Jerry Fodor intervenes in a classic debate over whether the mind is a unified general-purpose reasoning engine (“horizontal faculties” such as memory and judgment) or a mosaic of specialized “vertical faculties” (inspired by Franz Joseph Gall). Fodor’s distinctive proposal is a hybrid: peripheral perception and linguistic parsing are strictly modular, whereas central belief fixation and reasoning are profoundly non-modular. Over a quarter-century later, Dean D’Souza and Annette Karmiloff-Smith (2011) accept that adult cognition displays modularized specializations, yet overturn Fodor’s nativist premise by arguing that modularity is a gradual developmental *achievement* rather than a biological starting state.\n\n**Fodor’s Tripartite Cognitive Architecture**\nFodor divides cognitive processing into three functional layers:\n1. *Transducers*: Sensory receptors (such as retinal rods and cones) that convert physical energy into neural signals without performing computational inference, preserving stimulus covariation.\n2. *Input Systems (Modules)*: Inferential, computational mechanisms bridging transducers and central thought—specifically visual parsing, auditory/phonetic analysis, and syntactic language processing. Fodor characterizes input modules via a cluster of nine properties: domain specificity, mandatory operation, limited central access to intermediate representations, high speed, informational encapsulation, shallow outputs, fixed neural architecture, characteristic breakdown patterns, and characteristic ontogenetic sequencing.\n3. *Central Systems*: Higher-level cognitive mechanisms responsible for fixing beliefs, planning action, and analogical or scientific reasoning.\n\nAmong the nine properties, Fodor identifies **informational encapsulation** as the conceptual essence of modularity. A module is encapsulated when its internal computational steps cannot consult the wider database of central beliefs, expectations, or desires. The classic demonstration is the Müller-Lyer optical illusion: even when a subject measures both lines with a ruler and firmly believes they are equal, the perceptual module continues to deliver the appearance of unequal lengths. Encapsulation sacrifices global epistemic optimality for biological survival: when a predator lunges, visual systems must deliver rapid, reliable 3D representations without pausing to check encyclopedic knowledge.\n\n**Central Cognition, Isotropy, and Fodor’s First Law**\nWhy does modularity stop at the periphery? Fodor argues that central belief fixation (modeled on scientific theory confirmation) possesses two holistic properties incompatible with encapsulation:\n- *Isotropy*: Any fact anywhere in the belief network can unexpectedly become evidentially relevant to evaluating any hypothesis (e.g., an insight from optics or botany aiding astronomy).\n- *Quinean Holism*: Confirmation depends on global properties of the total belief web—such as overall simplicity, conservatism, and explanatory coherence—rather than local syntactic rules.\n\nBecause computational models require bounded, pre-specified data frames, Fodor concludes that isotropic and Quinean central thought resists mechanistic computational explanation—formulating **Fodor’s First Law of the Nonexistence of Cognitive Science**: the more global a cognitive process is, the less anybody understands it.\n\n**The Developmental Counter-Paradigm: Modularization (D’Souza & Karmiloff-Smith 2011)**\nD’Souza and Karmiloff-Smith accept that mature adult brains exhibit fast, relatively domain-specific networks, yet expose a crucial flaw in Fodor’s nativist framing: Fodor treats modular architecture—including fixed neural localization and characteristic ontogenetic pace—as pre-wired rather than constructed. On the neuroconstructivist model, infants do not begin with encapsulated, domain-specific modules. Instead, the neonatal brain begins with highly plastic, interconnected circuits possessing subtle **domain-relevant biases**—low-level differences in synaptic timing, firing thresholds, neurotransmitter densities, and sensory preferences. Over time, as these circuits process structured environmental regularities, activity-dependent competition and pruning progressively carve out specialized, automated, quasi-encapsulated networks. Thus, **modularization** is the *product* of development, not its pre-packaged precondition.\n\nThis paradigm shift carries decisive clinical and methodological consequences. Classical adult neuropsychology infers modular architecture from **double dissociations**: if lesion X impairs language while sparing spatial reasoning, and lesion Y does the reverse, the two domains must be separate modules. Nativists extend this logic to neurodevelopmental disorders under the **residual normality assumption**. In Williams Syndrome (caused by a microdeletion on chromosome 7q11.23), individuals often exhibit relatively fluent vocabulary alongside severe visuospatial impairment—leading nativists to claim an innate “visuospatial module” is broken while an innate “language module” remains intact. D’Souza and Karmiloff-Smith refute this inference: atypical micro-level constraints in infancy (such as “sticky” visual fixation and altered perceptual timing) cascade across interacting systems, disrupting normal modularization across the whole brain. Fine-grained experimental and neuroimaging studies reveal that seemingly “spared” capacities in Williams Syndrome—such as face recognition or syntax—actually rely on atypical, piecemeal compensatory strategies and diffuse bilateral recruitment rather than untouched adult-like modules.\n\n**Critical Evaluation & Synthesis**\nEvaluating both positions side by side clarifies the architectural debate. Fodor’s enduring achievement is explaining why perceptual illusions resist belief and why global relevance poses a severe challenge for classical computation—an insight later weaponized by massive modularists (Carruthers 2006) via the combinatorial explosion argument. Moreover, Fodor rightly insists that computational cognitive science cannot simply ignore the distinction between relatively rigid, fast stimulus-driven parsing and open-ended abductive reasoning, where analogies can bridge disparate domains of knowledge.\n\nYet Fodor’s static boundary between an encapsulated periphery and an uncomputational center struggles against empirical evidence of top-down perceptual modulation (Prinz 2006) and early cortical plasticity. Conversely, D’Souza and Karmiloff-Smith provide a biologically realistic account of how specialization emerges and why developmental disorders resist static modular boxes, while carefully retaining biological constraints in the form of domain-relevant biases rather than collapsing into blank-slate empiricism. Crucially, they demonstrate that adult double dissociations cannot be treated as transparent windows onto neonatal architecture: specialization is an emergent developmental trajectory, not an immutable starting line. Together, Unit 1 demonstrates that understanding the mind requires explaining not merely *whether* adult cognition exhibits modular properties, but *how* developmental trajectories construct, constrain, or fail to stabilize those specializations over time.',
        simpleAnswerHi:
          'इस 20-अंक के निबंध की शुरुआत horizontal बनाम vertical faculties की पुरानी बहस से कीजिए। पहले मुख्य भाग में Fodor के तीन स्तर — गैर-तार्किक **transducers**, नौ गुणों वाले (और खासकर **informationally encapsulated**) **input modules**, तथा गैर-modular **central systems** — को साफ अलग कीजिए। दूसरे भाग में Fodor के नकारात्मक पक्ष को विस्तार से लिखिए कि **isotropy** और **Quinean holism** के कारण central belief fixation encapsulated नहीं हो सकता, जिससे **Fodor’s First Law** निकलता है। तीसरे भाग में **D’Souza और Karmiloff-Smith (2011)** की चुनौती रखिए कि जन्मजात modules के बजाय विकास में **modularization** होता है और **Williams Syndrome** के ज़रिए **residual normality** की भूल उजागर कीजिए। अंत में दोनों दृष्टिकोणों की खूबियों और सीमाओं का संतुलित मूल्यांकन कीजिए।',
        examinerNote: 'A 20-mark essay must clearly distinguish transducers from modules, explain isotropy and Quinean holism rigorously, and evaluate Williams Syndrome against the residual normality fallacy.',
        sourceAnchor: 'Fodor (1985), BBS 8, 1–42; D’Souza & Karmiloff-Smith (2011), Cognitive Neuropsychology 28, 276–287'
      },
      {
        id: 'dse57_qa_u2_short',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Explain Griffiths and Stotz’s (2000) “Causal Parity Thesis” within Developmental Systems Theory. Does Causal Parity imply that genes have no special role or equal quantitative weight in development?',
        questionHi:
          'Developmental Systems Theory के भीतर Griffiths और Stotz (2000) के **"Causal Parity Thesis"** को समझाइए। क्या Causal Parity का अर्थ यह है कि विकास में genes की कोई विशेष भूमिका नहीं होती या उनका संख्यात्मक महत्व बिल्कुल बराबर होता है?',
        keyTermsToInclude: [
          'Developmental Systems Theory (DST)',
          'Causal Parity Thesis',
          'Genetic blueprint metaphor',
          'Extended inheritance',
          'Conceptual symmetry'
        ],
        answerOutline: [
          'Define DST’s view of cognition growing from coupled genetic, cellular, organismal, and environmental resources.',
          'State the Causal Parity Thesis against genetic-program/blueprint asymmetry.',
          'Clarify the crucial misconception: conceptual parity ≠ equal statistical effect size or zero genetic importance.'
        ],
        modelAnswer:
          'In “How the Mind Grows” (2000), Paul Griffiths and Karola Stotz apply Developmental Systems Theory (DST) to argue against the popular evolutionary-psychology metaphor that DNA contains a “genetic program” or “blueprint” for innate mental modules. Under the **Causal Parity Thesis**, genetic and non-genetic developmental resources—including cellular machinery, cytoplasmic gradients, neural activity, bodily morphology, ecological niches, and cultural scaffolding—stand on an equal conceptual footing in constructing phenotypic traits. Genes do not hold an exclusive metaphysical monopoly on carrying “form” or “design information,” because DNA sequences only produce biological effects within an organized, reliably inherited developmental matrix. Crucially, Causal Parity does **not** mean that genes and environmental variables have identical quantitative effect sizes, nor does it deny that genetic differences matter (a blank-slate caricature). Rather, parity is a conceptual critique of asymmetrical causal attribution: even when a trait is reliably species-universal or highly canalized, its reliability depends on the recurrence of the *entire* developmental system across generations, dismantling the rigid dichotomy between “genetically innate” and “environmentally acquired” cognition.',
        simpleAnswerHi:
          'पहले **DST** के संदर्भ में बताइए कि Griffiths और Stotz (2000) के अनुसार मन किसी अकेले "genetic blueprint" से नहीं, बल्कि genetic, कोशिकीय, शारीरिक और पर्यावरणीय संसाधनों के जुड़े हुए सिस्टम से विकसित होता है। इसके बाद **Causal Parity Thesis** को स्पष्ट कीजिए कि विकास में जानकारी या कारण बनने की सैद्धांतिक क्षमता केवल DNA का एकाधिकार नहीं है — गैर-genetic कारक भी उसी बुनियादी स्तर की सह-निर्माण भूमिका निभाते हैं। अंत में दो बड़े भ्रमों को ज़रूर दूर कीजिए: Causal Parity का मतलब न तो यह है कि हर कारण का संख्यात्मक असर 50/50 बराबर होता है, और न ही यह genes की भूमिका को नकारकर blank-slate empiricism का समर्थन करता है।',
        examinerNote: 'Reward explicit refutation of the two standard misunderstandings of Causal Parity (equal numerical variance and anti-genetic blank-slatism).',
        sourceAnchor: 'Griffiths & Stotz (2000), Synthese 122, 29–51'
      },
      {
        id: 'dse57_qa_u2_medium',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question: 'Evaluate Jesse Prinz’s (2006) argument in “Is the Mind Really Modular?” against Fodorian and evolutionary modularity. How convincing is his reinterpretation of apparent neural specialization in terms of learned expertise?',
        questionHi:
          'Fodorian और evolutionary modularity के खिलाफ "Is the Mind Really Modular?" में Jesse Prinz (2006) के तर्क का मूल्यांकन कीजिए। सीखी हुई expertise के रूप में neural specialization की उनकी नई व्याख्या कितनी प्रभावी है?',
        keyTermsToInclude: [
          'Informational encapsulation',
          'Cognitive penetrability',
          'Phonemic restoration & McGurk effect',
          'Fusiform Face Area (FFA)',
          'Greebles & perceptual expertise',
          'Strawman objection'
        ],
        answerOutline: [
          'Frame Prinz’s central claim: cognitive systems fail Fodor’s core modularity criteria (encapsulation, innateness, isolation).',
          'Detail empirical counterevidence: top-down attentional modulation, phonemic restoration, and cross-modal McGurk effects.',
          'Analyze his expertise account of FFA (Greebles, birds, cars) vs. innate domain-specific face modules.',
          'Assess the modularist counter-reply (Barrett & Kurzban’s strawman critique) and Prinz’s rejoinder.'
        ],
        modelAnswer:
          'In “Is the Mind Really Modular?” (2006), Jesse Prinz mounts a direct empirical challenge against both Fodorian peripheral modularity and evolutionary massive modularity. Rather than rejecting functional organization altogether, Prinz tests whether putative modules satisfy the defining hallmarks of classical modularity—especially **informational encapsulation**, **innateness**, **fixed localization**, and **domain specificity**—and concludes that the mind is not modular.\n\n**The Attack on Encapsulation and Isolation**\nPrinz first targets informational encapsulation—the pillar of Fodorian modularity. Empirical findings reveal pervasive top-down penetration and cross-modal integration even in early sensory and linguistic processing. In *phonemic restoration*, listeners literally hear a missing speech phoneme masked by noise based on top-down lexical and semantic context. In the *McGurk effect*, visual lip movements alter auditory perception of spoken syllables, showing sensory channels are mutually permeable rather than isolated. Neuroimaging and electrophysiology likewise reveal dense descending feedback pathways allowing attention, expectation, and frontal-parietal signals to modulate early visual areas (such as V1 and V4). Even classic perceptual illusions and ambiguous figures (like the duck-rabbit) shift under voluntary attentional control and conceptual framing, undermining strict automaticity and cognitive impenetrability.\n\n**From Innate Domain Specificity to Learned Expertise**\nSecond, Prinz challenges the inference from localized brain activation to *innate, domain-specific modules*. The Fusiform Face Area (FFA) is widely cited as a textbook innate face module. Yet Prinz invokes expertise research (notably Isabel Gauthier’s studies) showing that the FFA activates strongly for non-face object classes—such as cars, birds, or novel artificial figures called “Greebles”—once participants acquire extensive subordinate-level visual expertise. What looks like an innate content module (“for faces”) turns out to be cortical specialization for a *computational strategy* (holistic, configural individuation of visually similar exemplars) acquired through intensive experience. Similarly, putative domain-specific developmental trajectories can arise from general learning mechanisms operating over richly structured environments.\n\n**Critical Assessment: The Strawman Debate**\nHow convincing is Prinz’s critique? Against strict Fodorian encapsulation and naive “innate content-box” models, Prinz’s empirical case is formidable: early perception is far more interactive, plastic, and expertise-driven than Fodor’s 1985 architecture suggested. However, massive modularists (Barrett & Kurzban 2006; Carruthers 2006) raise a potent counter-reply: Prinz attacks an overly rigid Fodorian strawman. Cross-modal effects like McGurk show sensory integration rather than central belief penetration, and evolutionary modules require *functional specialization* with narrow-scope heuristics, not total hermetic isolation. Prinz’s sharp rejoinder highlights the core philosophical dilemma of the entire course: if modularists relax encapsulation, innateness, and localization so much that any learned expertise network counts as a “module,” then modularity risks losing its explanatory precision and becoming trivially true.',
        simpleAnswerHi:
          'पहले Prinz (2006) की मुख्य चुनौती रखिए कि वे कार्य-विभाजन को नहीं नकारते, बल्कि यह परखते हैं कि क्या कथित modules **informational encapsulation**, **innateness** और अलगाव के Fodorian पैमानों पर खरे उतरते हैं। इसके बाद उनके अनुभवात्मक सबूत दीजिए: top-down attentional modulation, **phonemic restoration**, और cross-modal **McGurk effect** encapsulation को तोड़ते हैं। फिर **FFA** और **Greebles** (या पक्षी/कार विशेषज्ञों) के ज़रिए उनकी **learned expertise** व्याख्या समझाइए कि जो domain-specific दिखता है वह असल में एक सीखी हुई holistic पहचान रणनीति हो सकती है। अंत में Barrett & Kurzban का counter-reply (कि Prinz Fodor के पुराने strawman पर हमला कर रहे हैं) और Prinz का जवाब (कि परिभाषा बहुत ढीली करने पर modularity का अर्थ ही खत्म हो जाता है) रखकर संतुलित निष्कर्ष दीजिए।',
        examinerNote: 'Ensure candidates cover BOTH top-down penetration/McGurk AND the FFA/Greebles expertise argument, plus the modularist counter-reply.',
        sourceAnchor: 'Prinz (2006), Contemporary Debates in Cognitive Science, pp. 22–36'
      },
      {
        id: 'dse57_qa_u3_short',
        unitNumber: 3,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Explain Peter Carruthers’s (2006) distinction between “wide-scope” and “narrow-scope” encapsulation. How does this distinction support Massive Modularity?',
        questionHi:
          'Peter Carruthers (2006) के **"wide-scope"** और **"narrow-scope"** encapsulation के अंतर को समझाइए। यह अंतर Massive Modularity का समर्थन कैसे करता है?',
        keyTermsToInclude: [
          'Wide-scope encapsulation',
          'Narrow-scope encapsulation',
          'Combinatorial explosion',
          'Frugal heuristics',
          'Central cognition'
        ],
        answerOutline: [
          'Define wide-scope encapsulation (sealed from all background beliefs) and explain why central thought violates it.',
          'Define narrow-scope encapsulation (bounded access to limited, task-relevant databases).',
          'Link narrow-scope encapsulation to resolving combinatorial explosion in real-time central reasoning.'
        ],
        modelAnswer:
          'In “The Case for Massively Modular Models of Mind” (2006), Peter Carruthers introduces the distinction between **wide-scope** and **narrow-scope** encapsulation to defend Massive Modularity against Fodorian objections. *Wide-scope encapsulation* holds that a system’s internal operations are sealed off from *all* beliefs and desires stored elsewhere in the mind—a standard arguably met only by transducers or rigid peripheral perception. Critics argue that because central reasoning (like planning or social judgment) draws on stored beliefs and memories, central cognition cannot be modular. Carruthers replies that central modules require only *narrow-scope encapsulation* (or frugality): during any active computation, a specialized central module accesses only a tightly circumscribed, task-relevant subset of stored information via fast stopping heuristics, remaining blind to the vast majority of the mind’s database. This distinction is vital for Massive Modularity because it solves the **combinatorial explosion (tractability) problem**: a Fodorian Quinean central processor checking consistency across an unrestricted web of beliefs would freeze in real time, whereas frugally bounded, narrow-scope modules make central human reasoning computationally tractable.',
        simpleAnswerHi:
          'पहले **wide-scope encapsulation** को परिभाषित कीजिए: इसका अर्थ है कि किसी सिस्टम की अंदरूनी प्रक्रिया मन में जमा *सभी* बाहरी विश्वासों और इच्छाओं से पूरी तरह कटी हो — और central reasoning के लिए यह शर्त संभव नहीं है। फिर **narrow-scope encapsulation** समझाइए: इसमें कोई central module सारे विश्वासों को नहीं पढ़ता, बल्कि केवल अपने काम से जुड़े एक छोटे और प्रासंगिक डेटाबेस तक किफायती पहुँच रखता है। अंत में इसे **combinatorial explosion** से जोड़िए कि वास्तविक समय में निर्णय लेने (tractability) के लिए यही सीमित पहुँच ज़रूरी है, जिससे Fodor की आपत्ति के बावजूद central cognition की Massive Modularity संभव हो जाती है।',
        examinerNote: 'Clear contrast of “sealed from all beliefs” vs. “consulting a frugal, task-relevant subset” plus the tractability link earns full marks.',
        sourceAnchor: 'Carruthers (2006), Contemporary Debates in Cognitive Science, pp. 3–21'
      },
      {
        id: 'dse57_qa_u3_long',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1200 words',
        question: 'Reconstruct and critically evaluate the case for Massive Modularity as presented by Barrett and Kurzban (2006; listed as 2000 in DU syllabus) and Carruthers (2006). How do massive modularists extend modularity into central cognition while accounting for cognitive flexibility?',
        questionHi:
          'Barrett और Kurzban (2006; DU सिलेबस में 2000) तथा Carruthers (2006) द्वारा प्रस्तुत Massive Modularity के पक्ष का पुनर्निर्माण और आलोचनात्मक मूल्यांकन कीजिए। Massive modularists संज्ञानात्मक लचीलेपन को समझाते हुए modularity को central cognition तक कैसे फैलाते हैं?',
        keyTermsToInclude: [
          'Massive Modularity Thesis (MMT)',
          'Functional specialization',
          'Proprietary input criteria',
          'Proper vs. actual domain',
          'Combinatorial explosion / Tractability',
          'Narrow-scope encapsulation',
          'Hierarchical organization & natural language'
        ],
        answerOutline: [
          'Introduction: From Fodor’s peripheral compromise to Massive Modularity across central cognition.',
          'Barrett & Kurzban’s Reframing: Replacing Fodor’s nine-item checklist with functional specialization, input criteria, and selective permeability.',
          'Carruthers’s Positive Case: Evolutionary tinkering, task-specificity, and the Computational Tractability / Frame Problem argument.',
          'Hierarchy and Flexibility: Nested sub-modules, producer–consumer broadcast, and natural language as cross-domain glue.',
          'Critical Evaluation: Triviality worry (Prinz), homunculus routing worry, and developmentalist/neuroconstructivist challenges.'
        ],
        modelAnswer:
          '**Introduction: Beyond Fodor’s Compromise**\nJerry Fodor famously restricted modularity to peripheral input systems, treating central cognition as an unencapsulated, Quinean domain largely beyond computational explanation. Massive Modularity theorists reject this bifurcation: not only vision and syntax, but *central* cognitive capacities—social exchange, theory of mind, folk physics, mate choice, emotion, and practical inference—are composed predominantly or wholly of functionally specialized, evolved modules. In Unit 3, H. Clark Barrett and Robert Kurzban (2006; listed with the clerical typo “2000” in the DU syllabus PDF) clear the conceptual ground for this thesis, while Peter Carruthers (2006) supplies its computational and evolutionary justification.\n\n**Barrett & Kurzban: Reframing Modularity Around Functional Specialization**\nBarrett and Kurzban argue that critics like Prinz and Fodor routinely attack a strawman by equating modularity with Fodor’s 1983/1985 perceptual checklist—especially total informational isolation, reflex-like automaticity, shallow outputs, and rigid anatomical localization. Evolutionary biology never designs cognitive systems to be isolated for isolation’s sake; it shapes mechanisms for **functional specialization**. A module is defined by:\n1. *Proprietary Input Criteria*: A system accepts and processes only stimuli displaying specific formal cues. Drawing on Dan Sperber, Barrett and Kurzban distinguish a module’s **proper domain** (the evolutionary problem-class it was selected to track, e.g., real human faces or social cheaters) from its **actual domain** (any stimulus satisfying its input triggers today, including photographs or cartoon faces).\n2. *Specialized Computational Procedures*: Distinct adaptive problems demand distinct, mutually incompatible rules (e.g., kin detection versus predator avoidance).\n3. *Selective Permeability (“Bulkheads”)*: Far from being hermetically sealed, modules communicate across regulated interfaces, passing structured outputs selectively to downstream consumers without exposing internal algorithms to arbitrary global interference. Likewise, a functionally specialized module may be neurally distributed rather than packed into one localized cortical patch.\n\n**Carruthers: The Evolutionary and Computational Case for Central Modularity**\nCarruthers (2006) reinforces this reframing with two decisive arguments extending modularity into central thought:\n1. *Evolutionary Design & Tinkering*: Natural selection builds complex biological organs incrementally by adding specialized mechanisms tuned to specific fitness problems. A single domain-general solver would be slow, vulnerable to catastrophic trade-offs across incompatible tasks, and harder to evolve.\n2. *Computational Tractability & Combinatorial Explosion*: Turning Fodor’s own Quinean picture against him, Carruthers points out that a finitary brain operating under severe real-time constraints cannot evaluate logical consistency or evidential relevance across an unrestricted database of beliefs—the search space explodes exponentially (the Frame Problem). Therefore, even central reasoning must operate via **narrow-scope encapsulation**: specialized central modules use **frugal heuristics** that consult only a circumscribed, task-relevant subset of stored memory rather than the entire belief web.\n\n**Hierarchical Architecture and Domain-General Flexibility**\nA perennial objection asks how a massively modular mind achieves creative, cross-domain human intelligence—combining physics, music, politics, and metaphor—if everything is modular. Both readings answer through **hierarchical organization** rather than a flat “Swiss Army knife” of isolated blades:\n- *Nested Hierarchies & Producer–Consumer Routing*: Lower-level modules (gaze tracking, edge detection, emotion recognition) serve as producers feeding outputs into higher-level integrative modules (such as Theory of Mind or practical decision-making).\n- *Parallel Pandemonium Search*: Rather than needing an unmodular “central dispatcher” (which would reintroduce a homunculus), candidate modules run in parallel, self-activating whenever representations broadcast in working memory satisfy their proprietary input criteria.\n- *Natural Language as Cross-Modular Glue*: Carruthers highlights natural language (and inner speech) as a shared combinatorial medium capable of binding outputs from disparate domain-specific modules—allowing conceptual flexibility, cross-domain analogy, and reflective reasoning to emerge *from* inter-modular coordination rather than an unencapsulated central processor. Furthermore, higher-order executive and motivational modules can selectively amplify or inhibit modular outputs via attention and working-memory rehearsal, explaining deliberate human planning without reverting to a monolithic general-purpose solver.\n\n**Critical Evaluation**\nThe massive modularity program powerfully resolves Fodor’s pessimism about central cognition by aligning cognitive architecture with computational tractability and evolutionary design. By replacing Fodor’s rigid nine-feature perceptual checklist with Barrett and Kurzban’s functional specialization—and by replacing wide-scope isolation with Carruthers’s narrow-scope, frugal search—massive modularists construct a far more sophisticated model capable of explaining central reasoning, social cognition, and inter-modular coordination.\n\nNevertheless, three deep philosophical and empirical vulnerabilities remain:\n1. *The Triviality Objection* (Prinz 2006): Once encapsulation is relaxed to “narrow-scope access,” localization is dropped, and inter-modular communication is permitted via hierarchical workspaces, critics charge that almost any organized neural network or learned cognitive skill qualifies as “modular,” eroding the substantive empirical bite of Massive Modularity.\n2. *The Homunculus / Routing Worry*: Even within a parallel pandemonium workspace, critics question whether resolving conflicts among competing modules or shifting attention across novel cultural tasks quietly reintroduces domain-general executive mechanisms.\n3. *The Developmental and Genetic Challenge* (Units 2 & 4): Demonstrating that adult central cognition requires functionally specialized heuristics does *not* prove those modules are innately specified evolutionary organs; ontogenetic modularization (D’Souza & Karmiloff-Smith 2011) and neuroconstructivist interactive specialization (Sirois et al. 2008) can equally produce hierarchical, frugally bounded adult systems. Massive modularists must also specify plausible developmental genotype–phenotype pathways rather than relying on loose “genes-for-modules” metaphors.\n\n**Conclusion**\nEven with these formidable challenges, Barrett & Kurzban (2006) and Carruthers (2006) decisively reshape contemporary philosophy of cognitive science. They demonstrate that functional hierarchy, proprietary input criteria, and bounded computational search—rather than Fodorian hermetic isolation—lie at the heart of the modern modularity debate, setting the stage for Unit 4’s examination of neuroconstructivism and developmental genetics.',
        simpleAnswerHi:
          'इस 20-अंक के निबंध को पाँच स्पष्ट चरणों में बाँटिए। पहले Fodor की peripheral modularity से Massive Modularity तक के बदलाव को रखिए (और Barrett & Kurzban की सही प्रकाशन तिथि 2006 तथा DU सिलेबस की 2000 टाइपिंग त्रुटि का उल्लेख कीजिए)। दूसरे भाग में **Barrett & Kurzban** का पुनर्परिभाषण समझाइए: Fodor की नौ शर्तों के बजाय **functional specialization**, **proprietary input criteria** और **proper बनाम actual domain**। तीसरे भाग में **Carruthers (2006)** का **computational tractability** तर्क और **wide बनाम narrow-scope encapsulation** रखिए। चौथे भाग में बताइए कि **hierarchical nesting**, producer–consumer broadcast और **प्राकृतिक भाषा** अलग-अलग modules को जोड़कर लचीली सोच देते हैं। अंत में Prinz की triviality चिंता, homunculus समस्या और developmental/neuroconstructivist आलोचनाओं का निष्पक्ष मूल्यांकन कीजिए।',
        examinerNote: 'Include accurate citation note for Barrett & Kurzban (2006; DU syllabus typo 2000), distinguish wide vs. narrow scope, explain proper vs. actual domain, and evaluate hierarchical flexibility against developmentalist/triviality objections.',
        sourceAnchor: 'Barrett & Kurzban (2006 [2000 in DU PDF]), Psychological Review 113, 628–647; Carruthers (2006), pp. 3–21'
      },
      {
        id: 'dse57_qa_u4_short',
        unitNumber: 4,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question: 'Explain Sirois et al.’s (2008) concepts of “encellment,” “embrainment,” and “interactive specialization” in Neuroconstructivism.',
        questionHi:
          'Neuroconstructivism में Sirois et al. (2008) की **"encellment"**, **"embrainment"** और **"interactive specialization"** की अवधारणाओं को समझाइए।',
        keyTermsToInclude: [
          'Encellment',
          'Embrainment',
          'Interactive specialization',
          'Probabilistic epigenesis',
          'Partial representations'
        ],
        answerOutline: [
          'Situate within Sirois et al.’s neuroconstructivist model of experience-dependent development.',
          'Define encellment (local cellular constraints) and embrainment (inter-regional whole-brain co-development).',
          'Explain how embrainment produces interactive specialization of initially broadly tuned cortical regions.'
        ],
        modelAnswer:
          'In their 2008 *BBS* Précis of *Neuroconstructivism*, Sylvain Sirois and colleagues argue that cognitive representations are not pre-wired in DNA, but progressively constructed through experience-dependent brain development governed by *probabilistic epigenesis*. Within their hierarchy of developmental constraints, **encellment** refers to the local cellular level: every developing neuron matures under continuous chemical and activity-dependent influence from its neighboring cells, rather than executing an isolated genetic script. **Embrainment** scales this insight up to whole-brain connectivity: individual cortical areas never develop as sealed Fodorian modules; instead, each region co-develops in reciprocal interaction—both competitive and cooperative—with other brain regions and sensory inputs. Together with *embodiment* and *ensocialment*, embrainment drives **interactive specialization**: early in infancy, cortical regions are broadly tuned and responsive to diverse stimuli, gradually narrowing their functional tuning as regions compete to process specific input statistics. Consequently, localized functional specialization in the adult brain is an emergent network *outcome* of embrainment, not an innate starting state.',
        simpleAnswerHi:
          'शुरुआत में इसे **Sirois et al. (2008)** के **probabilistic epigenesis** मॉडल से जोड़िए, जहाँ संज्ञानात्मक representations जन्म से बने नहीं होते बल्कि अनुभव के साथ धीरे-धीरे बनते हैं। फिर **encellment** समझाइए: यह स्थानीय कोशिकीय स्तर की सीमा है जिसमें हर विकसित होता neuron अपने पड़ोसी कोशिकाओं और उनके संकेतों से प्रभावित होता है। इसके बाद **embrainment** को साफ अलग कीजिए: यह पूरे मस्तिष्क नेटवर्क का स्तर है जहाँ विभिन्न cortical क्षेत्र दो-तरफ़ा जुड़ाव, सहयोग और प्रतिस्पर्धा के ज़रिए मिलकर विकसित होते हैं। अंत में बताइए कि इसी embrainment से **interactive specialization** पैदा होता है — यानी शुरू में व्यापक रूप से काम करने वाले मस्तिष्क हिस्से वयस्क होते-होते खास कार्यों के लिए विशेषीकृत हो जाते हैं।',
        examinerNote: 'Ensure clear separation of cellular-neighbor level (encellment) from region-to-region network level (embrainment / interactive specialization).',
        sourceAnchor: 'Sirois et al. (2008), Behavioral and Brain Sciences 31(3), 321–331'
      },
      {
        id: 'dse57_qa_u4_medium',
        unitNumber: 4,
        tier: 'Expert',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question: 'What is the “gene counting argument” in the massive modularity debate, and why do Plaisance, Reydon, and Elgin (2012) argue that it fails? Does its failure vindicate Massive Modularity?',
        questionHi:
          'Massive modularity बहस में **"gene counting argument"** क्या है, और Plaisance, Reydon तथा Elgin (2012) क्यों तर्क देते हैं कि यह विफल हो जाता है? क्या इसकी विफलता Massive Modularity को सही साबित करती है?',
        keyTermsToInclude: [
          'Gene counting / shortage argument',
          'Molecular vs. evolutionary gene concepts',
          'Genotype–phenotype mapping',
          'Pleiotropy & polygeny',
          'Alternative splicing & GRNs',
          'Reaction norms'
        ],
        answerOutline: [
          'State the Gene Counting Argument (~20,000–25,000 protein-coding genes too few to encode hundreds of innate modules).',
          'Present Critique 1: Conflation of molecular gene counts with evolutionary/Mendelian gene concepts.',
          'Present Critique 2: Falsity of 1-to-1 genotype–phenotype mapping (pleiotropy, polygeny, alternative splicing, GRNs).',
          'Evaluate the crucial philosophical caveat: refuting the counting argument does NOT vindicate naive genetic determinism or prove MMT.'
        ],
        modelAnswer:
          'The **gene counting argument** (or “gene shortage argument”) has been widely deployed by critics of evolutionary psychology (such as Ehrlich, Buller, and Lickliter & Honeycutt) to refute Massive Modularity on biological grounds. Its core logic seems arithmetically compelling: following the Human Genome Project, we know humans possess only roughly 20,000–25,000 protein-coding genes—roughly the same order as simpler organisms, with extensive genetic overlap with chimpanzees and only a fraction expressed uniquely in brain development. Critics infer that there are simply *far too few genes* to encode the hundreds or thousands of distinct, innate cognitive modules posited by Massive Modularity.\n\nIn “Why the (gene) counting argument fails in the massive modularity debate” (2012), Kathryn Plaisance, Thomas Reydon, and Mehmet Elgin demonstrate why this seemingly knock-down biological objection collapses completely, identifying two deep conceptual and empirical errors:\n\n**1. Conflation of Distinct Gene Concepts**\nBiology operates with multiple non-identical gene concepts. Counting ~20,000–25,000 items refers to **molecular genes**—linear DNA sequences transcribed into functional RNA or polypeptide products. By contrast, evolutionary arguments about selection for heritable traits often rely on **evolutionary or Mendelian gene concepts** (heritable difference-makers associated with phenotypic variance). Equating molecular gene counts directly with the upper limit on selectable phenotypic traits commits a category mistake across distinct explanatory frameworks.\n\n**2. The Fallacy of One-to-One Genotype–Phenotype Mapping**\nMore fundamentally, the gene counting argument secretly assumes a simplistic, additive one-gene-to-one-trait (or dedicated-gene-subset-per-module) mapping. Contemporary developmental genetics reveals that **genotype–phenotype (G–P) mapping** is thoroughly non-linear and many-to-many. Through **pleiotropy** (one gene influencing multiple traits), **polygeny** (many genes contributing jointly to a single trait), **alternative splicing** (a single DNA sequence producing multiple distinct protein isoforms), epigenetic regulation, and combinatorial **Gene Regulatory Networks (GRNs)**, a modest stock of ~20,000 protein-coding genes can generate astronomical cellular and neuroanatomical differentiation—much as 26 letters generate countless books.\n\n**Does Its Failure Vindicate Massive Modularity?**\nCrucially, Plaisance, Reydon, and Elgin answer **no**. Refuting a bad anti-modularity argument does not prove Massive Modularity true! In fact, the authors critique *both* camps whenever they rely on naive genetic metaphors: anti-modularists err in using raw gene counts to rule out modules, while massive modularists err whenever they speak casually of “genes for modules” without addressing reaction norms, pleiotropic coupling (which can genuinely constrain the independent evolvability of separate modules), and multi-level developmental scaffolding. Clearing away the gene counting argument forces both evolutionary psychologists and developmentalists to move beyond genome arithmetic and engage actual developmental genomics and neuroconstructivist genotype–phenotype pathways.',
        simpleAnswerHi:
          'पहले **gene counting (या gene shortage) argument** बताइए कि Human Genome Project के ~20,000–25,000 protein-coding genes के आधार पर आलोचक दावा करते हैं कि सैकड़ों जन्मजात modules बनाने के लिए इतने genes बहुत कम हैं। फिर **Plaisance, Reydon और Elgin (2012)** की दो मुख्य आलोचनाएँ रखिए: (1) यह तर्क **molecular gene** (coding DNA) को **evolutionary/Mendelian gene** से उलझा देता है; और (2) यह एक गलत one-to-one genotype–phenotype mapping मानता है, जबकि जीवविज्ञान में **pleiotropy**, **polygeny**, **alternative splicing** और **GRNs** के ज़रिए कम genes से भी भारी जटिलता बनती है। अंत में सबसे ज़रूरी दार्शनिक सावधानी लिखिए: इस कमज़ोर तर्क के फेल होने से Massive Modularity या genetic determinism सच साबित *नहीं* हो जाता — दोनों पक्षों को असली developmental genomics के सबूत देखने होंगे।',
        examinerNote: 'Top answers highlight BOTH the gene-concept conflation and non-linear G–P mechanisms (pleiotropy/splicing/GRNs) AND explicitly note that refuting gene counting does NOT vindicate genetic determinism or MMT.',
        sourceAnchor: 'Plaisance, Reydon, & Elgin (2012), Philosophical Psychology 25(6), 873–892'
      }
    ]
  }
};

export default suite;
